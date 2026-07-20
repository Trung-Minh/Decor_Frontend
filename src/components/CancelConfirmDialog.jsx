// client/src/components/CancelConfirmDialog.jsx
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
} from "@mui/material";

export default function CancelConfirmDialog({ open, onClose, onConfirm }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{ paper: { sx: { borderRadius: 1, p: 1 } } }}
    >
      <DialogTitle fontWeight="bold" sx={{ pb: 1 }}>
        Hủy Đơn Hàng
      </DialogTitle>
      <DialogContent>
        <Typography variant="body1" color="text.secondary">
          Bạn có chắc chắn muốn hủy đơn hàng này không? Hành động này không thể
          hoàn tác.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ p: 2, gap: 1 }}>
        <Button
          onClick={onClose}
          color="inherit"
          variant="text"
          sx={{ textTransform: "none", fontWeight: "bold" }}
        >
          Đóng
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color="error"
          disableElevation
          sx={{
            textTransform: "none",
            fontWeight: "bold",
            px: 3,
            borderRadius: 2,
          }}
        >
          Xác nhận hủy
        </Button>
      </DialogActions>
    </Dialog>
  );
}
