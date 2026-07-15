import { useEffect, useState } from "react";
import { Trash2, Mail, Phone } from "lucide-react";
import enquiryService from "../../services/enquiryService";
import ConfirmModal from "../../components/ui/ConfirmModal";

const EnquiryList = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const res = await enquiryService.getEnquiries();
      setEnquiries(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load enquiries.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = async (enquiry) => {
    if (enquiry.isRead) return;

    try {
      await enquiryService.markAsRead(enquiry._id);
      setEnquiries((prev) =>
        prev.map((e) => (e._id === enquiry._id ? { ...e, isRead: true } : e))
      );
    } catch (err) {
      // Non-critical — don't block the admin from reading the enquiry
      console.error(err);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await enquiryService.deleteEnquiry(deleteTarget._id);
      setEnquiries((prev) => prev.filter((e) => e._id !== deleteTarget._id));
      setDeleteTarget(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete enquiry.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#02112B] mb-6">
        Enquiries
      </h1>

      {error && (
        <div className="mb-5 rounded border border-red-200 bg-red-50 px-4 py-2 text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow border divide-y">
        {loading ? (
          <p className="p-5 text-gray-500">Loading...</p>
        ) : enquiries.length === 0 ? (
          <p className="p-5 text-center text-gray-500">No enquiries yet.</p>
        ) : (
          enquiries.map((enquiry) => (
            <div
              key={enquiry._id}
              onClick={() => handleOpen(enquiry)}
              className={`px-5 py-4 cursor-pointer ${
                !enquiry.isRead ? "bg-blue-50" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    {!enquiry.isRead && (
                      <span className="w-2 h-2 rounded-full bg-[#2457AA]" />
                    )}
                    <h3 className="font-semibold text-gray-800">
                      {enquiry.name}
                    </h3>
                    <span className="text-xs text-gray-400">
                      {new Date(enquiry.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Mail size={13} /> {enquiry.email}
                    </span>
                    {enquiry.phone && (
                      <span className="flex items-center gap-1">
                        <Phone size={13} /> {enquiry.phone}
                      </span>
                    )}
                  </div>

                  <p className="text-gray-700 text-sm mt-2">
                    {enquiry.message}
                  </p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setDeleteTarget(enquiry);
                  }}
                  className="text-red-500 hover:text-red-700 shrink-0"
                  aria-label="Delete enquiry"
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
        title="Delete Enquiry"
        message={`Are you sure you want to delete the enquiry from "${deleteTarget?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
};

export default EnquiryList;