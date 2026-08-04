// client/src/apis/axiosClient.js
import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";

const axiosClient = axios.create({
  baseURL: "/api/v1",
  headers: {
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "69420",
  },
});

// Trước khi gửi Request: Tự động đính kèm Access Token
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

// Sau khi nhận Response: Kiểm tra lỗi 401 để Auto-Refresh
axiosClient.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.data?.forceLogout) {
      // 1. Xóa toàn bộ State đăng nhập và Giỏ hàng
      useAuthStore.getState().logout();

      sessionStorage.setItem(
        "logout_reason",
        error.response.data.message || "Tài khoản của bạn đã bị mất quyền!",
      );

      // 2. Đưa về trang chủ
      window.location.href = "/";

      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = useAuthStore.getState().refreshToken;

        const res = await axios.post(
          "http://localhost:5000/api/v1/auth/refresh-token",
          { refreshToken },
        );

        const newAccessToken = res.data?.accessToken;
        const newRefreshToken = res.data?.refreshToken;

        // Cập nhật Token mới vào Zustand Store
        useAuthStore.getState().setTokens(newAccessToken, newRefreshToken);

        return axiosClient(originalRequest);
      } catch (refreshError) {
        // Nếu Refresh Token cũng hết hạn -> Đăng xuất cưỡng chế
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
