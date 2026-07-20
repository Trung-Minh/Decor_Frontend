import { toast } from "react-toastify";
import { useState, useEffect, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { createOrderApi, calculateShippingFeeApi } from "../apis/order.api"; // 🛠️ Import thêm hàm mới
import { useCartStore } from "../store/useCartStore";
import { useAuthStore } from "../store/useAuthStore";
import { getProfileApi, addAddressApi } from "../apis/user.api";

export function useCheckout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuthStore();

  const buyNowItems = location.state?.buyNowItems;
  const selectedCartItems = location.state?.selectedCartItems;

  const removePurchasedItems = useCartStore(
    (state) => state.removePurchasedItems,
  );

  const checkoutItems = useMemo(() => {
    return buyNowItems || selectedCartItems || [];
  }, [buyNowItems, selectedCartItems]);

  const [addresses, setAddresses] = useState([]);
  useEffect(() => {
    const fetchAddresses = async () => {
      if (!user) return;
      try {
        const data = await getProfileApi();
        setAddresses(data.addresses || []);
      } catch (error) {
        console.error("Lỗi lấy dữ liệu địa chỉ", error);
      }
    };
    fetchAddresses();
  }, [user]);

  const defaultAddr = addresses.find((a) => a.is_default) || addresses[0];
  const [manualAddressId, setManualAddressId] = useState(null);

  const selectedAddressId =
    manualAddressId !== null
      ? manualAddressId
      : defaultAddr
        ? defaultAddr._id
        : "";
  const setSelectedAddressId = setManualAddressId;

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [selectedVoucherCode, setSelectedVoucherCode] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // THÊM STATES CHO SHIPPING FEE
  const [shippingFee, setShippingFee] = useState(0);
  const [isCalculatingShip, setIsCalculatingShip] = useState(false);

  useEffect(() => {
    if (!user) {
      toast.warning("Vui lòng đăng nhập để thanh toán.");
      navigate("/login");
      return;
    }
    if (checkoutItems.length === 0) {
      navigate("/carts");
      return;
    }
  }, [user, checkoutItems.length, navigate]);

  const subtotal = checkoutItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  // EFFECT: TỰ ĐỘNG TÍNH PHÍ SHIP KHI ĐỔI ĐỊA CHỈ HOẶC ĐỔI MÓN HÀNG
  useEffect(() => {
    const fetchShippingFee = async () => {
      if (!selectedAddressId || checkoutItems.length === 0) {
        setShippingFee(0);
        return;
      }

      // Tìm địa chỉ đang được chọn
      const address = addresses.find((a) => a._id === selectedAddressId);
      if (!address || !address.ward?.code || !address.district?.code) return;

      setIsCalculatingShip(true);
      try {
        const formattedItems = checkoutItems.map((item) => ({
          product_id: item.product_id || item.id,
          quantity: item.quantity,
        }));

        const payload = {
          items: formattedItems,
          to_district_id: address.district.code,
          to_ward_code: address.ward.code,
        };

        const res = await calculateShippingFeeApi(payload);
        setShippingFee(res.shipping_fee || 0);
      } catch (error) {
        console.error("Lỗi tính phí ship:", error);
        setShippingFee(30000);
      } finally {
        setIsCalculatingShip(false);
      }
    };

    fetchShippingFee();
  }, [selectedAddressId, addresses, checkoutItems]);

  const total = subtotal + shippingFee;

  const addNewAddress = async (payload, onSuccess) => {
    try {
      const res = await addAddressApi(payload);
      setAddresses(res.user.addresses);
      toast.success("Đã thêm địa chỉ mới!");

      const newAddressesList = res.user.addresses;
      if (newAddressesList.length > 0) {
        setManualAddressId(newAddressesList[newAddressesList.length - 1]._id);
      }
      if (onSuccess) onSuccess();
    } catch (e) {
      toast.error(
        "Thêm địa chỉ thất bại: " + (e.response?.data?.message || ""),
      );
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddressId)
      return toast.warning("Vui lòng chọn địa chỉ giao hàng!");
    setIsProcessing(true);
    try {
      const fullAddress = addresses.find((a) => a._id === selectedAddressId);

      const delivery_address = {
        receiver_name: fullAddress.receiver_name,
        receiver_phone: fullAddress.receiver_phone,
        street_detail: fullAddress.street_detail,
        ward: fullAddress.ward,
        district: fullAddress.district,
        province: fullAddress.province,
      };

      const formattedItems = checkoutItems.map((item) => ({
        product_id: item.product_id || item.id,
        image: item.image,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        color: item.color,
        size: item.size,
      }));

      const payload = {
        items: formattedItems,
        delivery_address,
        payment_method: paymentMethod,
        shipping_fee: shippingFee,
      };

      const res = await createOrderApi(payload);

      if (!buyNowItems && selectedCartItems) {
        removePurchasedItems(selectedCartItems);
      }

      toast.success("Khởi tạo đơn hàng thành công!");

      if (res.payUrl) window.location.href = res.payUrl;
      else navigate("/profile");
    } catch (error) {
      toast.error(error.response?.data?.message || "Lỗi tạo đơn hàng!");
    } finally {
      setIsProcessing(false);
    }
  };

  return {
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
    setSelectedVoucherCode,
    isCalculatingShip,
  };
}
