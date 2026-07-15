import axiosInstance from "../api/axiosInstance";

export const getProducts = async () => {
  const { data } = await axiosInstance.get("/admin/products");
  return data.data;
};

export const getProductById = async (id) => {
  const { data } = await axiosInstance.get(`/admin/products/${id}`);
  return data.data;
};

export const createProduct = async (formData) => {
  const { data } = await axiosInstance.post("/admin/products", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data.data;
};

export const updateProduct = async (id, formData) => {
  const { data } = await axiosInstance.put(`/admin/products/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data.data;
};

export const reorderProducts = async (items) => {
  const { data } = await axiosInstance.put("/admin/products/reorder", { items });
  return data;
};

export const deleteProduct = async (id) => {
  const { data } = await axiosInstance.delete(`/admin/products/${id}`);
  return data;
};