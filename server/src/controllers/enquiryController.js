import Enquiry from "../models/Enquiry.js";
import asyncHandler from "../middleware/asyncHandler.js";

// @route  POST /api/contact/enquiry  (public)
// @access Public
export const createEnquiry = asyncHandler(async (req, res) => {
  const { name, email, phone, message } = req.body;

  if (!name || !email || !message) {
    res.status(400);
    throw new Error("Name, email and message are required.");
  }

  const enquiry = await Enquiry.create({ name, email, phone, message });

  res.status(201).json({
    success: true,
    message: "Enquiry submitted successfully.",
    data: enquiry,
  });
});

// @route  GET /api/admin/enquiries
// @access Private
export const getAllEnquiries = asyncHandler(async (req, res) => {
  const enquiries = await Enquiry.find().sort({ createdAt: -1 });
  res.json({ success: true, data: enquiries });
});

// @route  PUT /api/admin/enquiries/:id/read
// @access Private
export const markEnquiryRead = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findById(req.params.id);

  if (!enquiry) {
    res.status(404);
    throw new Error("Enquiry not found");
  }

  enquiry.isRead = true;
  await enquiry.save();

  res.json({ success: true, data: enquiry });
});

// @route  DELETE /api/admin/enquiries/:id
// @access Private
export const deleteEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findById(req.params.id);

  if (!enquiry) {
    res.status(404);
    throw new Error("Enquiry not found");
  }

  await enquiry.deleteOne();

  res.json({ success: true, message: "Enquiry deleted" });
});