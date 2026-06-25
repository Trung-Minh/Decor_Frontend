import { Box, Container, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { ProductCard } from "./ProductCard"; // Đảm bảo import đúng Component bạn đã tạo

// Giữ nguyên mảng data ảo của bạn
const products = [
  {
    id: 1,
    name: "Terracotta Ceramic Vase",
    price: 49.99,
    originalPrice: 69.99,
    rating: 4.5,
    reviewCount: 128,
    image: "/images/product-vase.jpg",
    isNew: true,
  },
  {
    id: 2,
    name: "Nordic Linen Table Lamp",
    price: 89.99,
    rating: 4.8,
    reviewCount: 256,
    image: "/images/product-lamp.jpg",
    isNew: false,
  },
  {
    id: 3,
    name: "Sage Green Linen Cushion",
    price: 34.99,
    originalPrice: 44.99,
    rating: 4.3,
    reviewCount: 89,
    image: "/images/product-pillow.jpg",
    isNew: false,
  },
  {
    id: 4,
    name: "Botanical Art Print Frame",
    price: 59.99,
    rating: 4.7,
    reviewCount: 167,
    image: "/images/product-frame.jpg",
    isNew: true,
  },
  {
    id: 5,
    name: "Vanilla Scented Candle",
    price: 28.99,
    rating: 4.9,
    reviewCount: 342,
    image: "/images/product-candle.jpg",
    isNew: false,
  },
  {
    id: 6,
    name: "Monstera in Terracotta Pot",
    price: 45.99,
    originalPrice: 59.99,
    rating: 4.6,
    reviewCount: 198,
    image: "/images/product-plant.jpg",
    isNew: false,
  },
  {
    id: 7,
    name: "Handwoven Rattan Basket",
    price: 39.99,
    rating: 4.4,
    reviewCount: 112,
    image: "/images/product-basket.jpg",
    isNew: true,
  },
  {
    id: 8,
    name: "Minimalist Ceramic Vase Set",
    price: 79.99,
    originalPrice: 99.99,
    rating: 4.7,
    reviewCount: 203,
    image: "/images/product-vase.jpg",
    isNew: false,
  },
];

export function ProductsSection() {
  return (
    <Box
      component="section"
      sx={{ py: { xs: 6, md: 8 }, bgcolor: "background.default" }}
    >
      <Container maxWidth="lg">
        {/* Header Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { md: "flex-end" },
            justifyContent: "space-between",
            mb: 4,
            gap: 2,
          }}
        >
          <Box>
            <Typography
              variant="h4"
              component="h2"
              fontWeight="bold"
              sx={{ fontSize: { xs: "1.5rem", md: "2rem" } }}
            >
              Trending Decor
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Our most loved pieces this season
            </Typography>
          </Box>
          <Button
            component={Link}
            to="/products"
            sx={{
              fontWeight: "bold",
              "&:hover": {
                textDecoration: "underline",
                textUnderlineOffset: 4,
              },
            }}
          >
            View All Products →
          </Button>
        </Box>

        {/* Product Grid - Sử dụng CSS Grid thông qua sx */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)", // Điện thoại: 2 cột
              md: "repeat(3, 1fr)", // Tablet: 3 cột
              lg: "repeat(4, 1fr)", // Desktop: 4 cột
            },
            gap: { xs: 2, md: 3 },
          }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </Box>

        {/* Nút Load More */}
        <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
          <Button
            component={Link}
            to="/products"
            variant="outlined"
            size="large"
            sx={{
              px: 4,
              py: 1.5,
              borderColor: "divider",
              color: "text.primary",
              "&:hover": {
                borderColor: "primary.main",
                bgcolor: "transparent",
              },
            }}
          >
            View All Products
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
