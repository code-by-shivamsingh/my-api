import Image from "../models/image.model.js";
import fs from "fs";

// 🔹 Upload multiple images (with document-level name & price)
export const uploadImages = async (req, res) => {
  try {
    const { name, price } = req.body;
    if (!name) return res.status(400).json({ message: "Name is required" });

    // Check if images exist
    const hasImages = req.files && req.files.length > 0;

    const imagesData = hasImages
      ? req.files.map(file => ({
          url: file.path.replace(/\\/g, "/"),
          type: file.mimetype,
          size: file.size,
        }))
      : [];

    const saved = await Image.create({
      name,
      price: price || "",
      images: imagesData
    });

    // ⭐ If images uploaded → show different message
    if (hasImages) {
      return res.status(201).json({
        message: "Image uploaded successfully",
        saved
      });
    }

    // ⭐ If no images uploaded → only data saved
    res.status(201).json({
      message: "Data saved successfully",
      saved
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🔹 Add more images or update name/price of an existing document
export const updateImages = async (req, res) => {
  try {
    const id = req.params.id;
    const existing = await Image.findById(id);
    if (!existing) return res.status(404).json({ message: "Document not found" });

    const { name, price } = req.body;

    // Update name and price if provided
    if (name) existing.name = name;
    if (price) existing.price = price;

    // Add new images if uploaded
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => ({
        url: file.path.replace(/\\/g, "/"),
        type: file.mimetype,
        size: file.size,
      }));
      existing.images.push(...newImages);
    }

    const updated = await existing.save();
    res.json({ message: "Document updated successfully", updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🔹 Get all image documents
export const getAllImages = async (req, res) => {
  try {
    const images = await Image.find();
    res.json(images);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🔹 Get single document by ID
export const getImageById = async (req, res) => {
  try {
    const img = await Image.findById(req.params.id);
    if (!img) return res.status(404).json({ message: "Document not found" });
    res.json(img);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🔹 Delete images + document
export const deleteImage = async (req, res) => {
  try {
    const doc = await Image.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Document not found" });

    // Delete each file from uploads folder
    doc.images.forEach(img => {
      fs.unlink(img.url, err => {
        if (err) console.log("File delete error:", err.message);
      });
    });

    // Delete document from DB
    await Image.findByIdAndDelete(req.params.id);

    res.json({ message: "Images deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
