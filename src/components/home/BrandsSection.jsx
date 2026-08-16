// client/src/components/BrandsSection.jsx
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

import { getDynamicBrandIcon } from "../../utils/brandIconHelper";
import { useBrandStore } from "../../store/useBrandStore";
import { rainbowShimmerStyle } from "../../utils/animations";

export function BrandsSection() {
  const [localBrands, setLocalBrands] = useState([]);

  const { fetchBrands, isLoading } = useBrandStore();
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    const loadBrands = async () => {
      try {
        const data = await fetchBrands();

        if (Array.isArray(data)) {
          const formattedData = data
            .map((brand) => {
              const DynamicIcon = getDynamicBrandIcon(brand.name);

              return {
                id: brand._id || brand.id,
                name: brand.name,
                itemCount:
                  brand.itemCount ||
                  brand.productCount ||
                  brand.products?.length ||
                  0,
                logoUrl: brand.logo_url || brand.image_url || null,
                icon: DynamicIcon,
                bgColor: "rgba(166, 95, 70, 0.05)",
                iconColor: "#a65f46",
              };
            })
            .filter((brand) => brand.itemCount > 0)
            .sort((a, b) => b.itemCount - a.itemCount);

          setLocalBrands(formattedData);
        }
      } catch (error) {
        console.error("Lỗi format danh sách thương hiệu:", error);
      }
    };

    loadBrands();
  }, [fetchBrands]);

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 250;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (!isLoading && localBrands.length === 0) return null;

  return (
    <Box component="section" sx={{ py: { xs: 4, md: 8 } }}>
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
              Thương hiệu nổi bật
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ maxWidth: 600, fontSize: { xs: "0.875rem", sm: "1rem" } }}
            >
              Lựa chọn sản phẩm từ các thương hiệu trang trí nội thất uy tín và
              chất lượng nhất, được chúng tôi tuyển chọn kỹ càng.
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
            {localBrands.map((brand) => {
              const Icon = brand.icon;
              return (
                <Box
                  component={Link}
                  to={`/products?brand=${brand.id}`}
                  key={brand.id}
                  sx={{
                    textDecoration: "none",
                    flexShrink: 0,
                    width: { xs: "150px", sm: "180px", md: "200px" },
                  }}
                >
                  <Paper
                    elevation={0}
                    className="brand-card"
                    sx={{
                      ...rainbowShimmerStyle,
                      height: "100%",
                      borderRadius: "16px",
                    }}
                  >
                    <Box
                      className="box-content"
                      sx={{
                        p: 2.5,
                        height: "100%",
                        borderRadius: "14.5px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        justifyContent: "space-between",
                        "&:hover .brand-icon-wrapper": {
                          transform: "scale(1.1)",
                        },
                      }}
                    >
                      <Box
                        className="brand-icon-wrapper"
                        sx={{
                          width: 64,
                          height: 64,
                          borderRadius: "50%",
                          bgcolor: brand.bgColor,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mb: 1.5,
                          color: brand.iconColor,
                          transition: "transform 0.3s ease",
                          overflow: "hidden",
                          border: "2px solid #f0e9df",
                        }}
                      >
                        {brand.logoUrl ? (
                          <img
                            src={brand.logoUrl}
                            alt={brand.name}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "contain",
                              backgroundColor: "#fff",
                            }}
                          />
                        ) : (
                          <Icon size={28} />
                        )}
                      </Box>
                      <Box>
                        <Typography
                          variant="subtitle1"
                          fontWeight="bold"
                          color="text.primary"
                          sx={{ fontSize: { xs: "0.95rem", sm: "1rem" } }}
                        >
                          {brand.name}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5, fontSize: "0.8rem" }}
                        >
                          {brand.itemCount} sản phẩm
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
