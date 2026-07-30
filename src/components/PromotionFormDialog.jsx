import { useState, useEffect } from "react";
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
} from "@mui/material";
import { Close } from "@mui/icons-material";

import { getCategoriesApi } from "../apis/category.api";

const formatDateTimeLocal = (dateValue) => {
  if (!dateValue) return "";
  const d = new Date(dateValue);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
};

const defaultPromotionState = {
  code: "",
  discount_value: "",
  discount_type: "percent",
  applicable_category_id: "",
  start_date: "",
  end_date: "",
};

export default function PromotionFormDialog({
  open,
  onClose,
  onSubmit,
  initialData,
}) {
  const [formData, setFormData] = useState(defaultPromotionState);
  const [categories, setCategories] = useState([]);
  const [prevOpen, setPrevOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchCategories = async () => {
      try {
        const res = await getCategoriesApi();
        if (isMounted) setCategories(res || []);
      } catch (error) {
        console.error("Lỗi tải danh mục:", error);
      }
    };
    fetchCategories();
    return () => {
      isMounted = false;
    };
  }, []);

  if (open && !prevOpen) {
    setPrevOpen(true);
    if (initialData) {
      const catId =
        typeof initialData.applicable_category_id === "object"
          ? initialData.applicable_category_id?._id
          : initialData.applicable_category_id;

      setFormData({
        ...initialData,
        applicable_category_id: catId || "",
        start_date: formatDateTimeLocal(initialData.start_date),
        end_date: formatDateTimeLocal(initialData.end_date),
      });
    } else {
      setFormData({
        ...defaultPromotionState,
        start_date: formatDateTimeLocal(new Date()),
        end_date: formatDateTimeLocal(new Date(new Date() + 86400000 * 7)),
      });
    }
  } else if (!open && prevOpen) {
    setPrevOpen(false);
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "discount_value") {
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
      applicable_category_id: formData.applicable_category_id || null, // null nếu áp dụng tất cả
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
        <Typography variant="h6" component="div" sx={{ fontWeight: "bold" }}>
          {initialData ? "Chỉnh sửa Khuyến mãi" : "Thêm Khuyến mãi mới"}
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
              label="Mã Khuyến Mãi (Code)"
              name="code"
              value={formData.code}
              onChange={handleChange}
              required
              fullWidth
              size="small"
              placeholder="VD: FURNITURE500K"
            />

            <FormControl fullWidth size="small">
              <InputLabel>Danh mục áp dụng</InputLabel>
              <Select
                name="applicable_category_id"
                value={formData.applicable_category_id}
                label="Danh mục áp dụng"
                onChange={handleChange}
              >
                <MenuItem value="">
                  <em>Tất cả danh mục</em>
                </MenuItem>

                {formData.applicable_category_id &&
                  !categories.some(
                    (c) =>
                      String(c._id) === String(formData.applicable_category_id),
                  ) && (
                    <MenuItem
                      value={formData.applicable_category_id}
                      sx={{ display: "none" }}
                    />
                  )}

                {categories.map((cat) => (
                  <MenuItem key={cat._id} value={cat._id}>
                    {cat.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Box sx={{ display: "flex", gap: 2 }}>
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
            </Box>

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
                slotProps={{ inputLabel: { shrink: true } }}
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
                slotProps={{ inputLabel: { shrink: true } }}
              />
            </Box>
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
            {initialData ? "Lưu thay đổi" : "Tạo Khuyến mãi"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
