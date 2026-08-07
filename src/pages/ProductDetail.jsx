// client/src/pages/ProductDetail.jsx
import { Link } from "react-router-dom";
import {
  Box,
  Container,
  Breadcrumbs,
  Typography,
  CircularProgress,
  Button,
} from "@mui/material";

import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";

import { ProductInfo } from "../components/ProductInfo";
import { ProductCard } from "../components/ProductCard";
import { ProductTabs } from "../components/ProductTabs";
import { useProductDetail } from "../hooks/useProductDetail";
import { ProductCommitments } from "../components/ProductCommitments";
import { ProductImageGallery } from "../components/ProductImageGallery";

const truncateWords = (text, maxWords = 5) => {
  if (!text) return "";
  const words = text.trim().split(/\s+/);
  if (words.length > maxWords) {
    return words.slice(0, maxWords).join(" ") + "...";
  }
  return text;
};

export default function ProductDetail() {
  const {
    productId,
    product,
    relatedProducts,
    isLoading,
    error,
    tabValue,
    setTabValue,
    reviewsData,
    fetchReviewsOnly,
  } = useProductDetail();

  if (!productId || error || (!product && !isLoading)) {
    return (
      <Box sx={{ textAlign: "center", py: 15 }}>
        <ErrorOutlineOutlinedIcon
          sx={{ fontSize: 80, color: "text.disabled", mb: 2 }}
        />
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Opps! Có lỗi xảy ra
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          {error || "Không tìm thấy mã sản phẩm hợp lệ trên URL."}
        </Typography>
        <Button component={Link} to="/products" variant="contained">
          Quay lại danh sách sản phẩm
        </Button>
      </Box>
    );
  }

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "60vh",
        }}
      >
        <CircularProgress color="primary" />
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", pb: 8 }}>
      {/* Breadcrumb */}
      <Container
        maxWidth="lg"
        sx={{ pt: { xs: 2, md: 4 }, pb: { xs: 2, md: 4 } }}
      >
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" />}
          aria-label="breadcrumb"
          sx={{ fontSize: { xs: "0.8rem", sm: "0.875rem" } }}
        >
          <Link to="/" style={{ color: "inherit", textDecoration: "none" }}>
            Home
          </Link>
          <Link
            to={`/products?category=${product.category?._id}`}
            style={{ color: "inherit", textDecoration: "none" }}
          >
            {product.category?.name || "Category"}
          </Link>

          {/* 🛠️ CHỈ HIỂN THỊ TỐI ĐA 5 TỪ ĐẦU TIÊN CỦA TÊN SẢN PHẨM */}
          <Typography color="text.primary" sx={{ fontSize: "inherit" }}>
            {truncateWords(product.name, 5)}
          </Typography>
        </Breadcrumbs>
      </Container>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ pb: { xs: 4, md: 8 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
            gap: { xs: 3, lg: 8 },
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <ProductImageGallery
              images={product.images}
              productName={product.name}
            />
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <ProductInfo product={product} />
          </Box>
        </Box>

        {/* TỔNG QUAN SẢN PHẨM */}
        <Box sx={{ mt: { xs: 4, md: 6 } }}>
          <Typography
            variant="h5"
            fontWeight="bold"
            sx={{ mb: 1.5, fontSize: { xs: "1.2rem", sm: "1.5rem" } }}
          >
            Tổng quan
          </Typography>
          <Typography
            color="text.secondary"
            sx={{
              whiteSpace: "pre-line",
              lineHeight: 1.7,
              fontSize: { xs: "0.875rem", sm: "1rem" },
            }}
          >
            {product.overview || "Đang cập nhật..."}
          </Typography>
        </Box>

        <ProductCommitments />
      </Container>

      {/* Tabs */}
      <Container maxWidth="lg" sx={{ pb: { xs: 6, md: 10 } }}>
        <ProductTabs
          product={product}
          tabValue={tabValue}
          setTabValue={setTabValue}
          reviewsData={reviewsData}
          onReviewSubmitted={fetchReviewsOnly}
        />
      </Container>

      {/* Khu vực Sản phẩm liên quan */}
      {relatedProducts.length > 0 && (
        <Container maxWidth="lg">
          <Typography
            variant="h5"
            fontWeight="bold"
            sx={{
              mb: { xs: 2.5, md: 4 },
              fontSize: { xs: "1.2rem", sm: "1.5rem" },
            }}
          >
            Sản phẩm liên quan
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, 1fr)",
                md: "repeat(4, 1fr)",
              },
              gap: { xs: 1.5, sm: 2, md: 3 },
            }}
          >
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} {...relatedProduct} />
            ))}
          </Box>
        </Container>
      )}
    </Box>
  );
}
