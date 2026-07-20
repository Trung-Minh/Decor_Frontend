// client/src/components/AddressSelectionDialog.jsx
import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Button,
  Radio,
  RadioGroup,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

export default function AddressSelectionDialog({
  open,
  onClose,
  addresses,
  currentAddressId,
  onConfirmAddress,
  onOpenAddForm,
}) {
  const [tempAddressId, setTempAddressId] = useState("");

  const [prevOpen, setPrevOpen] = useState(open);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setTempAddressId(currentAddressId);
    }
  }

  const handleConfirm = () => {
    onConfirmAddress(tempAddressId);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle fontWeight="bold">Chọn địa chỉ giao hàng</DialogTitle>
      <DialogContent dividers>
        <RadioGroup
          value={tempAddressId}
          onChange={(e) => setTempAddressId(e.target.value)}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {addresses.map((addr) => (
              <Box
                key={addr._id}
                onClick={() => setTempAddressId(addr._id)}
                sx={{
                  border: "1px solid",
                  borderColor:
                    tempAddressId === addr._id ? "primary.main" : "divider",
                  bgcolor:
                    tempAddressId === addr._id
                      ? "rgba(166, 95, 70, 0.04)"
                      : "transparent",
                  borderRadius: 0.5,
                  p: 2,
                  display: "flex",
                  gap: 2,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                <Radio value={addr._id} sx={{ mt: -1 }} />
                <Box>
                  <Typography fontWeight="bold">
                    {addr.receiver_name} | {addr.receiver_phone}
                    {addr.is_default && (
                      <span
                        style={{
                          color: "red",
                          fontSize: "0.8rem",
                          marginLeft: "8px",
                        }}
                      >
                        (Mặc định)
                      </span>
                    )}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {addr.street_detail}, {addr.ward?.name},{" "}
                    {addr.district?.name}, {addr.province?.name}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </RadioGroup>
        <Button
          startIcon={<AddIcon />}
          fullWidth
          variant="outlined"
          sx={{ mt: 3, borderStyle: "dashed" }}
          onClick={onOpenAddForm}
        >
          Thêm địa chỉ mới
        </Button>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} color="inherit">
          Hủy
        </Button>
        <Button variant="contained" onClick={handleConfirm}>
          Xác nhận
        </Button>
      </DialogActions>
    </Dialog>
  );
}
