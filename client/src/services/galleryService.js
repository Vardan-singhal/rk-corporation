import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const getGalleryItems = async () => {
  const { data } = await axios.get(`${API_BASE_URL}/gallery`);
  return data.data;
};