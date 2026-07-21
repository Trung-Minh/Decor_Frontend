import { create } from "zustand";
import { getCategoriesApi } from "../apis/category.api";

export const useCategoryStore = create((set, get) => ({
  categories: [],
  isLoaded: false,
  fetchPromise: null,

  fetchCategories: async () => {
    if (get().isLoaded) return get().categories;
    if (get().fetchPromise) return await get().fetchPromise;

    const promise = (async () => {
      try {
        const data = await getCategoriesApi();
        set({ categories: data, isLoaded: true, fetchPromise: null });
        return data;
      } catch (error) {
        console.error("Lỗi lấy danh mục:", error);
        set({ fetchPromise: null });
        return [];
      }
    })();

    set({ fetchPromise: promise });
    return await promise;
  },
}));
