# 🎨 KaThoDe Decor - Frontend Application

Chào mừng bạn đến với kho lưu trữ mã nguồn Frontend của dự án **KaThoDe Decor** - Hệ thống thương mại điện tử chuyên cung cấp các sản phẩm trang trí nội thất thông minh và hiện đại.

Dự án này được xây dựng dưới dạng Single Page Application (SPA), chú trọng vào trải nghiệm người dùng (UX/UI), tốc độ phản hồi nhanh và được tối ưu hóa cho mọi thiết bị (Responsive).

---

## 🌐 Trải nghiệm trực tiếp (Live Demo)

Hệ thống Frontend đã được triển khai (Deploy) chính thức trên nền tảng **Vercel**:

- **🔗 Website:** [https://kathode-decor.vercel.app/](https://kathode-decor.vercel.app/)
- **✨ Các tính năng nổi bật có thể trải nghiệm trực tiếp:**
  - **Visual Search (AI):** Tìm kiếm sản phẩm tương tự bằng cách tải lên hình ảnh trực tiếp từ máy tính/điện thoại.
  - **Đặt hàng & Vận chuyển:** Tự động tính phí ship theo địa chỉ nhận hàng thông qua API Giao Hàng Nhanh (GHN).
  - **Thanh toán:** Hỗ trợ đặt hàng COD hoặc thanh toán trực tuyến qua cổng MoMo / ZaloPay.
  - **Khuyến mãi & Đánh giá:** Áp dụng Voucher giảm giá, Voucher Freeship và gửi đánh giá / nhận phản hồi từ cửa hàng.
  - **Bảng điều khiển Quản trị (Admin Dashboard):** Quản lý sản phẩm, đơn hàng, người dùng, voucher và thống kê doanh thu theo thời gian thực.

---

## 🚀 Công nghệ sử dụng (Tech Stack)

Dự án ứng dụng các thư viện và công nghệ hiện đại nhất trong hệ sinh thái Front-end:

### Core Framework & Build Tool

- **React.js (v18):** Thư viện cốt lõi để xây dựng giao diện người dùng theo mô hình Component-based.
- **Vite:** Công cụ build (Bundler) thế hệ mới, giúp khởi động server dev cực nhanh và tối ưu hóa file build.

### UI / UX & Styling

- **Material-UI (MUI v5):** Thư viện Component chuẩn Material Design, giúp xây dựng giao diện đồng nhất, hỗ trợ Responsive toàn diện.
- **Emotion:** CSS-in-JS engine được MUI sử dụng để xử lý style trực tiếp trong component.
- **SweetAlert2 & React Toastify:** Quản lý hộp thoại xác nhận (Confirm Dialog) và thông báo dạng pop-up (Toast) thân thiện.

### State Management & Routing

- **Zustand:** Thư viện quản lý trạng thái toàn cục (Global State) siêu nhẹ, dùng để lưu trữ thông tin Đăng nhập (Auth) và Giỏ hàng (Cart).
- **React Router DOM (v6):** Quản lý điều hướng các trang (Routing) mượt mà không cần tải lại trang.

### Xử lý API & Dữ liệu

- **Axios:** HTTP Client mạnh mẽ để gửi request tới Backend, cấu hình sẵn Interceptors để tự động đính kèm Token.
- **Form-Data:** Xử lý tải lên hình ảnh nhiều file cùng lúc (Multipart form).

---

## 📂 Cấu trúc thư mục (Folder Structure)

Dự án được tổ chức theo cấu trúc chuẩn, tách biệt rõ ràng các tầng logic, dễ dàng bảo trì và mở rộng:

```text
client/
├── node_modules/           # Thư viện phụ thuộc (tự động tạo khi chạy npm install)
├── public/                 # Chứa tài nguyên tĩnh (favicon, hình ảnh tĩnh không qua xử lý Vite)
├── src/
│   ├── apis/               # Định nghĩa các hàm gọi API tương tác Backend (Auth, Product, Order...)
│   ├── assets/             # Chứa CSS chung, Font chữ, Logo, Hình ảnh minh họa
│   ├── components/         # Các component UI dùng chung (Header, Footer, Dialog, StatCard...)
│   ├── hooks/              # Custom React Hooks tự định nghĩa để tái sử dụng logic
│   ├── layouts/            # Cấu trúc bố cục trang (MainLayout, AdminLayout, AuthLayout...)
│   ├── pages/              # Các trang giao diện chính (Home, Login, Profile, Admin Dashboard...)
│   ├── routes/             # Cấu hình đường dẫn (Routing) phân quyền cho toàn bộ ứng dụng
│   ├── services/           # Xử lý logic nghiệp vụ bên thứ 3 (Thanh toán, API ngoài...)
│   ├── store/              # Cấu hình Zustand quản lý Global State (AuthStore, CartStore)
│   ├── theme/              # Cấu hình tùy chỉnh giao diện Material-UI (Colors, Typography...)
│   ├── utils/              # Các hàm tiện ích tái sử dụng (Format tiền tệ, xử lý ngày tháng...)
│   ├── App.jsx             # Component gốc bọc các Providers và Router
│   └── main.jsx            # Điểm bắt đầu (Entry point) render ứng dụng React
├── .env                    # File cấu hình biến môi trường (Không push lên Git)
├── .env.example            # File mẫu chứa danh sách các biến môi trường cần thiết
├── .gitignore              # Chỉ định các file/thư mục không theo dõi bởi Git
├── eslint.config.js        # Cấu hình kiểm tra lỗi và format code (ESLint)
├── index.html              # File HTML gốc của ứng dụng SPA
├── package-lock.json       # Khóa phiên bản cụ thể của các thư viện phụ thuộc
├── package.json            # Danh sách thư viện và các scripts thực thi (dev, build...)
├── README.md               # Tài liệu mô tả dự án Frontend
├── vercel.json             # Cấu hình deploy ứng dụng lên nền tảng Vercel
└── vite.config.js          # Cấu hình Vite (Alias, Proxy, Plugin...)
```

---

## ⚙️ Hướng dẫn cài đặt chi tiết

Vui lòng làm theo các bước dưới đây để khởi chạy dự án trên máy cá nhân của bạn.

### 1. Yêu cầu hệ thống (Prerequisites)

- **Node.js**: Phiên bản `v18.x` trở lên (Khuyên dùng bản LTS mới nhất).
- **NPM** (đi kèm Node.js) hoặc **Yarn**.

### 2. Clone dự án và di chuyển vào thư mục client

```bash
git clone [https://github.com/your-username/kathode-decor.git](https://github.com/your-username/kathode-decor.git)
cd kathode-decor/client
```

### 3. Cài đặt các thư viện phụ thuộc

Sử dụng npm để cài đặt toàn bộ thư viện trong `package.json`:

```bash
npm install
```

### 4. Thiết lập biến môi trường (Environment Variables)

Sao chép file `.env.example` thành file `.env` (hoặc tạo mới file `.env` ở thư mục gốc của `client`) và cấu hình các biến sau:

```env
# Địa chỉ Backend API (VD: http://localhost:5000/api)
VITE_API_URL=http://localhost:5000/api

# Token của Giao Hàng Nhanh (Sử dụng cho tính năng lấy biểu phí vận chuyển)
VITE_GHN_TOKEN=your_ghn_token_here
```

**🔑 Hướng dẫn lấy `VITE_GHN_TOKEN`:**

1. Truy cập trang web quản lý của Giao Hàng Nhanh: [https://khachhang.ghn.vn/](https://khachhang.ghn.vn/)
2. Đăng ký hoặc Đăng nhập vào tài khoản chủ shop.
3. Nhấp vào mục **Quản lý cửa hàng** -> **Tích hợp API** (hoặc truy cập trực tiếp phần Cài đặt API).
4. Nhấn nút **Tạo Token mới** (hoặc sao chép Token mặc định đã có).
5. Dán mã Token đó vào biến `VITE_GHN_TOKEN` trong file `.env`.

### 5. Khởi chạy môi trường phát triển (Development Server)

```bash
npm run dev
```

Mở trình duyệt và truy cập vào đường dẫn: `http://localhost:5173` để xem kết quả.

### 6. Build dự án để đưa lên Production (Deploy)

```bash
npm run build
```

Lệnh này sẽ nén, tối ưu hóa code và xuất ra thư mục `/dist`. Thư mục này đã sẵn sàng để deploy lên các nền tảng như Vercel (kết hợp với cấu hình `vercel.json`), Netlify hoặc Hosting tĩnh.

---

## 📚 Tài liệu tham khảo (References)

Dưới đây là các tài liệu kỹ thuật chính thức được sử dụng để tra cứu và xây dựng dự án, hỗ trợ rất tốt cho việc viết báo cáo và bảo vệ luận văn:

1. **React.js Documentation:** Tài liệu chính thức về khái niệm Component, Hooks và VDOM.
   - Link: [https://react.dev/reference/react](https://react.dev/reference/react)
2. **Vite Guide & Configuration:** Hướng dẫn cấu hình môi trường build cực nhanh cho dự án Frontend.
   - Link: [https://vitejs.dev/guide/](https://vitejs.dev/guide/)
3. **Material UI (MUI v5) Core:** Hệ thống Component và hướng dẫn tùy chỉnh Theme, Grid Layout.
   - Link: [https://mui.com/material-ui/getting-started/](https://mui.com/material-ui/getting-started/)
4. **Zustand State Management:** Tài liệu về cách lưu trữ và quản lý Global State phi tập trung.
   - Link: [https://github.com/pmndrs/zustand](https://github.com/pmndrs/zustand)
5. **React Router v6 Tutorial:** Hướng dẫn triển khai Client-side Routing và quản lý Navigation.
   - Link: [https://reactrouter.com/en/main/start/tutorial](https://reactrouter.com/en/main/start/tutorial)
6. **Axios HTTP Client:** Tài liệu hướng dẫn sử dụng Axios Interceptors và xử lý HTTP Request/Response.
   - Link: [https://axios-http.com/docs/intro](https://axios-http.com/docs/intro)
7. **Giao Hàng Nhanh (GHN) API Official Docs:** Tài liệu API dành cho nhà phát triển của GHN.
   - Link: [https://api.ghn.vn/home/docs/detail](https://api.ghn.vn/home/docs/detail)

---

_Được phát triển với ❤️ bởi Team KaThoDe Decor._
