// client/src/apis/voucher.api.js
import axiosClient from "./axiosClient";

export const applyVoucherApi = async (payload) => {
  // payload sẽ chứa { code, order_amount }
  const res = await axiosClient.post("/vouchers/apply", payload);
  return res;
};

export const getAvailableVouchersApi = async () => {
  const res = await axiosClient.get("/vouchers");
  return res;
};

export const getAllVouchersAdminApi = async () => {
  const res = await axiosClient.get("/vouchers/admin");
  return res;
};

export const createVoucherApi = async (payload) => {
  const res = await axiosClient.post("/vouchers", payload);
  return res;
};

export const updateVoucherApi = async (id, payload) => {
  const res = await axiosClient.put(`/vouchers/admin/${id}`, payload);
  return res;
};

export const deleteVoucherApi = async (id) => {
  const res = await axiosClient.delete(`/vouchers/admin/${id}`);
  return res;
};
