// client/src/components/ProductsSection.jsx
import {
  Box,
  Container,
  Typography,
  Button,
  CircularProgress,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

import { ProductCard } from "./ProductCard";

import { getProductsApi } from "../apis/product.api";

export function ProductsSection() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLatestProducts = async () => {
      try {
        // Backend tự cắt 8 sản phẩm và tự tính toán rating sẵn
        const topProducts = await getProductsApi({ limit: 8 });

        const SEVEN_DAYS_IN_MS = 7 * 24 * 60 * 60 * 1000;
        const now = new Date();

        const formattedData = topProducts.map((item) => {
          const thumbnailObj =
            item.images?.find((img) => img.is_thumbnail) || item.images?.[0];

          return {
            id: item._id,
            name: item.name,
            price: item.price,
            originalPrice: item.originalPrice,
            discountRate: item.discountRate,
            rating: item.rating,
            reviewCount: item.reviewCount,
            image: thumbnailObj
              ? thumbnailObj.image_url
              : "/images/placeholder.jpg",
            isNew: now - new Date(item.created_at).getTime() < SEVEN_DAYS_IN_MS,
            colors: item.colors || [],
            sizes: item.sizes?.map((size) => size.name) || [],
            inStock: item.stock_quantity > 0,
          };
        });

        setProducts(formattedData);
      } catch (error) {
        console.error("Lỗi fetch sản phẩm:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLatestProducts();
  }, []);

  return (
    <Box
      component="section"
      sx={{ py: { xs: 6, md: 10 }, bgcolor: "background.paper" }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            mb: { xs: 4, md: 6 },
          }}
        >
          <Box>
            <Typography
              variant="h3"
              fontWeight="bold"
              color="text.primary"
              gutterBottom
            >
              Sản phẩm mới
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ maxWidth: 600 }}
            >
              Khám phá những sản phẩm mới nhất và phổ biến nhất mà khách hàng
              của chúng tôi đang yêu thích.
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

        {isLoading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
                lg: "repeat(4, 1fr)",
              },
              gap: { xs: 2, md: 3 },
            }}
          >
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </Box>
        )}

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
            Xem nhiều sản phẩm hơn
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
