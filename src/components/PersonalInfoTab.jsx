// client/src/components/PersonalInfoTab.jsx
import {
  Box,
  TextField,
  Button,
  Avatar,
  IconButton,
  Badge,
} from "@mui/material";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";

export default function PersonalInfoTab({
  profileData,
  setProfileData,
  avatarPreview,
  handleAvatarChange,
  handleUpdateInfo,
}) {
  return (
    <form onSubmit={handleUpdateInfo}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          mb: 4,
        }}
      >
        {/* Nút Upload ẩn */}
        <input
          accept="image/*"
          id="avatar-upload"
          type="file"
          style={{ display: "none" }}
          onChange={handleAvatarChange}
        />

        {/* Khung Avatar có icon máy ảnh */}
        <label htmlFor="avatar-upload" style={{ cursor: "pointer" }}>
          <Badge
            overlap="circular"
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            badgeContent={
              <IconButton
                component="span"
                sx={{
                  bgcolor: "white",
                  boxShadow: 2,
                  "&:hover": { bgcolor: "grey.200" },
                }}
              >
                <PhotoCameraIcon color="primary" />
              </IconButton>
            }
          >
            <Avatar
              src={avatarPreview || profileData.avatar_url}
              sx={{
                width: 120,
                height: 120,
                bgcolor: "primary.main",
                fontSize: "3rem",
                boxShadow: 2,
              }}
            />
          </Badge>
        </label>

        <TextField
          size="small"
          fullWidth
          label="Đường dẫn Avatar"
          value={profileData.avatar_url || ""}
          onChange={(e) =>
            setProfileData({ ...profileData, avatar_url: e.target.value })
          }
          sx={{ mt: 3 }}
        />
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
          gap: 3,
        }}
      >
        <Box sx={{ gridColumn: { xs: "1 / -1", md: "span 2" } }}>
          <TextField
            fullWidth
            label="Địa chỉ Email"
            disabled
            value={profileData.email}
          />
        </Box>
        <Box>
          <TextField
            fullWidth
            label="Họ và tên"
            required
            value={profileData.fullname}
            onChange={(e) =>
              setProfileData({ ...profileData, fullname: e.target.value })
            }
          />
        </Box>
        <Box>
          <TextField
            fullWidth
            label="Số điện thoại"
            value={profileData.phone}
            onChange={(e) =>
              setProfileData({ ...profileData, phone: e.target.value })
            }
          />
        </Box>
        <Box sx={{ gridColumn: { xs: "1 / -1", md: "span 2" } }}>
          <Button
            type="submit"
            variant="contained"
            size="large"
            sx={{ fontWeight: "bold", px: 4, borderRadius: 0.5 }}
          >
            Lưu thay đổi
          </Button>
        </Box>
      </Box>
    </form>
  );
}
