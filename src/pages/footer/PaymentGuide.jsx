import {
  Box,
  Container,
  Typography,
  Stack,
  Paper,
  Avatar,
} from "@mui/material";

import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import LocalAtmOutlinedIcon from "@mui/icons-material/LocalAtmOutlined";
import QrCodeScannerOutlinedIcon from "@mui/icons-material/QrCodeScannerOutlined";

import { fadeInUp, rainbowShimmerStyle } from "../../utils/animations";

const PaymentGuide = () => {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#faf8f5", py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        {/* HEADER */}
        <Stack
          spacing={2}
          sx={{
            textAlign: "center",
            mb: 8,
            animation: `${fadeInUp} 0.8s ease-out`,
          }}
        >
          <Typography variant="h2" sx={{ fontWeight: 700, color: "#a65f46" }}>
            Hướng Dẫn Thanh Toán
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: "#8d8078",
              fontWeight: 400,
              maxWidth: 700,
              mx: "auto",
            }}
          >
            Tại KaThoDe, chúng tôi cung cấp các phương thức thanh toán linh
            hoạt, tiện lợi và đảm bảo an toàn tuyệt đối cho mọi giao dịch của
            bạn.
          </Typography>
        </Stack>

        {/* PHƯƠNG THỨC THANH TOÁN */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 4,
            justifyContent: "center",
          }}
        >
          {/* Box COD */}
          <Paper
            elevation={0}
            sx={{
              ...rainbowShimmerStyle,
              width: { xs: "100%", md: "47%" },
              animation: `${fadeInUp} 0.8s ease-out 0.2s both`,
            }}
          >
            <Box className="box-content" sx={{ p: { xs: 4, md: 5 } }}>
              <Avatar sx={{ bgcolor: "#f7f4ef", width: 72, height: 72, mb: 3 }}>
                <LocalAtmOutlinedIcon
                  fontSize="large"
                  sx={{ color: "#a65f46" }}
                />
              </Avatar>
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, color: "#3e3636", mb: 2 }}
              >
                1. Thanh toán khi nhận hàng (COD)
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "#8d8078", lineHeight: 1.8 }}
              >
                Phương thức truyền thống và an tâm nhất dành cho khách hàng. Bạn
                sẽ chỉ thanh toán tiền mặt cho nhân viên giao hàng (Giao Hàng
                Nhanh) sau khi đã nhận và kiểm tra kiện hàng thành công. Áp dụng
                cho mọi tỉnh thành trên toàn quốc.
              </Typography>
            </Box>
          </Paper>

          {/* Box Zalo Pay / Online */}
          <Paper
            elevation={0}
            sx={{
              ...rainbowShimmerStyle,
              width: { xs: "100%", md: "47%" },
              animation: `${fadeInUp} 0.8s ease-out 0.4s both`,
            }}
          >
            <Box className="box-content" sx={{ p: { xs: 4, md: 5 } }}>
              <Avatar sx={{ bgcolor: "#f7f4ef", width: 72, height: 72, mb: 3 }}>
                <QrCodeScannerOutlinedIcon
                  fontSize="large"
                  sx={{ color: "#a65f46" }}
                />
              </Avatar>
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, color: "#3e3636", mb: 2 }}
              >
                2. Thanh toán trực tuyến (ZaloPay)
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "#8d8078", lineHeight: 1.8 }}
              >
                Thanh toán nhanh chóng, an toàn qua cổng ZaloPay. Sau khi bấm
                đặt hàng, hệ thống sẽ chuyển hướng bạn đến cổng thanh toán bảo
                mật. Bạn có thể sử dụng Ví ZaloPay, thẻ ATM nội địa hoặc thẻ tín
                dụng/ghi nợ (Visa/Mastercard) để hoàn tất giao dịch.
              </Typography>
            </Box>
          </Paper>
        </Box>

        {/* CAM KẾT BẢO MẬT */}
        <Box sx={{ mt: 8, display: "flex", justifyContent: "center" }}>
          <Paper
            elevation={0}
            sx={{
              ...rainbowShimmerStyle,
              width: { xs: "100%", md: "80%" },
              animation: `${fadeInUp} 0.8s ease-out 0.6s both`,
            }}
          >
            <Box
              className="box-content"
              sx={{
                p: 4,
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: "center",
                gap: 3,
                textAlign: { xs: "center", sm: "left" },
              }}
            >
              <Avatar sx={{ bgcolor: "#a65f46", width: 64, height: 64 }}>
                <ShieldOutlinedIcon fontSize="large" sx={{ color: "#fff" }} />
              </Avatar>
              <Box>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, color: "#3e3636", mb: 1 }}
                >
                  Cam Kết Bảo Mật Giao Dịch
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "#8d8078", lineHeight: 1.6 }}
                >
                  KaThoDe cam kết không lưu trữ thông tin thẻ thanh toán của
                  bạn. Mọi giao dịch trực tuyến đều được mã hóa bằng chuẩn SSL
                  và xử lý trực tiếp bởi đối tác cung cấp cổng thanh toán
                  (ZaloPay) đạt tiêu chuẩn bảo mật quốc tế.
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
};

export default PaymentGuide;
