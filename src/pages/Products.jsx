// client/src/pages/Products.jsx
import { Link } from "react-router-dom";
import { Box, Container, Typography, CircularProgress } from "@mui/material";
import { Search } from "@mui/icons-material";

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

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", pb: 10 }}>
      {/* Page Header */}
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
          <Typography variant="h3" fontWeight="bold" color="text.primary">
            {currentCategory?.name || "All Products"}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            {isLoading
              ? "Loading..."
              : `${sortedProducts.length} sản phẩm hiện có`}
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
          {/* SIDEBAR TÁCH RỜI */}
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

          {/* MAIN CONTENT */}
          <Box sx={{ flex: 1 }}>
            <ProductToolbar
              setIsMobileFilterOpen={setIsMobileFilterOpen}
              sortBy={sortBy}
              setSortBy={setSortBy}
              viewMode={viewMode}
              setViewMode={setViewMode}
            />

            {/* RENDER PRODUCTS */}
            {isLoading ? (
              <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
                <CircularProgress color="primary" />
              </Box>
            ) : sortedProducts.length > 0 ? (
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
                {sortedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    {...product}
                    colors={product.colors}
                    sizes={product.sizes}
                  />
                ))}
              </Box>
            ) : (
              <Box sx={{ textAlign: "center", py: 8 }}>
                <Search sx={{ fontSize: 60, color: "text.disabled", mb: 2 }} />
                <Typography variant="h6" fontWeight="bold">
                  No products found
                </Typography>
                <Typography color="text.secondary">
                  Try adjusting your search or filter criteria
                </Typography>
              </Box>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
