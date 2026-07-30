// client/src/components/VoucherDialog.jsx
import { useState, useEffect } from "react";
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
  CircularProgress,
  Tabs,
  Tab,
} from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";

import { getAvailableVouchersApi } from "../apis/voucher.api";

export default function VoucherDialog({
  open,
  onClose,
  selectedVoucherCode,
  selectedFreeshipCode,
  onApplyVoucher,
  subtotal,
}) {
  const [tabIndex, setTabIndex] = useState(0); // 0: Mã giảm giá, 1: Mã Freeship
  const [voucherInput, setVoucherInput] = useState("");

  const [tempOrderCode, setTempOrderCode] = useState("");
  const [tempFreeshipCode, setTempFreeshipCode] = useState("");

  const [vouchers, setVouchers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setTempOrderCode(selectedVoucherCode || "");
      setTempFreeshipCode(selectedFreeshipCode || "");
      setVoucherInput("");
    }
  }

  useEffect(() => {
    if (!open) return;

    let isSubscribed = true;
    const fetchVouchers = async () => {
      setLoading(true);
      try {
        const data = await getAvailableVouchersApi();
        if (isSubscribed) {
          setVouchers(data || []);
        }
      } catch (error) {
        console.error("Lỗi lấy voucher:", error);
      } finally {
        if (isSubscribed) {
          setLoading(false);
        }
      }
    };

    fetchVouchers();

    return () => {
      isSubscribed = false;
    };
  }, [open]);

  const orderVouchers = vouchers.filter((v) => v.category !== "shipping");
  const freeshipVouchers = vouchers.filter((v) => v.category === "shipping");

  const currentList = tabIndex === 0 ? orderVouchers : freeshipVouchers;
  const currentSelectedCode = tabIndex === 0 ? tempOrderCode : tempFreeshipCode;

  const handleConfirm = () => {
    const codeInput = voucherInput.trim();

    if (codeInput) {
      const targetCategory = tabIndex === 0 ? "order" : "shipping";
      onApplyVoucher(codeInput, targetCategory);
    } else {
      onApplyVoucher(tempOrderCode, "order");
      onApplyVoucher(tempFreeshipCode, "shipping");
    }
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle fontWeight="bold">Chọn Voucher Khuyến Mãi</DialogTitle>

      <Tabs
        value={tabIndex}
        onChange={(e, val) => setTabIndex(val)}
        variant="fullWidth"
        sx={{ borderBottom: 1, borderColor: "divider" }}
      >
        <Tab
          icon={<ConfirmationNumberIcon />}
          iconPosition="start"
          label="Mã Giảm Giá"
        />
        <Tab
          icon={<LocalShippingIcon />}
          iconPosition="start"
          label="Mã Freeship"
        />
      </Tabs>

      <DialogContent dividers sx={{ bgcolor: "grey.50" }}>
        <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
          <OutlinedInput
            fullWidth
            size="small"
            placeholder="Nhập mã voucher..."
            value={voucherInput}
            onChange={(e) => setVoucherInput(e.target.value)}
            sx={{ bgcolor: "background.paper" }}
          />
          <Button variant="contained" disableElevation onClick={handleConfirm}>
            Áp dụng
          </Button>
        </Box>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress size={30} />
          </Box>
        ) : currentList.length === 0 ? (
          <Typography
            color="text.secondary"
            sx={{ textAlign: "center", py: 3 }}
          >
            Không có voucher nào thuộc danh mục này.
          </Typography>
        ) : (
          <RadioGroup
            value={currentSelectedCode}
            onChange={(e) => {
              if (tabIndex === 0) setTempOrderCode(e.target.value);
              else setTempFreeshipCode(e.target.value);
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {currentList.map((voucher) => {
                const discountDesc =
                  voucher.discount_type === "percent"
                    ? `Giảm ${voucher.discount_value}%`
                    : `Giảm ${voucher.discount_value.toLocaleString("vi-VN")}đ`;

                const minOrderAmount = voucher.min_order_amount || 0;
                const isEligible = subtotal >= minOrderAmount;

                return (
                  <Box
                    key={voucher._id}
                    onClick={() => {
                      if (!isEligible) return;
                      if (tabIndex === 0) setTempOrderCode(voucher.code);
                      else setTempFreeshipCode(voucher.code);
                    }}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      p: 2,
                      border: "1px solid",
                      borderColor:
                        currentSelectedCode === voucher.code
                          ? "primary.main"
                          : "divider",
                      bgcolor:
                        currentSelectedCode === voucher.code
                          ? "rgba(166, 95, 70, 0.04)"
                          : "background.paper",
                      borderRadius: 1,
                      cursor: isEligible ? "pointer" : "default",
                      opacity: isEligible ? 1 : 0.6,
                      filter: isEligible ? "none" : "grayscale(100%)",
                      transition: "all 0.2s",
                    }}
                  >
                    <Radio
                      value={voucher.code}
                      disabled={!isEligible}
                      sx={{ p: 0 }}
                    />
                    <Box sx={{ flex: 1 }}>
                      <Typography fontWeight="bold">{discountDesc}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Mã: <strong>{voucher.code}</strong> • Đơn tối thiểu:{" "}
                        {minOrderAmount.toLocaleString("vi-VN")}đ
                      </Typography>

                      {!isEligible && (
                        <Typography
                          variant="caption"
                          color="error"
                          fontWeight="bold"
                        >
                          Mua thêm{" "}
                          {(minOrderAmount - subtotal).toLocaleString("vi-VN")}đ
                          để dùng mã này!
                        </Typography>
                      )}
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </RadioGroup>
        )}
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
