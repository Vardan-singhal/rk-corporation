import axios from "axios";

const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const getNavbar = async () => {
  const { data } = await axios.get(`${API}/navbar`);
  return data.data;
};

export default {
  getNavbar,
};