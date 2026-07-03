// client/src/pages/Checkout.jsx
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { toast } from "react-toastify";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import QrCodeScannerIcon from "@mui/icons-material/QrCodeScanner";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";

import AddressFormDialog from "../components/AddressFormDialog";

import { useCheckout } from "../hooks/useCheckout";
import { useAddressData } from "../hooks/useAddressData";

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
  } = useCheckout();

  // State cho Màn hình chọn địa chỉ
  const [isSelectAddressOpen, setIsSelectAddressOpen] = useState(false);
  const [tempAddressId, setTempAddressId] = useState(selectedAddressId);

  // 🛠️ State cho Màn hình Thêm Địa Chỉ (AddressFormDialog)
  const [isAddressFormOpen, setIsAddressFormOpen] = useState(false);
  const [receiverName, setReceiverName] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedWard, setSelectedWard] = useState("");
  const [streetDetail, setStreetDetail] = useState("");

  const selectedAddress = addresses.find((a) => a._id === selectedAddressId);

  const handleConfirmAddress = () => {
    setSelectedAddressId(tempAddressId);
    setIsSelectAddressOpen(false);
  };

  // 🛠️ Hàm mở Form thêm địa chỉ mới
  const handleOpenAddNewAddress = () => {
    setIsSelectAddressOpen(false);
    setReceiverName("");
    setReceiverPhone("");
    setSelectedProvince("");
    setSelectedWard("");
    setStreetDetail("");
    setIsAddressFormOpen(true);
  };

  const { getProvinceName, getWardName } = useAddressData(selectedProvince);

  // 🛠️ LOGIC LƯU ĐỊA CHỈ HOÀN CHỈNH
  const handleSaveNewAddress = async () => {
    if (
      !receiverName ||
      !receiverPhone ||
      !selectedProvince ||
      !selectedWard ||
      !streetDetail
    ) {
      return toast.warning("Vui lòng điền đầy đủ thông tin địa chỉ!");
    }

    // Đóng gói Payload
    const payload = {
      receiver_name: receiverName.trim(),
      receiver_phone: receiverPhone,
      street_detail: streetDetail.trim(),
      province: {
        code: String(selectedProvince),
        name: getProvinceName(selectedProvince),
      },
      ward: { code: String(selectedWard), name: getWardName(selectedWard) },
    };

    // Gọi hàm từ hook useCheckout, truyền payload và hàm callback để đóng form
    addNewAddress(payload, () => {
      setIsAddressFormOpen(false);
    });
  };

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight="bold" sx={{ mb: 4 }}>
          Checkout
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
            gap: 4,
          }}
        >
          {/* CỘT TRÁI */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {/* 1. Chọn địa chỉ */}
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    sx={{ display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <LocalShippingIcon color="primary" /> Shipping Address
                  </Typography>

                  {addresses.length > 0 && (
                    <Button
                      startIcon={<EditIcon />}
                      size="small"
                      onClick={() => {
                        setTempAddressId(selectedAddressId);
                        setIsSelectAddressOpen(true);
                      }}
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
                      borderRadius: 2,
                      border: "1px solid",
                      borderColor: "primary.light",
                    }}
                  >
                    <Typography fontWeight="bold" fontSize="1.1rem">
                      {selectedAddress.receiver_name} |{" "}
                      {selectedAddress.receiver_phone}
                    </Typography>
                    <Typography
                      variant="body1"
                      color="text.secondary"
                      sx={{ mt: 0.5 }}
                    >
                      {selectedAddress.street_detail},{" "}
                      {selectedAddress.ward?.name},{" "}
                      {selectedAddress.province?.name}
                    </Typography>
                  </Box>
                ) : (
                  <Box
                    sx={{
                      p: 3,
                      textAlign: "center",
                      bgcolor: "grey.50",
                      borderRadius: 2,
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

            {/* 🛠️ MÀN HÌNH CHỌN ĐỊA CHỈ */}
            <Dialog
              open={isSelectAddressOpen}
              onClose={() => setIsSelectAddressOpen(false)}
              fullWidth
              maxWidth="sm"
            >
              <DialogTitle fontWeight="bold">
                Chọn địa chỉ giao hàng
              </DialogTitle>
              <DialogContent dividers>
                <RadioGroup
                  value={tempAddressId}
                  onChange={(e) => setTempAddressId(e.target.value)}
                >
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                  >
                    {addresses.map((addr) => (
                      <Box
                        key={addr._id}
                        onClick={() => setTempAddressId(addr._id)}
                        sx={{
                          border: "1px solid",
                          borderColor:
                            tempAddressId === addr._id
                              ? "primary.main"
                              : "divider",
                          bgcolor:
                            tempAddressId === addr._id
                              ? "rgba(166, 95, 70, 0.04)"
                              : "transparent",
                          borderRadius: 2,
                          p: 2,
                          display: "flex",
                          gap: 2,
                          cursor: "pointer",
                          transition: "all 0.2s",
                        }}
                      >
                        <Radio value={addr._id} sx={{ mt: -1 }} />
                        <Box>
                          <Typography fontWeight="bold">
                            {addr.receiver_name} | {addr.receiver_phone}
                            {addr.is_default && (
                              <span
                                style={{
                                  color: "red",
                                  fontSize: "0.8rem",
                                  marginLeft: "8px",
                                }}
                              >
                                (Mặc định)
                              </span>
                            )}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {addr.street_detail}, {addr.ward?.name},{" "}
                            {addr.province?.name}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </RadioGroup>

                <Button
                  startIcon={<AddIcon />}
                  fullWidth
                  variant="outlined"
                  sx={{ mt: 3, borderStyle: "dashed" }}
                  onClick={handleOpenAddNewAddress}
                >
                  Thêm địa chỉ mới
                </Button>
              </DialogContent>
              <DialogActions sx={{ p: 2 }}>
                <Button
                  onClick={() => setIsSelectAddressOpen(false)}
                  color="inherit"
                >
                  Hủy
                </Button>
                <Button variant="contained" onClick={handleConfirmAddress}>
                  Xác nhận
                </Button>
              </DialogActions>
            </Dialog>

            {/* 🛠️ GỌI COMPONENT ADDRESS FORM DIALOG ĐỂ THÊM MỚI */}
            <AddressFormDialog
              open={isAddressFormOpen}
              onClose={() => setIsAddressFormOpen(false)}
              editingAddressId={null} // Đang mode thêm mới
              receiverName={receiverName}
              setReceiverName={setReceiverName}
              receiverPhone={receiverPhone}
              setReceiverPhone={setReceiverPhone}
              selectedProvince={selectedProvince}
              setSelectedProvince={setSelectedProvince}
              selectedWard={selectedWard}
              setSelectedWard={setSelectedWard}
              streetDetail={streetDetail}
              setStreetDetail={setStreetDetail}
              onSave={handleSaveNewAddress}
            />

            {/* 2. Chọn phương thức thanh toán */}
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  sx={{ mb: 3, display: "flex", alignItems: "center", gap: 1 }}
                >
                  <AccountBalanceWalletIcon color="primary" /> Payment Method
                </Typography>

                <RadioGroup
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                  >
                    <Box
                      sx={{
                        border: "1px solid",
                        borderColor:
                          paymentMethod === "cod" ? "primary.main" : "divider",
                        borderRadius: 2,
                        p: 2,
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <Radio value="cod" />
                      <Typography fontWeight="bold">
                        Thanh toán khi nhận hàng (COD)
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        border: "1px solid",
                        borderColor:
                          paymentMethod === "momo" ? "primary.main" : "divider",
                        borderRadius: 2,
                        p: 2,
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <Radio value="momo" />
                      <QrCodeScannerIcon color="error" />
                      <Typography fontWeight="bold">
                        Thanh toán qua Ví MoMo
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        border: "1px solid",
                        borderColor:
                          paymentMethod === "zalopay"
                            ? "primary.main"
                            : "divider",
                        borderRadius: 2,
                        p: 2,
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <Radio value="zalopay" />
                      <QrCodeScannerIcon color="info" />
                      <Typography fontWeight="bold">
                        Thanh toán qua ZaloPay
                      </Typography>
                    </Box>
                  </Box>
                </RadioGroup>
              </CardContent>
            </Card>
          </Box>

          {/* CỘT PHẢI: ORDER SUMMARY */}
          <Box>
            <Card
              variant="outlined"
              sx={{ borderRadius: 2, position: "sticky", top: 100 }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>
                  Order Summary
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    mb: 3,
                  }}
                >
                  {checkoutItems.map((item, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Box>
                        <Typography
                          variant="body2"
                          fontWeight="bold"
                          noWrap
                          sx={{ maxWidth: 180 }}
                        >
                          {item.quantity}x {item.name}
                        </Typography>
                        {(item.color || item.size) && (
                          <Typography variant="caption" color="text.secondary">
                            {item.color} {item.size ? `/ ${item.size}` : ""}
                          </Typography>
                        )}
                      </Box>
                      <Typography variant="body2" fontWeight="bold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                <Divider sx={{ mb: 2 }} />

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 1,
                  }}
                >
                  <Typography color="text.secondary">Subtotal</Typography>
                  <Typography fontWeight="bold">
                    ${subtotal.toFixed(2)}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 2,
                  }}
                >
                  <Typography color="text.secondary">Shipping</Typography>
                  <Typography fontWeight="bold">
                    {shippingFee === 0 ? "Free" : `$${shippingFee.toFixed(2)}`}
                  </Typography>
                </Box>

                <Divider sx={{ mb: 2 }} />

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 3,
                  }}
                >
                  <Typography variant="h6" fontWeight="bold">
                    Total
                  </Typography>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    color="primary.main"
                  >
                    ${total.toFixed(2)}
                  </Typography>
                </Box>

                <Button
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  fullWidth
                  variant="contained"
                  size="large"
                  sx={{ py: 1.5, fontWeight: "bold" }}
                >
                  {isProcessing ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    "Place Order"
                  )}
                </Button>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
