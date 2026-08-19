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
import Checkout from "../pages/Checkout";
import Products from "../pages/Products";
import Register from "../pages/Register";
import NotFound from "../pages/NotFound";
import ProductDetail from "../pages/ProductDetail";
import ResetPassword from "../pages/ResetPassword";
import ForgotPassword from "../pages/ForgotPassword";

// Footer
import About from "../pages/footer/About";
import Contact from "../pages/footer/Contact";
import PaymentGuide from "../pages/footer/PaymentGuide";
import PrivacyPolicy from "../pages/footer/PrivacyPolicy";
import ShoppingGuide from "../pages/footer/ShoppingGuide";
import TermsOfService from "../pages/footer/TermsOfService";

// Ipmport Admin
import AdminLayout from "../layouts/AdminLayout";
import UserManagement from "../pages/admin/UserManagement";
import BrandManagement from "../pages/admin/BrandManagement";
import OrderManagement from "../pages/admin/OrderManagement";
import ReviewManagement from "../pages/admin/ReviewManagement";
import DashboardOverview from "../pages/admin/DashboardOverview";
import ProductManagement from "../pages/admin/ProductManagement";
import VoucherManagement from "../pages/admin/VoucherManagement";
import CategoryManagement from "../pages/admin/CategoryManagement";
import AdminProtectedRoute from "../components/AdminProtectedRoute";
import PromotionManagement from "../pages/admin/PromotionManagement";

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
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/policy" element={<PrivacyPolicy />} />
        <Route path="/service" element={<TermsOfService />} />
        <Route path="/payment-guide" element={<PaymentGuide />} />
        <Route path="/shopping-guide" element={<ShoppingGuide />} />
      </Route>

      {/* KHU VỰC ADMIN (Bảo vệ bằng AdminProtectedRoute) */}
      <Route element={<AdminProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardOverview />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="brands" element={<BrandManagement />} />
          <Route path="orders" element={<OrderManagement />} />
          <Route path="reviews" element={<ReviewManagement />} />
          <Route path="products" element={<ProductManagement />} />
          <Route path="vouchers" element={<VoucherManagement />} />
          <Route path="categories" element={<CategoryManagement />} />
          <Route path="promotions" element={<PromotionManagement />} />
        </Route>
      </Route>

      {/* TRANG 404 NOT FOUND */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
