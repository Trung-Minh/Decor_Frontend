// client/src/components/ImageCropperDialog.jsx
import { useState, useRef } from "react";
import ReactCrop from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
} from "@mui/material";
import { getCroppedImg } from "../utils/cropImageHelper";

export function ImageCropperDialog({
  open,
  imageSrc,
  onClose,
  onConfirm,
  isSearching,
}) {
  const [crop, setCrop] = useState();
  const [completedCrop, setCompletedCrop] = useState(null);
  const imgRef = useRef(null);

  const onImageLoad = (e) => {
    imgRef.current = e.currentTarget;

    const initialCrop = {
      unit: "%",
      x: 0,
      y: 0,
      width: 100,
      height: 100,
    };
    setCrop(initialCrop);

    // Lưu lại kích thước cắt là 100% của bức ảnh MỚI NHẤT
    setCompletedCrop({
      unit: "px",
      x: 0,
      y: 0,
      width: e.currentTarget.width,
      height: e.currentTarget.height,
    });
  };

  const handleConfirm = async () => {
    if (
      !completedCrop ||
      !imgRef.current ||
      completedCrop.width === 0 ||
      completedCrop.height === 0
    ) {
      onConfirm(null);
      return;
    }

    try {
      const croppedFile = await getCroppedImg(imgRef.current, completedCrop);
      onConfirm(croppedFile);
    } catch (e) {
      console.error("Lỗi khi crop ảnh:", e);
      onConfirm(null);
    }
  };

  return (
    <Dialog open={open} maxWidth="sm" fullWidth>
      <DialogTitle fontWeight="bold">Điều chỉnh vùng tìm kiếm</DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Kéo thả khung để chọn chính xác vật thể bạn muốn tìm, giúp kết quả
          chính xác hơn.
        </Typography>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            bgcolor: "#f5f5f5",
            p: 2,
            borderRadius: 1,
          }}
        >
          {imageSrc && (
            <ReactCrop
              crop={crop}
              onChange={(_, percentCrop) => setCrop(percentCrop)}
              onComplete={(c) => setCompletedCrop(c)}
            >
              <img
                src={imageSrc}
                alt="Upload preview"
                onLoad={onImageLoad}
                style={{
                  maxHeight: "50vh",
                  maxWidth: "100%",
                  objectFit: "contain",
                }}
              />
            </ReactCrop>
          )}
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose} disabled={isSearching} color="inherit">
          Hủy
        </Button>
        <Button
          onClick={handleConfirm}
          variant="contained"
          disabled={isSearching}
        >
          {isSearching ? "Đang tìm kiếm..." : "Bắt đầu tìm kiếm"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
