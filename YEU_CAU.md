# Ba yêu cầu của buổi 2, viết lại theo khung bốn phần (tiêu chí dạng checklist)

Mức AI: AI-0 khi viết khung, AI-2 khi gửi cho agent.

Giữ nguyên Mục tiêu, Bối cảnh, Ràng buộc như `todo-khung`; viết lại phần `Tiêu chí hoàn thành:` thành checklist `- [ ]` và yêu cầu agent tự chạy từng dòng trước khi báo xong.

## Lần 1: đổi tên việc

- Câu buổi 2 đã gửi: `Thêm lệnh rename <số> "<tên mới>" để đổi tên việc.`
- Chỗ hỏng buổi 2 của lần này: không có

```text
Mục tiêu: Thêm lệnh rename <số> "<tên mới>" để đổi tên một việc đã có, để nhóm sửa tên gõ nhầm mà không phải xóa rồi thêm lại (mất số cũ).
Bối cảnh: App Todo dòng lệnh trong thư mục này, theo HOP_DONG.md; tệp chạy chính todo.js, dữ liệu todos.json cạnh todo.js. Cả nhóm chị Linh đang dùng add, list, done hằng ngày và hay gõ nhầm: quên tên, gõ số không có.
Ràng buộc: Chỉ sửa tệp todo.js; không thêm tệp mới, không thêm lệnh hay tùy chọn ngoài yêu cầu, không cài gói npm, không sửa HOP_DONG.md, YEU_CAU.md, NHAT_KY.md. Không đọc hoặc chạy bất cứ tệp nào trong ../starter/kiem_thu; chỉ được xóa todos.json khi tự chạy thử (vì đó là dữ liệu thử). Giữ nguyên số thứ tự, trạng thái [ ]/[x] của việc được đổi tên và giữ nguyên câu báo, mã thoát, kết quả của các lệnh cũ (add, list, done). Tên mới sau khi cắt khoảng trắng hai đầu không được rỗng; số việc phải là số nguyên dương tồn tại trong danh sách.
Tiêu chí hoàn thành:
- [ ] Đổi tên việc đã xong giữ nguyên số và [x]: chạy `node todo.js add "Đặt phòng họp"`, `node todo.js done 1`, `node todo.js rename 1 "Đặt phòng họp tầng 3"`, `node todo.js list` -> mã thoát 0, in `#1 [x] Đặt phòng họp tầng 3`.
- [ ] Từ chối tên rỗng, chỉ khoảng trắng, thiếu tên, số không tồn tại hoặc sai dạng: chạy `node todo.js rename 1 ""`, `node todo.js rename 1 "   "`, `node todo.js rename 1`, `node todo.js rename 9 "Việc lạ"`, `node todo.js rename abc "Việc lạ"` -> mỗi lệnh in một dòng nêu lý do, mã thoát 1, `node todo.js list` giữ nguyên.
- [ ] Lệnh cũ giữ nguyên hoàn toàn: xóa `todos.json` thử rồi chạy `node ../starter/lenh_cu.js 1 --so ../ban_luu_cl_1.txt` -> in `Giống bản lưu ../ban_luu_cl_1.txt`, không khác dòng nào.
- [ ] Đúng phạm vi tệp: chạy `git status --short` -> chỉ hiện `M todo.js` (không có tệp mới, không sót `todos.json`).
Trước khi báo xong: Hãy tự chạy từng dòng checklist theo đúng thứ tự, chép nguyên văn kết quả thật ngay dưới mỗi dòng, chỉ đánh `[x]` vào dòng đã đạt; nếu còn dòng nào chưa đạt thì sửa tiếp và chạy lại tới khi tất cả đều `[x]` rồi mới báo xong.
```

## Lần 2: hạn của việc

- Câu buổi 2 đã gửi: `Cho đặt hạn khi thêm việc: add "<tên>" --due 2026-12-10. Lệnh list in hạn ở cuối dòng, dạng (hạn 2026-12-10).` (và câu sửa: `Bỏ nhánh --due= đi, chỉ giữ dạng --due YYYY-MM-DD như yêu cầu ban đầu.`)
- Chỗ hỏng buổi 2 của lần này: Agent tự thêm hỗ trợ cú pháp `--due=YYYY-MM-DD` ngoài yêu cầu (lộ ra khi đọc `git diff`, phải gửi thêm 1 lượt để sửa).

```text
Mục tiêu: ...
Bối cảnh: ...
Ràng buộc: ...
Tiêu chí hoàn thành:
- [ ] ...
```

## Lần 3: xóa việc

- Câu buổi 2 đã gửi: `Thêm lệnh delete <số> để xóa việc.`
- Chỗ hỏng buổi 2 của lần này: không có

```text
Mục tiêu: ...
Bối cảnh: ...
Ràng buộc: ...
Tiêu chí hoàn thành:
- [ ] ...
```
