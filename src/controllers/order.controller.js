import * as orders from "../models/order.model.js";
import { HttpError } from "../utils/HttpError.js";

export async function create(req, res) {
  const order = await orders.create(req.valid.body);
  res.status(201).json(order);
}

export async function getAll(req, res) {
  res.json(await orders.findAll(req.valid.query));
}

export async function getById(req, res) {
  const order = await orders.findById(req.valid.params.id);
  if (!order) throw new HttpError(404, "Không tìm thấy đơn hàng");
  res.json(order);
}

export async function updateStatus(req, res) {
  const order = await orders.updateStatus(req.valid.params.id, req.valid.body.status);
  if (!order) throw new HttpError(404, "Không tìm thấy đơn hàng");
  res.json(order);
}
