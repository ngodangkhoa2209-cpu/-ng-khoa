# QLMT 2026 – bản demo Android offline
Dự án Java + WebView, không cần Node để build Android (Node chỉ chạy kiểm thử). Không có quyền INTERNET. Chỉ dùng mã giả lập DEMO-01 đến DEMO-99; tuyệt đối không nhập dữ liệu thật. Không phải hệ thống nghiệp vụ đã được phê duyệt.

## Build trên GitHub
1. Giải nén ZIP. Tạo repository Private tại https://github.com/new, tên ví dụ qlmt-demo-2026.
2. Đưa toàn bộ nội dung thư mục dự án lên thư mục gốc repository, gồm cả thư mục ẩn `.github`. Dùng Git Bash hoặc PowerShell nếu đã cài Git.
```
git init -b main
git add .
git commit -m "Initial demo"
git remote add origin https://github.com/TEN_TAI_KHOAN/qlmt-demo-2026.git
git push -u origin main
```
3. Mở Actions → Build Android demo APK → chọn lần chạy (hoặc Run workflow). Khi thành công, tải Artifact `QLMT-2026-demo-APK`, giải nén, lấy `app-debug.apk`.
4. Chỉ cài bản debug trên thiết bị thử nghiệm, không phải thiết bị nghiệp vụ. Các lần build trên runner khác nhau có thể dùng khóa debug khác, nên không bảo đảm nâng cấp tại chỗ. Gỡ cài đặt có thể làm mất dữ liệu demo. Bản phát hành cần ký bằng khóa riêng được quản lý an toàn.

## Chạy thử trên máy tính
Mở file HTML độc lập đi kèm bằng Edge hoặc Chrome. Nếu mở trực tiếp file và trình duyệt không hỗ trợ localStorage cho file URL thì dữ liệu sẽ không lưu. Không sử dụng file HTML như hệ thống sản xuất.

## Căn cứ (tra cứu ngày 01/12/2026)
- Luật 120/2025/QH15, Điều 24, 29, 42, 56: https://vbpl.moj.gov.vn/bocongan/Pages/vbpq-toanvan.aspx?ItemID=187033
- Nghị định 163/2026/NĐ-CP: https://vanban.chinhphu.vn/?classid=1&docid=218256&orggroupid=2&pageid=27160
- Nghị định 166/2026/NĐ-CP: https://vanban.chinhphu.vn/?classid=1&docid=218193&pageid=27160&typegroupid=4
- Tài liệu GitHub Actions: https://docs.github.com/en/actions/tutorials/build-and-test-code/java-with-gradle

## Giới hạn
- 15 loại mốc mẫu; không bao quát toàn bộ quy trình và ngoại lệ. Hạn giờ tính từ thời điểm sự kiện; mốc tháng theo lịch, ngày cuối tháng được chặn theo số ngày của tháng đích. Mốc theo ngày làm việc yêu cầu tự xác nhận hạn theo lịch nghỉ/lễ/bù và quy định. Hồ sơ chuyển tiếp, tạm đình chỉ, thay đổi quyết định, gián đoạn phải thẩm định thủ công; không tự xác định tình trạng nghiện, điều kiện quản lý, hoặc quyết định xử lý.
- Kiểm tra trạng thái khi mở và mỗi phút khi ứng dụng hoạt động. Không gửi thông báo khi đóng app. Không có cơ chế thông báo nền, đồng bộ, sao lưu, mã hóa dữ liệu, phân quyền, xuất Word/Excel, biểu mẫu pháp định hoàn chỉnh. Checklist chỉ là gợi ý tài liệu, in trình duyệt là chức năng web, không bảo đảm in từ APK.
- Chỉ lưu localStorage, không mã hóa. Android chặn chụp màn hình và tải mạng, nhưng không phải giải pháp bảo mật nghiệp vụ.
- Kiểm thử logic bằng `node tests/test.js` đã chạy. Chưa biên dịch APK hoặc kiểm thử trên thiết bị thực vì môi trường hiện tại không có Android SDK/Gradle và chưa kết nối kho GitHub.
- `rules.js` là nguồn quy tắc cho kiểm thử. `index.html` chứa bản sao nội tuyến của rules.js để chạy offline; khi chỉnh rules.js phải cập nhật khối script đầu tiên trong index.html (và bản HTML độc lập) tương ứng.
