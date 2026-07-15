import Category from "../models/Category.js";
import Product from "../models/Product.js";
import asyncHandler from "../middleware/asyncHandler.js";

// @route  GET /api/admin/navbar
// @access Private
// Returns every category (in nav order) with its products nested underneath
// (also in nav order), so the admin screen can toggle visibility and
// reorder both categories and products in one place.
export const getAdminNavbar = asyncHandler(async (req, res) => {
  const [categories, products] = await Promise.all([
    Category.find().sort({ order: 1, name: 1 }),
    Product.find().sort({ order: 1, createdAt: -1 }),
  ]);

  const data = categories.map((cat) => ({
    _id: cat._id,
    name: cat.name,
    order: cat.order,
    showInNav: cat.showInNav,
    products: products
      .filter((p) => String(p.category) === String(cat._id))
      .map((p) => ({
        _id: p._id,
        name: p.name,
        image: p.image,
        order: p.order,
        showInNav: p.showInNav,
      })),
  }));

  res.json({ success: true, data });
});

// @route  PUT /api/admin/navbar/categories/:id
// @access Private
// Body: { showInNav }
export const toggleCategoryNav = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    res.status(404);
    throw new Error("Category not found");
  }

  const { showInNav } = req.body;

  if (showInNav === undefined) {
    res.status(400);
    throw new Error("showInNav is required");
  }

  category.showInNav = showInNav;
  await category.save();

  res.json({ success: true, data: category });
});

// @route  PUT /api/admin/navbar/categories/reorder
// @access Private
// Body: { items: [{ id, order }, ...] }
export const reorderCategoriesNav = asyncHandler(async (req, res) => {
  const { items } = req.body;

  if (!Array.isArray(items)) {
    res.status(400);
    throw new Error("items must be an array of { id, order }");
  }

  await Promise.all(
    items.map(({ id, order }) => Category.findByIdAndUpdate(id, { order }))
  );

  res.json({ success: true, message: "Category order updated" });
});

// @route  PUT /api/admin/navbar/products/:id
// @access Private
// Body: { showInNav }
// Lightweight endpoint (no image/multipart needed) just for the nav toggle.
export const toggleProductNav = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  const { showInNav } = req.body;

  if (showInNav === undefined) {
    res.status(400);
    throw new Error("showInNav is required");
  }

  product.showInNav = showInNav;
  await product.save();

  res.json({ success: true, data: product });
});

// @route  GET /api/navbar  (public)
// @access Public
// Returns only nav-visible categories with only their nav-visible products,
// both already in the right order, ready for the site header to render.
export const getPublicNavbar = asyncHandler(async (req, res) => {
  const [categories, products] = await Promise.all([
    Category.find({ showInNav: true }).sort({ order: 1, name: 1 }),
    Product.find({ showInNav: true }).sort({ order: 1, createdAt: -1 }),
  ]);

  const data = categories
    .map((cat) => ({
      id: cat._id,
      name: cat.name,
      products: products
        .filter((p) => String(p.category) === String(cat._id))
        .map((p) => ({
          id: p._id,
          name: p.name,
          image: p.image,
          link: `/product/${p._id}`,
        })),
    }))
    // A category with nothing visible under it isn't useful in the dropdown
    .filter((cat) => cat.products.length > 0);

  res.json({ success: true, data });
});