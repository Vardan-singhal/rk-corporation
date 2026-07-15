import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const getBlogs = async () => {
  const { data } = await axios.get(`${API_BASE_URL}/blogs`);
  return data.data;
};

export const getBlogById = async (id) => {
  const { data } = await axios.get(`${API_BASE_URL}/blogs/${id}`);
  return data.data;
};