import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Box,
  Container,
  Breadcrumbs,
  Typography,
  Tabs,
  Tab,
  Paper,
  CircularProgress,
  Button,
} from "@mui/material";

import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import ReplayIcon from "@mui/icons-material/Replay";
import SecurityIcon from "@mui/icons-material/Security";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";

// Import API
import { getProductDetailsApi } from "../apis/product.api";

// Import Components
import { ProductImageGallery } from "../components/ProductImageGallery";
import { ProductInfo } from "../components/ProductInfo";
import { ProductReviews } from "../components/ProductReviews";
import { ProductCard } from "../components/ProductCard";

// Dữ liệu mẫu sản phẩm liên quan (Sẽ thay bằng API getRelatedProducts sau này)
const relatedProducts = [
  {
    id: 2,
    name: "Nordic Table Lamp",
    price: 149.99,
    originalPrice: 179.99,
    rating: 4.5,
    reviewCount: 89,
    image: "/images/product-lamp.jpg",
  },
  {
    id: 3,
    name: "Sage Linen Throw Pillow",
    price: 45.99,
    rating: 4.8,
    reviewCount: 156,
    image: "/images/product-pillow.jpg",
    isNew: true,
  },
  {
    id: 4,
    name: "Botanical Art Print",
    price: 79.99,
    rating: 4.6,
    reviewCount: 67,
    image: "/images/product-frame.jpg",
  },
  {
    id: 5,
    name: "Aromatherapy Candle Set",
    price: 54.99,
    originalPrice: 69.99,
    rating: 4.9,
    reviewCount: 203,
    image: "/images/product-candle.jpg",
  },
];

