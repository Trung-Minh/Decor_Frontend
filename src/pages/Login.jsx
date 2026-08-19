import { useState, useEffect, useCallback } from "react";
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

  const handleRedirectAfterLogin = useCallback(
    (role) => {
      const returnUrl = sessionStorage.getItem("returnUrl");
      const pendingBuyNow = sessionStorage.getItem("pendingBuyNow");
      const pendingCartCheckout = sessionStorage.getItem("pendingCartCheckout");

      sessionStorage.removeItem("returnUrl");
      sessionStorage.removeItem("pendingBuyNow");
      sessionStorage.removeItem("pendingCartCheckout");

      if (returnUrl === "/checkout") {
        if (pendingBuyNow) {
          navigate("/checkout", {
            state: { buyNowItems: JSON.parse(pendingBuyNow) },
          });
          return;
        }
        if (pendingCartCheckout) {
          navigate("/checkout", {
            state: { selectedCartItems: JSON.parse(pendingCartCheckout) },
          });
          return;
        }
      }

      if (role === "admin" || role === "staff") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    },
    [navigate],
  );

  useEffect(() => {
    // KIỂM TRA LỖI TỪ BACKEND REDIRECT VỀ
    const errorParam = searchParams.get("error");
    if (errorParam === "account_locked") {
      toast.error(
        "Tài khoản của bạn đã bị KHÓA do vi phạm chính sách! Vui lòng liên hệ hỗ trợ.",
      );

      navigate("/login", { replace: true });
      return;
    }

    // XỬ LÝ ĐĂNG NHẬP GOOGLE THÀNH CÔNG
    const accessToken = searchParams.get("accessToken");
    const refreshToken = searchParams.get("refreshToken");
    const userParam = searchParams.get("user");

    if (accessToken && refreshToken && userParam) {
      const processGoogleLogin = async () => {
        try {
          const userData = JSON.parse(decodeURIComponent(userParam));

          // Cập nhật AuthStore
          loginStore(userData, accessToken, refreshToken);

          const profileData = await getProfileApi();
          useCartStore
            .getState()
            .mergeCartOnLogin(profileData.cart_items || []);

          if (userData.status === "inactive") {
            toast.warning(
              "Tài khoản của bạn đang bị vô hiệu hóa, một số tính năng sẽ bị hạn chế!",
            );
          } else {
            toast.success("Đăng nhập bằng Google thành công!");
          }

          handleRedirectAfterLogin(userData.role);
        } catch (error) {
          toast.error("Lỗi xác thực dữ liệu từ Google: " + error.message);
        }
      };

      processGoogleLogin();
    }
  }, [searchParams, navigate, loginStore, handleRedirectAfterLogin]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await loginApi(formData);
      loginStore(res.user, res.accessToken, res.refreshToken);

      useCartStore.getState().mergeCartOnLogin(res.user.cart_items || []);

      if (res.user.status === "inactive") {
        toast.warning(
          "Đăng nhập thành công! Nhưng tài khoản đang bị vô hiệu hóa.",
        );
      } else {
        toast.success(`Welcome back, ${res.user.fullname}!`);
      }

      handleRedirectAfterLogin(res.user.role);
    } catch (error) {
      toast.error(error.response?.data?.message || "Đăng nhập thất bại");
    }
  };

  const handleGoogleLogin = () => {
    const apiUrl =
      import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

    const fullUrl = apiUrl.startsWith("http")
      ? `${apiUrl}/auth/google`
      : `http://localhost:5000${apiUrl}/auth/google`;

    window.location.href = fullUrl;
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
      <Container maxWidth="md">
        <Paper elevation={3} sx={{ borderRadius: 1.5, p: { xs: 3, sm: 5 } }}>
          <Box mb={4}>
            <Typography
              variant="h4"
              fontWeight="bold"
              color="text.primary"
              gutterBottom
              sx={{ textAlign: "center" }}
            >
              Đăng nhập
            </Typography>
            <Typography variant="body2" color="text.secondary" align="center">
              Chào mừng bạn quay trở lại! Vui lòng nhập thông tin đăng nhập của
              bạn để tiếp tục.
            </Typography>
          </Box>

          <form onSubmit={handleLogin}>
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
                    Ghi nhớ đăng nhập
                  </Typography>
                }
              />
              <Typography
                component={Link}
                to="/forgot-password1"
                onClick={() =>
                  toast.info(
                    "Tính năng tạm thời bảo trì để nâng cấp, vui lòng liên hệ Admin!",
                  )
                }
                variant="body2"
                sx={{
                  textDecoration: "none",
                  fontWeight: "bold",
                  "&:hover": { textDecoration: "underline" },
                  color: "primary.main",
                }}
              >
                Quên mật khẩu?
              </Typography>
            </Box>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              sx={{
                borderRadius: 1.5,
                bgcolor: "primary.main",
                fontWeight: "bold",
                py: 1.5,
              }}
              disableElevation
            >
              Đăng nhập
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
            startIcon={<Google sx={{ color: "primary.main" }} />}
            onClick={handleGoogleLogin}
            sx={{
              borderRadius: 1.5,
              borderColor: "primary.main",
              color: "text.primary",
              py: 1.5,
              "&:hover": {
                borderColor: "primary.dark",
                bgcolor: "rgba(0, 0, 0, 0.04)",
              },
            }}
          >
            Đăng nhập với Google
          </Button>

          <Typography
            variant="body2"
            align="center"
            color="text.secondary"
            sx={{ mt: 4 }}
          >
            Chưa có tài khoản?{" "}
            <Typography
              component={Link}
              to="/register"
              color="primary.main"
              sx={{ textDecoration: "none", fontWeight: "bold" }}
            >
              Đăng ký
            </Typography>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
