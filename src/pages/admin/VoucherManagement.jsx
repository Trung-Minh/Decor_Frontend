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
  Button,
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
} from "@mui/material";
import {
  Add,
  Edit,
  Delete,
  Search,
  RestoreFromTrash,
} from "@mui/icons-material";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

import {
  getAllVouchersAdminApi,
  createVoucherApi,
  updateVoucherApi,
  deleteVoucherApi,
} from "../../apis/voucher.api";
import { useAuthStore } from "../../store/useAuthStore";
import VoucherFormDialog from "../../components/VoucherFormDialog";

export default function VoucherManagement() {
  const [vouchers, setVouchers] = useState([]);
  const [loading, setLoading] = useState(true);

  // States cho Bộ lọc
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingVoucher, setEditingVoucher] = useState(null);

  const currentUser = useAuthStore((state) => state.user);
  const canEdit =
    currentUser?.role === "admin" || currentUser?.role === "staff";

  useEffect(() => {
    const fetchVouchers = async () => {
      try {
        setLoading(true);
        // Lấy toàn bộ voucher từ backend
        const data = await getAllVouchersAdminApi();
        setVouchers(data);
      } catch {
        toast.error("Lỗi khi tải danh sách Voucher!");
      } finally {
        setLoading(false);
      }
    };

    fetchVouchers();
  }, []);

  const handleDelete = async (id, code) => {
    const result = await Swal.fire({
      title: "Xác nhận xóa?",
      text: `Bạn có chắc chắn muốn đưa mã "${code}" vào thùng rác không?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Xóa",
      cancelButtonText: "Hủy",
    });

    if (result.isConfirmed) {
      try {
        await deleteVoucherApi(id);
        toast.success("Đã xóa Voucher thành công!");
        // Đánh dấu is_deleted: true thay vì xóa khỏi state
        setVouchers((prev) =>
          prev.map((v) => (v._id === id ? { ...v, is_deleted: true } : v)),
        );
      } catch (error) {
        toast.error(error.response?.data?.message || "Lỗi khi xóa Voucher!");
      }
    }
  };

  // API khôi phục Voucher (Giả định backend update is_deleted: false)
  const handleRestore = async (id, code) => {
    try {
      await updateVoucherApi(id, { is_deleted: false });
      toast.success(`Đã khôi phục mã "${code}"!`);
      setVouchers((prev) =>
        prev.map((v) => (v._id === id ? { ...v, is_deleted: false } : v)),
      );
    } catch {
      toast.error("Lỗi khôi phục Voucher!");
    }
  };

  const handleOpenAddForm = () => {
    setEditingVoucher(null);
    setIsDialogOpen(true);
  };

  const handleOpenEditForm = (voucher) => {
    setEditingVoucher(voucher);
    setIsDialogOpen(true);
  };

  const handleSubmitForm = async (formData) => {
    try {
      if (editingVoucher) {
        await updateVoucherApi(editingVoucher._id, formData);
        toast.success("Cập nhật Voucher thành công!");
      } else {
        await createVoucherApi(formData);
        toast.success("Thêm Voucher mới thành công!");
      }
      setIsDialogOpen(false);

      const data = await getAllVouchersAdminApi();
      setVouchers(data);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Có lỗi xảy ra khi lưu Voucher!",
      );
    }
  };

  // LOGIC LỌC V VÀ SẮP XẾP VOUCHERS
  const displayedVouchers = useMemo(() => {
    let result = [...vouchers];
    const now = new Date();

    // 1. Lọc theo tìm kiếm
    if (searchQuery) {
      result = result.filter((v) =>
        v.code.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // 2. Lọc theo Phân loại
    if (categoryFilter !== "all") {
      result = result.filter((v) => v.category === categoryFilter);
    }

    // 3. Lọc theo Trạng thái
    if (statusFilter !== "all") {
      result = result.filter((v) => {
        const isExpired = now > new Date(v.end_date);
        const isOutOfStock = v.usage_limit <= 0;
        const isDeleted = v.is_deleted;

        switch (statusFilter) {
          case "deleted":
            return isDeleted;
          case "expired":
            return !isDeleted && isExpired;
          case "out_of_stock":
            return !isDeleted && !isExpired && isOutOfStock;
          case "hidden":
            return !isDeleted && !isExpired && !isOutOfStock && !v.is_public;
          case "active":
            return !isDeleted && !isExpired && !isOutOfStock && v.is_public;
          default:
            return true;
        }
      });
    }

    // 4. Sắp xếp
    switch (sortBy) {
      case "newest":
        result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        break;
      case "usage_desc":
        result.sort((a, b) => b.usage_limit - a.usage_limit);
        break;
      case "usage_asc":
        result.sort((a, b) => a.usage_limit - b.usage_limit);
        break;
      case "discount_desc":
        result.sort((a, b) => {
          // Quy ước tỷ lệ ưu tiên: percent sẽ sắp xếp theo phần trăm, fixed theo số tiền
          if (a.discount_type === b.discount_type) {
            return b.discount_value - a.discount_value;
          }
          return 0; // Để mặc định nếu khác loại
        });
        break;
      default:
        break;
    }

    return result;
  }, [vouchers, searchQuery, categoryFilter, statusFilter, sortBy]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ fontFamily: "system-ui, sans-serif" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h5" fontWeight="bold" color="text.primary">
          Quản lý Voucher
        </Typography>
        {canEdit && (
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleOpenAddForm}
            sx={{ borderRadius: 0.5, fontWeight: "bold" }}
          >
            Thêm Voucher mới
          </Button>
        )}
      </Box>

      {/* BỘ LỌC VÀ TÌM KIẾM */}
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
          placeholder="Tìm theo mã Voucher..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ flexGrow: 1, minWidth: 200 }}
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

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Phân loại</InputLabel>
          <Select
            value={categoryFilter}
            label="Phân loại"
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <MenuItem value="all">Tất cả</MenuItem>
            <MenuItem value="order">Giảm giá đơn hàng</MenuItem>
            <MenuItem value="shipping">Miễn phí vận chuyển</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Trạng thái</InputLabel>
          <Select
            value={statusFilter}
            label="Trạng thái"
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="all">Tất cả</MenuItem>
            <MenuItem value="active">Đang dùng</MenuItem>
            <MenuItem value="hidden">Bị ẩn</MenuItem>
            <MenuItem value="out_of_stock">Hết lượt dùng</MenuItem>
            <MenuItem value="expired">Hết hạn</MenuItem>
            <MenuItem value="deleted">Đã xóa</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Sắp xếp theo</InputLabel>
          <Select
            value={sortBy}
            label="Sắp xếp theo"
            onChange={(e) => setSortBy(e.target.value)}
          >
            <MenuItem value="newest">Mới nhất</MenuItem>
            <MenuItem value="usage_desc">Lượt dùng: Nhiều nhất</MenuItem>
            <MenuItem value="usage_asc">Lượt dùng: Ít nhất</MenuItem>
            <MenuItem value="discount_desc">Mức giảm: Lớn nhất</MenuItem>
          </Select>
        </FormControl>
      </Paper>

      {/* BẢNG DANH SÁCH */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ borderRadius: 0.5, border: "1px solid", borderColor: "grey.200" }}
      >
        <Table>
          <TableHead sx={{ bgcolor: "grey.50" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>Mã Voucher</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Phân loại</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Mức giảm</TableCell>
              <TableCell sx={{ fontWeight: "bold", width: 100 }}>
                Lượt dùng
              </TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Hạn sử dụng</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Trạng thái</TableCell>
              <TableCell sx={{ fontWeight: "bold", textAlign: "center" }}>
                Thao tác
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {displayedVouchers.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  align="center"
                  sx={{ py: 5, color: "text.secondary" }}
                >
                  Không tìm thấy Voucher nào.
                </TableCell>
              </TableRow>
            ) : (
              displayedVouchers.map((voucher) => {
                const now = new Date();
                const isExpired = now > new Date(voucher.end_date);
                const isOutOfStock = voucher.usage_limit <= 0;
                const isDeleted = voucher.is_deleted;

                // Xác định trạng thái hiển thị
                let statusChip;
                if (isDeleted) {
                  statusChip = (
                    <Chip label="Đã xóa" size="small" color="default" />
                  );
                } else if (isExpired) {
                  statusChip = (
                    <Chip label="Hết hạn" size="small" color="error" />
                  );
                } else if (isOutOfStock) {
                  statusChip = (
                    <Chip label="Hết lượt" size="small" color="error" />
                  );
                } else if (!voucher.is_public) {
                  statusChip = (
                    <Chip label="Bị ẩn" size="small" color="warning" />
                  );
                } else {
                  statusChip = (
                    <Chip label="Đang dùng" size="small" color="success" />
                  );
                }

                return (
                  <TableRow
                    key={voucher._id}
                    hover
                    sx={{ opacity: isDeleted ? 0.6 : 1 }}
                  >
                    <TableCell>
                      <Typography
                        variant="body2"
                        fontWeight="bold"
                        color={isDeleted ? "text.secondary" : "primary"}
                        sx={{
                          textDecoration: isDeleted ? "line-through" : "none",
                        }}
                      >
                        {voucher.code}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Đơn tối thiểu:{" "}
                        {voucher.min_order_amount?.toLocaleString("vi-VN")} đ
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={
                          voucher.category === "shipping"
                            ? "Freeship"
                            : "Đơn hàng"
                        }
                        size="small"
                        color={
                          voucher.category === "shipping" && !isDeleted
                            ? "success"
                            : "default"
                        }
                        variant="outlined"
                      />
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2" fontWeight="bold">
                        {voucher.discount_type === "percent"
                          ? `${voucher.discount_value}%`
                          : `${voucher.discount_value?.toLocaleString("vi-VN")} đ`}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography
                        variant="body2"
                        color={
                          isOutOfStock && !isDeleted
                            ? "error.main"
                            : "text.primary"
                        }
                        fontWeight={
                          isOutOfStock && !isDeleted ? "bold" : "normal"
                        }
                      >
                        {voucher.usage_limit}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2">
                        {new Date(voucher.start_date).toLocaleDateString(
                          "vi-VN",
                        )}{" "}
                        -{" "}
                        {new Date(voucher.end_date).toLocaleDateString("vi-VN")}
                      </Typography>
                    </TableCell>

                    <TableCell>{statusChip}</TableCell>

                    <TableCell align="center">
                      {canEdit &&
                        (isDeleted ? (
                          <Tooltip title="Khôi phục">
                            <IconButton
                              color="success"
                              onClick={() =>
                                handleRestore(voucher._id, voucher.code)
                              }
                              size="small"
                            >
                              <RestoreFromTrash fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        ) : (
                          <>
                            <Tooltip title="Chỉnh sửa">
                              <IconButton
                                color="info"
                                onClick={() => handleOpenEditForm(voucher)}
                                size="small"
                                sx={{ mr: 1 }}
                              >
                                <Edit fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Xóa">
                              <IconButton
                                color="error"
                                onClick={() =>
                                  handleDelete(voucher._id, voucher.code)
                                }
                                size="small"
                              >
                                <Delete fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </>
                        ))}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <VoucherFormDialog
        key={
          editingVoucher
            ? editingVoucher._id
            : isDialogOpen
              ? "add-new"
              : "closed"
        }
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSubmit={handleSubmitForm}
        initialData={editingVoucher}
      />
    </Box>
  );
}
