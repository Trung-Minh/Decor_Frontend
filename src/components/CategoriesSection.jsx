// client/src/components/CategoriesSection.jsx
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import {
  Sofa,
  Lamp,
  Flower2,
  Frame,
  Sparkles,
  Armchair,
  ChevronLeft,
  ChevronRight,
  Grid as GridIcon,
} from "lucide-react";
import {
  Box,
  Container,
  Typography,
  IconButton,
  Paper,
  CircularProgress,
} from "@mui/material";

import { useCategoryStore } from "../store/useCategoryStore";

const categoryUIMap = {
  "Living Room": {
    icon: Sofa,
    bgColor: "rgba(166, 95, 70, 0.1)",
    iconColor: "#a65f46",
  },
  Lighting: {
    icon: Lamp,
    bgColor: "rgba(74, 107, 93, 0.15)",
    iconColor: "#4a6b5d",
  },
  "Vases & Planters": {
    icon: Flower2,
    bgColor: "rgba(62, 54, 54, 0.08)",
    iconColor: "#3e3636",
  },
  "Wall Art": {
    icon: Frame,
    bgColor: "rgba(204, 153, 102, 0.15)",
    iconColor: "#cc9966",
  },
  Decorative: {
    icon: Sparkles,
    bgColor: "rgba(217, 184, 115, 0.2)",
    iconColor: "#d9b873",
  },
  Furniture: {
    icon: Armchair,
    bgColor: "rgba(115, 135, 123, 0.15)",
    iconColor: "#73877b",
  },
};

export function CategoriesSection() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Ref để truy xuất tới container danh sách khi cuộn
  const scrollContainerRef = useRef(null);

  const fetchCategories = useCategoryStore((state) => state.fetchCategories);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();

        const formattedData = data
          .map((cat) => {
            const ui = categoryUIMap[cat.name] || {
              icon: GridIcon,
              bgColor: "rgba(0,0,0,0.05)",
              iconColor: "#666",
            };
            return {
              id: cat._id,
              name: cat.name,
              itemCount: cat.itemCount || 0,
              icon: ui.icon,
              bgColor: ui.bgColor,
              iconColor: ui.iconColor,
            };
          })
          // Lọc ra các danh mục có sản phẩm (itemCount > 0)
          .filter((cat) => cat.itemCount > 0);

        setCategories(formattedData);
      } catch (error) {
        console.error("Lỗi tải danh mục:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadCategories();
  }, [fetchCategories]);

  // Hàm xử lý cuộn ngang
  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 250;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <Box
      component="section"
      sx={{ py: { xs: 6, md: 10 }, bgcolor: "background.default" }}
    >
      <Container maxWidth="lg">
        {/* Header Section */}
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
              Mua theo danh mục
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ maxWidth: 600 }}
            >
              Khám phá bộ sưu tập được chọn lọc kỹ lưỡng, được thiết kế để mang
              lại sự ấm áp và nét riêng tư cho từng góc nhà của bạn.
            </Typography>
          </Box>
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
            <IconButton
              onClick={() => handleScroll("left")}
              sx={{ border: "1px solid", borderColor: "divider" }}
            >
              <ChevronLeft />
            </IconButton>
            <IconButton
              onClick={() => handleScroll("right")}
              sx={{ border: "1px solid", borderColor: "divider" }}
            >
              <ChevronRight />
            </IconButton>
          </Box>
        </Box>

        {isLoading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Box
            ref={scrollContainerRef}
            sx={{
              display: "flex",
              flexWrap: "nowrap",
              gap: { xs: 2, md: 3 },
              overflowX: "auto",
              scrollBehavior: "smooth",
              pb: 2,
              "&::-webkit-scrollbar": { display: "none" },
              msOverflowStyle: "none",
              scrollbarWidth: "none",
            }}
          >
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Box
                  component={Link}
                  to={`/products?category=${category.id}`}
                  key={category.id}
                  sx={{
                    textDecoration: "none",
                    flexShrink: 0,
                    width: { xs: "160px", sm: "180px", md: "200px" },
                  }}
                >
                  <Paper
                    elevation={0}
                    className="category-card"
                    sx={{
                      p: 3,
                      height: "100%",
                      borderRadius: 1,
                      border: "1px solid",
                      borderColor: "divider",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        borderColor: "primary.main",
                        transform: "translateY(-4px)",
                        boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)",
                      },
                      "&:hover .category-icon": { transform: "scale(1.1)" },
                    }}
                  >
                    <Box
                      className="category-icon"
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 1,
                        bgcolor: category.bgColor,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 2,
                        color: category.iconColor,
                        transition: "transform 0.3s ease",
                      }}
                    >
                      <Icon size={24} />
                    </Box>
                    <Typography
                      variant="subtitle1"
                      fontWeight="bold"
                      color="text.primary"
                    >
                      {category.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 0.5 }}
                    >
                      {category.itemCount} items
                    </Typography>
                  </Paper>
                </Box>
              );
            })}
          </Box>
        )}
      </Container>
    </Box>
  );
}
