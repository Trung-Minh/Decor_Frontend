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

import { ProductCard } from "../ProductCard";
import { getProductsApi } from "../../apis/product.api";
import { rainbowShimmerStyle } from "../../utils/animations";

export function ProductsSection() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLatestProducts = async () => {
      try {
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
    <Box component="section" sx={{ py: { xs: 4, md: 8 } }}>
      <Container maxWidth="lg">
        {/* Header Section */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            mb: { xs: 3, md: 5 },
          }}
        >
          <Box>
            <Typography
              variant="h3"
              fontWeight="bold"
              color="text.primary"
              gutterBottom
              sx={{ fontSize: { xs: "1.4rem", sm: "1.7rem", md: "2.2rem" } }}
            >
              Sản phẩm mới
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ maxWidth: 600, fontSize: { xs: "0.875rem", sm: "1rem" } }}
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
              fontSize: { xs: "0.8rem", sm: "0.9rem" },
              "&:hover": {
                textDecoration: "underline",
                textUnderlineOffset: 4,
              },
            }}
          >
            View All →
          </Button>
        </Box>

        {/* Danh sách sản phẩm */}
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
              gap: { xs: 1.5, sm: 2, md: 3 },
            }}
          >
            {products.map((product, index) => (
              <Box
                key={product.id}
                sx={{
                  display: index >= 4 ? { xs: "none", sm: "block" } : "block",
                }}
              >
                <ProductCard {...product} />
              </Box>
            ))}
          </Box>
        )}

        {/* Nút Xem nhiều sản phẩm hơn */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: { xs: 4, md: 6 },
          }}
        >
          <Box sx={{ ...rainbowShimmerStyle, display: "inline-block" }}>
            <Box className="box-content" sx={{ borderRadius: "10.5px" }}>
              <Button
                component={Link}
                to="/products"
                variant="text"
                size="large"
                sx={{
                  px: 4,
                  py: 1.2,
                  color: "text.primary",
                  fontSize: { xs: "0.875rem", sm: "1rem" },
                  bgcolor: "#fff",
                  width: "100%",
                  borderRadius: 0,
                  "&:hover": {
                    bgcolor: "rgba(166, 95, 70, 0.04)",
                    fontWeight: "bold",
                  },
                }}
              >
                Xem nhiều sản phẩm hơn
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
