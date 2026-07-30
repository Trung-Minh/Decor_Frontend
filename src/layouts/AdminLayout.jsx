import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  Divider,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Menu,
  MenuItem,
} from "@mui/material";
import {
  Dashboard,
  People,
  Inventory,
  ShoppingCart,
  LocalOffer,
  Discount,
  Star,
  Storefront,
  Category,
  Logout,
  Menu as MenuIcon,
  AdminPanelSettings,
} from "@mui/icons-material";

import { useAuthStore } from "../store/useAuthStore";

const drawerWidth = 260;

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const location = useLocation();

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const menuItems = [
    { text: "Tổng quan", icon: <Dashboard />, path: "/admin" },
    { text: "Người dùng", icon: <People />, path: "/admin/users" },
    { text: "Sản phẩm", icon: <Inventory />, path: "/admin/products" },
    { text: "Đơn hàng", icon: <ShoppingCart />, path: "/admin/orders" },
    { text: "Mã vouchers", icon: <LocalOffer />, path: "/admin/vouchers" },
    { text: "Mã khuyến mãi", icon: <Discount />, path: "/admin/promotions" },
    { text: "Đánh giá", icon: <Star />, path: "/admin/reviews" },
    { text: "Thương hiệu", icon: <Storefront />, path: "/admin/brands" },
    { text: "Danh mục", icon: <Category />, path: "/admin/categories" },
  ];

  const drawer = (
    <div>
      {/* CHỈNH LẠI LOGO "ADMIN PANEL" CHO ĐẸP VÀ SANG HƠN */}
      <Toolbar sx={{ px: 3, display: "flex", alignItems: "center", gap: 1.5 }}>
        <AdminPanelSettings color="primary" sx={{ fontSize: 28 }} />
        <Typography
          variant="h6"
          fontWeight="800"
          color="primary.main"
          sx={{
            letterSpacing: "1.2px",
            fontSize: "1.1rem",
            textTransform: "uppercase",
          }}
        >
          Admin Panel
        </Typography>
      </Toolbar>
      <Divider sx={{ borderColor: "grey.200" }} />
      <List sx={{ px: 1.5, py: 2 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              selected={location.pathname === item.path}
              onClick={() => navigate(item.path)}
              sx={{
                borderRadius: 2,
                py: 1.2,
                "&.Mui-selected": {
                  bgcolor: "primary.main",
                  color: "white",
                  fontWeight: "bold",
                  "& .MuiListItemIcon-root": { color: "white" },
                  "&:hover": {
                    bgcolor: "primary.dark",
                  },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText
                primary={item.text}
                primarytypographyprops={{
                  fontSize: "0.95rem",
                  fontWeight: location.pathname === item.path ? "700" : "500",
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          bgcolor: "white",
          color: "text.primary",
          borderBottom: "1px solid",
          borderColor: "grey.200",
        }}
      >
        <Toolbar
          sx={{ display: "flex", justifyContent: "space-between", px: 3 }}
        >
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Box sx={{ flexGrow: 1 }} />

          {/* USER MENU */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="body2" fontWeight="600" color="text.secondary">
              Xin chào,{" "}
              <span style={{ color: "#000", fontWeight: "700" }}>
                {user?.fullname}
              </span>
            </Typography>
            <IconButton
              onClick={(e) => setAnchorEl(e.currentTarget)}
              sx={{ p: 0.5 }}
            >
              <Avatar
                src={user?.avatar_url}
                alt={user?.fullname}
                sx={{ width: 38, height: 38, border: "2px solid #eee" }}
              />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
              paperprops={{
                elevation: 3,
                sx: { borderRadius: 2, mt: 1, minWidth: 180 },
              }}
            >
              <MenuItem
                onClick={() => navigate("/")}
                sx={{ fontSize: "0.9rem" }}
              >
                Về trang cửa hàng
              </MenuItem>
              <Divider />
              <MenuItem
                onClick={handleLogout}
                sx={{ color: "error.main", fontSize: "0.9rem" }}
              >
                <ListItemIcon>
                  <Logout fontSize="small" color="error" />
                </ListItemIcon>
                Đăng xuất
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {/* SIDEBAR */}
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              borderRight: "1px solid",
              borderColor: "grey.200",
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              borderRight: "1px solid",
              borderColor: "grey.200",
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* VÙNG CHỨA NỘI DUNG CHÍNH */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 4,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          bgcolor: "#F9FAFB",
          minHeight: "100vh",
        }}
      >
        <Toolbar /> {/* Spacer khớp hoàn toàn chiều cao Header */}
        <Outlet />
      </Box>
    </Box>
  );
}
