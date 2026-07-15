import dotenv from "dotenv";
dotenv.config();

import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";

// === Same data that used to live hardcoded in src/common/Navbar.jsx ===
// Each entry in CATEGORY_DATA becomes one Category, in this exact order.
// The last entry ("Other Products") absorbs everything that used to be
// in the old standalone `otherProducts` array — it is NOT a per-product
// category, it's one shared bucket, same as before.
const CATEGORY_DATA = [
  {
    name: "Stone CNC Router",
    products: [
      "Stone CNC Router",
      "Stone CNC Router Machine",
      "8x4 Feet Stone CNC Router",
      "Heavy Duty Stone CNC Router",
      "Multi Purpose Stone CNC Router",
      "Double Head Stone CNC Router",
      "Stone CNC Router Double Head",
      "Stone CNC Router With Rotary",
      "Marble Engraving CNC Router Machine",
      "3D Stone CNC Machine",
      "Stone cnc router machine model 2036",
      "Stone Profile Cutting Machine",
      "Stone cnc router model 2536 single head",
      "Stone Pillar Carving Machine Model 3036",
      "Multi Spindle CNC Router",
    ],
  },
  {
    name: "Stone Engraving CNC Router",
    products: [
      "Stone Engraving CNC Router",
      "Stone CNC Router Machine",
      "Stone Cutting CNC Router Machine",
      "Double Spindle Stone CNC Router",
      "Stone Carving CNC Machine",
      "Marble Engraving Stone CNC Router",
    ],
  },
  {
    name: "Wood Engraving CNC Router",
    products: ["Wood Engraving CNC Router Machine", "CNC Rotary Machine"],
  },
  {
    name: "Wood CNC Routers",
    products: [
      "Wood CNC Router",
      "Wood Cutting CNC Routers",
      "CNC Router",
      "Wood Pattern CNC Router",
    ],
  },
  {
    name: "Woodworking CNC Router",
    products: [
      "Pneumatic Tool Changing Woodworking CNC Router",
      "High Speed Woodworking CNC Router",
      "3D Woodworking CNC Router",
      "Vacuum Bed CNC Router",
    ],
  },
  {
    name: "Door CNC Router",
    products: [
      "Door Engraving CNC Router Machine",
      "Door Cutting CNC Router",
      "Wood Door CNC Router Machine",
      "Door CNC Router",
    ],
  },
  {
    name: "Furniture CNC Routers",
    products: ["Furniture CNC Router", "CNC Router"],
  },
  {
    // Everything that used to be in the old standalone `otherProducts`
    // array in Navbar.jsx goes here, under one shared category.
    name: "Other Products",
    products: [
      "Mini CNC Router",
      "Door ATC CNC Routers",
      "Metal Cutting CNC Router",
      "Pillar Carving Machine",
      "CNC Router With Rotary",
      "Automatic Tool Changing CNC Router",
      "Woodworking CNC Router With Dust Collector and Vacuum System",
      "Plasma Cutting Machine With Serrated Table",
      "Engraver CNC Router",
      "Multi-Head CNC Router",
      "4 Axis CNC Router",
      "Acrylic Flaming Machine",
      "Metal Laser Machine",
      "Wood Carving CNC Router",
      "Granite CNC Router",
      "Laser Engraving Machine",
      "Leather Cutting Machine",
      "CNC Router With 2 Spindle",
      "Glass Engraving CNC Machine",
    ],
  },
];

// The seeded products have no real photos (the old navbar only ever
// showed lucide icons, never actual images), so every seeded product
// points at this single placeholder until an admin replaces it via
// the Products screen. We generate it here so nothing 404s.
const PLACEHOLDER_REL_PATH = "/uploads/products/placeholder-product.png";
const TRANSPARENT_PNG_BASE64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";

const ensurePlaceholderImage = () => {
  const uploadDir = path.join(process.cwd(), "uploads", "products");
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const destPath = path.join(process.cwd(), PLACEHOLDER_REL_PATH.replace(/^\//, ""));
  if (!fs.existsSync(destPath)) {
    fs.writeFileSync(destPath, Buffer.from(TRANSPARENT_PNG_BASE64, "base64"));
    console.log(`Created placeholder image at ${PLACEHOLDER_REL_PATH}`);
  }
};

const run = async () => {
  await connectDB();
  ensurePlaceholderImage();

  let categoriesCreated = 0;
  let categoriesUpdated = 0;
  let productsCreated = 0;
  let productsSkipped = 0;

  for (let catIndex = 0; catIndex < CATEGORY_DATA.length; catIndex++) {
    const { name: categoryName, products: productNames } = CATEGORY_DATA[catIndex];

    let category = await Category.findOne({ name: categoryName });

    if (!category) {
      category = await Category.create({
        name: categoryName,
        order: catIndex,
        showInNav: true,
      });
      categoriesCreated++;
      console.log(`Created category: "${categoryName}" (order ${catIndex})`);
    } else {
      category.order = catIndex;
      category.showInNav = true;
      await category.save();
      categoriesUpdated++;
      console.log(`Updated category order: "${categoryName}" -> ${catIndex}`);
    }

    // De-dupe product names within a category (the old hardcoded list had
    // some repeats) while still preserving nav order via index.
    const uniqueNames = [...new Set(productNames)];

    for (let prodIndex = 0; prodIndex < uniqueNames.length; prodIndex++) {
      const productName = uniqueNames[prodIndex];

      const existing = await Product.findOne({ name: productName, category: category._id });

      if (existing) {
        existing.order = prodIndex;
        existing.showInNav = true;
        await existing.save();
        productsSkipped++;
        console.log(`  Already existed, reordered: "${productName}" -> ${prodIndex}`);
        continue;
      }

      await Product.create({
        name: productName,
        category: category._id,
        image: PLACEHOLDER_REL_PATH,
        order: prodIndex,
        showInNav: true,
      });
      productsCreated++;
      console.log(`  Created product: "${productName}" (order ${prodIndex})`);
    }
  }

  console.log(
    `\nDone.\nCategories — created: ${categoriesCreated}, updated: ${categoriesUpdated}\nProducts — created: ${productsCreated}, already existed (reordered): ${productsSkipped}`
  );

  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});