// client/src/components/MobileDrawer.jsx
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
import { useEffect } from "react";
import { Link } from "react-router-dom";

import { useCategoryStore } from "../store/useCategoryStore";

export function MobileDrawer({
  isMenuOpen,
  setIsMenuOpen,
  user,
  isAuthenticated,
  handleLogout,
}) {
  const categories = useCategoryStore((state) => state.categories);
  const fetchCategories = useCategoryStore((state) => state.fetchCategories);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // 🛠️ LOGIC MỚI: Sắp xếp giảm dần theo số lượng sản phẩm và lấy 3 danh mục đầu tiên
  const topCategories = [...categories]
    .sort(
      (a, b) =>
        (b.itemCount || b.product_count || 0) -
        (a.itemCount || a.product_count || 0),
    )
    .slice(0, 3);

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

          {/* 🛠️ Chỉ hiển thị TOP 3 danh mục động */}
          {topCategories.map((cat) => (
            <ListItem key={cat._id} disablePadding>
              <ListItemButton
                component={Link}
                to={`/products?category=${cat._id}`} // Đã dùng ID thật thay vì tên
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
