import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { toast } from "react-toastify";

import { registerApi } from "../apis/auth.api";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!emailRegex.test(formData.email)) {
      return toast.warning("Email không hợp lệ (phải là @gmail.com)!");
    }

    if (
      formData.fullname.trim().length < 4 ||
      formData.fullname.trim().length > 50
    ) {
      return toast.warning("Họ tên phải từ 4 đến 50 ký tự!");
    }

    if (formData.phone) {
      const phoneRegex = /^(0[3|5|7|8|9])[0-9]{8}$/;
      if (!phoneRegex.test(formData.phone)) {
        return toast.warning(
          "Số điện thoại không đúng định dạng 10 số tại Việt Nam!",
        );
      }
    }

    if (!passwordRegex.test(formData.password)) {
      return toast.warning(
        "Mật khẩu phải chứa ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường và số!",
      );
    }

    if (formData.password !== formData.confirmPassword) {
      return toast.error("Mật khẩu xác nhận không khớp!");
    }

    try {
      // Gọi API thật
      await registerApi({
        fullname: formData.fullname,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      });

      toast.success("Tạo tài khoản thành công! Vui lòng đăng nhập.");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Lỗi đăng ký!");
    }
  };

  return (
    <Box
      display="flex"
      bgcolor="background.default"
      py={6}
      sx={{
        minHeight: "100vh",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Container maxWidth="sm">
        <Paper elevation={3} sx={{ borderRadius: 3, p: { xs: 3, sm: 5 } }}>
          <Box mb={4}>
            <Typography
              variant="h4"
              fontWeight="bold"
              color="text.primary"
              gutterBottom
              sx={{ textAlign: "center" }}
            >
              Đăng kí
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Tham gia cùng chúng tôi để quản lý danh sách ưa thích và theo dõi
              đơn hàng
            </Typography>
          </Box>

          <form onSubmit={handleRegister}>
            <TextField
              fullWidth
              label="Họ và tên"
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              margin="normal"
              required
            />

            <TextField
              fullWidth
              label="Địa chỉ Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              margin="normal"
              required
            />

            <TextField
              fullWidth
              label="Số điện thoại"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              margin="normal"
            />

            <TextField
              fullWidth
              label="Mật khẩu"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              margin="normal"
              required
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              fullWidth
              label="Xác nhận Mật khẩu"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={handleChange}
              margin="normal"
              required
            />

            <Box mt={2} mb={3}>
              <FormControlLabel
                control={
                  <Checkbox
                    color="primary"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                  />
                }
                label={
                  <Typography variant="body2" color="text.secondary">
                    Tôi đồng ý với{" "}
                    <Typography
                      component="span"
                      color="primary.main"
                      sx={{
                        cursor: "pointer",
                        "&:hover": { textDecoration: "underline" },
                      }}
                    >
                      Điều khoản & Điều kiện
                    </Typography>
                  </Typography>
                }
              />
            </Box>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              disabled={!agreeTerms}
              sx={{
                borderRadius: 2,
                bgcolor: "primary.main",
                fontWeight: "bold",
                py: 1.5,
              }}
              disableElevation
            >
              Đăng ký
            </Button>
          </form>

          <Typography
            variant="body2"
            align="center"
            color="text.secondary"
            sx={{ mt: 4 }}
          >
            Đã có tài khoản?{" "}
            <Typography
              component={Link}
              to="/login"
              color="primary.main"
              sx={{ textDecoration: "none", fontWeight: "bold" }}
            >
              Đăng nhập
            </Typography>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
