// client/src/pages/Products.jsx
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useState } from "react";

import {
  Box,
  Container,
  Typography,
  CircularProgress,
  Paper,
  Button,
  Pagination,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { Search, Close } from "@mui/icons-material";

import { useProducts } from "../hooks/useProducts";
import { ProductCard } from "../components/ProductCard";
import { ProductSidebar } from "../components/ProductSidebar";
import { ProductToolbar } from "../components/ProductToolbar";

export default function Products() {
  const {
    categories,
    selectedCategory,
    setSearchParams,
    priceFilters,
    handlePriceToggle,
    isMobileFilterOpen,
    setIsMobileFilterOpen,
    viewMode,
    setViewMode,
    sortBy,
    setSortBy,
    isLoading,
    sortedProducts,
    currentCategory,
    ratingFilters,
    handleRatingToggle,
  } = useProducts();

  const location = useLocation();
  const navigate = useNavigate();

  const searchParam = new URLSearchParams(location.search).get("search");

  const isImageSearch = location.state?.isImageSearch;
  const searchResults = location.state?.searchResults || [];
  const previewImage = location.state?.previewImage;

  const displayProducts = isImageSearch ? searchResults : sortedProducts;
  const displayLoading = isImageSearch ? false : isLoading;

  const theme = useTheme();

  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const itemsPerPage = isDesktop ? 9 : 6;

  const [currentPage, setCurrentPage] = useState(1);
  const [prevFilters, setPrevFilters] = useState("");

  const currentFilters = `${selectedCategory}-${searchParam}-${(priceFilters || []).join(",")}-${(ratingFilters || []).join(",")}-${sortBy}-${isImageSearch}`;

  if (currentFilters !== prevFilters) {
    setPrevFilters(currentFilters);
    setCurrentPage(1);
  }

  const totalPages = Math.ceil(displayProducts.length / itemsPerPage);

  const paginatedProducts = displayProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleClearImageSearch = () => {
    navigate("/products", { replace: true, state: {} });
  };

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", pb: 10 }}>
      <Box sx={{ bgcolor: "secondary.light", py: { xs: 4, md: 6 }, mb: 4 }}>
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            <Link to="/" style={{ color: "inherit", textDecoration: "none" }}>
              Home
            </Link>{" "}
            /
            <Typography component="span" color="text.primary">
              {" "}
              Products
            </Typography>
          </Typography>

          <Typography
            variant="h3"
            fontWeight="bold"
            color="text.primary"
            sx={{ fontSize: { xs: "1.4rem", sm: "1.8rem", md: "2.5rem" } }}
          >
            {isImageSearch
              ? "Kết quả tìm kiếm"
              : searchParam
                ? `Kết quả tìm kiếm cho "${searchParam}"`
                : currentCategory?.name || "All Products"}
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            {displayLoading
              ? "Loading..."
              : `${displayProducts.length} sản phẩm hiện có`}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            gap: { xs: 0, lg: 6 },
          }}
        >
          {/* CHỈ HIỂN THỊ SIDEBAR NẾU KHÔNG PHẢI TÌM KIẾM BẰNG AI */}
          {!isImageSearch && (
            <ProductSidebar
              categories={categories}
              selectedCategory={selectedCategory}
              setSearchParams={setSearchParams}
              priceFilters={priceFilters}
              handlePriceToggle={handlePriceToggle}
              ratingFilters={ratingFilters}
              handleRatingToggle={handleRatingToggle}
              isMobileFilterOpen={isMobileFilterOpen}
              setIsMobileFilterOpen={setIsMobileFilterOpen}
            />
          )}

          <Box sx={{ flex: 1 }}>
            {isImageSearch && (
              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  mb: 3,
                  display: "flex",
                  alignItems: { xs: "flex-start", sm: "center" },
                  justifyContent: "space-between",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 2,
                  bgcolor: "primary.50",
                  border: "1px solid",
                  borderColor: "primary.200",
                  borderRadius: 2,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box
                    sx={{
                      width: 65,
                      height: 65,
                      borderRadius: 1,
                      overflow: "hidden",
                      border: "2px solid white",
                      boxShadow: 1,
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={previewImage}
                      alt="Ảnh tìm kiếm"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </Box>
                  <Box>
                    <Typography
                      variant="subtitle1"
                      fontWeight="bold"
                      color="primary.main"
                    >
                      Tìm thấy {displayProducts.length} sản phẩm khớp với ảnh
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Hệ thống đã trích xuất đặc trưng ảnh và tìm ra các sản
                      phẩm có thiết kế tương đồng.
                    </Typography>
                  </Box>
                </Box>

                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  startIcon={<Close />}
                  onClick={handleClearImageSearch}
                  sx={{
                    textTransform: "none",
                    bgcolor: "white",
                    alignSelf: { xs: "flex-end", sm: "auto" },
                  }}
                >
                  Xóa kết quả
                </Button>
              </Paper>
            )}

            {!isImageSearch && (
              <ProductToolbar
                setIsMobileFilterOpen={setIsMobileFilterOpen}
                sortBy={sortBy}
                setSortBy={setSortBy}
                viewMode={viewMode}
                setViewMode={setViewMode}
              />
            )}

            {displayLoading ? (
              <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
                <CircularProgress color="primary" />
              </Box>
            ) : displayProducts.length > 0 ? (
              <>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns:
                      viewMode === "grid"
                        ? { xs: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }
                        : "1fr",
                    gap: 3,
                  }}
                >
                  {paginatedProducts.map((product) => (
                    <ProductCard
                      key={product._id || product.id}
                      {...product}
                      id={product._id || product.id}
                      image={product.images || product.image}
                      price={product.price || 0}
                      rating={product.rating || 5}
                      reviewCount={product.reviewCount || 0}
                      discountRate={product.discountRate || 0}
                      colors={product.colors || []}
                      sizes={product.sizes || []}
                    />
                  ))}
                </Box>

                {totalPages > 1 && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      mt: 6,
                      mb: 2,
                    }}
                  >
                    <Pagination
                      count={totalPages}
                      page={currentPage}
                      onChange={handlePageChange}
                      color="primary"
                      size="large"
                      sx={{
                        "& .MuiPaginationItem-root": {
                          fontWeight: "bold",
                        },
                      }}
                    />
                  </Box>
                )}
              </>
            ) : (
              /* XỬ LÝ THÔNG BÁO KHI KHÔNG TÌM THẤY SẢN PHẨM */
              <Box sx={{ textAlign: "center", py: 8 }}>
                <Search sx={{ fontSize: 60, color: "text.disabled", mb: 2 }} />
                <Typography variant="h6" fontWeight="bold">
                  {isImageSearch
                    ? "Không tìm thấy sản phẩm tương đồng"
                    : searchParam
                      ? `Không tìm thấy sản phẩm có tên "${searchParam}"`
                      : "Không tìm thấy sản phẩm phù hợp"}
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 1 }}>
                  {isImageSearch
                    ? "Vui lòng thử lại với một bức ảnh rõ nét hơn."
                    : searchParam
                      ? "Vui lòng kiểm tra lại từ khóa hoặc thử lại với tên sản phẩm khác."
                      : "Vui lòng kiểm tra các bộ lọc đã chọn hoặc xem danh mục khác."}
                </Typography>
              </Box>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
