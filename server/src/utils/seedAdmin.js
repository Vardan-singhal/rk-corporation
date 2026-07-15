import dotenv from "dotenv";
dotenv.config();

import connectDB from "../config/db.js";
import User from "../models/User.js";
import mongoose from "mongoose";

const run = async () => {
  await connectDB();

  const name = process.env.SEED_ADMIN_NAME || "Admin";
  const email = (process.env.SEED_ADMIN_EMAIL || "admin@example.com").toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD || "changeme123";

  const existing = await User.findOne({ email });
  if (existing) {
    console.log(`Admin already exists for ${email}. Skipping.`);
    await mongoose.disconnect();
    return;
  }

  const user = await User.create({ name, email, password });
  console.log(`Admin user created: ${user.email}`);
  console.log(`You can now log in with this email and the password set in .env`);

  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});