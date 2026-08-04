import axiosClient from "./axiosClient";

export const getProductsApi = async (params = {}) => {
  return await axiosClient.get("/products", { params });
};

export const getProductDetailsApi = async (id) => {
  return await axiosClient.get(`/products/${id}`);
};

export const createProductApi = async (payload) => {
  return await axiosClient.post("/products", payload, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const updateProductApi = async (id, payload) => {
  return await axiosClient.put(`/products/${id}`, payload, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const deleteProductApi = async (id) => {
  return await axiosClient.delete(`/products/${id}`);
};

export const restoreProductApi = async (id) => {
  return await axiosClient.put(`/products/${id}/restore`);
};

export const searchByImageApi = async (formData) => {
  return await axiosClient.post("/products/search/image", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
