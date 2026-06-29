import { useState } from "react";
import { Link } from "react-router-dom";
import { useCartStore } from "../store/useCartStore";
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
import { Heart, ShoppingCart } from "lucide-react"; // Hoặc icon hệ thống của bạn

export function ProductCard({
  id,
  name,
  price,
  originalPrice,
  rating,
  reviewCount,
  image,
  isNew,
  className,
  colors,
  sizes,
}) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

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

    const productData = {
      id,
      name,
      price,
      image: displayImageUrl,
    };

    const defaultColor = colors?.[0]?.name;
    const defaultSize = sizes?.[0];

    addToCart(productData, 1, defaultColor, defaultSize);

    // Hiệu ứng delay nút
    setTimeout(() => setIsAdding(false), 1000);
  };

  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  return (
    <Card
      className={className}
      sx={{
        position: "relative",
        borderRadius: 3,
        transition: "0.3s",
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
          bgcolor: "grey.100",
        }}
      >
        <CardMedia
          component="img"
          image={displayImageUrl}
          alt={name}
          sx={{ aspectRatio: "1/1", transition: "transform 0.5s ease" }}
        />

        {/* Badges */}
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
          {discount > 0 && (
            <Chip
              label={`-${discount}%`}
              size="small"
              color="error"
              sx={{ fontWeight: "bold" }}
            />
          )}
        </Box>

        {/* Wishlist Button */}
        <IconButton
          onClick={(e) => {
            e.preventDefault();
            setIsWishlisted(!isWishlisted);
          }}
          sx={{
            position: "absolute",
            top: 12,
            right: 12,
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

        {/* Quick Add Overlay (Desktop) */}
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
            disabled={isAdding}
            startIcon={<ShoppingCart size={18} />}
          >
            {isAdding ? "Added!" : "Add to Cart"}
          </Button>
        </Box>
      </Box>

      {/* Content */}
      <CardContent sx={{ p: 2 }}>
        {/* Rating */}
        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
          <Rating
            value={rating}
            precision={0.5}
            readOnly
            size="small"
            sx={{ color: "#fbbf24" }}
          />
          <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
            ({reviewCount})
          </Typography>
        </Box>

        {/* Name */}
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
            minHeight: 48,
            "&:hover": { color: "primary.main" },
          }}
        >
          {name}
        </Typography>

        {/* Price */}
        <Box sx={{ display: "flex", alignItems: "baseline", gap: 1, mt: 1 }}>
          <Typography variant="h6" fontWeight="bold">
            ${price.toFixed(2)}
          </Typography>
          {originalPrice && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ textDecoration: "line-through" }}
            >
              ${originalPrice.toFixed(2)}
            </Typography>
          )}
        </Box>

        {/* Mobile Add to Cart */}
        <Button
          variant="contained"
          fullWidth
          onClick={handleAddToCart}
          disabled={isAdding}
          startIcon={<ShoppingCart size={18} />}
          sx={{ mt: 2, display: { xs: "flex", md: "none" } }}
        >
          {isAdding ? "Added!" : "Add to Cart"}
        </Button>
      </CardContent>
    </Card>
  );
}
