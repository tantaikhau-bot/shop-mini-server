import pool from "../config/db.js";
import { HttpError } from "../utils/HttpError.js";

export async function create({ customerName, phone, address, items, userId = null }) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    let total = 0;
    const lines = [];
    const quantities = new Map();
    for (const {productId,quantity} of items) quantities.set(productId,(quantities.get(productId)||0)+quantity);
    for (const [productId,quantity] of [...quantities].sort(([a],[b])=>a-b)) {
      const [rows] = await conn.query("SELECT id, name, price, stock FROM products WHERE id = ? FOR UPDATE", [productId]);
      const product = rows[0];
      if (!product) throw new HttpError(400, `Sản phẩm #${productId} không tồn tại`);
      if (product.stock < quantity) throw new HttpError(409, `\"${product.name}\" chỉ còn ${product.stock} sản phẩm`);
      total += product.price * quantity;
      lines.push({ ...product, quantity });
    }
    const [result] = await conn.query(
      "INSERT INTO orders (user_id, customer_name, phone, address, total) VALUES (?, ?, ?, ?, ?)",
      [userId, customerName, phone, address, total]
    );
    for (const line of lines) {
      await conn.query("INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?)", [result.insertId, line.id, line.quantity, line.price]);
      await conn.query("UPDATE products SET stock = stock - ? WHERE id = ?", [line.quantity, line.id]);
    }
    await conn.commit();
    return findById(result.insertId);
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
}

export async function findById(id) {
  const [orders] = await pool.query(
    `SELECT id, user_id AS userId, customer_name AS customerName, phone, address, total, status, created_at AS createdAt
     FROM orders WHERE id = ?`, [id]
  );
  const order = orders[0];
  if (!order) return undefined;
  const [items] = await pool.query(
    `SELECT oi.product_id AS productId, p.name, oi.quantity, oi.unit_price AS unitPrice
     FROM order_items oi JOIN products p ON p.id = oi.product_id WHERE oi.order_id = ?`, [id]
  );
  return { ...order, items };
}

export async function findAll({ status }) {
  const [orders] = await pool.query(
    `SELECT id, customer_name AS customerName, phone, address, total, status, created_at AS createdAt
     FROM orders ${status ? "WHERE status = ?" : ""} ORDER BY id DESC`,
    status ? [status] : []
  );
  return orders;
}

export async function updateStatus(id, status) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [orders] = await conn.query("SELECT id, status FROM orders WHERE id = ? FOR UPDATE", [id]);
    const order = orders[0];
    if (!order) throw new HttpError(404,"Không tìm thấy đơn hàng");
    const next = {pending:["confirmed","cancelled"],confirmed:["shipping","cancelled"],shipping:["done","cancelled"]};
    if (!next[order.status]?.includes(status)) throw new HttpError(409,"Trạng thái đơn hàng không hợp lệ");
    if (status === "cancelled" && order.status !== "cancelled") {
      const [items] = await conn.query("SELECT product_id AS productId, quantity FROM order_items WHERE order_id = ?", [id]);
      for (const item of items) await conn.query("UPDATE products SET stock = stock + ? WHERE id = ?", [item.quantity, item.productId]);
    }
    await conn.query("UPDATE orders SET status = ? WHERE id = ?", [status, id]);
    await conn.commit();
    return findById(id);
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
}
export async function findByUser(userId) {
  const [rows] = await pool.query(
    `SELECT id, total, status, created_at AS createdAt
     FROM orders WHERE user_id = ? ORDER BY id DESC`,
    [userId]
  );
  return rows;
}
