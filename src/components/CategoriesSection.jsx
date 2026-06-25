import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  Sofa,
  Lamp,
  Flower2,
  Frame,
  Sparkles,
  Armchair,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Box, Container, Typography, IconButton, Paper } from "@mui/material";

const categories = [
  {
    id: 1,
    name: "Living Room",
    icon: Sofa,
    itemCount: 248,
    bgColor: "rgba(166, 95, 70, 0.1)",
    iconColor: "#a65f46",
  },
  {
    id: 2,
    name: "Lighting",
    icon: Lamp,
    itemCount: 156,
    bgColor: "rgba(74, 107, 93, 0.15)",
    iconColor: "#4a6b5d",
  },
  {
    id: 3,
    name: "Vases & Planters",
    icon: Flower2,
    itemCount: 89,
    bgColor: "rgba(62, 54, 54, 0.08)",
    iconColor: "#3e3636",
  },
  {
    id: 4,
    name: "Wall Art",
    icon: Frame,
    itemCount: 312,
    bgColor: "rgba(141, 128, 120, 0.12)",
    iconColor: "#8d8078",
  },
  {
    id: 5,
    name: "Decorative",
    icon: Sparkles,
    itemCount: 175,
    bgColor: "rgba(166, 95, 70, 0.1)",
    iconColor: "#a65f46",
  },
  {
    id: 6,
    name: "Furniture",
    icon: Armchair,
    itemCount: 423,
    bgColor: "rgba(74, 107, 93, 0.15)",
    iconColor: "#4a6b5d",
  },
];

export function CategoriesSection() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <Box
      component="section"
      sx={{ py: { xs: 6, md: 8 }, bgcolor: "background.default" }}
    >
      <Container maxWidth="lg">
        {/* Header Phần danh mục */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "between",
            mb: 4,
          }}
        >
          <Box sx={{ flexGrow: 1 }}>
            <Typography
              variant="h4"
              component="h2"
              fontWeight="bold"
              sx={{ fontSize: { xs: "1.5rem", md: "2rem" } }}
            >
              Shop by Category
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Find exactly what you're looking for
            </Typography>
          </Box>

          {/* Nút điều hướng cuộn trên Desktop */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
            <IconButton
              variant="outlined"
              onClick={() => scroll("left")}
              sx={{ border: "1px solid", borderColor: "divider" }}
            >
              <ChevronLeft size={18} />
            </IconButton>
            <IconButton
              variant="outlined"
              onClick={() => scroll("right")}
              sx={{ border: "1px solid", borderColor: "divider" }}
            >
              <ChevronRight size={18} />
            </IconButton>
          </Box>
        </Box>

        {/* Vùng cuộn ngang Danh mục */}
        <Box
          ref={scrollRef}
          sx={{
            display: "flex",
            gap: 2,
            overflowX: "auto",
            pb: 2,
            scrollSnapType: "x mandatory",
            msOverflowStyle: "none" /* Ẩn thanh cuộn IE/Edge */,
            scrollbarWidth: "none" /* Ẩn thanh cuộn Firefox */,
            "&::-webkit-scrollbar": {
              display: "none" /* Ẩn thanh cuộn Chrome/Safari */,
            },
          }}
        >
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Box
                key={category.id}
                component={Link}
                to={`/products?category=${encodeURIComponent(category.name)}`}
                sx={{
                  textDecoration: "none",
                  flexShrink: 0,
                  scrollSnapAlign: "start",
                  "&:hover .category-card": {
                    borderColor: "primary.main",
                    boxShadow: 3,
                    transform: "translateY(-4px)",
                  },
                  "&:hover .category-icon": {
                    transform: "scale(1.1)",
                  },
                }}
              >
                <Paper
                  className="category-card"
                  variant="outlined"
                  sx={{
                    width: { xs: 160, md: 192 },
                    p: 3,
                    borderRadius: 3,
                    border: "1px solid",
                    borderColor: "divider",
                    transition: "all 0.3s ease",
                  }}
                >
                  <Box
                    className="category-icon"
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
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
      </Container>
    </Box>
  );
}
