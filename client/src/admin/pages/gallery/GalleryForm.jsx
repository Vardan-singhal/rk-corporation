import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import * as galleryService from "../../services/galleryService";
import MediaUploader from "../../components/ui/MediaUploader";

const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(/\/api$/, "");

const GalleryForm = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [order, setOrder] = useState(0);
  const [file, setFile] = useState(null);
  const [existingMediaUrl, setExistingMediaUrl] = useState(null);
  const [existingMediaType, setExistingMediaType] = useState("image");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    if (!isEdit) return;
    const fetchItem = async () => {
      try {
        const items = await galleryService.getGalleryItems();
        const item = items.find((i) => i._id === id);
        if (!item) {
          setError("Gallery item not found");
          return;
        }
        setTitle(item.title);
        setOrder(item.order);
        setExistingMediaUrl(`${API_ORIGIN}${item.image}`);
        setExistingMediaType(item.mediaType);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load item");
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!isEdit && !file) {
      setError("Please select an image or video");
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("order", order);
      if (file) formData.append("image", file);

      if (isEdit) {
        await galleryService.updateGalleryItem(id, formData);
      } else {
        await galleryService.createGalleryItem(formData);
      }
      navigate("/admin/gallery");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save item");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="text-gray-500 text-sm">Loading...</p>;

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-semibold text-[#02112B] mb-6">
        {isEdit ? "Edit Gallery Item" : "Add Gallery Item"}
      </h1>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
        <MediaUploader
          existingMediaUrl={existingMediaUrl}
          existingMediaType={existingMediaType}
          onFileSelect={setFile}
        />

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
          <label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label>
          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2457AA]"
          />
          <p className="text-xs text-gray-400 mt-1">Lower numbers appear first.</p>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="bg-[#2457AA] text-white px-5 py-2 rounded-md text-sm hover:bg-[#1d4685] disabled:opacity-60"
          >
            {submitting ? "Saving..." : isEdit ? "Update" : "Create"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/gallery")}
            className="px-5 py-2 rounded-md text-sm border border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default GalleryForm;