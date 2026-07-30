import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  IconButton,
  Divider,
  Box,
} from "@mui/material";
import { Close } from "@mui/icons-material";

export default function ReviewReplyDialog({
  open,
  onClose,
  onSubmit,
  reviewData,
}) {
  const [replyText, setReplyText] = useState("");
  const [prevOpenState, setPrevOpenState] = useState({ open: false, id: null });

  if (
    open !== prevOpenState.open ||
    (open && reviewData?._id !== prevOpenState.id)
  ) {
    setPrevOpenState({ open, id: reviewData?._id });
    if (open && reviewData) {
      setReplyText(reviewData.shop_reply?.comment || "");
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(replyText);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      disableRestoreFocus
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h6" component="div" fontWeight="bold">
          Phản hồi Khách hàng
        </Typography>
        <IconButton onClick={onClose} size="small">
          <Close />
        </IconButton>
      </DialogTitle>
      <Divider />
      <form onSubmit={handleSubmit}>
        <DialogContent>
          {reviewData && (
            <Box sx={{ p: 2, bgcolor: "grey.100", borderRadius: 1, mb: 3 }}>
              <Typography variant="body2" fontWeight="bold">
                Khách hàng:{" "}
                {reviewData.user_info?.fullname ||
                  reviewData.user_info?.full_name ||
                  "Ẩn danh"}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1, fontStyle: "italic" }}>
                "{reviewData.comment}"
              </Typography>
            </Box>
          )}

          <TextField
            autoFocus
            fullWidth
            multiline
            rows={4}
            label="Nội dung phản hồi của Shop"
            placeholder="Cảm ơn bạn đã tin tưởng và ủng hộ..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            required
          />
        </DialogContent>
        <Divider />
        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={onClose}
            color="inherit"
            sx={{ textTransform: "none" }}
          >
            Hủy
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ textTransform: "none" }}
          >
            Gửi phản hồi
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
