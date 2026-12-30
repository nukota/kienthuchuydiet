# Gắn nhãn requirement

- **Người làm:** chưa ghi
- **Thể loại:** gắn nhãn văn bản
- **Giai đoạn kiểm thử:** Phân tích yêu cầu (`analysis`)
- **Kỹ năng luyện:** tách requirement thành mục tiêu, đối tượng, hành vi người dùng, hành vi hệ thống, điều kiện, ràng buộc

Là ải 1 của hành trình Nạp tiền điện thoại. Cách chơi lấy từ bước gắn nhãn của prototype v7, cố ý không thêm yếu tố game.

## Cách chơi

Requirement hiện nguyên một đoạn văn. Người chơi chọn một trong 6 nhãn, rồi đánh dấu đoạn thuộc nhãn đó bằng một trong hai cách:

- Kéo chuột qua đoạn.
- Bấm từ đầu rồi bấm từ cuối. Đoạn một từ thì bấm từ đó hai lần. Dùng được trên điện thoại và bàn phím (`Tab`, `Enter`, `Esc` để hủy).

Bấm vào đoạn đã tô để đổi nhãn hoặc gỡ nhãn. Bấm "Kiểm tra" lúc nào cũng được, miễn đã gắn ít nhất một đoạn.

## Thắng, thua và tính điểm

- **Điểm:** mỗi đoạn trong đáp án được 1 điểm khi ít nhất nửa số từ mang đúng nhãn. `maxScore` là số đoạn trong đáp án, bài Nạp tiền là 11.
- **Sai nhãn:** ít nhất nửa số từ đã gắn nhưng khác nhãn. **Bỏ sót:** các trường hợp còn lại.
- **Đoạn gắn thừa:** không bị trừ điểm, chỉ được nhắc xem lại.
- **Qua khi:** đúng từ 70% số đoạn (`DATA.passRate`), tức 8/11.
- **Thua khi:** không có.

Màn kết quả:

- **Trên cùng:** số đoạn đúng, còn thiếu mấy đoạn để đạt, nút làm lại và nút về bản đồ.
- **Trái:** requirement tô màu theo nhãn đúng. Khung đỏ liền là sai nhãn, khung đỏ đứt là bỏ sót, gạch chấm xám là gắn dư. Xem "Từng câu" thì có thêm tên nhãn. Bên dưới là số đoạn đúng của từng nhãn, bấm vào để mở các đoạn thuộc nhãn đó.
- **Phải:** giải thích một đoạn: nhãn đã gắn và nhãn đúng, vì sao, và câu hỏi để lần sau nhận ra (`ask`). Mới vào thì mở đoạn sai đầu tiên, bấm vào đoạn khác hoặc "Câu sai trước", "Câu sai tiếp theo" để chuyển.

Đáp án đúng được ghi lại cho các ải sau.

## Các màn

| Màn | Nội dung | Trạng thái |
|---|---|---|
| 1 | Nạp tiền điện thoại: 11 đoạn | Xong |

## Dữ liệu và file

- `data.js`: `labels` là 6 nhãn (Mục tiêu, Đối tượng, Hành vi người dùng, Hành vi hệ thống, Điều kiện, Ràng buộc). `tip` là giải thích lúc gắn, `ask` là câu hỏi để nhận ra nhãn ở màn kết quả. Đổi tên nhãn thì đổi cả ở các game tô màu requirement: Cửa khẩu, Mindmap, Viết scenario, Chợ cá, Trùm Review, `levels` là các bài. Mỗi bài có `id` trùng id hành trình, `title`, `requirement` và `answers`. Mỗi đáp án có:
  - `id`: các ải sau dùng lại, đổi thì phải đổi cả `games/cua-khau/data.js` và `games/ve-mindmap/data.js`.
  - `label`, `quote` (nguyên văn trong requirement, lấy lần xuất hiện đầu tiên), `text` (tên gọn ghi lại cho các ải sau), `why`.
- `main.js`: luật chơi. `style.css`: giao diện. `fonts.css`: font nhúng dạng base64.
- Trạng thái lưu bằng `SkillLab.save`: `marks` là nhãn của từng từ (`null` nếu chưa gắn), `done` là đã kiểm tra hay chưa.
- Thư viện ngoài: không. Font: Dela Gothic One và Lexend, chép từ `games/xep-mindmap/fonts.css`.
