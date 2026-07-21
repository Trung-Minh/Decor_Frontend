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
