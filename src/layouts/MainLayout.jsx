import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export default function MainLayout() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      {/* Thanh điều hướng phía trên cố định */}
      <Navbar />

      {/* Khu vực nội dung chính thay đổi theo trang */}
      <Box
        component="main"
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          width: "100%",
        }}
      >
        <Outlet />
      </Box>

      {/* Chân trang cố định phía dưới */}
      <Footer />
    </Box>
  );
}
