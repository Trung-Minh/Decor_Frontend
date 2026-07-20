import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "react-toastify";
import { useAuthStore } from "./useAuthStore";
import { syncCartApi } from "../apis/user.api";

export const useCartStore = create(
  persist(
    (set, get) => ({
      cartItems: [],

      setCartFromServer: (dbCartItems) => {
        set({ cartItems: dbCartItems });
      },

      mergeCartOnLogin: async (dbCartItems = []) => {
        const localCart = get().cartItems;
        if (localCart.length === 0 && dbCartItems.length === 0) return;

        let mergedCart = [...localCart];
        dbCartItems.forEach((dbItem) => {
          const existingIndex = mergedCart.findIndex(
            (item) =>
              item.id === dbItem.id &&
              item.color === dbItem.color &&
              item.size === dbItem.size,
          );
          if (existingIndex >= 0) {
            mergedCart[existingIndex].quantity = Math.max(
              mergedCart[existingIndex].quantity,
              dbItem.quantity,
            );
          } else {
            mergedCart.push(dbItem);
          }
        });

        set({ cartItems: mergedCart });

        // Gộp xong thì gửi LỆNH SYNC_ALL để ghi đè làm mốc đồng bộ
        const { isAuthenticated } = useAuthStore.getState();
        if (isAuthenticated)
          syncCartApi({ action: "SYNC_ALL", cartItems: mergedCart });
      },

      addToCart: async (
        product,
        quantity = 1,
        selectedColor = null,
        selectedSize = null,
      ) => {
        const currentItems = get().cartItems;
        const existingItemIndex = currentItems.findIndex(
          (item) =>
            item.id === product.id &&
            item.color === selectedColor &&
            item.size === selectedSize,
        );

        let newCart = [...currentItems];
        const itemPayload = {
          ...product,
          quantity,
          color: selectedColor,
          size: selectedSize,
        };

        if (existingItemIndex >= 0) {
          newCart[existingItemIndex].quantity += quantity;
        } else {
          newCart.push(itemPayload);
        }

        set({ cartItems: newCart });
        toast.success(`Đã thêm ${product.name} vào giỏ hàng!`);

        // Gửi LỆNH ADD
        const { isAuthenticated } = useAuthStore.getState();
        if (isAuthenticated) {
          try {
            const res = await syncCartApi({
              action: "ADD",
              item: { ...itemPayload, quantity },
            });

            if (res?.cart_items) {
              set({ cartItems: res.cart_items });
            }
          } catch (error) {
            console.error(error);
          }
        }
      },

      updateQuantity: async (id, color, size, change) => {
        const currentItems = get().cartItems;
        let updatedItem = null;

        const newCart = currentItems.map((item) => {
          if (item.id === id && item.color === color && item.size === size) {
            const newQuantity = item.quantity + change;
            updatedItem = {
              ...item,
              quantity: newQuantity > 0 ? newQuantity : 1,
            };
            return updatedItem;
          }
          return item;
        });

        set({ cartItems: newCart });

        // Gửi LỆNH UPDATE
        const { isAuthenticated } = useAuthStore.getState();
        if (isAuthenticated && updatedItem) {
          try {
            const res = await syncCartApi({
              action: "UPDATE_QUANTITY",
              item: updatedItem,
            });
            if (res?.cart_items) {
              set({ cartItems: res.cart_items });
            }
          } catch (error) {
            console.error(error);
          }
        }
      },

      removeFromCart: async (id, color, size) => {
        const currentItems = get().cartItems;
        const indexToRemove = currentItems.findIndex(
          (item) =>
            item.id === id && item.color === color && item.size === size,
        );
        if (indexToRemove === -1) return;

        const itemToRemove = currentItems[indexToRemove];
        const newCart = currentItems.filter(
          (_, index) => index !== indexToRemove,
        );
        set({ cartItems: newCart });

        // Gửi LỆNH REMOVE
        const { isAuthenticated } = useAuthStore.getState();
        if (isAuthenticated)
          syncCartApi({ action: "REMOVE", item: itemToRemove });

        const toastId = "undo-toast-" + id + color + size;

        toast.error(
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>Đã xóa sản phẩm!</span>
            <button
              onClick={() => {
                get().restoreItem(itemToRemove, indexToRemove);

                toast.dismiss(toastId);
              }}
              style={{
                backgroundColor: "white",
                color: "#d32f2f",
                border: "none",
                borderRadius: "4px",
                padding: "6px 12px",
                fontWeight: "bold",
                cursor: "pointer",
                marginLeft: "15px",
                transition: "opacity 0.2s",
              }}
              onMouseOver={(e) => (e.target.style.opacity = 0.8)}
              onMouseOut={(e) => (e.target.style.opacity = 1)}
            >
              Hoàn tác
            </button>
          </div>,
          {
            toastId: toastId,
            closeOnClick: false,
            autoClose: 5000,
          },
        );
      },

      restoreItem: async (item, originalIndex) => {
        const currentItems = get().cartItems;
        const newCart = [...currentItems];
        newCart.splice(originalIndex, 0, item);
        set({ cartItems: newCart });

        const { isAuthenticated } = useAuthStore.getState();
        if (isAuthenticated) syncCartApi({ action: "ADD", item: item });
        toast.success("Đã khôi phục sản phẩm vào giỏ!");
      },

      clearCart: async () => {
        set({ cartItems: [] });
        const { isAuthenticated } = useAuthStore.getState();
        if (isAuthenticated) syncCartApi({ action: "CLEAR" });
      },

      removePurchasedItems: async (purchasedItems) => {
        const currentItems = get().cartItems;
        const newCart = currentItems.filter(
          (cartItem) =>
            !purchasedItems.some(
              (pItem) =>
                pItem.id === cartItem.id &&
                pItem.color === cartItem.color &&
                pItem.size === cartItem.size,
            ),
        );
        set({ cartItems: newCart });

        const { isAuthenticated } = useAuthStore.getState();
        if (isAuthenticated)
          syncCartApi({ action: "SYNC_ALL", cartItems: newCart });
      },
    }),
    { name: "decor-ecommerce-cart" },
  ),
);
