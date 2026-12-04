import { Router } from "express";
import productRoutes from "./product.routes";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

router.use("/products", productRoutes);
// router.use("/auth", authRoutes);

export default router;
