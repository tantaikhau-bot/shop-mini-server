export function notFound(req, res) {
  res.status(404).json({ message: `Không tìm thấy ${req.method} ${req.originalUrl}` });
}

export function errorHandler(error, _req, res, _next) {
  if (error.code === "ER_NO_REFERENCED_ROW_2") return res.status(400).json({ message: "Dữ liệu tham chiếu không tồn tại (ví dụ: sai categoryId)" });
  if (error.code === "ER_ROW_IS_REFERENCED_2") return res.status(409).json({ message: "Không xóa được vì dữ liệu đang được sử dụng (ví dụ: đã có đơn hàng)" });
  if (error.code === "ER_DUP_ENTRY") return res.status(409).json({ message: "Dữ liệu bị trùng" });
  const status = error.status || 500;
  if (status === 500) console.error(error);
  return res.status(status).json({ message: status === 500 ? "Lỗi máy chủ, vui lòng thử lại sau" : error.message });
}
