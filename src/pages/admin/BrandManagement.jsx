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
  getBrandsApi,
  createBrandApi,
  updateBrandApi,
  deleteBrandApi,
} from "../../apis/brand.api";
import { useAuthStore } from "../../store/useAuthStore";
import BrandFormDialog from "../../components/BrandFormDialog";

export default function BrandManagement() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  // States Bộ lọc
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState(null);

  const currentUser = useAuthStore((state) => state.user);
  const canEdit =
    currentUser?.role === "admin" || currentUser?.role === "staff";

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        setLoading(true);
        const data = await getBrandsApi();
        setBrands(data || []);
      } catch {
        toast.error("Lỗi khi tải danh sách thương hiệu!");
      } finally {
        setLoading(false);
      }
    };

    fetchBrands();
  }, []);

  const handleDelete = async (id, name, itemCount) => {
    if (itemCount > 0) {
      Swal.fire({
        title: "Không thể xóa!",
        text: `Thương hiệu "${name}" đang có ${itemCount} sản phẩm liên kết. Vui lòng di chuyển hoặc xóa các sản phẩm thuộc thương hiệu này trước!`,
        icon: "warning",
        confirmButtonText: "Đã hiểu",
      });
      return;
    }

    const result = await Swal.fire({
      title: "Xác nhận xóa?",
      text: `Bạn có chắc chắn muốn đưa thương hiệu "${name}" vào thùng rác không?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Xóa",
      cancelButtonText: "Hủy",
    });

    if (result.isConfirmed) {
      try {
        await deleteBrandApi(id);
        toast.success("Đã xóa thương hiệu thành công!");
        setBrands((prev) =>
          prev.map((b) => (b._id === id ? { ...b, is_deleted: true } : b)),
        );
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Lỗi khi xóa thương hiệu!",
        );
      }
    }
  };

  const handleRestore = async (id, name) => {
    try {
      await updateBrandApi(id, { is_deleted: false });
      toast.success(`Đã khôi phục thương hiệu "${name}"!`);
      setBrands((prev) =>
        prev.map((b) => (b._id === id ? { ...b, is_deleted: false } : b)),
      );
    } catch {
      toast.error("Lỗi khôi phục thương hiệu!");
    }
  };

  const handleOpenAddForm = () => {
    setEditingBrand(null);
    setIsDialogOpen(true);
  };

  const handleOpenEditForm = (brand) => {
    setEditingBrand(brand);
    setIsDialogOpen(true);
  };

  const handleSubmitForm = async (formData) => {
    try {
      if (editingBrand) {
        await updateBrandApi(editingBrand._id, formData);
        toast.success("Cập nhật thương hiệu thành công!");
      } else {
        await createBrandApi(formData);
        toast.success("Thêm thương hiệu mới thành công!");
      }
      setIsDialogOpen(false);

      const data = await getBrandsApi();
      setBrands(data);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Có lỗi xảy ra khi lưu thương hiệu!",
      );
    }
  };

  const displayedBrands = useMemo(() => {
    let result = [...brands];

    if (searchQuery) {
      result = result.filter((b) =>
        b.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    if (statusFilter !== "all") {
      result = result.filter((b) => {
        if (statusFilter === "deleted") return b.is_deleted;
        if (statusFilter === "active") return !b.is_deleted;
        return true;
      });
    }

    return result;
  }, [brands, searchQuery, statusFilter]);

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
          Quản lý Thương hiệu
        </Typography>
        {canEdit && (
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleOpenAddForm}
            sx={{ borderRadius: 0.5, fontWeight: "bold" }}
          >
            Thêm thương hiệu mới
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
          placeholder="Tìm tên thương hiệu..."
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
              <TableCell sx={{ fontWeight: "bold" }}>Tên thương hiệu</TableCell>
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
            {displayedBrands.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  align="center"
                  sx={{ py: 5, color: "text.secondary" }}
                >
                  Không tìm thấy thương hiệu nào.
                </TableCell>
              </TableRow>
            ) : (
              displayedBrands.map((brand) => {
                const isDeleted = brand.is_deleted;

                return (
                  <TableRow
                    key={brand._id}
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
                        {brand.name}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {brand.description || "—"}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={`${brand.itemCount || 0} sản phẩm`}
                        size="small"
                        variant="outlined"
                        color={
                          brand.itemCount > 0 && !isDeleted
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
                                handleRestore(brand._id, brand.name)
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
                                onClick={() => handleOpenEditForm(brand)}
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
                                    brand._id,
                                    brand.name,
                                    brand.itemCount || 0,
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

      <BrandFormDialog
        key={
          editingBrand ? editingBrand._id : isDialogOpen ? "add-new" : "closed"
        }
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSubmit={handleSubmitForm}
        initialData={editingBrand}
      />
    </Box>
  );
}
