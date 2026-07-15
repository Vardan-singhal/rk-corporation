import dotenv from "dotenv";
dotenv.config();

import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Gallery from "../models/Gallery.js";

const IMAGE_SOURCE_DIR = "F:\\Jaikvik Projects\\R K Corporation\\client\\public\\assets\\image\\Product";
const VIDEO_SOURCE_DIR = "F:\\Jaikvik Projects\\R K Corporation\\client\\public\\assets\\video";

const legacyImages = [
  { title: "Stone cnc router machine 4 head", file: "Stone-cnc-router-machine4-head.jpg", order: 1 },
  { title: "Stone cnc router machine model 2036", file: "Stone-cnc-router-machine-model-2036.jpg", order: 2 },
  { title: "Stone cnc router model 2536 single head", file: "Stone-cnc-router model-no-2536-single-head.jpg", order: 3 },
  { title: "Wood cnc router machine multi head", file: "Wood-cnc-router-machine-multi-head.jpg", order: 4 },
  { title: "Stone profile cutting machine", file: "Stone-profile-cutting-machine.jpg", order: 5 },
  { title: "Wood auto tools changer cnc router machine multi", file: "Wood-AUTO-TOOLS-CHANGER-cnc-router-machine-multi.png", order: 6 },
  { title: "Wood cnc router model 1325", file: "Wood-cnc-route-model-no-1325.jpg", order: 7 },
  { title: "Metal engraving cnc model 4040", file: "Metal-engraving-cnc-model-4040.jpg", order: 8 },
  { title: "Metal engraving cnc machine model 6090", file: "Metal-engraving-cnc-machine-model-6090.jpg", order: 9 },
  { title: "Pattern cnc router machine model 1325", file: "Pattern-cnc-router-machine-model-1325.png", order: 10 },
  { title: "Cnc router machine model 1325 with rotary axis", file: "Cnc-router-machine-model-no-1325-with-rotary-axis.jpg", order: 11 },
  { title: "Stone piller carving machine model 3036", file: "Stone-piller-carving-machine-model-no-3036.jpg", order: 12 },
];

const legacyVideos = [
  { title: "Video 1", file: "WhatsApp Video 2025-07-25 at 12.12.01_cf1be1d8.mp4", order: 1 },
  { title: "Video 2", file: "stone-machine1.mp4", order: 2 },
  { title: "Video 3", file: "stone-machine2.mp4", order: 3 },
  { title: "Video 4", file: "WhatsApp Video 2025-07-25 at 12.38.38_aa5a5dbf.mp4", order: 4 },
];

const migrateItem = async ({ title, file, order, sourceDir, mediaType, uploadDir }) => {
  const alreadyExists = await Gallery.findOne({ title, mediaType });
  if (alreadyExists) {
    console.log(`Skipping (already in DB): ${title}`);
    return "skipped";
  }

  const sourcePath = path.join(sourceDir, file);
  if (!fs.existsSync(sourcePath)) {
    console.warn(`File not found, skipping: ${sourcePath}`);
    return "missing";
  }

  const ext = path.extname(file);
  const destFilename = `${path
    .basename(file, ext)
    .replace(/[^a-zA-Z0-9-_]/g, "-")
    .toLowerCase()}-${Date.now()}${ext}`;
  const destPath = path.join(uploadDir, destFilename);

  fs.copyFileSync(sourcePath, destPath);

  await Gallery.create({
    title,
    image: `/uploads/gallery/${destFilename}`,
    mediaType,
    order,
  });

  console.log(`Migrated (${mediaType}): ${title}`);
  return "created";
};

const run = async () => {
  await connectDB();

  const uploadDir = path.join(process.cwd(), "uploads", "gallery");
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const stats = { created: 0, skipped: 0, missing: 0 };

  console.log("--- Migrating images ---");
  for (const item of legacyImages) {
    const result = await migrateItem({
      ...item,
      sourceDir: IMAGE_SOURCE_DIR,
      mediaType: "image",
      uploadDir,
    });
    stats[result]++;
  }

  console.log("\n--- Migrating videos ---");
  for (const item of legacyVideos) {
    const result = await migrateItem({
      ...item,
      sourceDir: VIDEO_SOURCE_DIR,
      mediaType: "video",
      uploadDir,
    });
    stats[result]++;
  }

  console.log(`\nDone. Created: ${stats.created}, Skipped: ${stats.skipped}, Missing: ${stats.missing}`);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Migration failed:", err.message);
  process.exit(1);
});