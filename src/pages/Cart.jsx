import { Link } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  IconButton,
  Divider,
  Breadcrumbs,
  OutlinedInput,
  InputAdornment,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

import { useEffect } from "react";
import { useCartStore } from "../store/useCartStore";

export default function Cart() {
  // Lấy thẳng data và action từ Zustand Store
  const { cartItems, updateQuantity, removeFromCart } = useCartStore();

  // Tính toán tổng tiền
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  // Nếu giỏ trống hoặc trên $50 thì freeship, ngược lại phí $15
  const shippingFee = subtotal === 0 ? 0 : subtotal > 50 ? 0 : 15;
  const total = subtotal + shippingFee;

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, []);

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", pb: 10 }}>
      {/* Breadcrumb */}
      <Container maxWidth="lg" sx={{ pt: 4, pb: 4 }}>
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" />}
          aria-label="breadcrumb"
        >
          <Link to="/" style={{ color: "inherit", textDecoration: "none" }}>
            Home
          </Link>
          <Typography color="text.primary">Shopping Cart</Typography>
        </Breadcrumbs>
      </Container>

      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight="bold" sx={{ mb: 4 }}>
          Your Cart
        </Typography>

        {cartItems.length === 0 ? (
          // Trạng thái giỏ hàng trống
          <Box sx={{ textAlign: "center", py: 8 }}>
            <ShoppingBagOutlinedIcon
              sx={{ fontSize: 80, color: "text.disabled", mb: 2 }}
            />
            <Typography variant="h6" fontWeight="bold">
              Your cart is empty
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>
              Looks like you haven't added anything to your cart yet.
            </Typography>
            <Button
              component={Link}
              to="/products"
              variant="contained"
              size="large"
              sx={{ bgcolor: "primary.main" }}
            >
              Continue Shopping
            </Button>
          </Box>
        ) : (
          // Giao diện khi có sản phẩm
          <Grid container spacing={4}>
            {/* Cột trái: Danh sách sản phẩm */}
            <Grid xs={12} md={8}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                {cartItems.map((item) => (
                  <Card
                    key={`${item.id}-${item.color}-${item.size}`}
                    variant="outlined"
                    sx={{ borderRadius: 2 }}
                  >
                    <CardContent
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        p: 2,
                        "&:last-child": { pb: 2 },
                        flexDirection: { xs: "column", sm: "row" },
                        gap: 2,
                      }}
                    >
                      <Box
                        component={Link}
                        to={`/productDetail?id=${item.id}`}
                        sx={{
                          display: "block",
                          flexShrink: 0,
                          width: { xs: "100%", sm: 100 },
                          height: 100,
                          borderRadius: 1,
                          overflow: "hidden",
                          textDecoration: "none",
                          bgcolor: "grey.200",
                        }}
                      >
                        {/* Ảnh sản phẩm */}
                        <Box
                          component="img"
                          src={item.image || "/images/placeholder.avif"}
                          alt={item.name}
                          sx={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            transition: "opacity 0.2s",
                            "&:hover": { opacity: 0.8 },
                          }}
                        />
                      </Box>

                      {/* Thông tin sản phẩm */}
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {item.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Color: {item.color}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Size: {item.size}
                        </Typography>
                        <Typography
                          variant="subtitle1"
                          fontWeight="bold"
                          color="primary.main"
                          sx={{ mt: 1 }}
                        >
                          ${item.price.toFixed(2)}
                        </Typography>
                      </Box>

                      {/* Điều chỉnh số lượng & Xóa */}
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: { xs: "row", sm: "column" },
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 2,
                          width: { xs: "100%", sm: "auto" },
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: 1,
                          }}
                        >
                          <IconButton
                            size="small"
                            onClick={() =>
                              updateQuantity(item.id, item.color, item.size, -1)
                            }
                            disabled={item.quantity <= 1}
                          >
                            <RemoveIcon fontSize="small" />
                          </IconButton>
                          <Typography sx={{ px: 2, fontWeight: "bold" }}>
                            {item.quantity}
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={() =>
                              updateQuantity(item.id, item.color, item.size, 1)
                            }
                          >
                            <AddIcon fontSize="small" />
                          </IconButton>
                        </Box>

                        <IconButton
                          color="error"
                          onClick={() =>
                            removeFromCart(item.id, item.color, item.size)
                          }
                          sx={{ ml: { sm: "auto" } }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </Grid>

            {/* Cột phải: Tóm tắt đơn hàng */}
            <Grid xs={12} md={4}>
              <Card
                variant="outlined"
                sx={{ borderRadius: 2, position: "sticky", top: 100 }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>
                    Order Summary
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mb: 2,
                    }}
                  >
                    <Typography color="text.secondary">Subtotal</Typography>
                    <Typography fontWeight="bold">
                      ${subtotal.toFixed(2)}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mb: 2,
                    }}
                  >
                    <Typography color="text.secondary">Shipping</Typography>
                    <Typography fontWeight="bold">
                      {shippingFee === 0
                        ? "Free"
                        : `$${shippingFee.toFixed(2)}`}
                    </Typography>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mb: 3,
                    }}
                  >
                    <Typography variant="h6" fontWeight="bold">
                      Total
                    </Typography>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      color="primary.main"
                    >
                      ${total.toFixed(2)}
                    </Typography>
                  </Box>

                  <OutlinedInput
                    fullWidth
                    size="small"
                    placeholder="Promo code"
                    sx={{ mb: 3 }}
                    endAdornment={
                      <InputAdornment position="end">
                        <Button
                          variant="text"
                          sx={{ minWidth: "auto", fontWeight: "bold" }}
                        >
                          Apply
                        </Button>
                      </InputAdornment>
                    }
                  />

                  <Button
                    component={Link}
                    to="/checkout"
                    fullWidth
                    variant="contained"
                    size="large"
                    sx={{ py: 1.5, fontWeight: "bold" }}
                  >
                    Proceed to Checkout
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}
      </Container>
    </Box>
  );
}
