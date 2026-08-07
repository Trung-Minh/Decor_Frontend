// client/src/pages/ResetPassword.jsx
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { toast } from "react-toastify";

import { resetPasswordApi } from "../apis/auth.api";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      return toast.error("Đường dẫn không hợp lệ hoặc thiếu mã xác nhận!");
    }

    // Validate mật khẩu giống bên Đăng ký
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(formData.password)) {
      return toast.warning(
        "Mật khẩu phải chứa ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường và số!",
      );
    }

    if (formData.password !== formData.confirmPassword) {
      return toast.error("Mật khẩu xác nhận không khớp!");
    }

    setIsSubmitting(true);
    try {
      // Gọi API reset password
      await resetPasswordApi({ token, newPassword: formData.password });

      toast.success("Đặt lại mật khẩu thành công! Vui lòng đăng nhập.");
      navigate("/login"); // Chuyển hướng về trang đăng nhập
    } catch (error) {
      toast.error(error.response?.data?.message || "Lỗi đặt lại mật khẩu!");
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
            borderRadius: 2,
            p: { xs: 3, sm: 5 },
            borderTop: "5px solid",
            borderColor: "primary.main",
          }}
        >
          <Box mb={4}>
            <Typography
              variant="h4"
              fontWeight="bold"
              color="primary.main"
              gutterBottom
              sx={{ textAlign: "center" }}
            >
              Đặt lại mật khẩu
            </Typography>
            <Typography variant="body2" color="text.secondary" align="center">
              Vui lòng nhập mật khẩu mới cho tài khoản của bạn.
            </Typography>
          </Box>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Mật khẩu mới"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              margin="normal"
              required
              autoFocus
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? (
                          <VisibilityOff sx={{ color: "primary.main" }} />
                        ) : (
                          <Visibility />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              fullWidth
              label="Xác nhận mật khẩu mới"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={handleChange}
              margin="normal"
              required
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              disabled={isSubmitting}
              sx={{
                mt: 3,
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
              {isSubmitting ? "Đang xử lý..." : "Xác nhận đổi mật khẩu"}
            </Button>
          </form>
        </Paper>
      </Container>
    </Box>
  );
}
