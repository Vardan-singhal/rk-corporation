import express from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  reorderProducts,
  deleteProduct,
} from "../../controllers/productController.js";
import { protect } from "../../middleware/auth.js";
import upload from "../../middleware/upload.js";

const router = express.Router();

router.use(protect);

router.get("/", getAllProducts);
router.put("/reorder", reorderProducts); // must come before "/:id" so it isn't swallowed by that route
router.get("/:id", getProductById);
router.post("/", upload("products").single("image"), createProduct);
router.put("/:id", upload("products").single("image"), updateProduct);
router.delete("/:id", deleteProduct);

export default router;