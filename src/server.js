import express from "express";
import dotenv from "dotenv";
import db from "./config/db.js";
import userRouter from "./routes/user.routes.js";
import productRoutes from "./routes/product.route.js";
import imageRoutes from "./routes/image.route.js";
import cors from "cors";
import validatorRoutes from "./routes/validator.routes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// FIX: validator ka alag base route
app.use("/api/validator", validatorRoutes);

// DB Connection
db();

// ROOT ROUTE
app.get("/", (req, res) => {
  res.send("shiva sikarwar");
});

// Other Routes
app.use("/api/users", userRouter);
app.use("/api/products", productRoutes);
app.use("/api/images", imageRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error("🔥 Error:", err.stack);
  res.status(err.statusCode || 500).json({ message: err.message });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
