import express from "express";
import { getFooter, updateFooter } from "../../controllers/footerController.js";
import { protect } from "../../middleware/auth.js";

const router = express.Router();

router.use(protect);

router.get("/", getFooter);
router.put("/", updateFooter);

export default router;