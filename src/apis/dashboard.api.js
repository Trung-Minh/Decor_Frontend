// client/src/apis/dashboard.api.js
import axiosClient from "./axiosClient";

export const getDashboardStatsApi = async (params = {}) => {
  const res = await axiosClient.get("/dashboards/stats", { params });
  return res?.data ?? res;
};
