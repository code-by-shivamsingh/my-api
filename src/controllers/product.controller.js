import Product from "../models/product.model.js";

// CREATE
export const createProduct = async (req, res) => {
  try {
    const { name, price, description, imageUrl } = req.body;
    const product = await Product.create({ name, price, description, imageUrl });
    res.status(201).json({ message: "Product created", product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL
export const getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// GET BY ID
export const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
};

// DELETE
export const deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
};


// UPDATE PRODUCT
export const updateproduct = async (req, res) => {
  try {
    const { name, price, description, category } = req.body;

    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      { name, price, description, category },
      { new: true } 
    );

    if (!updated) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({
      message: "Product updated successfully",
      product: updated
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

