# Brian English Studio V8.0 Responsive Device Patch

Mục tiêu: chỉnh giao diện để dùng ổn hơn trên laptop, iPad/tablet và điện thoại.

## Đã chỉnh

- Thanh trạng thái trên cùng chuyển sang dạng cuộn ngang trên màn hình nhỏ, không còn chiếm 2-6 hàng quá cao.
- Navbar trên điện thoại chuyển sang 2 hàng gọn: logo + nút tài khoản/AI/ngôn ngữ/theme ở hàng đầu, menu cuộn ngang ở hàng dưới.
- Giảm khoảng trống top padding trên mobile/tablet để nội dung không bị đẩy xuống quá xa.
- Trang chủ hero tự xếp 1 cột trên tablet/mobile.
- Các thẻ nổi trong hero chuyển thành thẻ thường trên mobile, tránh tràn khỏi màn hình.
- Footer chuyển thành 1 cột trên mobile, logo và nội dung không bị bóp ngang.
- Các grid lớn như apps, games, admin, library, practice, reading, speaking, wordgraph... chuyển về 1 cột trên thiết bị nhỏ.
- Thêm cuộn ngang cho khu vực bảng/canvas/khung preview có thể rộng hơn màn hình.

## Kiểm tra

- Smoke test nội bộ: 11/11 passed.
- Không thay đổi logic Supabase, quyền tài khoản, dữ liệu tổ chuyên môn, hay env Vercel.

## Deploy

Có thể upload toàn bộ gói này lên GitHub thay thế bản hiện tại, hoặc chỉ copy phần cuối của `src/index.css` từ comment:

`V8.0 RESPONSIVE DEVICE PATCH: phone + iPad/tablet`
