// client/src/pages/PrivacyPolicy.jsx
import {
  Box,
  Container,
  Paper,
  Typography,
  Divider,
  Stack,
} from "@mui/material";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ContactSupportOutlinedIcon from "@mui/icons-material/ContactSupportOutlined";

export default function PrivacyPolicy() {
  return (
    <Box sx={{ bgcolor: "#faf8f5", minHeight: "100vh", py: { xs: 4, md: 8 } }}>
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 2,
            border: "1px solid",
            borderColor: "grey.200",
            bgcolor: "#fff",
          }}
        >
          {/* HEADER */}
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Box
              sx={{
                width: 60,
                height: 60,
                borderRadius: "50%",
                bgcolor: "primary.50",
                color: "primary.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 2,
              }}
            >
              <ShieldOutlinedIcon sx={{ fontSize: 36 }} />
            </Box>
            <Typography
              variant="h4"
              fontWeight="bold"
              color="primary.main"
              gutterBottom
            >
              Chính Sách Bảo Mật
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Cập nhật lần cuối: Tháng 08/2026 | Áp dụng cho nền tảng KaThoDe
              Decor
            </Typography>
          </Box>

          <Divider sx={{ mb: 4 }} />

          {/* NỘI DUNG CHÍNH */}
          <Stack spacing={3.5} sx={{ color: "#3e3636", lineHeight: 1.8 }}>
            <Box>
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  mb: 1,
                  color: "primary.main",
                }}
              >
                <PersonOutlineOutlinedIcon /> 1. Mục đích thu thập thông tin
              </Typography>
              <Typography variant="body1" color="text.secondary">
                KaThoDe thu thập các thông tin cá nhân của khách hàng (Họ và
                tên, Số điện thoại, Email, Địa chỉ nhận hàng) nhằm phục vụ các
                mục đích:
              </Typography>
              <Box
                component="ul"
                sx={{ pl: 3, mt: 1, color: "text.secondary" }}
              >
                <li>
                  Xử lý và hoàn tất đơn đặt hàng đồ trang trí của quý khách.
                </li>
                <li>
                  Xác nhận thông tin giao nhận thông qua đối tác vận chuyển Giao
                  Hàng Nhanh (GHN).
                </li>
                <li>
                  Gửi thông báo cập nhật tiến độ đơn hàng và mã giảm giá qua
                  Email.
                </li>
                <li>
                  Hỗ trợ xử lý khiếu nại, đổi trả hoặc phản hồi thắc mắc dịch
                  vụ.
                </li>
              </Box>
            </Box>

            <Box>
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  mb: 1,
                  color: "primary.main",
                }}
              >
                <LocalShippingOutlinedIcon /> 2. Phạm vi sử dụng và Chia sẻ dữ
                liệu
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Chúng tôi cam kết{" "}
                <strong>không bán, chia sẻ hoặc trao đổi</strong> thông tin cá
                nhân của khách hàng cho bất kỳ bên thứ ba nào, ngoại trừ các đối
                tác trực tiếp thực hiện đơn hàng:
              </Typography>
              <Box
                component="ul"
                sx={{ pl: 3, mt: 1, color: "text.secondary" }}
              >
                <li>
                  <strong>Đối tác vận chuyển:</strong> Cung cấp tên, số điện
                  thoại và địa chỉ cho đơn vị GHN để giao hàng tận nơi.
                </li>
                <li>
                  <strong>Cổng thanh toán trực tuyến:</strong> Chuyển tiếp mã
                  giao dịch tới ZaloPay/MoMo để xử lý thanh toán bảo mật.
                </li>
                <li>
                  <strong>Tính năng Tìm kiếm hình ảnh:</strong> Ảnh khách hàng
                  tải lên để tìm kiếm sản phẩm tương tự chỉ được dùng để trích
                  xuất vector đặc trưng bằng mô hình AI và không sử dụng cho mục
                  đích thương mại khác.
                </li>
              </Box>
            </Box>

            <Box>
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  mb: 1,
                  color: "primary.main",
                }}
              >
                <LockOutlinedIcon /> 3. Cam kết an toàn và Bảo mật
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Mọi thông tin cá nhân và mật khẩu của người dùng đều được mã hóa
                theo chuẩn bảo mật một chiều (Bcrypt) trước khi lưu trữ vào hệ
                thống cơ sở dữ liệu MongoDB. Chúng tôi áp dụng các giao thức
                HTTPS và mã hóa token JSON Web Token (JWT) để bảo vệ phiên làm
                việc của người dùng.
              </Typography>
            </Box>

            <Box>
              <Typography
                variant="h6"
                fontWeight="bold"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  mb: 1,
                  color: "primary.main",
                }}
              >
                <ContactSupportOutlinedIcon /> 4. Quyền của khách hàng và Thông
                tin liên hệ
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Khách hàng có toàn quyền kiểm tra, cập nhật hoặc yêu cầu hủy bỏ
                thông tin cá nhân của mình trong mục Hồ sơ tài khoản hoặc liên
                hệ trực tiếp với Ban quản trị KaThoDe qua:
              </Typography>
              <Box
                component="ul"
                sx={{ pl: 3, mt: 1, color: "text.secondary" }}
              >
                <li>
                  <strong>Địa chỉ:</strong> 50, Đường 3/2, Phường Xuân Khánh,
                  Quận Ninh Kiều, TP. Cần Thơ
                </li>
                <li>
                  <strong>Hotline:</strong> 0907 928 642
                </li>
                <li>
                  <strong>Email hỗ trợ:</strong> trungleminh76@gmail.com
                </li>
              </Box>
            </Box>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
