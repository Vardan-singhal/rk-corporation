import express from "express";
import publicGalleryRoutes from "./galleryRoutes.js";
import teamRoutes from "./teamRoutes.js";
import publicCategoryRoutes from "./categoryRoutes.js";
import publicFooterRoutes from "./footerRoutes.js";
import publicContactRoutes from "./contactRoutes.js";
import publicEnquiryRoutes from "./enquiryRoutes.js";
import publicJobRoutes from "./jobRoutes.js";
import publicBlogRoutes from "./blogRoutes.js";
import publicProductRoutes from "./productRoutes.js";
import publicNavbarRoutes from "./navbarRoutes.js";


const router = express.Router();


router.use("/categories", publicCategoryRoutes);
router.use("/products", publicProductRoutes);
router.use("/blogs", publicBlogRoutes);
router.use("/gallery", publicGalleryRoutes);
router.use("/jobs", publicJobRoutes);
router.use("/team", teamRoutes);
router.use("/footer", publicFooterRoutes);
router.use("/contact", publicContactRoutes);
router.use("/navbar", publicNavbarRoutes);
router.use("/contact", publicEnquiryRoutes); // POST only (form submission)

export default router;