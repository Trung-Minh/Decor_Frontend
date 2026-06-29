import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { getProductsApi } from "../apis/product.api";

import {
  Box,
  Container,
  Typography,
  MenuItem,
  Select,
  ToggleButtonGroup,
  ToggleButton,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Rating,
  Button,
  Divider,
  CircularProgress,
} from "@mui/material";
import {
  Search,
  GridView,
  ViewList,
  Weekend,
  Lightbulb,
  LocalFlorist,
  CropOriginal,
  AutoAwesome,
  Chair,
} from "@mui/icons-material";

// Dữ liệu mẫu danh mục (Tạm thời giữ lại để làm UI Sidebar, sau này có thể gọi API getCategories)
const categories = [
  { id: "all", name: "All Products", icon: GridView, itemCount: 1403 },
  { id: "Living Room", name: "Living Room", icon: Weekend, itemCount: 248 },
  { id: "Lighting", name: "Lighting", icon: Lightbulb, itemCount: 156 },
  {
    id: "Vases & Planters",
    name: "Vases & Planters",
    icon: LocalFlorist,
    itemCount: 89,
  },
  { id: "Wall Art", name: "Wall Art", icon: CropOriginal, itemCount: 312 },
  { id: "Decorative", name: "Decorative", icon: AutoAwesome, itemCount: 175 },
  { id: "Furniture", name: "Furniture", icon: Chair, itemCount: 423 },
];

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("category") || "all";

  // Các State xử lý dữ liệu và UI
  const [productsData, setProductsData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery] = useState("");

  // Cuộn lên đầu trang khi load
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, []);

  // Gọi API lấy dữ liệu sản phẩm
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const data = await getProductsApi();

        // Transform dữ liệu LDM khớp với UI của ProductCard
        const formattedData = data.map((item) => {
          // Lấy ảnh thumbnail, nếu không có lấy ảnh đầu tiên, nếu mảng rỗng thì dùng placeholder
          const thumbnailObj =
            item.images?.find((img) => img.is_thumbnail) || item.images?.[0];
          const imageUrl = thumbnailObj
            ? thumbnailObj.image_url
            : "/images/placeholder.jpg";

          return {
            id: item._id,
            name: item.name,
            price: item.price,
            originalPrice: item.price * 1.2,
            rating: 5,
            reviewCount: 0,
            image: imageUrl,
            isNew: true,
            category_id: item.category?._id,
            category_name: item.category?.name,
            colors: item.colors || [],
            sizes: item.sizes?.map((size) => size.name) || [],
          };
        });

        setProductsData(formattedData);
      } catch (error) {
        console.error("Lỗi khi tải danh sách sản phẩm:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Logic lọc sản phẩm (Dựa trên productsData thật)
  const filteredProducts = productsData.filter((product) => {
    // Tạm thời so sánh theo category_name vì sidebar đang dùng mock data string (VD: "Living Room")
    // Khi có API Category thật, bạn sẽ đổi thành: product.category_id === selectedCategory
    const matchesCategory =
      selectedCategory === "all" || product.category_name === selectedCategory;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Logic sắp xếp sản phẩm
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1;
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      default:
        return 0; // Mặc định giữ nguyên thứ tự (đã sort newest từ backend)
    }
  });

  const currentCategory = categories.find((c) => c.id === selectedCategory);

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
              : `${sortedProducts.length} products available`}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            gap: { xs: 4, lg: 6 },
          }}
        >
          {/* SIDEBAR - BỘ LỌC */}
          <Box
            component="aside"
            sx={{ width: { xs: "100%", lg: 260 }, flexShrink: 0 }}
          >
            <Box sx={{ position: { lg: "sticky" }, top: 100 }}>
              {/* Danh sách phân loại */}
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                Categories
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 0.5,
                  mb: 4,
                }}
              >
                {categories.map((category) => {
                  const Icon = category.icon;
                  const isActive = selectedCategory === category.id;
                  return (
                    <Button
                      key={category.id}
                      onClick={() => {
                        setSearchParams((prev) => {
                          prev.set("category", category.id);
                          return prev;
                        });
                      }}
                      startIcon={<Icon />}
                      sx={{
                        justifyContent: "flex-start",
                        color: isActive ? "primary.main" : "text.primary",
                        bgcolor: isActive
                          ? "rgba(166, 95, 70, 0.08)"
                          : "transparent",
                        px: 2,
                        py: 1.5,
                        borderRadius: 2,
                        "&:hover": { bgcolor: "rgba(166, 95, 70, 0.04)" },
                        textTransform: "none",
                      }}
                    >
                      <Box sx={{ flex: 1, textAlign: "left" }}>
                        {category.name}
                      </Box>
                      <Typography
                        variant="caption"
                        color={isActive ? "primary.main" : "text.secondary"}
                      >
                        {/* Tạm thời ẩn itemCount vì khi dùng data thật cần logic đếm riêng */}
                        {/* {category.itemCount} */}
                      </Typography>
                    </Button>
                  );
                })}
              </Box>
              <Divider sx={{ mb: 4 }} />

              {/* Lọc theo giá */}
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                Price Range
              </Typography>
              <FormGroup sx={{ mb: 4 }}>
                <FormControlLabel
                  control={<Checkbox size="small" />}
                  label="Under $50"
                />
                <FormControlLabel
                  control={<Checkbox size="small" />}
                  label="$50 - $100"
                />
                <FormControlLabel
                  control={<Checkbox size="small" />}
                  label="$100 - $200"
                />
                <FormControlLabel
                  control={<Checkbox size="small" />}
                  label="Over $200"
                />
              </FormGroup>
              <Divider sx={{ mb: 4 }} />

              {/* Lọc theo đánh giá */}
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                Rating
              </Typography>
              <FormGroup>
                {[5, 4, 3, 2, 1].map((rating) => (
                  <FormControlLabel
                    key={rating}
                    control={<Checkbox size="small" />}
                    label={
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <Rating
                          value={rating}
                          readOnly
                          size="small"
                          sx={{ mr: 1, color: "#fbbf24" }}
                        />
                      </Box>
                    }
                  />
                ))}
              </FormGroup>
            </Box>
          </Box>

          {/* MAIN CONTENT - DANH SÁCH SẢN PHẨM */}
          <Box sx={{ flex: 1 }}>
            {/* Toolbar: Tìm kiếm, sắp xếp & chế độ xem */}
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: 2,
                justifyContent: "end",
                alignItems: { sm: "center" },
                mb: 4,
                pb: 4,
                borderBottom: "1px solid",
                borderColor: "divider",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  alignItems: "center",
                  width: { xs: "100%", sm: "auto" },
                  justifyContent: "space-between",
                }}
              >
                <Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  size="small"
                  sx={{ minWidth: 160 }}
                >
                  {sortOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>

                <ToggleButtonGroup
                  value={viewMode}
                  exclusive
                  onChange={(e, newMode) => {
                    if (newMode) setViewMode(newMode);
                  }}
                  size="small"
                >
                  <ToggleButton value="grid">
                    <GridView fontSize="small" />
                  </ToggleButton>
                  <ToggleButton value="list">
                    <ViewList fontSize="small" />
                  </ToggleButton>
                </ToggleButtonGroup>
              </Box>
            </Box>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Showing {sortedProducts.length} of {productsData.length} products
            </Typography>

            {/* Loading / Grid / List Sản phẩm */}
            {isLoading ? (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  py: 10,
                }}
              >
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

            {/* Nút Tải thêm */}
            {!isLoading && sortedProducts.length > 0 && (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
                <Button
                  component={Link}
                  to="/products?category=all"
                  variant="outlined"
                  size="large"
                  sx={{ px: 4 }}
                >
                  Load More Products
                </Button>
              </Box>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
