import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2, Plus } from "lucide-react";
import careerService from "../../services/careerService";
import ConfirmModal from "../../components/ui/ConfirmModal";

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const res = await careerService.getJobs();
      setJobs(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load job openings.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await careerService.deleteJob(deleteTarget._id);
      setJobs((prev) => prev.filter((j) => j._id !== deleteTarget._id));
      setDeleteTarget(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete job.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-[#02112B]">
          Career Openings
        </h1>

        <Link
          to="/admin/career/new"
          className="flex items-center gap-2 bg-[#2457AA] text-white px-4 py-2 rounded-md hover:bg-[#1d4685]"
        >
          <Plus size={16} />
          Add Opening
        </Link>
      </div>

      {error && (
        <div className="mb-5 rounded border border-red-200 bg-red-50 px-4 py-2 text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow border divide-y">
        {loading ? (
          <p className="p-5 text-gray-500">Loading...</p>
        ) : jobs.length === 0 ? (
          <p className="p-5 text-center text-gray-500">
            No job openings yet.
          </p>
        ) : (
          jobs.map((job) => (
            <div
              key={job._id}
              className="flex items-center justify-between px-5 py-4"
            >
              <div>
                <h3 className="font-semibold text-gray-800">{job.title}</h3>
                <div className="flex flex-wrap gap-2 mt-1 text-xs text-gray-500">
                  <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                    {job.department}
                  </span>
                  <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                    {job.location}
                  </span>
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full">
                    {job.experience}
                  </span>
                  <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">
                    {job.type}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <Link
                  to={`/admin/career/${job._id}/edit`}
                  className="flex items-center gap-1 text-[#2457AA] text-sm hover:underline"
                >
                  <Pencil size={14} />
                  Edit
                </Link>
                <button
                  onClick={() => setDeleteTarget(job)}
                  className="flex items-center gap-1 text-red-600 text-sm hover:underline"
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Job Opening"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
};

export default JobList;