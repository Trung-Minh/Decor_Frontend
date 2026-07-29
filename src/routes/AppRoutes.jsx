import { useEffect } from "react";
import { toast } from "react-toastify";
import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import { getProfileApi } from "../apis/user.api";
import { useAuthStore } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";

// Import các trang của bạn
import Home from "../pages/Home";
import Cart from "../pages/Cart";
import Login from "../pages/Login";
import Profile from "../pages/Profile";
import Products from "../pages/Products";
import Register from "../pages/Register";
import ProductDetail from "../pages/ProductDetail";
import Checkout from "../pages/Checkout";

// Ipmport Admin
import AdminLayout from "../layouts/AdminLayout";
import UserManagement from "../pages/admin/UserManagement";
import DashboardOverview from "../pages/admin/DashboardOverview";
import ProductManagement from "../pages/admin/ProductManagement";
import AdminProtectedRoute from "../components/AdminProtectedRoute";

export default function AppRoutes() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const setCartFromServer = useCartStore((state) => state.setCartFromServer);

  useEffect(() => {
    const logoutReason = sessionStorage.getItem("logout_reason");

    if (logoutReason) {
      toast.warning(logoutReason);
      sessionStorage.removeItem("logout_reason");
    }
  }, []);

  useEffect(() => {
    const fetchLatestCart = async () => {
      // Chỉ chạy khi user đã đăng nhập
      if (isAuthenticated) {
        try {
          const profileData = await getProfileApi();
          setCartFromServer(profileData.cart_items || []);
        } catch (error) {
          console.error("Lỗi đồng bộ giỏ hàng từ Server:", error);
        }
      }
    };

    fetchLatestCart();

    window.addEventListener("focus", fetchLatestCart);

    // Dọn dẹp bộ nhớ
    return () => window.removeEventListener("focus", fetchLatestCart);
  }, [isAuthenticated, setCartFromServer]);

  return (
    <Routes>
      {/* KHU VỰC KHÁCH HÀNG (Dùng MainLayout) */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="productDetail" element={<ProductDetail />} />
        <Route path="carts" element={<Cart />} />
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />
        <Route path="profile" element={<Profile />} />
        <Route path="checkout" element={<Checkout />} />
      </Route>

      {/* KHU VỰC ADMIN (Bảo vệ bằng AdminProtectedRoute) */}
      <Route element={<AdminProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardOverview />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="products" element={<ProductManagement />} />

          {/* Chúng ta sẽ tạo các trang này ở Phase tiếp theo */}
          <Route
            path="orders"
            element={<div>Quản lý Đơn hàng (Đang cập nhật)</div>}
          />
          <Route
            path="vouchers"
            element={<div>Quản lý Voucher (Đang cập nhật)</div>}
          />
          <Route
            path="promotions"
            element={<div>Quản lý Promotions (Đang cập nhật)</div>}
          />
          <Route
            path="reviews"
            element={<div>Quản lý Đánh giá (Đang cập nhật)</div>}
          />
          <Route
            path="brands"
            element={<div>Quản lý Thương hiệu (Đang cập nhật)</div>}
          />
          <Route
            path="categories"
            element={<div>Quản lý Danh mục (Đang cập nhật)</div>}
          />
        </Route>
      </Route>

      {/* TRANG 404 NOT FOUND */}
      {/* <Route path="*" element={<NotFound />} /> */}
    </Routes>
  );
}
