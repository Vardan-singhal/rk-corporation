import Application from "../models/Application.js";
import Job from "../models/Job.js";
import asyncHandler from "../middleware/asyncHandler.js";

// @route  POST /api/jobs/:id/apply  (public, multipart)
// @access Public
export const applyToJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error("Job opening not found");
  }

  const { name, email, phone, coverLetter } = req.body;

  if (!name || !email) {
    res.status(400);
    throw new Error("Name and email are required.");
  }

  if (!req.file) {
    res.status(400);
    throw new Error("Resume file is required.");
  }

  const application = await Application.create({
    job: job._id,
    jobTitle: job.title,
    name,
    email,
    phone,
    coverLetter,
    resume: `/uploads/applications/${req.file.filename}`,
  });

  res.status(201).json({
    success: true,
    message: "Application submitted successfully.",
    data: application,
  });
});

// @route  GET /api/admin/applications
// @access Private
export const getAllApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find().sort({ createdAt: -1 });
  res.json({ success: true, data: applications });
});

// @route  PUT /api/admin/applications/:id/read
// @access Private
export const markApplicationRead = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id);

  if (!application) {
    res.status(404);
    throw new Error("Application not found");
  }

  application.isRead = true;
  await application.save();

  res.json({ success: true, data: application });
});

// @route  DELETE /api/admin/applications/:id
// @access Private
export const deleteApplication = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id);

  if (!application) {
    res.status(404);
    throw new Error("Application not found");
  }

  await application.deleteOne();

  res.json({ success: true, message: "Application deleted" });
});