import axiosClient from "./axiosClient";

export const getProductReviewsApi = async (productId) => {
  const res = await axiosClient.get(`/reviews/product/${productId}`);
  return res;
};

export const createReviewApi = async (payload) => {
  const res = await axiosClient.post("/reviews", payload);
  return res;
};
