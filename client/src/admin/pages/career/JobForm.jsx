import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import careerService from "../../services/careerService";

const JobForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [form, setForm] = useState({
    title: "",
    department: "",
    type: "",
    location: "",
    experience: "",
    description: "",
  });

  const [fetching, setFetching] = useState(isEdit);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isEdit) {
      loadJob();
    }
  }, []);

  const loadJob = async () => {
    try {
      const res = await careerService.getJob(id);
      const job = res.data;

      setForm({
        title: job.title,
        department: job.department,
        type: job.type,
        location: job.location,
        experience: job.experience,
        description: job.description,
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load job.");
    } finally {
      setFetching(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      if (isEdit) {
        await careerService.updateJob(id, form);
      } else {
        await careerService.createJob(form);
      }

      navigate("/admin/career");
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
        {isEdit ? "Edit Job Opening" : "Add Job Opening"}
      </h2>

      {error && (
        <div className="mb-5 rounded border border-red-200 bg-red-50 px-4 py-2 text-red-600 text-sm">
          {error}
        </div>
      )}

      {fetching ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-2 font-medium">Job Title</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block mb-2 font-medium">Department</label>
              <input
                type="text"
                name="department"
                value={form.department}
                onChange={handleChange}
                placeholder="e.g. Production"
                className="w-full border rounded-md px-3 py-2"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Job Type</label>
              <input
                type="text"
                name="type"
                value={form.type}
                onChange={handleChange}
                placeholder="e.g. Full-time, Internship"
                className="w-full border rounded-md px-3 py-2"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Location</label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Remote, Detroit, MI"
                className="w-full border rounded-md px-3 py-2"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Experience</label>
              <input
                type="text"
                name="experience"
                value={form.experience}
                onChange={handleChange}
                placeholder="e.g. Entry-level, Mid-level, Senior"
                className="w-full border rounded-md px-3 py-2"
                required
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium">Description</label>
            <textarea
              rows={4}
              name="description"
              value={form.description}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
              required
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="bg-[#2457AA] text-white px-6 py-2 rounded-md hover:bg-[#1d4685] disabled:opacity-60"
            >
              {loading ? "Saving..." : isEdit ? "Update Opening" : "Add Opening"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin/career")}
              className="border px-6 py-2 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default JobForm;