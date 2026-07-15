import axiosInstance from "../api/axiosInstance";

export const getGalleryItems = async () => {
  const { data } = await axiosInstance.get("/admin/gallery");
  return data.data;
};

export const createGalleryItem = async (formData) => {
  const { data } = await axiosInstance.post("/admin/gallery", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data.data;
};

export const updateGalleryItem = async (id, formData) => {
  const { data } = await axiosInstance.put(`/admin/gallery/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data.data;
};

export const deleteGalleryItem = async (id) => {
  const { data } = await axiosInstance.delete(`/admin/gallery/${id}`);
  return data;
};