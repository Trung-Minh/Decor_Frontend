// client/src/components/CategoriesSection.jsx
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Box,
  Container,
  Typography,
  IconButton,
  Paper,
  CircularProgress,
} from "@mui/material";

import { getDynamicIcon } from "../../utils/iconHelper";
import { useCategoryStore } from "../../store/useCategoryStore";
import { rainbowShimmerStyle } from "../../utils/animations";

export function CategoriesSection() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const scrollContainerRef = useRef(null);

  const fetchCategories = useCategoryStore((state) => state.fetchCategories);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchCategories();

        const formattedData = data
          .map((cat) => {
            const DynamicIcon = getDynamicIcon(cat.name);

            return {
              id: cat._id,
              name: cat.name,
              itemCount: cat.itemCount || 0,
              icon: DynamicIcon,
              bgColor: "rgba(166, 95, 70, 0.08)",
              iconColor: "#a65f46",
            };
          })
          .filter((cat) => cat.itemCount > 0)
          .sort((a, b) => b.itemCount - a.itemCount);

        setCategories(formattedData);
      } catch (error) {
        console.error("Lỗi tải danh mục:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadCategories();
  }, [fetchCategories]);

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
      id="categories-section"
      component="section"
      sx={{ py: { xs: 4, md: 8 }, bgcolor: "background.default" }}
    >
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
              Mua theo danh mục
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ maxWidth: 600, fontSize: { xs: "0.875rem", sm: "1rem" } }}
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
                    width: { xs: "150px", sm: "180px", md: "200px" },
                  }}
                >
                  {/* 🛠️ Áp dụng viền 7 màu bên ngoài */}
                  <Paper
                    elevation={0}
                    className="category-card"
                    sx={{
                      ...rainbowShimmerStyle,
                      height: "100%",
                    }}
                  >
                    {/* 🛠️ Lớp trắng bên trong bọc nội dung */}
                    <Box
                      className="box-content"
                      sx={{
                        p: 2.5,
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        "&:hover .category-icon": { transform: "scale(1.1)" },
                      }}
                    >
                      <Box
                        className="category-icon"
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: 1,
                          bgcolor: category.bgColor,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mb: 1.5,
                          color: category.iconColor,
                          transition: "transform 0.3s ease",
                        }}
                      >
                        <Icon size={22} />
                      </Box>
                      <Box>
                        <Typography
                          variant="subtitle1"
                          fontWeight="bold"
                          color="text.primary"
                          sx={{ fontSize: { xs: "0.95rem", sm: "1rem" } }}
                        >
                          {category.name}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5, fontSize: "0.8rem" }}
                        >
                          {category.itemCount} sản phẩm
                        </Typography>
                      </Box>
                    </Box>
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
