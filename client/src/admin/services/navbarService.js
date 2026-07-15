import axiosInstance from "../api/axiosInstance";

const BASE_URL = "/admin/navbar";

const navbarService = {
  getNavbar: async () => {
    const { data } = await axiosInstance.get(BASE_URL);
    return data;
  },

  toggleCategory: async (id, showInNav) => {
    const { data } = await axiosInstance.put(`${BASE_URL}/categories/${id}`, { showInNav });
    return data;
  },

  reorderCategories: async (items) => {
    const { data } = await axiosInstance.put(`${BASE_URL}/categories/reorder`, { items });
    return data;
  },

  toggleProduct: async (id, showInNav) => {
    const { data } = await axiosInstance.put(`${BASE_URL}/products/${id}`, { showInNav });
    return data;
  },
};

export default navbarService;