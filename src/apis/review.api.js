import axiosClient from "./axiosClient";

export const getProductReviewsApi = async (productId) => {
  const res = await axiosClient.get(`/reviews/${productId}`);
  return res;
};

export const createReviewApi = async (formData) => {
  const res = await axiosClient.post("/reviews", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res?.data ?? res;
};
export const getAllReviewsAdminApi = async () => {
  const res = await axiosClient.get("/reviews/admin/all");
  return res;
};

export const deleteReviewAdminApi = async (id) => {
  const res = await axiosClient.delete(`/reviews/admin/${id}`);
  return res;
};

export const replyReviewAdminApi = async (id, payload) => {
  const res = await axiosClient.put(`/reviews/admin/${id}/reply`, payload);
  return res;
};
