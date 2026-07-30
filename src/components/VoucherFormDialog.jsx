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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
} from "@mui/material";
import { Close } from "@mui/icons-material";

const formatDateTimeLocal = (dateValue) => {
  if (!dateValue) return "";
  const d = new Date(dateValue);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
};

const defaultVoucherState = {
  code: "",
  category: "order",
  discount_value: "",
  discount_type: "percent",
  min_order_amount: "",
  usage_limit: "",
  start_date: "",
  end_date: "",
  is_public: true,
};

export default function VoucherFormDialog({
  open,
  onClose,
  onSubmit,
  initialData,
}) {
  const [formData, setFormData] = useState(defaultVoucherState);
  const [prevOpen, setPrevOpen] = useState(false);

  if (open && !prevOpen) {
    setPrevOpen(true);
    if (initialData) {
      setFormData({
        ...initialData,
        start_date: formatDateTimeLocal(initialData.start_date),
        end_date: formatDateTimeLocal(initialData.end_date),
      });
    } else {
      setFormData({
        ...defaultVoucherState,
        start_date: formatDateTimeLocal(new Date()),
        end_date: formatDateTimeLocal(new Date(new Date() + 86400000 * 7)),
      });
    }
  } else if (!open && prevOpen) {
    setPrevOpen(false);
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => ({ ...prev, [name]: checked }));
      return;
    }

    if (
      name === "discount_value" ||
      name === "min_order_amount" ||
      name === "usage_limit"
    ) {
      if (value === "") {
        setFormData((prev) => ({ ...prev, [name]: "" }));
        return;
      }
      const numValue = Number(value);
      setFormData((prev) => ({
        ...prev,
        [name]: isNaN(numValue) ? "" : numValue,
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: name === "code" ? value.toUpperCase() : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const submissionData = {
      ...formData,
      discount_value: Number(formData.discount_value) || 0,
      min_order_amount: Number(formData.min_order_amount) || 0,
      usage_limit: Number(formData.usage_limit) || 0,

      start_date: new Date(formData.start_date).getTime(),
      end_date: new Date(formData.end_date).getTime(),
    };
    onSubmit(submissionData);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: { borderRadius: 1 },
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          bgcolor: "grey.50",
        }}
      >
        <Typography variant="h6" component="div" sx={{ fontWeight: "bold" }}>
          {initialData ? "Chỉnh sửa Voucher" : "Thêm Voucher mới"}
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
              label="Mã Voucher (Code)"
              name="code"
              value={formData.code}
              onChange={handleChange}
              required
              fullWidth
              size="small"
              placeholder="VD: SUMMER2024"
              helperText="Mã voucher phải viết hoa và không dấu"
            />

            <Box sx={{ display: "flex", gap: 2 }}>
              <FormControl fullWidth size="small">
                <InputLabel>Loại Voucher</InputLabel>
                <Select
                  name="category"
                  value={formData.category}
                  label="Loại Voucher"
                  onChange={handleChange}
                >
                  <MenuItem value="order">Giảm giá Đơn hàng</MenuItem>
                  <MenuItem value="shipping">Miễn phí Vận chuyển</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth size="small">
                <InputLabel>Loại Giảm</InputLabel>
                <Select
                  name="discount_type"
                  value={formData.discount_type}
                  label="Loại Giảm"
                  onChange={handleChange}
                >
                  <MenuItem value="percent">Theo phần trăm (%)</MenuItem>
                  <MenuItem value="fixed">Số tiền cố định (đ)</MenuItem>
                </Select>
              </FormControl>
            </Box>

            <Box sx={{ display: "flex", gap: 2 }}>
              <TextField
                label="Mức giảm"
                name="discount_value"
                type="number"
                value={formData.discount_value}
                onChange={handleChange}
                required
                fullWidth
                size="small"
              />
              <TextField
                label="Đơn tối thiểu (đ)"
                name="min_order_amount"
                type="number"
                value={formData.min_order_amount}
                onChange={handleChange}
                fullWidth
                size="small"
              />
            </Box>

            <TextField
              label="Giới hạn số lượt dùng"
              name="usage_limit"
              type="number"
              value={formData.usage_limit}
              onChange={handleChange}
              required
              fullWidth
              size="small"
            />

            <Box sx={{ display: "flex", gap: 2 }}>
              <TextField
                label="Thời gian bắt đầu"
                name="start_date"
                type="datetime-local"
                value={formData.start_date}
                onChange={handleChange}
                required
                fullWidth
                size="small"
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
              />
              <TextField
                label="Thời gian kết thúc"
                name="end_date"
                type="datetime-local"
                value={formData.end_date}
                onChange={handleChange}
                required
                fullWidth
                size="small"
                slotProps={{
                  inputLabel: {
                    shrink: true,
                  },
                }}
              />
            </Box>

            <FormControlLabel
              control={
                <Switch
                  checked={formData.is_public}
                  onChange={handleChange}
                  name="is_public"
                  color="primary"
                />
              }
              label="Hiển thị công khai cho Khách hàng"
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
            {initialData ? "Lưu thay đổi" : "Tạo Voucher"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
