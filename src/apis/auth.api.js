import axiosClient from "./axiosClient";

export const registerApi = async (userData) => {
  return await axiosClient.post("/auth/register", userData);
};

export const loginApi = async (userData) => {
  return await axiosClient.post("/auth/login", userData);
};
