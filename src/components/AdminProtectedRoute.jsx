import { Navigate, Outlet } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuthStore } from "../store/useAuthStore";

export default function AdminProtectedRoute() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== "admin" && user?.role !== "staff") {
    toast.error("Truy cập bị từ chối! Bạn không có quyền vào khu vực này.");
    return <Navigate to="/" replace />;
  }

  // Nếu hợp lệ, render các route con bên trong
  return <Outlet />;
}
