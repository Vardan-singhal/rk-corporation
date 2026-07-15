import axiosInstance from "../api/axiosInstance";

const BASE_URL = "/admin/jobs";

const careerService = {
  getJobs: async () => {
    const { data } = await axiosInstance.get(BASE_URL);
    return data;
  },

  getJob: async (id) => {
    const { data } = await axiosInstance.get(`${BASE_URL}/${id}`);
    return data;
  },

  createJob: async (payload) => {
    const { data } = await axiosInstance.post(BASE_URL, payload);
    return data;
  },

  updateJob: async (id, payload) => {
    const { data } = await axiosInstance.put(`${BASE_URL}/${id}`, payload);
    return data;
  },

  deleteJob: async (id) => {
    const { data } = await axiosInstance.delete(`${BASE_URL}/${id}`);
    return data;
  },
};

export default careerService;