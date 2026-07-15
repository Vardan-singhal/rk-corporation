import { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, Check, X } from "lucide-react";
import categoryService from "../../services/categoryService";
import ConfirmModal from "../../components/ui/ConfirmModal";

const CategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [newName, setNewName] = useState("");
  const [adding, setAdding] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [savingId, setSavingId] = useState(null);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await categoryService.getCategories();
      setCategories(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();

    if (!newName.trim()) return;

    setError("");
    setAdding(true);

    try {
      const res = await categoryService.createCategory(newName.trim());
      setCategories((prev) =>
        [...prev, res.data].sort((a, b) => a.name.localeCompare(b.name))
      );
      setNewName("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add category.");
    } finally {
      setAdding(false);
    }
  };

  const startEdit = (cat) => {
    setEditingId(cat._id);
    setEditName(cat.name);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
  };

  const handleSaveEdit = async (id) => {
    if (!editName.trim()) return;

    setError("");
    setSavingId(id);

    try {
      const res = await categoryService.updateCategory(id, editName.trim());
      setCategories((prev) =>
        prev
          .map((c) => (c._id === id ? res.data : c))
          .sort((a, b) => a.name.localeCompare(b.name))
      );
      cancelEdit();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update category.");
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await categoryService.deleteCategory(deleteTarget._id);
      setCategories((prev) => prev.filter((c) => c._id !== deleteTarget._id));
      setDeleteTarget(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete category.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#02112B] mb-6">
        Categories
      </h1>

      {error && (
        <div className="mb-5 rounded border border-red-200 bg-red-50 px-4 py-2 text-red-600 text-sm">
          {error}
        </div>
      )}

      <form
        onSubmit={handleAdd}
        className="bg-white rounded-lg shadow border p-5 mb-6 flex gap-3"
      >
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New category name"
          className="flex-1 border rounded-md px-3 py-2"
        />

        <button
          type="submit"
          disabled={adding || !newName.trim()}
          className="flex items-center gap-2 bg-[#2457AA] text-white px-4 py-2 rounded-md hover:bg-[#1d4685] disabled:opacity-60"
        >
          <Plus size={16} />
          {adding ? "Adding..." : "Add"}
        </button>
      </form>

      <div className="bg-white rounded-lg shadow border divide-y">
        {loading ? (
          <p className="p-5 text-gray-500">Loading...</p>
        ) : categories.length === 0 ? (
          <p className="p-5 text-center text-gray-500">
            No categories found.
          </p>
        ) : (
          categories.map((cat) => (
            <div
              key={cat._id}
              className="flex items-center justify-between px-5 py-3"
            >
              {editingId === cat._id ? (
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="flex-1 border rounded-md px-3 py-1.5 mr-3"
                  autoFocus
                />
              ) : (
                <span className="text-gray-800">{cat.name}</span>
              )}

              <div className="flex items-center gap-3">
                {editingId === cat._id ? (
                  <>
                    <button
                      onClick={() => handleSaveEdit(cat._id)}
                      disabled={savingId === cat._id || !editName.trim()}
                      className="flex items-center gap-1 text-green-600 text-sm hover:underline disabled:opacity-60"
                    >
                      <Check size={14} />
                      {savingId === cat._id ? "Saving..." : "Save"}
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="flex items-center gap-1 text-gray-500 text-sm hover:underline"
                    >
                      <X size={14} />
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEdit(cat)}
                      className="flex items-center gap-1 text-[#2457AA] text-sm hover:underline"
                    >
                      <Pencil size={14} />
                      Edit
                    </button>
                    <button
                      onClick={() => setDeleteTarget(cat)}
                      className="flex items-center gap-1 text-red-600 text-sm hover:underline"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Category"
        message={`Are you sure you want to delete "${deleteTarget?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
};

export default CategoryList;