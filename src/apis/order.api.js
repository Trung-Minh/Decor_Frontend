import axiosClient from "./axiosClient";

export const createOrderApi = async (payload) => {
  const res = await axiosClient.post("/orders", payload);
  return res;
};

export const calculateShippingFeeApi = async (payload) => {
  const res = await axiosClient.post("/orders/shipping-fee", payload);
  return res;
};
