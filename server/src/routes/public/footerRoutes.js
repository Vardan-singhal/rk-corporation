import express from "express";
import { getPublicFooter } from "../../controllers/footerController.js";

const router = express.Router();

router.get("/", getPublicFooter);

export default router;