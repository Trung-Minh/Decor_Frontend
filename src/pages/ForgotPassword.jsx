// client/src/pages/ForgotPassword.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { toast } from "react-toastify";

import { forgotPasswordApi } from "../apis/auth.api";

// Cấu hình thời gian chờ 5 phút
const COOLDOWN_MINUTES = 5;
const COOLDOWN_MS = COOLDOWN_MINUTES * 60 * 1000;

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🛠️ 1. KIỂM TRA THỜI GIAN CHỜ KHI BẤM NÚT
    const lastSentTime = localStorage.getItem("forgot_password_last_sent");
    if (lastSentTime) {
      const timePassed = Date.now() - parseInt(lastSentTime, 10);

      if (timePassed < COOLDOWN_MS) {
        const remainingSeconds = Math.ceil((COOLDOWN_MS - timePassed) / 1000);
        const m = Math.floor(remainingSeconds / 60);
        const s = remainingSeconds % 60;

        return toast.info(
          `Vui lòng đợi ${m} phút ${s} giây nữa trước khi gửi lại yêu cầu!`,
          { toastId: "cooldown_toast" },
        );
      }
    }

    // 2. VALIDATE EMAIL
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!emailRegex.test(email)) {
      return toast.warning("Email không hợp lệ (phải là @gmail.com)!", {
        toastId: "invalid_email_toast",
      });
    }

    // 3. GỌI API GỬI EMAIL
    setIsSubmitting(true);
    try {
      await forgotPasswordApi({ email });

      // Lưu lại mốc thời gian vừa gửi thành công
      localStorage.setItem("forgot_password_last_sent", Date.now().toString());

      toast.success(
        "Đã gửi liên kết khôi phục! Vui lòng kiểm tra email, hệ thống đang chuyển hướng...",
        { toastId: "success_toast" },
      );

      // Chuyển về trang Login sau 1.5 giây
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Có lỗi xảy ra, vui lòng thử lại!",
        { toastId: "error_toast" },
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box
      display="flex"
      bgcolor="background.default"
      sx={{
        py: { xs: 3, md: 4 },
        minHeight: { xs: "auto", md: "calc(100vh - 160px)" },
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={4}
          sx={{
            borderRadius: 1,
            p: { xs: 2, sm: 4 },
            borderTop: "5px solid",
            borderColor: "primary.main",
          }}
        >
          <Box mb={4}>
            <Typography
              variant="h5"
              fontWeight="bold"
              color="primary.main"
              gutterBottom
              sx={{ textAlign: "center" }}
            >
              Quên mật khẩu
            </Typography>
            <Typography variant="body2" color="text.secondary" align="center">
              Vui lòng nhập địa chỉ email bạn đã đăng ký. Chúng tôi sẽ gửi cho
              bạn một liên kết để đặt lại mật khẩu.
            </Typography>
          </Box>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Địa chỉ Email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              margin="normal"
              required
              autoFocus
              disabled={isSubmitting}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              disabled={isSubmitting}
              sx={{
                mt: 2,
                borderRadius: 1.5,
                bgcolor: "primary.main",
                color: "primary.contrastText",
                fontWeight: "bold",
                py: 1.5,
                fontSize: "1rem",
                "&:hover": {
                  bgcolor: "primary.dark",
                },
              }}
              disableElevation
            >
              {isSubmitting ? "Đang xử lý..." : "Gửi liên kết khôi phục"}
            </Button>
          </form>

          <Typography
            variant="body2"
            align="center"
            color="text.secondary"
            sx={{ mt: 4 }}
          >
            Đã nhớ lại mật khẩu?{" "}
            <Typography
              component={Link}
              to="/login"
              color="primary.main"
              sx={{
                textDecoration: "none",
                fontWeight: "bold",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              Đăng nhập ngay
            </Typography>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
