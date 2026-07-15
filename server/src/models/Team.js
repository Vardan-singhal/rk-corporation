import mongoose from "mongoose";

const memberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    designation: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      required: true,
    },
  },
  {
    _id: true,
  }
);

const teamSchema = new mongoose.Schema(
  {
    description: {
      type: String,
      default: "",
      trim: true,
    },

    members: [memberSchema],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Team", teamSchema);