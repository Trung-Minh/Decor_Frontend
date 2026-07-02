// client/src/apis/category.api.js
import axiosClient from "./axiosClient";

export const getCategoriesApi = async () => {
  const res = await axiosClient.get("/categories");
  return res;
};
