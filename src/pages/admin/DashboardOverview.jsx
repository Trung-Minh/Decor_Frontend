import { useState, useEffect } from "react";
import {
  Box,
  Card,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
} from "@mui/material";
// 🛠️ Bổ sung thêm icon LocalShipping
import {
  AttachMoney,
  ShoppingCart,
  PersonAdd,
  LocalShipping,
} from "@mui/icons-material";

import { toast } from "react-toastify";
import { getDashboardStatsApi } from "../../apis/dashboard.api";

const StatCard = ({ title, value, icon, color }) => (
  <Card
    sx={{
      height: "100%",
      display: "flex",
      alignItems: "center",
      p: 3,
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      borderRadius: 3,
      border: "1px solid",
      borderColor: "grey.100",
    }}
  >
    <Box
      sx={{
        bgcolor: `${color}.light`,
        p: 2,
        borderRadius: "16px",
        color: `${color}.main`,
        mr: 3,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {icon}
    </Box>
    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
      <Typography
        variant="body2"
        color="text.secondary"
        fontWeight="600"
        sx={{
          mb: 0.5,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {title}
      </Typography>
      <Typography variant="h5" fontWeight="800" color="text.primary">
        {value}
      </Typography>
    </Box>
  </Card>
);

export default function DashboardOverview() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const currentMonth = new Date().getMonth() + 1;

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStatsApi();
        setStats(data);
      } catch {
        toast.error("Lỗi lấy dữ liệu thống kê!");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <Typography
        variant="h5"
        fontWeight="bold"
        mb={4}
        sx={{ color: "text.primary" }}
      >
        Thống kê tháng {currentMonth}
      </Typography>

      {/* 🛠️ SỬ DỤNG CSS GRID ĐỂ CHIA CỘT */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr", // Mobile 1 cột
            sm: "repeat(2, 1fr)", // Tablet 2 cột
            lg: "repeat(4, 1fr)", // Màn hình rộng 4 cột
          },
          gap: 3,
          mb: 5,
        }}
      >
        <StatCard
          title="Tổng doanh thu"
          value={`${stats?.totalRevenue?.toLocaleString("vi-VN")} đ`}
          icon={<AttachMoney fontSize="large" />}
          color="success"
        />

        <StatCard
          title="Đơn thành công"
          value={stats?.totalOrders}
          icon={<ShoppingCart fontSize="large" />}
          color="primary"
        />

        {/* 🛠️ CARD MỚI: ĐƠN CHỜ XỬ LÝ */}
        <StatCard
          title="Đơn đang xử lý"
          value={stats?.pendingOrders}
          icon={<LocalShipping fontSize="large" />}
          color="info"
        />

        <StatCard
          title="Khách hàng mới"
          value={stats?.newCustomers}
          icon={<PersonAdd fontSize="large" />}
          color="warning"
        />
      </Box>

      <Typography
        variant="h6"
        fontWeight="bold"
        mb={3}
        sx={{ color: "text.primary" }}
      >
        Top 10 Sản phẩm bán chạy nhất
      </Typography>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ borderRadius: 3, border: "1px solid", borderColor: "grey.200" }}
      >
        <Table>
          <TableHead sx={{ bgcolor: "grey.50" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold", py: 2 }}>Sản phẩm</TableCell>
              <TableCell align="center" sx={{ fontWeight: "bold", py: 2 }}>
                Đã bán
              </TableCell>
              <TableCell align="right" sx={{ fontWeight: "bold", py: 2 }}>
                Doanh thu mang lại
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {stats?.topProducts?.map((product) => (
              <TableRow
                key={product._id}
                hover
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell
                  sx={{ display: "flex", alignItems: "center", gap: 3, py: 2 }}
                >
                  <img
                    src={product.image || "/placeholder.jpg"}
                    alt={product.name}
                    style={{
                      width: 56,
                      height: 56,
                      objectFit: "cover",
                      borderRadius: 8,
                      border: "1px solid #eee",
                    }}
                  />
                  <Typography variant="body1" fontWeight="500">
                    {product.name}
                  </Typography>
                </TableCell>
                <TableCell align="center" sx={{ py: 2 }}>
                  <Typography variant="body1" fontWeight="bold" color="primary">
                    {product.totalSold}
                  </Typography>
                </TableCell>
                <TableCell align="right" sx={{ py: 2 }}>
                  <Typography
                    variant="body1"
                    fontWeight="bold"
                    color="success.main"
                  >
                    {product.revenue?.toLocaleString("vi-VN")} đ
                  </Typography>
                </TableCell>
              </TableRow>
            ))}
            {!stats?.topProducts?.length && (
              <TableRow>
                <TableCell
                  colSpan={3}
                  align="center"
                  sx={{ py: 5, color: "text.secondary" }}
                >
                  Chưa có dữ liệu bán hàng tháng này.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
