import axios from "axios";
import axiosClient from "./axiosClient";

const API_URL = import.meta.env.VITE_API_URL;

export const getProductsApi = async (params = {}) => {
  const response = await axios.get(`${API_URL}/products`, { params });
  return response.data;
};

export const getProductDetailsApi = async (id) => {
  const response = await axios.get(`${API_URL}/products/${id}`);
  return response.data;
};

export const createProductApi = async (payload) => {
  const res = await axiosClient.post("/products", payload, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res;
};

export const updateProductApi = async (id, payload) => {
  const res = await axiosClient.put(`/products/${id}`, payload, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res;
};

export const deleteProductApi = async (id) => {
  const res = await axiosClient.delete(`/products/${id}`);
  return res;
};

export const restoreProductApi = async (id) => {
  const res = await axiosClient.put(`/products/${id}/restore`);
  return res;
};

export const searchByImageApi = async (formData) => {
  const res = await axios.post(`${API_URL}/products/search/image`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};
