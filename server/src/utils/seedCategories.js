import dotenv from "dotenv";
dotenv.config();

import connectDB from "../config/db.js";
import Category from "../models/Category.js";
import mongoose from "mongoose";

// These match the 7 main categories currently hardcoded in
// src/common/Navbar.jsx (mainCategories array) on the frontend.
const categoryNames = [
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

  let created = 0;
  let skipped = 0;

  for (const name of categoryNames) {
    const existing = await Category.findOne({ name });

    if (existing) {
      console.log(`Skipping (already exists): ${name}`);
      skipped++;
      continue;
    }

    await Category.create({ name });
    console.log(`Created: ${name}`);
    created++;
  }

  console.log(`\nDone. Created ${created}, skipped ${skipped}.`);

  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});