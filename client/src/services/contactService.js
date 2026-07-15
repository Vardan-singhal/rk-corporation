import axios from "axios";

const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const getContact = async () => {
  const { data } = await axios.get(`${API}/contact`);
  return data.data;
};

export const submitEnquiry = async (formData) => {
  const { data } = await axios.post(`${API}/contact/enquiry`, formData);
  return data;
};

export default {
  getContact,
  submitEnquiry,
};