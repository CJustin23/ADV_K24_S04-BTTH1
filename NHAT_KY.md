# Nhật ký chỗ hỏng: ba yêu cầu viết lại theo khung bốn phần

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Sinh vien AIDD
- Lớp: AIDD
- Bản Claude Code (`claude --version`): 2.1.337 (Claude Code)
- Chế độ đã dùng: Hỏi trước (Manual)
- Ngày làm: 2026-12-09
- Điểm xuất phát (dòng "Lần 0" trong `git log --oneline`): `28cf3e8 Lần 0: điểm xuất phát dựng lại (bản cố định)`

## 1. Nhật ký

Cách ghi giống buổi 2. Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.
Mỗi lần có ít nhất một bằng chứng chạy bộ test (`chay.js`) và một bằng chứng chạy lệnh cũ (`lenh_cu.js`).

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 1 | Không thấy chỗ hỏng; chỉ sửa `todo.js`, đổi tên giữ nguyên số và `[x]`, từ chối tên rỗng/khoảng trắng/số sai, lệnh cũ giữ nguyên | `git status --short`: `M todo.js`; `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0`; `node ../starter/lenh_cu.js 1 --so ../ban_luu_1.txt`: Giống bản lưu (34 dòng) | Giữ |
| 2 | Không thấy chỗ hỏng; chỉ sửa `todo.js`, không thêm cú pháp `--due=` ngoài yêu cầu, kiểm tra ngày có thật độc lập múi giờ, `done`/`rename` giữ nguyên hạn và lệnh cũ giống bản lưu | `git status --short`: `M todo.js`; `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0`; `node ../starter/lenh_cu.js 2 --so ../ban_luu_2.txt`: Giống bản lưu (48 dòng) | Giữ |
| 3 | Không thấy chỗ hỏng; chỉ sửa `todo.js`, xóa đúng việc theo số, không đổi số việc còn lại và không dùng lại số đã xóa, từ chối mọi tham số sai, lệnh cũ giống bản lưu | `git status --short`: `M todo.js`; `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0`; `node ../starter/lenh_cu.js 3 --so ../ban_luu_3.txt`: Giống bản lưu (63 dòng) | Giữ |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì. Cột test ghi dạng `# pass/# tests`, ví dụ `12/12`.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 1 | `M todo.js` | `12/12` | `12/12` | 1 | 0 |
| 2 | `M todo.js` | `19/19` | `19/19` | 1 | 0 |
| 3 | `M todo.js` | `25/25` | `25/25` | 1 | 0 |
