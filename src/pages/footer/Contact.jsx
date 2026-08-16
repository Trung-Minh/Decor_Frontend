import { useState } from "react";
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
import { keyframes } from "@mui/system";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneInTalkOutlinedIcon from "@mui/icons-material/PhoneInTalkOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import SendIcon from "@mui/icons-material/Send";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import GitHubIcon from "@mui/icons-material/GitHub";

// --- CÁC HIỆU ỨNG KEYFRAMES ---
const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const lightSweep = keyframes`
  0% { left: -150%; }
  100% { left: 200%; }
`;

const rotateRainbow = keyframes`
  0% { transform: translate(-50%, -50%) rotate(0deg); }
  100% { transform: translate(-50%, -50%) rotate(360deg); }
`;

// --- STYLE VIỀN 7 MÀU & VỆT SÁNG TRẮNG ---
const rainbowShimmerStyle = {
  position: "relative",
  overflow: "hidden",
  borderRadius: "12px",
  padding: "1.5px", // Độ dày của viền
  background: "#ded0b6", // Màu viền tĩnh ban đầu
  transition: "box-shadow 0.3s ease",
  zIndex: 1,

  "&:hover": {
    borderColor: "transparent",
    boxShadow: "0 10px 30px rgba(166, 95, 70, 0.18)",
  },

  // 1. VIỀN 7 MÀU XOAY
  "&::before": {
    content: '""',
    position: "absolute",
    top: "50%",
    left: "50%",
    width: "250%",
    height: "250%",
    background:
      "conic-gradient(#ff4545, #ff9f43, #feca57, #48dbfb, #ff9ff3, #54a0ff, #5f27cd, #ff4545)",
    transform: "translate(-50%, -50%) rotate(0deg)",
    zIndex: 0,
    opacity: 0,
    transition: "opacity 0.4s ease",
  },
  "&:hover::before": {
    opacity: 1,
    animation: `${rotateRainbow} 3s linear infinite`,
  },

  // 2. KHỐI TRẮNG CHỨA NỘI DUNG
  "& > .box-content": {
    position: "relative",
    zIndex: 1,
    width: "100%",
    height: "100%",
    bgcolor: "#ffffff",
    borderRadius: "10.5px",
    overflow: "hidden",
  },

  // 3. VỆT SÁNG TRẮNG LOÁNG QUA
  "& > .box-content::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: "-150%",
    width: "60%",
    height: "100%",
    background:
      "linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.85) 50%, rgba(255,255,255,0) 100%)",
    transform: "skewX(-25deg)",
    zIndex: 10,
    pointerEvents: "none",
  },
  "&:hover > .box-content::after": {
    animation: `${lightSweep} 0.85s ease-out`,
  },
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Dữ liệu gửi:", formData);
    alert("Cảm ơn bạn! KaThoDe sẽ liên hệ lại sớm nhất.");
    setFormData({ name: "", phone: "", email: "", message: "" });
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

            {/* Box Mạng Xã Hội (Dài bằng các box trên) */}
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
                Gửi Tin Nhắn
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
                    />
                  </Stack>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    variant="outlined"
                    color="primary"
                  />
                  <TextField
                    fullWidth
                    label="Nội dung cần hỗ trợ"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    variant="outlined"
                    multiline
                    rows={5}
                    color="primary"
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    endIcon={<SendIcon />}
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
                    Gửi Tin Nhắn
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
