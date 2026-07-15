import { useEffect, useState } from "react";
import { ArrowUp, ArrowDown, ChevronDown, ChevronUp, Eye, EyeOff } from "lucide-react";
import navbarService from "../../services/navbarService";

const API_ORIGIN = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(/\/api$/, "");

const NavbarManager = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [busy, setBusy] = useState(false);

  const fetchNavbar = async () => {
    setLoading(true);
    try {
      const res = await navbarService.getNavbar();
      setCategories(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load navbar data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNavbar();
  }, []);

  // === CATEGORY: toggle show/hide ===
  const handleToggleCategory = async (cat) => {
    setError("");
    setBusy(true);
    try {
      await navbarService.toggleCategory(cat._id, !cat.showInNav);
      setCategories((prev) =>
        prev.map((c) => (c._id === cat._id ? { ...c, showInNav: !c.showInNav } : c))
      );
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update category.");
    } finally {
      setBusy(false);
    }
  };

  // === CATEGORY: reorder (swap with neighbor) ===
  const moveCategory = async (index, direction) => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= categories.length) return;

    const current = categories[index];
    const target = categories[targetIndex];

    const items = [
      { id: current._id, order: target.order },
      { id: target._id, order: current.order },
    ];

    setBusy(true);
    try {
      await navbarService.reorderCategories(items);
      setCategories((prev) => {
        const next = prev.map((c) => {
          if (c._id === current._id) return { ...c, order: target.order };
          if (c._id === target._id) return { ...c, order: current.order };
          return c;
        });
        return [...next].sort((a, b) => a.order - b.order);
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reorder categories.");
    } finally {
      setBusy(false);
    }
  };

  // === PRODUCT: toggle show/hide ===
  const handleToggleProduct = async (catId, product) => {
    setError("");
    setBusy(true);
    try {
      await navbarService.toggleProduct(product._id, !product.showInNav);
      setCategories((prev) =>
        prev.map((c) =>
          c._id !== catId
            ? c
            : {
                ...c,
                products: c.products.map((p) =>
                  p._id === product._id ? { ...p, showInNav: !p.showInNav } : p
                ),
              }
        )
      );
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update product.");
    } finally {
      setBusy(false);
    }
  };

  // === PRODUCT: reorder within its category (swap with neighbor) ===
  const moveProduct = async (catId, index, direction) => {
    const category = categories.find((c) => c._id === catId);
    if (!category) return;

    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= category.products.length) return;

    const current = category.products[index];
    const target = category.products[targetIndex];

    const items = [
      { id: current._id, order: target.order },
      { id: target._id, order: current.order },
    ];

    setBusy(true);
    try {
      const { default: axiosInstance } = await import("../../api/axiosInstance");
      await axiosInstance.put("/admin/products/reorder", { items });

      setCategories((prev) =>
        prev.map((c) =>
          c._id !== catId
            ? c
            : {
                ...c,
                products: [...c.products]
                  .map((p) => {
                    if (p._id === current._id) return { ...p, order: target.order };
                    if (p._id === target._id) return { ...p, order: current.order };
                    return p;
                  })
                  .sort((a, b) => a.order - b.order),
              }
        )
      );
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reorder products.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#02112B] mb-2">Navbar</h1>
      <p className="text-sm text-gray-500 mb-6">
        Control which categories and products appear in the site navigation, and in what order.
      </p>

      {error && (
        <div className="mb-5 rounded border border-red-200 bg-red-50 px-4 py-2 text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow border divide-y">
        {loading ? (
          <p className="p-5 text-gray-500 text-sm">Loading...</p>
        ) : categories.length === 0 ? (
          <p className="p-5 text-center text-gray-500 text-sm">No categories found.</p>
        ) : (
          categories.map((cat, index) => (
            <div key={cat._id}>
              <div className="flex items-center gap-4 px-5 py-4">
                <div className="flex flex-col gap-1 shrink-0">
                  <button
                    onClick={() => moveCategory(index, "up")}
                    disabled={index === 0 || busy}
                    className="p-1 rounded hover:bg-gray-100 disabled:opacity-30"
                    title="Move up"
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    onClick={() => moveCategory(index, "down")}
                    disabled={index === categories.length - 1 || busy}
                    className="p-1 rounded hover:bg-gray-100 disabled:opacity-30"
                    title="Move down"
                  >
                    <ArrowDown size={14} />
                  </button>
                </div>

                <button
                  onClick={() => setExpandedId(expandedId === cat._id ? null : cat._id)}
                  className="flex items-center gap-2 flex-1 min-w-0 text-left"
                >
                  {expandedId === cat._id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  <span className="font-medium text-gray-800 truncate">{cat.name}</span>
                  <span className="text-xs text-gray-400">
                    ({cat.products.length} product{cat.products.length !== 1 ? "s" : ""})
                  </span>
                </button>

                <button
                  onClick={() => handleToggleCategory(cat)}
                  disabled={busy}
                  className={`flex items-center gap-1 text-sm px-3 py-1.5 rounded-md shrink-0 ${
                    cat.showInNav
                      ? "bg-green-50 text-green-700 hover:bg-green-100"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  {cat.showInNav ? <Eye size={14} /> : <EyeOff size={14} />}
                  {cat.showInNav ? "Visible" : "Hidden"}
                </button>
              </div>

              {expandedId === cat._id && (
                <div className="bg-gray-50 px-5 py-3 pl-16">
                  {cat.products.length === 0 ? (
                    <p className="text-sm text-gray-400 py-2">No products in this category.</p>
                  ) : (
                    <div className="divide-y divide-gray-200">
                      {cat.products.map((product, pIndex) => (
                        <div key={product._id} className="flex items-center gap-3 py-2">
                          <div className="flex flex-col gap-0.5 shrink-0">
                            <button
                              onClick={() => moveProduct(cat._id, pIndex, "up")}
                              disabled={pIndex === 0 || busy}
                              className="p-0.5 rounded hover:bg-gray-200 disabled:opacity-30"
                              title="Move up"
                            >
                              <ArrowUp size={12} />
                            </button>
                            <button
                              onClick={() => moveProduct(cat._id, pIndex, "down")}
                              disabled={pIndex === cat.products.length - 1 || busy}
                              className="p-0.5 rounded hover:bg-gray-200 disabled:opacity-30"
                              title="Move down"
                            >
                              <ArrowDown size={12} />
                            </button>
                          </div>

                          <img
                            src={`${API_ORIGIN}${product.image}`}
                            alt={product.name}
                            className="w-10 h-10 rounded-md object-cover shrink-0 bg-white border"
                          />

                          <span className="flex-1 min-w-0 text-sm text-gray-700 truncate">
                            {product.name}
                          </span>

                          <button
                            onClick={() => handleToggleProduct(cat._id, product)}
                            disabled={busy}
                            className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-md shrink-0 ${
                              product.showInNav
                                ? "bg-green-50 text-green-700 hover:bg-green-100"
                                : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                            }`}
                          >
                            {product.showInNav ? <Eye size={12} /> : <EyeOff size={12} />}
                            {product.showInNav ? "Visible" : "Hidden"}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NavbarManager;