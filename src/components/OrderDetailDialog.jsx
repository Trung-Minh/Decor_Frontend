// client/src/components/OrderDetailDialog.jsx
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  IconButton,
  Divider,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
} from "@mui/material";
import { Close } from "@mui/icons-material";

export default function OrderDetailDialog({ open, onClose, order }) {
  if (!order) return null;

  const {
    _id,
    items,
    total_amount,
    shipping_fee,
    discount_amount,
    freeship_discount_amount,
    delivery_address,
    payment,
    shipment,
    status,
    created_at,
  } = order;

  // Ánh xạ trạng thái đơn hàng
  const getStatusChip = (stt) => {
    switch (stt) {
      case "pending":
        return <Chip label="Chờ xác nhận" size="small" color="warning" />;
      case "processing":
        return <Chip label="Đang chuẩn bị" size="small" color="info" />;
      case "shipped":
        return <Chip label="Đang giao" size="small" color="primary" />;
      case "delivered":
        return <Chip label="Đã giao" size="small" color="success" />;
      case "cancelled":
        return <Chip label="Đã hủy" size="small" color="error" />;
      default:
        return <Chip label={stt} size="small" />;
    }
  };

  const getPaymentStatusChip = (stt) => {
    switch (stt) {
      case "paid":
        return <Chip label="Đã thanh toán" size="small" color="success" />;
      case "pending":
        return <Chip label="Chưa thanh toán" size="small" color="warning" />;
      case "failed":
        return <Chip label="Thất bại" size="small" color="error" />;
      case "refunded":
        return <Chip label="Đã hoàn tiền" size="small" color="default" />;
      default:
        return <Chip label={stt} size="small" />;
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      disableRestoreFocus
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          bgcolor: "grey.50",
        }}
      >
        <Typography variant="h6" component="div" fontWeight="bold">
          Chi tiết Đơn hàng #{_id.slice(-6).toUpperCase()}
        </Typography>
        <IconButton onClick={onClose} size="small">
          <Close />
        </IconButton>
      </DialogTitle>
      <Divider />

      <DialogContent sx={{ p: 3 }}>
        {/* THÔNG TIN CHUNG */}
        <Box sx={{ display: "flex", gap: 4, mb: 3, flexWrap: "wrap" }}>
          <Box>
            <Typography variant="body2" color="text.secondary">
              Ngày đặt hàng
            </Typography>
            <Typography variant="body1" fontWeight="bold">
              {new Date(created_at).toLocaleString("vi-VN")}
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary">
              Trạng thái hệ thống
            </Typography>
            <Box sx={{ mt: 0.5 }}>{getStatusChip(status)}</Box>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary">
              Trạng thái thanh toán ({payment.method.toUpperCase()})
            </Typography>
            <Box sx={{ mt: 0.5 }}>{getPaymentStatusChip(payment.status)}</Box>
          </Box>
          {shipment.tracking_number && (
            <Box>
              <Typography variant="body2" color="text.secondary">
                Mã vận đơn GHN
              </Typography>
              <Typography variant="body1" fontWeight="bold" color="primary">
                {shipment.tracking_number}
              </Typography>
            </Box>
          )}
        </Box>

        {/* THÔNG TIN GIAO HÀNG */}
        <Paper variant="outlined" sx={{ p: 2, mb: 3, bgcolor: "grey.50" }}>
          <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1 }}>
            THÔNG TIN GIAO HÀNG
          </Typography>
          <Typography variant="body2">
            <strong>Người nhận:</strong> {delivery_address.receiver_name}
          </Typography>
          <Typography variant="body2">
            <strong>Điện thoại:</strong> {delivery_address.receiver_phone}
          </Typography>
          <Typography variant="body2">
            <strong>Địa chỉ:</strong> {delivery_address.street_detail},{" "}
            {delivery_address.ward.name}, {delivery_address.district.name},{" "}
            {delivery_address.province.name}
          </Typography>
        </Paper>

        {/* SẢN PHẨM ĐÃ ĐẶT */}
        <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1 }}>
          SẢN PHẨM ĐÃ ĐẶT
        </Typography>
        <TableContainer component={Paper} variant="outlined" sx={{ mb: 3 }}>
          <Table size="small">
            <TableHead sx={{ bgcolor: "grey.100" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Sản phẩm</TableCell>
                <TableCell
                  align="right"
                  sx={{ fontWeight: "bold", width: 120, whiteSpace: "nowrap" }}
                >
                  Đơn giá
                </TableCell>
                <TableCell
                  align="center"
                  sx={{ fontWeight: "bold", width: 60, whiteSpace: "nowrap" }}
                >
                  SL
                </TableCell>
                <TableCell
                  align="right"
                  sx={{ fontWeight: "bold", width: 130, whiteSpace: "nowrap" }}
                >
                  Thành tiền
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((item, idx) => (
                <TableRow key={idx} hover>
                  {/* CỘT SẢN PHẨM: ẢNH + TÊN 2 DÒNG */}
                  <TableCell>
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
                    >
                      <Box
                        component="img"
                        src={item.image || "/images/placeholder.avif"}
                        alt={item.name}
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 1,
                          border: "1px solid #eee",
                          bgcolor: "#fff",
                          objectFit: "contain",
                          p: 0.5,
                          flexShrink: 0,
                        }}
                      />
                      <Box sx={{ minWidth: 0, flex: 1 }}>
                        <Typography
                          variant="body2"
                          fontWeight="bold"
                          sx={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            lineHeight: 1.3,
                          }}
                        >
                          {item.name}
                        </Typography>
                        {(item.color || item.size) && (
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ display: "block", mt: 0.2 }}
                          >
                            {item.color ? `Màu: ${item.color}` : ""}{" "}
                            {item.size ? `- Size: ${item.size}` : ""}
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  </TableCell>

                  {/* ĐƠN GIÁ (CĂN PHẢI + KHÔNG RỚT DÒNG) */}
                  <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                    <Typography variant="body2">
                      {item.price.toLocaleString("vi-VN")} đ
                    </Typography>
                  </TableCell>

                  {/* SỐ LƯỢNG */}
                  <TableCell align="center" sx={{ whiteSpace: "nowrap" }}>
                    <Typography variant="body2">{item.quantity}</Typography>
                  </TableCell>

                  {/* THÀNH TIỀN (IN ĐẬM + KHÔNG RỚT DÒNG) */}
                  <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      color="primary.main"
                    >
                      {(item.price * item.quantity).toLocaleString("vi-VN")} đ
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* TỔNG KẾT TIỀN */}
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Box sx={{ minWidth: 300 }}>
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
            >
              <Typography variant="body2" color="text.secondary">
                Tạm tính:
              </Typography>
              <Typography variant="body2">
                {items
                  .reduce((sum, item) => sum + item.price * item.quantity, 0)
                  .toLocaleString("vi-VN")}{" "}
                đ
              </Typography>
            </Box>
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
            >
              <Typography variant="body2" color="text.secondary">
                Phí vận chuyển:
              </Typography>
              <Typography variant="body2">
                {shipping_fee.toLocaleString("vi-VN")} đ
              </Typography>
            </Box>
            {discount_amount > 0 && (
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
              >
                <Typography variant="body2" color="text.secondary">
                  Voucher giảm giá:
                </Typography>
                <Typography variant="body2" color="error">
                  - {discount_amount.toLocaleString("vi-VN")} đ
                </Typography>
              </Box>
            )}
            {freeship_discount_amount > 0 && (
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
              >
                <Typography variant="body2" color="text.secondary">
                  Voucher Freeship:
                </Typography>
                <Typography variant="body2" color="error">
                  - {freeship_discount_amount.toLocaleString("vi-VN")} đ
                </Typography>
              </Box>
            )}
            <Divider sx={{ my: 1 }} />
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography variant="subtitle1" fontWeight="bold">
                Tổng cộng:
              </Typography>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: "bold",
                  color: "primary.main",
                  fontSize: "1.5rem",
                }}
              >
                {total_amount.toLocaleString("vi-VN")} đ
              </Typography>
            </Box>
          </Box>
        </Box>
      </DialogContent>
      <Divider />
      <DialogActions sx={{ p: 2, bgcolor: "grey.50" }}>
        <Button
          onClick={onClose}
          variant="contained"
          color="inherit"
          sx={{ textTransform: "none" }}
        >
          Đóng
        </Button>
      </DialogActions>
    </Dialog>
  );
}
