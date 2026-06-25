import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Camera,
  ShoppingCart,
  User,
  Menu as MenuIcon,
  X,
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
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  alpha,
  Avatar,
} from "@mui/material";

import { useAuthStore } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export function Navbar() {
  const cartItems = useCartStore((state) => state.cartItems);
  const cartItemCount = cartItems.length; // Số lượng loại SP
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  // 2. Lấy dữ liệu user từ Auth Store
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    toast.info("Đã đăng xuất tài khoản!");
    navigate("/");
  };

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={1}
      sx={{ bgcolor: "rgba(255, 255, 255, 0.95)", backdropFilter: "blur(8px)" }}
    >
      <Toolbar sx={{ justifyContent: "space-between", px: { xs: 2, md: 4 } }}>
        {/* Logo */}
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
              width: 32,
              height: 32,
              bgcolor: "primary.main",
              borderRadius: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="subtitle2"
              fontWeight="bold"
              color="primary.contrastText"
            >
              T
            </Typography>
          </Box>
          <Typography
            variant="h6"
            fontWeight="bold"
            sx={{
              display: { xs: "none", sm: "block" },
              letterSpacing: "-0.5px",
            }}
          >
            KaThoDe
          </Typography>
        </Box>

        {/* Search Bar - Hidden on mobile */}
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
              placeholder="Search for furniture, decor, and more..."
              sx={{ ml: 1, flex: 1, height: 40 }}
            />
            <IconButton size="small" sx={{ mr: 0.5 }}>
              <Camera size={18} />
            </IconButton>
          </Box>
        </Box>

        {/* Right Actions */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {/* Mobile Search Toggle */}
          <IconButton sx={{ display: { xs: "flex", md: "none" } }}>
            <Search size={20} />
          </IconButton>

          {/* Cart Icon */}
          <IconButton component={Link} to="/carts" color="inherit">
            <Badge badgeContent={cartItemCount} color="error">
              <ShoppingCart fontSize="small" />
            </Badge>
          </IconButton>

          {/* Hiển thị User/Đăng nhập */}
          {isAuthenticated ? (
            // ĐÃ ĐĂNG NHẬP: Hiện Tên và Icon
            <Box
              sx={{ display: "flex", alignItems: "center", gap: 1.5, ml: 1 }}
            >
              <Box
                sx={{
                  display: { xs: "none", sm: "flex" },
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Typography variant="body2" fontWeight="bold">
                  Hi, {user.fullname}
                </Typography>

                <Avatar
                  component={Link}
                  to="/profile"
                  src={user?.avatar_url}
                  alt={user?.fullname}
                  sx={{
                    width: 34,
                    height: 34,
                    bgcolor: "primary.main",
                    fontSize: "1rem",
                  }}
                />
              </Box>

              {/* Nút Đăng xuất */}
              <Button
                onClick={handleLogout}
                variant="outlined"
                size="small"
                color="error"
                sx={{
                  display: { xs: "none", sm: "flex" },
                  textTransform: "none",
                  ml: 1,
                }}
              >
                Logout
              </Button>
            </Box>
          ) : (
            // CHƯA ĐĂNG NHẬP: Hiện nút Đăng ký / Đăng nhập
            <>
              <IconButton
                component={Link}
                to="/register"
                sx={{ display: { xs: "none", sm: "flex" } }}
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
                }}
              >
                Sign In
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
      </Toolbar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        disableAutoFocus={true}
      >
        <Box sx={{ width: 250, p: 2 }}>
          <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
            <IconButton onClick={() => setIsMenuOpen(false)}>
              <X size={20} />
            </IconButton>
          </Box>

          {isAuthenticated && (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                mb: 3,
              }}
            >
              <Avatar
                component={Link}
                to="/profile"
                src={user?.avatar_url}
                alt={user?.fullname}
                sx={{
                  width: 70,
                  height: 70,
                  mb: 1.5,
                  bgcolor: "primary.main",
                  fontSize: "2rem",
                }}
              />
              <Typography variant="subtitle1" fontWeight="bold">
                {user?.fullname}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.email}
              </Typography>
            </Box>
          )}
          <Divider sx={{ mb: 2 }} />

          <List>
            {[
              { label: "Decor", value: "all" },
              { label: "Living Room", value: "Living Room" },
              { label: "Lighting", value: "Lighting" },
              { label: "Wall Art", value: "Wall Art" },
            ].map((item) => (
              <ListItem key={item.label} disablePadding>
                <ListItemButton
                  component={Link}
                  to={`/products?category=${item.value}`}
                  onClick={() => setIsMenuOpen(false)}
                  sx={{
                    borderRadius: 1,
                    "&:hover": { bgcolor: "rgba(166, 95, 70, 0.08)" },
                  }}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider sx={{ my: 2 }} />
          {isAuthenticated ? (
            <Box sx={{ px: 1 }}>
              <Typography
                variant="body2"
                fontWeight="bold"
                sx={{ mb: 2, textAlign: "center" }}
              >
                Hi, {user?.fullname || "User"}
              </Typography>
              <Button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                variant="contained"
                color="error"
                fullWidth
                sx={{ textTransform: "none" }}
              >
                Logout
              </Button>
            </Box>
          ) : (
            <Button
              component={Link}
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              variant="contained"
              fullWidth
              sx={{ textTransform: "none" }}
            >
              Sign In
            </Button>
          )}
        </Box>
      </Drawer>
    </AppBar>
  );
}
