import Footer from "../models/Footer.js";
import asyncHandler from "../middleware/asyncHandler.js";

const getOrCreateFooter = async () => {
  let footer = await Footer.findOne();
  if (!footer) {
    footer = await Footer.create({});
  }
  return footer;
};

// @route  GET /api/admin/footer
// @access Private
export const getFooter = asyncHandler(async (req, res) => {
  const footer = await getOrCreateFooter();
  res.json({ success: true, data: footer });
});

// @route  GET /api/footer  (public)
// @access Public
export const getPublicFooter = asyncHandler(async (req, res) => {
  const footer = await getOrCreateFooter();
  res.json({ success: true, data: footer });
});

// @route  PUT /api/admin/footer
// @access Private
export const updateFooter = asyncHandler(async (req, res) => {
  const { description, address, phones, email } = req.body;

  const footer = await getOrCreateFooter();

  if (description !== undefined) footer.description = description;
  if (address !== undefined) footer.address = address;
  if (email !== undefined) footer.email = email;

  if (phones !== undefined) {
    footer.phones = (Array.isArray(phones) ? phones : [phones]).filter(
      (p) => p && p.trim()
    );
  }

  await footer.save();

  res.json({
    success: true,
    message: "Footer updated successfully.",
    data: footer,
  });
});