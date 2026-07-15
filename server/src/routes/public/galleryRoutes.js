import express from "express";
import { getPublicGalleryItems } from "../../controllers/galleryController.js";

const router = express.Router();

router.get("/", getPublicGalleryItems);

export default router;