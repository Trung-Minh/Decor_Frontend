import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Divider,
  Radio,
  RadioGroup,
  CircularProgress,
} from "@mui/material";
import { toast } from "react-toastify";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import LocalAtmOutlinedIcon from "@mui/icons-material/LocalAtmOutlined";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

import VoucherDialog from "../components/VoucherDialog";
import AddressFormDialog from "../components/AddressFormDialog";
import AddressSelectionDialog from "../components/AddressSelectionDialog";

import { useCheckout } from "../hooks/useCheckout";
import { useAddressData } from "../hooks/useAddressData";

// ==================== STYLE DÙNG CHUNG ====================
const sectionHeaderSx = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  fontWeight: "bold",
  fontSize: { xs: "1.2rem", sm: "1.5rem" },
};

const priceRowSx = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  mb: 1.5,
  px: { xs: 0, md: 2 },
};

const PAYMENT_OPTIONS = [
  {
    id: "cod",
    label: "Thanh toán khi nhận hàng (COD)",
    icon: <LocalAtmOutlinedIcon color="success" />,
  },
  {
    id: "zalopay",
    label: "Thanh toán qua ZaloPay",
    icon: <QrCodeScannerIcon color="info" />,
  },
];

export default function Checkout() {
  const {
    checkoutItems,
    addresses,
    selectedAddressId,
    setSelectedAddressId,
    paymentMethod,
    setPaymentMethod,
    isProcessing,
    handlePlaceOrder,
    subtotal,
    shippingFee,
    total,
    addNewAddress,
    selectedVoucherCode,
    discountAmount,
    selectedFreeshipCode,
    freeshipDiscountAmount,
    handleApplyVoucher,
    isCalculatingShip,
  } = useCheckout();

  // Dialog States
  const [isSelectAddressOpen, setIsSelectAddressOpen] = useState(false);
  const [isVoucherDialogOpen, setIsVoucherDialogOpen] = useState(false);
  const [isAddressFormOpen, setIsAddressFormOpen] = useState(false);

  // Address Form States
  const [receiverName, setReceiverName] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedWard, setSelectedWard] = useState("");
  const [streetDetail, setStreetDetail] = useState("");

  const selectedAddress = addresses.find((a) => a._id === selectedAddressId);
  const { getProvinceName, getDistrictName, getWardName } = useAddressData(
    selectedProvince,
    selectedDistrict,
  );

  const handleOpenAddNewAddress = () => {
    setIsSelectAddressOpen(false);
    setReceiverName("");
    setReceiverPhone("");
    setSelectedProvince("");
    setSelectedDistrict("");
    setSelectedWard("");
    setStreetDetail("");
    setIsAddressFormOpen(true);
  };

  const handleSaveNewAddress = async () => {
    if (
      !receiverName ||
      !receiverPhone ||
      !selectedProvince ||
      !selectedWard ||
      !selectedDistrict ||
      !streetDetail
    ) {
      return toast.warning("Vui lòng điền đầy đủ thông tin địa chỉ!");
    }
    const payload = {
      receiver_name: receiverName.trim(),
      receiver_phone: receiverPhone,
      street_detail: streetDetail.trim(),
      province: {
        code: String(selectedProvince),
        name: getProvinceName(selectedProvince),
      },
      district: {
        code: String(selectedDistrict),
        name: getDistrictName(selectedDistrict),
      },
      ward: { code: String(selectedWard), name: getWardName(selectedWard) },
    };
    addNewAddress(payload, () => setIsAddressFormOpen(false));
  };

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
      <Container maxWidth="md" sx={{ pt: 6, pb: 4 }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          sx={{
            mb: { xs: 2, md: 4 },
            fontSize: { xs: "1.2rem", sm: "1.5rem", lg: "2.5rem" },
          }}
        >
          Thanh toán đơn hàng
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {/* 1. SHIPPING ADDRESS */}
          <Card variant="outlined" sx={{ borderRadius: 1 }}>
            <CardContent>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <Typography sx={sectionHeaderSx}>
                  <LocalShippingIcon color="primary" /> Địa chỉ giao hàng
                </Typography>
                {addresses.length > 0 && (
                  <Button
                    startIcon={<EditIcon />}
                    size="small"
                    onClick={() => setIsSelectAddressOpen(true)}
                  >
                    Thay đổi
                  </Button>
                )}
              </Box>

              {selectedAddress ? (
                <Box
                  sx={{
                    p: 2,
                    bgcolor: "rgba(166, 95, 70, 0.05)",
                    borderRadius: 0.5,
                    border: "1px solid",
                    borderColor: "primary.light",
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: "bold",
                      fontSize: { xs: "1rem", sm: "1.2rem" },
                    }}
                  >
                    {selectedAddress.receiver_name} |{" "}
                    {selectedAddress.receiver_phone}
                  </Typography>
                  <Typography
                    sx={{
                      color: "text.secondary",
                      mt: 0.2,
                      fontSize: { xs: "0.9rem", sm: "1rem" },
                    }}
                  >
                    <Box
                      component="span"
                      sx={{ display: { xs: "block", md: "inline" } }}
                    >
                      {selectedAddress.street_detail},{" "}
                      {selectedAddress.ward?.name},{" "}
                    </Box>
                    <Box
                      component="span"
                      sx={{ display: { xs: "block", md: "inline" } }}
                    >
                      {selectedAddress.district?.name},{" "}
                      {selectedAddress.province?.name}
                    </Box>
                  </Typography>
                </Box>
              ) : (
                <Box
                  sx={{
                    p: 3,
                    textAlign: "center",
                    bgcolor: "grey.50",
                    borderRadius: 0.5,
                  }}
                >
                  <Typography color="text.secondary" mb={2}>
                    Bạn chưa có địa chỉ giao hàng nào.
                  </Typography>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleOpenAddNewAddress}
                  >
                    Thêm địa chỉ mới
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>

          {/* 2. ORDER ITEMS */}
          <Box>
            <Typography sx={{ ...sectionHeaderSx, mb: 2, mt: 1 }}>
              <ShoppingBagOutlinedIcon color="primary" /> Sản phẩm thanh toán (
              {checkoutItems.length})
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {checkoutItems.map((item, idx) => (
                <Card key={idx} variant="outlined" sx={{ borderRadius: 1 }}>
                  <CardContent
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      p: { xs: 1.5, sm: 2 },
                      "&:last-child": { pb: { xs: 1.5, sm: 2 } },
                    }}
                  >
                    <Box
                      component="img"
                      src={item.image || "/images/placeholder.avif"}
                      alt={item.name}
                      sx={{
                        width: { xs: 45, sm: 80 },
                        height: { xs: 45, sm: 80 },
                        borderRadius: 0.5,
                        objectFit: "contain",
                        p: { xs: 0.5, md: 1 },
                      }}
                    />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography fontWeight="bold" noWrap>
                        {item.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" noWrap>
                        {item.color}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" noWrap>
                        {item.size}
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: "right" }}>
                      <Typography fontWeight="bold" color="primary.main">
                        {(item.price * item.quantity).toLocaleString("vi-VN")} đ
                      </Typography>
                      <Typography sx={{ fontWeight: "bold" }}>
                        x{item.quantity}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Box>

          {/* 3. VOUCHER */}
          <Card
            variant="outlined"
            sx={{
              borderRadius: 1,
              cursor: "pointer",
              transition: "all 0.2s",
              "&:hover": { bgcolor: "action.hover" },
            }}
            onClick={() => setIsVoucherDialogOpen(true)}
          >
            <CardContent
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: { xs: 1.5, sm: 2 },
                "&:last-child": { pb: { xs: 1.5, sm: 2 } },
              }}
            >
              <Typography sx={sectionHeaderSx}>
                <LocalOfferIcon color="primary" /> Vouchers
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <Typography
                  variant="body1"
                  color={
                    selectedVoucherCode || selectedFreeshipCode
                      ? "primary.main"
                      : "text.secondary"
                  }
                  fontWeight={
                    selectedVoucherCode || selectedFreeshipCode
                      ? "bold"
                      : "normal"
                  }
                >
                  {[selectedVoucherCode, selectedFreeshipCode]
                    .filter(Boolean)
                    .join(" & ") || "Chọn voucher"}
                </Typography>
                <NavigateNextIcon color="action" />
              </Box>
            </CardContent>
          </Card>

          {/* 4. PAYMENT METHOD */}
          <Card variant="outlined" sx={{ borderRadius: 1 }}>
            <CardContent>
              <Typography sx={{ ...sectionHeaderSx, mb: 3 }}>
                <AccountBalanceWalletIcon color="primary" /> Phương thức thanh
                toán
              </Typography>
              <RadioGroup
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {PAYMENT_OPTIONS.map((opt) => {
                    const isSelected = paymentMethod === opt.id;
                    return (
                      <Box
                        key={opt.id}
                        onClick={() => setPaymentMethod(opt.id)}
                        sx={{
                          border: "1px solid",
                          borderColor: isSelected ? "primary.main" : "divider",
                          bgcolor: isSelected ? "primary.50" : "transparent",
                          borderRadius: 0.5,
                          px: { xs: 0, sm: 2 },
                          py: 2,
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          cursor: "pointer",
                          transition: "all 0.2s",
                          "&:hover": { borderColor: "primary.main" },
                        }}
                      >
                        <Radio value={opt.id} checked={isSelected} />
                        {opt.icon}
                        <Typography fontWeight="bold">{opt.label}</Typography>
                      </Box>
                    );
                  })}
                </Box>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* 5. ORDER BREAKDOWN */}
          <Card variant="outlined" sx={{ borderRadius: 1 }}>
            <CardContent>
              <Typography sx={{ ...sectionHeaderSx, mb: 2 }}>
                <ReceiptLongIcon color="primary" /> Chi tiết thanh toán
              </Typography>

              {/* Tiền hàng */}
              <Box sx={priceRowSx}>
                <Typography color="text.secondary">
                  Tổng tiền hàng ({checkoutItems.length} sản phẩm)
                </Typography>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    fontSize: { xs: "1.1rem", md: "1.5rem" },
                  }}
                >
                  {subtotal.toLocaleString("vi-VN")} đ
                </Typography>
              </Box>

              {/* Phí ship */}
              <Box sx={priceRowSx}>
                <Typography color="text.secondary">Phí vận chuyển</Typography>
                <Typography sx={{ fontSize: { md: "1.3rem" } }}>
                  {isCalculatingShip ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : shippingFee === 0 ? (
                    "Miễn phí"
                  ) : (
                    `${shippingFee.toLocaleString("vi-VN")} đ`
                  )}
                </Typography>
              </Box>

              {/* Freeship */}
              {selectedFreeshipCode && freeshipDiscountAmount > 0 && (
                <Box sx={priceRowSx}>
                  <Typography color="text.secondary">
                    Hỗ trợ vận chuyển ({selectedFreeshipCode})
                  </Typography>
                  <Typography fontWeight="bold" color="success.main">
                    -{freeshipDiscountAmount.toLocaleString("vi-VN")} đ
                  </Typography>
                </Box>
              )}

              {/* Voucher */}
              {selectedVoucherCode && discountAmount > 0 && (
                <Box sx={priceRowSx}>
                  <Typography color="text.secondary">
                    Voucher áp dụng ({selectedVoucherCode})
                  </Typography>
                  <Typography fontWeight="bold" color="success.main">
                    -{discountAmount.toLocaleString("vi-VN")} đ
                  </Typography>
                </Box>
              )}

              <Divider sx={{ my: 2 }} />

              {/* Tổng thanh toán */}
              <Box sx={priceRowSx}>
                <Typography variant="h6" fontWeight="bold">
                  Tổng thanh toán
                </Typography>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    color: "primary.main",
                    fontSize: { xs: "1.5rem", md: "2rem" },
                  }}
                >
                  {total.toLocaleString("vi-VN")} đ
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Container>

      {/* STICKY BOTTOM BAR */}
      <Box
        sx={{
          position: "sticky",
          bottom: 0,
          bgcolor: "background.paper",
          boxShadow: "0 -4px 15px rgba(0,0,0,0.05)",
          borderTop: "1px solid",
          borderColor: "divider",
          zIndex: 1000,
          p: 1.5,
        }}
      >
        <Container maxWidth="md">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 3,
            }}
          >
            <Box sx={{ textAlign: "right" }}>
              <Typography
                sx={{
                  display: "block",
                  mb: -0.5,
                  color: "text.secondary",
                  fontWeight: "bold",
                  fontSize: { xs: "1rem", md: "1.5rem" },
                }}
              >
                Tổng thanh toán
              </Typography>
              <Typography
                sx={{
                  lineHeight: 1.2,
                  fontWeight: "bold",
                  color: "primary.main",
                  fontSize: { xs: "1.5rem", md: "2rem" },
                }}
              >
                {total.toLocaleString("vi-VN")} đ
              </Typography>
            </Box>
            <Button
              onClick={handlePlaceOrder}
              disabled={isProcessing || isCalculatingShip}
              variant="contained"
              size="large"
              sx={{
                py: { xs: 1, md: 1.5 },
                px: { xs: 4, sm: 6 },
                fontWeight: "bold",
                borderRadius: 1,
                fontSize: { xs: "1rem", md: "1.5rem" },
              }}
            >
              {isProcessing ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Đặt Hàng"
              )}
            </Button>
          </Box>
        </Container>
      </Box>

      {/* MODALS */}
      <AddressSelectionDialog
        open={isSelectAddressOpen}
        onClose={() => setIsSelectAddressOpen(false)}
        addresses={addresses}
        currentAddressId={selectedAddressId}
        onConfirmAddress={setSelectedAddressId}
        onOpenAddForm={handleOpenAddNewAddress}
      />

      <VoucherDialog
        open={isVoucherDialogOpen}
        onClose={() => setIsVoucherDialogOpen(false)}
        selectedVoucherCode={selectedVoucherCode}
        selectedFreeshipCode={selectedFreeshipCode}
        onApplyVoucher={handleApplyVoucher}
        subtotal={subtotal}
      />

      <AddressFormDialog
        open={isAddressFormOpen}
        onClose={() => setIsAddressFormOpen(false)}
        editingAddressId={null}
        receiverName={receiverName}
        setReceiverName={setReceiverName}
        receiverPhone={receiverPhone}
        setReceiverPhone={setReceiverPhone}
        selectedProvince={selectedProvince}
        setSelectedProvince={setSelectedProvince}
        selectedDistrict={selectedDistrict}
        setSelectedDistrict={setSelectedDistrict}
        selectedWard={selectedWard}
        setSelectedWard={setSelectedWard}
        streetDetail={streetDetail}
        setStreetDetail={setStreetDetail}
        onSave={handleSaveNewAddress}
      />
    </Box>
  );
}
