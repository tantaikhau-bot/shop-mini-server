import { generateId, products } from "../data/products.js";

const missingProduct = (res) => res.status(404).json({ message: "Không tìm thấy sản phẩm" });

function validateProduct(product) {
  if (!product.name?.trim() || !product.category?.trim() || typeof product.price !== "number" || !Number.isFinite(product.price) || product.price < 0) {
    return "Thiếu name, category hoặc price không hợp lệ";
  }
  if (product.stock !== undefined && (!Number.isInteger(product.stock) || product.stock < 0)) {
    return "stock phải là số nguyên không âm";
  }
  return null;
}

export function getAll(req, res) {
  const { keyword = "", category } = req.query;
  const query = keyword.trim().toLocaleLowerCase("vi");
  const result = products.filter((product) =>
    product.name.toLocaleLowerCase("vi").includes(query) && (!category || product.category === category)
  );
  res.json(result);
}

export function getById(req, res) {
  const product = products.find((item) => item.id === Number(req.params.id));
  return product ? res.json(product) : missingProduct(res);
}

export function create(req, res) {
  const product = { ...req.body, name: req.body.name?.trim(), category: req.body.category?.trim(), stock: req.body.stock ?? 0 };
  const error = validateProduct(product);
  if (error) return res.status(400).json({ message: error });
  const created = { id: generateId(), ...product };
  products.push(created);
  return res.status(201).json(created);
}

export function update(req, res) {
  const index = products.findIndex((item) => item.id === Number(req.params.id));
  if (index === -1) return missingProduct(res);
  const updated = { ...products[index], ...req.body, id: products[index].id };
  const error = validateProduct(updated);
  if (error) return res.status(400).json({ message: error });
  products[index] = updated;
  return res.json(updated);
}

export function remove(req, res) {
  const index = products.findIndex((item) => item.id === Number(req.params.id));
  if (index === -1) return missingProduct(res);
  products.splice(index, 1);
  return res.status(204).end();
}

export function updateStock(req, res) {
  const product = products.find((item) => item.id === Number(req.params.id));
  if (!product) return missingProduct(res);
  const { stock } = req.body;
  if (!Number.isInteger(stock) || stock < 0) return res.status(400).json({ message: "stock phải là số nguyên không âm" });
  product.stock = stock;
  return res.json(product);
}

export function getCategories(_req, res) {
  res.json([...new Set(products.map((product) => product.category))]);
}
