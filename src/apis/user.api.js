import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";

const API_URL = import.meta.env.VITE_API_URL + "/users";

// Tự động đính kèm Token vào Header
const getAuthHeader = () => {
  const token = useAuthStore.getState().user?.token;
  return { headers: { Authorization: `Bearer ${token}` } };
};

export const getProfileApi = async () => {
  const res = await axios.get(`${API_URL}/profile`, getAuthHeader());
  return res.data;
};

export const updateProfileApi = async (data) => {
  const res = await axios.put(`${API_URL}/profile`, data, getAuthHeader());
  return res.data;
};

export const addAddressApi = async (data) => {
  const res = await axios.post(
    `${API_URL}/profile/addresses`,
    data,
    getAuthHeader(),
  );
  return res.data;
};

export const setDefaultAddressApi = async (addressId) => {
  const res = await axios.put(
    `${API_URL}/profile/addresses/${addressId}/default`,
    {},
    getAuthHeader(),
  );
  return res.data;
};
