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
import { Close } from "@mui/icons-material";

export function ProductSidebar({
  categories,
  selectedCategory,
  setSearchParams,
  priceFilters,
  handlePriceToggle,
  isMobileFilterOpen,
  setIsMobileFilterOpen,
}) {
  // GÓI GIAO DIỆN LÕI CỦA SIDEBAR
  const SidebarContent = (
    <Box sx={{ p: { xs: 3, lg: 0 }, width: { xs: 280, lg: "100%" } }}>
      {/* Nút Đóng (Chỉ hiện trên Mobile) */}
      <Box
        sx={{
          display: { xs: "flex", lg: "none" },
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Filters
        </Typography>
        <IconButton onClick={() => setIsMobileFilterOpen(false)}>
          <Close />
        </IconButton>
      </Box>

      {/* Danh mục */}
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
        Categories
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5, mb: 4 }}>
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
                setIsMobileFilterOpen(false);
              }}
              startIcon={<Icon />}
              sx={{
                justifyContent: "flex-start",
                color: isActive ? "primary.main" : "text.primary",
                bgcolor: isActive ? "rgba(166, 95, 70, 0.08)" : "transparent",
                px: 2,
                py: 1.5,
                borderRadius: 2,
                "&:hover": { bgcolor: "rgba(166, 95, 70, 0.04)" },
                textTransform: "none",
              }}
            >
              <Box sx={{ flex: 1, textAlign: "left" }}>{category.name}</Box>
              <Typography
                variant="caption"
                color={isActive ? "primary.main" : "text.secondary"}
              >
                {category.itemCount}
              </Typography>
            </Button>
          );
        })}
      </Box>
      <Divider sx={{ mb: 4 }} />

      {/* Lọc Giá */}
      <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
        Price Range
      </Typography>
      <FormGroup sx={{ mb: 4 }}>
        <FormControlLabel
          control={
            <Checkbox
              size="small"
              checked={priceFilters.includes("under50")}
              onChange={() => handlePriceToggle("under50")}
            />
          }
          label="Under $50"
        />
        <FormControlLabel
          control={
            <Checkbox
              size="small"
              checked={priceFilters.includes("50-100")}
              onChange={() => handlePriceToggle("50-100")}
            />
          }
          label="$50 - $100"
        />
        <FormControlLabel
          control={
            <Checkbox
              size="small"
              checked={priceFilters.includes("100-200")}
              onChange={() => handlePriceToggle("100-200")}
            />
          }
          label="$100 - $200"
        />
        <FormControlLabel
          control={
            <Checkbox
              size="small"
              checked={priceFilters.includes("over200")}
              onChange={() => handlePriceToggle("over200")}
            />
          }
          label="Over $200"
        />
      </FormGroup>
      <Divider sx={{ mb: 4 }} />

      {/* Lọc Đánh giá */}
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
              borderRadius: "10px",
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
