import dotenv from "dotenv";
dotenv.config();

import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Blog from "../models/Blog.js";

// UPDATE THIS to your frontend project's root folder (the one containing "public")
const FRONTEND_ROOT = "F:\\Jaikvik Projects\\R K Corporation\\client";

const BLOG_JSON_PATH = path.join(FRONTEND_ROOT, "public", "data", "Blogdata.json");
const BLOG_IMAGE_DIR = path.join(FRONTEND_ROOT, "public", "assets", "image", "Blog");

const run = async () => {
  await connectDB();

  if (!fs.existsSync(BLOG_JSON_PATH)) {
    console.error(`Blogdata.json not found at: ${BLOG_JSON_PATH}`);
    await mongoose.disconnect();
    return;
  }

  const raw = fs.readFileSync(BLOG_JSON_PATH, "utf-8").replace(/^\uFEFF/, ""); // strip BOM if present
  const legacyBlogs = JSON.parse(raw);

  const uploadDir = path.join(process.cwd(), "uploads", "blogs");
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  let created = 0;
  let skipped = 0;
  let missing = 0;

  for (const item of legacyBlogs) {
    const alreadyExists = await Blog.findOne({ title: item.title });
    if (alreadyExists) {
      console.log(`Skipping (already in DB): ${item.title}`);
      skipped++;
      continue;
    }

    // The JSON has stray leading spaces in some image paths, e.g. " /assets/image/Blog/x.png"
    const imageFilename = path.basename(item.image.trim());
    const sourcePath = path.join(BLOG_IMAGE_DIR, imageFilename);

    if (!fs.existsSync(sourcePath)) {
      console.warn(`Image not found, skipping: ${sourcePath}`);
      missing++;
      continue;
    }

    const ext = path.extname(imageFilename);
    const destFilename = `${path
      .basename(imageFilename, ext)
      .replace(/[^a-zA-Z0-9-_]/g, "-")
      .toLowerCase()}-${Date.now()}${ext}`;
    const destPath = path.join(uploadDir, destFilename);

    fs.copyFileSync(sourcePath, destPath);

    // Old content was plain text (no HTML), so wrap it in a single paragraph
    // for the Tiptap-based renderer. Admin can reformat with the editor later.
    const contentHtml = `<p>${item.content}</p>`;

    const blog = new Blog({
      title: item.title,
      category: item.category,
      description: item.description,
      content: contentHtml,
      image: `/uploads/blogs/${destFilename}`,
    });

    // Preserve the original publish date instead of using "now"
    if (item.date) {
      const parsedDate = new Date(item.date);
      if (!isNaN(parsedDate)) {
        blog.createdAt = parsedDate;
      }
    }

    await blog.save();

    console.log(`Migrated: ${item.title}`);
    created++;
  }

  console.log(`\nDone. Created: ${created}, Skipped: ${skipped}, Missing images: ${missing}`);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Migration failed:", err.message);
  process.exit(1);
});