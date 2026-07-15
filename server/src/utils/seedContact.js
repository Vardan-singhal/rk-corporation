import dotenv from "dotenv";
dotenv.config();

import connectDB from "../config/db.js";
import Contact from "../models/Contact.js";
import mongoose from "mongoose";

// These match the values previously hardcoded in
// src/pages/contact/Contact.jsx on the frontend.
const contactData = {
  email: "rkgroupcnc@gmail.com",
  phones: ["9872563981", "9988558289"],
  address: "Plot No. 322, Sector-Ecotech-1 Exten, Greater Noida",
};

const run = async () => {
  await connectDB();

  const existing = await Contact.findOne();

  if (existing) {
    existing.email = contactData.email;
    existing.phones = contactData.phones;
    existing.address = contactData.address;
    await existing.save();
    console.log("Contact document updated with original values.");
  } else {
    await Contact.create(contactData);
    console.log("Contact document created with original values.");
  }

  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});