import axiosInstance from "../api/axiosInstance";

export const getBlogs = async () => {
  const { data } = await axiosInstance.get("/admin/blogs");
  return data.data;
};

export const getBlogById = async (id) => {
  const { data } = await axiosInstance.get(`/admin/blogs/${id}`);
  return data.data;
};

export const createBlog = async (formData) => {
  const { data } = await axiosInstance.post("/admin/blogs", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data.data;
};

export const updateBlog = async (id, formData) => {
  const { data } = await axiosInstance.put(`/admin/blogs/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data.data;
};

export const deleteBlog = async (id) => {
  const { data } = await axiosInstance.delete(`/admin/blogs/${id}`);
  return data;
};