import express from "express";
import { getPublicContact } from "../../controllers/contactController.js";

const router = express.Router();

router.get("/", getPublicContact);

export default router;