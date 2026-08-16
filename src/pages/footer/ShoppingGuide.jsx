import {
  Box,
  Container,
  Typography,
  Stack,
  Paper,
  Avatar,
} from "@mui/material";

import ImageSearchIcon from "@mui/icons-material/ImageSearch";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";

import { fadeInUp, rainbowShimmerStyle } from "../../utils/animations";

const ShoppingGuide = () => {
  const steps = [
    {
      icon: <ImageSearchIcon fontSize="large" />,
      title: "Bước 1: Tìm kiếm & Lựa chọn sản phẩm",
      desc: "Duyệt qua các danh mục sản phẩm đồ trang trí của chúng tôi. Đặc biệt, bạn có thể trải nghiệm tính năng Tìm kiếm bằng hình ảnh (AI) để nhanh chóng tìm thấy món đồ yêu thích chỉ bằng cách tải ảnh lên.",
    },
    {
      icon: <ShoppingCartOutlinedIcon fontSize="large" />,
      title: "Bước 2: Thêm vào giỏ hàng",
      desc: "Sau khi chọn được sản phẩm ưng ý, hãy kiểm tra kỹ thông tin, chọn số lượng và bấm 'Thêm vào giỏ hàng'. Bạn có thể tiếp tục mua sắm hoặc đi tới biểu tượng giỏ hàng để tiến hành thanh toán.",
    },
    {
      icon: <LocalShippingOutlinedIcon fontSize="large" />,
      title: "Bước 3: Cung cấp thông tin giao hàng",
      desc: "Đăng nhập vào tài khoản KaThoDe để hệ thống tự động điền thông tin của bạn. Tại đây, hệ thống sẽ kết nối với Giao Hàng Nhanh (GHN) để tính toán chính xác phí vận chuyển đến địa chỉ của bạn.",
    },
    {
      icon: <CheckCircleOutlineOutlinedIcon fontSize="large" />,
      title: "Bước 4: Thanh toán & Hoàn tất",
      desc: "Lựa chọn phương thức thanh toán phù hợp (COD hoặc Zalo Pay) và xác nhận đơn hàng. Bạn có thể theo dõi hành trình đơn hàng trực tiếp trên hệ thống qua tính năng cập nhật tự động (Webhook).",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#faf8f5", py: { xs: 6, md: 10 } }}>
      <Container maxWidth="md">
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
            Hướng Dẫn Mua Hàng
          </Typography>
          <Typography variant="h6" sx={{ color: "#8d8078", fontWeight: 400 }}>
            Trải nghiệm mua sắm đồ trang trí dễ dàng, tiện lợi với 4 bước đơn
            giản tại KaThoDe.
          </Typography>
        </Stack>

        {/* CÁC BƯỚC MUA HÀNG */}
        <Stack spacing={4}>
          {steps.map((step, index) => (
            <Paper
              key={index}
              elevation={0}
              sx={{
                ...rainbowShimmerStyle,
                animation: `${fadeInUp} 0.8s ease-out ${0.2 + index * 0.1}s both`,
              }}
            >
              <Box
                className="box-content"
                sx={{
                  p: { xs: 3, md: 5 },
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: { xs: "center", sm: "flex-start" },
                  gap: 4,
                  textAlign: { xs: "center", sm: "left" },
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: "#f7f4ef",
                    color: "#a65f46",
                    width: 80,
                    height: 80,
                    flexShrink: 0,
                  }}
                >
                  {step.icon}
                </Avatar>
                <Box>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 700, color: "#3e3636", mb: 2 }}
                  >
                    {step.title}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "#8d8078",
                      lineHeight: 1.8,
                      fontSize: "1.05rem",
                    }}
                  >
                    {step.desc}
                  </Typography>
                </Box>
              </Box>
            </Paper>
          ))}
        </Stack>
      </Container>
    </Box>
  );
};

export default ShoppingGuide;
