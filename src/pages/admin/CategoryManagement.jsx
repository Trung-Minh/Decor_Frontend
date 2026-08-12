// client/src/pages/admin/CategoryManagement.jsx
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
  TablePagination,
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
  getCategoriesApi,
  createCategoryApi,
  updateCategoryApi,
  deleteCategoryApi,
} from "../../apis/category.api";
import { useAuthStore } from "../../store/useAuthStore";
import CategoryFormDialog from "../../components/CategoryFormDialog";

export default function CategoryManagement() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // States Bộ lọc
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const currentUser = useAuthStore((state) => state.user);
  const canEdit =
    currentUser?.role === "admin" || currentUser?.role === "staff";

  // 1. GỌI API LẤY DATA
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const data = await getCategoriesApi();
        setCategories(data || []);
      } catch {
        toast.error("Lỗi khi tải danh sách danh mục!");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // 2. LỌC VÀ TÌM KIẾM DATA BẰNG USEMEMO
  const displayedCategories = useMemo(() => {
    let result = [...categories];

    if (searchQuery) {
      result = result.filter((c) =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    if (statusFilter !== "all") {
      result = result.filter((c) => {
        if (statusFilter === "deleted") return c.is_deleted;
        if (statusFilter === "active") return !c.is_deleted;
        return true;
      });
    }

    return result;
  }, [categories, searchQuery, statusFilter]);

  // 3. XỬ LÝ PHÂN TRANG (Đặt dưới useMemo)
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [prevFilters, setPrevFilters] = useState("");

  const currentFilters = `${searchQuery}-${statusFilter}`;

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
  const paginatedCategories = displayedCategories.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  // 4. CÁC HÀM XỬ LÝ SỰ KIỆN
  const handleDelete = async (id, name, itemCount) => {
    if (itemCount > 0) {
      Swal.fire({
        title: "Không thể xóa!",
        text: `Danh mục "${name}" đang chứa ${itemCount} sản phẩm. Vui lòng di chuyển hoặc xóa các sản phẩm thuộc danh mục này trước!`,
        icon: "warning",
        confirmButtonText: "Đã hiểu",
      });
      return;
    }

    const result = await Swal.fire({
      title: "Xác nhận xóa?",
      text: `Bạn có chắc chắn muốn đưa danh mục "${name}" vào thùng rác không?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Xóa",
      cancelButtonText: "Hủy",
    });

    if (result.isConfirmed) {
      try {
        await deleteCategoryApi(id);
        toast.success("Đã xóa danh mục thành công!");
        setCategories((prev) =>
          prev.map((c) => (c._id === id ? { ...c, is_deleted: true } : c)),
        );
      } catch (error) {
        toast.error(error.response?.data?.message || "Lỗi khi xóa danh mục!");
      }
    }
  };

  const handleRestore = async (id, name) => {
    try {
      await updateCategoryApi(id, { is_deleted: false });
      toast.success(`Đã khôi phục danh mục "${name}"!`);
      setCategories((prev) =>
        prev.map((c) => (c._id === id ? { ...c, is_deleted: false } : c)),
      );
    } catch {
      toast.error("Lỗi khôi phục danh mục!");
    }
  };

  const handleOpenAddForm = () => {
    setEditingCategory(null);
    setIsDialogOpen(true);
  };

  const handleOpenEditForm = (category) => {
    setEditingCategory(category);
    setIsDialogOpen(true);
  };

  const handleSubmitForm = async (formData) => {
    try {
      if (editingCategory) {
        await updateCategoryApi(editingCategory._id, formData);
        toast.success("Cập nhật danh mục thành công!");
      } else {
        await createCategoryApi(formData);
        toast.success("Thêm danh mục mới thành công!");
      }
      setIsDialogOpen(false);

      const data = await getCategoriesApi();
      setCategories(data);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Có lỗi xảy ra khi lưu danh mục!",
      );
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
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h5" fontWeight="bold" color="text.primary">
          Quản lý Danh mục
        </Typography>
        {canEdit && (
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleOpenAddForm}
            sx={{ borderRadius: 0.5, fontWeight: "bold" }}
          >
            Thêm danh mục mới
          </Button>
        )}
      </Box>

      {/* BỘ LỌC TÌM KIẾM & TRẠNG THÁI */}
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
          placeholder="Tìm tên danh mục..."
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

        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Trạng thái</InputLabel>
          <Select
            value={statusFilter}
            label="Trạng thái"
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="all">Tất cả</MenuItem>
            <MenuItem value="active">Đang dùng</MenuItem>
            <MenuItem value="deleted">Đã xóa</MenuItem>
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
              <TableCell sx={{ fontWeight: "bold" }}>Tên danh mục</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Mô tả</TableCell>
              <TableCell sx={{ fontWeight: "bold", width: 140 }}>
                Số sản phẩm
              </TableCell>
              <TableCell sx={{ fontWeight: "bold", width: 140 }}>
                Trạng thái
              </TableCell>
              <TableCell
                sx={{ fontWeight: "bold", textAlign: "center", width: 120 }}
              >
                Thao tác
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedCategories.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  align="center"
                  sx={{ py: 5, color: "text.secondary" }}
                >
                  Không tìm thấy danh mục nào.
                </TableCell>
              </TableRow>
            ) : (
              paginatedCategories.map((category) => {
                const isDeleted = category.is_deleted;

                return (
                  <TableRow
                    key={category._id}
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
                        {category.name}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {category.description || "—"}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={`${category.itemCount || 0} sản phẩm`}
                        size="small"
                        variant="outlined"
                        color={
                          category.itemCount > 0 && !isDeleted
                            ? "primary"
                            : "default"
                        }
                      />
                    </TableCell>

                    <TableCell>
                      {isDeleted ? (
                        <Chip label="Đã xóa" size="small" color="default" />
                      ) : (
                        <Chip label="Đang dùng" size="small" color="success" />
                      )}
                    </TableCell>

                    <TableCell align="center">
                      {canEdit &&
                        (isDeleted ? (
                          <Tooltip title="Khôi phục">
                            <IconButton
                              color="success"
                              onClick={() =>
                                handleRestore(category._id, category.name)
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
                                onClick={() => handleOpenEditForm(category)}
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
                                  handleDelete(
                                    category._id,
                                    category.name,
                                    category.itemCount || 0,
                                  )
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

      {/* 🛠️ THANH PHÂN TRANG */}
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={displayedCategories.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelRowsPerPage="Số dòng mỗi trang:"
        labelDisplayedRows={({ from, to, count }) =>
          `${from}-${to} trên tổng số ${count}`
        }
      />

      <CategoryFormDialog
        key={
          editingCategory
            ? editingCategory._id
            : isDialogOpen
              ? "add-new"
              : "closed"
        }
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSubmit={handleSubmitForm}
        initialData={editingCategory}
      />
    </Box>
  );
}
