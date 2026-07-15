import { useEffect, useState } from "react";
import { Trash2, Mail, Phone, FileText } from "lucide-react";
import applicationService from "../../services/applicationService";
import ConfirmModal from "../../components/ui/ConfirmModal";

const API_ORIGIN = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"
).replace(/\/api$/, "");

const ApplicationList = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const res = await applicationService.getApplications();
      setApplications(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load applications.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = async (application) => {
    if (application.isRead) return;

    try {
      await applicationService.markAsRead(application._id);
      setApplications((prev) =>
        prev.map((a) =>
          a._id === application._id ? { ...a, isRead: true } : a
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await applicationService.deleteApplication(deleteTarget._id);
      setApplications((prev) =>
        prev.filter((a) => a._id !== deleteTarget._id)
      );
      setDeleteTarget(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete application.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#02112B] mb-6">
        Job Applications
      </h1>

      {error && (
        <div className="mb-5 rounded border border-red-200 bg-red-50 px-4 py-2 text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow border divide-y">
        {loading ? (
          <p className="p-5 text-gray-500">Loading...</p>
        ) : applications.length === 0 ? (
          <p className="p-5 text-center text-gray-500">
            No applications yet.
          </p>
        ) : (
          applications.map((application) => (
            <div
              key={application._id}
              onClick={() => handleOpen(application)}
              className={`px-5 py-4 cursor-pointer ${
                !application.isRead ? "bg-blue-50" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    {!application.isRead && (
                      <span className="w-2 h-2 rounded-full bg-[#2457AA]" />
                    )}
                    <h3 className="font-semibold text-gray-800">
                      {application.name}
                    </h3>
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full">
                      {application.jobTitle}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(application.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Mail size={13} /> {application.email}
                    </span>
                    {application.phone && (
                      <span className="flex items-center gap-1">
                        <Phone size={13} /> {application.phone}
                      </span>
                    )}
                  </div>

                  {application.coverLetter && (
                    <p className="text-gray-700 text-sm mt-2">
                      {application.coverLetter}
                    </p>
                  )}

                  <a
                    href={`${API_ORIGIN}${application.resume}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-[#2457AA] text-sm mt-2 hover:underline"
                  >
                    <FileText size={14} />
                    View Resume
                  </a>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setDeleteTarget(application);
                  }}
                  className="text-red-500 hover:text-red-700 shrink-0"
                  aria-label="Delete application"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Application"
        message={`Are you sure you want to delete the application from "${deleteTarget?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
};

export default ApplicationList;