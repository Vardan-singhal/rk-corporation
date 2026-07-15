import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const getProducts = async () => {
  const { data } = await axios.get(`${API_BASE_URL}/products`);
  return data.data;
};

export const getProductById = async (id) => {
  const { data } = await axios.get(`${API_BASE_URL}/products/${id}`);
  return data.data;
};