import axiosClient from "./axiosClient";

export const createOrderApi = async (payload) => {
  const res = await axiosClient.post("/orders", payload);
  return res;
};

export const calculateShippingFeeApi = async (payload) => {
  const res = await axiosClient.post("/orders/shipping-fee", payload);
  return res;
};

export const getMyOrdersApi = async () => {
  const res = await axiosClient.get("/orders/me");
  return res;
};

export const cancelOrderApi = async (orderId) => {
  const res = await axiosClient.patch(`/orders/${orderId}/cancel`);
  return res;
};