export default function ProductDetail() {
  const [searchParams] = useSearchParams();
  const productId = searchParams.get("id");

  const [tabValue, setTabValue] = useState("description");

  // States quản lý dữ liệu và UI
  const [product, setProduct] = useState(null);

  const [isLoading, setIsLoading] = useState(!!productId);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!productId) return;

    const fetchProductDetail = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getProductDetailsApi(productId);

        // FORMAT DỮ LIỆU TỪ BACKEND LDM SANG CHUẨN UI FRONTEND
        const formattedProduct = {
          ...data,
          id: data._id,
          // Sort ảnh theo display_order rồi extract ra mảng string URL
          images: data.images
            ?.sort((a, b) => a.display_order - b.display_order)
            .map((img) => img.image_url) || ["/images/placeholder.jpg"],

          // Chuyển mảng object sizes [{name: 'Small'}] thành mảng chuỗi ['Small']
          sizes: data.sizes?.map((size) => size.name) || [],

          // Kiểm tra tồn kho
          inStock: data.stock_quantity > 0,
          sku: `SKU-${data._id.substring(18, 24).toUpperCase()}`,
          // Giả lập rating & originalPrice (Vì DB chưa có module này)
          rating: 4.8,
          reviewCount: 156,
          originalPrice: data.price * 1.2,
        };

        setProduct(formattedProduct);
      } catch (err) {
        console.error(err);
        setError("Sản phẩm không tồn tại hoặc đã bị xóa.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProductDetail();
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [productId]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // MÀN HÌNH LỖI KHI THIẾU ID TRÊN URL
  if (!productId) {
    return (
      <Box sx={{ textAlign: "center", py: 15 }}>
        <ErrorOutlineOutlinedIcon
          sx={{ fontSize: 80, color: "text.disabled", mb: 2 }}
        />
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Opps! Có lỗi xảy ra
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Không tìm thấy mã sản phẩm hợp lệ trên URL.
        </Typography>
        <Button component={Link} to="/products" variant="contained">
          Quay lại danh sách sản phẩm
        </Button>
      </Box>
    );
  }

  // MÀN HÌNH LOADING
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

  // MÀN HÌNH LỖI (Ví dụ: ID sai, Sản phẩm bị xóa mềm)
  if (error || !product) {
    return (
      <Box sx={{ textAlign: "center", py: 15 }}>
        <ErrorOutlineOutlinedIcon
          sx={{ fontSize: 80, color: "text.disabled", mb: 2 }}
        />
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Opps! Có lỗi xảy ra
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          {error}
        </Typography>
        <Button component={Link} to="/products" variant="contained">
          Quay lại danh sách sản phẩm
        </Button>
      </Box>
    );
  }

  // MÀN HÌNH CHÍNH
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

      {/* Khu vực Sản phẩm chính */}
      <Container maxWidth="lg" sx={{ pb: 8 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
            gap: { xs: 4, lg: 8 },
          }}
        >
          <Box>
            <ProductImageGallery
              images={product.images}
              productName={product.name}
            />
          </Box>
          <Box>
            <ProductInfo product={product} />
          </Box>
        </Box>

        {/* Product Overview */}
        <Box sx={{ mt: 6 }}>
          <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
            Product Overview
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ lineHeight: 1.8, maxWidth: 1000 }}
          >
            {product.description}
          </Typography>
        </Box>

        {/* Khối Full-width: Cam kết */}
        <Box
          sx={{ mt: 6, pt: 6, borderTop: "1px solid", borderColor: "divider" }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 3,
              mb: 6,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                p: 2,
                bgcolor: "secondary.light",
                borderRadius: 2,
              }}
            >
              <LocalShippingIcon color="primary" fontSize="large" />
              <Box>
                <Typography variant="subtitle1" fontWeight="bold">
                  Free Shipping
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  On orders over $50
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                p: 2,
                bgcolor: "secondary.light",
                borderRadius: 2,
              }}
            >
              <ReplayIcon color="primary" fontSize="large" />
              <Box>
                <Typography variant="subtitle1" fontWeight="bold">
                  Easy Returns
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  30-day return policy
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                p: 2,
                bgcolor: "secondary.light",
                borderRadius: 2,
              }}
            >
              <SecurityIcon color="primary" fontSize="large" />
              <Box>
                <Typography variant="subtitle1" fontWeight="bold">
                  Secure Payment
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  100% encrypted
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>

      {/* Khu vực Tabs Thông tin chi tiết */}
      <Container maxWidth="lg" sx={{ pb: 10 }}>
        <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 4 }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            sx={{
              "& .MuiTab-root": {
                fontSize: "1rem",
                textTransform: "none",
                fontWeight: "bold",
              },
            }}
          >
            <Tab label="Description" value="description" />
            <Tab label={`Reviews (${product.reviewCount})`} value="reviews" />
            <Tab label="Shipping & Returns" value="shipping" />
          </Tabs>
        </Box>

        {tabValue === "description" && (
          <Paper
            variant="outlined"
            sx={{ p: { xs: 3, md: 5 }, borderRadius: 3 }}
          >
            <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
              Product Description
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph="true">
              {product.description}
            </Typography>
          </Paper>
        )}

        {tabValue === "reviews" && <ProductReviews product={product} />}

        {tabValue === "shipping" && (
          <Paper
            variant="outlined"
            sx={{ p: { xs: 3, md: 5 }, borderRadius: 3 }}
          >
            <Typography variant="h5" fontWeight="bold" sx={{ mb: 4 }}>
              Shipping & Returns
            </Typography>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
              Shipping Information
            </Typography>
            <Box
              component="ul"
              sx={{ color: "text.secondary", pl: 3, mb: 4, "& li": { mb: 1 } }}
            >
              <li>Free standard shipping on orders over $50</li>
              <li>Standard shipping (5-7 business days): $7.99</li>
              <li>Express shipping (2-3 business days): $14.99</li>
            </Box>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
              Return Policy
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              We offer a 30-day return policy for all unused items in their
              original packaging...
            </Typography>
          </Paper>
        )}
      </Container>

      {/* Khu vực Sản phẩm liên quan */}
      <Container maxWidth="lg">
        <Typography variant="h5" fontWeight="bold" sx={{ mb: 4 }}>
          You May Also Like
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
