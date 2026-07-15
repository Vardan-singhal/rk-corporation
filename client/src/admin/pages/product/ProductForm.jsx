import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Plus, Trash2 } from "lucide-react";
import * as productService from "../../services/productService";
import categoryService from "../../services/categoryService";
import ImageUploader from "../../components/ui/ImageUploader";

const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(/\/api$/, "");

const ProductForm = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [productType, setProductType] = useState("");
  const [generalUse, setGeneralUse] = useState("");
  const [order, setOrder] = useState(0);
  const [specs, setSpecs] = useState([{ key: "", value: "" }]);
  const [file, setFile] = useState(null);
  const [existingImageUrl, setExistingImageUrl] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const catRes = await categoryService.getCategories();
        const cats = catRes.data;
        setCategories(cats);

        if (isEdit) {
          const product = await productService.getProductById(id);
          setName(product.name);
          setCategory(product.category?._id || product.category);
          setProductType(product.productType || "");
          setGeneralUse(product.generalUse || "");
          setOrder(product.order || 0);
          setSpecs(
            product.specifications?.length
              ? product.specifications
              : [{ key: "", value: "" }]
          );
          setExistingImageUrl(`${API_ORIGIN}${product.image}`);
        } else if (cats.length > 0) {
          setCategory(cats[0]._id);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load form data");
      } finally {
        setLoading(false);
      }
    };
    bootstrap();
  }, [id, isEdit]);

  const handleSpecChange = (index, field, value) => {
    setSpecs((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const addSpecRow = () => setSpecs((prev) => [...prev, { key: "", value: "" }]);

  const removeSpecRow = (index) => setSpecs((prev) => prev.filter((_, i) => i !== index));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!isEdit && !file) {
      setError("Please select a product image");
      return;
    }
    if (!category) {
      setError("Please select a category");
      return;
    }

    setSubmitting(true);
    try {
      const cleanedSpecs = specs.filter((s) => s.key.trim() && s.value.trim());

      const formData = new FormData();
      formData.append("name", name);
      formData.append("category", category);
      formData.append("productType", productType);
      formData.append("generalUse", generalUse);
      formData.append("order", order);
      formData.append("specifications", JSON.stringify(cleanedSpecs));
      if (file) formData.append("image", file);

      if (isEdit) {
        await productService.updateProduct(id, formData);
      } else {
        await productService.createProduct(formData);
      }
      navigate("/admin/products");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save product");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="text-gray-500 text-sm">Loading...</p>;

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold text-[#02112B] mb-6">
        {isEdit ? "Edit Product" : "New Product"}
      </h1>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
        <ImageUploader existingImageUrl={existingImageUrl} onFileSelect={setFile} label="Product Image" />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2457AA]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2457AA]"
            >
              <option value="" disabled>Select a category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Type <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Stone Engraving"
              value={productType}
              onChange={(e) => setProductType(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2457AA]"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description <span className="text-gray-400 font-normal">(General Use)</span>
          </label>
          <textarea
            rows={3}
            value={generalUse}
            onChange={(e) => setGeneralUse(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2457AA]"
          />
        </div>

        {/* Dynamic specifications — matches the variable spec-sheet nature of each product */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">Specifications</label>
            <button
              type="button"
              onClick={addSpecRow}
              className="flex items-center gap-1 text-xs text-[#2457AA] hover:underline"
            >
              <Plus size={14} /> Add Spec
            </button>
          </div>
          <div className="space-y-2">
            {specs.map((spec, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Color"
                  value={spec.key}
                  onChange={(e) => handleSpecChange(index, "key", e.target.value)}
                  className="w-1/3 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2457AA]"
                />
                <input
                  type="text"
                  placeholder="e.g. Gray"
                  value={spec.value}
                  onChange={(e) => handleSpecChange(index, "value", e.target.value)}
                  className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2457AA]"
                />
                <button
                  type="button"
                  onClick={() => removeSpecRow(index)}
                  className="px-2 text-red-500 hover:text-red-700"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Add any attribute this product needs — Power Source, Motor, Warranty, Voltage, etc.
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label>
          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            className="w-32 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#2457AA]"
          />
          <p className="text-xs text-gray-400 mt-1">Lower numbers appear first. You can also reorder from the product list.</p>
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
            onClick={() => navigate("/admin/products")}
            className="px-5 py-2 rounded-md text-sm border border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;