import Category from "../models/Category.js";
import asyncHandler from "../middleware/asyncHandler.js";

// @route  GET /api/admin/categories
// @access Private
export const getAllCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({ order: 1, name: 1 });
  res.json({ success: true, data: categories });
});

// @route  POST /api/admin/categories
// @access Private
export const createCategory = asyncHandler(async (req, res) => {
  const { name } = req.body;

  if (!name || !name.trim()) {
    res.status(400);
    throw new Error("Category name is required");
  }

  // New categories go to the end of the nav order by default
  const last = await Category.findOne().sort({ order: -1 });
  const nextOrder = last ? last.order + 1 : 0;

  const category = await Category.create({ name: name.trim(), order: nextOrder });

  res.status(201).json({ success: true, data: category });
});

// @route  PUT /api/admin/categories/:id
// @access Private
export const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }

  const { name } = req.body;

  if (!name || !name.trim()) {
    res.status(400);
    throw new Error("Category name is required");
  }

  category.name = name.trim();
  await category.save();

  res.json({ success: true, data: category });
});

// @route  DELETE /api/admin/categories/:id
// @access Private
export const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }

  await category.deleteOne();

  res.json({ success: true, message: "Category deleted" });
});

export const getPublicCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({ order: 1, name: 1 });
  res.json({ success: true, data: categories });
});