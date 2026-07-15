import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";

// Matches the order categories originally appeared in the hardcoded
// src/common/Navbar.jsx `mainCategories` array (+ "Other Products" last).
const CATEGORY_ORDER = [
  "Stone CNC Router",
  "Stone Engraving CNC Router",
  "Wood Engraving CNC Router",
  "Wood CNC Routers",
  "Woodworking CNC Router",
  "Door CNC Router",
  "Furniture CNC Routers",
  "Other Products",
];

const run = async () => {
  await connectDB();

  let categoriesUpdated = 0;
  let categoriesMissing = 0;

  // === 1. Backfill category order + showInNav ===
  for (let i = 0; i < CATEGORY_ORDER.length; i++) {
    const name = CATEGORY_ORDER[i];
    const category = await Category.findOne({ name });

    if (!category) {
      console.warn(`Category not found, skipping: "${name}"`);
      categoriesMissing++;
      continue;
    }

    category.order = i;
    category.showInNav = true;
    await category.save();
    categoriesUpdated++;
    console.log(`Category order set: "${name}" -> ${i}`);
  }

  // Any category not in CATEGORY_ORDER (created later via the admin panel)
  // gets pushed to the end, in whatever order they currently sort by name.
  const knownNames = new Set(CATEGORY_ORDER);
  const extras = await Category.find({ name: { $nin: [...knownNames] } }).sort({ name: 1 });
  let nextOrder = CATEGORY_ORDER.length;
  for (const cat of extras) {
    cat.order = nextOrder++;
    cat.showInNav = true;
    await cat.save();
    categoriesUpdated++;
    console.log(`Extra category order set: "${cat.name}" -> ${cat.order}`);
  }

  // === 2. Backfill product order (per-category, by createdAt) + showInNav ===
  const allCategories = await Category.find();
  let productsUpdated = 0;

  for (const category of allCategories) {
    const products = await Product.find({ category: category._id }).sort({ createdAt: 1 });

    for (let i = 0; i < products.length; i++) {
      const product = products[i];
      product.order = i;
      product.showInNav = true;
      await product.save();
      productsUpdated++;
    }

    if (products.length > 0) {
      console.log(`Ordered ${products.length} product(s) in "${category.name}"`);
    }
  }

  console.log(
    `\nDone. Categories updated: ${categoriesUpdated} (missing: ${categoriesMissing}), Products updated: ${productsUpdated}.`
  );

  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});