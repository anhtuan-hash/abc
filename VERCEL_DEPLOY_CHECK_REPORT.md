# Brian English Studio V7.9 — gói sạch để đưa lên Vercel

## Đã chỉnh trước khi nén
- Bỏ `node_modules`, `.git`, `dist`, `.env.local`, `.DS_Store` khỏi gói deploy.
- Đổi `vercel.json` để Vercel chạy `npm run build` thay vì dùng bản `dist` cũ.
- Giữ `outputDirectory` là `dist` và giữ rewrite SPA về `/index.html`.
- Bỏ đường dẫn font dự phòng bị thiếu trong `index.html`.

## Biến môi trường cần nhập trong Vercel
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_ADMIN_EMAILS`

Không đưa `.env.local` lên Vercel/GitHub. Với Vite, biến bắt đầu bằng `VITE_` sẽ được nhúng vào bản build phía trình duyệt.

## Kết quả kiểm tra cục bộ
- Smoke test: pass 11/11.
- Build sạch sau khi cài lại dependency: pass.
- Cảnh báo bundle lớn vẫn còn nhưng không chặn deploy.
