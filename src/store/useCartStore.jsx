import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "react-toastify";

export const useCartStore = create(
  // Bọc toàn bộ store bằng persist middleware
  persist(
    (set, get) => ({
      cartItems: [],

      // Thêm sản phẩm vào giỏ
      addToCart: (product, quantity = 1, selectedColor = null) => {
        const currentItems = get().cartItems;

        // Kiểm tra xem sản phẩm (cùng id và cùng màu) đã có trong giỏ chưa
        const existingItemIndex = currentItems.findIndex(
          (item) => item.id === product.id && item.color === selectedColor,
        );

        if (existingItemIndex >= 0) {
          // Nếu có rồi thì tăng số lượng
          const updatedItems = [...currentItems];
          updatedItems[existingItemIndex].quantity += quantity;
          set({ cartItems: updatedItems });
        } else {
          // Nếu chưa có thì thêm mới
          set({
            cartItems: [
              ...currentItems,
              { ...product, quantity, color: selectedColor },
            ],
          });
        }

        // Gọi Toast thông báo
        toast.success(`Đã thêm ${product.name} vào giỏ hàng!`);
      },

      // Cập nhật số lượng
      updateQuantity: (id, color, change) => {
        set((state) => ({
          cartItems: state.cartItems.map((item) => {
            if (item.id === id && item.color === color) {
              const newQuantity = item.quantity + change;
              return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 };
            }
            return item;
          }),
        }));
      },

      // Xóa khỏi giỏ
      removeFromCart: (id, color) => {
        const currentItems = get().cartItems;

        // 1. Tìm index và thông tin sản phẩm sắp bị xóa
        const indexToRemove = currentItems.findIndex(
          (item) => item.id === id && item.color === color,
        );

        if (indexToRemove === -1) return; // Tránh lỗi nếu không tìm thấy

        const itemToRemove = currentItems[indexToRemove];

        // 2. Thực hiện xóa khỏi state bằng filter
        set({
          cartItems: currentItems.filter((_, index) => index !== indexToRemove),
        });

        // 3. Hiển thị Toast đỏ kèm nút "Hoàn tác"
        toast.error(
          ({ closeToast }) => (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "100%",
              }}
            >
              <span>Đã xóa sản phẩm.</span>
              <button
                onClick={() => {
                  // Truyền cả sản phẩm và vị trí cũ vào hàm khôi phục
                  get().restoreItem(itemToRemove, indexToRemove);
                  closeToast();
                }}
                // Xử lý hover đổi màu trực tiếp bằng DOM events
                onMouseEnter={(e) => (e.target.style.color = "#cc0000")} // Đỏ đậm hơn khi hover
                onMouseLeave={(e) => (e.target.style.color = "#ffcccc")} // Trở lại màu cũ khi bỏ chuột
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#ffcccc",
                  fontWeight: "bold",
                  cursor: "pointer",
                  textDecoration: "underline",
                  padding: "0 0 0 10px",
                  transition: "color 0.2s ease", // Giúp hiệu ứng chuyển màu mượt mà hơn
                }}
              >
                Hoàn tác
              </button>
            </div>
          ),
          {
            autoClose: 5000,
            closeOnClick: false,
          },
        );
      },

      // Khôi phục lại sản phẩm về ĐÚNG VỊ TRÍ CŨ
      restoreItem: (item, originalIndex) => {
        set((state) => {
          const newCart = [...state.cartItems];
          // Dùng splice để chèn sản phẩm vào đúng index đã lưu
          newCart.splice(originalIndex, 0, item);
          return { cartItems: newCart };
        });
        toast.success("Đã khôi phục sản phẩm vào giỏ!");
      },

      // Xóa toàn bộ giỏ (Dùng khi thanh toán xong)
      clearCart: () => set({ cartItems: [] }),
    }),
    {
      name: "decor-ecommerce-cart", // Tên key sẽ được lưu trong trình duyệt (LocalStorage)
    },
  ),
);
