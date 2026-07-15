import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import * as blogService from "../../services/blogService";
import ImageUploader from "../../components/ui/ImageUploader";
import RichTextEditor from "../../components/ui/RichTextEditor";

const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(/\/api$/, "");

const BlogForm = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);
  const [existingImageUrl, setExistingImageUrl] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    if (!isEdit) return;
    const fetchBlog = async () => {
      try {
        const blog = await blogService.getBlogById(id);
        setTitle(blog.title);
        setCategory(blog.category);
        setDescription(blog.description);
        setContent(blog.content);
        setExistingImageUrl(`${API_ORIGIN}${blog.image}`);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load blog");
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!isEdit && !file) {
      setError("Please select a cover image");
      return;
    }
    if (!content || content === "<p></p>") {
      setError("Blog content cannot be empty");
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("category", category);
      formData.append("description", description);
      formData.append("content", content);
      if (file) formData.append("image", file);

      if (isEdit) {
        await blogService.updateBlog(id, formData);
      } else {
        await blogService.createBlog(formData);
      }
      navigate("/admin/blogs");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save blog");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="text-gray-500 text-sm">Loading...</p>;

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold text-[#02112B] mb-6">
        {isEdit ? "Edit Blog" : "New Blog"}
      </h1>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
        <ImageUploader existingImageUrl={existingImageUrl} onFileSelect={setFile} label="Cover Image" />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2457AA]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <input
            type="text"
            required
            placeholder="e.g. Wood CNC Router"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2457AA]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Short Description <span className="text-gray-400 font-normal">(shown on blog cards)</span>
          </label>
          <textarea
            required
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2457AA]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
          <RichTextEditor value={content} onChange={setContent} />
          <p className="text-xs text-gray-400 mt-1">Read time is calculated automatically from content length.</p>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="bg-[#2457AA] text-white px-5 py-2 rounded-md text-sm hover:bg-[#1d4685] disabled:opacity-60"
          >
            {submitting ? "Saving..." : isEdit ? "Update" : "Publish"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/blogs")}
            className="px-5 py-2 rounded-md text-sm border border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default BlogForm;