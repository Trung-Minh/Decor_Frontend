// client/src/apis/promotion.api.js
import axiosClient from "./axiosClient";

export const getPromotionsApi = async (params = {}) => {
  const res = await axiosClient.get("/promotions", { params });
  return res;
};

export const createPromotionApi = async (payload) => {
  const res = await axiosClient.post("/promotions", payload);
  return res;
};

export const updatePromotionApi = async (id, payload) => {
  const res = await axiosClient.put(`/promotions/${id}`, payload);
  return res;
};

export const deletePromotionApi = async (id) => {
  const res = await axiosClient.delete(`/promotions/${id}`);
  return res;
};
