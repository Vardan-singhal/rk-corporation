import Job from "../models/Job.js";
import asyncHandler from "../middleware/asyncHandler.js";

// @route  GET /api/admin/jobs
// @access Private
export const getAllJobs = asyncHandler(async (req, res) => {
  const jobs = await Job.find().sort({ createdAt: -1 });
  res.json({ success: true, data: jobs });
});

// @route  GET /api/jobs  (public)
// @access Public
export const getPublicJobs = asyncHandler(async (req, res) => {
  const jobs = await Job.find().sort({ createdAt: -1 });
  res.json({ success: true, data: jobs });
});

// @route  GET /api/admin/jobs/:id
// @access Private
export const getJobById = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  res.json({ success: true, data: job });
});

// @route  POST /api/admin/jobs
// @access Private
export const createJob = asyncHandler(async (req, res) => {
  const { title, department, type, location, experience, description } = req.body;

  if (!title || !department || !type || !location || !experience || !description) {
    res.status(400);
    throw new Error("All fields are required.");
  }

  const job = await Job.create({
    title,
    department,
    type,
    location,
    experience,
    description,
  });

  res.status(201).json({ success: true, data: job });
});

// @route  PUT /api/admin/jobs/:id
// @access Private
export const updateJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  const { title, department, type, location, experience, description } = req.body;

  if (title !== undefined) job.title = title;
  if (department !== undefined) job.department = department;
  if (type !== undefined) job.type = type;
  if (location !== undefined) job.location = location;
  if (experience !== undefined) job.experience = experience;
  if (description !== undefined) job.description = description;

  await job.save();

  res.json({ success: true, data: job });
});

// @route  DELETE /api/admin/jobs/:id
// @access Private
export const deleteJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  await job.deleteOne();

  res.json({ success: true, message: "Job deleted" });
});