import express from "express";
import { getPublicNavbar } from "../../controllers/navbarController.js";

const router = express.Router();

router.get("/", getPublicNavbar);

export default router;