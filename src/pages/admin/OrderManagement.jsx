import { useState, useEffect, useMemo } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  CircularProgress,
  Chip,
  Tooltip,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TablePagination, // Đã thêm
} from "@mui/material";
import { Search, Visibility } from "@mui/icons-material";
import { toast } from "react-toastify";

import { getAllOrdersAdminApi } from "../../apis/order.api";
import OrderDetailDialog from "../../components/OrderDetailDialog";

export default function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // States Bộ lọc
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");

  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // 1. LẤY DỮ LIỆU ĐƠN HÀNG
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const data = await getAllOrdersAdminApi();
        setOrders(data || []);
      } catch {
        toast.error("Lỗi khi tải danh sách đơn hàng!");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleOpenDetail = (order) => {
    setSelectedOrder(order);
    setIsDetailOpen(true);
  };

  // 2. LOGIC LỌC TÌM KIẾM & TRẠNG THÁI
  const displayedOrders = useMemo(() => {
    let result = [...orders];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (o) =>
          o._id.toLowerCase().includes(q) ||
          (o.shipment?.tracking_number &&
            o.shipment.tracking_number.toLowerCase().includes(q)) ||
          o.delivery_address.receiver_name.toLowerCase().includes(q) ||
          o.delivery_address.receiver_phone.includes(q),
      );
    }

    if (statusFilter !== "all") {
      result = result.filter((o) => o.status === statusFilter);
    }

    if (paymentFilter !== "all") {
      result = result.filter((o) => o.payment.status === paymentFilter);
    }

    return result;
  }, [orders, searchQuery, statusFilter, paymentFilter]);

  // 3. XỬ LÝ PHÂN TRANG
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [prevFilters, setPrevFilters] = useState("");

  const currentFilters = `${searchQuery}-${statusFilter}-${paymentFilter}`;

  // 🛠️ FIX LỖI CASCADING RENDER
  if (currentFilters !== prevFilters) {
    setPrevFilters(currentFilters);
    setPage(0);
  }

  const handleChangePage = (event, newPage) => setPage(newPage);

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Cắt mảng để hiển thị theo trang
  const paginatedOrders = displayedOrders.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  // 4. UI Helpers
  const getStatusChip = (stt) => {
    switch (stt) {
      case "pending":
        return <Chip label="Chờ xác nhận" size="small" color="warning" />;
      case "processing":
        return <Chip label="Đang xử lý" size="small" color="info" />;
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
        return (
          <Chip
            label="Đã thanh toán"
            size="small"
            color="success"
            variant="outlined"
          />
        );
      case "pending":
        return (
          <Chip
            label="Chưa thanh toán"
            size="small"
            color="warning"
            variant="outlined"
          />
        );
      case "failed":
        return (
          <Chip
            label="Thất bại"
            size="small"
            color="error"
            variant="outlined"
          />
        );
      case "refunded":
        return (
          <Chip
            label="Đã hoàn tiền"
            size="small"
            color="default"
            variant="outlined"
          />
        );
      default:
        return <Chip label={stt} size="small" variant="outlined" />;
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  // 5. GIAO DIỆN HIỂN THỊ
  return (
    <Box sx={{ fontFamily: "system-ui, sans-serif" }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight="bold" color="text.primary">
          Quản lý Đơn hàng
        </Typography>
      </Box>

      {/* BỘ LỌC TÌM KIẾM */}
      <Paper
        elevation={0}
        sx={{
          p: 2,
          mb: 3,
          borderRadius: 0.5,
          border: "1px solid",
          borderColor: "grey.200",
          display: "flex",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <TextField
          size="small"
          placeholder="Tìm mã đơn, vận đơn, tên, sđt..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ flexGrow: 1, minWidth: 250 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />

        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Trạng thái đơn hàng</InputLabel>
          <Select
            value={statusFilter}
            label="Trạng thái đơn hàng"
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="all">Tất cả trạng thái</MenuItem>
            <MenuItem value="pending">Chờ xác nhận</MenuItem>
            <MenuItem value="processing">Đang chuẩn bị</MenuItem>
            <MenuItem value="shipped">Đang giao</MenuItem>
            <MenuItem value="delivered">Đã giao</MenuItem>
            <MenuItem value="cancelled">Đã hủy</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Thanh toán</InputLabel>
          <Select
            value={paymentFilter}
            label="Thanh toán"
            onChange={(e) => setPaymentFilter(e.target.value)}
          >
            <MenuItem value="all">Tất cả thanh toán</MenuItem>
            <MenuItem value="paid">Đã thanh toán</MenuItem>
            <MenuItem value="pending">Chưa thanh toán</MenuItem>
            <MenuItem value="failed">Thất bại</MenuItem>
            <MenuItem value="refunded">Đã hoàn tiền</MenuItem>
          </Select>
        </FormControl>
      </Paper>

      {/* BẢNG DANH SÁCH ĐƠN HÀNG */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ borderRadius: 0.5, border: "1px solid", borderColor: "grey.200" }}
      >
        <Table>
          <TableHead sx={{ bgcolor: "grey.50" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>
                Mã Đơn / Mã Vận Đơn
              </TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Khách hàng</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Tổng tiền</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Thanh toán</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Trạng thái</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Ngày đặt</TableCell>
              <TableCell sx={{ fontWeight: "bold", textAlign: "center" }}>
                Chi tiết
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {/* 🛠️ SỬA: Map theo mảng đã phân trang */}
            {paginatedOrders.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  align="center"
                  sx={{ py: 5, color: "text.secondary" }}
                >
                  Không tìm thấy đơn hàng nào.
                </TableCell>
              </TableRow>
            ) : (
              paginatedOrders.map((order) => (
                <TableRow key={order._id} hover>
                  <TableCell>
                    <Typography
                      variant="body2"
                      fontWeight="bold"
                      color="primary"
                    >
                      #{order._id.slice(-6).toUpperCase()}
                    </Typography>
                    {order.shipment?.tracking_number && (
                      <Typography variant="caption" color="text.secondary">
                        GHN: {order.shipment.tracking_number}
                      </Typography>
                    )}
                  </TableCell>

                  <TableCell>
                    <Typography variant="body2" fontWeight="bold">
                      {order.delivery_address.receiver_name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {order.delivery_address.receiver_phone}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Typography variant="body2" fontWeight="bold">
                      {order.total_amount.toLocaleString("vi-VN")} đ
                    </Typography>
                  </TableCell>

                  <TableCell>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 0.5,
                        alignItems: "flex-start",
                      }}
                    >
                      <Typography
                        variant="caption"
                        fontWeight="bold"
                        sx={{ textTransform: "uppercase" }}
                      >
                        {order.payment.method}
                      </Typography>
                      {getPaymentStatusChip(order.payment.status)}
                    </Box>
                  </TableCell>

                  <TableCell>{getStatusChip(order.status)}</TableCell>

                  <TableCell>
                    <Typography variant="body2">
                      {new Date(order.created_at).toLocaleDateString("vi-VN")}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(order.created_at).toLocaleTimeString("vi-VN")}
                    </Typography>
                  </TableCell>

                  <TableCell align="center">
                    <Tooltip title="Xem chi tiết">
                      <IconButton
                        color="info"
                        onClick={() => handleOpenDetail(order)}
                        size="small"
                      >
                        <Visibility fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* THANH PHÂN TRANG */}
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={displayedOrders.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelRowsPerPage="Số dòng mỗi trang:"
        labelDisplayedRows={({ from, to, count }) =>
          `${from}-${to} trên tổng số ${count}`
        }
      />

      {/* MODAL CHI TIẾT */}
      <OrderDetailDialog
        open={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        order={selectedOrder}
      />
    </Box>
  );
}
