import axiosClient from "./axiosClient";

export const createOrderApi = async (payload) => {
  const res = await axiosClient.post("/orders", payload);
  return res; // Trả về { message, orderId, payUrl }
};
