import bcrypt from "bcryptjs";
import pool from "../config/db.js";

const [email, password, fullName = "Quản trị viên"] = process.argv.slice(2);
if (!email || !password) {
  console.log('Cách dùng: npm run create-admin -- admin@shopmini.vn MatKhau123 "Quản trị viên"');
  process.exit(1);
}

const { registerSchema } = await import("../validators/auth.schema.js");
registerSchema.parse({email,password,fullName});
const passwordHash = await bcrypt.hash(password, 10);
await pool.query(
  `INSERT INTO users (full_name, email, password_hash, role) VALUES (?, ?, ?, 'admin')`,
  [fullName, email.trim().toLowerCase(), passwordHash]
);
console.log(`Đã tạo admin: ${email}`);
await pool.end();
