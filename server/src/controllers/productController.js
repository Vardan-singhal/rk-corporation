import Product from "../models/Product.js";
import asyncHandler from "../middleware/asyncHandler.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const deleteImageFile = (imagePath) => {
  if (!imagePath) return;
  const absolutePath = path.join(__dirname, "..", "..", imagePath.replace(/^\//, ""));
  fs.unlink(absolutePath, (err) => {
    if (err && err.code !== "ENOENT") {
      console.error("Failed to delete product image:", err.message);
    }
  });
};

// Parses specifications sent as a JSON string from FormData (multipart requests
// can't send nested arrays directly, so the frontend stringifies this field)
const parseSpecifications = (raw) => {
  if (!raw) return [];
  try {
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((s) => s.key && s.value)
      .map((s) => ({ key: s.key.trim(), value: s.value.trim() }));
  } catch {
    return [];
  }
};

// @route  GET /api/admin/products
// @access Private
export const getAllProducts = asyncHandler(async (req, res) => {
  const products = await Product.find().populate("category", "name").sort({ order: 1, createdAt: -1 });
  res.json({ success: true, data: products });
});

// @route  GET /api/products  (public)
// @access Public
export const getPublicProducts = asyncHandler(async (req, res) => {
  const products = await Product.find().populate("category", "name").sort({ order: 1, createdAt: -1 });

  // Flatten specifications into top-level keys so the existing frontend's
  // generic "excludedKeys" rendering logic keeps working with zero changes.
  const flattened = products.map((p) => {
    const specsObject = Object.fromEntries(p.specifications.map((s) => [s.key, s.value]));
    return {
      id: p._id,
      name: p.name,
      image: p.image,
      generalUse: p.generalUse,
      productType: p.productType,
      categoryId: p.category?._id,
      categoryName: p.category?.name,
      ...specsObject,
    };
  });

  res.json({ success: true, data: flattened });
});

// @route  GET /api/admin/products/:id
// @access Private
export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate("category", "name");
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  res.json({ success: true, data: product });
});

// @route  GET /api/products/:id  (public)
// @access Public
export const getPublicProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate("category", "name");
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const specsObject = Object.fromEntries(product.specifications.map((s) => [s.key, s.value]));
  res.json({
    success: true,
    data: {
      id: product._id,
      name: product.name,
      image: product.image,
      generalUse: product.generalUse,
      productType: product.productType,
      categoryId: product.category?._id,
      categoryName: product.category?.name,
      ...specsObject,
    },
  });
});

// @route  POST /api/admin/products
// @access Private
export const createProduct = asyncHandler(async (req, res) => {
  const { name, category, productType, generalUse, order, specifications } = req.body;

  if (!req.file) {
    res.status(400);
    throw new Error("Product image is required");
  }

  if (!name || !category) {
    deleteImageFile(`/uploads/products/${req.file.filename}`);
    res.status(400);
    throw new Error("Name and category are required");
  }

  const product = await Product.create({
    name,
    category,
    productType,
    generalUse,
    order: order || 0,
    specifications: parseSpecifications(specifications),
    image: `/uploads/products/${req.file.filename}`,
  });

  res.status(201).json({ success: true, data: product });
});

// @route  PUT /api/admin/products/:id
// @access Private
export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const { name, category, productType, generalUse, order, specifications } = req.body;

  if (name !== undefined) product.name = name;
  if (category !== undefined) product.category = category;
  if (productType !== undefined) product.productType = productType;
  if (generalUse !== undefined) product.generalUse = generalUse;
  if (order !== undefined) product.order = order;
  if (specifications !== undefined) product.specifications = parseSpecifications(specifications);

  if (req.file) {
    deleteImageFile(product.image);
    product.image = `/uploads/products/${req.file.filename}`;
  }

  await product.save();
  res.json({ success: true, data: product });
});

// @route  PUT /api/admin/products/reorder
// @access Private
// Body: { items: [{ id, order }, ...] } — bulk-updates order values for drag-and-drop reordering
export const reorderProducts = asyncHandler(async (req, res) => {
  const { items } = req.body;

  if (!Array.isArray(items)) {
    res.status(400);
    throw new Error("items must be an array of { id, order }");
  }

  await Promise.all(
    items.map(({ id, order }) => Product.findByIdAndUpdate(id, { order }))
  );

  res.json({ success: true, message: "Order updated" });
});

// @route  DELETE /api/admin/products/:id
// @access Private
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  deleteImageFile(product.image);
  await product.deleteOne();

  res.json({ success: true, message: "Product deleted" });
});