import express from "express";
import { getPublicJobs } from "../../controllers/jobController.js";
import { applyToJob } from "../../controllers/applicationController.js";
import resumeUpload from "../../middleware/resumeUpload.js";

const router = express.Router();

router.get("/", getPublicJobs);
router.post("/:id/apply", resumeUpload("applications").single("resume"), applyToJob);

export default router;