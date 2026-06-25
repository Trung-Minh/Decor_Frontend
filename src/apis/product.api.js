import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getProductsApi = async (params = {}) => {
  const response = await axios.get(`${API_URL}/products`, { params });
  return response.data;
};

export const getProductDetailsApi = async (id) => {
  const response = await axios.get(`${API_URL}/products/${id}`);
  return response.data;
};
