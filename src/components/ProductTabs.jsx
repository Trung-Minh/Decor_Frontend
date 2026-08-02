// client/src/components/ProductTabs.jsx
import { Box, Tabs, Tab, Paper, Typography } from "@mui/material";
import { ProductReviews } from "./ProductReviews";

export function ProductTabs({
  product,
  tabValue,
  setTabValue,
  reviewsData,
  onReviewSubmitted,
}) {
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const formattedDescription = product?.description
    ? product.description.replace(/&nbsp;/g, " ")
    : "";

  return (
    <>
      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 4 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          sx={{
            "& .MuiTab-root": {
              fontSize: "1rem",
              textTransform: "none",
              fontWeight: "bold",
            },
          }}
        >
          <Tab label="Chi tiết" value="description" />
          <Tab label={`Reviews (${product.reviewCount})`} value="reviews" />
          <Tab label="Giao hàng & Hoàn trả" value="shipping" />
        </Tabs>
      </Box>

      <Box sx={{ display: tabValue === "description" ? "block" : "none" }}>
        <Paper variant="outlined" sx={{ p: { xs: 3, md: 5 }, borderRadius: 1 }}>
          <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
            Chi tiết sản phẩm
          </Typography>
          <Box
            dangerouslySetInnerHTML={{ __html: formattedDescription }}
            sx={{
              width: "100%",
              maxWidth: "100%",
              lineHeight: 1.7,
              "& p": {
                mb: 1.5,
                lineHeight: 1.7,
              },
              "& img": {
                maxWidth: "100%",
                height: "auto",
                borderRadius: 1,
                my: 1,
              },
              "& table": { maxWidth: "100%", borderCollapse: "collapse" },
            }}
          />
        </Paper>
      </Box>

      <Box sx={{ display: tabValue === "reviews" ? "block" : "none" }}>
        <ProductReviews
          product={product}
          reviewsData={reviewsData}
          onReviewSubmitted={onReviewSubmitted}
        />
      </Box>

      <Box sx={{ display: tabValue === "shipping" ? "block" : "none" }}>
        <Paper variant="outlined" sx={{ p: { xs: 3, md: 5 }, borderRadius: 1 }}>
          <Typography variant="h5" fontWeight="bold" sx={{ mb: 4 }}>
            Giao hàng & Hoàn trả
          </Typography>
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
            Thông tin giao hàng
          </Typography>
          <Box
            component="ul"
            sx={{ color: "text.secondary", pl: 3, mb: 4, "& li": { mb: 1 } }}
          >
            <li>Miễn phí vận chuyển tiêu chuẩn cho đơn hàng trên 1.000.000đ</li>
            <li>Vận chuyển tiêu chuẩn (3-5 ngày làm việc): 30.000đ</li>
            <li>Giao hàng hỏa tốc (1-2 ngày làm việc): Liên hệ GHN</li>
          </Box>
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
            Chính sách hoàn trả
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph="true">
            Chúng tôi cung cấp chính sách hoàn trả trong vòng 30 ngày cho tất cả
            các sản phẩm chưa sử dụng và còn nguyên bao bì.
          </Typography>
        </Paper>
      </Box>
    </>
  );
}
