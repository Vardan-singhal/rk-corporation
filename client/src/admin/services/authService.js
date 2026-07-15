import axiosInstance from "../api/axiosInstance";

export const login = async (email, password) => {
  const { data } = await axiosInstance.post("/admin/auth/login", { email, password });
  return data; // { success, token, user }
};

export const getMe = async () => {
  const { data } = await axiosInstance.get("/admin/auth/me");
  return data; // { success, user }
};