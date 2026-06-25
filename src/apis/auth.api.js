import axios from "axios";

// Đảm bảo URL này trỏ đúng cổng Backend của bạn
const API_URL = import.meta.env.VITE_API_URL + "/auth";

export const registerApi = async (userData) => {
  const response = await axios.post(`${API_URL}/register`, userData);
  return response.data;
};

export const loginApi = async (userData) => {
  const response = await axios.post(`${API_URL}/login`, userData);
  return response.data;
};
