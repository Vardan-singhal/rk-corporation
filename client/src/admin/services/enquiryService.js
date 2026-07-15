import axiosInstance from "../api/axiosInstance";

const BASE_URL = "/admin/enquiries";

const enquiryService = {
  getEnquiries: async () => {
    const { data } = await axiosInstance.get(BASE_URL);
    return data;
  },

  markAsRead: async (id) => {
    const { data } = await axiosInstance.put(`${BASE_URL}/${id}/read`);
    return data;
  },

  deleteEnquiry: async (id) => {
    const { data } = await axiosInstance.delete(`${BASE_URL}/${id}`);
    return data;
  },
};

export default enquiryService;