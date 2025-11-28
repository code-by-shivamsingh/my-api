import express from "express";
import { 
  createProduct, 
  getProducts, 
  getProductById, 
  deleteProduct,
  updateproduct
} from "../controllers/product.controller.js";

const router = express.Router();

router.post("/", createProduct);
router.get("/", getProducts);
router.get("/:id", getProductById);
router.delete("/:id", deleteProduct);
router.patch("/:id", updateproduct);  

export default router;
