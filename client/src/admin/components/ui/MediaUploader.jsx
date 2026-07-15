import { useState, useEffect } from "react";
import { Upload, X, Video } from "lucide-react";

// `existingMediaUrl` + `existingMediaType` = currently saved media (for edit mode)
// `onFileSelect(file)` fires whenever a new file is picked, `null` when cleared
const MediaUploader = ({ existingMediaUrl, existingMediaType, onFileSelect }) => {
  const [preview, setPreview] = useState(existingMediaUrl || null);
  const [previewType, setPreviewType] = useState(existingMediaType || "image");

  useEffect(() => {
    setPreview(existingMediaUrl || null);
    setPreviewType(existingMediaType || "image");
  }, [existingMediaUrl, existingMediaType]);

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setPreviewType(file.type.startsWith("video/") ? "video" : "image");
    onFileSelect(file);
  };

  const handleClear = () => {
    setPreview(null);
    onFileSelect(null);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Image or Video</label>
      {preview ? (
        <div className="relative w-48 h-48 rounded-md overflow-hidden border border-gray-200 bg-black">
          {previewType === "video" ? (
            <video src={preview} className="w-full h-full object-cover" controls muted />
          ) : (
            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
          )}
          <button
            type="button"
            onClick={handleClear}
            className="absolute top-1 right-1 bg-white rounded-full p-1 shadow hover:bg-gray-100"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center w-48 h-48 border-2 border-dashed border-gray-300 rounded-md cursor-pointer hover:border-[#2457AA] text-gray-400">
          <Upload size={22} />
          <span className="text-xs mt-1 text-center px-2">Upload image or video</span>
          <input type="file" accept="image/*,video/*" onChange={handleChange} className="hidden" />
        </label>
      )}
    </div>
  );
};

export default MediaUploader;