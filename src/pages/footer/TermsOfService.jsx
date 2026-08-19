// client/src/pages/TermsOfService.jsx
import {
  Box,
  Container,
  Paper,
  Typography,
  Divider,
  Stack,
} from "@mui/material";
import GavelOutlinedIcon from "@mui/icons-material/GavelOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import PaymentOutlinedIcon from "@mui/icons-material/PaymentOutlined";
import AutorenewOutlinedIcon from "@mui/icons-material/AutorenewOutlined";
import AssignmentTurnedInOutlinedIcon from "@mui/icons-material/AssignmentTurnedInOutlined";

export default function TermsOfService() {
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
              <GavelOutlinedIcon sx={{ fontSize: 36 }} />
            </Box>
            <Typography
              variant="h4"
              fontWeight="bold"
              color="primary.main"
              gutterBottom
            >
              Điều Khoản Dịch Vụ
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Quy định và Điều kiện giao dịch trên nền tảng thương mại điện tử
              KaThoDe Decor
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
                <AssignmentTurnedInOutlinedIcon /> 1. Chấp thuận điều khoản
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Bằng việc truy cập, đăng ký tài khoản hoặc tiến hành mua hàng
                tại website KaThoDe Decor, quý khách mặc nhiên đồng ý tuân thủ
                toàn bộ các điều khoản và điều kiện được nêu tại đây. Nếu không
                đồng ý, quý khách vui lòng dừng sử dụng dịch vụ.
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
                <ShoppingBagOutlinedIcon /> 2. Đặt hàng và Xác nhận đơn
              </Typography>
              <Typography variant="body1" color="text.secondary">
                - Mọi thông tin mô tả sản phẩm, kích thước, khối lượng và hình
                ảnh minh họa đều được KaThoDe kiểm định sát với thực tế nhất.
                <br />- Sau khi đặt hàng thành công, hệ thống sẽ tự động gửi
                email xác nhận kèm mã đơn hàng. Đơn hàng hợp lệ là đơn hàng được
                xác nhận thông tin người nhận đầy đủ và hợp lệ.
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
                <PaymentOutlinedIcon /> 3. Giá cả và Phương thức thanh toán
              </Typography>
              <Typography variant="body1" color="text.secondary">
                - Giá sản phẩm niêm yết trên website là giá bán chính thức (đã
                áp dụng khuyến mãi nếu có), chưa bao gồm phí vận chuyển.
                <br />- Khách hàng có thể lựa chọn hình thức:{" "}
                <strong>Thanh toán khi nhận hàng (COD)</strong> hoặc{" "}
                <strong>Thanh toán trực tuyến qua ZaloPay / Ví điện tử</strong>.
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
                <AutorenewOutlinedIcon /> 4. Chính sách Đổi trả & Hoàn tiền
              </Typography>
              <Typography variant="body1" color="text.secondary">
                KaThoDe hỗ trợ đổi trả miễn phí trong vòng{" "}
                <strong>7 ngày</strong> kể từ khi nhận hàng đối với các trường
                hợp:
              </Typography>
              <Box
                component="ul"
                sx={{ pl: 3, mt: 1, color: "text.secondary" }}
              >
                <li>Sản phẩm bị nứt, vỡ, móp méo do quá trình vận chuyển.</li>
                <li>
                  Giao sai mẫu mã, sai màu sắc hoặc kích thước so với đơn đặt
                  hàng.
                </li>
                <li>Sản phẩm bị lỗi kỹ thuật do xưởng sản xuất.</li>
              </Box>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ fontStyle: "italic", mt: 1 }}
              >
                *Lưu ý: Quý khách vui lòng quay video khi mở kiện hàng để làm
                bằng chứng đối chiếu khi yêu cầu đổi trả.
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
