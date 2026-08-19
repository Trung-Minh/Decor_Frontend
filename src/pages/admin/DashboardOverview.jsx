// client/src/pages/admin/DashboardOverview.jsx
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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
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
      p: { xs: 2, sm: 2.5 },
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      borderRadius: 0.5,
      border: "1px solid",
      borderColor: "grey.100",
    }}
  >
    <Box
      sx={{
        bgcolor: `${color}.light`,
        p: 1.5,
        borderRadius: 1,
        color: `${color}.main`,
        mr: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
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

      <Typography
        title={String(value)}
        sx={{
          fontWeight: "bold",
          fontSize: { xs: "1.15rem", sm: "1.25rem", xl: "1.4rem" },
          whiteSpace: "nowrap",
          lineHeight: 1,
        }}
      >
        {value}
      </Typography>
    </Box>
  </Card>
);

export default function DashboardOverview() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const data = await getDashboardStatsApi({ month, year });
        setStats(data);
      } catch {
        toast.error("Lỗi lấy dữ liệu thống kê!");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [month, year]);

  return (
    <Box sx={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
      {/* HEADER TỔNG QUAN + BỘ CHỌN THÁNG/NĂM */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 4,
        }}
      >
        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{ color: "text.primary" }}
        >
          Thống kê tháng {month}/{year}
        </Typography>

        {/* DROPDOWN CHỌN THÁNG & NĂM */}
        <Box sx={{ display: "flex", gap: 2 }}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Tháng</InputLabel>
            <Select
              value={month}
              label="Tháng"
              onChange={(e) => setMonth(Number(e.target.value))}
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                <MenuItem key={m} value={m}>
                  Tháng {m}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Năm</InputLabel>
            <Select
              value={year}
              label="Năm"
              onChange={(e) => setYear(Number(e.target.value))}
            >
              {[2024, 2025, 2026].map((y) => (
                <MenuItem key={y} value={y}>
                  Năm {y}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {/* CARDS THỐNG KÊ */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                lg: "repeat(4, 1fr)",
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

          {/* BẢNG TOP SẢN PHẨM BÁN CHẠY */}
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
            sx={{
              borderRadius: 1,
              border: "1px solid",
              borderColor: "grey.200",
            }}
          >
            <Table>
              <TableHead sx={{ bgcolor: "grey.50" }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: "bold", py: 2 }}>
                    Sản phẩm
                  </TableCell>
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
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2.5,
                        py: 2,
                      }}
                    >
                      <img
                        src={product.image || "/placeholder.jpg"}
                        alt={product.name}
                        style={{
                          width: 52,
                          height: 52,
                          objectFit: "contain",
                          borderRadius: 6,
                          border: "1px solid #eee",
                          padding: 4,
                          flexShrink: 0,
                        }}
                      />
                      <Typography variant="body1" fontWeight="500">
                        {product.name}
                      </Typography>
                    </TableCell>
                    <TableCell align="center" sx={{ py: 2 }}>
                      <Typography
                        variant="body1"
                        fontWeight="bold"
                        color="primary"
                      >
                        {product.totalSold}
                      </Typography>
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{ py: 2, whiteSpace: "nowrap" }}
                    >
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
                      Chưa có dữ liệu bán hàng trong tháng {month}/{year}.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}
    </Box>
  );
}
