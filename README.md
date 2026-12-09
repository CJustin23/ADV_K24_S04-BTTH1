# AIDD Session 04 — Bài thực hành 1

Tổng hợp đầy đủ phần **Bắt buộc** (Chặng 1–6) và phần **Nâng cao** (Chặng 7) của bài thực hành *Viết lại ba yêu cầu theo khung bốn phần và đo số lỗi*.

## Kết quả tự kiểm (`kiem_tra.mjs`)

| Phần | Repo / Nhánh độc lập | Lệnh kiểm tra | Kết quả |
|---|---|---|---|
| Bắt buộc — Khung bốn phần | `todo-khung/` (nhánh `todo-khung`) | `node kiem_tra.mjs todo-khung` | **31/31 mục đạt** |
| Bắt buộc — Phản biện mã AI | `phan_bien_ma_ai/todo-ai/` (nhánh `todo-ai`) | `node kiem_tra.mjs phan-bien phan_bien_ma_ai/todo-ai` | **16/16 mục đạt** |
| Nâng cao — Khung có checklist | `todo-checklist/` (nhánh `todo-checklist`) | `node kiem_tra.mjs checklist todo-checklist todo-khung` | **29/29 mục đạt** |
| Mốc chuẩn buổi 2 (mất nhật ký) | `todo-motdong/` (nhánh `todo-motdong`) | `node ../starter/kiem_thu/chay.js 3` | **25/25 test qua** |

## Cấu trúc nhánh và lịch sử commit

- **Nhánh `main`**: chứa đầy đủ toàn bộ mã nguồn, nhật ký, bảng so sánh và lịch sử từng bước được tái hiện theo đúng thứ tự từng commit (không gộp commit).
- **4 nhánh độc lập giữ nguyên 100% lịch sử Git gốc** (để có thể `git clone -b <nhánh>` và chạy trực tiếp `kiem_tra.mjs`):
  - `todo-khung`: 10 commit gốc của repo khung bốn phần.
  - `todo-ai`: 4 commit gốc của bài phản biện mã AI (giữ nguyên 3 commit `0812a7e`, `9234b1c`, `b17dcf0` + commit sửa sau phản biện).
  - `todo-motdong`: 5 commit gốc của mốc buổi 2 (câu một dòng).
  - `todo-checklist`: 10 commit gốc của Chặng 7 Nâng cao.
