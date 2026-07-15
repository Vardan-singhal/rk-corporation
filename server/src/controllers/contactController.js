import Contact from "../models/Contact.js";
import asyncHandler from "../middleware/asyncHandler.js";

const getOrCreateContact = async () => {
  let contact = await Contact.findOne();
  if (!contact) {
    contact = await Contact.create({});
  }
  return contact;
};

// @route  GET /api/admin/contact
// @access Private
export const getContact = asyncHandler(async (req, res) => {
  const contact = await getOrCreateContact();
  res.json({ success: true, data: contact });
});

// @route  GET /api/contact  (public)
// @access Public
export const getPublicContact = asyncHandler(async (req, res) => {
  const contact = await getOrCreateContact();
  res.json({ success: true, data: contact });
});

// @route  PUT /api/admin/contact
// @access Private
export const updateContact = asyncHandler(async (req, res) => {
  const { email, phones, address } = req.body;

  const contact = await getOrCreateContact();

  if (email !== undefined) contact.email = email;
  if (address !== undefined) contact.address = address;

  if (phones !== undefined) {
    contact.phones = (Array.isArray(phones) ? phones : [phones]).filter(
      (p) => p && p.trim()
    );
  }

  await contact.save();

  res.json({
    success: true,
    message: "Contact details updated successfully.",
    data: contact,
  });
});