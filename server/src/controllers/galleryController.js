import Gallery from "../models/Gallery.js";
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
      console.error("Failed to delete media file:", err.message);
    }
  });
};

const resolveMediaType = (mimetype) => (mimetype.startsWith("video/") ? "video" : "image");

// @route  GET /api/admin/gallery
// @access Private
export const getAllGalleryItems = asyncHandler(async (req, res) => {
  const items = await Gallery.find().sort({ order: 1, createdAt: -1 });
  res.json({ success: true, data: items });
});

// @route  GET /api/gallery  (public)
// @access Public
export const getPublicGalleryItems = asyncHandler(async (req, res) => {
  const items = await Gallery.find().sort({ order: 1, createdAt: -1 });
  res.json({ success: true, data: items });
});

// @route  POST /api/admin/gallery
// @access Private
export const createGalleryItem = asyncHandler(async (req, res) => {
  const { title, order } = req.body;

  if (!req.file) {
    res.status(400);
    throw new Error("Image or video file is required");
  }

  if (!title) {
    deleteImageFile(`/uploads/gallery/${req.file.filename}`);
    res.status(400);
    throw new Error("Title is required");
  }

  const item = await Gallery.create({
    title,
    image: `/uploads/gallery/${req.file.filename}`,
    mediaType: resolveMediaType(req.file.mimetype),
    order: order || 0,
  });

  res.status(201).json({ success: true, data: item });
});

// @route  PUT /api/admin/gallery/:id
// @access Private
export const updateGalleryItem = asyncHandler(async (req, res) => {
  const item = await Gallery.findById(req.params.id);

  if (!item) {
    res.status(404);
    throw new Error("Gallery item not found");
  }

  const { title, order } = req.body;
  if (title) item.title = title;
  if (order !== undefined) item.order = order;

  if (req.file) {
    deleteImageFile(item.image);
    item.image = `/uploads/gallery/${req.file.filename}`;
    item.mediaType = resolveMediaType(req.file.mimetype);
  }

  await item.save();
  res.json({ success: true, data: item });
});

// @route  DELETE /api/admin/gallery/:id
// @access Private
export const deleteGalleryItem = asyncHandler(async (req, res) => {
  const item = await Gallery.findById(req.params.id);

  if (!item) {
    res.status(404);
    throw new Error("Gallery item not found");
  }

  deleteImageFile(item.image);
  await item.deleteOne();

  res.json({ success: true, message: "Gallery item deleted" });
});