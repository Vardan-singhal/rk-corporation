import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2, Plus } from "lucide-react";
import teamService from "../../services/teamService";
import ConfirmModal from "../../components/ui/ConfirmModal";

const API_ORIGIN = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"
).replace(/\/api$/, "");

const TeamList = () => {
  const [team, setTeam] = useState({
    description: "",
    members: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchTeam = async () => {
    setLoading(true);

    try {
      const res = await teamService.getTeam();

      setTeam(res.data || res);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load team.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeam();
  }, []);

  const handleDelete = async () => {
    try {
      setDeleting(true);

      await teamService.deleteMember(deleteTarget._id);

      setTeam((prev) => ({
        ...prev,
        members: prev.members.filter(
          (member) => member._id !== deleteTarget._id
        ),
      }));

      setDeleteTarget(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete member.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-[#02112B]">
          Team Management
        </h1>

        <Link
          to="/admin/team/new"
          className="flex items-center gap-2 bg-[#2457AA] text-white px-4 py-2 rounded-md hover:bg-[#1d4685]"
        >
          <Plus size={16} />
          Add Member
        </Link>
      </div>

      {error && (
        <div className="mb-5 rounded border border-red-200 bg-red-50 px-4 py-2 text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow border p-5 mb-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold text-lg">Section Description</h3>

          <Link
            to="/admin/team/description"
            className="text-[#2457AA] text-sm hover:underline"
          >
            Edit
          </Link>
        </div>

        <p className="text-gray-600 whitespace-pre-wrap">
          {team.description || "No description added."}
        </p>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : team.members.length === 0 ? (
        <div className="bg-white border rounded-lg p-5 text-center text-gray-500">
          No Team Members Found
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
          {team.members.map((member) => (
            <div
              key={member._id}
              className="bg-white rounded-lg border shadow-sm overflow-hidden"
            >
              <img
                src={`${API_ORIGIN}${member.image}`}
                alt={member.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-4">
                <h4 className="font-semibold text-[#02112B]">
                  {member.name}
                </h4>

                <p className="text-sm text-gray-500 mt-1">
                  {member.designation}
                </p>

                <div className="flex justify-between mt-4">
                  <Link
                    to={`/admin/team/${member._id}/edit`}
                    className="flex items-center gap-1 text-[#2457AA] text-sm hover:underline"
                  >
                    <Pencil size={14} />
                    Edit
                  </Link>

                  <button
                    onClick={() => setDeleteTarget(member)}
                    className="flex items-center gap-1 text-red-600 text-sm hover:underline"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={!!deleteTarget}
        title="Delete Team Member"
        message={`Are you sure you want to delete "${deleteTarget?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
};

export default TeamList;