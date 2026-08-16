// client/src/components/HeroSection.jsx
import { Link } from "react-router-dom";
import { Box, Container, Typography, Button, Chip } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { rainbowShimmerStyle } from "../../utils/animations";

export function HeroSection() {
  const scrollToCategories = () => {
    const categoriesElement = document.getElementById("categories-section");
    if (categoriesElement) {
      categoriesElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Box
      component="section"
      sx={{ width: "100%", overflow: "hidden", py: { xs: 4, md: 6 } }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            position: "relative",
            borderRadius: 1,
            overflow: "hidden",
            bgcolor: "secondary.light",
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            minHeight: { xs: "auto", md: 500 },
          }}
        >
          {/* CỘT NỘI DUNG */}
          <Box
            sx={{
              flex: 1,
              p: { xs: 3, sm: 4, md: 6, lg: 8 },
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
                fontSize: {
                  xs: "1.5rem",
                  sm: "1.8rem",
                  md: "2.3rem",
                  lg: "2.8rem",
                },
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
              {/* NÚT 1: MUA SẮM NGAY */}
              <Box
                sx={{
                  ...rainbowShimmerStyle,
                  display: "inline-block",
                  borderRadius: "10px",
                }}
              >
                <Box className="box-content" sx={{ borderRadius: "8.5px" }}>
                  <Button
                    component={Link}
                    to="/products"
                    variant="text"
                    color="primary"
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      py: 1.5,
                      px: 4,
                      borderRadius: 0,
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                      fontWeight: "bold",
                      transition: "transform 0.2s",
                      "&:hover": {
                        bgcolor: "primary.dark",
                      },
                    }}
                  >
                    Mua sắm ngay
                  </Button>
                </Box>
              </Box>

              {/* NÚT 2: KHÁM PHÁ DANH MỤC */}
              <Box
                sx={{
                  ...rainbowShimmerStyle,
                  display: "inline-block",
                  borderRadius: "10px",
                }}
              >
                <Box className="box-content" sx={{ borderRadius: "8.5px" }}>
                  <Button
                    onClick={scrollToCategories}
                    variant="text"
                    color="inherit"
                    size="large"
                    sx={{
                      py: 1.5,
                      px: 4,
                      borderRadius: 0,
                      bgcolor: "#fff",
                      color: "text.primary",
                      fontWeight: "bold",
                      borderColor: "divider",
                      "&:hover": {
                        bgcolor: "rgba(166, 95, 70, 0.04)",
                      },
                    }}
                  >
                    Khám phá danh mục
                  </Button>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              flex: 1,
              position: "relative",
              minHeight: { xs: 240, sm: 320, lg: "auto" },
              order: { xs: 1, lg: 2 },
              width: "100%",
              overflow: "hidden",
            }}
          >
            <Box
              component="img"
              src="/images/hero-banner.jpg"
              alt="Modern living room"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                position: "absolute",
                top: 0,
                left: 0,
              }}
            />
            <Box
              sx={{
                display: { xs: "block", lg: "none" },
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(247, 244, 239, 1) 0%, rgba(247, 244, 239, 0.2) 60%, rgba(247, 244, 239, 0) 100%)",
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
