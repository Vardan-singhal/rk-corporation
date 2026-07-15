import express from "express";
import authRoutes from "./authRoutes.js";
import galleryRoutes from "./galleryRoutes.js";
import teamRoutes from "./teamRoutes.js";
import categoryRoutes from "./categoryRoutes.js";
import footerRoutes from "./footerRoutes.js";
import contactRoutes from "./contactRoutes.js";
import enquiryRoutes from "./enquiryRoutes.js";
import jobRoutes from "./jobRoutes.js";
import applicationRoutes from "./applicationRoutes.js";
import blogRoutes from "./blogRoutes.js";
import productRoutes from "./productRoutes.js";
import navbarRoutes from "./navbarRoutes.js";

const router = express.Router();

router.use("/auth", authRoutes);

// Future modules will be mounted here as they're built, e.g.:
router.use("/categories", categoryRoutes);
router.use("/products", productRoutes);
router.use("/blogs", blogRoutes);
router.use("/gallery", galleryRoutes);
router.use("/jobs", jobRoutes);
router.use("/applications", applicationRoutes);
router.use("/team", teamRoutes);
router.use("/footer", footerRoutes);
router.use("/contact", contactRoutes);
router.use("/navbar", navbarRoutes);
router.use("/enquiries", enquiryRoutes);


export default router;