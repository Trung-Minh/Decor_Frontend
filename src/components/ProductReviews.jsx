import { useState } from "react";
import {
  Box,
  Typography,
  Avatar,
  Button,
  Select,
  MenuItem,
  Divider,
  LinearProgress,
  Paper,
  TextField,
  CircularProgress,
} from "@mui/material";
import Rating from "@mui/material/Rating";
import SendIcon from "@mui/icons-material/Send";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ThumbUpOutlinedIcon from "@mui/icons-material/ThumbUpOutlined";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import { toast } from "react-toastify";

import { useAuthStore } from "../store/useAuthStore";
import { createReviewApi } from "../apis/review.api";

function ReviewCard({ review }) {
  const [helpfulCount, setHelpfulCount] = useState(0);
  const [hasVoted, setHasVoted] = useState(false);

  const handleHelpful = () => {
    if (!hasVoted) {
      setHelpfulCount((prev) => prev + 1);
      setHasVoted(true);
    }
  };

  const reviewerName =
    review.user_info?.username ||
    review.user_info?.fullname ||
    review.user_info?.full_name ||
    review.user_info?.name ||
    "Khách hàng";

  const avatarLetter = review.user_info?.avatar_url;

  return (
    <Box sx={{ py: 4 }}>
      <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
        <Avatar
          src={avatarLetter}
          sx={{
            bgcolor: "secondary.main",
            color: "text.primary",
            width: 48,
            height: 48,
          }}
        />

        <Box sx={{ flex: 1 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              mb: 0.5,
              flexWrap: "wrap",
            }}
          >
            <Typography variant="subtitle1" fontWeight="bold">
              {reviewerName}
            </Typography>
            {review.order_id && (
              <Box
                sx={{
                  px: 1.5,
                  py: 0.5,
                  bgcolor: "rgba(74, 107, 93, 0.1)",
                  color: "#4a6b5d",
                  borderRadius: 10,
                  fontSize: "0.75rem",
                  fontWeight: "bold",
                }}
              >
                Đã mua hàng
              </Box>
            )}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
            <Rating
              value={review.rating}
              size="small"
              readOnly
              sx={{ color: "#fbbf24" }}
            />
            <Typography variant="caption" color="text.secondary">
              {new Date(review.created_at).toLocaleDateString("vi-VN")}
            </Typography>
          </Box>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ lineHeight: 1.6 }}
          >
            {review.comment}
          </Typography>

          {/* 🛠️ BỔ SUNG: KHỐI HIỂN THỊ PHẢN HỒI TỪ NGƯỜI BÁN (SHOP REP) */}
          {review.shop_reply && (
            <Box
              sx={{
                mt: 2,
                p: 2,
                bgcolor: "#f8fafc",
                borderRadius: 2,
                borderLeft: "3px solid",
                borderColor: "primary.main",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mb: 0.5,
                }}
              >
                <Typography
                  variant="subtitle2"
                  fontWeight="bold"
                  color="primary.main"
                >
                  Phản Hồi Từ Người Bán
                </Typography>
                {review.shop_reply.replied_at && (
                  <Typography variant="caption" color="text.secondary">
                    {new Date(review.shop_reply.replied_at).toLocaleDateString(
                      "vi-VN",
                    )}
                  </Typography>
                )}
              </Box>
              <Typography variant="body2" color="text.primary">
                {review.shop_reply.comment}
              </Typography>
            </Box>
          )}

          <Button
            variant="text"
            size="small"
            onClick={handleHelpful}
            disabled={hasVoted}
            startIcon={hasVoted ? <ThumbUpIcon /> : <ThumbUpOutlinedIcon />}
            sx={{
              mt: 2,
              color: hasVoted ? "primary.main" : "text.secondary",
              textTransform: "none",
            }}
          >
            Hữu ích ({helpfulCount})
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export function ProductReviews({ product, reviewsData, onReviewSubmitted }) {
  const { isAuthenticated } = useAuthStore();

  const reviews = reviewsData?.reviews || [];
  const stats = reviewsData?.stats || {
    average: product.rating || 0,
    total: product.reviewCount || 0,
  };

  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [visibleReviews, setVisibleReviews] = useState(3);
  const [sortBy, setSortBy] = useState("recent");

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!newComment.trim())
      return toast.warning("Vui lòng nhập nội dung đánh giá!");

    setIsSubmitting(true);
    try {
      await createReviewApi({
        product_id: product.id,
        rating: newRating,
        comment: newComment,
      });
      toast.success("Đánh giá sản phẩm thành công!");
      setNewComment("");
      setNewRating(5);

      if (onReviewSubmitted) onReviewSubmitted();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Có lỗi xảy ra khi gửi đánh giá!",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const distribution = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: reviews.filter((r) => r.rating === stars).length,
  }));
  const maxCount = Math.max(...distribution.map((r) => r.count), 1);

  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === "recent")
      return new Date(b.created_at) - new Date(a.created_at);
    if (sortBy === "high") return b.rating - a.rating;
    if (sortBy === "low") return a.rating - b.rating;
    return 0;
  });

  return (
    <Paper variant="outlined" sx={{ p: { xs: 3, md: 5 }, borderRadius: 3 }}>
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 4 }}>
        Đánh giá của khách hàng
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 6,
          mb: 4,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: { xs: "center", md: "flex-start" },
            minWidth: 200,
          }}
        >
          <Typography
            sx={{ fontSize: "3.5rem", fontWeight: "bold", lineHeight: 1 }}
          >
            {stats.average.toFixed(1)}
          </Typography>
          <Rating
            value={stats.average}
            precision={0.5}
            readOnly
            size="large"
            sx={{ color: "#fbbf24", my: 1 }}
          />
          <Typography variant="body2" color="text.secondary">
            Dựa trên {stats.total} đánh giá
          </Typography>
        </Box>

        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 1 }}>
          {distribution.map(({ stars, count }) => (
            <Box
              key={stars}
              sx={{ display: "flex", alignItems: "center", gap: 2 }}
            >
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ minWidth: 45 }}
              >
                {stars} sao
              </Typography>
              <LinearProgress
                variant="determinate"
                value={(count / maxCount) * 100}
                sx={{
                  flex: 1,
                  height: 8,
                  borderRadius: 4,
                  bgcolor: "secondary.light",
                  "& .MuiLinearProgress-bar": { bgcolor: "#fbbf24" },
                }}
              />
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ minWidth: 30, textAlign: "right" }}
              >
                {count}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* FORM VIẾT ĐÁNH GIÁ */}
      {isAuthenticated && (
        <Box
          component="form"
          onSubmit={handleSubmitReview}
          sx={{ bgcolor: "grey.50", p: 3, borderRadius: 2, mb: 4 }}
        >
          <Typography fontWeight="bold" mb={1}>
            Viết đánh giá của bạn
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
            <Typography variant="body2">Chất lượng sản phẩm:</Typography>
            <Rating
              value={newRating}
              onChange={(e, newValue) => setNewRating(newValue || 5)}
              sx={{ color: "#fbbf24" }}
            />
          </Box>
          <TextField
            fullWidth
            multiline
            rows={3}
            placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm này..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            sx={{ mb: 2, bgcolor: "white" }}
          />
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            endIcon={
              isSubmitting ? <CircularProgress size={16} /> : <SendIcon />
            }
          >
            Gửi đánh giá
          </Button>
        </Box>
      )}

      <Divider sx={{ mb: 2 }} />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          mb: 2,
        }}
      >
        <Typography variant="body2" color="text.secondary">
          Hiển thị {Math.min(visibleReviews, sortedReviews.length)} /{" "}
          {sortedReviews.length} đánh giá
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Sắp xếp:
          </Typography>
          <Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            size="small"
            sx={{ minWidth: 140, height: 36 }}
          >
            <MenuItem value="recent">Mới nhất</MenuItem>
            <MenuItem value="high">Đánh giá cao</MenuItem>
            <MenuItem value="low">Đánh giá thấp</MenuItem>
          </Select>
        </Box>
      </Box>

      {/* DANH SÁCH ĐÁNH GIÁ */}
      {sortedReviews.length === 0 ? (
        <Typography color="text.secondary" sx={{ textAlign: "center", py: 4 }}>
          Chưa có đánh giá nào cho sản phẩm này.
        </Typography>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          {sortedReviews.slice(0, visibleReviews).map((review, index) => (
            <Box key={review._id}>
              <ReviewCard review={review} />
              {index < Math.min(visibleReviews, sortedReviews.length) - 1 && (
                <Divider />
              )}
            </Box>
          ))}
        </Box>
      )}

      {visibleReviews < sortedReviews.length && (
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button
            variant="outlined"
            onClick={() => setVisibleReviews((prev) => prev + 3)}
            endIcon={<KeyboardArrowDownIcon />}
            sx={{ px: 4, color: "text.primary", borderColor: "divider" }}
          >
            Xem thêm đánh giá
          </Button>
        </Box>
      )}
    </Paper>
  );
}
