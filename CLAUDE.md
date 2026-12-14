# Englit

Người dùng nói tiếng Việt; trả lời bằng tiếng Việt.

## Sửa nội dung & đưa lên web

- Web chạy ở https://letan15798.github.io/englit/ — mỗi lần push lên `main`, GitHub Actions (`.github/workflows/pages.yml`) tự đăng `dist/` lên GitHub Pages sau ~1–2 phút. Khi người dùng sửa từ điện thoại (Claude Code web), làm xong thì commit và push thẳng lên `main` trừ khi họ bảo khác.
- Mục "👶 Nói với bé": dữ liệu ở `dist/baby.mjs` (`rawLessons` cho bài giao tiếp: `phrases` = `[en, ipa, vi]`, `scene` = `[người nói 'Ba'|'Mẹ'|'Bé', en, vi]`; `babyColors`, `babyItems`, `babyBody`, `babySongs`). Giao diện ở `renderBaby()` trong `dist/app.js`, style trong `dist/coach.css`.
- Các bài nhóm 'Chơi đùa' được gộp tự động thành một menu "Chơi đùa cùng bé".
- Mỗi lần sửa file trong `dist/`, tăng số phiên bản cache trong `dist/sw.js` (`englit-local-vNN`) để trình duyệt tải bản mới.
- Kiểm tra trước khi push: `node --check dist/app.js` và `node -e "import('./dist/baby.mjs').then(m=>console.log(m.babyLessons.length))"`.
- Server local (`server.mjs`) đọc danh sách câu được phép phát âm lúc khởi động — sau khi thêm câu mới, nếu server local đang chạy thì phải khởi động lại.

## Bật server

Khi người dùng bảo "bật server", luôn chạy đúng cấu hình như `Start-Englit.bat` (HTTPS + LAN, port 4443) để tablet cùng Wi-Fi truy cập được:

```powershell
$env:ENGLIT_PORT = '4443'; $env:ENGLIT_OLLAMA_PORT = '11435'; node server.mjs --lan --https
```

Chạy trong một tab Terminal (cwd `D:\Englit`), rồi xác nhận output có dòng `Wi-Fi/LAN: https://<ip>:4443`. Không bao giờ chạy `node server.mjs` trơn (chỉ nghe localhost, port 4173).
