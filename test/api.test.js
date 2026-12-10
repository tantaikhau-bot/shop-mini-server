import assert from "node:assert/strict";
import test from "node:test";
import app from "../src/app.js";
import pool from "../src/config/db.js";

let server;
let baseUrl;
let createdOrderId;

test.before(async () => {
  await pool.query("SELECT 1");
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}/api`;
});

test.after(async () => {
  if (createdOrderId) await pool.query("DELETE FROM orders WHERE id = ?", [createdOrderId]);
  await new Promise((resolve) => server.close(resolve));
  await pool.end();
});

test("Lab 6 API đọc MySQL, phân trang và trả lỗi Zod", async () => {
  let response = await fetch(`${baseUrl}/categories`);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).length, 4);

  response = await fetch(`${baseUrl}/products?page=1&limit=4&sort=price_asc`);
  assert.equal(response.status, 200);
  const page = await response.json();
  assert.equal(page.items.length, 4);
  assert.equal(page.total, 12);
  assert.equal(page.totalPages, 3);
  assert.ok(page.items[0].price <= page.items[1].price);

  response = await fetch(`${baseUrl}/products?sort=wrong&page=0`);
  assert.equal(response.status, 400);
  const invalidQuery = await response.json();
  assert.equal(invalidQuery.message, "Dữ liệu không hợp lệ");
  assert.ok(invalidQuery.errors.length >= 2);

  response = await fetch(`${baseUrl}/products`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "", price: -5, stock: -1, categoryId: 0 })
  });
  assert.equal(response.status, 400);
  assert.ok((await response.json()).errors.length >= 3);
});

test("Lab 6 tạo đơn, trừ tồn kho, chặn vượt tồn và hoàn kho khi hủy", async () => {
  const [[before]] = await pool.query("SELECT stock FROM products WHERE id = 2");
  let response = await fetch(`${baseUrl}/orders`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customerName: "Khâu Tấn Tài", phone: "0901234567", address: "Thủ Dầu Một, Bình Dương", items: [{ productId: 2, quantity: 1 }] })
  });
  assert.equal(response.status, 201);
  const order = await response.json();
  createdOrderId = order.id;
  assert.equal(order.total, 1890000);

  const [[afterOrder]] = await pool.query("SELECT stock FROM products WHERE id = 2");
  assert.equal(afterOrder.stock, before.stock - 1);

  response = await fetch(`${baseUrl}/orders`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ customerName: "Khâu Tấn Tài", phone: "0901234567", address: "Thủ Dầu Một, Bình Dương", items: [{ productId: 2, quantity: 99 }] })
  });
  assert.equal(response.status, 409);

  response = await fetch(`${baseUrl}/orders/${createdOrderId}/status`, {
    method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: "cancelled" })
  });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).status, "cancelled");
  const [[afterCancel]] = await pool.query("SELECT stock FROM products WHERE id = 2");
  assert.equal(afterCancel.stock, before.stock);
});
