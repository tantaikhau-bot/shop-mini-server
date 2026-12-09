USE shopmini;

INSERT INTO categories (name) VALUES
  ('Nữ'), ('Nam'), ('Phụ kiện'), ('Bộ sưu tập');

INSERT INTO products (name, price, image_url, description, stock, category_id) VALUES
  ('Áo dài đỏ Phố Hội', 890000, '/assets/sac-viet/ao-dai-ho-sen.png', 'Áo dài thanh lịch lấy cảm hứng từ nhịp sống Phố Hội.', 12, 1),
  ('Áo dài cách tân xanh ngọc', 1890000, '/assets/sac-viet/lookbook-hue.png', 'Thiết kế xanh ngọc, hiện đại và thoải mái.', 3, 1),
  ('Áo dài đen tay voan', 1190000, '/assets/sac-viet/nghe-nhan-lua.png', 'Phom áo dài tối giản với tay voan nhẹ.', 5, 1),
  ('Áo dài lụa sen Hồ Tây', 1450000, '/assets/sac-viet/ao-dai-ho-sen.png', 'Áo dài lụa mềm với họa tiết hoa sen.', 7, 1),
  ('Áo dài nam xanh hoa văn', 1290000, '/assets/sac-viet/ao-dai-nam-xanh.png', 'Tông xanh trầm lấy cảm hứng từ kiến trúc cổ Việt Nam.', 6, 2),
  ('Áo dài nam đỏ thêu rồng', 2990000, '/assets/sac-viet/ao-dai-nam-do.png', 'Áo dài đỏ với điểm thêu rồng tinh tế.', 8, 2),
  ('Khăn đóng truyền thống', 390000, '/assets/sac-viet/ao-dai-nam-do.png', 'Khăn đóng hoàn thiện nét lịch lãm cho áo dài nam.', 14, 2),
  ('Áo the nam nâu trầm', 1650000, '/assets/sac-viet/ao-dai-nam-xanh.png', 'Áo the nhẹ, phù hợp lễ cưới và dịp trang trọng.', 4, 2),
  ('Túi xách lục bình đan', 1590000, '/assets/sac-viet/tui-luc-binh.png', 'Túi thủ công từ sợi lục bình đan.', 2, 3),
  ('Khăn lụa vẽ tay', 490000, '/assets/sac-viet/nghe-nhan-lua.png', 'Khăn lụa với họa tiết thủ công truyền thống.', 16, 3),
  ('Bộ sưu tập Duyên Phố Hội', 2250000, '/assets/sac-viet/editorial-hoi-an.png', 'Set áo dài dành cho mùa lễ hội.', 5, 4),
  ('Bộ sưu tập Nét Huế', 2390000, '/assets/sac-viet/lookbook-hue.png', 'Tuyển chọn thiết kế thanh lịch mang hơi thở Huế.', 9, 4);
