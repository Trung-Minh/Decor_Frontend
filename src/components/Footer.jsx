// client/src/components/Footer.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  IconButton,
  Stack,
  Divider,
  Fab,
  Zoom,
} from "@mui/material";

import logo from "../assets/logo.png";

// Icons
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import GitHubIcon from "@mui/icons-material/GitHub";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

import { getCategoriesApi } from "../apis/category.api";

export function Footer() {
  const [isVisible, setIsVisible] = useState(false);
  const [topCategories, setTopCategories] = useState([]);

  // 1. Logic ẩn/hiện nút Scroll To Top
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // 2. Logic gọi API & Lọc Top 3 Danh Mục Nhiều Sản Phẩm Nhất
  useEffect(() => {
    const fetchTopCategories = async () => {
      try {
        const res = await getCategoriesApi();
        const categories = res.data || res;

        if (Array.isArray(categories)) {
          const validAndSortedCategories = categories
            .filter((cat) => {
              const count =
                cat.itemCount || cat.productCount || cat.products?.length || 0;
              return count > 0;
            })
            .sort((a, b) => {
              const countA =
                a.itemCount || a.productCount || a.products?.length || 0;
              const countB =
                b.itemCount || b.productCount || b.products?.length || 0;
              return countB - countA; // Giảm dần
            });

          // BƯỚC 3: Cắt lấy 3 danh mục đầu tiên
          setTopCategories(validAndSortedCategories.slice(0, 3));
        }
      } catch (error) {
        console.error("Lỗi khi tải danh mục Footer:", error);
      }
    };

    fetchTopCategories();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const linkStyle = {
    textDecoration: "none",
    color: "text.secondary",
    transition: "color 0.2s",
    "&:hover": {
      color: "primary.main",
    },
  };

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "background.paper",
        borderTop: "1px solid",
        borderColor: "divider",
        pt: { xs: 6, md: 8 },
        pb: 4,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: { xs: 4, lg: 5 },
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          {/* Cột 1. Thương hiệu & Giới thiệu */}
          <Box
            sx={{
              flex: { xs: "1 1 100%", md: "1 1 240px" },
              maxWidth: { md: 300 },
            }}
          >
            <Box
              component={Link}
              to="/"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                textDecoration: "none",
                color: "inherit",
                mb: 2,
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
                sx={{ letterSpacing: "-0.5px", color: "primary.main" }}
              >
                KaThoDe
              </Typography>
            </Box>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 3, lineHeight: 1.6 }}
            >
              Cửa hàng trực tuyến chuyên cung cấp các sản phẩm trang trí nội
              thất cao cấp, mang lại vẻ đẹp tinh tế và nâng tầm không gian sống
              của bạn.
            </Typography>

            <Stack direction="row" spacing={1}>
              <IconButton
                component="a"
                href="https://www.facebook.com/trung.le.338111"
                target="_blank"
                size="small"
                sx={{
                  bgcolor: "secondary.main",
                  color: "text.primary",
                  "&:hover": {
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                  },
                }}
              >
                <FacebookIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton
                component="a"
                href="https://www.instagram.com/_stoic.it_/"
                target="_blank"
                size="small"
                sx={{
                  bgcolor: "secondary.main",
                  color: "text.primary",
                  "&:hover": {
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                  },
                }}
              >
                <InstagramIcon sx={{ fontSize: 18 }} />
              </IconButton>
              <IconButton
                component="a"
                href="https://github.com/Trung-Minh"
                target="_blank"
                size="small"
                sx={{
                  bgcolor: "secondary.main",
                  color: "text.primary",
                  "&:hover": {
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                  },
                }}
              >
                <GitHubIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Stack>
          </Box>

          {/* Cột 2. Về KaThoDe */}
          <Box sx={{ flex: { xs: "1 1 40%", sm: "1 1 120px" } }}>
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2 }}>
              KaThoDe
            </Typography>
            <Stack
              component="ul"
              spacing={1.5}
              sx={{ listStyle: "none", p: 0, m: 0 }}
            >
              {[
                { text: "Giới thiệu", path: "/about" },
                { text: "Sản phẩm", path: "/products" },
                { text: "Liên hệ hỗ trợ", path: "/contact" },
              ].map((item) => (
                <Typography component="li" variant="body2" key={item.text}>
                  <Box component={Link} to={item.path} sx={linkStyle}>
                    {item.text}
                  </Box>
                </Typography>
              ))}
            </Stack>
          </Box>

          {/* Cột 3. Hỗ trợ khách hàng */}
          <Box sx={{ flex: { xs: "1 1 40%", sm: "1 1 140px" } }}>
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2 }}>
              Hỗ trợ khách hàng
            </Typography>
            <Stack
              component="ul"
              spacing={1.5}
              sx={{ listStyle: "none", p: 0, m: 0 }}
            >
              {[
                { text: "Hướng dẫn mua hàng", path: "/shopping-guide" },
                { text: "Hướng dẫn thanh toán", path: "/payment-guide" },
              ].map((item) => (
                <Typography component="li" variant="body2" key={item.text}>
                  <Box component={Link} to={item.path} sx={linkStyle}>
                    {item.text}
                  </Box>
                </Typography>
              ))}
            </Stack>
          </Box>

          {/* Cột 4: Bộ sưu tập chính (Lấy từ Database) */}
          <Box
            sx={{
              flex: { xs: "1 1 100%", md: "1 1 180px" },
              maxWidth: { md: 240 },
            }}
          >
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2 }}>
              Bộ sưu tập chính
            </Typography>

            <Stack
              component="ul"
              spacing={1.5}
              sx={{ listStyle: "none", p: 0, m: 0 }}
            >
              {topCategories.length > 0 ? (
                topCategories.map((cat) => (
                  <Typography component="li" variant="body2" key={cat._id}>
                    <Box
                      component={Link}
                      to={`/products?category=${cat._id}`}
                      sx={linkStyle}
                    >
                      {cat.name}
                    </Box>
                  </Typography>
                ))
              ) : (
                <Typography variant="body2" color="text.secondary">
                  Đang tải danh mục...
                </Typography>
              )}
            </Stack>
          </Box>
        </Box>

        {/* Phần Dưới cùng (Bản quyền & Chính sách pháp lý) */}
        <Divider sx={{ mt: 6, mb: 3 }} />

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © 2026 KaThoDe. Đã đăng ký bản quyền.
          </Typography>

          <Stack
            direction="row"
            spacing={3}
            sx={{ flexWrap: "wrap", justifyContent: "center" }}
          >
            {[
              { text: "Chính sách đổi trả", path: "/chinh-sach-doi-tra" },
              { text: "Chính sách bảo mật", path: "/chinh-sach-bao-mat" },
              { text: "Điều khoản dịch vụ", path: "/dieu-khoan-dich-vu" },
            ].map((item) => (
              <Box
                component={Link}
                to={item.path}
                key={item.text}
                sx={linkStyle}
              >
                <Typography variant="body2">{item.text}</Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        {/* NÚT SCROLL TO TOP LƠ LỬNG */}
        <Zoom in={isVisible}>
          <Fab
            color="primary"
            size="medium"
            onClick={scrollToTop}
            aria-label="cuộn lên đầu trang"
            sx={{
              position: "fixed",
              bottom: { xs: 80, md: 40 },
              right: { xs: 5, md: 40 },
              zIndex: 9999,
              boxShadow: 3,
              "&:hover": {
                bgcolor: "primary.dark",
                transform: "scale(1.1)",
                transition: "all 0.2s ease-in-out",
              },
            }}
          >
            <KeyboardArrowUpIcon />
          </Fab>
        </Zoom>
      </Container>
    </Box>
  );
}
