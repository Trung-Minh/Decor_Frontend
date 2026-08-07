import axiosClient from "./axiosClient";

export const registerApi = async (userData) => {
  return await axiosClient.post("/auth/register", userData);
};

export const loginApi = async (userData) => {
  return await axiosClient.post("/auth/login", userData);
};

export const forgotPasswordApi = async (data) => {
  return await axiosClient.post("/auth/forgot-password", data);
};

export const resetPasswordApi = async (data) => {
  return await axiosClient.post("/auth/reset-password", data);
};
