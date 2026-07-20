// client/src/components/ProductCommitments.jsx
import { Box, Typography } from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import ReplayIcon from "@mui/icons-material/Replay";
import SecurityIcon from "@mui/icons-material/Security";

export function ProductCommitments() {
  return (
    <Box sx={{ mt: 6, pt: 6, borderTop: "1px solid", borderColor: "divider" }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
          gap: 3,
          mb: 6,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            p: 2,
            bgcolor: "secondary.light",
            borderRadius: 1,
          }}
        >
          <LocalShippingIcon color="primary" fontSize="large" />
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">
              Miễn phí vận chuyển
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Cho đơn hàng trên 1.000.000đ
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            p: 2,
            bgcolor: "secondary.light",
            borderRadius: 1,
          }}
        >
          <ReplayIcon color="primary" fontSize="large" />
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">
              Chính sách hoàn trả
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Hoàn trả trong vòng 3 ngày
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            p: 2,
            bgcolor: "secondary.light",
            borderRadius: 1,
          }}
        >
          <SecurityIcon color="primary" fontSize="large" />
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">
              Thanh toán an toàn
            </Typography>
            <Typography variant="body2" color="text.secondary">
              100% được mã hóa
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
