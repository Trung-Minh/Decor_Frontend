// src/store/useWishlistStore.js
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      wishlistItems: [],
      toggleWishlist: (product) => {
        const { wishlistItems } = get();
        const exists = wishlistItems.some((item) => item.id === product.id);
        if (exists) {
          set({
            wishlistItems: wishlistItems.filter(
              (item) => item.id !== product.id,
            ),
          });
        } else {
          set({ wishlistItems: [...wishlistItems, product] });
        }
      },
    }),
    { name: "decor-wishlist-storage" },
  ),
);
