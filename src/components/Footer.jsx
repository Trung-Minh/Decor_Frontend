// client/src/components/Footer.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  IconButton,
  Button,
  OutlinedInput,
  InputAdornment,
  Stack,
  Divider,
  Fab,
  Zoom,
} from "@mui/material";

import MailIcon from "@mui/icons-material/Mail";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

export function Footer() {
  const [isVisible, setIsVisible] = useState(false);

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

  // Hàm xử lý cuộn mượt mà lên đầu trang
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Style chung cho các đường link trong Footer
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
            gap: { xs: 4, lg: 6 },
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          {/* 1. Brand & Social */}
          <Box
            sx={{
              flex: { xs: "1 1 100%", md: "1 1 250px" },
              maxWidth: { md: 320 },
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
                sx={{ letterSpacing: "-0.5px" }}
              >
                KaThoDe
              </Typography>
            </Box>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 3, lineHeight: 1.6 }}
            >
              KaThoDe là cửa hàng trực tuyến hàng đầu về sản phẩm trang trí,
              mang đến cho bạn những sản phẩm chất lượng cao và thiết kế độc đáo
              để làm đẹp không gian sống của bạn.
            </Typography>

            <Stack direction="row" spacing={1}>
              {[FacebookIcon, InstagramIcon, TwitterIcon].map((Icon, index) => (
                <IconButton
                  key={index}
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
                  <Icon sx={{ fontSize: 18 }} />
                </IconButton>
              ))}
            </Stack>
          </Box>

          {/* 2. Shop Links */}
          <Box sx={{ flex: { xs: "1 1 40%", md: "1 1 120px" } }}>
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2 }}>
              Shop
            </Typography>
            <Stack
              component="ul"
              spacing={1.5}
              sx={{ listStyle: "none", p: 0, m: 0 }}
            >
              {[
                "New Arrivals",
                "Best Sellers",
                "Sale",
                "Collections",
                "Gift Cards",
              ].map((text) => (
                <Typography component="li" variant="body2" key={text}>
                  <Box component={Link} to="#" sx={linkStyle}>
                    {text}
                  </Box>
                </Typography>
              ))}
            </Stack>
          </Box>

          {/* 3. Support Links */}
          <Box sx={{ flex: { xs: "1 1 40%", md: "1 1 120px" } }}>
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2 }}>
              Support
            </Typography>
            <Stack
              component="ul"
              spacing={1.5}
              sx={{ listStyle: "none", p: 0, m: 0 }}
            >
              {[
                "Contact Us",
                "FAQs",
                "Shipping & Returns",
                "Track Order",
                "Size Guide",
              ].map((text) => (
                <Typography component="li" variant="body2" key={text}>
                  <Box component={Link} to="#" sx={linkStyle}>
                    {text}
                  </Box>
                </Typography>
              ))}
            </Stack>
          </Box>

          {/* 4. Newsletter */}
          <Box
            sx={{
              flex: { xs: "1 1 100%", md: "1 1 300px" },
              maxWidth: { md: 400 },
            }}
          >
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2 }}>
              Stay in Touch
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Subscribe for exclusive offers and design inspiration.
            </Typography>

            <Stack spacing={1} sx={{ maxWidth: 320, width: "100%", mt: 1 }}>
              <OutlinedInput
                placeholder="Your email"
                size="small"
                fullWidth
                sx={{
                  bgcolor: "secondary.light",
                }}
                startAdornment={
                  <InputAdornment position="start">
                    <MailIcon sx={{ fontSize: 18, color: "#8d8078" }} />
                  </InputAdornment>
                }
              />
              <Button
                variant="contained"
                color="primary"
                disableElevation
                sx={{ py: 1, width: "50%" }}
              >
                Subscribe
              </Button>
            </Stack>

            <Typography variant="caption" color="text.secondary">
              By subscribing, you agree to our Privacy Policy.
            </Typography>
          </Box>
        </Box>

        {/* Bottom Section */}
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
            © 2026 KaThoDe. All rights reserved.
          </Typography>

          <Stack
            direction="row"
            spacing={3}
            sx={{ flexWrap: "wrap", justifyContent: "center" }}
          >
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map(
              (text) => (
                <Box component={Link} to="#" key={text} sx={linkStyle}>
                  <Typography variant="body2">{text}</Typography>
                </Box>
              ),
            )}
          </Stack>
        </Box>

        {/* 🛠️ NÚT SCROLL TO TOP LƠ LỬNG */}
        <Zoom in={isVisible}>
          <Fab
            color="primary"
            size="medium"
            onClick={scrollToTop}
            aria-label="scroll back to top"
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
