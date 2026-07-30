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
  getPromotionsApi,
  createPromotionApi,
  updatePromotionApi,
  deletePromotionApi,
} from "../../apis/promotion.api";
import { getCategoriesApi } from "../../apis/category.api";
import { useAuthStore } from "../../store/useAuthStore";
import PromotionFormDialog from "../../components/PromotionFormDialog";

export default function PromotionManagement() {
  const [promotions, setPromotions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // States cho Bộ lọc
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPromotion, setEditingPromotion] = useState(null);

  const currentUser = useAuthStore((state) => state.user);
  const canEdit =
    currentUser?.role === "admin" || currentUser?.role === "staff";

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        const [promosData, catsData] = await Promise.all([
          getPromotionsApi(),
          getCategoriesApi(),
        ]);
        setPromotions(promosData.data || promosData);
        setCategories(catsData || []);
      } catch {
        toast.error("Lỗi khi tải dữ liệu Khuyến mãi!");
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  const getCategoryName = (id) => {
    if (!id) return "Tất cả danh mục";
    const cat = categories.find((c) => c._id === id);
    return cat ? cat.name : "Không xác định";
  };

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
        await deletePromotionApi(id);
        toast.success("Đã xóa Khuyến mãi thành công!");
        setPromotions((prev) =>
          prev.map((p) => (p._id === id ? { ...p, is_deleted: true } : p)),
        );
      } catch (error) {
        toast.error(error.response?.data?.message || "Lỗi khi xóa!");
      }
    }
  };

  const handleRestore = async (id, code) => {
    try {
      await updatePromotionApi(id, { is_deleted: false });
      toast.success(`Đã khôi phục mã "${code}"!`);
      setPromotions((prev) =>
        prev.map((p) => (p._id === id ? { ...p, is_deleted: false } : p)),
      );
    } catch {
      toast.error("Lỗi khôi phục Khuyến mãi!");
    }
  };

  const handleOpenAddForm = () => {
    setEditingPromotion(null);
    setIsDialogOpen(true);
  };

  const handleOpenEditForm = (promotion) => {
    setEditingPromotion(promotion);
    setIsDialogOpen(true);
  };

  const handleSubmitForm = async (formData) => {
    try {
      if (editingPromotion) {
        await updatePromotionApi(editingPromotion._id, formData);
        toast.success("Cập nhật thành công!");
      } else {
        await createPromotionApi(formData);
        toast.success("Thêm mới thành công!");
      }
      setIsDialogOpen(false);

      const promosData = await getPromotionsApi();
      setPromotions(promosData.data || promosData);
    } catch (error) {
      toast.error(error.response?.data?.message || "Có lỗi xảy ra!");
    }
  };

  // LOGIC LỌC VÀ SẮP XẾP
  const displayedPromotions = useMemo(() => {
    let result = [...promotions];
    const now = new Date();

    if (searchQuery) {
      result = result.filter((p) =>
        p.code.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    if (categoryFilter !== "all") {
      result = result.filter((p) => {
        if (categoryFilter === "none") return !p.applicable_category_id;
        return p.applicable_category_id === categoryFilter;
      });
    }

    if (statusFilter !== "all") {
      result = result.filter((p) => {
        const isExpired = now > new Date(p.end_date);
        const isDeleted = p.is_deleted;

        switch (statusFilter) {
          case "deleted":
            return isDeleted;
          case "expired":
            return !isDeleted && isExpired;
          case "active":
            return !isDeleted && !isExpired;
          default:
            return true;
        }
      });
    }

    switch (sortBy) {
      case "newest":
        result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        break;
      case "discount_desc":
        result.sort((a, b) => {
          if (a.discount_type === b.discount_type) {
            return b.discount_value - a.discount_value;
          }
          return 0;
        });
        break;
      default:
        break;
    }

    return result;
  }, [promotions, searchQuery, categoryFilter, statusFilter, sortBy]);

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
          Quản lý Khuyến mãi Sản phẩm
        </Typography>
        {canEdit && (
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleOpenAddForm}
            sx={{ borderRadius: 0.5, fontWeight: "bold" }}
          >
            Thêm Khuyến mãi
          </Button>
        )}
      </Box>

      {/* BỘ LỌC */}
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
          placeholder="Tìm theo mã code..."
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

        <FormControl size="small" sx={{ minWidth: 200 }}>
          <InputLabel>Danh mục áp dụng</InputLabel>
          <Select
            value={categoryFilter}
            label="Danh mục áp dụng"
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <MenuItem value="all">Tất cả</MenuItem>
            <MenuItem value="none">Áp dụng mọi danh mục</MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat._id} value={cat._id}>
                {cat.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Trạng thái</InputLabel>
          <Select
            value={statusFilter}
            label="Trạng thái"
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="all">Tất cả</MenuItem>
            <MenuItem value="active">Đang chạy</MenuItem>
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
            <MenuItem value="discount_desc">Mức giảm: Lớn nhất</MenuItem>
          </Select>
        </FormControl>
      </Paper>

      {/* BẢNG */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ borderRadius: 0.5, border: "1px solid", borderColor: "grey.200" }}
      >
        <Table>
          <TableHead sx={{ bgcolor: "grey.50" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>Mã Code</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Mức giảm</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>
                Danh mục áp dụng
              </TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Hạn sử dụng</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Trạng thái</TableCell>
              <TableCell sx={{ fontWeight: "bold", textAlign: "center" }}>
                Thao tác
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {displayedPromotions.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                  sx={{ py: 5, color: "text.secondary" }}
                >
                  Không tìm thấy dữ liệu.
                </TableCell>
              </TableRow>
            ) : (
              displayedPromotions.map((promo) => {
                const now = new Date();
                const isExpired = now > new Date(promo.end_date);
                const isDeleted = promo.is_deleted;

                let statusChip;
                if (isDeleted) {
                  statusChip = (
                    <Chip label="Đã xóa" size="small" color="default" />
                  );
                } else if (isExpired) {
                  statusChip = (
                    <Chip label="Hết hạn" size="small" color="error" />
                  );
                } else {
                  statusChip = (
                    <Chip label="Đang chạy" size="small" color="success" />
                  );
                }

                return (
                  <TableRow
                    key={promo._id}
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
                        {promo.code}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2" fontWeight="bold">
                        {promo.discount_type === "percent"
                          ? `${promo.discount_value}%`
                          : `${promo.discount_value?.toLocaleString("vi-VN")} đ`}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={getCategoryName(promo.applicable_category_id)}
                        size="small"
                        variant={
                          promo.applicable_category_id ? "filled" : "outlined"
                        }
                        color={
                          promo.applicable_category_id ? "info" : "default"
                        }
                      />
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2">
                        {new Date(promo.start_date).toLocaleDateString("vi-VN")}{" "}
                        - {new Date(promo.end_date).toLocaleDateString("vi-VN")}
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
                                handleRestore(promo._id, promo.code)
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
                                onClick={() => handleOpenEditForm(promo)}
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
                                  handleDelete(promo._id, promo.code)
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

      <PromotionFormDialog
        key={
          editingPromotion
            ? editingPromotion._id
            : isDialogOpen
              ? "add-new"
              : "closed"
        }
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSubmit={handleSubmitForm}
        initialData={editingPromotion}
      />
    </Box>
  );
}
