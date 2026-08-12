import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Chip,
  Select,
  MenuItem,
  IconButton,
  CircularProgress,
  Drawer,
  Divider,
  List,
  ListItem,
  ListItemText,
  FormControl,
  InputLabel,
  TablePagination, // Đã thêm
} from "@mui/material";
import { Visibility, Close } from "@mui/icons-material";
import { toast } from "react-toastify";

import {
  getAllUsersAdminApi,
  updateUserRoleApi,
  updateUserStatusApi,
  getUserByIdAdminApi,
} from "../../apis/user.api";
import { useAuthStore } from "../../store/useAuthStore";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Lấy thông tin user hiện tại
  const currentUser = useAuthStore((state) => state.user);

  // State cho Drawer (Xem chi tiết)
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // States Bộ lọc
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // 1. LẤY DỮ LIỆU NGƯỜI DÙNG
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getAllUsersAdminApi();
        setUsers(data || []);
      } catch {
        toast.error("Lỗi khi tải danh sách người dùng!");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleRoleChange = async (userId, newRole) => {
    try {
      await updateUserRoleApi(userId, newRole);
      toast.success("Cập nhật phân quyền thành công!");
      setUsers((prevUsers) =>
        prevUsers.map((u) => (u._id === userId ? { ...u, role: newRole } : u)),
      );
    } catch (error) {
      toast.error(error.response?.data?.message || "Lỗi cập nhật quyền!");
    }
  };

  const handleStatusChange = async (userId, newStatus) => {
    try {
      await updateUserStatusApi(userId, newStatus);
      toast.success("Cập nhật trạng thái thành công!");
      setUsers((prevUsers) =>
        prevUsers.map((u) =>
          u._id === userId ? { ...u, status: newStatus } : u,
        ),
      );
    } catch (error) {
      toast.error(error.response?.data?.message || "Lỗi cập nhật trạng thái!");
    }
  };

  const handleViewDetails = async (userId) => {
    setDrawerOpen(true);
    setLoadingDetail(true);
    try {
      const data = await getUserByIdAdminApi(userId);
      setSelectedUser(data);
    } catch {
      toast.error("Lỗi khi tải chi tiết người dùng!");
      setDrawerOpen(false);
    } finally {
      setLoadingDetail(false);
    }
  };

  // 2. LOGIC LỌC DỮ LIỆU
  const filteredUsers = users.filter((user) => {
    const matchRole = roleFilter === "all" || user.role === roleFilter;
    const matchStatus = statusFilter === "all" || user.status === statusFilter;
    return matchRole && matchStatus;
  });

  // 3. XỬ LÝ PHÂN TRANG
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [prevFilters, setPrevFilters] = useState("");

  const currentFilters = `${roleFilter}-${statusFilter}`;

  // 🛠️ FIX LỖI CASCADING RENDER
  if (currentFilters !== prevFilters) {
    setPrevFilters(currentFilters);
    setPage(0);
  }

  const handleChangePage = (event, newPage) => setPage(newPage);

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Cắt mảng hiển thị theo trang
  const paginatedUsers = filteredUsers.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  // 4. GIAO DIỆN HIỂN THỊ
  return (
    <Box sx={{ fontFamily: "system-ui, sans-serif" }}>
      {/* GIAO DIỆN THANH CÔNG CỤ TÌM KIẾM / LỌC */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Typography variant="h5" fontWeight="bold" color="text.primary">
          Quản lý Người dùng
        </Typography>

        <Box sx={{ display: "flex", gap: 2 }}>
          <FormControl size="small" sx={{ minWidth: 160, bgcolor: "white" }}>
            <InputLabel>Lọc theo Quyền</InputLabel>
            <Select
              value={roleFilter}
              label="Lọc theo Quyền"
              onChange={(e) => setRoleFilter(e.target.value)}
              sx={{ borderRadius: 1 }}
            >
              <MenuItem value="all">Tất cả quyền hạn</MenuItem>
              <MenuItem value="customer">Chỉ Khách hàng</MenuItem>
              <MenuItem value="staff">Chỉ Nhân viên</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 160, bgcolor: "white" }}>
            <InputLabel>Lọc theo Trạng thái</InputLabel>
            <Select
              value={statusFilter}
              label="Lọc theo Trạng thái"
              onChange={(e) => setStatusFilter(e.target.value)}
              sx={{ borderRadius: 1 }}
            >
              <MenuItem value="all">Tất cả trạng thái</MenuItem>
              <MenuItem value="active">Đang hoạt động</MenuItem>
              <MenuItem value="inactive">Bị vô hiệu hóa</MenuItem>
              <MenuItem value="banned">Đã bị khóa</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      {/* BẢNG DANH SÁCH */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ borderRadius: 1, border: "1px solid", borderColor: "grey.200" }}
      >
        <Table>
          <TableHead sx={{ bgcolor: "grey.50" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>Người dùng</TableCell>
              <TableCell sx={{ fontWeight: "bold" }}>Liên hệ</TableCell>
              <TableCell sx={{ fontWeight: "bold", width: 150 }}>
                Phân quyền
              </TableCell>
              <TableCell sx={{ fontWeight: "bold", width: 150 }}>
                Trạng thái
              </TableCell>
              <TableCell sx={{ fontWeight: "bold", textAlign: "center" }}>
                Chi tiết
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {/* 🛠️ MAP THEO MẢNG ĐÃ PHÂN TRANG */}
            {paginatedUsers.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  align="center"
                  sx={{ py: 5, color: "text.secondary" }}
                >
                  Không tìm thấy người dùng nào phù hợp với bộ lọc.
                </TableCell>
              </TableRow>
            ) : (
              paginatedUsers.map((user) => {
                const isMe = currentUser._id === user._id;
                const amIAdmin = currentUser.role === "admin";
                const amIStaff = currentUser.role === "staff";
                const isTargetAdmin = user.role === "admin";

                const canEditRole = amIAdmin && !isTargetAdmin;
                const canEditStatus =
                  (amIAdmin && !isMe) ||
                  (amIStaff && !isTargetAdmin && user.role !== "staff");
                const canViewDetails = user.role === "customer";

                return (
                  <TableRow key={user._id} hover>
                    <TableCell
                      sx={{ display: "flex", alignItems: "center", gap: 2 }}
                    >
                      <Avatar src={user.avatar_url} alt={user.fullname} />
                      <Box>
                        <Typography variant="body2" fontWeight="600">
                          {user.fullname} {isMe && "(Bạn)"}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Ngày tham gia:{" "}
                          {new Date(user.created_at).toLocaleDateString(
                            "vi-VN",
                          )}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2">{user.email}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {user.phone || "Chưa cập nhật SĐT"}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Select
                        size="small"
                        value={user.role}
                        onChange={(e) =>
                          handleRoleChange(user._id, e.target.value)
                        }
                        disabled={!canEditRole}
                        sx={{
                          fontSize: "0.875rem",
                          borderRadius: 2,
                          bgcolor:
                            user.role === "admin"
                              ? "error.light"
                              : user.role === "staff"
                                ? "info.light"
                                : "transparent",
                          color:
                            user.role === "admin"
                              ? "error.main"
                              : user.role === "staff"
                                ? "info.main"
                                : "text.primary",
                          "& fieldset": { border: "none" },
                          "&.Mui-disabled": {
                            opacity: 0.7,
                            WebkitTextFillColor:
                              user.role === "admin"
                                ? "error.main"
                                : user.role === "staff"
                                  ? "info.main"
                                  : "text.primary",
                          },
                        }}
                      >
                        <MenuItem value="customer">Khách hàng</MenuItem>
                        <MenuItem value="staff">Nhân viên</MenuItem>
                        {user.role === "admin" && (
                          <MenuItem value="admin">Quản trị viên</MenuItem>
                        )}
                      </Select>
                    </TableCell>

                    <TableCell>
                      <Select
                        size="small"
                        value={user.status}
                        onChange={(e) =>
                          handleStatusChange(user._id, e.target.value)
                        }
                        disabled={!canEditStatus}
                        sx={{
                          fontSize: "0.875rem",
                          borderRadius: 2,
                          bgcolor:
                            user.status === "active"
                              ? "success.light"
                              : user.status === "inactive"
                                ? "warning.light"
                                : "error.light",
                          color:
                            user.status === "active"
                              ? "success.main"
                              : user.status === "inactive"
                                ? "warning.main"
                                : "error.main",
                          "& fieldset": { border: "none" },
                          "&.Mui-disabled": {
                            opacity: 0.7,
                            WebkitTextFillColor:
                              user.status === "active"
                                ? "success.main"
                                : user.status === "inactive"
                                  ? "warning.main"
                                  : "error.main",
                          },
                        }}
                      >
                        <MenuItem value="active">Hoạt động</MenuItem>
                        <MenuItem value="inactive">Vô hiệu hóa</MenuItem>
                        <MenuItem value="banned">Bị Khóa</MenuItem>
                      </Select>
                    </TableCell>

                    <TableCell align="center">
                      {canViewDetails ? (
                        <IconButton
                          color="primary"
                          onClick={() => handleViewDetails(user._id)}
                        >
                          <Visibility />
                        </IconButton>
                      ) : (
                        <Typography variant="caption" color="text.secondary">
                          Không áp dụng
                        </Typography>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* 🛠️ THANH PHÂN TRANG */}
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={filteredUsers.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelRowsPerPage="Số dòng mỗi trang:"
        labelDisplayedRows={({ from, to, count }) =>
          `${from}-${to} trên tổng số ${count}`
        }
      />

      {/* DRAWER XEM CHI TIẾT & LỊCH SỬ MUA HÀNG */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        disableRestoreFocus
      >
        <Box sx={{ width: { xs: "100vw", sm: 400 }, p: 3 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography variant="h6" fontWeight="bold">
              Hồ sơ chi tiết
            </Typography>
            <IconButton onClick={() => setDrawerOpen(false)}>
              <Close />
            </IconButton>
          </Box>
          <Divider sx={{ mb: 3 }} />

          {loadingDetail ? (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
              <CircularProgress />
            </Box>
          ) : selectedUser ? (
            <Box>
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}
              >
                <Avatar
                  src={selectedUser.avatar_url}
                  sx={{ width: 64, height: 64 }}
                />
                <Box>
                  <Typography variant="h6">{selectedUser.fullname}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedUser.email}
                  </Typography>
                </Box>
              </Box>

              <Typography
                variant="subtitle2"
                fontWeight="bold"
                color="primary"
                mb={1}
              >
                ĐỊA CHỈ GIAO HÀNG TỚI ({selectedUser.addresses?.length || 0})
              </Typography>
              <List sx={{ mb: 3 }}>
                {selectedUser.addresses?.map((addr, idx) => (
                  <ListItem
                    key={idx}
                    sx={{ bgcolor: "grey.50", mb: 1, borderRadius: 2 }}
                  >
                    <ListItemText
                      primary={
                        <Typography variant="body2" fontWeight="bold">
                          {addr.receiver_name || "Chưa cập nhật tên"} -{" "}
                          {addr.receiver_phone || "Chưa cập nhật SĐT"}
                        </Typography>
                      }
                      secondary={`${addr.street_detail || "Chưa có đường"}, ${
                        addr.ward?.name || "Chưa có xã/phường"
                      }, ${addr.district?.name || "Chưa có quận/huyện"}, ${
                        addr.province?.name || "Chưa có tỉnh/thành"
                      }`}
                    />
                  </ListItem>
                ))}
                {(!selectedUser.addresses ||
                  selectedUser.addresses.length === 0) && (
                  <Typography variant="body2" color="text.secondary">
                    Người dùng này chưa có địa chỉ giao hàng.
                  </Typography>
                )}
              </List>

              <Typography
                variant="subtitle2"
                fontWeight="bold"
                color="primary"
                mb={1}
              >
                LỊCH SỬ MUA HÀNG ({selectedUser.orders?.length || 0} đơn)
              </Typography>
              <List>
                {selectedUser.orders?.map((order) => (
                  <ListItem
                    key={order._id}
                    sx={{
                      border: "1px solid #eee",
                      mb: 1,
                      borderRadius: 2,
                      flexDirection: "column",
                      alignItems: "flex-start",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        width: "100%",
                        mb: 1,
                      }}
                    >
                      <Typography variant="body2" fontWeight="bold">
                        {order._id.substring(0, 8).toUpperCase()}
                      </Typography>
                      <Chip
                        size="small"
                        label={order.status}
                        color={
                          order.status === "delivered" ? "success" : "default"
                        }
                      />
                    </Box>
                    <Typography variant="body2">
                      Tổng tiền:{" "}
                      <b>{order.total_amount?.toLocaleString("vi-VN")} đ</b>
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(order.created_at).toLocaleString("vi-VN")}
                    </Typography>
                  </ListItem>
                ))}
                {(!selectedUser.orders || selectedUser.orders.length === 0) && (
                  <Typography variant="body2" color="text.secondary">
                    Người dùng này chưa có đơn hàng nào.
                  </Typography>
                )}
              </List>
            </Box>
          ) : null}
        </Box>
      </Drawer>
    </Box>
  );
}
