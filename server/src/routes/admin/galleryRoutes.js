import express from "express";
import {
  getAllGalleryItems,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} from "../../controllers/galleryController.js";
import { protect } from "../../middleware/auth.js";
import galleryUpload from "../../middleware/galleryUpload.js";

const router = express.Router();

router.use(protect);

router.get("/", getAllGalleryItems);
router.post("/", galleryUpload.single("image"), createGalleryItem);
router.put("/:id", galleryUpload.single("image"), updateGalleryItem);
router.delete("/:id", deleteGalleryItem);

export default router;