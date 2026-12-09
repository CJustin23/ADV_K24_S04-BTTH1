# So sánh ba cách viết yêu cầu: một dòng, khung bốn phần, và khung có checklist

Mức AI: AI-0 (tự tổng hợp số liệu từ `node kiem_tra.mjs so-sanh todo-khung todo-checklist`).

| Tiêu chí (đếm như buổi 2) | Buổi 2 | Buổi 4 không checklist | Buổi 4 có checklist |
|---|---|---|---|
| Chỗ hỏng, lần 1 | 0 | 0 | 0 |
| Chỗ hỏng, lần 2 | 1 | 0 | 0 |
| Chỗ hỏng, lần 3 | 0 | 0 | 0 |
| Chỗ hỏng, cộng | 1 | 0 | 0 |
| Test đỏ ngay sau khi agent xong, lần 1 | 0 | 0 | 0 |
| Test đỏ ngay sau khi agent xong, lần 2 | 0 | 0 | 0 |
| Test đỏ ngay sau khi agent xong, lần 3 | 0 | 0 | 0 |
| Test đỏ ngay sau khi agent xong, cộng | 0 | 0 | 0 |
| Lượt gửi cho agent, cộng | 4 | 3 | 3 |
| Lần quay lui, cộng | 0 | 0 | 0 |
| Lần agent báo xong khi test còn đỏ | 0 | 0 | 0 |

## Kết luận

- Cả hai biến thể khung bốn phần (không checklist và có checklist) đều giảm tổng số chỗ hỏng từ 1 (ở buổi 2 dùng câu một dòng) xuống 0 và giảm tổng số lượt gửi từ 4 xuống 3 (mỗi lần chỉ cần đúng 1 lượt, 0 lần quay lui).
- Giữa `todo-khung` (0 chỗ hỏng, 0 test đỏ) và `todo-checklist` (0 chỗ hỏng, 0 test đỏ), số liệu lỗi bằng nhau ở mức sàn 0 vì khung không checklist vốn đã đạt 12/12, 19/19 và 25/25 ngay từ lượt đầu; tuy nhiên dạng checklist buộc agent phải chạy và chép nguyên văn đầu ra kèm mã thoát cho đủ 15/15 mục kiểm (4 mục lần 1, 5 mục lần 2, 6 mục lần 3) thay vì chỉ tóm tắt miệng.
- Kiểm tra độc lập toàn bộ 15 mục được agent đánh `[x]` qua 3 lần cho thấy 0 mục đánh `[x]` giả: mọi dòng đều khớp với kết quả chạy lại `chay.js` (25/25 test) và `lenh_cu.js` (34, 48 và 63 dòng khớp bản lưu), giúp người duyệt đối chiếu bằng chứng nhanh và minh bạch hơn.
- Giới hạn của thực nghiệm: kết quả của agent không cố định và quy mô thử nghiệm chỉ gồm 3 lần giao việc nhỏ (chênh lệch nhỏ giữa 1 và 0 chỗ hỏng) chưa đủ để kết luận chung rằng checklist không giúp giảm thêm lỗi trên các tác vụ phức tạp hơn.
