// client/src/components/MobileDrawer.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Drawer,
  Box,
  IconButton,
  Avatar,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Button,
} from "@mui/material";
import { X } from "lucide-react";
import { getCategoriesApi } from "../apis/category.api";

export function MobileDrawer({
  isMenuOpen,
  setIsMenuOpen,
  user,
  isAuthenticated,
  handleLogout,
}) {
  const [categories, setCategories] = useState([]);

  // 🛠️ Fetch danh mục thật từ DB để lấy ID chuẩn
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategoriesApi();
        setCategories(data);
      } catch (error) {
        console.error("Lỗi tải danh mục navbar:", error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <Drawer
      anchor="right"
      open={isMenuOpen}
      onClose={() => setIsMenuOpen(false)}
      disableAutoFocus={true}
    >
      <Box sx={{ width: 280, p: 2 }}>
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
          <IconButton onClick={() => setIsMenuOpen(false)}>
            <X size={20} />
          </IconButton>
        </Box>

        {/* Thông tin User nếu đã đăng nhập */}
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

        {/* 🛠️ Map danh sách Menu động dựa trên API */}
        <List>
          {/* Nút All Products tĩnh */}
          <ListItem disablePadding>
            <ListItemButton
              component={Link}
              to="/products?category=all"
              onClick={() => setIsMenuOpen(false)}
              sx={{
                borderRadius: 1,
                "&:hover": { bgcolor: "rgba(166, 95, 70, 0.08)" },
              }}
            >
              <ListItemText
                primary={
                  <Box component="span" sx={{ fontWeight: "bold" }}>
                    All Products
                  </Box>
                }
              />
            </ListItemButton>
          </ListItem>

          {/* Các danh mục động từ DB */}
          {categories.map((cat) => (
            <ListItem key={cat._id} disablePadding>
              <ListItemButton
                component={Link}
                to={`/products?category=${cat._id}`} // 🛠️ Đã dùng ID thật thay vì tên
                onClick={() => setIsMenuOpen(false)}
                sx={{
                  borderRadius: 1,
                  "&:hover": { bgcolor: "rgba(166, 95, 70, 0.08)" },
                }}
              >
                <ListItemText primary={cat.name} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Divider sx={{ my: 2 }} />

        {/* Nút Đăng nhập / Đăng xuất */}
        {isAuthenticated ? (
          <Box sx={{ px: 1 }}>
            <Typography
              variant="body2"
              fontWeight="bold"
              sx={{ mb: 2, textAlign: "center" }}
            >
              Chào, {user?.fullname || "User"}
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
              Đăng xuất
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
            Đăng nhập
          </Button>
        )}
      </Box>
    </Drawer>
  );
}
