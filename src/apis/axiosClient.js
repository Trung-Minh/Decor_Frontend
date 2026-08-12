import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

const axiosClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "69420",
  },
});

axiosClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  const hasStorage = localStorage.getItem("decor-auth-storage");

  if (!hasStorage && useAuthStore.getState().isAuthenticated) {
    useAuthStore.getState().logout();
    delete config.headers.Authorization;
    sessionStorage.setItem(
      "logout_reason",
      "Phiên đăng nhập đã bị thay đổi hoặc xóa bỏ!",
    );
    window.location.href = "/";
    return config;
  }

  if (
    token &&
    token !== "undefined" &&
    token !== "null" &&
    token.startsWith("ey")
  ) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    delete config.headers.Authorization;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.data?.forceLogout) {
      useAuthStore.getState().logout();
      sessionStorage.setItem(
        "logout_reason",
        error.response.data.message || "Tài khoản của bạn đã bị mất quyền!",
      );
      window.location.href = "/";
      return Promise.reject(error);
    }

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/auth/login")
    ) {
      originalRequest._retry = true;

      try {
        const refreshToken = useAuthStore.getState().refreshToken;

        // 🛠️ Cập nhật đoạn này dùng API_URL
        const res = await axios.post(`${API_URL}/auth/refresh-token`, {
          refreshToken,
        });

        const newAccessToken = res.data?.accessToken;
        const newRefreshToken = res.data?.refreshToken;

        useAuthStore.getState().setTokens(newAccessToken, newRefreshToken);
        return axiosClient(originalRequest);
      } catch (refreshError) {
        useAuthStore.getState().logout();
        sessionStorage.setItem(
          "logout_reason",
          "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại!",
        );
        window.location.href = "/";
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  },
);

export default axiosClient;
