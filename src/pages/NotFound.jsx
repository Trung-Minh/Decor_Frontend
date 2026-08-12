// client/src/pages/NotFound.jsx
import { Box, Typography, Button, Container } from "@mui/material";
import { Link } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";
import SearchOffIcon from "@mui/icons-material/SearchOff";

export default function NotFound() {
  return (
    <Container maxWidth="md">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "80vh",
          textAlign: "center",
          py: 10,
        }}
      >
        <SearchOffIcon
          sx={{
            fontSize: 100,
            color: "primary.light",
            mb: 2,
            opacity: 0.8,
          }}
        />

        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: "5rem", md: "8rem" },
            fontWeight: 900,
            color: "primary.main",
            letterSpacing: 5,
            lineHeight: 1,
            mb: 2,
          }}
        >
          404
        </Typography>

        <Typography
          variant="h4"
          fontWeight="bold"
          color="text.primary"
          gutterBottom
        >
          Ôi không! Lạc đường rồi...
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 4, maxWidth: 500, lineHeight: 1.6 }}
        >
          Trang bạn đang tìm kiếm dường như không tồn tại, đã bị xóa hoặc đường
          dẫn bị sai. Đừng lo lắng, hãy quay lại trang chủ để tiếp tục mua sắm
          nhé!
        </Typography>

        <Button
          component={Link}
          to="/"
          variant="contained"
          size="large"
          startIcon={<HomeIcon />}
          sx={{
            borderRadius: 2,
            px: 4,
            py: 1.5,
            fontWeight: "bold",
            textTransform: "none",
            fontSize: "1.1rem",
          }}
          disableElevation
        >
          Trở về Trang chủ
        </Button>
      </Box>
    </Container>
  );
}
