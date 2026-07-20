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
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import { useProfileLogic } from "../hooks/useProfileLogic";

// Import components con
import OrderHistoryTab from "../components/OrderHistoryTab";
import PersonalInfoTab from "../components/PersonalInfoTab";
import AddressFormDialog from "../components/AddressFormDialog";
import DeleteConfirmDialog from "../components/DeleteConfirmDialog";

export default function Profile() {
  // Lấy TOÀN BỘ state và logic từ Custom Hook
  const {
    tabValue,
    setTabValue,
    profileData,
    setProfileData,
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
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: 6 }}>
      <Container maxWidth="md">
        <Typography variant="h4" fontWeight="bold" sx={{ mb: 4 }}>
          Thông tin tài khoản
        </Typography>
        <Paper variant="outlined" sx={{ borderRadius: 1, overflow: "hidden" }}>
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
              centered
            >
              <Tab
                label="Thông tin cá nhân"
                sx={{ fontWeight: "bold", textTransform: "none" }}
              />
              <Tab
                label="Địa chỉ giao hàng"
                sx={{ fontWeight: "bold", textTransform: "none" }}
              />
              <Tab
                label="Đơn hàng của tôi"
                sx={{ fontWeight: "bold", textTransform: "none" }}
              />
            </Tabs>
          </Box>

          <Box sx={{ p: { xs: 3, md: 5 } }}>
            {/* {{ Thông tin cá nhân }} */}
            {tabValue === 0 && (
              <PersonalInfoTab
                profileData={profileData}
                setProfileData={setProfileData}
                handleUpdateInfo={handleUpdateInfo}
              />
            )}

            {/* {{ Địa chỉ giao hàng }} */}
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
                          }}
                        >
                          <Box>
                            <Box
                              sx={{
                                display: "flex",
                                gap: 1,
                                mb: 0.5,
                                alignItems: "center",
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
                              Phone: {addr.receiver_phone}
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

            {/* {{ Đơn hàng của tôi }} */}
            {tabValue === 2 && <OrderHistoryTab />}
          </Box>
        </Paper>
      </Container>

      {/* Đính kèm các Dialogs độc lập */}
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
