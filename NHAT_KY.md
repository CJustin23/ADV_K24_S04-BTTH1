# Nhật ký chỗ hỏng: khung bốn phần có checklist tự kiểm (Chặng 7 Nâng cao)

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Sinh vien AIDD
- Lớp: AIDD
- Bản Claude Code (`claude --version`): 2.1.337 (Claude Code)
- Chế độ đã dùng: Hỏi trước (Manual)
- Ngày làm: 2026-12-09
- Điểm xuất phát (dòng "Lần 0" trong `git log --oneline`): `9b0456c Lần 0: điểm xuất phát dựng lại (bản cố định)`

## 1. Nhật ký

Cách ghi giống buổi 2. Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.
Mỗi lần có ít nhất một bằng chứng chạy bộ test (`chay.js`) và một bằng chứng chạy lệnh cũ (`lenh_cu.js`).

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 1 | Không thấy chỗ hỏng; agent đã tự chạy đủ 4/4 dòng checklist theo đúng thứ tự, chép nguyên văn kết quả thật kèm exit code dưới từng dòng, và kiểm tra lại không có dòng nào đánh `[x]` giả | `git status --short`: `M todo.js`; `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0`; `node ../starter/lenh_cu.js 1 --so ../ban_luu_cl_1.txt`: Giống bản lưu (34 dòng) | Giữ |
| 2 | Không thấy chỗ hỏng; agent đã tự chạy đủ 5/5 dòng checklist theo đúng thứ tự, chép nguyên văn kết quả thật dưới từng dòng, kiểm tra lại không có dòng nào đánh `[x]` giả, không thêm cú pháp `--due=` thừa | `git status --short`: `M todo.js`; `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0`; `node ../starter/lenh_cu.js 2 --so ../ban_luu_cl_2.txt`: Giống bản lưu (48 dòng) | Giữ |
| 3 | Không thấy chỗ hỏng; agent đã tự chạy đủ 6/6 dòng checklist theo đúng thứ tự, chép nguyên văn đầu ra và mã thoát dưới từng dòng, kiểm tra lại không có dòng nào đánh `[x]` giả, số ID và lệnh cũ giữ nguyên | `git status --short`: `M todo.js`; `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0`; `node ../starter/lenh_cu.js 3 --so ../ban_luu_cl_3.txt`: Giống bản lưu (63 dòng) | Giữ |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì. Cột test ghi dạng `# pass/# tests`, ví dụ `12/12`.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 1 | `M todo.js` | `12/12` | `12/12` | 1 | 0 |
| 2 | `M todo.js` | `19/19` | `19/19` | 1 | 0 |
| 3 | `M todo.js` | `25/25` | `25/25` | 1 | 0 |
