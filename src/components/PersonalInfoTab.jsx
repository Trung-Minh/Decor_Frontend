// client/src/components/PersonalInfoTab.jsx
import { Box, TextField, Button, Avatar } from "@mui/material";

export default function PersonalInfoTab({
  profileData,
  setProfileData,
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
          label="Avatar URL"
          value={profileData.avatar_url || ""}
          onChange={(e) =>
            setProfileData({ ...profileData, avatar_url: e.target.value })
          }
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
            label="Email Address"
            disabled
            value={profileData.email}
          />
        </Box>
        <Box>
          <TextField
            fullWidth
            label="Full Name"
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
            label="Phone Number"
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
            sx={{ fontWeight: "bold", px: 4 }}
          >
            Save Changes
          </Button>
        </Box>
      </Box>
    </form>
  );
}
