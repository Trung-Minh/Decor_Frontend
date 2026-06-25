import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Tabs,
  Tab,
  TextField,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AddIcon from "@mui/icons-material/Add";
import { toast } from "react-toastify";

import { useAuthStore } from "../store/useAuthStore";
import {
  getProfileApi,
  updateProfileApi,
  addAddressApi,
  setDefaultAddressApi,
} from "../apis/user.api";

export default function Profile() {
  const { user, accessToken, updateUser } = useAuthStore();

  console.log("Dữ liệu user hiện tại trong Store:", user);
  const [tabValue, setTabValue] = useState(0);

  const [profileData, setProfileData] = useState({
    fullname: "",
    phone: "",
    email: "",
    avatar_url: "",
  });

  const [addresses, setAddresses] = useState([]);

  // States cho Add Address Dialog
  const [openDialog, setOpenDialog] = useState(false);
  const [newAddress, setNewAddress] = useState({
    street_detail: "",
    ward_name: "",
    province_name: "",
  });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await getProfileApi();
        setProfileData({
          fullname: data.fullname || "",
          phone: data.phone || "",
          email: data.email || "",
          avatar_url: data.avatar_url || "",
        });
        setAddresses(data.addresses || []);
      } catch (e) {
        toast.error(
          "Lỗi khi tải thông tin: " + (e.response?.data?.message || ""),
        );
      }
    };
    if (accessToken) fetchUserData();
  }, [accessToken]);

  // Handle Update Profile
  const handleUpdateInfo = async (e) => {
    e.preventDefault();
    try {
      const res = await updateProfileApi({
        fullname: profileData.fullname,
        phone: profileData.phone,
        avatar_url: profileData.avatar_url,
      });
      toast.success("Cập nhật thông tin thành công!");
      updateUser({
        fullname: res.user.fullname,
        phone: res.user.phone,
        avatar_url: res.user.avatar_url,
      });
    } catch (e) {
      toast.error(e.response?.data?.message || "Cập nhật thất bại");
    }
  };

  // Handle Add Address
  const handleAddAddress = async () => {
    try {
      if (
        !newAddress.street_detail ||
        !newAddress.ward_name ||
        !newAddress.province_name
      ) {
        return toast.warning("Vui lòng điền đủ thông tin địa chỉ!");
      }
      const res = await addAddressApi(newAddress);
      setAddresses(res.user.addresses);
      setOpenDialog(false);
      setNewAddress({ street_detail: "", ward_name: "", province_name: "" });
      toast.success("Đã thêm địa chỉ mới!");
    } catch (e) {
      toast.error(
        "Thêm địa chỉ thất bại: " + (e.response?.data?.message || ""),
      );
    }
  };

  // Handle Set Default Address
  const handleSetDefault = async (addressId) => {
    try {
      const res = await setDefaultAddressApi(addressId);
      setAddresses(res.user.addresses);
      toast.success("Đã thay đổi địa chỉ mặc định!");
    } catch (e) {
      toast.error(
        "Không thể thay đổi địa chỉ: " + (e.response?.data?.message || ""),
      );
    }
  };

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: 6 }}>
      <Container maxWidth="md">
        <Typography variant="h4" fontWeight="bold" sx={{ mb: 4 }}>
          My Account
        </Typography>

        <Paper variant="outlined" sx={{ borderRadius: 3, overflow: "hidden" }}>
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
                label="Personal Info"
                sx={{ fontWeight: "bold", textTransform: "none" }}
              />
              <Tab
                label="Addresses"
                sx={{ fontWeight: "bold", textTransform: "none" }}
              />
            </Tabs>
          </Box>

          <Box sx={{ p: { xs: 3, md: 5 } }}>
            {/* TAB 1: THÔNG TIN CÁ NHÂN */}
            {tabValue === 0 && (
              <form onSubmit={handleUpdateInfo}>
                <Box
                  sx={{
                    gridColumn: "span 12",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <Avatar
                    src={profileData.avatar_url}
                    sx={{
                      width: 100,
                      height: 100,
                      mb: 2,
                      bgcolor: "primary.main",
                      fontSize: "3rem",
                    }}
                  />
                  <TextField
                    fullWidth
                    size="small"
                    label="Avatar"
                    value={profileData.avatar_url || ""}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        avatar_url: e.target.value,
                      })
                    }
                    placeholder="https://example.com/my-avatar.png"
                  />
                </Box>

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(12, 1fr)",
                    gap: 3,
                  }}
                >
                  <Box sx={{ gridColumn: "span 12" }}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      disabled
                      value={profileData.email}
                      helperText="Bạn không thể thay đổi địa chỉ email đăng nhập."
                    />
                  </Box>
                  <Box sx={{ gridColumn: { xs: "span 12", md: "span 6" } }}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      required
                      value={profileData.fullname}
                      onChange={(e) =>
                        setProfileData({
                          ...profileData,
                          fullname: e.target.value,
                        })
                      }
                    />
                  </Box>
                  <Box sx={{ gridColumn: { xs: "span 12", md: "span 6" } }}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      value={profileData.phone}
                      onChange={(e) =>
                        setProfileData({
                          ...profileData,
                          phone: e.target.value,
                        })
                      }
                    />
                  </Box>
                  <Box sx={{ gridColumn: "span 12" }}>
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      sx={{ fontWeight: "bold", px: 4 }}
                    >
                      Save Changes
                    </Button>
                  </Box>
                </Box>
              </form>
            )}

            {/* TAB 2: QUẢN LÝ ĐỊA CHỈ */}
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
                    Saved Addresses
                  </Typography>
                  <Button
                    startIcon={<AddIcon />}
                    variant="outlined"
                    onClick={() => setOpenDialog(true)}
                  >
                    Add New
                  </Button>
                </Box>

                {addresses.length === 0 ? (
                  <Typography
                    color="text.secondary"
                    py={4}
                    sx={{
                      textAlign: "center",
                    }}
                  >
                    Bạn chưa có địa chỉ nào. Hãy thêm một địa chỉ để nhận hàng!
                  </Typography>
                ) : (
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                  >
                    {addresses.map((addr) => (
                      <Box key={addr._id}>
                        <Card
                          variant="outlined"
                          sx={{
                            borderRadius: 2,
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
                                  mb: 1,
                                  alignItems: "center",
                                }}
                              >
                                <Typography fontWeight="bold">
                                  {user?.fullname || "User"}
                                </Typography>
                                {addr.is_default && (
                                  <Chip
                                    icon={<CheckCircleIcon />}
                                    label="Default"
                                    size="small"
                                    color="primary"
                                    sx={{ height: 20 }}
                                  />
                                )}
                              </Box>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                {addr.street_detail},{" "}
                                {addr.ward?.name || addr.ward_name},{" "}
                                {addr.province?.name || addr.province_name}
                              </Typography>
                            </Box>
                            {!addr.is_default && (
                              <Button
                                size="small"
                                variant="text"
                                onClick={() => handleSetDefault(addr._id)}
                              >
                                Set as Default
                              </Button>
                            )}
                          </CardContent>
                        </Card>
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>
            )}
          </Box>
        </Paper>
      </Container>

      {/* MODAL THÊM ĐỊA CHỈ */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle fontWeight="bold">Add New Address</DialogTitle>
        <DialogContent dividers>
          {/* 🛠️ SỬA TẠI ĐÂY: Thay Grid trong Dialog bằng Box grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(12, 1fr)",
              gap: 2,
              mt: 0.5,
            }}
          >
            <Box sx={{ gridColumn: { xs: "span 12", md: "span 6" } }}>
              <TextField
                fullWidth
                label="Province/City"
                size="small"
                required
                value={newAddress.province_name}
                onChange={(e) =>
                  setNewAddress({
                    ...newAddress,
                    province_name: e.target.value,
                  })
                }
              />
            </Box>
            <Box sx={{ gridColumn: { xs: "span 12", md: "span 6" } }}>
              <TextField
                fullWidth
                label="Ward/District"
                size="small"
                required
                value={newAddress.ward_name}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, ward_name: e.target.value })
                }
              />
            </Box>
            <Box sx={{ gridColumn: "span 12" }}>
              <TextField
                fullWidth
                label="Street Detail (House number, Street name...)"
                size="small"
                required
                value={newAddress.street_detail}
                onChange={(e) =>
                  setNewAddress({
                    ...newAddress,
                    street_detail: e.target.value,
                  })
                }
              />
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenDialog(false)} color="inherit">
            Cancel
          </Button>
          <Button
            onClick={handleAddAddress}
            variant="contained"
            disableElevation
          >
            Save Address
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
