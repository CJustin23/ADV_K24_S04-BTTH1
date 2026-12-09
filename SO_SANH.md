# So sánh buổi 2 và buổi 4: cùng ba yêu cầu, cùng điểm xuất phát

Mức AI: AI-0 (tự viết, không nhờ AI).

Nguồn buổi 2: `NHAT_KY_BUOI2.md` (chép từ `todo-motdong/NHAT_KY.md`, chạy lại 3 câu một dòng trên cùng điểm xuất phát cố định). Nguồn buổi 4: `NHAT_KY.md`. Lấy số bằng lệnh `node kiem_tra.mjs so-sanh todo-khung`, chép đúng số vào bảng.

## 1. Bảng số liệu

Đếm như buổi 2: chỗ hỏng là dòng nhật ký có cột Xử lý bắt đầu bằng Sửa hoặc Quay lui; test đỏ là `# tests` trừ `# pass` ở cột "Test ngay sau khi agent xong".

| Tiêu chí (đếm như buổi 2) | Buổi 2 | Buổi 4 |
|---|---|---|
| Chỗ hỏng, lần 1 | 0 | 0 |
| Chỗ hỏng, lần 2 | 1 | 0 |
| Chỗ hỏng, lần 3 | 0 | 0 |
| Chỗ hỏng, cộng | 1 | 0 |
| Test đỏ ngay sau khi agent xong, lần 1 | 0 | 0 |
| Test đỏ ngay sau khi agent xong, lần 2 | 0 | 0 |
| Test đỏ ngay sau khi agent xong, lần 3 | 0 | 0 |
| Test đỏ ngay sau khi agent xong, cộng | 0 | 0 |
| Lượt gửi cho agent, cộng | 4 | 3 |
| Lần quay lui, cộng | 0 | 0 |
| Lần agent báo xong khi test còn đỏ | 0 | 0 |

## 2. Từng chỗ hỏng

Mỗi chỗ hỏng của buổi 2 và của buổi 4 một dòng (ít nhất 2 dòng nếu hai buổi cộng lại có từ 2 chỗ hỏng). Cột cuối gọi tên một phần của khung (Mục tiêu, Bối cảnh, Ràng buộc, Tiêu chí hoàn thành) đã chặn chỗ hỏng đó, hoặc nói vì sao khung chưa chặn được (model làm sai dù đủ thông tin, yêu cầu còn thiếu, hay thiếu cách kiểm).

| Chỗ hỏng (buổi, lần, điều thấy) | Buổi 4 còn không | Phần khung đã chặn, hoặc vì sao còn |
|---|---|---|
| Buổi 2, lần 2: Agent tự thêm hỗ trợ cú pháp `--due=YYYY-MM-DD` (nhánh `arg.startsWith('--due=')`) ngoài yêu cầu ban đầu `add "<tên>" --due 2026-12-10`, lộ ra khi đọc `git diff` | Không | **Ràng buộc**: nêu rõ "không thêm lệnh mới hay cú pháp ngoài yêu cầu (chỉ hỗ trợ dạng `--due YYYY-MM-DD`, không thêm `--due=...`)" nên ở buổi 4 agent không viết thêm nhánh thừa |

## 3. Kết luận

Từ 3 đến 5 câu, mỗi câu một gạch đầu dòng và dẫn ít nhất một con số trong bảng mục 1. Có một câu nêu giới hạn: kết quả agent không cố định, một lần so chưa đủ để kết luận chung.

- Khi chuyển từ yêu cầu một dòng (buổi 2) sang khung bốn phần (buổi 4), tổng số chỗ hỏng giảm từ 1 xuống 0 và tổng số lượt gửi cho agent giảm từ 4 xuống 3 (mỗi lần giao việc chỉ cần đúng 1 lượt, 0 lần quay lui).
- Dù cả hai buổi đều có 0 test đỏ ngay sau khi agent báo xong (qua đủ 12/12, 19/19 và 25/25 test ở 3 lần), câu một dòng ở buổi 2 vẫn phát sinh 1 chỗ hỏng phạm vi ở lần 2 (tự thêm cú pháp `--due=` mà bộ test không bắt, chỉ thấy qua `git diff`), còn phần **Ràng buộc** ở buổi 4 đã chặn dứt điểm tình trạng thêm mã ngoài yêu cầu.
- Buổi 4 bổ sung thêm nguồn kiểm chứng lệnh cũ `lenh_cu.js` (so khớp đủ 34, 48 và 63 dòng bản lưu qua 3 lần, 0 dòng sai lệch) mà buổi 2 chưa có, giúp phát hiện cả những thay đổi câu báo hay log thừa mà bộ 25 test không kiểm tra.
- Giới hạn của phép đo: kết quả của agent không cố định giữa các lần chạy, và một lần so sánh đơn lẻ với quy mô 3 lần giao việc (chênh lệch 1 chỗ hỏng so với 0) chưa đủ để kết luận tổng quát cho mọi mô hình hoặc mọi bài toán lớn hơn.
