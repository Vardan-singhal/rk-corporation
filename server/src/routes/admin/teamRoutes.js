import express from "express";
import {
  getTeam,
  updateDescription,
  addMember,
  updateMember,
  deleteMember,
} from "../../controllers/teamController.js";

import {protect} from "../../middleware/auth.js";
import upload from "../../middleware/upload.js";

const router = express.Router();

router.get("/", protect, getTeam);

router.put("/description", protect, updateDescription);

router.post(
  "/member",
  protect,
  upload("team").single("image"),
  addMember
);

router.put(
  "/member/:id",
  protect,
  upload("team").single("image"),
  updateMember
);

router.delete(
  "/member/:id",
  protect,
  deleteMember
);

export default router;