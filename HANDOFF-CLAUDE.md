# Bàn giao Englit cho Claude

Cập nhật ngày 07/12/2026. Hãy mở workspace `D:\Englit` và đọc file này trước khi sửa. Người dùng muốn một web học tiếng Anh miễn phí để giao tiếp, nghe hiểu và xem phim với phụ đề tiếng Anh. Trình độ xuất phát tự đánh giá là hết cấp 3, nói được vài câu đơn giản. Giao diện tiếng Việt, ví dụ tiếng Anh có bản dịch ngay dưới câu.

## Chạy trên máy hiện tại

- Mở `Start-Englit.bat` bằng Windows Explorer, hoặc chạy `./Start-Englit.bat` trong PowerShell từ thư mục dự án. Cần Node.js 20 trở lên. Launcher chạy `node server.mjs --lan --https`.
- Địa chỉ máy tính là [Englit cổng 4443](https://127.0.0.1:4443/). Tablet cùng Wi‑Fi dùng [địa chỉ LAN hiện tại](https://192.168.79.104:4443/). Nếu IP Wi‑Fi thay đổi, lấy IP mới và kiểm tra IP đó có trong chứng chỉ HTTPS. Thiết bị cần tin cậy chứng chỉ `.englit/Englit-LAN-Root.cer` để dùng micro.
- Chỉ dùng **4443** cho web và giữ trong mạng nội bộ. **4450 đã dừng theo yêu cầu người dùng.** Tiến trình Ollama mà Englit điều khiển dùng loopback `127.0.0.1:11435`. Gia sư cục bộ dùng `qwen2.5:3b`, bật tắt từ đầu trang và không cần API key trả phí.
- `.englit/` chứa tài nguyên chỉ dùng trên máy như khóa HTTPS, môi trường Python, model Whisper và bộ đệm giọng đọc. Thư mục đã được Git bỏ qua. Nếu chuyển máy, cài Python 3.12 và Ollama, rồi dùng `setup-local.ps1` để chuẩn bị Whisper và tải model. Bước tải model cần Ollama chạy trên 11435. Dùng `setup-https.ps1 -LanIp <IP>` để cấp chứng chỉ cho máy mới.

## Mã nguồn và hành vi cần giữ

| File | Vai trò |
| --- | --- |
| `dist/index.html`, `dist/coach.css`, `dist/app.js` | Web đang chạy trên 4443. HTML, CSS và JavaScript thuần, máy chủ đọc trực tiếp từ `dist/`. |
| `dist/lessons.mjs`, `dist/extra-lessons.js`, `dist/study.mjs` | 15 chủ đề có sẵn, câu mẫu song ngữ, thẻ ôn, lịch ôn và tiến độ trên trình duyệt. Giữ tương thích với dữ liệu `localStorage` hiện có. |
| `server.mjs`, `transcribe.py` | HTTPS và API giọng đọc, chép lời bằng Whisper cục bộ, tạo bài và góp ý hội thoại bằng Ollama. |
| `course-web/` | Bản lộ trình riêng dùng cờ `--course`. Launcher 4443 hiện phục vụ `dist/`. Nếu phát triển lộ trình, cần tích hợp vào web đang dùng và giữ các tab hiện hữu. |

- Bài học có bốn cấp độ, từ từ vựng và nhại câu đến hội thoại cơ bản và chuyên sâu. Trên thẻ từ vựng, **Lưu ôn** và **Thu âm** cùng hàng. Sau khi bấm **Dừng thu**, web tự chép lời và điền kết quả. Có nút thử lại nếu chép lời lỗi.
- Có hai tab phát video YouTube ngay trong web. **Bài giảng đặt câu tiếng anh dễ dàng** có [20 video](https://www.youtube.com/playlist?list=PLrlk5bprEdrSbWsYPTaikYe4wheJJ-Nur). **Bài giảng Tiếng Anh Giao Tiếp Dễ Dàng** có [25 video](https://www.youtube.com/playlist?list=PLrlk5bprEdrT0sS386EjIM-UbdLjR1Yb3). Playlist thứ hai thay hẳn tab Google Drive theo yêu cầu cuối cùng. Giữ đúng nguồn và thứ tự của từng playlist.
- `dist/sw.js` dùng cache dự phòng khi mất kết nối, hiện là `englit-local-v19`. Khi đổi tài nguyên tĩnh, cập nhật phiên bản cache và kiểm tra sau khi tải lại trang.
- Workspace đang có nhiều file đã sửa và file chưa được Git theo dõi, gồm cả máy chủ và launcher. Hãy tiếp tục trên thư mục hiện tại. Một bản clone từ commit gần nhất sẽ thiếu các phần đang chạy.

## Đã xác minh và việc còn mở

- Chạy lại `node --test tests/englit-regression.test.cjs` trước khi bàn giao, **8/8 đạt**. HTTPS 4443 trả HTTP 200. API báo gia sư và Whisper sẵn sàng, danh mục có 6 giọng đọc. HTML đang phục vụ đủ 20 và 25 video, đúng hai playlist.
- Đã phát thử bài đầu của playlist 25 video ngay trong web và xác nhận chọn bài cuối trỏ đúng video. Chưa xác minh phát hết từng bài hoặc thử lại micro trên tablet trong lượt bàn giao.
- Nút tạo bài AI có báo đang xử lý và hủy yêu cầu khi người dùng rời trang. Lần thử trước trên máy này, bài phỏng vấn Business Analyst mất khoảng **97 giây** và trả 3 ví dụ hợp lệ, 3 lượt hội thoại. Đây vẫn là điểm yếu. Nếu tiếp tục phần AI, đo thời gian từ giao diện đến kết quả, kiểm tra câu mẫu và nghĩa tiếng Việt, giữ nút tắt gia sư và hạn chế tải CPU.
- Nếu tiếp tục phát triển lộ trình, dùng mục tiêu của người dùng để ưu tiên bài nghe ngắn theo tình huống, luyện nói có gợi ý rồi tăng dần sang đoạn phim có phụ đề tiếng Anh. Kiểm tra luồng học ngay trên cổng 4443 và bảo toàn tiến độ hiện có.
