// client/src/hooks/useProfileLogic.js
import { toast } from "react-toastify";
import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

import { useAddressData } from "./useAddressData";

import {
  addAddressApi,
  getProfileApi,
  deleteAddressApi,
  updateAddressApi,
  updateProfileApi,
  setDefaultAddressApi,
} from "../apis/user.api";
import {
  verifyMoMoPaymentApi,
  verifyZaloPayPaymentApi,
} from "../apis/order.api";
import { useAuthStore } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";

export function useProfileLogic() {
  const { accessToken, updateUser } = useAuthStore();

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [tabValue, setTabValue] = useState(0);
  const [selectedDistrict, setSelectedDistrict] = useState("");

  // States thông tin cá nhân
  const [profileData, setProfileData] = useState({
    fullname: "",
    phone: "",
    email: "",
    avatar_url: "",
  });
  const [originalData, setOriginalData] = useState(null);
  const [addresses, setAddresses] = useState([]);

  // States Form địa chỉ
  const [openDialog, setOpenDialog] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [receiverName, setReceiverName] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedWard, setSelectedWard] = useState("");
  const [streetDetail, setStreetDetail] = useState("");

  // States Xóa địa chỉ
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [addressIdToDelete, setAddressIdToDelete] = useState(null);

  const { getProvinceName, getDistrictName, getWardName } = useAddressData(
    selectedProvince,
    selectedDistrict,
  );

  useEffect(() => {
    const handlePaymentRedirect = async () => {
      const partnerCode = searchParams.get("partnerCode");
      const orderId = searchParams.get("orderId");

      const tab = searchParams.get("tab");

      if (tab === "orders") {
        setTabValue(2);
        setSearchParams({}, { replace: true });
        return;
      }

      if (!partnerCode || !orderId) return;

      try {
        let isSuccess = false;
        let restoredData = null;

        // XỬ LÝ MOMO
        if (partnerCode === "MOMO") {
          const resultCode = searchParams.get("resultCode");
          const transId = searchParams.get("transId");
          if (resultCode) {
            const res = await verifyMoMoPaymentApi({
              orderId,
              resultCode,
              transId,
            });
            isSuccess = resultCode === "0";
            restoredData = res.restored_cart || res.data?.restored_cart;
          }
        }
        // XỬ LÝ ZALOPAY
        else if (partnerCode === "ZALOPAY") {
          const status = searchParams.get("status");
          const apptransid = searchParams.get("apptransid");
          if (status) {
            const res = await verifyZaloPayPaymentApi({
              orderId,
              status,
              apptransid,
            });
            isSuccess = status === "1";
            restoredData = res.restored_cart || res.data?.restored_cart;
          }
        }

        // KẾT LUẬN VÀ ĐIỀU HƯỚNG
        if (isSuccess) {
          toast.success("Thanh toán thành công! Đơn hàng đang được chuẩn bị.");
          setTabValue(2);

          setSearchParams(new URLSearchParams(), { replace: true });
        } else {
          toast.error(
            "Thanh toán thất bại hoặc đã bị hủy. Hàng đã được hoàn lại vào giỏ!",
          );

          if (restoredData && restoredData.length > 0) {
            useCartStore.getState().mergeCartOnLogin(restoredData);
          }

          navigate("/carts", { replace: true });
          return;
        }
      } catch (error) {
        console.error("Lỗi xử lý kết quả thanh toán:", error);
      }
    };

    handlePaymentRedirect();
  }, [searchParams, setSearchParams, navigate, setTabValue]);

  // --- LOGIC FETCH DỮ LIỆU ---
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await getProfileApi();
        const initialData = {
          fullname: data.fullname || "",
          phone: data.phone || "",
          email: data.email || "",
          avatar_url: data.avatar_url || "",
        };
        setProfileData(initialData);
        setOriginalData(initialData);
        setAddresses(data.addresses || []);
      } catch (e) {
        toast.error(
          "Lỗi khi tải thông tin: " + (e.response?.data?.message || ""),
        );
      }
    };
    if (accessToken && accessToken.startsWith("ey")) fetchUserData();
  }, [accessToken]);

  // --- LOGIC CẬP NHẬT THÔNG TIN ---
  const handleUpdateInfo = async (e) => {
    e.preventDefault();
    if (
      profileData.fullname.trim().length < 4 ||
      profileData.fullname.trim().length > 50
    )
      return toast.warning("Họ tên phải từ 4 đến 50 ký tự!");
    if (
      profileData.phone &&
      !/^(0[3|5|7|8|9])[0-9]{8}$/.test(profileData.phone)
    )
      return toast.warning("Số điện thoại không đúng định dạng!");
    if (
      profileData.avatar_url &&
      !/^(http|https):\/\/[^ "]+$/.test(profileData.avatar_url)
    )
      return toast.warning("URL ảnh không hợp lệ!");
    if (
      profileData.fullname === originalData?.fullname &&
      profileData.phone === originalData?.phone &&
      profileData.avatar_url === originalData?.avatar_url
    )
      return toast.info("Bạn chưa thay đổi thông tin nào!");

    try {
      const res = await updateProfileApi(profileData);
      toast.success("Cập nhật thông tin thành công!");
      setOriginalData({ ...profileData });
      updateUser({
        fullname: res.user.fullname,
        phone: res.user.phone,
        avatar_url: res.user.avatar_url,
      });
    } catch (e) {
      toast.error(e.response?.data?.message || "Cập nhật thất bại");
    }
  };

  // --- LOGIC MỞ FORM ĐỊA CHỈ ---
  const handleOpenAddDialog = () => {
    setEditingAddressId(null);
    setReceiverName(profileData.fullname || "");
    setReceiverPhone(profileData.phone || "");
    setSelectedProvince("");
    setSelectedDistrict("");
    setSelectedWard("");
    setStreetDetail("");
    setOpenDialog(true);
  };

  const handleOpenEditDialog = (addr) => {
    setEditingAddressId(addr._id);
    setReceiverName(addr.receiver_name || "");
    setReceiverPhone(addr.receiver_phone || "");
    setStreetDetail(addr.street_detail);
    setSelectedProvince(addr.province?.code || "");
    setSelectedDistrict(addr.district?.code || "");
    setSelectedWard(addr.ward?.code || "");
    setOpenDialog(true);
  };

  // --- LOGIC LƯU ĐỊA CHỈ ---
  const handleSaveAddress = async () => {
    if (
      !receiverName ||
      !receiverPhone ||
      !selectedProvince ||
      !selectedWard ||
      !streetDetail
    )
      return toast.warning("Vui lòng điền đủ thông tin!");
    if (receiverName.trim().length < 4 || receiverName.trim().length > 50)
      return toast.warning("Tên từ 4-50 ký tự!");
    if (!/^(0[3|5|7|8|9])[0-9]{8}$/.test(receiverPhone))
      return toast.warning("SĐT không hợp lệ!");
    if (streetDetail.trim().length < 4 || streetDetail.trim().length > 100)
      return toast.warning("Địa chỉ chi tiết ít nhất 4 ký tự!");

    if (editingAddressId) {
      const originalAddr = addresses.find((a) => a._id === editingAddressId);
      if (
        originalAddr &&
        originalAddr.receiver_name === receiverName.trim() &&
        originalAddr.receiver_phone === receiverPhone &&
        originalAddr.street_detail === streetDetail.trim() &&
        originalAddr.province?.code === String(selectedProvince) &&
        originalAddr.ward?.code === String(selectedWard)
      ) {
        toast.info("Bạn chưa thay đổi thông tin nào!");
        setOpenDialog(false);
        return;
      }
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

    try {
      const res = editingAddressId
        ? await updateAddressApi(editingAddressId, payload)
        : await addAddressApi(payload);
      toast.success(
        editingAddressId
          ? "Cập nhật địa chỉ thành công!"
          : "Đã thêm địa chỉ mới!",
      );
      setAddresses(res.user.addresses);
      setOpenDialog(false);
    } catch (e) {
      toast.error("Thao tác thất bại: " + (e.response?.data?.message || ""));
    }
  };

  // --- LOGIC THAY ĐỔI ĐỊA CHỈ MẶC ĐỊNH & XÓA ---
  const handleSetDefault = async (addressId) => {
    try {
      const res = await setDefaultAddressApi(addressId);
      setAddresses(res.user.addresses);
      toast.success("Đã thay đổi địa chỉ mặc định!");
    } catch (e) {
      toast.error("Không thể thay đổi: " + (e.response?.data?.message || ""));
    }
  };

  const handleConfirmDeleteAddress = async () => {
    try {
      const res = await deleteAddressApi(addressIdToDelete);
      setAddresses(res.user.addresses);
      toast.success("Đã xóa địa chỉ thành công!");
      setOpenDeleteDialog(false);
    } catch (e) {
      toast.error("Xóa thất bại: " + (e.response?.data?.message || ""));
    }
  };

  // Trả về tất cả những gì UI cần
  return {
    tabValue,
    setTabValue,
    profileData,
    setProfileData,
    addresses,
    openDialog,
    setOpenDialog,
    editingAddressId,
    receiverName,
    setReceiverName,
    receiverPhone,
    setReceiverPhone,
    selectedProvince,
    setSelectedProvince,
    selectedDistrict,
    setSelectedDistrict,
    selectedWard,
    setSelectedWard,
    streetDetail,
    setStreetDetail,
    openDeleteDialog,
    setOpenDeleteDialog,
    setAddressIdToDelete,
    handleUpdateInfo,
    handleOpenAddDialog,
    handleOpenEditDialog,
    handleSaveAddress,
    handleSetDefault,
    handleConfirmDeleteAddress,
  };
}
