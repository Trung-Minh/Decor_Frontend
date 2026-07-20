import { Box, Container, Typography, Button, Chip } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Link } from "react-router-dom";

export function HeroSection() {
  return (
    <Box
      component="section"
      sx={{ width: "100%", overflow: "hidden", py: { xs: 4, md: 6 } }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            position: "relative",
            borderRadius: 4,
            overflow: "hidden",
            bgcolor: "secondary.light", // Sử dụng màu nền sáng nhẹ từ Theme
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            minHeight: { xs: 400, md: 500 },
          }}
        >
          {/* CỘT NỘI DUNG (Nằm bên trái trên Desktop, bên dưới trên Mobile) */}
          <Box
            sx={{
              flex: 1,
              p: { xs: 4, md: 6, lg: 8 },
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              order: { xs: 2, lg: 1 },
              zIndex: 2,
            }}
          >
            <Typography
              variant="overline"
              color="primary.main"
              sx={{ fontWeight: "bold", letterSpacing: 2, mb: 1.5 }}
            >
              New Collection 2026
            </Typography>

            <Typography
              variant="h3"
              component="h1"
              fontWeight="bold"
              sx={{
                color: "text.primary",
                lineHeight: 1.2,
                mb: 3,
                fontSize: { xs: "2rem", md: "2.5rem", lg: "3rem" },
              }}
            >
              Transform Your Space Into a Sanctuary
            </Typography>

            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ mb: 4, maxWidth: 480, lineHeight: 1.7 }}
            >
              Khám phá bộ sưu tập trang trí hiện đại của chúng tôi, được thiết
              kế để nâng cao không gian sống của bạn với sự sang trọng và thoải
              mái. Từ ảnh treo tường đến chậu hoa, mỗi món đồ đều được chế tác
              tỉ mỉ để mang lại vẻ đẹp và chức năng tối ưu.
            </Typography>

            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Button
                component={Link}
                to="/products"
                variant="contained"
                color="primary"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  py: 1.5,
                  px: 4,
                  borderRadius: 2,
                  transition: "transform 0.2s",
                  "&:hover": { transform: "translateX(4px)" },
                }}
              >
                Mua sắm ngay
              </Button>
              <Button
                component={Link}
                to="/products"
                variant="outlined"
                color="inherit"
                size="large"
                sx={{
                  py: 1.5,
                  px: 4,
                  borderRadius: 2,
                  color: "text.primary",
                  borderColor: "divider",
                }}
              >
                Khám phá bộ sưu tập
              </Button>
            </Box>
          </Box>

          {/* CỘT HÌNH ẢNH */}
          <Box
            sx={{
              flex: 1,
              position: "relative",
              minHeight: { xs: 300, lg: "auto" },
              order: { xs: 1, lg: 2 },
            }}
          >
            <Box
              component="img"
              src="/images/hero-banner.jpg" // Đảm bảo bạn có ảnh này trong thư mục public/images
              alt="Modern living room"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                position: "absolute",
                top: 0,
                left: 0,
              }}
            />
            {/* Gradient che mờ viền ảnh trên thiết bị di động để chữ dễ đọc hơn */}
            <Box
              sx={{
                display: { xs: "block", lg: "none" },
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(247, 244, 239, 1) 0%, rgba(247, 244, 239, 0) 100%)",
              }}
            />
          </Box>

          {/* BADGE GIẢM GIÁ */}
          <Chip
            label="Up to 40% Off"
            color="primary"
            sx={{
              position: "absolute",
              top: { xs: 16, md: 32 },
              right: { xs: 16, md: 32 },
              fontWeight: "bold",
              backdropFilter: "blur(8px)",
              bgcolor: "rgba(255, 255, 255, 0.9)",
              color: "primary.main",
              boxShadow: 2,
              zIndex: 3,
            }}
          />
        </Box>
      </Container>
    </Box>
  );
}
