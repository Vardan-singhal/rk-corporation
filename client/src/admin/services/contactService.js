import axiosInstance from "../api/axiosInstance";

const BASE_URL = "/admin/contact";

const contactService = {
  getContact: async () => {
    const { data } = await axiosInstance.get(BASE_URL);
    return data;
  },

  updateContact: async (payload) => {
    const { data } = await axiosInstance.put(BASE_URL, payload);
    return data;
  },
};

export default contactService;