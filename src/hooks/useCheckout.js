// client/src/hooks/useCheckout.js
import { toast } from "react-toastify";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { createOrderApi } from "../apis/order.api";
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

  const checkoutItems = buyNowItems || selectedCartItems || [];

  // GỌI API LẤY DANH SÁCH ĐỊA CHỈ TRỰC TIẾP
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

  // 🛠️ 2. DERIVED STATE TỰ ĐỘNG CHỌN ĐỊA CHỈ MẶC ĐỊNH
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
  const [isProcessing, setIsProcessing] = useState(false);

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
  const shippingFee = subtotal > 50 ? 0 : 15;
  const total = subtotal + shippingFee;

  // 🛠️ 3. HÀM THÊM ĐỊA CHỈ MỚI TỪ FORM DIALOG
  const addNewAddress = async (payload, onSuccess) => {
    try {
      const res = await addAddressApi(payload);
      setAddresses(res.user.addresses); // Cập nhật lại mảng địa chỉ ngay lập tức
      toast.success("Đã thêm địa chỉ mới!");

      // Tự động chọn luôn địa chỉ vừa thêm (thường nằm cuối mảng)
      const newAddressesList = res.user.addresses;
      if (newAddressesList.length > 0) {
        setManualAddressId(newAddressesList[newAddressesList.length - 1]._id);
      }
      if (onSuccess) onSuccess(); // Đóng Modal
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
      // Lấy toàn bộ thông tin địa chỉ từ mảng
      const fullAddress = addresses.find((a) => a._id === selectedAddressId);

      // LỌC LẠI: Chỉ lấy đúng 5 trường mà Backend cần
      const delivery_address = {
        receiver_name: fullAddress.receiver_name,
        receiver_phone: fullAddress.receiver_phone,
        street_detail: fullAddress.street_detail,
        ward: fullAddress.ward,
        province: fullAddress.province,
      };

      const formattedItems = checkoutItems.map((item) => ({
        product_id: item.product_id || item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        color: item.color,
        size: item.size,
      }));

      // Payload gửi đi lúc này đã sạch sẽ, khớp 100% với Joi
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
      else navigate("/checkout/success");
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
  };
}
