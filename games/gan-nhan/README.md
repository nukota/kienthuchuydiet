# Gắn nhãn requirement

- **Người làm:** chưa ghi
- **Thể loại:** gắn nhãn văn bản
- **Giai đoạn kiểm thử:** Phân tích yêu cầu (`analysis`)
- **Kỹ năng luyện:** tách requirement thành mục tiêu, đối tượng, hành vi, điều kiện, ràng buộc

Là ải 1 của hành trình, dùng cho mọi đề. Cách chơi lấy từ bước gắn nhãn của prototype v7, cố ý không thêm yếu tố game.

## Cách chơi

Requirement hiện nguyên một đoạn văn. Người chơi chọn một trong 5 nhãn, rồi đánh dấu đoạn thuộc nhãn đó bằng một trong hai cách:

- Kéo chuột qua đoạn.
- Bấm từ đầu rồi bấm từ cuối. Đoạn một từ thì bấm từ đó hai lần. Dùng được trên điện thoại và bàn phím (`Tab`, `Enter`, `Esc` để hủy).

Bấm vào đoạn đã tô để đổi nhãn hoặc gỡ nhãn. Bấm "Kiểm tra" lúc nào cũng được, miễn đã gắn ít nhất một đoạn.

## Thắng, thua và tính điểm

- **Điểm:** mỗi đoạn trong đáp án được 1 điểm khi ít nhất nửa số từ mang đúng nhãn. `maxScore` là số đoạn trong đáp án, cả hai đề hiện là 11.
- **Sai nhãn:** ít nhất nửa số từ đã gắn nhưng khác nhãn. **Bỏ sót:** các trường hợp còn lại.
- **Đoạn gắn thừa:** không bị trừ điểm, chỉ được nhắc xem lại.
- **Qua khi:** đúng từ 70% số đoạn (`DATA.passRate`), tức 8/11.
- **Thua khi:** không có.

Màn kết quả chia hai cột:

- **Trái:** requirement đã có đủ nhãn đúng, đánh dấu đoạn đúng, sai, thiếu, dư, xem theo đoạn văn hoặc từng câu. Bên dưới là bảng tổng hợp theo nhãn.
- **Phải:** điểm, danh sách đoạn cần xem lại và nút làm lại. Mỗi đoạn một dòng, bấm vào thì mở lý do và requirement làm nổi đoạn đó, mỗi lúc chỉ mở một dòng. Khi đạt thì có thêm việc tiếp theo.
Đáp án đúng được ghi lại cho các ải sau.

## Các màn

| Đề | Nội dung | Trạng thái |
|---|---|---|
| Nạp tiền điện thoại | 11 đoạn | Xong |
| Thanh toán hóa đơn điện | 11 đoạn | Xong |

## Dữ liệu và file

- `data.js`: `passRate` và 5 nhãn (`labels`), dùng cho mọi đề.
- `topics/<đề>/topic.js`: requirement và đáp án gắn nhãn (`labels`). `topics/<đề>/gan-nhan.js`: `answers`, mỗi đoạn có `text` (tên gọn ghi lại cho các ải sau) và `why`. Xem `topics/README.md`.
- `main.js`: luật chơi. `style.css`: giao diện. `fonts.css`: font nhúng dạng base64.
- Trạng thái lưu bằng `SkillLab.save`: `marks` là nhãn của từng từ (`null` nếu chưa gắn), `done` là đã kiểm tra hay chưa.
- Thư viện ngoài: không. Font: Dela Gothic One và Lexend, chép từ `games/xep-mindmap/fonts.css`.
