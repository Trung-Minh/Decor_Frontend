// client/src/components/Navbar.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Camera,
  ShoppingCart,
  User,
  Menu as MenuIcon,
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

import { useAuthStore } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";

export function Navbar() {
  const cartItems = useCartStore((state) => state.cartItems);
  const cartItemCount = cartItems.length;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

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
          <IconButton sx={{ display: { xs: "flex", md: "none" } }}>
            <Search size={20} />
          </IconButton>

          <IconButton component={Link} to="/carts" color="inherit">
            <Badge badgeContent={cartItemCount} color="error">
              <ShoppingCart fontSize="small" />
            </Badge>
          </IconButton>

          {isAuthenticated ? (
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
                  Chào, {user.fullname}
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
                Đăng xuất
              </Button>
            </Box>
          ) : (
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
      </Toolbar>

      {/* GỌI COMPONENT NGĂN KÉO VÀ TRUYỀN PROPS */}
      <MobileDrawer
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        user={user}
        isAuthenticated={isAuthenticated}
        handleLogout={handleLogout}
      />
    </AppBar>
  );
}
