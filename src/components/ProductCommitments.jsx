// client/src/components/ProductCommitments.jsx
import { Box, Typography } from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import ReplayIcon from "@mui/icons-material/Replay";
import SecurityIcon from "@mui/icons-material/Security";

export function ProductCommitments() {
  return (
    <Box sx={{ mt: 6, pt: 6, borderTop: "1px solid", borderColor: "divider" }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
          gap: 3,
          mb: 6,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            p: 2,
            bgcolor: "secondary.light",
            borderRadius: 2,
          }}
        >
          <LocalShippingIcon color="primary" fontSize="large" />
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">
              Free Shipping
            </Typography>
            <Typography variant="body2" color="text.secondary">
              On orders over $50
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            p: 2,
            bgcolor: "secondary.light",
            borderRadius: 2,
          }}
        >
          <ReplayIcon color="primary" fontSize="large" />
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">
              Easy Returns
            </Typography>
            <Typography variant="body2" color="text.secondary">
              30-day return policy
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            p: 2,
            bgcolor: "secondary.light",
            borderRadius: 2,
          }}
        >
          <SecurityIcon color="primary" fontSize="large" />
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">
              Secure Payment
            </Typography>
            <Typography variant="body2" color="text.secondary">
              100% encrypted
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
