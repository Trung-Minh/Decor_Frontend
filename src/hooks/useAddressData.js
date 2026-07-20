import { useState, useEffect } from "react";
import axios from "axios";

const GHN_TOKEN = import.meta.env.VITE_GHN_TOKEN;

export function useAddressData(selectedProvince, selectedDistrict) {
  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [wards, setWards] = useState([]);

  // 1. Lấy danh sách Tỉnh/Thành
  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        const res = await axios.get(
          "https://dev-online-gateway.ghn.vn/shiip/public-api/master-data/province",
          { headers: { Token: GHN_TOKEN } },
        );
        if (res.data.code === 200) {
          const formatted = res.data.data.map((p) => ({
            code: String(p.ProvinceID),
            name: p.ProvinceName,
          }));
          setProvinces(formatted);
        }
      } catch (error) {
        console.error("Lỗi lấy Tỉnh:", error);
      }
    };
    fetchProvinces();
  }, []);

  // 2. Lấy danh sách Quận/Huyện KHI CÓ selectedProvince
  useEffect(() => {
    if (!selectedProvince) return;

    const fetchDistricts = async () => {
      try {
        const res = await axios.get(
          `https://dev-online-gateway.ghn.vn/shiip/public-api/master-data/district?province_id=${selectedProvince}`,
          { headers: { Token: GHN_TOKEN } },
        );
        if (res.data.code === 200) {
          const formatted = res.data.data.map((d) => ({
            code: String(d.DistrictID),
            name: d.DistrictName,
          }));
          setDistricts(formatted);
        }
      } catch (error) {
        console.error("Lỗi lấy Huyện:", error);
      }
    };
    fetchDistricts();
  }, [selectedProvince]);

  // 3. Lấy danh sách Phường/Xã KHI CÓ selectedDistrict
  useEffect(() => {
    if (!selectedDistrict) return;

    const fetchWards = async () => {
      try {
        const res = await axios.get(
          `https://dev-online-gateway.ghn.vn/shiip/public-api/master-data/ward?district_id=${selectedDistrict}`,
          { headers: { Token: GHN_TOKEN } },
        );
        if (res.data.code === 200) {
          const formatted = res.data.data.map((w) => ({
            code: String(w.WardCode),
            name: w.WardName,
          }));
          setWards(formatted);
        }
      } catch (error) {
        console.error("Lỗi lấy Xã:", error);
      }
    };
    fetchWards();
  }, [selectedDistrict]);

  const getProvinceName = (code) =>
    provinces.find((p) => p.code === code)?.name || "";
  const getDistrictName = (code) =>
    districts.find((d) => d.code === code)?.name || "";
  const getWardName = (code) => wards.find((w) => w.code === code)?.name || "";

  return {
    provinces,
    districts,
    wards,
    getProvinceName,
    getDistrictName,
    getWardName,
  };
}
