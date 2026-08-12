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
  Tooltip,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Rating,
  Avatar,
  TablePagination, // Đã thêm
} from "@mui/material";
import { Delete, Search, Reply, Edit } from "@mui/icons-material";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

import {
  getAllReviewsAdminApi,
  deleteReviewAdminApi,
  replyReviewAdminApi,
} from "../../apis/review.api";
import { useAuthStore } from "../../store/useAuthStore";
import ReviewReplyDialog from "../../components/ReviewReplyDialog";

export default function ReviewManagement() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // States Bộ lọc
  const [searchQuery, setSearchQuery] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedReview, setSelectedReview] = useState(null);

  const currentUser = useAuthStore((state) => state.user);
  const canEdit =
    currentUser?.role === "admin" || currentUser?.role === "staff";

  // 1. LẤY DỮ LIỆU ĐÁNH GIÁ
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        const data = await getAllReviewsAdminApi();
        setReviews(data || []);
      } catch {
        toast.error("Lỗi khi tải danh sách đánh giá!");
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Xác nhận xóa?",
      text: "Đánh giá vi phạm này sẽ bị xóa vĩnh viễn!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Xóa ngay",
      cancelButtonText: "Hủy",
    });

    if (result.isConfirmed) {
      try {
        await deleteReviewAdminApi(id);
        toast.success("Đã xóa đánh giá thành công!");
        setReviews((prev) => prev.filter((r) => r._id !== id));
      } catch (error) {
        toast.error(error.response?.data?.message || "Lỗi khi xóa đánh giá!");
      }
    }
  };

  const handleOpenReplyForm = (review) => {
    setSelectedReview(review);
    setIsDialogOpen(true);
  };

  const handleSubmitReply = async (replyText) => {
    try {
      await replyReviewAdminApi(selectedReview._id, {
        reply_comment: replyText,
      });
      toast.success("Gửi phản hồi thành công!");
      setIsDialogOpen(false);

      const data = await getAllReviewsAdminApi();
      setReviews(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Lỗi khi phản hồi!");
    }
  };

  // 2. LOGIC LỌC TÌM KIẾM
  const displayedReviews = useMemo(() => {
    let result = [...reviews];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          r.comment.toLowerCase().includes(q) ||
          r.product_info?.name?.toLowerCase().includes(q) ||
          r.user_info?.fullname?.toLowerCase().includes(q),
      );
    }

    if (ratingFilter !== "all") {
      result = result.filter((r) => r.rating === Number(ratingFilter));
    }

    if (statusFilter !== "all") {
      result = result.filter((r) => {
        if (statusFilter === "replied") return r.shop_reply !== null;
        if (statusFilter === "unreplied") return r.shop_reply === null;
        return true;
      });
    }

    return result;
  }, [reviews, searchQuery, ratingFilter, statusFilter]);

  // 3. XỬ LÝ PHÂN TRANG
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [prevFilters, setPrevFilters] = useState("");

  const currentFilters = `${searchQuery}-${ratingFilter}-${statusFilter}`;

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

  // Cắt mảng hiển thị theo trang
  const paginatedReviews = displayedReviews.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  // 4. GIAO DIỆN HIỂN THỊ
  return (
    <Box sx={{ fontFamily: "system-ui, sans-serif" }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight="bold" color="text.primary">
          Quản lý Đánh giá Khách hàng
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
          placeholder="Tìm theo SP, Tên KH, Nội dung..."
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

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Số sao</InputLabel>
          <Select
            value={ratingFilter}
            label="Số sao"
            onChange={(e) => setRatingFilter(e.target.value)}
          >
            <MenuItem value="all">Tất cả số sao</MenuItem>
            <MenuItem value="5">5 Sao</MenuItem>
            <MenuItem value="4">4 Sao</MenuItem>
            <MenuItem value="3">3 Sao</MenuItem>
            <MenuItem value="2">2 Sao</MenuItem>
            <MenuItem value="1">1 Sao</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Trạng thái</InputLabel>
          <Select
            value={statusFilter}
            label="Trạng thái"
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="all">Tất cả trạng thái</MenuItem>
            <MenuItem value="unreplied">Chưa phản hồi</MenuItem>
            <MenuItem value="replied">Đã phản hồi</MenuItem>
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
              <TableCell sx={{ fontWeight: "bold", width: 200 }}>
                Sản phẩm
              </TableCell>
              <TableCell sx={{ fontWeight: "bold", width: 180 }}>
                Khách hàng
              </TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>
                Nội dung Đánh giá & Phản hồi
              </TableCell>
              <TableCell
                sx={{ fontWeight: "bold", textAlign: "center", width: 120 }}
              >
                Thao tác
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {/* 🛠️ SỬA: Map theo mảng đã phân trang */}
            {paginatedReviews.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  align="center"
                  sx={{ py: 5, color: "text.secondary" }}
                >
                  Chưa có đánh giá nào.
                </TableCell>
              </TableRow>
            ) : (
              paginatedReviews.map((review) => (
                <TableRow key={review._id} hover>
                  {/* CỘT SẢN PHẨM */}
                  <TableCell>
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
                    >
                      <Avatar
                        variant="rounded"
                        src={
                          review.product_info?.images?.find(
                            (img) => img.is_thumbnail,
                          )?.image_url ||
                          review.product_info?.images?.[0]?.image_url
                        }
                        sx={{ width: 50, height: 50, border: "1px solid #eee" }}
                      />
                      <Typography
                        variant="body2"
                        fontWeight="bold"
                        sx={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                        }}
                      >
                        {review.product_info?.name || "Sản phẩm đã xóa"}
                      </Typography>
                    </Box>
                  </TableCell>

                  {/* CỘT KHÁCH HÀNG */}
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Avatar
                        src={review.user_info?.avatar_url}
                        sx={{ width: 32, height: 32 }}
                      />
                      <Box>
                        <Typography variant="body2" fontWeight="bold">
                          {review.user_info?.fullname ||
                            review.user_info?.username ||
                            "Ẩn danh"}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {new Date(review.created_at).toLocaleDateString(
                            "vi-VN",
                          )}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>

                  {/* CỘT ĐÁNH GIÁ & PHẢN HỒI */}
                  <TableCell>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 0.5,
                      }}
                    >
                      <Rating value={review.rating} readOnly size="small" />
                      <Typography variant="body2">{review.comment}</Typography>

                      {/* Hiển thị phản hồi của Shop nếu có */}
                      {review.shop_reply && (
                        <Box
                          sx={{
                            mt: 1,
                            p: 1.5,
                            bgcolor: "grey.100",
                            borderRadius: 1,
                            borderLeft: "3px solid",
                            borderColor: "primary.main",
                          }}
                        >
                          <Typography
                            variant="caption"
                            fontWeight="bold"
                            color="primary"
                          >
                            ↳ Shop phản hồi:
                          </Typography>
                          <Typography variant="body2" sx={{ mt: 0.5 }}>
                            {review.shop_reply.comment}
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  </TableCell>

                  {/* CỘT THAO TÁC */}
                  <TableCell align="center">
                    {canEdit && (
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          gap: 1,
                        }}
                      >
                        <Tooltip
                          title={
                            review.shop_reply ? "Sửa phản hồi" : "Phản hồi"
                          }
                        >
                          <IconButton
                            color={review.shop_reply ? "info" : "success"}
                            onClick={() => handleOpenReplyForm(review)}
                            size="small"
                          >
                            {review.shop_reply ? (
                              <Edit fontSize="small" />
                            ) : (
                              <Reply fontSize="small" />
                            )}
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Xóa đánh giá">
                          <IconButton
                            color="error"
                            onClick={() => handleDelete(review._id)}
                            size="small"
                          >
                            <Delete fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* 🛠️ THANH PHÂN TRANG */}
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={displayedReviews.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelRowsPerPage="Số dòng mỗi trang:"
        labelDisplayedRows={({ from, to, count }) =>
          `${from}-${to} trên tổng số ${count}`
        }
      />

      <ReviewReplyDialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSubmit={handleSubmitReply}
        reviewData={selectedReview}
      />
    </Box>
  );
}
