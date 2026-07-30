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

const defaultBrandState = {
  name: "",
  description: "",
};

export default function BrandFormDialog({
  open,
  onClose,
  onSubmit,
  initialData,
}) {
  const [formData, setFormData] = useState(defaultBrandState);
  const [prevOpen, setPrevOpen] = useState(false);

  if (open && !prevOpen) {
    setPrevOpen(true);
    setFormData(
      initialData
        ? {
            name: initialData.name || "",
            description: initialData.description || "",
          }
        : defaultBrandState,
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
      disableRestoreFocus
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
        <Typography variant="h6" component="div" fontWeight="bold">
          {initialData ? "Chỉnh sửa thương hiệu" : "Thêm thương hiệu mới"}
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
              label="Tên thương hiệu *"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              fullWidth
              size="small"
              placeholder="VD: Ikea, Index Living, BoConcept..."
            />
            <TextField
              label="Mô tả thương hiệu"
              name="description"
              value={formData.description}
              onChange={handleChange}
              multiline
              rows={3}
              fullWidth
              size="small"
              placeholder="Nhập mô tả ngắn về thương hiệu này..."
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
            {initialData ? "Lưu thay đổi" : "Tạo thương hiệu"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
