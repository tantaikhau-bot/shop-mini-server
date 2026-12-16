import app from "./app.js";
import pool from "./config/db.js";

const PORT = process.env.PORT || 4000;

try {
  await pool.query("SELECT 1");
  app.listen(PORT, process.env.HOST || "localhost", () => console.log(`Sắc Việt API đang chạy tại http://localhost:${PORT}`));
} catch (error) {
  console.error("Không thể kết nối MySQL:", error.message);
  process.exit(1);
}
