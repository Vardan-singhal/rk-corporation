import Blog from "../models/Blog.js";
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
      console.error("Failed to delete blog image:", err.message);
    }
  });
};

// @route  GET /api/admin/blogs
// @access Private
export const getAllBlogs = asyncHandler(async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.json({ success: true, data: blogs });
});

// @route  GET /api/blogs  (public)
// @access Public
export const getPublicBlogs = asyncHandler(async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.json({ success: true, data: blogs });
});

// @route  GET /api/admin/blogs/:id
// @access Private
export const getBlogById = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) {
    res.status(404);
    throw new Error("Blog not found");
  }
  res.json({ success: true, data: blog });
});

// @route  GET /api/blogs/:id  (public)
// @access Public
export const getPublicBlogById = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) {
    res.status(404);
    throw new Error("Blog not found");
  }
  res.json({ success: true, data: blog });
});

// @route  POST /api/admin/blogs
// @access Private
export const createBlog = asyncHandler(async (req, res) => {
  const { title, category, description, content } = req.body;

  if (!req.file) {
    res.status(400);
    throw new Error("Cover image is required");
  }

  if (!title || !category || !description || !content) {
    deleteImageFile(`/uploads/blogs/${req.file.filename}`);
    res.status(400);
    throw new Error("Title, category, description, and content are required");
  }

  const blog = await Blog.create({
    title,
    category,
    description,
    content,
    image: `/uploads/blogs/${req.file.filename}`,
  });

  res.status(201).json({ success: true, data: blog });
});

// @route  PUT /api/admin/blogs/:id
// @access Private
export const updateBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    res.status(404);
    throw new Error("Blog not found");
  }

  const { title, category, description, content } = req.body;
  if (title !== undefined) blog.title = title;
  if (category !== undefined) blog.category = category;
  if (description !== undefined) blog.description = description;
  if (content !== undefined) blog.content = content;

  if (req.file) {
    deleteImageFile(blog.image);
    blog.image = `/uploads/blogs/${req.file.filename}`;
  }

  await blog.save();
  res.json({ success: true, data: blog });
});

// @route  DELETE /api/admin/blogs/:id
// @access Private
export const deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    res.status(404);
    throw new Error("Blog not found");
  }

  deleteImageFile(blog.image);
  await blog.deleteOne();

  res.json({ success: true, message: "Blog deleted" });
});