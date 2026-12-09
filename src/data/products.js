// Lab 5: dữ liệu chỉ lưu trong bộ nhớ. Buổi sau sẽ thay bằng MySQL.
export const products = [
  { id: 1, name: "Áo dài đỏ Phố Hội", price: 890000, image: "/assets/sac-viet/ao-dai-ho-sen.png", category: "Nữ", stock: 12, description: "Áo dài thanh lịch lấy cảm hứng từ nhịp sống Phố Hội." },
  { id: 2, name: "Áo dài cách tân xanh ngọc", price: 1890000, image: "/assets/sac-viet/lookbook-hue.png", category: "Nữ", stock: 3, description: "Thiết kế xanh ngọc, hiện đại và thoải mái." },
  { id: 3, name: "Áo dài nam xanh hoa văn", price: 1290000, image: "/assets/sac-viet/ao-dai-nam-xanh.png", category: "Nam", stock: 6, description: "Tông xanh trầm lấy cảm hứng từ kiến trúc cổ Việt Nam." },
  { id: 4, name: "Áo dài đen tay voan", price: 1190000, image: "/assets/sac-viet/nghe-nhan-lua.png", category: "Nữ", stock: 5, description: "Phom áo dài tối giản với tay voan nhẹ." },
  { id: 5, name: "Áo dài nam đỏ thêu rồng", price: 2990000, image: "/assets/sac-viet/ao-dai-nam-do.png", category: "Nam", stock: 8, description: "Áo dài đỏ với điểm thêu rồng tinh tế." },
  { id: 6, name: "Túi xách lục bình đan", price: 1590000, image: "/assets/sac-viet/tui-luc-binh.png", category: "Phụ kiện", stock: 2, description: "Túi thủ công từ sợi lục bình đan." },
  { id: 7, name: "Áo dài lụa sen Hồ Tây", price: 1450000, image: "/assets/sac-viet/ao-dai-ho-sen.png", category: "Nữ", stock: 7, description: "Áo dài lụa mềm với họa tiết hoa sen." },
  { id: 8, name: "Khăn đóng truyền thống", price: 390000, image: "/assets/sac-viet/ao-dai-nam-do.png", category: "Nam", stock: 14, description: "Khăn đóng hoàn thiện nét lịch lãm cho áo dài nam." },
  { id: 9, name: "Khăn lụa vẽ tay", price: 490000, image: "/assets/sac-viet/nghe-nhan-lua.png", category: "Phụ kiện", stock: 16, description: "Khăn lụa với họa tiết thủ công truyền thống." },
  { id: 10, name: "Áo the nam nâu trầm", price: 1650000, image: "/assets/sac-viet/ao-dai-nam-xanh.png", category: "Nam", stock: 4, description: "Áo the nhẹ, phù hợp lễ cưới và dịp trang trọng." },
  { id: 11, name: "Bộ sưu tập Duyên Phố Hội", price: 2250000, image: "/assets/sac-viet/editorial-hoi-an.png", category: "Bộ sưu tập", stock: 5, description: "Set áo dài dành cho mùa lễ hội." },
  { id: 12, name: "Bộ sưu tập Nét Huế", price: 2390000, image: "/assets/sac-viet/lookbook-hue.png", category: "Bộ sưu tập", stock: 9, description: "Tuyển chọn thiết kế thanh lịch mang hơi thở Huế." }
];

let nextId = products.length + 1;
export const generateId = () => nextId++;
