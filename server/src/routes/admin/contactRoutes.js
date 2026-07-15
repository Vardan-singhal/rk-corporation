import express from "express";
import { getContact, updateContact } from "../../controllers/contactController.js";
import { protect } from "../../middleware/auth.js";

const router = express.Router();

router.use(protect);

router.get("/", getContact);
router.put("/", updateContact);

export default router;