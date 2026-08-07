import { useState, useEffect } from "react";
import {
  Box,
  Card,
  Chip,
  Tab,
  Tabs,
  Button,
  Divider,
  Typography,
  CardContent,
  CircularProgress,
} from "@mui/material";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

import PersonIcon from "@mui/icons-material/Person";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";

import CancelConfirmDialog from "./CancelConfirmDialog";

import { getMyOrdersApi, cancelOrderApi } from "../apis/order.api";

export default function OrderHistoryTab() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");

  // State cho dialog hủy đơn
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getMyOrdersApi();
        setOrders(data);
      } catch (error) {
        console.error("Lỗi lấy lịch sử đơn hàng:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleOpenCancelDialog = (orderId) => {
    setSelectedOrderId(orderId);
    setCancelDialogOpen(true);
  };

  const confirmCancelOrder = async () => {
    if (!selectedOrderId) return;

    try {
      await cancelOrderApi(selectedOrderId);
      toast.success("Hủy đơn hàng thành công!");

      setOrders(
        orders.map((o) =>
          o._id === selectedOrderId ? { ...o, status: "cancelled" } : o,
        ),
      );

      setCancelDialogOpen(false);
      setSelectedOrderId(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Lỗi khi hủy đơn hàng");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "warning";
      case "processing":
        return "info";
      case "shipped":
        return "primary";
      case "delivered":
        return "success";
      case "cancelled":
        return "error";
      default:
        return "default";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "pending":
        return "Chờ xác nhận";
      case "processing":
        return "Đang xử lý";
      case "shipped":
        return "Đang giao hàng";
      case "delivered":
        return "Đã giao";
      case "cancelled":
        return "Đã hủy";
      default:
        return status;
    }
  };

  const filteredOrders =
    filterStatus === "all"
      ? orders
      : orders.filter((o) => o.status === filterStatus);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Tabs
        value={filterStatus}
        onChange={(e, val) => setFilterStatus(val)}
        variant="scrollable"
        scrollButtons="auto"
        sx={{ mb: 3, borderBottom: 1, borderColor: "divider" }}
      >
        <Tab label="Tất cả" value="all" />
        <Tab label="Chờ xác nhận" value="pending" />
        <Tab label="Đang xử lý" value="processing" />
        <Tab label="Đang giao" value="shipped" />
        <Tab label="Đã giao" value="delivered" />
        <Tab label="Đã hủy" value="cancelled" />
      </Tabs>

      {filteredOrders.length === 0 ? (
        <Box sx={{ textAlign: "center", py: 5 }}>
          <ReceiptLongIcon
            sx={{ fontSize: 60, color: "text.disabled", mb: 2 }}
          />
          <Typography color="text.secondary">
            Bạn chưa có đơn hàng nào ở trạng thái này.
          </Typography>
        </Box>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {filteredOrders.map((order) => (
            <Card key={order._id} variant="outlined" sx={{ borderRadius: 0.5 }}>
              <CardContent>
                {/* Header đơn hàng */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 2,
                    flexWrap: "wrap",
                    gap: 1,
                  }}
                >
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    fontWeight="bold"
                  >
                    Mã ĐH:{" "}
                    {order.shipment?.tracking_number
                      ? order.shipment.tracking_number.toUpperCase()
                      : `#${order._id?.slice(-6).toUpperCase()}`}
                  </Typography>
                  <Chip
                    label={getStatusText(order.status)}
                    color={getStatusColor(order.status)}
                    size="small"
                    sx={{ fontWeight: "bold" }}
                  />
                </Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  display="block"
                  sx={{ mb: 2 }}
                >
                  Ngày đặt: {new Date(order.created_at).toLocaleString("vi-VN")}
                </Typography>

                {/* KHỐI THÔNG TIN NGƯỜI NHẬN */}
                {order.delivery_address && (
                  <Box
                    sx={{ bgcolor: "grey.50", p: 1.5, borderRadius: 1, mb: 2 }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 0.5,
                      }}
                    >
                      <PersonIcon
                        sx={{ fontSize: 16, color: "text.secondary" }}
                      />
                      <Typography variant="body2" fontWeight="bold">
                        {order.delivery_address.receiver_name} -{" "}
                        {order.delivery_address.receiver_phone}
                      </Typography>
                    </Box>
                    <Box
                      sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}
                    >
                      <LocalShippingIcon
                        sx={{ fontSize: 16, color: "text.secondary", mt: 0.2 }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {order.delivery_address.street_detail},{" "}
                        {order.delivery_address.ward?.name},{" "}
                        {order.delivery_address.district?.name},{" "}
                        {order.delivery_address.province?.name}
                      </Typography>
                    </Box>
                  </Box>
                )}

                {/* THÔNG TIN VẬN CHUYỂN GHN */}
                {order.status === "shipped" && order.shipment && (
                  <Box
                    sx={{
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                      p: 1.5,
                      borderRadius: 1,
                      mb: 2,
                      opacity: 0.9,
                    }}
                  >
                    <Typography
                      variant="subtitle2"
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 0.5,
                      }}
                    >
                      <LocalShippingIcon fontSize="small" /> Thông tin vận
                      chuyển GHN
                    </Typography>
                    <Typography variant="body2">
                      Mã vận đơn:{" "}
                      <strong>
                        {order.shipment.tracking_number || "Đang cập nhật..."}
                      </strong>
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 0.5 }}>
                      Tiến độ:{" "}
                      <strong>
                        {order.shipment.status === "preparing"
                          ? "Kho đang đóng gói"
                          : order.shipment.status === "delivering"
                            ? "Shipper đang trên đường giao"
                            : order.shipment.status === "delivered"
                              ? "Giao hàng thành công"
                              : order.shipment.status === "returned"
                                ? "Giao thất bại / Đã hoàn hàng"
                                : order.shipment.status === "cancelled"
                                  ? "Đã hủy giao hàng"
                                  : order.shipment.status}
                      </strong>
                    </Typography>
                  </Box>
                )}

                <Divider sx={{ my: 1.5 }} />

                {/* Danh sách sản phẩm */}
                <Box
                  sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
                >
                  {order.items.map((item, idx) => (
                    <Box
                      key={idx}
                      sx={{ display: "flex", alignItems: "center", gap: 2 }}
                    >
                      <Box
                        component={Link}
                        to={`/productDetail?id=${item.product_id}`}
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: 1,
                          overflow: "hidden",
                          flexShrink: 0,
                          bgcolor: "grey.100",
                        }}
                      >
                        <Box
                          component="img"
                          src={item.image || "/images/placeholder.avif"}
                          alt={item.name}
                          sx={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                          }}
                        />
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          fontWeight="bold"
                          variant="body2"
                          sx={{
                            display: "-webkit-box",
                            WebkitLineClamp: 1,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }}
                        >
                          {item.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Phân loại: {item.color} | {item.size}
                        </Typography>
                        <Typography variant="body2" fontWeight="bold">
                          x{item.quantity}
                        </Typography>
                      </Box>
                      <Typography fontWeight="bold" color="primary.main">
                        {(item.price * item.quantity).toLocaleString("vi-VN")} đ
                      </Typography>
                    </Box>
                  ))}
                </Box>

                {/* 🛠️ KHỐI TỔNG KẾT CHI PHÍ VÀ VOUCHER */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    mt: 2,
                    gap: 0.5,
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    Phí vận chuyển:{" "}
                    <Typography
                      component="span"
                      fontWeight="bold"
                      color="text.primary"
                    >
                      {order.shipping_fee === 0
                        ? "Miễn phí"
                        : `${(order.shipping_fee || 0).toLocaleString("vi-VN")} đ`}
                    </Typography>
                  </Typography>

                  {/* Hiển thị Mã Freeship nếu có */}
                  {order.applied_freeship_voucher &&
                    order.freeship_discount_amount > 0 && (
                      <Typography variant="body2" color="text.secondary">
                        Mã miễn phí vận chuyển ({order.applied_freeship_voucher}
                        ):{" "}
                        <Typography
                          component="span"
                          fontWeight="bold"
                          color="success.main"
                        >
                          -
                          {order.freeship_discount_amount.toLocaleString(
                            "vi-VN",
                          )}{" "}
                          đ
                        </Typography>
                      </Typography>
                    )}

                  {/* Hiển thị Mã giảm giá đơn hàng nếu có */}
                  {order.applied_voucher && order.discount_amount > 0 && (
                    <Typography variant="body2" color="text.secondary">
                      Mã giảm giá ({order.applied_voucher}):{" "}
                      <Typography
                        component="span"
                        fontWeight="bold"
                        color="success.main"
                      >
                        -{order.discount_amount.toLocaleString("vi-VN")} đ
                      </Typography>
                    </Typography>
                  )}
                </Box>

                <Divider sx={{ my: 2 }} />

                {/* Tổng kết đơn & Hành động */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                  }}
                >
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Thanh toán qua: {order.payment?.method?.toUpperCase()}
                    </Typography>

                    {order.status === "pending" && (
                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        sx={{
                          mt: 1,
                          textTransform: "none",
                          fontWeight: "bold",
                          borderRadius: 0.5,
                        }}
                        onClick={() => handleOpenCancelDialog(order._id)}
                      >
                        Hủy đơn hàng
                      </Button>
                    )}
                  </Box>

                  <Box sx={{ textAlign: "right" }}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: -0.5 }}
                    >
                      Thành tiền:
                    </Typography>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      color="error.main"
                    >
                      {order.total_amount.toLocaleString("vi-VN")} đ
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      <CancelConfirmDialog
        open={cancelDialogOpen}
        onClose={() => setCancelDialogOpen(false)}
        onConfirm={confirmCancelOrder}
      />
    </Box>
  );
}
