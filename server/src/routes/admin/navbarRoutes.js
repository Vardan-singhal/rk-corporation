import express from "express";
import {
  getAdminNavbar,
  toggleCategoryNav,
  reorderCategoriesNav,
  toggleProductNav,
} from "../../controllers/navbarController.js";
import { protect } from "../../middleware/auth.js";

const router = express.Router();

router.use(protect);

router.get("/", getAdminNavbar);
router.put("/categories/reorder", reorderCategoriesNav); // before "/categories/:id" so it isn't swallowed
router.put("/categories/:id", toggleCategoryNav);
router.put("/products/:id", toggleProductNav);

export default router;