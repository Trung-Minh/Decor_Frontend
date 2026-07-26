// client/src/apis/dashboard.api.js
import axiosClient from "./axiosClient";

export const getDashboardStatsApi = async () => {
  const res = await axiosClient.get("/dashboards/stats");
  return res;
};
