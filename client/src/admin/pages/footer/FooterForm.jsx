import { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import footerService from "../../services/footerService";

const FooterForm = () => {
  const [form, setForm] = useState({
    description: "",
    address: "",
    email: "",
  });
  const [phones, setPhones] = useState([""]);

  const [fetching, setFetching] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadFooter();
  }, []);

  const loadFooter = async () => {
    setFetching(true);
    try {
      const res = await footerService.getFooter();
      const data = res.data;

      setForm({
        description: data.description || "",
        address: data.address || "",
        email: data.email || "",
      });

      setPhones(data.phones && data.phones.length ? data.phones : [""]);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load footer.");
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePhoneChange = (index, value) => {
    const updated = [...phones];
    updated[index] = value;
    setPhones(updated);
  };

  const addPhone = () => {
    setPhones([...phones, ""]);
  };

  const removePhone = (index) => {
    setPhones(phones.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const res = await footerService.updateFooter({
        ...form,
        phones: phones.filter((p) => p.trim()),
      });

      setPhones(res.data.phones.length ? res.data.phones : [""]);
      setSuccess("Footer updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong while saving. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl bg-white rounded-lg shadow border p-6">
      <h2 className="text-2xl font-semibold mb-6">Footer Settings</h2>

      {error && (
        <div className="mb-5 rounded border border-red-200 bg-red-50 px-4 py-2 text-red-600 text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-5 rounded border border-green-200 bg-green-50 px-4 py-2 text-green-600 text-sm">
          {success}
        </div>
      )}

      {fetching ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-2 font-medium">
              Company Description
            </label>
            <textarea
              rows={5}
              name="description"
              value={form.description}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Address</label>
            <textarea
              rows={3}
              name="address"
              value={form.address}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Phone Numbers</label>

            <div className="space-y-2">
              {phones.map((phone, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => handlePhoneChange(index, e.target.value)}
                    placeholder="e.g. 9872563981"
                    className="flex-1 border rounded-md px-3 py-2"
                  />

                  {phones.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removePhone(index)}
                      className="text-red-500 hover:text-red-700 px-2"
                      aria-label="Remove phone number"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addPhone}
              className="flex items-center gap-1 text-[#2457AA] text-sm mt-2 hover:underline"
            >
              <Plus size={14} />
              Add another number
            </button>
          </div>

          <div>
            <label className="block mb-2 font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-[#2457AA] text-white px-6 py-2 rounded-md hover:bg-[#1d4685] disabled:opacity-60"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </form>
      )}
    </div>
  );
};

export default FooterForm;