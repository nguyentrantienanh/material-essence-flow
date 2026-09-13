# Sửa chế độ trình chiếu và làm giàu hình ảnh

## Mục tiêu
- Khắc phục màn hình đen khi bấm **Trình chiếu** và bảo đảm slide luôn được căn giữa, co vừa màn hình.
- Cân lại cỡ chữ, khoảng cách và độ dài dòng để dễ đọc khi thuyết trình.
- Thêm bộ ảnh minh họa đồng nhất cho các ý chính, không làm slide rối.

## Thực hiện
1. Sửa cơ chế toàn màn hình: trình chiếu trực tiếp vùng slide, đồng bộ trạng thái khi vào/thoát toàn màn hình và xử lý trường hợp trình duyệt từ chối.
2. Tách hiệu ứng Fade khỏi phép co giãn để animation không ghi đè kích thước slide.
3. Chỉnh các bố cục chữ đang quá lớn hoặc dày; giữ tiêu đề nổi bật, nội dung đọc được từ xa.
4. Tạo và chèn thêm ảnh minh họa theo cùng phong cách biên tập cho vận động, không gian–thời gian và sự phát triển.
5. Kiểm tra trực tiếp ở chế độ thường và trình chiếu trên kích thước desktop, đồng thời rà lỗi hiển thị.

## Chi tiết kỹ thuật
- Giữ nguyên cấu trúc 14 slide, nội dung và phong cách hiện tại.
- Dùng ảnh nội bộ của dự án, không liên kết ảnh ngoài.
- Không thay đổi phần câu hỏi tương tác hay nội dung học thuật.
