import axios from "axios";

const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const getFooter = async () => {
  const { data } = await axios.get(`${API}/footer`);
  return data.data;
};

export default {
  getFooter,
};