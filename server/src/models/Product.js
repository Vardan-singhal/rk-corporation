import mongoose from "mongoose";


const specificationSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, trim: true },   
    value: { type: String, required: true, trim: true }, 
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    image: { type: String, required: true },
    productType: { type: String, trim: true }, 
    generalUse: { type: String, trim: true },  
    specifications: [specificationSchema],
    order: { type: Number, default: 0 }, 
    showInNav: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);