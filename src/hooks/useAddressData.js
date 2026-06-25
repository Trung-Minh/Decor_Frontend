// client/src/hooks/useAddressData.js
import vnData from "../data/mongo_data_vn_unit.json";

export function useAddressData(selectedProvince) {
  const provinces = vnData.map((p) => ({ code: p.Code, name: p.FullName }));

  const wards = selectedProvince
    ? vnData
        .find((p) => p.Code === selectedProvince)
        ?.Wards?.map((w) => ({ code: w.Code, name: w.FullName })) || []
    : [];

  const getProvinceName = (code) =>
    provinces.find((p) => p.code === code)?.name || "";
  const getWardName = (code) => wards.find((w) => w.code === code)?.name || "";

  return { provinces, wards, getProvinceName, getWardName };
}
