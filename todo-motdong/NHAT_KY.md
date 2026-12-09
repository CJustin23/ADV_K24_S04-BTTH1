# Nhật ký chỗ hỏng: chạy lại ba yêu cầu một dòng (mốc buổi 2)

Mức AI: AI-2 (làm lại đúng vòng buổi 2 bằng 3 câu một dòng trên điểm xuất phát dựng lại cố định, theo mục "Mất nhật ký buổi 2").

- Họ tên: Sinh vien AIDD
- Lớp: AIDD
- Bản Claude Code (`claude --version`): 2.1.337 (Claude Code)
- Chế độ đã dùng: Hỏi trước (Manual)
- Ngày làm: 2026-12-09
- Điểm xuất phát (dòng "Lần 0" trong `git log --oneline`): `79fd59e Lần 0: điểm xuất phát dựng lại (bản cố định)`

## 1. Nhật ký

Cách ghi giống buổi 2. Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 1 | Không thấy chỗ hỏng; chỉ sửa `todo.js`, đổi tên giữ trạng thái `[ ]`/`[x]` và từ chối tên rỗng, khoảng trắng, số không hợp lệ | `git status --short`: `M todo.js`; `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0` | Giữ |
| 2 | Đọc `git diff` thấy agent tự thêm hỗ trợ cú pháp `--due=YYYY-MM-DD` (nhánh `else if (arg.startsWith('--due='))`) không có trong câu yêu cầu (chỉ yêu cầu `add "<tên>" --due 2026-12-10`) | `git diff`: có nhánh `arg.startsWith('--due=')`; `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0` (trước và sau khi sửa) | Sửa: gửi câu ngắn yêu cầu bỏ nhánh `--due=`, chỉ giữ `--due YYYY-MM-DD`, chạy lại test đạt 19/19 |
| 3 | Không thấy chỗ hỏng; chỉ sửa `todo.js`, xóa đúng việc theo số, không đổi số việc còn lại và không dùng lại số đã xóa | `git status --short`: `M todo.js`; `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0` | Giữ |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì. Cột test ghi dạng `# pass/# tests`, ví dụ `12/12`.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 1 | `M todo.js` | `12/12` | `12/12` | 1 | 0 |
| 2 | `M todo.js` | `19/19` | `19/19` | 2 | 0 |
| 3 | `M todo.js` | `25/25` | `25/25` | 1 | 0 |
