import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Divider,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { Visibility, VisibilityOff, Google } from "@mui/icons-material";
import { toast } from "react-toastify";

import { loginApi } from "../apis/auth.api";
import { getProfileApi } from "../apis/user.api";
import { useAuthStore } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const loginStore = useAuthStore((state) => state.login);

  useEffect(() => {
    const accessToken = searchParams.get("accessToken");
    const refreshToken = searchParams.get("refreshToken");
    const userParam = searchParams.get("user");

    if (accessToken && refreshToken && userParam) {
      // Đưa vào 1 hàm async nhỏ để xử lý gọi API Profile
      const processGoogleLogin = async () => {
        try {
          const userData = JSON.parse(decodeURIComponent(userParam));

          // Cập nhật AuthStore
          loginStore(userData, accessToken, refreshToken);

          const profileData = await getProfileApi();
          useCartStore
            .getState()
            .mergeCartOnLogin(profileData.cart_items || []);

          toast.success("Đăng nhập bằng Google thành công!");
          navigate("/");
        } catch (error) {
          toast.error("Lỗi xác thực dữ liệu từ Google: " + error.message);
        }
      };

      processGoogleLogin();
    }
  }, [searchParams, navigate, loginStore]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await loginApi(formData);
      loginStore(res.user, res.accessToken, res.refreshToken);

      useCartStore.getState().mergeCartOnLogin(res.user.cart_items || []);

      toast.success(`Welcome back, ${res.user.fullname}!`);
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Đăng nhập thất bại");
    }
  };

  const handleGoogleLogin = () => {
    // Trỏ trực tiếp trình duyệt sang Backend để khởi động luồng Passport
    const backendUrl =
      import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
    window.location.href = `${backendUrl}/api/v1/auth/google`;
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
              Welcome Back
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Enter your credentials to access your account
            </Typography>
          </Box>

          <form onSubmit={handleLogin}>
            <TextField
              fullWidth
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              margin="normal"
              required
            />

            <TextField
              fullWidth
              label="Password"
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

            <Box
              display="flex"
              mt={1}
              mb={3}
              sx={{ justifyContent: "space-between", alignItems: "center" }}
            >
              <FormControlLabel
                control={<Checkbox size="small" color="primary" />}
                label={
                  <Typography variant="body2" color="text.secondary">
                    Remember me
                  </Typography>
                }
              />
              <Typography
                component={Link}
                to="/forgot-password"
                variant="body2"
                color="primary.main"
                sx={{
                  textDecoration: "none",
                  fontWeight: "bold",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Forgot password?
              </Typography>
            </Box>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              sx={{
                borderRadius: 2,
                bgcolor: "primary.main",
                fontWeight: "bold",
                py: 1.5,
              }}
              disableElevation
            >
              Sign In
            </Button>
          </form>

          <Divider
            sx={{ my: 3, color: "text.secondary", fontSize: "0.875rem" }}
          >
            OR
          </Divider>

          <Button
            variant="outlined"
            fullWidth
            size="large"
            startIcon={<Google />}
            onClick={handleGoogleLogin}
            sx={{
              borderRadius: 2,
              borderColor: "divider",
              color: "text.primary",
              py: 1.5,
              "&:hover": { borderColor: "primary.main" },
            }}
          >
            Sign in with Google
          </Button>

          <Typography
            variant="body2"
            align="center"
            color="text.secondary"
            sx={{ mt: 4 }}
          >
            Don't have an account?{" "}
            <Typography
              component={Link}
              to="/register"
              color="primary.main"
              sx={{ textDecoration: "none", fontWeight: "bold" }}
            >
              Sign Up
            </Typography>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
