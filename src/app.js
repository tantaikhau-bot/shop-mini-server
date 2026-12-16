import cors from "cors";
import express from "express";
import categoryRoutes from "./routes/category.routes.js";
import orderRoutes from "./routes/order.routes.js";
import productRoutes from "./routes/product.routes.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";

const app = express();

import helmet from "helmet";
import authRoutes from "./routes/auth.routes.js";

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error("Thiếu JWT_SECRET trong .env (cần ít nhất 32 ký tự)");
}

app.use(helmet());                              // header bảo mật mặc định
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json({ limit: "100kb" }));       // giới hạn kích thước body

app.use("/api/auth", authRoutes);

app.get("/api/health", (_req, res) => res.json({ status: "ok", time: new Date().toISOString() }));
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/orders", orderRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
