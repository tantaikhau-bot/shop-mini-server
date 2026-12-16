# Sắc Việt – Lab 8

Chạy với Node.js 22+, pnpm và MySQL. Cài bằng `pnpm install`, sao chép `.env.example` thành `.env`, cấu hình MySQL và đặt JWT_SECRET bằng kết quả của `node -p "crypto.randomBytes(48).toString('hex')"`. Chỉ chạy schema.sql và seed.sql trên cơ sở dữ liệu mới vì schema.sql xóa shopmini cũ. Nếu đã có dữ liệu Lab 7, giữ nguyên các bảng.

Tạo quản trị viên bằng `pnpm run create-admin <email> <password> "<fullName>"` với email chưa đăng ký. Chạy `pnpm dev` và mở client ở http://localhost:5173. Đăng ký qua giao diện chỉ tạo khách hàng. Đơn cũ chưa có user_id chỉ admin xem được. Dùng `pnpm test` với CSDL thử nghiệm có dữ liệu mẫu.

## Tài liệu các buổi trước

# Sắc Việt ShopMini Server

Back-end Express cho Lab 5 của dự án Sắc Việt. Dữ liệu sản phẩm hiện lưu tạm trong bộ nhớ; thư mục `database/` đã sẵn sàng để sử dụng ở Lab 6 khi nối MySQL.

## Chạy dự án

```bash
pnpm install
pnpm dev
```

API chạy ở `http://localhost:4000`. Giao diện React ở thư mục `../shop-mini-client` sẽ tự lấy dữ liệu từ API này khi server đang bật.

## Kiểm tra API

Mở `requests.http` trong VS Code và dùng extension REST Client, hoặc chạy:

```bash
pnpm test
```

## CSDL MySQL

1. Mở MySQL Workbench hoặc phpMyAdmin.
2. Chạy `database/schema.sql` để tạo CSDL `shopmini` cùng 5 bảng có khóa ngoại.
3. Chạy `database/seed.sql` để thêm 4 danh mục và 12 sản phẩm Sắc Việt.

## Các API

| Method | URL | Chức năng |
| --- | --- | --- |
| GET | `/api/health` | Kiểm tra server |
| GET | `/api/products` | Lấy sản phẩm, hỗ trợ `keyword`, `category` |
| GET | `/api/products/:id` | Lấy một sản phẩm |
| POST | `/api/products` | Tạo sản phẩm |
| PUT | `/api/products/:id` | Sửa sản phẩm |
| PATCH | `/api/products/:id/stock` | Cập nhật tồn kho |
| DELETE | `/api/products/:id` | Xóa sản phẩm |
| GET | `/api/products/categories` | Danh sách danh mục |
