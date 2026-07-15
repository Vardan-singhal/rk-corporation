import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    email: { type: String, default: "", trim: true },
    phones: { type: [String], default: [] },
    address: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("Contact", contactSchema);