// client/src/apis/category.api.js
import axiosClient from "./axiosClient";

export const getCategoriesApi = async () => {
  const res = await axiosClient.get("/categories");
  return res;
};

export const createCategoryApi = async (payload) => {
  const res = await axiosClient.post("/categories", payload);
  return res;
};

export const updateCategoryApi = async (id, payload) => {
  const res = await axiosClient.put(`/categories/${id}`, payload);
  return res;
};

export const deleteCategoryApi = async (id) => {
  const res = await axiosClient.delete(`/categories/${id}`);
  return res;
};
