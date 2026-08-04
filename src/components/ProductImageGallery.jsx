// client/src/components/ProductImageGallery.jsx
import { useState } from "react";
import { Box, IconButton, Dialog, DialogContent } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ZoomInIcon from "@mui/icons-material/ZoomIn";

export function ProductImageGallery({ images, productName }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const goToPrevious = () => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {/* Ảnh chính */}
      <Box
        sx={{
          position: "relative",
          aspectRatio: "1/1",
          bgcolor: "white",
          borderRadius: 1.5,
          overflow: "hidden",
          border: "1px solid",
          borderColor: "divider",
          "&:hover .gallery-btn": { opacity: 1 },
        }}
      >
        <Box
          component="img"
          src={images[selectedIndex]}
          alt={`${productName} - Image ${selectedIndex + 1}`}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            p: 2,
          }}
        />

        {/* Nút điều hướng */}
        {images.length > 1 && (
          <>
            <IconButton
              className="gallery-btn"
              onClick={goToPrevious}
              sx={{
                position: "absolute",
                left: 12,
                top: "50%",
                transform: "translateY(-50%)",
                bgcolor: "rgba(255,255,255,0.8)",
                opacity: { xs: 1, md: 0 },
                transition: "opacity 0.3s",
                "&:hover": { bgcolor: "white" },
              }}
            >
              <ChevronLeftIcon />
            </IconButton>
            <IconButton
              className="gallery-btn"
              onClick={goToNext}
              sx={{
                position: "absolute",
                right: 12,
                top: "50%",
                transform: "translateY(-50%)",
                bgcolor: "rgba(255,255,255,0.8)",
                opacity: { xs: 1, md: 0 },
                transition: "opacity 0.3s",
                "&:hover": { bgcolor: "white" },
              }}
            >
              <ChevronRightIcon />
            </IconButton>
          </>
        )}

        {/* Nút Zoom */}
        <IconButton
          className="gallery-btn"
          onClick={() => setIsZoomOpen(true)}
          sx={{
            position: "absolute",
            top: 12,
            right: 12,
            bgcolor: "rgba(255,255,255,0.8)",
            opacity: { xs: 1, md: 0 },
            transition: "opacity 0.3s",
            "&:hover": { bgcolor: "white" },
          }}
        >
          <ZoomInIcon />
        </IconButton>

        {/* Bộ đếm ảnh */}
        <Box
          sx={{
            position: "absolute",
            bottom: 12,
            left: "50%",
            transform: "translateX(-50%)",
            bgcolor: "rgba(0,0,0,0.6)",
            color: "white",
            px: 2,
            py: 0.5,
            borderRadius: 5,
            fontSize: "0.875rem",
          }}
        >
          {selectedIndex + 1} / {images.length}
        </Box>
      </Box>

      {/* Dải ảnh nhỏ (Thumbnails) */}
      <Box
        sx={{
          display: "flex",
          gap: 2,
          overflowX: "auto",
          pb: 1,
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {images.map((image, index) => (
          <Box
            key={index}
            onClick={() => setSelectedIndex(index)}
            sx={{
              position: "relative",
              width: 80,
              height: 80,
              flexShrink: 0,
              borderRadius: 1,
              bgcolor: "white",
              overflow: "hidden",
              cursor: "pointer",
              border: "2px solid",
              borderColor: index === selectedIndex ? "primary.main" : "divider",
              opacity: index === selectedIndex ? 1 : 0.6,
              transition: "all 0.2s",
              "&:hover": {
                opacity: 1,
                borderColor:
                  index === selectedIndex ? "primary.main" : "text.secondary",
              },
            }}
          >
            <Box
              component="img"
              src={image}
              alt={`thumbnail ${index + 1}`}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                p: 0.5,
              }}
            />
          </Box>
        ))}
      </Box>

      {/* Modal phóng to ảnh */}
      <Dialog
        open={isZoomOpen}
        onClose={() => setIsZoomOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogContent
          sx={{
            p: 0,
            overflow: "hidden",
            position: "relative",
            bgcolor: "white",
          }}
        >
          <Box
            component="img"
            src={images[selectedIndex]}
            sx={{
              width: "100%",
              height: "auto",
              maxHeight: "90vh",
              objectFit: "contain",
              display: "block",
            }}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
}
