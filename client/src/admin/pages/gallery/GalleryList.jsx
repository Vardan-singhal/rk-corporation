import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2, Plus, PlayCircle } from "lucide-react";
import * as galleryService from "../../services/galleryService";
import ConfirmModal from "../../components/ui/ConfirmModal";

const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(/\/api$/, "");

const GalleryList = () => {
  const [items, setItems] = useState([]);
  const [activeTab, setActiveTab] = useState("image"); // "image" | "video"
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const data = await galleryService.getGalleryItems();
      setItems(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load gallery items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await galleryService.deleteGalleryItem(deleteTarget._id);
      setItems((prev) => prev.filter((i) => i._id !== deleteTarget._id));
      setDeleteTarget(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete item");
    } finally {
      setDeleting(false);
    }
  };

  const filteredItems = items.filter((item) => item.mediaType === activeTab);
  const imageCount = items.filter((i) => i.mediaType === "image").length;
  const videoCount = items.filter((i) => i.mediaType === "video").length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-[#02112B]">Gallery</h1>
        <Link
          to="/admin/gallery/new"
          className="flex items-center gap-1 bg-[#2457AA] text-white text-sm px-4 py-2 rounded-md hover:bg-[#1d4685]"
        >
          <Plus size={16} /> Add {activeTab === "image" ? "Image" : "Video"}
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("image")}
          className={`px-5 py-2.5 text-sm font-medium border-b-2 transition ${
            activeTab === "image"
              ? "border-[#2457AA] text-[#2457AA]"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Images ({imageCount})
        </button>
        <button
          onClick={() => setActiveTab("video")}
          className={`px-5 py-2.5 text-sm font-medium border-b-2 transition ${
            activeTab === "video"
              ? "border-[#2457AA] text-[#2457AA]"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Videos ({videoCount})
        </button>
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-gray-500 text-sm">Loading...</p>
      ) : filteredItems.length === 0 ? (
        <p className="text-gray-500 text-sm">
          No {activeTab === "image" ? "images" : "videos"} yet.
        </p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredItems.map((item) => (
            <div key={item._id} className="bg-white rounded-lg border border-gray-100 shadow-sm overflow-hidden">
              <div className="relative w-full h-32 bg-black">
                {item.mediaType === "video" ? (
                  <>
                    <video src={`${API_ORIGIN}${item.image}`} className="w-full h-full object-cover" muted />
                    <PlayCircle
                      size={28}
                      className="absolute inset-0 m-auto text-white/90 drop-shadow"
                    />
                  </>
                ) : (
                  <img
                    src={`${API_ORIGIN}${item.image}`}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="p-3">
                <p className="text-sm font-medium text-[#02112B] truncate">{item.title}</p>
                <div className="flex justify-between items-center mt-2">
                  <Link
                    to={`/admin/gallery/${item._id}/edit`}
                    className="text-xs flex items-center gap-1 text-[#2457AA] hover:underline"
                  >
                    <Pencil size={12} /> Edit
                  </Link>
                  <button
                    onClick={() => setDeleteTarget(item)}
                    className="text-xs flex items-center gap-1 text-red-600 hover:underline"
                  >
                    <Trash2 size={12} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete item"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? This cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
};

export default GalleryList;