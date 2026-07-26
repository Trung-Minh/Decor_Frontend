// client/src/apis/brand.api.js
import axiosClient from "./axiosClient";

export const getBrandsApi = async () => {
  const res = await axiosClient.get("/brands");
  return res;
};

export const createBrandApi = async (payload) => {
  const res = await axiosClient.post("/brands", payload);
  return res;
};

export const updateBrandApi = async (id, payload) => {
  const res = await axiosClient.put(`/brands/${id}`, payload);
  return res;
};

export const deleteBrandApi = async (id) => {
  const res = await axiosClient.delete(`/brands/${id}`);
  return res;
};
