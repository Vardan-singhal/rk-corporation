import dotenv from "dotenv";
dotenv.config();

import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";
import Category from "../models/Category.js";

const FRONTEND_ROOT = "F:\\Jaikvik Projects\\R K Corporation\\client";

const PRODUCT_JSON_PATH = path.join(FRONTEND_ROOT, "src", "pages", "product", "Productdata.json");
const PRODUCT_IMAGE_DIR = path.join(FRONTEND_ROOT, "public", "assets", "image", "product category");

const KNOWN_FIELDS = ["id", "name", "image", "generalUse", "productType"];

const run = async () => {
  await connectDB();

  if (!fs.existsSync(PRODUCT_JSON_PATH)) {
    console.error(`Productdata.json not found at: ${PRODUCT_JSON_PATH}`);
    await mongoose.disconnect();
    return;
  }

  const raw = fs.readFileSync(PRODUCT_JSON_PATH, "utf-8").replace(/^\uFEFF/, "");
  const legacyCategories = JSON.parse(raw);

  const uploadDir = path.join(process.cwd(), "uploads", "products");
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  let created = 0;
  let skipped = 0;
  let missingImage = 0;
  let categoriesCreated = 0;

  for (const categoryGroup of legacyCategories) {
    const categoryName = categoryGroup.categoryName?.trim();
    if (!categoryName) continue;

    let category = await Category.findOne({
      name: { $regex: `^${categoryName}$`, $options: "i" },
    });

    if (!category) {
      category = await Category.create({ name: categoryName });
      console.log(`\nCreated missing category: "${categoryName}"`);
      categoriesCreated++;
    }

    for (const item of categoryGroup.products || []) {
      const alreadyExists = await Product.findOne({ name: item.name, category: category._id });
      if (alreadyExists) {
        console.log(`Skipping (already in DB): ${item.name}`);
        skipped++;
        continue;
      }

      const imageFilename = path.basename((item.image || "").trim());
      const sourcePath = path.join(PRODUCT_IMAGE_DIR, imageFilename);

      if (!imageFilename || !fs.existsSync(sourcePath)) {
        console.warn(`Image not found, skipping: ${sourcePath}`);
        missingImage++;
        continue;
      }

      const ext = path.extname(imageFilename);
      const destFilename = `${path
        .basename(imageFilename, ext)
        .replace(/[^a-zA-Z0-9-_]/g, "-")
        .toLowerCase()}-${Date.now()}${ext}`;
      const destPath = path.join(uploadDir, destFilename);

      fs.copyFileSync(sourcePath, destPath);

      const specifications = Object.entries(item)
        .filter(([key, value]) => !KNOWN_FIELDS.includes(key) && value !== null && value !== "")
        .map(([key, value]) => ({
          key: key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase()).trim(),
          value: String(value),
        }));

      await Product.create({
        name: item.name,
        category: category._id,
        productType: item.productType || "",
        generalUse: item.generalUse || "",
        specifications,
        image: `/uploads/products/${destFilename}`,
      });

      console.log(`Migrated: ${item.name} (${categoryName})`);
      created++;
    }
  }

  console.log(
    `\nDone. Created: ${created}, Skipped: ${skipped}, Missing images: ${missingImage}, Categories auto-created: ${categoriesCreated}`
  );
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Migration failed:", err.message);
  process.exit(1);
});