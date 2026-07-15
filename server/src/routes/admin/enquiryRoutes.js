import express from "express";
import {
  getAllEnquiries,
  markEnquiryRead,
  deleteEnquiry,
} from "../../controllers/enquiryController.js";
import { protect } from "../../middleware/auth.js";

const router = express.Router();

router.use(protect);

router.get("/", getAllEnquiries);
router.put("/:id/read", markEnquiryRead);
router.delete("/:id", deleteEnquiry);

export default router;