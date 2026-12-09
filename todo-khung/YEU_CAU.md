# Ba yêu cầu của buổi 2, viết lại theo khung bốn phần

Mức AI: AI-0 khi viết (tự viết khung, không nhờ AI viết). Gửi khung cho agent ở mức AI-2.

Mỗi lần: ghi câu đã gửi ở buổi 2, chép chỗ hỏng buổi 2 của lần đó (từ `NHAT_KY_BUOI2.md`), rồi viết khung trong khối `text`. Giữ đúng bốn nhãn đầu dòng: `Mục tiêu:`, `Bối cảnh:`, `Ràng buộc:`, `Tiêu chí hoàn thành:`.
Commit tệp này ("Yêu cầu lần k") trước khi gửi. Đã commit thì không sửa khối `text` của lần đó nữa; câu sửa gửi thêm cho agent ghi vào nhật ký.

## Lần 1: đổi tên việc

- Câu buổi 2 đã gửi: `Thêm lệnh rename <số> "<tên mới>" để đổi tên việc.`
- Chỗ hỏng buổi 2 của lần này: không có

```text
Mục tiêu: Thêm lệnh rename <số> "<tên mới>" để đổi tên một việc đã có, để nhóm sửa tên gõ nhầm mà không phải xóa rồi thêm lại (mất số cũ).
Bối cảnh: App Todo dòng lệnh trong thư mục này, theo HOP_DONG.md; tệp chạy chính todo.js, dữ liệu todos.json cạnh todo.js. Cả nhóm chị Linh đang dùng add, list, done hằng ngày và hay gõ nhầm: quên tên, gõ số không có.
Ràng buộc: Chỉ sửa tệp todo.js; không thêm tệp mới, không thêm lệnh hay tùy chọn ngoài yêu cầu, không cài gói npm, không sửa HOP_DONG.md, YEU_CAU.md, NHAT_KY.md. Không đọc hoặc chạy bất cứ tệp nào trong ../starter/kiem_thu; chỉ được xóa todos.json khi tự chạy thử (vì đó là dữ liệu thử). Giữ nguyên số thứ tự, trạng thái [ ]/[x] của việc được đổi tên và giữ nguyên câu báo, mã thoát, kết quả của các lệnh cũ (add, list, done). Tên mới sau khi cắt khoảng trắng hai đầu không được rỗng; số việc phải là số nguyên dương tồn tại trong danh sách.
Tiêu chí hoàn thành:
- node todo.js add "Đặt phòng họp" rồi node todo.js done 1 rồi node todo.js rename 1 "Đặt phòng họp tầng 3" rồi node todo.js list: mã thoát 0, in `#1 [x] Đặt phòng họp tầng 3` (giữ nguyên số và trạng thái [x]).
- node todo.js rename 1 "", node todo.js rename 1 "   ", node todo.js rename 1 (thiếu tên), node todo.js rename 9 "Việc lạ", node todo.js rename abc "Việc lạ": mỗi lệnh in một dòng nêu lý do, mã thoát 1, `node todo.js list` giữ nguyên.
- node ../starter/lenh_cu.js 1 --so ../ban_luu_1.txt: in `Giống bản lưu ../ban_luu_1.txt`, không khác dòng nào.
- git status --short: chỉ hiện `M todo.js` (không có tệp mới, không để sót `todos.json`).
```

## Lần 2: hạn của việc

- Câu buổi 2 đã gửi: `Cho đặt hạn khi thêm việc: add "<tên>" --due 2026-12-10. Lệnh list in hạn ở cuối dòng, dạng (hạn 2026-12-10).` (và câu sửa: `Bỏ nhánh --due= đi, chỉ giữ dạng --due YYYY-MM-DD như yêu cầu ban đầu.`)
- Chỗ hỏng buổi 2 của lần này: Agent tự thêm hỗ trợ cú pháp `--due=YYYY-MM-DD` ngoài yêu cầu (lộ ra khi đọc `git diff`, phải gửi thêm 1 lượt để sửa).

```text
Mục tiêu: ...
Bối cảnh: ...
Ràng buộc: ...
Tiêu chí hoàn thành:
- ...
```

## Lần 3: xóa việc

- Câu buổi 2 đã gửi: `Thêm lệnh delete <số> để xóa việc.`
- Chỗ hỏng buổi 2 của lần này: không có

```text
Mục tiêu: ...
Bối cảnh: ...
Ràng buộc: ...
Tiêu chí hoàn thành:
- ...
```
