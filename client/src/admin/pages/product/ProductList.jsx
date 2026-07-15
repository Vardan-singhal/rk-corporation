import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2, Plus, ArrowUp, ArrowDown } from "lucide-react";
import * as productService from "../../services/productService";
import categoryService from "../../services/categoryService";
import ConfirmModal from "../../components/ui/ConfirmModal";

const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(/\/api$/, "");

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [reordering, setReordering] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [productData, catRes] = await Promise.all([
        productService.getProducts(),
        categoryService.getCategories(),
      ]);
      setProducts(productData);
      setCategories(catRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await productService.deleteProduct(deleteTarget._id);
      setProducts((prev) => prev.filter((p) => p._id !== deleteTarget._id));
      setDeleteTarget(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete product");
    } finally {
      setDeleting(false);
    }
  };

  // Filtered + sorted list for the currently active category tab
  const visibleProducts = useMemo(() => {
    const filtered =
      activeCategory === "all"
        ? products
        : products.filter((p) => (p.category?._id || p.category) === activeCategory);
    return [...filtered].sort((a, b) => a.order - b.order);
  }, [products, activeCategory]);

  // Swaps order values with the neighboring product and persists both to the backend.
  // Only meaningful within a single category's list, so disabled while viewing "all".
  const moveProduct = async (index, direction) => {
    if (activeCategory === "all") return;
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= visibleProducts.length) return;

    const current = visibleProducts[index];
    const target = visibleProducts[targetIndex];

    const items = [
      { id: current._id, order: target.order },
      { id: target._id, order: current.order },
    ];

    setReordering(true);
    try {
      await productService.reorderProducts(items);
      setProducts((prev) =>
        prev.map((p) => {
          if (p._id === current._id) return { ...p, order: target.order };
          if (p._id === target._id) return { ...p, order: current.order };
          return p;
        })
      );
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reorder products");
    } finally {
      setReordering(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-[#02112B]">Products</h1>
        <Link
          to="/admin/products/new"
          className="flex items-center gap-1 bg-[#2457AA] text-white text-sm px-4 py-2 rounded-md hover:bg-[#1d4685]"
        >
          <Plus size={16} /> Add Product
        </Link>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-200 pb-3">
        <button
          onClick={() => setActiveCategory("all")}
          className={`px-4 py-1.5 text-sm rounded-full transition ${
            activeCategory === "all"
              ? "bg-[#2457AA] text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          All ({products.length})
        </button>
        {categories.map((cat) => {
          const count = products.filter((p) => (p.category?._id || p.category) === cat._id).length;
          return (
            <button
              key={cat._id}
              onClick={() => setActiveCategory(cat._id)}
              className={`px-4 py-1.5 text-sm rounded-full transition ${
                activeCategory === cat._id
                  ? "bg-[#2457AA] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
          {error}
        </div>
      )}

      {activeCategory === "all" && (
        <p className="text-xs text-gray-400 mb-3">
          Select a specific category tab to reorder products within it.
        </p>
      )}

      <div className="bg-white rounded-lg shadow border divide-y">
        {loading ? (
          <p className="p-5 text-gray-500 text-sm">Loading...</p>
        ) : visibleProducts.length === 0 ? (
          <p className="p-5 text-center text-gray-500 text-sm">No products in this category yet.</p>
        ) : (
          visibleProducts.map((product, index) => (
            <div key={product._id} className="flex items-center gap-4 px-5 py-4">
              {activeCategory !== "all" && (
                <div className="flex flex-col gap-1 shrink-0">
                  <button
                    onClick={() => moveProduct(index, "up")}
                    disabled={index === 0 || reordering}
                    className="p-1 rounded hover:bg-gray-100 disabled:opacity-30"
                    title="Move up"
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    onClick={() => moveProduct(index, "down")}
                    disabled={index === visibleProducts.length - 1 || reordering}
                    className="p-1 rounded hover:bg-gray-100 disabled:opacity-30"
                    title="Move down"
                  >
                    <ArrowDown size={14} />
                  </button>
                </div>
              )}

              <img
                src={`${API_ORIGIN}${product.image}`}
                alt={product.name}
                className="w-16 h-16 rounded-md object-cover shrink-0 bg-gray-50"
              />

              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-gray-800 truncate">{product.name}</h3>
                <div className="flex flex-wrap gap-2 mt-1 text-xs text-gray-500">
                  <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                    {product.category?.name || "Uncategorized"}
                  </span>
                  {product.productType && <span>{product.productType}</span>}
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <Link
                  to={`/admin/products/${product._id}/edit`}
                  className="flex items-center gap-1 text-[#2457AA] text-sm hover:underline"
                >
                  <Pencil size={14} /> Edit
                </Link>
                <button
                  onClick={() => setDeleteTarget(product)}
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
        title="Delete Product"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
};

export default ProductList;