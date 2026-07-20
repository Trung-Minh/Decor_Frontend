// client/src/components/VoucherDialog.jsx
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
  OutlinedInput,
} from "@mui/material";

// DỮ LIỆU GIẢ VOUCHER (MOCK DATA)
const DUMMY_VOUCHERS = [
  {
    id: 1,
    code: "FREESHIP",
    desc: "Miễn phí vận chuyển",
    minOrder: "Đơn tối thiểu $50",
  },
  {
    id: 2,
    code: "GIAM10",
    desc: "Giảm 10% tổng đơn hàng",
    minOrder: "Đơn tối thiểu $100",
  },
  {
    id: 3,
    code: "KATHODE50",
    desc: "Giảm trực tiếp $50",
    minOrder: "Đơn tối thiểu $200",
  },
];

export default function VoucherDialog({
  open,
  onClose,
  selectedVoucherCode,
  onApplyVoucher,
}) {
  const [voucherInput, setVoucherInput] = useState("");
  const [tempVoucherCode, setTempVoucherCode] = useState("");
  const [prevOpen, setPrevOpen] = useState(open);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setTempVoucherCode(selectedVoucherCode);
      setVoucherInput("");
    }
  }

  const handleConfirm = () => {
    onApplyVoucher(tempVoucherCode);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle fontWeight="bold">Chọn Voucher Khuyến Mãi</DialogTitle>
      <DialogContent dividers sx={{ bgcolor: "grey.50" }}>
        <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
          <OutlinedInput
            fullWidth
            size="small"
            placeholder="Nhập mã voucher tại đây..."
            value={voucherInput}
            onChange={(e) => setVoucherInput(e.target.value)}
            sx={{ bgcolor: "background.paper" }}
          />
          <Button variant="contained" disableElevation>
            Áp dụng
          </Button>
        </Box>

        <Typography
          variant="subtitle2"
          fontWeight="bold"
          sx={{ mb: 2, color: "text.secondary" }}
        >
          VOUCHER CÓ SẴN CỦA BẠN
        </Typography>

        <RadioGroup
          value={tempVoucherCode}
          onChange={(e) => setTempVoucherCode(e.target.value)}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {DUMMY_VOUCHERS.map((voucher) => (
              <Box
                key={voucher.id}
                onClick={() => setTempVoucherCode(voucher.code)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  p: 2,
                  border: "1px solid",
                  borderColor:
                    tempVoucherCode === voucher.code
                      ? "primary.main"
                      : "divider",
                  bgcolor:
                    tempVoucherCode === voucher.code
                      ? "rgba(166, 95, 70, 0.04)"
                      : "background.paper",
                  borderRadius: 1,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                <Radio value={voucher.code} sx={{ p: 0 }} />
                <Box>
                  <Typography fontWeight="bold">{voucher.desc}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Mã: <strong>{voucher.code}</strong> • {voucher.minOrder}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </RadioGroup>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} color="inherit">
          Trở lại
        </Button>
        <Button variant="contained" onClick={handleConfirm}>
          Đồng ý
        </Button>
      </DialogActions>
    </Dialog>
  );
}
