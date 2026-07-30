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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  InputAdornment,
} from "@mui/material";
import {
  Add,
  Edit,
  Delete,
  Search,
  Visibility,
  RestoreFromTrash,
} from "@mui/icons-material";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

import {
  getProductsApi,
  deleteProductApi,
  createProductApi,
  updateProductApi,
  restoreProductApi,
} from "../../apis/product.api";
import { useAuthStore } from "../../store/useAuthStore";
import ProductFormDialog from "../../components/ProductFormDialog";

export default function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("active");

  // States cho Bộ lọc & Sắp xếp
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // States cho Form Dialog
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const currentUser = useAuthStore((state) => state.user);

  const canEdit =
    currentUser?.role === "admin" || currentUser?.role === "staff";

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      try {
        const data = await getProductsApi({ status: "all" });
        if (isMounted) {
          setProducts(data);
        }
      } catch {
        toast.error("Lỗi khi tải danh sách sản phẩm!");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleDelete = async (id, name) => {
    const result = await Swal.fire({
      title: "Xác nhận xóa?",
      text: `Bạn có chắc chắn muốn đưa sản phẩm "${name}" vào thùng rác không?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Xóa",
      cancelButtonText: "Hủy",
    });

    if (result.isConfirmed) {
      try {
        await deleteProductApi(id);
        toast.success("Đã xóa sản phẩm thành công!");
        // 🛠️ Đánh dấu is_deleted: true thay vì xóa hẳn khỏi mảng
        setProducts((prev) =>
          prev.map((p) => (p._id === id ? { ...p, is_deleted: true } : p)),
        );
      } catch (error) {
        toast.error(error.response?.data?.message || "Lỗi khi xóa sản phẩm!");
      }
    }
  };

  const handleRestore = async (id, name) => {
    try {
      await restoreProductApi(id);
      toast.success(`Đã khôi phục ${name}!`);
      // 🛠️ Đánh dấu is_deleted: false
      setProducts((prev) =>
        prev.map((p) => (p._id === id ? { ...p, is_deleted: false } : p)),
      );
    } catch {
      toast.error("Lỗi khôi phục sản phẩm!");
    }
  };

  const handleOpenAddForm = () => {
    setEditingProduct(null);
    setIsDialogOpen(true);
  };

  const handleOpenEditForm = (product) => {
    setEditingProduct(product);
    setIsDialogOpen(true);
  };

  const handleSubmitForm = async (formData) => {
    try {
      if (editingProduct) {
        await updateProductApi(editingProduct._id, formData);
        toast.success("Cập nhật sản phẩm thành công!");
      } else {
        await createProductApi(formData);
        toast.success("Thêm sản phẩm mới thành công!");
      }
      setIsDialogOpen(false);

      const data = await getProductsApi({ status: "all" });
      setProducts(data);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Có lỗi xảy ra khi lưu sản phẩm!",
      );
    }
  };

  const handleViewProduct = (id) => {
    window.open(`/productDetail?id=${id}`, "_blank");
  };

  const uniqueCategories = useMemo(() => {
    const categories = products.map((p) => p.category?.name).filter(Boolean);
    return [...new Set(categories)];
  }, [products]);

  // LOGIC LỌC VÀ SẮP XẾP
  const displayedProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery)
      result = result.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    if (categoryFilter !== "all")
      result = result.filter((p) => p.category?.name === categoryFilter);

    // 🛠️ Lọc chính xác theo trạng thái
    if (statusFilter === "active") result = result.filter((p) => !p.is_deleted);
    if (statusFilter === "deleted") result = result.filter((p) => p.is_deleted);

    switch (sortBy) {
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "stock_asc":
        result.sort((a, b) => a.stock_quantity - b.stock_quantity);
        break;
      case "stock_desc":
        result.sort((a, b) => b.stock_quantity - a.stock_quantity);
        break;
      default:
        break;
    }
    return result;
  }, [products, searchQuery, categoryFilter, sortBy, statusFilter]);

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
          Quản lý Sản phẩm
        </Typography>
        {canEdit && (
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleOpenAddForm}
            sx={{ borderRadius: 0.5, fontWeight: "bold" }}
          >
            Thêm sản phẩm mới
          </Button>
        )}
      </Box>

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
          placeholder="Tìm tên sản phẩm..."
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
            <MenuItem value="active">Đang bán</MenuItem>
            <MenuItem value="deleted">Đã xóa</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Phân loại</InputLabel>
          <Select
            value={categoryFilter}
            label="Phân loại"
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <MenuItem value="all">Tất cả danh mục</MenuItem>
            {uniqueCategories.map((cat, index) => (
              <MenuItem key={index} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Sắp xếp theo</InputLabel>
          <Select
            value={sortBy}
            label="Sắp xếp theo"
            onChange={(e) => setSortBy(e.target.value)}
          >
            <MenuItem value="newest">Mới nhất</MenuItem>
            <MenuItem value="price_asc">Giá: Thấp đến Cao</MenuItem>
            <MenuItem value="price_desc">Giá: Cao đến Thấp</MenuItem>
            <MenuItem value="stock_desc">Tồn kho: Nhiều nhất</MenuItem>
            <MenuItem value="stock_asc">Tồn kho: Ít nhất</MenuItem>
          </Select>
        </FormControl>
      </Paper>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ borderRadius: 0.5, border: "1px solid", borderColor: "grey.200" }}
      >
        <Table>
          <TableHead sx={{ bgcolor: "grey.50" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold", width: 80 }}>Hình</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Tên sản phẩm</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Phân loại</TableCell>
              <TableCell sx={{ fontWeight: "bold", width: 100 }}>
                Tồn kho
              </TableCell>
              <TableCell sx={{ fontWeight: "bold", width: 130 }}>
                Giá bán
              </TableCell>
              <TableCell
                sx={{ fontWeight: "bold", textAlign: "center", width: 160 }}
              >
                Thao tác
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {displayedProducts.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                  sx={{ py: 5, color: "text.secondary" }}
                >
                  Không tìm thấy sản phẩm nào.
                </TableCell>
              </TableRow>
            ) : (
              displayedProducts.map((product) => {
                const thumbImage =
                  product.images?.find((img) => img.is_thumbnail)?.image_url ||
                  product.images?.[0]?.image_url ||
                  "/placeholder.jpg";

                return (
                  <TableRow
                    key={product._id}
                    hover
                    sx={{ opacity: product.is_deleted ? 0.6 : 1 }}
                  >
                    <TableCell>
                      <Box
                        sx={{
                          width: 50,
                          height: 50,
                          borderRadius: 0.5,
                          overflow: "hidden",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          border: "1px solid #eee",
                        }}
                      >
                        <img
                          src={thumbImage}
                          alt={product.name}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            filter: product.is_deleted
                              ? "grayscale(100%)"
                              : "none",
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography
                        variant="body2"
                        fontWeight="600"
                        sx={{
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {product.name}{" "}
                        {product.is_deleted && (
                          <Chip
                            label="Đã xóa"
                            size="small"
                            color="error"
                            sx={{ height: 18, fontSize: "0.65rem", ml: 1 }}
                          />
                        )}
                      </Typography>
                      {product.brand?.name && (
                        <Typography variant="caption" color="text.secondary">
                          Thương hiệu: {product.brand.name}
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={product.category?.name || "Chưa phân loại"}
                        size="small"
                        variant="outlined"
                        color="primary"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography
                        variant="body2"
                        color={
                          product.stock_quantity > 10
                            ? "success.main"
                            : "error.main"
                        }
                        fontWeight="bold"
                      >
                        {product.stock_quantity}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography
                        variant="body2"
                        fontWeight="bold"
                        color="primary.main"
                      >
                        {product.price?.toLocaleString("vi-VN")} đ
                      </Typography>
                      {product.originalPrice > product.price && (
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ textDecoration: "line-through" }}
                        >
                          {product.originalPrice?.toLocaleString("vi-VN")} đ
                        </Typography>
                      )}
                    </TableCell>

                    {/* CỘT THAO TÁC */}
                    <TableCell align="center">
                      {!product.is_deleted && (
                        <Tooltip title="Xem chi tiết trên Web">
                          <IconButton
                            color="default"
                            size="small"
                            sx={{ mr: 1 }}
                            onClick={() => handleViewProduct(product._id)}
                          >
                            <Visibility fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}

                      {canEdit &&
                        (product.is_deleted ? (
                          <Tooltip title="Khôi phục sản phẩm">
                            <IconButton
                              color="success"
                              onClick={() =>
                                handleRestore(product._id, product.name)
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
                                onClick={() => handleOpenEditForm(product)}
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
                                  handleDelete(product._id, product.name)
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

      <ProductFormDialog
        key={
          editingProduct
            ? editingProduct._id
            : isDialogOpen
              ? "add-new"
              : "closed"
        }
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSubmit={handleSubmitForm}
        initialData={editingProduct}
      />
    </Box>
  );
}
