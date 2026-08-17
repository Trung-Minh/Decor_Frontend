// client/src/pages/Cart.jsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  IconButton,
  Divider,
  Breadcrumbs,
  Checkbox,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import RemoveIcon from "@mui/icons-material/Remove";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

import { useCartStore } from "../store/useCartStore";
import { useAuthStore } from "../store/useAuthStore";

export default function Cart() {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart } = useCartStore();
  const [selectedKeys, setSelectedKeys] = useState([]);

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const getItemKey = (item) => `${item.id}-${item.color}-${item.size}`;

  const handleSelectItem = (key) => {
    setSelectedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedKeys(cartItems.map(getItemKey));
    } else {
      setSelectedKeys([]);
    }
  };

  const selectedCartItems = cartItems.filter((item) =>
    selectedKeys.includes(getItemKey(item)),
  );

  const subtotal = selectedCartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const total = subtotal;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleProceedToCheckout = () => {
    if (selectedCartItems.length === 0) {
      return toast.warning(
        "Vui lòng tick chọn ít nhất 1 sản phẩm để thanh toán!",
      );
    }

    if (!isAuthenticated) {
      sessionStorage.setItem(
        "pendingCartCheckout",
        JSON.stringify([...selectedCartItems]),
      );
      sessionStorage.setItem("returnUrl", "/checkout");
      navigate("/login");

      toast.warning("Vui lòng đăng nhập để thanh toán!");
      return;
    }

    navigate("/checkout", { state: { selectedCartItems } });
  };

  // Khối Summary Content dùng chung để tái sử dụng
  const summaryContent = (
    <>
      <Typography
        variant="h5"
        fontWeight="bold"
        sx={{ mb: 3, display: { xs: "none", md: "block" } }}
      >
        Tổng quan đơn hàng
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography color="text.secondary">
          Tạm tính ({selectedKeys.length} sản phẩm)
        </Typography>
        <Typography fontWeight="bold">
          {subtotal.toLocaleString("vi-VN")} đ
        </Typography>
      </Box>

      <Divider sx={{ mt: 2, mb: 1 }} />

      <Box
        component="label"
        sx={{
          display: "flex",
          alignItems: "center",
          ml: -1.5,
          cursor: "pointer",
          userSelect: "none",
        }}
      >
        <Checkbox
          checked={
            cartItems.length > 0 && selectedKeys.length === cartItems.length
          }
          onChange={handleSelectAll}
        />
        <Typography variant="body2" fontWeight="bold" color="text.secondary">
          Chọn tất cả ({cartItems.length})
        </Typography>
      </Box>

      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h6" fontWeight="bold">
          Tổng cộng
        </Typography>
        <Typography variant="h5" fontWeight="bold" color="primary.main">
          {total.toLocaleString("vi-VN")} đ
        </Typography>
      </Box>

      <Button
        onClick={handleProceedToCheckout}
        fullWidth
        variant="contained"
        size="large"
        sx={{ py: 1.5, fontWeight: "bold", borderRadius: 1 }}
      >
        Thanh toán ({selectedKeys.length})
      </Button>
    </>
  );

  const compactBottomBar = (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1,
      }}
    >
      <Box
        component="label"
        sx={{
          display: "flex",
          alignItems: "center",
          ml: -1.5,
          cursor: "pointer",
          userSelect: "none",
        }}
      >
        <Checkbox
          checked={
            cartItems.length > 0 && selectedKeys.length === cartItems.length
          }
          onChange={handleSelectAll}
        />
        <Typography variant="body2" fontWeight="bold" color="text.secondary">
          Chọn ({cartItems.length})
        </Typography>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Box sx={{ textAlign: "right" }}>
          <Typography
            variant="caption"
            color="text.secondary"
            fontWeight="bold"
            sx={{ display: "block", mb: -0.5 }}
          >
            Tổng thanh toán
          </Typography>
          <Typography
            variant="subtitle1"
            color="primary.main"
            sx={{ lineHeight: 1.5, fontWeight: "bold" }}
          >
            {total.toLocaleString("vi-VN")} đ
          </Typography>
        </Box>
        <Button
          onClick={handleProceedToCheckout}
          variant="contained"
          sx={{
            py: 1,
            px: { xs: 1, sm: 2 },
            fontWeight: "bold",
            borderRadius: 1,
          }}
        >
          Thanh toán ({selectedKeys.length})
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box
      sx={{
        bgcolor: "background.default",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        pb: 2,
      }}
    >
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

      <Container maxWidth="lg" sx={{ flex: 1, mb: 1 }}>
        <Typography
          variant="h4"
          sx={{
            mb: { xs: 2, md: 4 },
            textAlign: "left",
            fontSize: { xs: "1.2rem", sm: "1.5rem", md: "3rem" },
            fontWeight: "bold",
          }}
        >
          Giỏ hàng
        </Typography>

        {cartItems.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <ShoppingBagOutlinedIcon
              sx={{ fontSize: 80, color: "text.disabled", mb: 2 }}
            />
            <Typography variant="h6" fontWeight="bold">
              Giỏ hàng của bạn trống
            </Typography>
            <Button
              component={Link}
              to="/products"
              variant="contained"
              size="large"
              sx={{ mt: 3, bgcolor: "primary.main" }}
            >
              Tiếp tục mua sắm
            </Button>
          </Box>
        ) : (
          <Box
            sx={{
              display: { xs: "block", md: "grid" },
              gridTemplateColumns: {
                md: "7.5fr 4.5fr",
                lg: "8fr 4fr",
              },
              gap: 3,
            }}
          >
            <Box sx={{ width: "100%", overflow: "hidden" }}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {cartItems.map((item) => (
                  <Card
                    key={getItemKey(item)}
                    variant="outlined"
                    sx={{ borderRadius: 1, overflow: "hidden" }}
                  >
                    <CardContent
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        p: { xs: 1.5, sm: 2 },
                        "&:last-child": { pb: { xs: 1.5, sm: 2 } },
                        flexDirection: "row",
                        gap: { xs: 1, sm: 2 },
                        textAlign: "left",
                        width: "100%",
                      }}
                    >
                      <Checkbox
                        checked={selectedKeys.includes(getItemKey(item))}
                        onChange={() => handleSelectItem(getItemKey(item))}
                        sx={{ p: { xs: 0, sm: 0.5 }, flexShrink: 0 }}
                      />

                      <Box
                        component={Link}
                        to={`/productDetail?id=${item.id}`}
                        sx={{
                          display: "block",
                          flexShrink: 0,
                          width: { xs: 65, sm: 90 },
                          height: { xs: 65, sm: 90 },
                          borderRadius: 1.5,
                          overflow: "hidden",
                          textDecoration: "none",
                        }}
                      >
                        <Box
                          component="img"
                          src={item.image || "/images/placeholder.avif"}
                          alt={item.name}
                          sx={{
                            width: "100%",
                            height: "100%",
                            p: { xs: 1, md: 0 },
                            objectFit: "contain",
                          }}
                        />
                      </Box>

                      {/* THÔNG TIN SẢN PHẨM */}
                      <Box
                        onClick={() => handleSelectItem(getItemKey(item))}
                        sx={{
                          flex: 1,
                          minWidth: 0,
                          cursor: "pointer",
                          userSelect: "none",
                        }}
                      >
                        <Typography
                          variant="subtitle1"
                          fontWeight="bold"
                          title={item.name}
                          noWrap
                          sx={{
                            fontSize: { xs: "0.85rem", sm: "1rem" },
                          }}
                        >
                          {item.name}
                        </Typography>

                        {/* COLOR & SIZE 2 DÒNG RIÊNG BỆT */}
                        {item.color && (
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            noWrap
                            sx={{
                              fontSize: { xs: "0.75rem", sm: "0.875rem" },
                            }}
                          >
                            Color: {item.color}
                          </Typography>
                        )}
                        {item.size && (
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            noWrap
                            sx={{
                              fontSize: { xs: "0.75rem", sm: "0.875rem" },
                            }}
                          >
                            Size: {item.size}
                          </Typography>
                        )}

                        <Typography
                          variant="subtitle1"
                          fontWeight="bold"
                          color="primary.main"
                          sx={{
                            mt: 0.5,
                            fontSize: { xs: "0.875rem", sm: "1rem" },
                          }}
                        >
                          {item.price.toLocaleString("vi-VN")} đ
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "flex-end",
                          justifyContent: "space-between",
                          gap: 1,
                          flexShrink: 0,
                        }}
                      >
                        <IconButton
                          color="error"
                          onClick={() =>
                            removeFromCart(item.id, item.color, item.size)
                          }
                          size="small"
                          sx={{ p: 0.5 }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>

                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: 1.5,
                            bgcolor: "background.paper",
                          }}
                        >
                          <IconButton
                            size="small"
                            onClick={() =>
                              updateQuantity(item.id, item.color, item.size, -1)
                            }
                            disabled={item.quantity <= 1}
                            sx={{ p: { xs: 0.25, sm: 0.5 } }}
                          >
                            <RemoveIcon fontSize="small" />
                          </IconButton>
                          <Typography
                            sx={{
                              px: { xs: 0.75, sm: 1.2 },
                              fontWeight: "bold",
                              fontSize: { xs: "0.85rem", sm: "0.95rem" },
                            }}
                          >
                            {item.quantity}
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={() =>
                              updateQuantity(item.id, item.color, item.size, 1)
                            }
                            sx={{ p: { xs: 0.25, sm: 0.5 } }}
                          >
                            <AddIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </Box>

            {/* CỘT PHẢI */}
            <Box sx={{ width: "100%", display: { xs: "none", md: "block" } }}>
              <Card
                variant="outlined"
                sx={{
                  borderRadius: 1,
                  position: "sticky",
                  top: 100,
                  p: 1,
                  boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                }}
              >
                <CardContent>{summaryContent}</CardContent>
              </Card>
            </Box>
          </Box>
        )}
      </Container>

      {/* MOBILE BOTTOM BAR DÙNG STICKY BOTTOM: 0 */}
      {cartItems.length > 0 && (
        <Box
          sx={{
            display: { xs: "block", md: "none" },
            position: "sticky",
            bottom: 0,
            bgcolor: "background.paper",
            boxShadow: "0 -4px 15px rgba(0,0,0,0.08)",
            borderTop: "1px solid",
            borderColor: "divider",
            zIndex: 1000,
            p: 1.5,
            mt: "auto",
          }}
        >
          <Container maxWidth="sm">{compactBottomBar}</Container>
        </Box>
      )}
    </Box>
  );
}
