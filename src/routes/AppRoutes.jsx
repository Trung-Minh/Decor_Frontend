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

// import AdminLayout from '../layouts/AdminLayout';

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

      {/* KHU VỰC ADMIN (Dùng AdminLayout riêng sau này) */}
      {/* <Route path="/admin" element={<AdminLayout />}> */}
      {/* <Route index element={<Dashboard />} /> */}
      {/* <Route path="products" element={<ManageProducts />} /> */}
      {/* </Route> */}

      {/* TRANG 404 NOT FOUND (Tùy chọn) */}
      {/* <Route path="*" element={<NotFound />} /> */}
    </Routes>
  );
}
