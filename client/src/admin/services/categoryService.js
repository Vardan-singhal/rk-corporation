import axiosInstance from "../api/axiosInstance";

const BASE_URL = "/admin/categories";

const categoryService = {
  getCategories: async () => {
    const { data } = await axiosInstance.get(BASE_URL);
    return data;
  },

  createCategory: async (name) => {
    const { data } = await axiosInstance.post(BASE_URL, { name });
    return data;
  },

  updateCategory: async (id, name) => {
    const { data } = await axiosInstance.put(`${BASE_URL}/${id}`, { name });
    return data;
  },

  deleteCategory: async (id) => {
    const { data } = await axiosInstance.delete(`${BASE_URL}/${id}`);
    return data;
  },
};

export default categoryService;