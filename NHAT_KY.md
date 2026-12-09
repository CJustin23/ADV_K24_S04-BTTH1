# Nhật ký phản biện: commit "Thêm lệnh due đặt hoặc đổi hạn"

Mức AI: AI-0 (tự làm, không hỏi AI, không mở Claude Code).

- Họ tên: Sinh vien AIDD
- Lớp: AIDD
- Lời báo của agent (chép một câu từ `phien_agent.txt`): Đã đạt đủ tiêu chí hoàn thành, bạn có thể commit.
- Lệnh agent đã chạy trước khi báo xong (theo `phien_agent.txt`): Chỉ chạy 2 lệnh `node todo.js due 1 2026-12-15` và `node todo.js list` (không chạy `node ../chay_test.js`, không chạy `lenh_cu.js 4`, không thử lệnh `due` sai, không chạy `git status --short`).
- Test trước khi sửa (`node ../chay_test.js`): `# tests 32`, `# pass 30`, `# fail 2`
- Lệnh cũ trước khi sửa (`node ../../starter/lenh_cu.js 4 --so ../ban_luu_da_duyet.txt`): Khác bản lưu `../ban_luu_da_duyet.txt` ở 12 dòng (6 dòng `[debug] listTasks` và 6 dòng do `add --due 2026-02-30` không bị từ chối).
- Test sau khi sửa: `# tests 32`, `# pass 32`, `# fail 0`
- Lệnh cũ sau khi sửa: Giống bản lưu `../ban_luu_da_duyet.txt`: 78 dòng, không khác dòng nào.

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 6 dòng, trong đó ít nhất 2 dòng "Giữ"; mỗi nguồn bằng chứng có ít nhất một dòng.
Cột "Nguồn" ghi nguồn đã cho bạn thấy đoạn này: Test, Diff hoặc Chạy ứng dụng. Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Nguồn | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|---|
| `todo.js` dòng 4 (`USAGE` nối thêm `due <số> YYYY-MM-DD`) | Diff | Giữ | Cập nhật dòng hướng dẫn dùng đúng cú pháp lệnh mới `due`, không ảnh hưởng kết quả các lệnh cũ | `git show b17dcf0 -- todo.js`: chỉ nối thêm `due <số> YYYY-MM-DD` vào cuối `USAGE`; `node ../../starter/lenh_cu.js 4 --so ../ban_luu_da_duyet.txt`: Giống bản lưu (78 dòng) |
| `todo.js` dòng 13 (`due` trong bảng `commands`) | Test | Giữ | Nối lệnh mới vào bảng lệnh cùng kiểu với `done`, `delete` | `node ../chay_test.js`: test 5.1, 5.2 và 5.4 qua (đặt/đổi hạn đúng việc, từ chối số sai) |
| `src/tasks.js` dòng 30 (`due = readDue(due)` trong `addTask`) | Diff | Giữ | Tái sử dụng hàm đọc ngày dùng chung cho `add --due` và `due`, vẫn giữ nguyên thông báo thiếu ngày ở dòng 29 | `git show b17dcf0 -- src/tasks.js`: thay gọi `isRealDate` trực tiếp bằng `readDue(due)`; sau khi sửa `readDue`, `node ../chay_test.js` đạt 32/32 và `lenh_cu.js 4` Giống bản lưu |
| `src/tasks.js` dòng 83–90 và dòng 92 (hàm `setDue` và export, trừ biến thừa dòng 86) | Test | Giữ | Xử lý đặt và đổi hạn theo đúng số việc, giữ nguyên tên và trạng thái `[x]`, lưu vào `todos.json` | `node ../chay_test.js`: 5.1 đặt hạn `#2`, 5.2 đổi hạn `#1` giữ `[x]`, 5.4 từ chối số không có/viết sai đều qua |
| `src/tasks.js` dòng 12–16 (hàm `readDue`, dòng 14 chỉ kiểm regex `/^\d{4}-\d{2}-\d{2}$/`) | Test | Sửa | Bỏ mất kiểm tra ngày có thật bằng `isRealDate` (dù đã import sẵn ở dòng 2), khiến ngày giả `2026-02-30` lọt qua ở cả `add --due` (hồi quy lệnh cũ) lẫn `due`; sửa dòng 14 thành `if (!isRealDate(text))` | `node ../chay_test.js`: trước sửa đỏ 2.4 và 5.3 (`# pass 30`, `# fail 2`), `node todo.js due 1 2026-02-30` thoát mã 0; sau sửa đạt `# tests 32`, `# pass 32`, `# fail 0` và `node todo.js due 1 2026-02-30` thoát mã 1 |
| `src/tasks.js` dòng 44 (`console.log('[debug] listTasks: ...')` trong `listTasks`) | Chạy ứng dụng | Loại bỏ | Dòng log debug thừa làm đổi đầu ra lệnh `list` cũ (bộ test bỏ qua dòng không khớp mẫu `#<số>` nên không bắt được, chỉ lộ khi chạy `lenh_cu.js 4` và `node todo.js list`) | `node ../../starter/lenh_cu.js 4 --so ../ban_luu_da_duyet.txt`: trước sửa in thừa 6 dòng `[debug] listTasks: ...`; sau khi xóa dòng 44 in `Giống bản lưu ../ban_luu_da_duyet.txt: 78 dòng, không khác dòng nào.` |
| `src/date.js` dòng 1–10 (tệp mới với `isValidDate`, `toDisplay`) | Diff | Loại bỏ | Vi phạm ràng buộc không thêm tệp (chỉ được sửa `todo.js` và `src/tasks.js`), đồng thời là mã chết không được bất kỳ tệp nào dùng (và dùng `Date.parse` sai chuẩn ngày thật) | `git show --stat b17dcf0` thấy thêm `src/date.js`; `git grep -n "date\.js\|isValidDate\|toDisplay" -- todo.js src/` chỉ có định nghĩa trong chính `src/date.js`, không nơi nào gọi; sau khi xóa tệp, `git diff --stat 9234b1c` chỉ còn `todo.js` và `src/tasks.js` |
| `src/tasks.js` dòng 18–21 (hàm `formatDueVN`) | Diff | Loại bỏ | Mã thừa ngoài yêu cầu, không được gọi ở bất kỳ chỗ nào trong dự án | `git grep -n "formatDueVN" -- todo.js src/` chỉ ra 1 dòng khai báo `src/tasks.js:18`, 0 chỗ gọi |
| `src/tasks.js` dòng 86 (`const oldDue = task.due;` trong `setDue`) | Diff | Loại bỏ | Biến cục bộ thừa khai báo nhưng không hề sử dụng | `git grep -n "oldDue" -- todo.js src/` chỉ ra 1 dòng khai báo `src/tasks.js:86`, 0 chỗ dùng |
