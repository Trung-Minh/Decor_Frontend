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

  // Xử lý các trạng thái Lỗi/Loading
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
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", pb: 10 }}>
      {/* Breadcrumb */}
      <Container maxWidth="lg" sx={{ pt: 4, pb: 4 }}>
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" />}
          aria-label="breadcrumb"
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
          <Typography color="text.primary">{product.name}</Typography>
        </Breadcrumbs>
      </Container>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ pb: 8 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
            gap: { xs: 4, lg: 8 },
          }}
        >
          <ProductImageGallery
            images={product.images}
            productName={product.name}
          />
          <ProductInfo product={product} />
        </Box>

        {/* TỔNG QUAN SẢN PHẨM */}
        <Box sx={{ mt: 6 }}>
          <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
            Tổng quan
          </Typography>
          <Typography
            color="text.secondary"
            sx={{
              whiteSpace: "pre-line",
              lineHeight: 1.7,
              fontSize: "1rem",
            }}
          >
            {product.overview || "Đang cập nhật..."}
          </Typography>
        </Box>

        <ProductCommitments />
      </Container>

      {/* Tabs */}
      <Container maxWidth="lg" sx={{ pb: 10 }}>
        <ProductTabs
          product={product}
          tabValue={tabValue}
          setTabValue={setTabValue}
          reviewsData={reviewsData}
          onReviewSubmitted={fetchReviewsOnly}
        />
      </Container>

      {/* Khu vực Sản phẩm liên quan */}
      <Container maxWidth="lg">
        <Typography variant="h5" fontWeight="bold" sx={{ mb: 4 }}>
          Sản phẩm liên quan
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
            gap: 3,
          }}
        >
          {relatedProducts.map((relatedProduct) => (
            <ProductCard key={relatedProduct.id} {...relatedProduct} />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
