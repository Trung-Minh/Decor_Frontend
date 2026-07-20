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

  // Trạng thái hiệu ứng nút
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [isBuyingNow, setIsBuyingNow] = useState(false);

  const navigate = useNavigate();
  const addToCart = useCartStore((state) => state.addToCart);

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  const handleAddToCart = () => {
    setIsAddingToCart(true); // Bật trạng thái loading
    const cartImageUrl = product.images?.[0] || "/images/placeholder.avif";

    // Đóng gói dữ liệu sản phẩm phẳng đúng chuẩn hệ thống
    const productData = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: cartImageUrl, // Chuỗi URL duy nhất
    };

    // Truyền đầy đủ các tham số bao gồm cả Màu sắc và Kích thước vào Store
    addToCart(productData, quantity, selectedColor, selectedSize);

    // Tạo hiệu ứng UI cho đẹp (chờ 0.5s rồi hiện chữ Added to Cart)
    setTimeout(() => {
      setIsAddingToCart(false);
      setAddedToCart(true);

      // Sau 2s đưa nút trở về trạng thái ban đầu
      setTimeout(() => {
        setAddedToCart(false);
      }, 2000);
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
          <Chip label="Out of Stock" color="error" size="small" />
        )}
        {discount > 0 && (
          <Chip
            label={`Giảm ${discount}%`}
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
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Rating
            value={product.rating}
            precision={0.5}
            readOnly
            sx={{ color: "#fbbf24" }}
          />
          <Typography variant="body2" color="text.secondary">
            {product.rating.toFixed(1)} ({product.reviewCount} reviews)
          </Typography>
        </Box>
      </Box>

      {/* Price */}
      <Box sx={{ display: "flex", alignItems: "baseline", gap: 2 }}>
        {/* 🛠️ SỬA FORMAT GIÁ */}
        <Typography variant="h4" fontWeight="bold" color="text.primary">
          {product.price.toLocaleString("vi-VN")} đ
        </Typography>
        {product.originalPrice && (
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
            Color:{" "}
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
            Size:{" "}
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
                  borderRadius: 2,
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
              disabled={quantity <= 1}
              sx={{ borderRadius: 2, p: 1.5 }}
            >
              <RemoveIcon fontSize="small" />
            </IconButton>
            <Typography
              sx={{ width: 40, textAlign: "center", fontWeight: "bold" }}
            >
              {quantity}
            </Typography>
            <IconButton
              onClick={() => setQuantity(quantity + 1)}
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
            sx={{ flex: 1, minWidth: 200, py: 1.5, borderRadius: 2 }}
            disableElevation
          >
            {addedToCart
              ? "Đã thêm!"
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
          startIcon={<FlashOnIcon />}
          sx={{
            width: "100%",
            py: 1.5,
            borderRadius: 2,
            bgcolor: "primary.main",
            "&:hover": { bgcolor: "primary.dark" },
          }}
          disableElevation
        >
          {isBuyingNow ? "Đang xử lý..." : "Mua ngay"}
        </Button>
      </Box>

      <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
        SKU: {product.sku}
      </Typography>
    </Box>
  );
}
