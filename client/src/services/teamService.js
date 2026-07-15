import axios from "axios";

const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const getTeam = async () => {
  const { data } = await axios.get(`${API}/team`);
  return data.data;
};

export default {
  getTeam,
};