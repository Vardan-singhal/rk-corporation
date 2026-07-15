import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    image: { type: String, required: true }, // /uploads/blogs/xyz.jpg
    description: { type: String, required: true, trim: true }, // short excerpt for cards
    content: { type: String, required: true }, // rich HTML from Tiptap
    readTime: { type: String }, // auto-calculated, e.g. "6 min read"
  },
  { timestamps: true }
);


blogSchema.pre("save", function (next) {
  if (this.isModified("content") || this.isNew) {
    const plainText = this.content.replace(/<[^>]*>/g, " ");
    const wordCount = plainText.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(wordCount / 200));
    this.readTime = `${minutes} min read`;
  }
  next();
});

export default mongoose.model("Blog", blogSchema);