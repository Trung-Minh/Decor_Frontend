// client/src/apis/axiosClient.js
import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";

const axiosClient = axios.create({
  baseURL: "http://localhost:5000/api/v1",
  headers: { "Content-Type": "application/json" },
});

// Trước khi gửi Request: Tự động đính kèm Access Token
axiosClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Sau khi nhận Response: Kiểm tra lỗi 401 để Auto-Refresh
axiosClient.interceptors.response.use(
  (response) => response.data, // Trả về data luôn cho gọn
  async (error) => {
    const originalRequest = error.config;

    // Nếu lỗi 401 (Hết hạn Access Token) và chưa từng retry
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = useAuthStore.getState().refreshToken;

        // Gọi API cấp lại Token mới
        const res = await axios.post(
          "http://localhost:5000/api/v1/auth/refresh-token",
          { refreshToken },
        );

        // Cập nhật Token mới vào Zustand Store
        useAuthStore
          .getState()
          .setTokens(res.data.accessToken, res.data.refreshToken);

        // Gắn Token mới vào Request cũ và gọi lại
        originalRequest.headers.Authorization = `Bearer ${res.data.accessToken}`;
        return axios(originalRequest);
      } catch (refreshError) {
        // Nếu Refresh Token cũng hết hạn (sau 3 ngày) -> Đăng xuất cưỡng chế
        useAuthStore.getState().logout();
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  },
);

export default axiosClient;
