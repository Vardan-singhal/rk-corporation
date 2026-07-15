import axiosInstance from "../api/axiosInstance";

const BASE_URL = "/admin/team";

const teamService = {
  getTeam: async () => {
    const { data } = await axiosInstance.get(BASE_URL);
    return data;
  },

  updateDescription: async (description) => {
    const { data } = await axiosInstance.put(
      `${BASE_URL}/description`,
      { description }
    );
    return data;
  },

  addMember: async (formData) => {
    const { data } = await axiosInstance.post(
      `${BASE_URL}/member`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return data;
  },

  updateMember: async (id, formData) => {
    const { data } = await axiosInstance.put(
      `${BASE_URL}/member/${id}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return data;
  },

  deleteMember: async (id) => {
    const { data } = await axiosInstance.delete(
      `${BASE_URL}/member/${id}`
    );
    return data;
  },
};

export default teamService;