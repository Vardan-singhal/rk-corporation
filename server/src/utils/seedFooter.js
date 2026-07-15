import dotenv from "dotenv";
dotenv.config();

import connectDB from "../config/db.js";
import Footer from "../models/Footer.js";
import mongoose from "mongoose";

// These match the values previously hardcoded in
// src/common/Footer.jsx on the frontend.
const footerData = {
  description:
    "We are a leading manufacturer of high-performance CNC Router Machines, delivering cutting-edge solutions for industries across India and abroad. With years of expertise in precision engineering, we specialize in designing and producing machines that offer superior accuracy, efficiency, and durability.",
  address:
    "Plot No. 322, Sector-Ecotech-1 Exten, Greater Noida - 201310, Uttar Pradesh, India",
  phones: ["9872563981", "9988558289"],
  email: "rkgroupcnc@gmail.com",
};

const run = async () => {
  await connectDB();

  const existing = await Footer.findOne();

  if (existing) {
    existing.description = footerData.description;
    existing.address = footerData.address;
    existing.phones = footerData.phones;
    existing.email = footerData.email;
    await existing.save();
    console.log("Footer document updated with original values.");
  } else {
    await Footer.create(footerData);
    console.log("Footer document created with original values.");
  }

  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});