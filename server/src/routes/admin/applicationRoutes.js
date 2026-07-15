import express from "express";
import {
  getAllApplications,
  markApplicationRead,
  deleteApplication,
} from "../../controllers/applicationController.js";
import { protect } from "../../middleware/auth.js";

const router = express.Router();

router.use(protect);

router.get("/", getAllApplications);
router.put("/:id/read", markApplicationRead);
router.delete("/:id", deleteApplication);

export default router;