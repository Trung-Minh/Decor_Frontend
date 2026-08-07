// client/src/pages/ForgotPassword.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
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

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate giống bên form đăng ký
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!emailRegex.test(email)) {
      return toast.warning("Email không hợp lệ (phải là @gmail.com)!");
    }

    setIsSubmitting(true);
    try {
      await forgotPasswordApi({ email });

      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast.success(
        "Đã gửi liên kết khôi phục! Vui lòng kiểm tra hộp thư email của bạn.",
      );
      setEmail("");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Có lỗi xảy ra, vui lòng thử lại!",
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
