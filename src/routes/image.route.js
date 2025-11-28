import express from "express";
import upload from "../middlewares/multer.js";
import {
  uploadImages,
  updateImages,
  getAllImages,
  getImageById,
  deleteImage
} from "../controllers/image.controller.js";

const router = express.Router();

// Upload multiple images
router.post("/upload", upload.array("images", 20), uploadImages);

// Add more images to existing document
router.patch("/:id", upload.array("images", 20), updateImages);

// Get all documents
router.get("/", getAllImages);

// Get single document
router.get("/:id", getImageById);

// Delete document + all images
router.delete("/:id", deleteImage);

export default router;
