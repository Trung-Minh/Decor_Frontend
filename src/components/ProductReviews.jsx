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
} from "@mui/material";
import Rating from "@mui/material/Rating";
import ThumbUpOutlinedIcon from "@mui/icons-material/ThumbUpOutlined";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

// --- DỮ LIỆU MẪU ĐÁNH GIÁ ---
const mockReviews = [
  {
    id: 1,
    author: "Sarah M.",
    rating: 5,
    date: "2026-01-15",
    title: "Absolutely stunning piece!",
    content:
      "This vase exceeded my expectations. The craftsmanship is impeccable, and the color is even more beautiful in person. It's now the centerpiece of my living room.",
    helpful: 24,
    verified: true,
  },
  {
    id: 2,
    author: "Michael R.",
    rating: 4,
    date: "2026-01-10",
    title: "Great quality",
    content:
      "The quality is outstanding and the terracotta color is gorgeous. My only note is that it's slightly smaller than I imagined.",
    helpful: 18,
    verified: true,
  },
  {
    id: 3,
    author: "Emily L.",
    rating: 5,
    date: "2026-01-05",
    title: "Perfect addition",
    content:
      "I've been searching for the perfect vase to complete my living room, and this is it. Shipping was fast and packaging was excellent.",
    helpful: 31,
    verified: true,
  },
  {
    id: 4,
    author: "David K.",
    rating: 5,
    date: "2025-12-28",
    title: "A gift that impressed everyone",
    content:
      "Bought this as a housewarming gift for my sister, and she absolutely loves it. The quality really shows.",
    helpful: 12,
    verified: true,
  },
];

const mockRatingDistribution = [
  { stars: 5, count: 89 },
  { stars: 4, count: 28 },
  { stars: 3, count: 8 },
  { stars: 2, count: 2 },
  { stars: 1, count: 1 },
];

// --- COMPONENT THẺ ĐÁNH GIÁ ---
function ReviewCard({ review }) {
  const [helpfulCount, setHelpfulCount] = useState(review.helpful);
  const [hasVoted, setHasVoted] = useState(false);

  const handleHelpful = () => {
    if (!hasVoted) {
      setHelpfulCount((prev) => prev + 1);
      setHasVoted(true);
    }
  };

  return (
    <Box sx={{ py: 4 }}>
      <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
        <Avatar
          sx={{
            bgcolor: "secondary.main",
            color: "text.primary",
            width: 48,
            height: 48,
          }}
        >
          {review.author.charAt(0)}
        </Avatar>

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
              {review.author}
            </Typography>
            {review.verified && (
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
                Verified Purchase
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
              {review.date}
            </Typography>
          </Box>

          <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 1 }}>
            {review.title}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ lineHeight: 1.6 }}
          >
            {review.content}
          </Typography>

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
            Helpful ({helpfulCount})
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

// --- COMPONENT CHÍNH ---
export function ProductReviews({ product }) {
  const [visibleReviews, setVisibleReviews] = useState(3);
  const [sortBy, setSortBy] = useState("recent");

  const maxCount = Math.max(...mockRatingDistribution.map((r) => r.count));

  const sortedReviews = [...mockReviews].sort((a, b) => {
    if (sortBy === "helpful") return b.helpful - a.helpful;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  return (
    <Paper variant="outlined" sx={{ p: { xs: 3, md: 5 }, borderRadius: 3 }}>
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 4 }}>
        Customer Reviews
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 6,
          mb: 4,
        }}
      >
        {/* Điểm trung bình */}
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
            {product.rating.toFixed(1)}
          </Typography>
          <Rating
            value={product.rating}
            precision={0.5}
            readOnly
            size="large"
            sx={{ color: "#fbbf24", my: 1 }}
          />
          <Typography variant="body2" color="text.secondary">
            Based on {product.reviewCount} reviews
          </Typography>
        </Box>

        {/* Biểu đồ phân bổ sao */}
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 1 }}>
          {mockRatingDistribution
            .sort((a, b) => b.stars - a.stars)
            .map(({ stars, count }) => (
              <Box
                key={stars}
                sx={{ display: "flex", alignItems: "center", gap: 2 }}
              >
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ minWidth: 45 }}
                >
                  {stars} star
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={maxCount > 0 ? (count / maxCount) * 100 : 0}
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

      <Divider sx={{ mb: 2 }} />

      {/* Bộ lọc sắp xếp */}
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
          Showing {Math.min(visibleReviews, sortedReviews.length)} of{" "}
          {sortedReviews.length} reviews
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Sort by:
          </Typography>
          <Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            size="small"
            sx={{ minWidth: 140, height: 36 }}
          >
            <MenuItem value="recent">Most Recent</MenuItem>
            <MenuItem value="helpful">Most Helpful</MenuItem>
          </Select>
        </Box>
      </Box>

      {/* Danh sách bình luận */}
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        {sortedReviews.slice(0, visibleReviews).map((review, index) => (
          <Box key={review.id}>
            <ReviewCard review={review} />
            {index < Math.min(visibleReviews, sortedReviews.length) - 1 && (
              <Divider />
            )}
          </Box>
        ))}
      </Box>

      {/* Nút tải thêm */}
      {visibleReviews < sortedReviews.length && (
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button
            variant="outlined"
            onClick={() => setVisibleReviews((prev) => prev + 3)}
            endIcon={<KeyboardArrowDownIcon />}
            sx={{ px: 4, color: "text.primary", borderColor: "divider" }}
          >
            Show More Reviews
          </Button>
        </Box>
      )}
    </Paper>
  );
}
