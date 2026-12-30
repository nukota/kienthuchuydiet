# Vẽ mindmap

- **Người làm:** chưa ghi
- **Thể loại:** xếp thẻ
- **Giai đoạn kiểm thử:** Thiết kế kiểm thử (`design`)
- **Kỹ năng luyện:** xếp điều kiện và ràng buộc vào đúng đối tượng, nhìn ra chỗ requirement chưa rõ

Là ải 2 của hành trình Nạp tiền điện thoại. Cách chơi lấy từ bước mindmap của prototype v7, cố ý không thêm yếu tố game.

## Cách chơi

Mindmap có sẵn gốc, 3 nhánh là 3 đối tượng, và các hành vi. Người chơi xếp 7 thẻ điều kiện, ràng buộc vào đối tượng mà thẻ mô tả: bấm thẻ rồi bấm "Đặt vào đây", hoặc kéo thả. Thẻ đang chọn hiện câu nguyên văn. Bấm ✕ để lấy thẻ lại. Xếp hết thẻ thì bấm "Kiểm tra", nút này luôn nằm ở góc trên phải kể cả khi cuộn.

Phía trên là requirement đầy đủ đã gắn nhãn, gồm phần gốc từ ải 1 và phần bổ sung sau khi hỏi BA/PO, giống nhau dù có chơi Cửa khẩu hay không: chỉ tô màu, tên nhãn nằm ở chú thích bên dưới. Đây là đáp án đúng của ải 1, không nhắc lại đoạn người chơi đã gắn sai. Chọn thẻ nào thì đoạn của thẻ đó nổi lên.

## Thắng, thua và tính điểm

- **Điểm:** mỗi thẻ đúng đối tượng được 1 điểm, tối đa 7. Thẻ số dư và hai thẻ về hạn mức đặt vào Người dùng ví hay Giao dịch nạp tiền đều đúng, và ải 3 giữ theo chỗ người chơi đặt.
- **Qua khi:** đúng từ 70% số thẻ (`DATA.passRate`), tức 5/7.
- **Thua khi:** không có.

Màn kết quả chỉ chỗ đúng và lý do của thẻ sai.

## Các màn

| Màn | Nội dung | Trạng thái |
|---|---|---|
| 1 | Nạp tiền điện thoại: 3 đối tượng, 7 thẻ | Xong |

## Dữ liệu và file

- `data.js`: mỗi bài trong `levels` có `id` trùng id hành trình, `title`, `requirement`, `labels` (các đoạn đã gắn nhãn, giống ải 1), `more` (phần bổ sung: `text` và `labels`, trả lời các mệnh đề Chưa rõ của Cửa khẩu, sửa thì sửa cả ở `games/viet-scenario/data.js` và `bridge` trong `shell/journeys.js`), `goal`, `objects`, `actions` (hành vi có sẵn) và `cards`. `object` của thẻ là đáp án chính, `also` (không bắt buộc) là các đối tượng khác cũng được tính đúng, `why` là lý do. Các `id` phải trùng với `games/gan-nhan/data.js`, trừ các ý của `more`.
- `main.js`: luật chơi. `style.css`: giao diện. `fonts.css`: font nhúng dạng base64.
- Trạng thái lưu bằng `SkillLab.save`: `places` là đối tượng đã chọn cho từng thẻ, `order` là thứ tự thẻ, `done` là đã kiểm tra hay chưa.
- Thư viện ngoài: không. Font: Dela Gothic One và Lexend, chép từ `games/xep-mindmap/fonts.css`.
