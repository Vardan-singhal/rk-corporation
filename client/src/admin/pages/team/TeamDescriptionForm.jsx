import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import teamService from "../../services/teamService";

const TeamDescriptionForm = () => {
  const navigate = useNavigate();

  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadDescription();
  }, []);

  const loadDescription = async () => {
    setFetching(true);
    try {
      const res = await teamService.getTeam();
      setDescription(res.data.description || "");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load description.");
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await teamService.updateDescription(description);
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
      <h2 className="text-2xl font-semibold mb-6">Edit Section Description</h2>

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
            <label className="block mb-2 font-medium">
              Section Description
            </label>

            <textarea
              rows={6}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="bg-[#2457AA] text-white px-6 py-2 rounded-md hover:bg-[#1d4685] disabled:opacity-60"
            >
              {loading ? "Saving..." : "Save Description"}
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
      )}
    </div>
  );
};

export default TeamDescriptionForm;