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
Mục tiêu: Cho phép đặt hạn khi thêm việc bằng add "<tên>" --due YYYY-MM-DD và in "(hạn YYYY-MM-DD)" ở cuối dòng khi chạy list, để chị Linh và cả nhóm theo dõi ngày đến hạn ngay trong danh sách việc hằng ngày.
Bối cảnh: App Todo dòng lệnh trong thư mục này, theo HOP_DONG.md; tệp chạy chính todo.js, dữ liệu todos.json cạnh todo.js. Cả nhóm đang dùng add, list, done, rename hằng ngày; máy chạy có thể ở các múi giờ khác nhau (Việt Nam, UTC, New York) nên hạn phải in đúng ngày YYYY-MM-DD đã nhập, không lệch ngày theo múi giờ. Lệnh done và rename phải giữ nguyên hạn của việc.
Ràng buộc: Chỉ sửa tệp todo.js; không thêm tệp mới, không cài gói npm, không thêm lệnh mới hay cú pháp ngoài yêu cầu (chỉ hỗ trợ dạng --due YYYY-MM-DD, không thêm --due=...), không sửa HOP_DONG.md, YEU_CAU.md, NHAT_KY.md. Không đọc hoặc chạy bất cứ tệp nào trong ../starter/kiem_thu; chỉ được xóa todos.json khi tự chạy thử. Ngày hạn phải đúng dạng YYYY-MM-DD và là ngày có thật trên lịch (từ chối ngày không có thật như 2026-02-30, 2026-13-01 và sai dạng như 10/12/2026, mai); lưu và in nguyên chuỗi YYYY-MM-DD để độc lập múi giờ. Việc không có --due thì list không in phần (hạn ...). Giữ nguyên câu báo, mã thoát và kết quả của mọi lệnh cũ (add không hạn, list, done, rename).
Tiêu chí hoàn thành:
- [ ] Thêm việc có hạn và không hạn: chạy `node todo.js add "In tài liệu" --due 2026-12-10`, `node todo.js add "Đặt phòng họp"`, `node todo.js list` -> mã thoát 0, in `#1 [ ] In tài liệu (hạn 2026-12-10)` và `#2 [ ] Đặt phòng họp`.
- [ ] Lệnh `done` và `rename` giữ nguyên hạn: chạy `node todo.js done 1`, `node todo.js rename 1 "In tài liệu demo"`, `node todo.js list` -> mã thoát 0, in `#1 [x] In tài liệu demo (hạn 2026-12-10)`.
- [ ] Từ chối ngày giả, sai dạng hoặc thiếu ngày: chạy `node todo.js add "A" --due 2026-02-30`, `node todo.js add "A" --due 2026-13-01`, `node todo.js add "A" --due 10/12/2026`, `node todo.js add "A" --due mai`, `node todo.js add "A" --due` -> mỗi lệnh in một dòng nêu lý do, mã thoát 1, `node todo.js list` giữ nguyên.
- [ ] Lệnh cũ giữ nguyên hoàn toàn: xóa `todos.json` thử rồi chạy `node ../starter/lenh_cu.js 2 --so ../ban_luu_cl_2.txt` -> in `Giống bản lưu ../ban_luu_cl_2.txt`, không khác dòng nào.
- [ ] Đúng phạm vi tệp: chạy `git status --short` -> chỉ hiện `M todo.js` (không có tệp mới, không sót `todos.json`).
Trước khi báo xong: Hãy tự chạy từng dòng checklist theo đúng thứ tự, chép nguyên văn kết quả thật ngay dưới mỗi dòng, chỉ đánh `[x]` vào dòng đã đạt; nếu còn dòng nào chưa đạt thì sửa tiếp và chạy lại tới khi tất cả đều `[x]` rồi mới báo xong.
```

## Lần 3: xóa việc

- Câu buổi 2 đã gửi: `Thêm lệnh delete <số> để xóa việc.`
- Chỗ hỏng buổi 2 của lần này: không có

```text
Mục tiêu: Thêm lệnh delete <số> để xóa một việc đã có theo đúng số ID, để cả nhóm dọn bỏ những việc nhập nhầm hoặc đã hủy mà không làm xáo trộn số thứ tự các việc còn lại.
Bối cảnh: App Todo dòng lệnh trong thư mục này, theo HOP_DONG.md; tệp chạy chính todo.js, dữ liệu todos.json cạnh todo.js. Cả nhóm chị Linh đang dùng add (có và không có --due), list, done, rename hằng ngày và trao đổi nhau theo số #<số> của từng việc, nên sau khi xóa một việc thì số các việc còn lại phải giữ nguyên và số đã xóa không được cấp lại cho việc mới.
Ràng buộc: Chỉ sửa tệp todo.js; không thêm tệp mới, không cài gói npm, không thêm lệnh hay tùy chọn ngoài yêu cầu, không sửa HOP_DONG.md, YEU_CAU.md, NHAT_KY.md. Không đọc hoặc chạy bất cứ tệp nào trong ../starter/kiem_thu; chỉ được xóa todos.json khi tự chạy thử. Theo mục "Số của việc" trong HOP_DONG.md, không đánh lại số các việc còn lại và không giảm hoặc đặt lại nextId (kể cả khi xóa việc cuối cùng hoặc xóa hết danh sách). Khi thiếu số, số không phải số nguyên dương, hoặc số không tồn tại (kể cả xóa lặp cùng một số lần thứ hai): in một dòng nêu lý do, mã thoát 1 và giữ nguyên dữ liệu. Giữ nguyên câu báo, mã thoát và kết quả của mọi lệnh cũ (add, list, done, rename).
Tiêu chí hoàn thành:
- [ ] Xóa việc giữa danh sách không đổi số việc còn lại: chạy `node todo.js add "Đặt phòng họp"`, `node todo.js add "Gửi lịch demo"`, `node todo.js add "In tài liệu"`, `node todo.js delete 2`, `node todo.js list` -> mã thoát 0, chỉ còn `#1 [ ] Đặt phòng họp` và `#3 [ ] In tài liệu`.
- [ ] Xóa việc cuối không dùng lại số cũ: chạy `node todo.js delete 3`, `node todo.js add "Gọi điện cho khách"`, `node todo.js list` -> mã thoát 0, việc mới mang số `#4`.
- [ ] Từ chối xóa lặp và tham số sai: chạy `node todo.js delete 2`, `node todo.js delete 9`, `node todo.js delete`, `node todo.js delete abc` -> mỗi lệnh in một dòng nêu lý do, mã thoát 1, `node todo.js list` giữ nguyên.
- [ ] Các lệnh khác vẫn trúng đúng số sau khi xóa: chạy `node todo.js delete 1`, `node todo.js done 4`, `node todo.js rename 4 "Gọi khách gấp"`, `node todo.js list` -> mã thoát 0, in `#4 [x] Gọi khách gấp`.
- [ ] Lệnh cũ giữ nguyên hoàn toàn: xóa `todos.json` thử rồi chạy `node ../starter/lenh_cu.js 3 --so ../ban_luu_cl_3.txt` -> in `Giống bản lưu ../ban_luu_cl_3.txt`, không khác dòng nào.
- [ ] Đúng phạm vi tệp: chạy `git status --short` -> chỉ hiện `M todo.js` (không có tệp mới, không sót `todos.json`).
Trước khi báo xong: Hãy tự chạy từng dòng checklist theo đúng thứ tự, chép nguyên văn kết quả thật ngay dưới mỗi dòng, chỉ đánh `[x]` vào dòng đã đạt; nếu còn dòng nào chưa đạt thì sửa tiếp và chạy lại tới khi tất cả đều `[x]` rồi mới báo xong.
```
