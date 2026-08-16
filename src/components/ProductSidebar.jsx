// client/src/components/ProductSidebar.jsx
import { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Divider,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Rating,
  Drawer,
  IconButton,
} from "@mui/material";
import { Close, KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";

import { getDynamicIcon } from "../utils/iconHelper";

export function ProductSidebar({
  categories,
  selectedCategory,
  setSearchParams,
  priceFilters,
  handlePriceToggle,
  isMobileFilterOpen,
  setIsMobileFilterOpen,
  ratingFilters,
  handleRatingToggle,
}) {
  // State điều khiển ẩn/hiện toàn bộ danh mục (mặc định false = chỉ hiện 5 cái)
  const [showAllCategories, setShowAllCategories] = useState(false);

  // 1. LỌC DANH MỤC CÓ SẢN PHẨM & SẮP XẾP TỪ CAO XUỐNG THẤP
  const validAndSortedCategories = (categories || [])
    .filter((cat) => {
      const count =
        cat.itemCount || cat.productCount || cat.products?.length || 0;
      return count > 0;
    })
    .sort((a, b) => {
      const countA = a.itemCount || a.productCount || a.products?.length || 0;
      const countB = b.itemCount || b.productCount || b.products?.length || 0;
      return countB - countA;
    });

  // 2. CẮT LẤY 5 DANH MỤC ĐẦU TIÊN (HOẶC TẤT CẢ NẾU BẤM XEM THÊM)
  const displayedCategories = showAllCategories
    ? validAndSortedCategories
    : validAndSortedCategories.slice(0, 5);

  // GÓI GIAO DIỆN LÕI CỦA SIDEBAR
  const SidebarContent = (
    <Box sx={{ p: { xs: 3, lg: 0 }, width: { xs: 280, lg: "100%" } }}>
      {/* Nút Đóng (hiện trên Mobile) */}
      <Box
        sx={{
          display: { xs: "flex", lg: "none" },
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Bộ lọc
        </Typography>
        <IconButton onClick={() => setIsMobileFilterOpen(false)}>
          <Close />
        </IconButton>
      </Box>

      {/* Danh mục */}
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
        Danh mục
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5, mb: 4 }}>
        {displayedCategories.map((category) => {
          const Icon = getDynamicIcon(category.name);
          const catId = category.id || category._id;
          const isActive = selectedCategory === catId;
          const count =
            category.itemCount ||
            category.productCount ||
            category.products?.length ||
            0;

          return (
            <Button
              key={catId}
              onClick={() => {
                setSearchParams((prev) => {
                  prev.set("category", catId);
                  return prev;
                });
                setIsMobileFilterOpen(false);
              }}
              startIcon={Icon ? <Icon size={18} /> : null}
              sx={{
                justifyContent: "space-between",
                color: isActive ? "#fff" : "text.primary",
                bgcolor: isActive ? "primary.main" : "transparent",
                px: 2,
                py: 1.5,
                borderRadius: 1,
                "&:hover": {
                  bgcolor: isActive
                    ? "primary.dark"
                    : "rgba(166, 95, 70, 0.08)",
                },
                textTransform: "none",
              }}
            >
              <Box sx={{ flex: 1, textAlign: "left" }}>{category.name}</Box>
              <Typography
                variant="caption"
                sx={{
                  bgcolor: isActive ? "rgba(255,255,255,0.2)" : "#f7f4ef",
                  px: 1,
                  borderRadius: "10px",
                  color: isActive ? "#fff" : "primary.main",
                  fontWeight: "bold",
                }}
              >
                {count}
              </Typography>
            </Button>
          );
        })}

        {/* NÚT BẬT / TẮT XEM TẤT CẢ DANH MỤC */}
        {validAndSortedCategories.length > 5 && (
          <Button
            onClick={() => setShowAllCategories((prev) => !prev)}
            endIcon={
              showAllCategories ? <KeyboardArrowUp /> : <KeyboardArrowDown />
            }
            sx={{
              mt: 1,
              justifyContent: "flex-start",
              textTransform: "none",
              color: "primary.main",
              fontWeight: 600,
              fontSize: "0.875rem",
              px: 2,
              py: 0.5,
              "&:hover": {
                bgcolor: "rgba(166, 95, 70, 0.06)",
              },
            }}
          >
            {showAllCategories
              ? "Thu gọn danh mục"
              : `Hiện tất cả danh mục (${validAndSortedCategories.length})`}
          </Button>
        )}
      </Box>
      <Divider sx={{ mb: 4 }} />

      {/* Lọc Giá */}
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
        Khoảng giá
      </Typography>
      <FormGroup sx={{ mb: 4 }}>
        <FormControlLabel
          control={
            <Checkbox
              size="small"
              checked={priceFilters.includes("under50k")}
              onChange={() => handlePriceToggle("under50k")}
            />
          }
          label="Dưới 50.000đ"
        />
        <FormControlLabel
          control={
            <Checkbox
              size="small"
              checked={priceFilters.includes("50k-100k")}
              onChange={() => handlePriceToggle("50k-100k")}
            />
          }
          label="50.000đ - 100.000đ"
        />
        <FormControlLabel
          control={
            <Checkbox
              size="small"
              checked={priceFilters.includes("100k-200k")}
              onChange={() => handlePriceToggle("100k-200k")}
            />
          }
          label="100.000đ - 200.000đ"
        />
        <FormControlLabel
          control={
            <Checkbox
              size="small"
              checked={priceFilters.includes("over200k")}
              onChange={() => handlePriceToggle("over200k")}
            />
          }
          label="Trên 200.000đ"
        />
      </FormGroup>
      <Divider sx={{ mb: 4 }} />

      {/* Lọc Đánh giá */}
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
        Đánh giá
      </Typography>
      <FormGroup>
        {[5, 4, 3, 2, 1].map((rating) => (
          <FormControlLabel
            key={rating}
            control={
              <Checkbox
                size="small"
                checked={ratingFilters.includes(rating)}
                onChange={() => handleRatingToggle(rating)}
              />
            }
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
  );

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <Box
        component="aside"
        sx={{
          display: { xs: "none", lg: "block" },
          width: 260,
          flexShrink: 0,
        }}
      >
        <Box
          sx={{
            position: "sticky",
            top: 100,
            maxHeight: "calc(100vh - 120px)",
            overflowY: "auto",
            pr: 1,
            "&::-webkit-scrollbar": { width: "5px" },
            "&::-webkit-scrollbar-track": { background: "transparent" },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "rgba(0,0,0,0.1)",
              borderRadius: "5px",
            },
            "&::-webkit-scrollbar-thumb:hover": {
              backgroundColor: "rgba(0,0,0,0.2)",
            },
          }}
        >
          {SidebarContent}
        </Box>
      </Box>

      {/* MOBILE SIDEBAR DRAWER */}
      <Drawer
        anchor="left"
        open={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        sx={{ display: { xs: "block", lg: "none" } }}
      >
        {SidebarContent}
      </Drawer>
    </>
  );
}
