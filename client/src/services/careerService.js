import axios from "axios";

const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const getJobs = async () => {
  const { data } = await axios.get(`${API}/jobs`);
  return data.data;
};

export const applyToJob = async (jobId, formData) => {
  const { data } = await axios.post(`${API}/jobs/${jobId}/apply`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
};

export default {
  getJobs,
  applyToJob,
};