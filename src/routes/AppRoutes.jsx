import { useEffect } from "react";
import { toast } from "react-toastify";
import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

// Import các trang của bạn
import Home from "../pages/Home";
import Products from "../pages/Products";
import ProductDetail from "../pages/ProductDetail";
import Cart from "../pages/Cart";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";

// import AdminLayout from '../layouts/AdminLayout';

export default function AppRoutes() {
  useEffect(() => {
    const logoutReason = sessionStorage.getItem("logout_reason");

    if (logoutReason) {
      toast.warning(logoutReason);
      sessionStorage.removeItem("logout_reason");
    }
  }, []);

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
