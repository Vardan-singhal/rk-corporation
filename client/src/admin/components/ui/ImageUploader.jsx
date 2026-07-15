import { useState, useEffect } from "react";
import { Upload, X } from "lucide-react";

// `existingImageUrl` = full URL of the currently saved image (for edit mode)
// `onFileSelect(file)` fires whenever a new file is picked, `null` when cleared
const ImageUploader = ({ existingImageUrl, onFileSelect, label = "Image" }) => {
  const [preview, setPreview] = useState(existingImageUrl || null);

  useEffect(() => {
    setPreview(existingImageUrl || null);
  }, [existingImageUrl]);

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    onFileSelect(file);
  };

  const handleClear = () => {
    setPreview(null);
    onFileSelect(null);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {preview ? (
        <div className="relative w-40 h-40 rounded-md overflow-hidden border border-gray-200">
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={handleClear}
            className="absolute top-1 right-1 bg-white rounded-full p-1 shadow hover:bg-gray-100"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center w-40 h-40 border-2 border-dashed border-gray-300 rounded-md cursor-pointer hover:border-[#2457AA] text-gray-400">
          <Upload size={22} />
          <span className="text-xs mt-1">Upload image</span>
          <input type="file" accept="image/*" onChange={handleChange} className="hidden" />
        </label>
      )}
    </div>
  );
};

export default ImageUploader;