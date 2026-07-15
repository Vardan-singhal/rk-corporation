import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2, Plus } from "lucide-react";
import * as blogService from "../../services/blogService";
import ConfirmModal from "../../components/ui/ConfirmModal";

const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(/\/api$/, "");

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const data = await blogService.getBlogs();
      setBlogs(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await blogService.deleteBlog(deleteTarget._id);
      setBlogs((prev) => prev.filter((b) => b._id !== deleteTarget._id));
      setDeleteTarget(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete blog");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-[#02112B]">Blogs</h1>
        <Link
          to="/admin/blogs/new"
          className="flex items-center gap-1 bg-[#2457AA] text-white text-sm px-4 py-2 rounded-md hover:bg-[#1d4685]"
        >
          <Plus size={16} /> New Blog
        </Link>
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow border divide-y">
        {loading ? (
          <p className="p-5 text-gray-500 text-sm">Loading...</p>
        ) : blogs.length === 0 ? (
          <p className="p-5 text-center text-gray-500 text-sm">No blogs yet.</p>
        ) : (
          blogs.map((blog) => (
            <div key={blog._id} className="flex items-center gap-4 px-5 py-4">
              <img
                src={`${API_ORIGIN}${blog.image}`}
                alt={blog.title}
                className="w-16 h-16 rounded-md object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-gray-800 truncate">{blog.title}</h3>
                <div className="flex flex-wrap gap-2 mt-1 text-xs text-gray-500">
                  <span className="bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full">
                    {blog.category}
                  </span>
                  <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{blog.readTime}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Link
                  to={`/admin/blogs/${blog._id}/edit`}
                  className="flex items-center gap-1 text-[#2457AA] text-sm hover:underline"
                >
                  <Pencil size={14} /> Edit
                </Link>
                <button
                  onClick={() => setDeleteTarget(blog)}
                  className="flex items-center gap-1 text-red-600 text-sm hover:underline"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Blog"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
};

export default BlogList;