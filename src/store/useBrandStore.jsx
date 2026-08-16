// client/src/store/useBrandStore.js
import { create } from "zustand";
import { getBrandsApi } from "../apis/brand.api";

export const useBrandStore = create((set, get) => ({
  brands: [],
  isLoading: false,
  error: null,

  fetchBrands: async () => {
    if (get().brands.length > 0) return get().brands;

    set({ isLoading: true, error: null });
    try {
      const res = await getBrandsApi();
      const data = res.data?.brands || res.data || res;

      set({ brands: data, isLoading: false });
      return data;
    } catch (error) {
      console.error("Lỗi khi fetch Brands:", error);
      set({ error: error.message, isLoading: false });
      return [];
    }
  },
}));
