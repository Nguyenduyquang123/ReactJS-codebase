# React Enterprise Base Project

Một base project ReactJS hiện đại, tối ưu cho việc phát triển website lớn, khả năng mở rộng cao, hỗ trợ đa ngôn ngữ và dark/light mode.

## 🚀 Tech Stack

- **Framework**: React 19 + Vite
- **Language**: TypeScript
- **Routing**: React Router DOM v7
- **Styling**: TailwindCSS v4
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query) + Axios
- **i18n**: i18next + react-i18next
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Utils**: clsx + tailwind-merge

---

## 📂 Folder Structure

```
src/
├── api/          # Axios instance and interceptors
├── assets/       # Static files (images, fonts)
├── components/   # Reusable components
│   ├── animations/ # Framer Motion wrappers
│   ├── common/   # Generic UI components (Button, Input)
│   └── ui/       # Layout-specific components (Navbar, Sidebar)
├── hooks/        # Custom React hooks
├── i18n/         # Localization config and translation files
├── layouts/      # Layout components (MainLayout)
├── pages/        # Lazy-loaded page components
├── routes/       # Centralized route configurations
├── services/     # React Query hooks and services
├── store/        # Zustand global state stores
├── styles/       # Global CSS / Tailwind directives
├── types/        # TypeScript interfaces and types
└── utils/        # Helper functions (e.g., class merging)
```

---

## 🛠️ Hướng dẫn cách thêm Page mới

1. **Tạo component Page**:
   Tạo folder mới trong `src/pages/`, ví dụ `src/pages/Settings/index.tsx`.
   Sử dụng `<PageTransition>` để có hiệu ứng chuyển trang mượt mà.
   ```tsx
   import { PageTransition } from '@/components/animations/PageTransition';
   
   export default function Settings() {
     return (
       <PageTransition>
         <div>Settings Page</div>
       </PageTransition>
     );
   }
   ```

2. **Khai báo Route**:
   Mở `src/routes/index.tsx` và thêm route mới:
   ```tsx
   const Settings = lazy(() => import('@/pages/Settings'));
   
   // Trong mảng children của router:
   {
     path: 'settings',
     element: <Settings />,
   }
   ```

3. **Thêm vào Sidebar (tuỳ chọn)**:
   Mở `src/components/ui/Sidebar.tsx` và thêm link vào `navItems`.

---

## 🌐 Hướng dẫn cách thêm Ngôn ngữ mới

Hệ thống đang hỗ trợ Tiếng Anh (`en`) và Tiếng Việt (`vi`). Để thêm ngôn ngữ mới (ví dụ Tiếng Pháp `fr`):

1. **Tạo file JSON**:
   Tạo file `src/i18n/locales/fr.json` và điền các key dịch thuật tương tự `en.json`.

2. **Cập nhật Config**:
   Mở `src/i18n/config.ts`:
   ```ts
   import frTranslation from './locales/fr.json';

   // Thêm vào resources
   resources: {
     // ...
     fr: { translation: frTranslation },
   }
   ```

3. **Cập nhật UI Đổi Ngôn ngữ**:
   Trong `src/components/ui/Navbar.tsx`, chỉnh sửa logic `toggleLanguage` để xoay vòng qua các ngôn ngữ, hoặc tạo một Dropdown Menu cho phép người dùng chọn ngôn ngữ mong muốn.

---

## 📚 Best Practices Guide

1. **Absolute Imports**: Luôn sử dụng `@/` để import (ví dụ: `@/components/ui/Navbar`) thay vì đường dẫn tương đối `../../`.
2. **Class Names**: Sử dụng hàm `cn()` từ `@/utils/cn` để nối chuỗi Tailwind classes. Việc này giúp tự động gộp các class trùng lặp an toàn.
3. **Data Fetching**: Luôn dùng **React Query** (`useQuery`, `useMutation`) trong thư mục `src/services/` thay vì dùng `useEffect` gọi API trực tiếp ở Component.
4. **Global State**: Chỉ dùng **Zustand** cho các state thực sự global (như Theme, User Auth). Còn state của UI cục bộ thì dùng `useState` hoặc `useReducer`.
5. **UI Components**: Các component có thể dùng lại nhiều lần nên đặt vào `src/components/common/`. Component chỉ dùng cho Layout đặt ở `src/components/ui/`.

---

## 🚀 Hướng dẫn Deploy Production

1. **Build Project**:
   ```bash
   npm run build
   ```
   Lệnh này sẽ dùng TypeScript để kiểm tra lỗi (`tsc`) và sau đó Vite sẽ bundle code vào thư mục `dist/`.

2. **Preview Build Locally**:
   ```bash
   npm run preview
   ```

3. **Deploy lên Vercel / Netlify**:
   - Khởi tạo Git repository và push code lên GitHub.
   - Trực tiếp import repo vào Vercel hoặc Netlify. Mọi cấu hình build command (`npm run build`) và output directory (`dist`) sẽ tự động được nhận diện.
   - **Lưu ý Routing**: Cần cấu hình Rewrite Rules trên Server để trỏ toàn bộ request về `index.html` nhằm hỗ trợ React Router Client-side routing.
     - Vercel: Thêm file `vercel.json`:
       ```json
       {
         "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
       }
       ```
     - Netlify: Thêm file `public/_redirects`:
       ```
       /*  /index.html  200
       ```
