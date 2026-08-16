// client/src/pages/Profile.jsx
import {
  Box,
  Container,
  Typography,
  Paper,
  Tabs,
  Tab,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  useTheme,
  useMediaQuery,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import OrderHistoryTab from "../components/OrderHistoryTab";
import PersonalInfoTab from "../components/PersonalInfoTab";
import AddressFormDialog from "../components/AddressFormDialog";
import DeleteConfirmDialog from "../components/DeleteConfirmDialog";

import { useProfileLogic } from "../hooks/useProfileLogic";

export default function Profile() {
  const theme = useTheme();
  // Kiểm tra nếu là màn hình mobile (< 600px)
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Lấy TOÀN BỘ state và logic từ Custom Hook
  const {
    tabValue,
    setTabValue,
    profileData,
    setProfileData,
    avatarPreview,
    handleAvatarChange,
    addresses,
    openDialog,
    setOpenDialog,
    editingAddressId,
    receiverName,
    setReceiverName,
    receiverPhone,
    setReceiverPhone,
    selectedProvince,
    setSelectedProvince,
    selectedDistrict,
    setSelectedDistrict,
    selectedWard,
    setSelectedWard,
    streetDetail,
    setStreetDetail,
    openDeleteDialog,
    setOpenDeleteDialog,
    setAddressIdToDelete,
    handleUpdateInfo,
    handleOpenAddDialog,
    handleOpenEditDialog,
    handleSaveAddress,
    handleSetDefault,
    handleConfirmDeleteAddress,
  } = useProfileLogic();

  return (
    <Box
      sx={{
        bgcolor: "background.default",
        minHeight: "100vh",
        py: { xs: 3, md: 6 },
      }}
    >
      <Container maxWidth="md">
        <Typography
          variant="h4"
          fontWeight="bold"
          sx={{
            mb: { xs: 2.5, md: 4 },
            fontSize: { xs: "1.5rem", sm: "1.85rem", md: "2.125rem" },
          }}
        >
          Thông tin tài khoản
        </Typography>

        <Paper variant="outlined" sx={{ borderRadius: 1, overflow: "hidden" }}>
          {/* HEADER TABS - ĐÃ CĂN GIỮA MÀN TO & XÓA MŨI TÊN MÀN NHỎ */}
          <Box
            sx={{
              borderBottom: 1,
              borderColor: "divider",
              bgcolor: "secondary.light",
            }}
          >
            <Tabs
              value={tabValue}
              onChange={(e, val) => setTabValue(val)}
              // Màn nhỏ: scrollable | Màn to: standard
              variant={isMobile ? "scrollable" : "standard"}
              // Màn to: Căn giữa chính xác | Màn nhỏ: căn từ trái
              centered={!isMobile}
              // 🛠️ Tắt hoàn toàn 2 nút mũi tên < >
              scrollButtons={false}
              allowScrollButtonsMobile={false}
              sx={{
                "& .MuiTab-root": {
                  fontWeight: "bold",
                  textTransform: "none",
                  fontSize: { xs: "0.875rem", sm: "0.95rem", md: "1rem" },
                  px: { xs: 2, sm: 3 },
                  minWidth: { xs: "auto", sm: 140 },
                },
              }}
            >
              <Tab label="Thông tin cá nhân" />
              <Tab label="Địa chỉ giao hàng" />
              <Tab label="Đơn hàng của tôi" />
            </Tabs>
          </Box>

          <Box sx={{ p: { xs: 2.5, sm: 3, md: 5 } }}>
            {/* Tab 1: Thông tin cá nhân */}
            {tabValue === 0 && (
              <PersonalInfoTab
                profileData={profileData}
                setProfileData={setProfileData}
                avatarPreview={avatarPreview}
                handleAvatarChange={handleAvatarChange}
                handleUpdateInfo={handleUpdateInfo}
              />
            )}

            {/* Tab 2: Địa chỉ giao hàng */}
            {tabValue === 1 && (
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                  }}
                >
                  <Typography variant="h6" fontWeight="bold">
                    Địa chỉ đã lưu
                  </Typography>
                  <Button
                    startIcon={<AddIcon />}
                    variant="outlined"
                    onClick={handleOpenAddDialog}
                    sx={{ borderRadius: 0.5 }}
                  >
                    Thêm mới
                  </Button>
                </Box>

                {addresses.length === 0 ? (
                  <Typography
                    color="text.secondary"
                    py={4}
                    sx={{ textAlign: "center" }}
                  >
                    Bạn chưa có địa chỉ nào.
                  </Typography>
                ) : (
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                  >
                    {addresses.map((addr) => (
                      <Card
                        key={addr._id}
                        variant="outlined"
                        sx={{
                          borderRadius: 0.5,
                          borderColor: addr.is_default
                            ? "primary.main"
                            : "divider",
                        }}
                      >
                        <CardContent
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            p: { xs: 2, sm: 2.5 },
                          }}
                        >
                          <Box>
                            <Box
                              sx={{
                                display: "flex",
                                gap: 1,
                                mb: 0.5,
                                alignItems: "center",
                                flexWrap: "wrap",
                              }}
                            >
                              <Typography fontWeight="bold">
                                {addr.receiver_name}
                              </Typography>
                              {addr.is_default && (
                                <Chip
                                  icon={<CheckCircleIcon />}
                                  label="Mặc định"
                                  size="small"
                                  color="primary"
                                  sx={{ height: 20 }}
                                />
                              )}
                            </Box>
                            <Typography variant="body2" sx={{ mb: 0.5 }}>
                              Số điện thoại: {addr.receiver_phone}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {addr.street_detail}, {addr.ward?.name},{" "}
                              {addr.district?.name}, {addr.province?.name}
                            </Typography>
                          </Box>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                              flexShrink: 0,
                            }}
                          >
                            {!addr.is_default && (
                              <Button
                                size="small"
                                onClick={() => handleSetDefault(addr._id)}
                              >
                                Đặt làm mặc định
                              </Button>
                            )}
                            <IconButton
                              color="primary"
                              onClick={() => handleOpenEditDialog(addr)}
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                            <IconButton
                              color="error"
                              onClick={() => {
                                setAddressIdToDelete(addr._id);
                                setOpenDeleteDialog(true);
                              }}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        </CardContent>
                      </Card>
                    ))}
                  </Box>
                )}
              </Box>
            )}

            {/* Tab 3: Đơn hàng của tôi */}
            {tabValue === 2 && <OrderHistoryTab />}
          </Box>
        </Paper>
      </Container>

      {/* Dialogs */}
      <AddressFormDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        editingAddressId={editingAddressId}
        receiverName={receiverName}
        setReceiverName={setReceiverName}
        receiverPhone={receiverPhone}
        setReceiverPhone={setReceiverPhone}
        selectedProvince={selectedProvince}
        setSelectedProvince={setSelectedProvince}
        selectedDistrict={selectedDistrict}
        setSelectedDistrict={setSelectedDistrict}
        selectedWard={selectedWard}
        setSelectedWard={setSelectedWard}
        streetDetail={streetDetail}
        setStreetDetail={setStreetDetail}
        onSave={handleSaveAddress}
      />

      <DeleteConfirmDialog
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
        onConfirm={handleConfirmDeleteAddress}
      />
    </Box>
  );
}
