import dotenv from "dotenv";
dotenv.config();

import connectDB from "../config/db.js";
import Job from "../models/Job.js";
import mongoose from "mongoose";

// These match the job openings previously hardcoded in
// src/pages/career/Career.jsx on the frontend.
const jobs = [
  {
    title: "CNC Machine Operator",
    department: "Production",
    type: "Full-time",
    location: "Detroit, MI",
    experience: "Mid-level",
    description:
      "Operate and maintain CNC router machines, ensuring precision manufacturing of components.",
  },
  {
    title: "Mechanical Engineer",
    department: "Engineering",
    type: "Full-time",
    location: "Chicago, IL",
    experience: "Senior",
    description:
      "Design and improve CNC router systems, working on mechanical components and systems.",
  },
  {
    title: "Software Developer",
    department: "R&D",
    type: "Full-time",
    location: "Remote",
    experience: "Mid-level",
    description:
      "Develop control software for our CNC router machines and interface applications.",
  },
  {
    title: "Technical Support Specialist",
    department: "Customer Service",
    type: "Full-time",
    location: "Cleveland, OH",
    experience: "Entry-level",
    description:
      "Provide technical support to customers using our CNC router machines.",
  },
  {
    title: "Sales Representative",
    department: "Sales",
    type: "Full-time",
    location: "Multiple Locations",
    experience: "Mid-level",
    description:
      "Sell our CNC router machines to businesses in manufacturing and woodworking industries.",
  },
  {
    title: "Production Intern",
    department: "Production",
    type: "Internship",
    location: "Detroit, MI",
    experience: "Intern",
    description:
      "Learn about CNC machining processes and assist our production team.",
  },
];

const run = async () => {
  await connectDB();

  let created = 0;
  let skipped = 0;

  for (const job of jobs) {
    const existing = await Job.findOne({ title: job.title });

    if (existing) {
      console.log(`Skipping (already exists): ${job.title}`);
      skipped++;
      continue;
    }

    await Job.create(job);
    console.log(`Created: ${job.title}`);
    created++;
  }

  console.log(`\nDone. Created ${created}, skipped ${skipped}.`);

  await mongoose.disconnect();
};

run().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});