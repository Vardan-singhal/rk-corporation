import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import teamService from "../../services/teamService";

const TeamForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = !!id;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    designation: "",
    image: null,
  });

  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (isEdit) {
      loadMember();
    }
  }, []);

  const loadMember = async () => {
    try {
      const res = await teamService.getTeam();

      const member = res.data.members.find((m) => m._id === id);

      if (!member) return;

      setForm({
        name: member.name,
        designation: member.designation,
        image: null,
      });

      setPreview(
        `${(
          import.meta.env.VITE_API_BASE_URL ||
          "http://localhost:5000/api"
        ).replace(/\/api$/, "")}${member.image}`
      );
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load member.");
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setForm({
      ...form,
      image: file,
    });

    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isEdit && !form.image) {
      setError("Please select an image for the new member.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const fd = new FormData();

      fd.append("name", form.name);
      fd.append("designation", form.designation);

      if (form.image) {
        fd.append("image", form.image);
      }

      if (isEdit) {
        await teamService.updateMember(id, fd);
      } else {
        await teamService.addMember(fd);
      }

      navigate("/admin/team");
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
      <h2 className="text-2xl font-semibold mb-6">
        {isEdit ? "Edit Team Member" : "Add Team Member"}
      </h2>

      {error && (
        <div className="mb-5 rounded border border-red-200 bg-red-50 px-4 py-2 text-red-600 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block mb-2 font-medium">Name</label>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Designation</label>

          <input
            type="text"
            name="designation"
            value={form.designation}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Image {!isEdit && <span className="text-red-500">*</span>}
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
            className="w-full"
            required={!isEdit}
          />

          {preview && (
            <img
              src={preview}
              alt=""
              className="mt-4 w-40 h-40 object-cover rounded-lg border"
            />
          )}
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="bg-[#2457AA] text-white px-6 py-2 rounded-md hover:bg-[#1d4685] disabled:opacity-60"
          >
            {loading ? "Saving..." : isEdit ? "Update Member" : "Add Member"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/team")}
            className="border px-6 py-2 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default TeamForm;