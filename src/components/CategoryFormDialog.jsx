import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  IconButton,
  Divider,
} from "@mui/material";
import { Close } from "@mui/icons-material";

const defaultCategoryState = {
  name: "",
  description: "",
};

export default function CategoryFormDialog({
  open,
  onClose,
  onSubmit,
  initialData,
}) {
  const [formData, setFormData] = useState(defaultCategoryState);
  const [prevOpen, setPrevOpen] = useState(false);

  if (open && !prevOpen) {
    setPrevOpen(true);
    setFormData(
      initialData
        ? {
            name: initialData.name || "",
            description: initialData.description || "",
          }
        : defaultCategoryState,
    );
  } else if (!open && prevOpen) {
    setPrevOpen(false);
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      disableRestoreFocus // 🛠️ FIX LỖI 2: TRÁNH XUNG ĐỘT FOCUS KHI MỞ/ĐÓNG DIALOG
      slotProps={{ paper: { sx: { borderRadius: 1 } } }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          bgcolor: "grey.50",
        }}
      >
        {/* 🛠️ FIX LỖI 1: THÊM component="div" ĐỂ KHÔNG SINH RA THẺ <h6> TRONG <h2> */}
        <Typography variant="h6" component="div" fontWeight="bold">
          {initialData ? "Chỉnh sửa danh mục" : "Thêm danh mục mới"}
        </Typography>
        <IconButton onClick={onClose} size="small">
          <Close />
        </IconButton>
      </DialogTitle>
      <Divider />

      <form onSubmit={handleSubmit}>
        <DialogContent sx={{ p: 3 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            <TextField
              label="Tên danh mục *"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              fullWidth
              size="small"
              placeholder="VD: Bàn ghế nội thất, Đèn trang trí..."
            />
            <TextField
              label="Mô tả danh mục"
              name="description"
              value={formData.description}
              onChange={handleChange}
              multiline
              rows={3}
              fullWidth
              size="small"
              placeholder="Nhập mô tả ngắn về danh mục này..."
            />
          </Box>
        </DialogContent>
        <Divider />
        <DialogActions sx={{ p: 2, bgcolor: "grey.50" }}>
          <Button
            onClick={onClose}
            color="inherit"
            sx={{ textTransform: "none" }}
          >
            Hủy bỏ
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ borderRadius: 0.5, textTransform: "none", px: 4 }}
          >
            {initialData ? "Lưu thay đổi" : "Tạo danh mục"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
