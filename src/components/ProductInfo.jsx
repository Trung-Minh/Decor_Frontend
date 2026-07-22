// client/src/components/ProductInfo.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  IconButton,
  Chip,
  Divider,
  Rating,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import CheckIcon from "@mui/icons-material/Check";
import RemoveIcon from "@mui/icons-material/Remove";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

import { useAuthStore } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";

export function ProductInfo({ product }) {
  const { isAuthenticated } = useAuthStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0]);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [isBuyingNow, setIsBuyingNow] = useState(false);

  const navigate = useNavigate();
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    setIsAddingToCart(true);
    const cartImageUrl = product.images?.[0] || "/images/placeholder.avif";

    const productData = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: cartImageUrl,
    };

    addToCart(productData, quantity, selectedColor, selectedSize);

    setTimeout(() => {
      setIsAddingToCart(false);
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }, 500);
  };

  const handleBuyNow = () => {
    setIsBuyingNow(true);
    const buyNowItem = {
      product_id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      color: selectedColor,
      size: selectedSize,
      image: product.images?.[0],
    };

    if (!isAuthenticated) {
      sessionStorage.setItem("pendingBuyNow", JSON.stringify([buyNowItem]));
      sessionStorage.setItem("returnUrl", "/checkout");
      navigate("/login");
      setTimeout(() => setIsBuyingNow(false), 500);
      return;
    }

    navigate("/checkout", { state: { buyNowItems: [buyNowItem] } });
    setTimeout(() => setIsBuyingNow(false), 500);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {/* Badges */}
      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
        {product.inStock ? (
          <Chip
            icon={<CheckIcon fontSize="small" />}
            label="Sẵn hàng"
            size="small"
            sx={{
              bgcolor: "rgba(74, 107, 93, 0.15)",
              color: "#4a6b5d",
              fontWeight: "bold",
            }}
          />
        ) : (
          <Chip label="Hết hàng" color="error" size="small" />
        )}
        {product.discountRate > 0 && (
          <Chip
            label={`Giảm ${product.discountRate}%`}
            color="error"
            size="small"
            sx={{ fontWeight: "bold" }}
          />
        )}
      </Box>

      {/* Product Name & Rating */}
      <Box>
        <Typography
          variant="h3"
          component="h1"
          fontWeight="bold"
          sx={{
            fontSize: { xs: "2rem", md: "2.5rem" },
            lineHeight: 1.2,
            mb: 1.5,
          }}
        >
          {product.name}
        </Typography>

        {/* BRAND */}
        {product.brand?.name && (
          <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 1 }}>
            Thương hiệu:{" "}
            <Typography component="span" fontWeight="bold" color="text.primary">
              {product.brand.name}
            </Typography>
          </Typography>
        )}

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Rating
            value={product.rating}
            precision={0.5}
            readOnly
            sx={{ color: "#fbbf24" }}
          />
          <Typography variant="body2" color="text.secondary">
            {product.rating.toFixed(1)} ({product.reviewCount} đánh giá)
          </Typography>
        </Box>
      </Box>

      {/* Price */}
      <Box sx={{ display: "flex", alignItems: "baseline", gap: 2 }}>
        <Typography variant="h4" fontWeight="bold" color="text.primary">
          {product.price.toLocaleString("vi-VN")} đ
        </Typography>
        {product.discountRate > 0 && product.originalPrice && (
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ textDecoration: "line-through" }}
          >
            {product.originalPrice.toLocaleString("vi-VN")} đ
          </Typography>
        )}
      </Box>

      <Divider />

      {/* Color Selection */}
      {product.colors?.length > 0 && (
        <Box>
          <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1.5 }}>
            Màu sắc:{" "}
            <Typography
              component="span"
              color="text.secondary"
              fontWeight="normal"
            >
              {selectedColor}
            </Typography>
          </Typography>
          <Box sx={{ display: "flex", gap: 1.5 }}>
            {product.colors.map((color) => (
              <Box
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  cursor: "pointer",
                  bgcolor: color.value,
                  border: "2px solid",
                  borderColor:
                    selectedColor === color.name ? "primary.main" : "divider",
                  outline:
                    selectedColor === color.name
                      ? "2px solid rgba(166, 95, 70, 0.2)"
                      : "none",
                  outlineOffset: 2,
                  transition: "all 0.2s",
                  "&:hover": {
                    borderColor:
                      selectedColor === color.name
                        ? "primary.main"
                        : "text.secondary",
                  },
                }}
              />
            ))}
          </Box>
        </Box>
      )}

      {/* Size Selection */}
      {product.sizes?.length > 0 && (
        <Box>
          <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1.5 }}>
            Kích thước:{" "}
            <Typography
              component="span"
              color="text.secondary"
              fontWeight="normal"
            >
              {selectedSize}
            </Typography>
          </Typography>
          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
            {product.sizes.map((size) => (
              <Button
                key={size}
                variant={selectedSize === size ? "contained" : "outlined"}
                onClick={() => setSelectedSize(size)}
                disableElevation
                sx={{
                  borderRadius: 1,
                  color: selectedSize === size ? "white" : "text.primary",
                  borderColor:
                    selectedSize === size ? "primary.main" : "divider",
                  "&:hover": { borderColor: "primary.main" },
                }}
              >
                {size}
              </Button>
            ))}
          </Box>
        </Box>
      )}

      {/* Quantity & Actions */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
        <Typography variant="subtitle2" fontWeight="bold">
          Số lượng
          <Typography
            component="span"
            color="text.secondary"
            fontWeight="normal"
          >
            (
            {product.stock_quantity > 0
              ? `Còn ${product.stock_quantity} sản phẩm`
              : "Tạm hết hàng"}
            )
          </Typography>
        </Typography>

        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2,
            }}
          >
            <IconButton
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1 || !product.inStock}
              sx={{ borderRadius: 2, p: 1.5 }}
            >
              <RemoveIcon fontSize="small" />
            </IconButton>
            <Typography
              sx={{
                width: 40,
                textAlign: "center",
                fontWeight: "bold",
                color: product.inStock ? "text.primary" : "text.disabled",
              }}
            >
              {quantity}
            </Typography>
            <IconButton
              onClick={() =>
                setQuantity(Math.min(product.stock_quantity, quantity + 1))
              }
              disabled={!product.inStock || quantity >= product.stock_quantity}
              sx={{ borderRadius: 2, p: 1.5 }}
            >
              <AddIcon fontSize="small" />
            </IconButton>
          </Box>

          <Button
            variant={addedToCart ? "outlined" : "contained"}
            size="large"
            onClick={handleAddToCart}
            disabled={!product.inStock || isAddingToCart}
            startIcon={
              addedToCart ? <CheckIcon color="success" /> : <ShoppingCartIcon />
            }
            sx={{ flex: 1, minWidth: 200, py: 1.5, borderRadius: 1 }}
            disableElevation
          >
            {addedToCart
              ? "Đã thêm!"
              : !product.inStock
                ? "Hết hàng"
                : isAddingToCart
                  ? "Đang thêm..."
                  : "Thêm vào giỏ"}
          </Button>

          <IconButton
            variant="outlined"
            onClick={() => setIsWishlisted(!isWishlisted)}
            sx={{
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2,
              width: 52,
              height: 52,
            }}
          >
            {isWishlisted ? (
              <FavoriteIcon color="error" />
            ) : (
              <FavoriteBorderIcon />
            )}
          </IconButton>
        </Box>

        <Button
          variant="contained"
          size="large"
          onClick={handleBuyNow}
          disabled={!product.inStock || isBuyingNow} // 🛠️ KHÓA NÚT MUA NGAY KHI HẾT HÀNG
          startIcon={<FlashOnIcon />}
          sx={{
            width: "100%",
            py: 1.5,
            borderRadius: 1,
            bgcolor: "primary.main",
            "&:hover": { bgcolor: "primary.dark" },
          }}
          disableElevation
        >
          {isBuyingNow
            ? "Đang xử lý..."
            : !product.inStock
              ? "Hết hàng"
              : "Mua ngay"}
        </Button>
      </Box>

      <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
        SKU: {product.sku}
      </Typography>
    </Box>
  );
}
