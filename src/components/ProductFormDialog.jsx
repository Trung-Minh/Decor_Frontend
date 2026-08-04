// client/src/components/ProductFormDialog.jsx
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

import { useState, useEffect, useMemo, useRef } from "react";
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
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Radio,
  Tooltip,
  Autocomplete,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import {
  Delete,
  Close,
  Add,
  CloudUpload,
  Link as LinkIcon,
} from "@mui/icons-material";

import { getBrandsApi } from "../apis/brand.api";
import { getCategoriesApi } from "../apis/category.api";
import { getPromotionsApi } from "../apis/promotion.api";

const defaultProductState = {
  name: "",
  overview: "",
  description: "",
  price: "",
  stock_quantity: "",
  weight: "",
  category: { _id: "", name: "" },
  brand: { _id: "", name: "" },
  images: [],
  colors: [],
  sizes: [],
  promotion_ids: [],
};

export default function ProductFormDialog({
  open,
  onClose,
  onSubmit,
  initialData,
}) {
  const [formData, setFormData] = useState(defaultProductState);
  const [prevOpen, setPrevOpen] = useState(false);
  const fileInputRef = useRef(null);

  // State cho Dialog nhập URL nâng cấp
  const [urlDialogOpen, setUrlDialogOpen] = useState(false);
  const [inputUrl, setInputUrl] = useState("");

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [promotions, setPromotions] = useState([]);

  const quillModules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [1, 2, 3, false] }],
          ["bold", "italic", "underline", "strike"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link", "image"],
          ["clean"],
        ],
        handlers: {
          image: function () {
            const url = window.prompt("Nhập đường dẫn (URL) hình ảnh:");
            if (url) {
              const quill = this.quill;
              const range = quill.getSelection();
              quill.insertEmbed(range.index, "image", url);
            }
          },
        },
      },
    }),
    [],
  );

  useEffect(() => {
    let isMounted = true;
    const fetchSelectData = async () => {
      try {
        const [catsRes, brandsRes, promosRes] = await Promise.all([
          getCategoriesApi(),
          getBrandsApi(),
          getPromotionsApi(),
        ]);
        if (isMounted) {
          setCategories(catsRes || []);
          setBrands(brandsRes || []);
          setPromotions(promosRes?.data || promosRes || []);
        }
      } catch (error) {
        console.error("Lỗi khi tải Danh mục/Thương hiệu/Khuyến mãi", error);
      }
    };
    fetchSelectData();
    return () => {
      isMounted = false;
    };
  }, []);

  const selectedCatId = formData.category?._id;

  const availablePromotions = useMemo(() => {
    return promotions.filter((promo) => {
      const promoCatId =
        typeof promo.applicable_category_id === "object"
          ? promo.applicable_category_id?._id
          : promo.applicable_category_id;
      if (!promoCatId) return true;
      return String(promoCatId) === String(selectedCatId);
    });
  }, [promotions, selectedCatId]);

  if (open && !prevOpen) {
    setPrevOpen(true);
    if (initialData) {
      const basePrice =
        initialData.originalPrice !== undefined &&
        initialData.originalPrice !== null
          ? initialData.originalPrice
          : initialData.price;

      setFormData({
        ...defaultProductState,
        ...initialData,
        price: basePrice,
        images:
          initialData.images?.map((img, idx) => ({
            image_url: img.image_url,
            file: null,
            is_thumbnail: img.is_thumbnail ?? idx === 0,
            display_order: img.display_order ?? idx + 1, // 🛠️ Đánh số bắt đầu từ 1
            is_extract_vector: img.is_extract_vector ?? true,
          })) || [],
      });
    } else {
      setFormData(defaultProductState);
    }
  } else if (!open && prevOpen) {
    setPrevOpen(false);
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "price" || name === "stock_quantity" || name === "weight") {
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
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleArrayChange = (field, index, key, value) => {
    const newArray = [...formData[field]];
    newArray[index][key] = value;
    setFormData((prev) => ({ ...prev, [field]: newArray }));
  };

  const addArrayItem = (field, defaultItem) => {
    setFormData((prev) => ({
      ...prev,
      [field]: [...prev[field], defaultItem],
    }));
  };

  const removeArrayItem = (field, index) => {
    const newArray = [...formData[field]];
    newArray.splice(index, 1);
    setFormData((prev) => ({ ...prev, [field]: newArray }));
  };

  // XÓA ẢNH & TỰ ĐỘNG CHUYỂN THUMBNAIL
  const removeImageItem = (index) => {
    const newImages = [...formData.images];
    const [removed] = newImages.splice(index, 1);

    if (removed.is_thumbnail && newImages.length > 0) {
      newImages[0].is_thumbnail = true;
    }
    setFormData((prev) => ({ ...prev, images: newImages }));
  };

  const handleSetThumbnail = (index) => {
    const newImages = formData.images.map((img, i) => ({
      ...img,
      is_thumbnail: i === index,
    }));
    setFormData((prev) => ({ ...prev, images: newImages }));
  };

  // CHỌN NHIỀU FILE TỪ MÁY CHUẨN XÁC VỀ THỨ TỰ & THUMBNAIL
  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    const currentLength = formData.images.length;

    const newImages = files.map((file, index) => ({
      image_url: URL.createObjectURL(file),
      file: file,
      is_thumbnail: currentLength === 0 && index === 0,
      display_order: currentLength + index + 1, // 🛠️ Đánh số bắt đầu từ 1
      is_extract_vector: true,
    }));

    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...newImages],
    }));
    e.target.value = null;
  };

  // THÊM ẢNH BẰNG URL VỚI POPUP ĐẸP
  const handleConfirmAddUrl = () => {
    if (inputUrl.trim()) {
      const currentLength = formData.images.length;
      setFormData((prev) => ({
        ...prev,
        images: [
          ...prev.images,
          {
            image_url: inputUrl.trim(),
            file: null,
            is_thumbnail: currentLength === 0,
            display_order: currentLength + 1, // 🛠️ Đánh số bắt đầu từ 1
            is_extract_vector: true,
          },
        ],
      }));
      setInputUrl("");
      setUrlDialogOpen(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("overview", formData.overview || "");
    data.append("description", formData.description || "");
    data.append("price", Number(formData.price) || 0);
    data.append("stock_quantity", Number(formData.stock_quantity) || 0);
    data.append("weight", Number(formData.weight) || 0);

    data.append("category", JSON.stringify(formData.category));
    data.append("brand", JSON.stringify(formData.brand));
    data.append("colors", JSON.stringify(formData.colors));
    data.append("sizes", JSON.stringify(formData.sizes));
    data.append("promotion_ids", JSON.stringify(formData.promotion_ids));

    let fileCounter = 0;
    const imagesInfo = formData.images.map((img) => {
      if (img.file) {
        const fileIdx = fileCounter++;
        data.append("image_files", img.file);
        return {
          is_file: true,
          file_index: fileIdx,
          display_order: Number(img.display_order) || 1, // 🛠️ Mặc định là 1 nếu rỗng
          is_thumbnail: Boolean(img.is_thumbnail),
          is_extract_vector: Boolean(img.is_extract_vector ?? true),
        };
      } else {
        return {
          is_file: false,
          image_url: img.image_url,
          display_order: Number(img.display_order) || 1, // 🛠️ Mặc định là 1 nếu rỗng
          is_thumbnail: Boolean(img.is_thumbnail),
          is_extract_vector: Boolean(img.is_extract_vector ?? true),
        };
      }
    });

    data.append("images_info", JSON.stringify(imagesInfo));

    onSubmit(data);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="lg"
        fullWidth
        slotProps={{ paper: { sx: { borderRadius: 0.5 } } }}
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
            {initialData ? "Chỉnh sửa sản phẩm" : "Thêm sản phẩm mới"}
          </Typography>
          <IconButton onClick={onClose} size="small">
            <Close />
          </IconButton>
        </DialogTitle>
        <Divider />

        <form onSubmit={handleSubmit}>
          <DialogContent sx={{ p: 3, bgcolor: "#fafafa" }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                gap: 3,
              }}
            >
              {/* CỘT TRÁI: THÔNG TIN CƠ BẢN */}
              <Box sx={{ flex: { xs: "1 1 100%", md: "1 1 58%" } }}>
                <Paper
                  elevation={0}
                  sx={{ p: 3, borderRadius: 0.5, border: "1px solid #e0e0e0" }}
                >
                  <Typography
                    variant="subtitle2"
                    fontWeight="bold"
                    color="primary"
                    sx={{ mb: 2 }}
                  >
                    THÔNG TIN CƠ BẢN
                  </Typography>

                  <TextField
                    fullWidth
                    label="Tên sản phẩm"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    size="small"
                    sx={{ mb: 3 }}
                  />
                  <TextField
                    fullWidth
                    label="Tổng quan"
                    name="overview"
                    value={formData.overview || ""}
                    onChange={handleChange}
                    multiline
                    rows={2}
                    size="small"
                    sx={{ mb: 3 }}
                  />

                  <Box sx={{ mb: 1 }}>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ mb: 1, display: "block" }}
                    >
                      Mô tả sản phẩm *
                    </Typography>
                    <ReactQuill
                      theme="snow"
                      modules={quillModules}
                      value={formData.description}
                      onChange={(content) =>
                        setFormData((prev) => ({
                          ...prev,
                          description: content,
                        }))
                      }
                      style={{ height: "300px", marginBottom: "65px" }}
                    />
                  </Box>

                  <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
                    <TextField
                      sx={{ flex: 1 }}
                      label="Giá (đ)"
                      name="price"
                      type="number"
                      value={formData.price}
                      onChange={handleChange}
                      required
                      size="small"
                    />
                    <TextField
                      sx={{ flex: 1 }}
                      label="Tồn kho"
                      name="stock_quantity"
                      type="number"
                      value={formData.stock_quantity}
                      onChange={handleChange}
                      required
                      size="small"
                    />
                    <TextField
                      sx={{ flex: 1 }}
                      label="Trọng lượng (g)"
                      name="weight"
                      type="number"
                      value={formData.weight}
                      onChange={handleChange}
                      required
                      size="small"
                    />
                  </Box>

                  {/* Danh mục & Thương hiệu */}
                  <Box sx={{ display: "flex", gap: 2 }}>
                    <FormControl fullWidth size="small" sx={{ flex: 1 }}>
                      <InputLabel>Danh mục *</InputLabel>
                      <Select
                        value={formData.category._id || ""}
                        label="Danh mục *"
                        required
                        onChange={(e) => {
                          const cat = categories.find(
                            (c) => c._id === e.target.value,
                          );
                          if (cat) {
                            const validPromoIds = (
                              formData.promotion_ids || []
                            ).filter((pId) => {
                              const promo = promotions.find(
                                (p) => p._id === pId,
                              );
                              if (!promo) return false;
                              const promoCatId =
                                typeof promo.applicable_category_id === "object"
                                  ? promo.applicable_category_id?._id
                                  : promo.applicable_category_id;
                              return (
                                !promoCatId ||
                                String(promoCatId) === String(cat._id)
                              );
                            });
                            setFormData((prev) => ({
                              ...prev,
                              category: { _id: cat._id, name: cat.name },
                              promotion_ids: validPromoIds,
                            }));
                          }
                        }}
                      >
                        <MenuItem
                          value={formData.category._id || ""}
                          sx={{ display: "none" }}
                        />
                        {categories.map((c) => (
                          <MenuItem key={c._id} value={c._id}>
                            {c.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>

                    <FormControl fullWidth size="small" sx={{ flex: 1 }}>
                      <InputLabel>Thương hiệu</InputLabel>
                      <Select
                        value={formData.brand._id || ""}
                        label="Thương hiệu"
                        onChange={(e) => {
                          const br = brands.find(
                            (b) => b._id === e.target.value,
                          );
                          if (br)
                            setFormData({
                              ...formData,
                              brand: { _id: br._id, name: br.name },
                            });
                        }}
                      >
                        <MenuItem
                          value={formData.brand._id || ""}
                          sx={{ display: "none" }}
                        />
                        {brands.map((b) => (
                          <MenuItem key={b._id} value={b._id}>
                            {b.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Box>
                </Paper>
              </Box>

              {/* CỘT PHẢI: KHUYẾN MÃI, HÌNH ẢNH, MÀU SẮC, KÍCH THƯỚC */}
              <Box sx={{ flex: { xs: "1 1 100%", md: "1 1 42%" } }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    mb: 2,
                    borderRadius: 0.5,
                    border: "1px solid #e0e0e0",
                  }}
                >
                  <Typography
                    variant="subtitle2"
                    fontWeight="bold"
                    color="primary"
                    sx={{ mb: 2 }}
                  >
                    KHUYẾN MÃI ÁP DỤNG
                  </Typography>
                  <Autocomplete
                    multiple
                    size="small"
                    options={availablePromotions}
                    getOptionLabel={(option) => {
                      if (!option) return "";
                      if (typeof option === "string") return option;
                      const discountStr =
                        option.discount_type === "percent"
                          ? `${option.discount_value}%`
                          : `${option.discount_value?.toLocaleString("vi-VN")}đ`;
                      const datePromotions = `(${new Date(option.start_date).toLocaleDateString("vi-VN")} - ${new Date(option.end_date).toLocaleDateString("vi-VN")})`;
                      return `${option.code} Giảm ${discountStr} ${datePromotions}`;
                    }}
                    value={availablePromotions.filter((p) =>
                      (formData.promotion_ids || []).includes(p._id),
                    )}
                    onChange={(event, newValue) => {
                      setFormData({
                        ...formData,
                        promotion_ids: newValue.map((item) => item._id),
                      });
                    }}
                    isOptionEqualToValue={(option, value) =>
                      option._id === value._id
                    }
                    renderInput={(params) => (
                      <TextField {...params} label="Khuyến mãi áp dụng" />
                    )}
                  />
                </Paper>

                {/* HÌNH ẢNH */}
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    mb: 2,
                    borderRadius: 0.5,
                    border: "1px solid #e0e0e0",
                  }}
                >
                  <Box
                    display="flex"
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 2,
                      flexWrap: "wrap",
                      gap: 1,
                    }}
                  >
                    <Typography variant="subtitle2" fontWeight="bold">
                      HÌNH ẢNH ({formData.images.length})
                    </Typography>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        hidden
                        ref={fileInputRef}
                        onChange={handleFileSelect}
                      />
                      <Button
                        size="small"
                        variant="contained"
                        startIcon={<CloudUpload />}
                        onClick={() => fileInputRef.current.click()}
                      >
                        Từ Máy
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<LinkIcon />}
                        onClick={() => setUrlDialogOpen(true)}
                      >
                        Từ URL
                      </Button>
                    </Box>
                  </Box>

                  {formData.images.map((img, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        display: "flex",
                        gap: 1.5,
                        mb: 2,
                        alignItems: "flex-start",
                        bgcolor: "white",
                        p: 1.5,
                        border: "1px dashed #ccc",
                        borderRadius: 0.5,
                      }}
                    >
                      <Box
                        sx={{
                          width: 65,
                          height: 65,
                          flexShrink: 0,
                          border: "1px solid #eee",
                          borderRadius: 1,
                          overflow: "hidden",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          bgcolor: "white", // Thêm nền trắng
                          p: 0.5, // Thêm padding để ảnh không chạm sát viền
                        }}
                      >
                        <img
                          src={img.image_url}
                          alt="preview"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain", // Thay cover thành contain
                          }}
                        />
                      </Box>

                      <Box
                        flex={1}
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 1,
                        }}
                      >
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          noWrap
                          sx={{ maxWidth: 220, mb: 0.5 }}
                        >
                          {img.file
                            ? `File: ${img.file.name}`
                            : `URL: ${img.image_url}`}
                        </Typography>

                        <Box
                          sx={{
                            display: "flex",
                            gap: 1.5,
                            alignItems: "center",
                            flexWrap: "wrap",
                          }}
                        >
                          {/* BỘ CHỌN DISPLAY_ORDER */}
                          <TextField
                            size="small"
                            type="number"
                            label="Thứ tự"
                            value={img.display_order ?? idx + 1} // 🛠️ Hiển thị từ 1
                            onChange={(e) =>
                              handleArrayChange(
                                "images",
                                idx,
                                "display_order",
                                Number(e.target.value),
                              )
                            }
                            sx={{ width: 85 }}
                            slotProps={{
                              input: { sx: { fontSize: "0.8rem", py: 0.2 } },
                            }}
                          />

                          {/* BỘ CHỌN THUMBNAIL */}
                          <Tooltip title="Đặt làm ảnh đại diện chính">
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                cursor: "pointer",
                              }}
                              onClick={() => handleSetThumbnail(idx)}
                            >
                              <Radio
                                checked={Boolean(img.is_thumbnail)}
                                size="small"
                                sx={{ p: 0.2 }}
                              />
                              <Typography
                                variant="caption"
                                color={
                                  img.is_thumbnail
                                    ? "primary"
                                    : "text.secondary"
                                }
                                fontWeight={
                                  img.is_thumbnail ? "bold" : "normal"
                                }
                              >
                                Thumbnail
                              </Typography>
                            </Box>
                          </Tooltip>

                          {/* BỘ CHỌN TRÍCH XUẤT AI */}
                          <Tooltip title="Tắt nếu là ảnh mặt sau, đế ly... để tránh AI tìm nhầm">
                            <FormControlLabel
                              control={
                                <Checkbox
                                  checked={img.is_extract_vector !== false}
                                  onChange={(e) =>
                                    handleArrayChange(
                                      "images",
                                      idx,
                                      "is_extract_vector",
                                      e.target.checked,
                                    )
                                  }
                                  size="small"
                                  sx={{ p: 0.2 }}
                                />
                              }
                              label={
                                <Typography
                                  variant="caption"
                                  fontWeight="medium"
                                >
                                  Trích xuất AI
                                </Typography>
                              }
                              sx={{ mr: 0 }}
                            />
                          </Tooltip>
                        </Box>
                      </Box>

                      <IconButton
                        color="error"
                        size="small"
                        onClick={() => removeImageItem(idx)}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Box>
                  ))}
                </Paper>

                {/* MÀU SẮC */}
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    mb: 2,
                    borderRadius: 0.5,
                    border: "1px solid #e0e0e0",
                  }}
                >
                  <Box
                    display="flex"
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 2,
                    }}
                  >
                    <Typography variant="subtitle2" fontWeight="bold">
                      MÀU SẮC ({formData.colors.length})
                    </Typography>
                    <Button
                      size="small"
                      startIcon={<Add />}
                      onClick={() =>
                        addArrayItem("colors", { name: "", value: "#000000" })
                      }
                    >
                      Thêm màu
                    </Button>
                  </Box>
                  {formData.colors.map((color, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        display: "flex",
                        gap: 1,
                        mb: 1,
                        alignItems: "center",
                      }}
                    >
                      <TextField
                        size="small"
                        fullWidth
                        placeholder="Tên (VD: Đỏ Ruby)"
                        value={color.name}
                        onChange={(e) =>
                          handleArrayChange(
                            "colors",
                            idx,
                            "name",
                            e.target.value,
                          )
                        }
                        required
                      />
                      <TextField
                        type="color"
                        size="small"
                        value={color.value}
                        onChange={(e) =>
                          handleArrayChange(
                            "colors",
                            idx,
                            "value",
                            e.target.value,
                          )
                        }
                        sx={{
                          width: 60,
                          "& .MuiInputBase-input": {
                            p: 0,
                            height: 35,
                            cursor: "pointer",
                            borderRadius: 1,
                          },
                        }}
                      />
                      <IconButton
                        color="error"
                        size="small"
                        onClick={() => removeArrayItem("colors", idx)}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Box>
                  ))}
                </Paper>

                {/* KÍCH THƯỚC */}
                <Paper
                  elevation={0}
                  sx={{ p: 2, borderRadius: 0.5, border: "1px solid #e0e0e0" }}
                >
                  <Box
                    display="flex"
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 2,
                    }}
                  >
                    <Typography variant="subtitle2" fontWeight="bold">
                      KÍCH THƯỚC ({formData.sizes.length})
                    </Typography>
                    <Button
                      size="small"
                      startIcon={<Add />}
                      onClick={() => addArrayItem("sizes", { name: "" })}
                    >
                      Thêm size
                    </Button>
                  </Box>
                  {formData.sizes.map((size, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        display: "flex",
                        gap: 1,
                        mb: 1,
                        alignItems: "center",
                      }}
                    >
                      <TextField
                        size="small"
                        fullWidth
                        placeholder="Tên Size (VD: XL, 42, Vừa)"
                        value={size.name}
                        onChange={(e) =>
                          handleArrayChange(
                            "sizes",
                            idx,
                            "name",
                            e.target.value,
                          )
                        }
                        required
                      />
                      <IconButton
                        color="error"
                        size="small"
                        onClick={() => removeArrayItem("sizes", idx)}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Box>
                  ))}
                </Paper>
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
              {initialData ? "Lưu thay đổi" : "Tạo sản phẩm"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* POPUP DIALOG THÊM HÌNH ẢNH TỪ URL */}
      <Dialog
        open={urlDialogOpen}
        onClose={() => setUrlDialogOpen(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: "bold", fontSize: "1rem" }}>
          Thêm hình ảnh từ URL
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Đường dẫn (URL) hình ảnh"
            type="url"
            fullWidth
            variant="outlined"
            size="small"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            placeholder="../public/images/placeholder.avif"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleConfirmAddUrl();
              }
            }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, bgcolor: "grey.50" }}>
          <Button
            onClick={() => setUrlDialogOpen(false)}
            color="inherit"
            size="small"
          >
            Hủy
          </Button>
          <Button
            onClick={handleConfirmAddUrl}
            variant="contained"
            color="primary"
            size="small"
            disabled={!inputUrl.trim()}
          >
            Thêm ảnh
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
