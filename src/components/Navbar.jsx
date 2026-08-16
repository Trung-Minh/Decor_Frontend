// client/src/components/Navbar.jsx
import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Camera,
  ShoppingCart,
  User,
  Menu as MenuIcon,
  ArrowLeft,
} from "lucide-react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  InputBase,
  IconButton,
  Badge,
  Button,
  alpha,
  Avatar,
} from "@mui/material";
import { toast } from "react-toastify";

import { MobileDrawer } from "./MobileDrawer";
import { ImageCropperDialog } from "./ImageCropperDialog";

import logo from "../assets/logo.png";

import { useAuthStore } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";
import { searchByImageApi } from "../apis/product.api";

export function Navbar() {
  const cartItems = useCartStore((state) => state.cartItems);
  const cartItemCount = cartItems.length;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const { user, isAuthenticated, logout } = useAuthStore();

  const [cropDialogOpen, setCropDialogOpen] = useState(false);
  const [imageToCropSrc, setImageToCropSrc] = useState(null);
  const [originalFile, setOriginalFile] = useState(null);
  const [isSearchingImage, setIsSearchingImage] = useState(false);

  // 1. Khi user chọn ảnh, mở Popup Crop
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setOriginalFile(file);
      const reader = new FileReader();
      reader.addEventListener("load", () => {
        setImageToCropSrc(reader.result);
        setCropDialogOpen(true);
      });
      reader.readAsDataURL(file);
    }
    // Reset value để có thể chọn lại cùng 1 file nếu cần
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // 2. Hàm xử lý khi user bấm "Bắt đầu tìm kiếm"
  const handleConfirmCrop = async (croppedFile) => {
    // Tắt dialog ngay lập tức để người dùng không phải chờ
    setCropDialogOpen(false);
    setImageToCropSrc(null);
    setIsMobileSearchOpen(false);

    // Hiện thông báo đang xử lý
    const loadingToast = toast.loading("Hệ thống đang phân tích hình ảnh...");
    setIsSearchingImage(true);

    const fileToUpload = croppedFile || originalFile;

    try {
      const formData = new FormData();
      formData.append("image", fileToUpload);

      // 🛠️ SỬA LẠI Ở ĐÂY: Nhận đúng mảng kết quả trả về như code cũ
      const searchResults = await searchByImageApi(formData);

      toast.dismiss(loadingToast);

      // Kiểm tra xem mảng có sản phẩm nào không
      if (searchResults && searchResults.length > 0) {
        toast.success("Đã tìm thấy sản phẩm tương tự!");
      } else {
        toast.info("Không tìm thấy sản phẩm tương đồng với ảnh của bạn!");
      }

      // Chuyển hướng sang trang kết quả
      navigate("/products", {
        state: {
          searchResults: searchResults, // 🛠️ Truyền nguyên mảng sang như cũ
          isImageSearch: true,
          previewImage: URL.createObjectURL(fileToUpload),
        },
      });
    } catch (error) {
      console.error("Lỗi tìm kiếm hình ảnh:", error);
      toast.dismiss(loadingToast);
      toast.error(
        error.response?.data?.message ||
          "Không thể tìm kiếm bằng hình ảnh lúc này!",
      );
    } finally {
      setIsSearchingImage(false);
      // Reset input file để có thể chọn lại ảnh vừa nãy nếu muốn
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleLogout = () => {
    logout();
    toast.info("Đã đăng xuất tài khoản!");
    navigate("/");
  };

  const handleTextSearch = (e) => {
    if (e.key === "Enter" && searchQuery.trim() !== "") {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileSearchOpen(false);
    }
  };

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={1}
      sx={{ bgcolor: "rgba(255, 255, 255, 0.95)", backdropFilter: "blur(8px)" }}
    >
      <Toolbar
        sx={{ justifyContent: "space-between", px: { xs: 1.5, sm: 2, md: 4 } }}
      >
        <input
          type="file"
          accept="image/*"
          hidden
          ref={fileInputRef}
          onChange={handleFileChange}
        />

        {isMobileSearchOpen ? (
          <Box
            sx={{
              display: "flex",
              width: "100%",
              alignItems: "center",
              gap: 1,
            }}
          >
            <IconButton
              onClick={() => setIsMobileSearchOpen(false)}
              sx={{ color: "text.primary", ml: -1 }}
            >
              <ArrowLeft size={24} />
            </IconButton>
            <Box
              sx={{
                flex: 1,
                bgcolor: (theme) => alpha(theme.palette.grey[100], 1),
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                border: "1px solid",
                borderColor: "primary.main",
              }}
            >
              <InputBase
                autoFocus
                placeholder="Tìm kiếm..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleTextSearch}
                sx={{ ml: 2, flex: 1, height: 40 }}
              />
              <IconButton
                size="small"
                sx={{ mr: 0.5 }}
                onClick={() => fileInputRef.current.click()}
              >
                <Camera size={18} color="#666" />
              </IconButton>
            </Box>
          </Box>
        ) : (
          <>
            {/* Logo KaThoDe */}
            <Box
              component={Link}
              to="/"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <Box
                sx={{
                  width: 90,
                  height: 45,
                  borderRadius: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                <img
                  src={logo}
                  alt="KaThoDe Logo"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  }}
                />
              </Box>
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{
                  letterSpacing: "-0.5px",
                  fontSize: { xs: "1.05rem", sm: "1.25rem" },
                  color: "primary.main",
                }}
              >
                KaThoDe
              </Typography>
            </Box>

            {/* Search Bar - Desktop */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                flex: 1,
                maxWidth: 600,
                mx: 4,
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  bgcolor: (theme) => alpha(theme.palette.grey[100], 1),
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: "grey.300",
                  display: "flex",
                  alignItems: "center",
                  "&:hover": { borderColor: "primary.main" },
                }}
              >
                <Box
                  sx={{
                    px: 2,
                    display: "flex",
                    alignItems: "center",
                    color: "text.secondary",
                  }}
                >
                  <Search size={18} />
                </Box>
                <InputBase
                  placeholder="Tìm kiếm bằng văn bản..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleTextSearch}
                  sx={{ ml: 1, flex: 1, height: 40 }}
                />
                <IconButton
                  size="small"
                  sx={{ mr: 0.5 }}
                  onClick={() => fileInputRef.current.click()}
                  title="Tìm kiếm bằng hình ảnh AI"
                >
                  <Camera size={18} />
                </IconButton>
              </Box>
            </Box>

            {/* Right Actions */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { xs: 0.5, sm: 1 },
              }}
            >
              {/* Nút tìm kiếm (Mobile) */}
              <IconButton
                sx={{ display: { xs: "flex", md: "none" } }}
                onClick={() => setIsMobileSearchOpen(true)}
              >
                <Search size={20} />
              </IconButton>

              {/* Giỏ hàng */}
              <IconButton component={Link} to="/carts" color="inherit">
                <Badge badgeContent={cartItemCount} color="error">
                  <ShoppingCart fontSize="small" />
                </Badge>
              </IconButton>

              {isAuthenticated ? (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    ml: 0.5,
                  }}
                >
                  <Avatar
                    component={Link}
                    to="/profile"
                    src={user?.avatar_url}
                    alt={user?.fullname}
                    sx={{
                      width: 40,
                      height: 40,
                      bgcolor: "primary.main",
                      fontSize: "0.9rem",
                      cursor: "pointer",
                    }}
                  />
                  <Typography
                    variant="body2"
                    fontWeight="bold"
                    sx={{ display: { xs: "none", sm: "block" } }}
                  >
                    Chào, {user?.fullname}
                  </Typography>
                  <Button
                    onClick={handleLogout}
                    variant="outlined"
                    size="small"
                    color="error"
                    sx={{
                      display: { xs: "none", sm: "flex" },
                      textTransform: "none",
                      ml: 0.5,
                    }}
                  >
                    Đăng xuất
                  </Button>
                </Box>
              ) : (
                /* Chưa đăng nhập -> Hiện Icon Đăng ký + Nút Đăng nhập trên màn hình to */
                <>
                  <IconButton
                    component={Link}
                    to="/register"
                    title="Đăng ký tài khoản"
                    color="inherit"
                  >
                    <User size={20} />
                  </IconButton>

                  <Button
                    component={Link}
                    to="/login"
                    variant="contained"
                    size="small"
                    sx={{
                      display: { xs: "none", sm: "flex" },
                      textTransform: "none",
                      borderRadius: 0.5,
                      px: 2,
                      py: 0.6,
                      fontWeight: "bold",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Đăng nhập
                  </Button>
                </>
              )}

              {/* Mobile Menu Toggle */}
              <IconButton
                sx={{ display: { md: "none" } }}
                onClick={() => setIsMenuOpen(true)}
              >
                <MenuIcon size={20} />
              </IconButton>
            </Box>
          </>
        )}
      </Toolbar>

      <MobileDrawer
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        user={user}
        isAuthenticated={isAuthenticated}
        handleLogout={handleLogout}
      />

      <ImageCropperDialog
        open={cropDialogOpen}
        imageSrc={imageToCropSrc}
        onClose={() => {
          setCropDialogOpen(false);
          setImageToCropSrc(null);
        }}
        onConfirm={handleConfirmCrop}
        isSearching={isSearchingImage}
      />
    </AppBar>
  );
}
