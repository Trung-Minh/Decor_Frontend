// client/src/apis/user.api.js
import axiosClient from "./axiosClient";

export const getProfileApi = async () => {
  const res = await axiosClient.get("/users/profile");
  return res;
};

export const updateProfileApi = async (payload) => {
  const res = await axiosClient.put("/users/profile", payload);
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
