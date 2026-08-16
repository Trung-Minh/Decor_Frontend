// client/src/components/ProductCard.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardMedia,
  Box,
  Typography,
  Chip,
  IconButton,
  Rating,
  Button,
} from "@mui/material";
import { Heart, ShoppingCart } from "lucide-react";

import { useCartStore } from "../store/useCartStore";
import { useWishlistStore } from "../store/useWishlistStore";

export function ProductCard({
  id,
  name,
  price = 0,
  originalPrice,
  discountRate = 0,
  rating = 5,
  reviewCount = 0,
  image,
  isNew,
  className,
  colors = [],
  sizes = [],
  inStock = true,
}) {
  const [isAdding, setIsAdding] = useState(false);

  const { wishlistItems, toggleWishlist } = useWishlistStore();
  const isWishlisted = wishlistItems.some((item) => item.id === id);

  const addToCart = useCartStore((state) => state.addToCart);
  let displayImageUrl = "/images/placeholder.avif";

  if (typeof image === "string") {
    displayImageUrl = image;
  } else if (Array.isArray(image)) {
    const thumbnailObj = image.find((img) => img.is_thumbnail) || image[0];
    if (thumbnailObj?.image_url) displayImageUrl = thumbnailObj.image_url;
  } else if (image && typeof image === "object" && image.image_url) {
    displayImageUrl = image.image_url;
  }

  const handleAddToCart = (e) => {
    e.preventDefault();
    setIsAdding(true);
    const productData = { id, name, price, image: displayImageUrl };
    const defaultColor = colors?.[0]?.name;
    const defaultSize = sizes?.[0];
    addToCart(productData, 1, defaultColor, defaultSize);
    setTimeout(() => setIsAdding(false), 1000);
  };

  return (
    <Card
      className={className}
      sx={{
        position: "relative",
        borderRadius: 1,
        transition: "0.3s",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        "&:hover": {
          boxShadow: 6,
          "& .MuiCardMedia-root": { transform: "scale(1.05)" },
          "& .quick-add-btn": { opacity: 1 },
        },
      }}
    >
      <Box
        component={Link}
        to={`/productDetail?id=${id}`}
        sx={{
          display: "block",
          position: "relative",
          overflow: "hidden",
          bgcolor: "white",
          aspectRatio: "1/1",
          maxHeight: { xs: 200, sm: "auto" },
        }}
      >
        <CardMedia
          component="img"
          image={displayImageUrl}
          alt={name}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            p: 1,
            pt: { xs: 4 },
            pb: { xs: 2 },
            transition: "transform 0.5s ease",
            filter: !inStock ? "grayscale(80%)" : "none",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: 12,
            left: 12,
            display: "flex",
            flexDirection: "column",
            gap: 1,
          }}
        >
          {isNew && (
            <Chip
              label="New"
              size="small"
              color="secondary"
              sx={{ fontWeight: "bold" }}
            />
          )}
          {discountRate > 0 && (
            <Chip
              label={`-${discountRate}%`}
              size="small"
              color="error"
              sx={{ fontWeight: "bold" }}
            />
          )}
        </Box>
        <IconButton
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist({ id, name, price, image: displayImageUrl });
          }}
          sx={{
            position: "absolute",
            top: 12,
            right: 12,
            zIndex: 2,
            bgcolor: "rgba(255, 255, 255, 0.9)",
            backdropFilter: "blur(4px)",
            "&:hover": { bgcolor: "white" },
          }}
        >
          <Heart
            size={20}
            color={isWishlisted ? "red" : "gray"}
            fill={isWishlisted ? "red" : "none"}
          />
        </IconButton>
        <Box
          className="quick-add-btn"
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            p: 1.5,
            background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)",
            opacity: 0,
            transition: "opacity 0.3s",
            display: { xs: "none", md: "block" },
          }}
        >
          <Button
            variant="contained"
            fullWidth
            onClick={handleAddToCart}
            disabled={isAdding || !inStock}
            startIcon={<ShoppingCart size={18} />}
          >
            {isAdding ? "Đã thêm!" : !inStock ? "Hết hàng" : "Thêm vào giỏ"}
          </Button>
        </Box>
      </Box>

      <CardContent sx={{ p: { xs: 1.5, sm: 2 } }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
          <Rating
            value={rating}
            precision={0.5}
            readOnly
            size="small"
            sx={{ color: "#fbbf24", fontSize: { xs: "0.85rem", sm: "1rem" } }}
          />
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ ml: 0.5, fontSize: "0.75rem" }}
          >
            ({reviewCount})
          </Typography>
        </Box>

        <Typography
          component={Link}
          to={`/productDetail?id=${id}`}
          variant="subtitle1"
          fontWeight="medium"
          sx={{
            textDecoration: "none",
            color: "text.primary",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            fontSize: { xs: "0.85rem", sm: "0.95rem" },
            minHeight: { xs: 38, sm: 44 },
            "&:hover": { color: "primary.main" },
          }}
        >
          {name}
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "baseline" },
            gap: { xs: 0.2, sm: 1 },
            mt: 1,
            minHeight: { xs: "2.6rem", sm: "auto" },
          }}
        >
          <Typography
            color={!inStock ? "text.secondary" : "text.primary"}
            sx={{
              fontWeight: "bold",
              fontSize: { xs: "0.95rem", sm: "1.1rem" },
              whiteSpace: "nowrap",
            }}
          >
            {(price || 0).toLocaleString("vi-VN")} đ
          </Typography>

          {discountRate > 0 && originalPrice && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                textDecoration: "line-through",
                fontSize: { xs: "0.75rem", sm: "0.85rem" },
                whiteSpace: "nowrap",
              }}
            >
              {originalPrice.toLocaleString("vi-VN")} đ
            </Typography>
          )}
        </Box>

        <Button
          variant="contained"
          fullWidth
          onClick={handleAddToCart}
          disabled={isAdding || !inStock}
          startIcon={<ShoppingCart size={16} />}
          sx={{
            mt: 1.5,
            display: { xs: "flex", md: "none" },
            borderRadius: 0.5,
            py: 0.8,
            px: 1,
            fontSize: "0.8rem",
            fontWeight: "bold",
            whiteSpace: "nowrap",
          }}
        >
          {isAdding ? "Đã thêm!" : !inStock ? "Hết hàng" : "Thêm vào giỏ"}
        </Button>
      </CardContent>
    </Card>
  );
}
