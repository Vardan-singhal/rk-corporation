import mongoose from "mongoose";

const footerSchema = new mongoose.Schema(
  {
    description: {
      type: String,
      default: "",
      trim: true,
    },
    address: {
      type: String,
      default: "",
      trim: true,
    },
    phones: {
      type: [String],
      default: [],
    },
    email: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Footer", footerSchema);