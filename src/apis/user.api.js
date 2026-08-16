// client/src/apis/user.api.js
import axiosClient from "./axiosClient";

export const getProfileApi = async () => {
  const res = await axiosClient.get("/users/profile");
  return res;
};

export const updateProfileApi = async (payload) => {
  const res = await axiosClient.put("/users/profile", payload, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res;
};

export const addAddressApi = async (payload) => {
  const res = await axiosClient.post("/users/profile/addresses", payload);
  return res;
};

export const updateAddressApi = async (addressId, payload) => {
  const res = await axiosClient.put(
    `/users/profile/addresses/${addressId}`,
    payload,
  );
  return res;
};

export const deleteAddressApi = async (addressId) => {
  const res = await axiosClient.delete(`/users/profile/addresses/${addressId}`);
  return res;
};

export const setDefaultAddressApi = async (addressId) => {
  const res = await axiosClient.put(
    `/users/profile/addresses/${addressId}/default`,
  );
  return res;
};

export const syncCartApi = async (payload) => {
  const res = await axiosClient.put("/users/cart", payload);
  return res;
};

export const getAllUsersAdminApi = async () => {
  const res = await axiosClient.get("/users/admin/all");
  return res;
};

export const getUserByIdAdminApi = async (id) => {
  const res = await axiosClient.get(`/users/admin/${id}`);
  return res;
};

export const updateUserRoleApi = async (id, role) => {
  const res = await axiosClient.put(`/users/admin/${id}/role`, { role });
  return res;
};

export const updateUserStatusApi = async (id, status) => {
  const res = await axiosClient.put(`/users/admin/${id}/status`, { status });
  return res;
};

export const sendContactEmailApi = async (payload) => {
  const res = await axiosClient.post("/users/contact", payload);
  return res;
};
