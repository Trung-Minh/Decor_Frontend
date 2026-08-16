// client/src/utils/animations.js
import { keyframes } from "@mui/system";

export const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const lightSweep = keyframes`
  0% { left: -150%; }
  100% { left: 200%; }
`;

export const rotateRainbow = keyframes`
  0% { transform: translate(-50%, -50%) rotate(0deg); }
  100% { transform: translate(-50%, -50%) rotate(360deg); }
`;

export const rainbowShimmerStyle = {
  position: "relative",
  overflow: "hidden",
  borderRadius: "12px",
  padding: "1.5px",
  background: "#ded0b6",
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
