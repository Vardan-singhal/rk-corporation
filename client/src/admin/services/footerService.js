import axiosInstance from "../api/axiosInstance";

const BASE_URL = "/admin/footer";

const footerService = {
  getFooter: async () => {
    const { data } = await axiosInstance.get(BASE_URL);
    return data;
  },

  updateFooter: async (payload) => {
    const { data } = await axiosInstance.put(BASE_URL, payload);
    return data;
  },
};

export default footerService;