import express from "express";
import { getPublicBlogs, getPublicBlogById } from "../../controllers/blogController.js";

const router = express.Router();

router.get("/", getPublicBlogs);
router.get("/:id", getPublicBlogById);

export default router;