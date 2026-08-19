// client/src/pages/Contact.jsx
import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  Paper,
  TextField,
  Button,
  IconButton,
  Avatar,
} from "@mui/material";
import { toast } from "react-toastify";

import SendIcon from "@mui/icons-material/Send";
import GitHubIcon from "@mui/icons-material/GitHub";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneInTalkOutlinedIcon from "@mui/icons-material/PhoneInTalkOutlined";

import { useAuthStore } from "../../store/useAuthStore";
import { getProfileApi, sendContactEmailApi } from "../../apis/user.api";
import { fadeInUp, rainbowShimmerStyle } from "../../utils/animations";

// 🛠️ HẰNG SỐ COOLDOWN (5 PHÚT)
const CONTACT_COOLDOWN_MINUTES = 5;
const CONTACT_COOLDOWN_MS = CONTACT_COOLDOWN_MINUTES * 60 * 1000;

const Contact = () => {
  const { accessToken } = useAuthStore();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  // 🛠️ STATE TRẠNG THÁI GỬI
  const [isSubmitting, setIsSubmitting] = useState(false);

  // TỰ ĐỘNG ĐIỀN THÔNG TIN PROFILE KHI CÓ ACCESSTOKEN
  useEffect(() => {
    const fetchUserData = async () => {
      if (!accessToken) return;
      try {
        const res = await getProfileApi();
        if (res) {
          setFormData((prev) => ({
            ...prev,
            name: res.fullname || "",
            phone: res.phone || "",
            email: res.email || "",
          }));
        }
      } catch (error) {
        console.error("Lỗi lấy thông tin cá nhân:", error);
      }
    };

    fetchUserData();
  }, [accessToken]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🛠️ 1. KIỂM TRA THỜI GIAN CHỜ (COOLDOWN) NGAY KHI CLICK
    const lastSentTime = localStorage.getItem("contact_last_sent");
    if (lastSentTime) {
      const timePassed = Date.now() - parseInt(lastSentTime, 10);
      if (timePassed < CONTACT_COOLDOWN_MS) {
        const remainingSeconds = Math.ceil(
          (CONTACT_COOLDOWN_MS - timePassed) / 1000,
        );
        const m = Math.floor(remainingSeconds / 60);
        const s = remainingSeconds % 60;

        return toast.info(
          `Bạn vừa gửi yêu cầu gần đây. Vui lòng đợi ${m} phút ${s} giây nữa trước khi gửi tiếp!`,
          { toastId: "contact_cooldown_toast" },
        );
      }
    }

    // 🛠️ 2. KIỂM TRA ĐĂNG NHẬP
    if (!accessToken) {
      return toast.warning("Bạn cần đăng nhập để gửi tin nhắn!", {
        toastId: "contact_auth_toast",
      });
    }

    // 🛠️ 3. KIỂM TRA SỐ ĐIỆN THOẠI
    if (!formData.phone || formData.phone.trim() === "") {
      return toast.warning(
        "Vui lòng nhập số điện thoại để chúng tôi tiện liên hệ!",
        { toastId: "contact_phone_toast" },
      );
    }

    // 🛠️ 4. KIỂM TRA ĐỘ DÀI NỘI DUNG
    const words = formData.message
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0);

    if (words.length <= 10) {
      return toast.warning(
        "Nội dung cần hỗ trợ quá ngắn. Vui lòng nhập chi tiết (trên 10 từ)!",
        { toastId: "contact_length_toast" },
      );
    }

    // 🛠️ 5. GỬI EMAIL
    setIsSubmitting(true);
    try {
      await sendContactEmailApi(formData);

      // Lưu lại mốc thời gian vừa gửi thành công
      localStorage.setItem("contact_last_sent", Date.now().toString());

      toast.success("Cảm ơn bạn! Tin nhắn hỗ trợ đã được gửi thành công!", {
        toastId: "contact_success_toast",
      });

      // Reset riêng ô nội dung sau khi gửi thành công
      setFormData((prev) => ({ ...prev, message: "" }));
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Có lỗi xảy ra khi gửi tin nhắn, vui lòng thử lại sau!";
      toast.error(errorMessage, { toastId: "contact_error_toast" });
    } finally {
      setIsSubmitting(false);
    }
  };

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
            Liên Hệ Với Chúng Tôi
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: "#8d8078",
              fontWeight: 400,
              maxWidth: 600,
              mx: "auto",
            }}
          >
            Bạn cần tư vấn trang trí hoặc có câu hỏi về sản phẩm? Hãy gửi tin
            nhắn, chúng tôi luôn sẵn sàng hỗ trợ bạn.
          </Typography>
        </Stack>

        {/* BỐ CỤC CHÍNH */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={4}
          sx={{ animation: `${fadeInUp} 0.8s ease-out 0.2s both` }}
        >
          {/* Cột 1: Thông tin liên lạc */}
          <Stack spacing={3} sx={{ flex: 1 }}>
            {/* Box Địa chỉ */}
            <Paper elevation={0} sx={{ ...rainbowShimmerStyle }}>
              <Box
                className="box-content"
                sx={{ p: 3, display: "flex", alignItems: "center", gap: 3 }}
              >
                <Avatar sx={{ bgcolor: "#f7f4ef", width: 56, height: 56 }}>
                  <LocationOnOutlinedIcon sx={{ color: "#a65f46" }} />
                </Avatar>
                <Box>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, color: "#3e3636" }}
                  >
                    Trụ Sở Chính
                  </Typography>
                  <Typography variant="body1" sx={{ color: "#8d8078" }}>
                    50, Đường 3/2, Phường Xuân Khánh, Ninh Kiều, Cần Thơ
                  </Typography>
                </Box>
              </Box>
            </Paper>

            {/* Box Hotline */}
            <Paper elevation={0} sx={{ ...rainbowShimmerStyle }}>
              <Box
                className="box-content"
                sx={{ p: 3, display: "flex", alignItems: "center", gap: 3 }}
              >
                <Avatar sx={{ bgcolor: "#f7f4ef", width: 56, height: 56 }}>
                  <PhoneInTalkOutlinedIcon sx={{ color: "#a65f46" }} />
                </Avatar>
                <Box>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, color: "#3e3636" }}
                  >
                    Hotline / Zalo
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ color: "#8d8078", fontWeight: 600 }}
                  >
                    0907928642
                  </Typography>
                </Box>
              </Box>
            </Paper>

            {/* Box Email */}
            <Paper elevation={0} sx={{ ...rainbowShimmerStyle }}>
              <Box
                className="box-content"
                sx={{ p: 3, display: "flex", alignItems: "center", gap: 3 }}
              >
                <Avatar sx={{ bgcolor: "#f7f4ef", width: 56, height: 56 }}>
                  <EmailOutlinedIcon sx={{ color: "#a65f46" }} />
                </Avatar>
                <Box>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, color: "#3e3636" }}
                  >
                    Email Hỗ Trợ
                  </Typography>
                  <Typography variant="body1" sx={{ color: "#8d8078" }}>
                    trungleminh76@gmail.com
                  </Typography>
                </Box>
              </Box>
            </Paper>

            {/* Box Mạng Xã Hội */}
            <Paper elevation={0} sx={{ ...rainbowShimmerStyle }}>
              <Box
                className="box-content"
                sx={{
                  p: 3,
                  display: "flex",
                  justifyContent: "space-evenly",
                  alignItems: "center",
                }}
              >
                <IconButton
                  component="a"
                  href="https://www.facebook.com/trung.le.338111"
                  target="_blank"
                  sx={{
                    color: "#a65f46",
                    bgcolor: "#f7f4ef",
                    width: 60,
                    height: 60,
                    "&:hover": { bgcolor: "#ded0b6", transform: "scale(1.1)" },
                    transition: "all 0.3s",
                  }}
                >
                  <FacebookIcon fontSize="large" />
                </IconButton>

                <IconButton
                  component="a"
                  href="https://www.instagram.com/_stoic.it_/"
                  target="_blank"
                  sx={{
                    color: "#a65f46",
                    bgcolor: "#f7f4ef",
                    width: 60,
                    height: 60,
                    "&:hover": { bgcolor: "#ded0b6", transform: "scale(1.1)" },
                    transition: "all 0.3s",
                  }}
                >
                  <InstagramIcon fontSize="large" />
                </IconButton>

                <IconButton
                  component="a"
                  href="https://github.com/Trung-Minh"
                  target="_blank"
                  sx={{
                    color: "#a65f46",
                    bgcolor: "#f7f4ef",
                    width: 60,
                    height: 60,
                    "&:hover": { bgcolor: "#ded0b6", transform: "scale(1.1)" },
                    transition: "all 0.3s",
                  }}
                >
                  <GitHubIcon fontSize="large" />
                </IconButton>
              </Box>
            </Paper>
          </Stack>

          {/* Cột 2: Form liên hệ */}
          <Paper elevation={0} sx={{ ...rainbowShimmerStyle, flex: 1.5 }}>
            <Box className="box-content" sx={{ p: { xs: 4, md: 5 } }}>
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, mb: 4, color: "#3e3636" }}
              >
                Gửi Hỗ Trợ / Phản Hồi
              </Typography>
              <form onSubmit={handleSubmit}>
                <Stack spacing={3}>
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={3}>
                    <TextField
                      fullWidth
                      label="Họ và tên"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      variant="outlined"
                      color="primary"
                      disabled={isSubmitting}
                    />
                    <TextField
                      fullWidth
                      label="Số điện thoại"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      variant="outlined"
                      color="primary"
                      disabled={isSubmitting}
                    />
                  </Stack>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    variant="outlined"
                    color="primary"
                    disabled={true}
                  />
                  <TextField
                    fullWidth
                    label="Nội dung cần hỗ trợ (trên 10 từ)"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    variant="outlined"
                    multiline
                    rows={5}
                    color="primary"
                    disabled={isSubmitting}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={isSubmitting}
                    endIcon={!isSubmitting && <SendIcon />}

                    // Tắt Email
                    onClick={() =>
                      toast.info(
                        "Tính năng tạm thời bảo trì để nâng cấp, vui lòng liên hệ Admin!",
                      )
                    }
                    sx={{
                      bgcolor: "primary.main",
                      color: "#fff",
                      py: 1.5,
                      borderRadius: "8px",
                      fontWeight: 600,
                      textTransform: "none",
                      fontSize: "1rem",
                      "&:hover": { bgcolor: "primary.dark" },
                    }}
                  >
                    {isSubmitting ? "Đang gửi hỗ trợ..." : "Gửi Hỗ Trợ"}
                  </Button>
                </Stack>
              </form>
            </Box>
          </Paper>
        </Stack>
      </Container>
    </Box>
  );
};

export default Contact;
