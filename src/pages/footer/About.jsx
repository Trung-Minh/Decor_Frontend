import {
  Box,
  Container,
  Typography,
  Stack,
  Paper,
  Avatar,
} from "@mui/material";
import { keyframes } from "@mui/system";
import FlagIcon from "@mui/icons-material/Flag";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DiamondIcon from "@mui/icons-material/Diamond";
import StarIcon from "@mui/icons-material/Star";
import FavoriteIcon from "@mui/icons-material/Favorite";
import EmojiObjectsIcon from "@mui/icons-material/EmojiObjects";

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

// --- STYLE FIX LỖI: VIỀN 7 MÀU & VỆT SÁNG TRẮNG ---
const rainbowShimmerStyle = {
  position: "relative",
  overflow: "hidden",
  borderRadius: "12px",
  padding: "1.5px", // Đóng vai trò là độ dày của viền
  background: "#ded0b6", // Màu viền tĩnh ban đầu
  transition: "box-shadow 0.3s ease",
  zIndex: 1,

  "&:hover": {
    boxShadow: "0 10px 30px rgba(166, 95, 70, 0.18)",
  },

  // 1. VIỀN 7 MÀU XOAY (Bám ở lớp dưới cùng)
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

  // 2. KHỐI TRẮNG CHỨA NỘI DUNG (Đè lên trên để lộ ra 1.5px viền)
  "& > .box-content": {
    position: "relative",
    zIndex: 1,
    width: "100%",
    height: "100%",
    bgcolor: "#ffffff",
    borderRadius: "10.5px", // Phải nhỏ hơn viền ngoài một chút
    overflow: "hidden", // Cắt gọn vệt sáng không bị tràn ra ngoài
  },

  // 3. VỆT SÁNG TRẮNG LOÁNG QUA (Gắn vào bên trong box-content)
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

const About = () => {
  return (
    <Box sx={{ pb: 10, bgcolor: "#faf8f5", minHeight: "100vh" }}>
      {/* 1. HERO BANNER */}
      <Box
        sx={{
          position: "relative",
          height: { xs: "35vh", md: "45vh" },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage:
            'url("https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(250, 248, 245, 0.85)",
          },
        }}
      >
        <Stack
          spacing={2}
          sx={{
            position: "relative",
            zIndex: 1,
            textAlign: "center",
            px: 2,
            animation: `${fadeInUp} 0.8s ease-out`,
          }}
        >
          <Typography
            variant="h2"
            sx={{ color: "#3e3636", fontWeight: 700, letterSpacing: 1 }}
          >
            Câu Chuyện KaThoDe
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: "#8d8078",
              maxWidth: 700,
              mx: "auto",
              fontWeight: 400,
            }}
          >
            Nâng tầm không gian sống bằng những tuyệt tác nghệ thuật trang trí
            đẳng cấp.
          </Typography>
        </Stack>
      </Box>

      {/* 2. GIỚI THIỆU CHUNG */}
      <Container maxWidth="md" sx={{ mt: -5, position: "relative", zIndex: 2 }}>
        <Paper
          elevation={0}
          sx={{
            ...rainbowShimmerStyle,
            animation: `${fadeInUp} 0.8s ease-out 0.2s both`,
          }}
        >
          <Box
            className="box-content"
            sx={{ p: { xs: 4, md: 6 }, textAlign: "center" }}
          >
            <Typography
              variant="h4"
              sx={{ fontWeight: 700, mb: 3, color: "#a65f46" }}
            >
              Về Chúng Tôi
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "#3e3636", fontSize: "1.1rem" }}
            >
              Chào mừng bạn đến với <b>KaThoDe</b>, nơi biến mọi không gian trở
              thành tác phẩm nghệ thuật mang đậm dấu ấn cá nhân. Được thành lập
              với niềm đam mê sâu sắc dành cho sự hoàn mỹ, KaThoDe tự hào là
              thương hiệu cung cấp các sản phẩm trang trí nội thất cao cấp: từ
              bình gốm sứ nghệ thuật, hoa lụa tinh tế đến các phụ kiện decor độc
              đáo.
            </Typography>
          </Box>
        </Paper>
      </Container>

      {/* 3. SỨ MỆNH & TẦM NHÌN */}
      <Container maxWidth="lg" sx={{ mt: 8 }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={4}
          sx={{ animation: `${fadeInUp} 0.8s ease-out 0.4s both` }}
        >
          <Paper elevation={0} sx={{ ...rainbowShimmerStyle, flex: 1 }}>
            <Box className="box-content" sx={{ p: 5 }}>
              <Avatar sx={{ bgcolor: "#f7f4ef", width: 64, height: 64, mb: 3 }}>
                <FlagIcon fontSize="large" sx={{ color: "#a65f46" }} />
              </Avatar>
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, mb: 2, color: "#3e3636" }}
              >
                Sứ Mệnh
              </Typography>
              <Typography variant="body1" sx={{ color: "#8d8078" }}>
                Chúng tôi tin rằng, một ngôi nhà không chỉ là nơi để ở, mà còn
                phản chiếu tâm hồn gia chủ. Sứ mệnh của KaThoDe là kiến tạo
                không gian sống đầy cảm hứng, ấm cúng và sang trọng.
              </Typography>
            </Box>
          </Paper>

          <Paper elevation={0} sx={{ ...rainbowShimmerStyle, flex: 1 }}>
            <Box className="box-content" sx={{ p: 5 }}>
              <Avatar sx={{ bgcolor: "#f7f4ef", width: 64, height: 64, mb: 3 }}>
                <VisibilityIcon fontSize="large" sx={{ color: "#a65f46" }} />
              </Avatar>
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, mb: 2, color: "#3e3636" }}
              >
                Tầm Nhìn
              </Typography>
              <Typography variant="body1" sx={{ color: "#8d8078" }}>
                Trở thành thương hiệu trang trí nội thất hàng đầu. Nơi khách
                hàng luôn tìm thấy sự khác biệt, đẳng cấp và dịch vụ tận tâm
                nhất với các xu hướng thiết kế thời thượng.
              </Typography>
            </Box>
          </Paper>
        </Stack>
      </Container>

      {/* 4. GIÁ TRỊ CỐT LÕI */}
      <Container maxWidth="lg" sx={{ mt: 10 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 5,
            textAlign: "center",
            color: "#3e3636",
            animation: `${fadeInUp} 0.8s ease-out 0.6s both`,
          }}
        >
          Giá Trị Cốt Lõi
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            justifyContent: "center",
            animation: `${fadeInUp} 0.8s ease-out 0.8s both`,
          }}
        >
          {[
            {
              icon: <DiamondIcon fontSize="large" />,
              title: "Chất lượng",
              desc: "Tuyển chọn kỹ lưỡng từng chi tiết.",
            },
            {
              icon: <StarIcon fontSize="large" />,
              title: "Thẩm mỹ",
              desc: "Vẻ đẹp thanh lịch vượt thời gian.",
            },
            {
              icon: <FavoriteIcon fontSize="large" />,
              title: "Tận tâm",
              desc: "Sự hài lòng là thước đo thành công.",
            },
            {
              icon: <EmojiObjectsIcon fontSize="large" />,
              title: "Sáng tạo",
              desc: "Giải pháp trang trí độc đáo nhất.",
            },
          ].map((item, index) => (
            <Paper
              key={index}
              elevation={0}
              sx={{
                ...rainbowShimmerStyle,
                width: { xs: "100%", sm: "45%", md: "22.5%" },
              }}
            >
              <Box className="box-content" sx={{ p: 4, textAlign: "center" }}>
                <Avatar
                  sx={{
                    bgcolor: "#f7f4ef",
                    color: "#a65f46",
                    width: 70,
                    height: 70,
                    mx: "auto",
                    mb: 2,
                  }}
                >
                  {item.icon}
                </Avatar>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, mb: 1, color: "#3e3636" }}
                >
                  {item.title}
                </Typography>
                <Typography variant="body2" sx={{ color: "#8d8078" }}>
                  {item.desc}
                </Typography>
              </Box>
            </Paper>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default About;
