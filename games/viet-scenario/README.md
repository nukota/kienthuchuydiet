# Viết test scenario

- **Người làm:** chưa ghi
- **Thể loại:** ghép câu
- **Giai đoạn kiểm thử:** Thiết kế kiểm thử (`design`)
- **Kỹ năng luyện:** viết đủ scenario cho từng điều kiện, ràng buộc

Là ải 3 của hành trình, dùng cho mọi đề. Cách chơi lấy từ bước viết scenario của prototype v7, cố ý không thêm yếu tố game.

## Cách chơi

Người chơi chọn hành động, kết quả và điều kiện để ghép thành một câu, ví dụ "Nạp tiền thất bại khi số dư nhỏ hơn mệnh giá", rồi bấm Thêm. Điều kiện không có sẵn, người chơi tự ghép từ các mảnh trên từng thẻ của mindmap ải 2, ví dụ *số dư ví* + *nhỏ hơn* + *mệnh giá*. Game không báo trước một thẻ cần mấy scenario, và có cả mảnh ghép ra câu requirement không nói tới. Điều kiện không nhắc tới trong câu thì coi như đã đạt.

Trên máy tính, màn viết chia hai cột cao bằng nhau, tỉ lệ khoảng 67/33:

- **Cột 1:** phần ghép câu ở trên (Hành động, Kết quả, câu đang ghép và nút Thêm), mindmap ở dưới.
- **Cột 2:** danh sách câu đã viết, cuộn riêng, câu mới nhất ở trên cùng, nút Kiểm tra cố định ở đáy.

Màn hình thấp thì trang cuộn dọc, mindmap không bị ép nhỏ hơn mức tối thiểu. Trên điện thoại, các phần xếp thành một cột theo thứ tự ghép câu, mindmap, danh sách.

Đang ghép trùng hành động và điều kiện với một câu đã viết, kể cả trùng ý bằng cách nói khác (*không phải là số của mình* và *là số của người khác*), thì câu đó nổi khung cam và danh sách tự cuộn tới. Mỗi tình huống chỉ có một kết quả, muốn đổi thì xóa câu cũ.

Chip của Hành động và của Kết quả nằm riêng, mỗi mục xuống tối đa 2 dòng. Nhiều hơn thì cuộn ngang bằng nút ‹ › hoặc vuốt.

Nút **Mở rộng** mở modal gom các câu theo đối tượng và thẻ trên mindmap, lọc được theo từng đối tượng hoặc chỉ xem thẻ chưa có scenario, xóa câu được ngay tại đó.

Mindmap nằm trong một khung nhìn:

- **Toàn cảnh:** bấm Toàn cảnh, thấy mọi nhánh, mỗi thẻ ghi đã có mấy scenario.
- **Mở một nhánh:** bấm vào nhánh hoặc tên nhánh phía trên khung. Khung phóng tới nhánh đó và hiện các mảnh để ghép điều kiện, các hành vi thu thành một dòng. Lúc vào màn, nhánh đầu tiên mở sẵn. Nhánh cao hơn khung thì kéo hoặc lăn chuột để xem tiếp.
- **Tự di chuyển:** kéo nền, nút − và +, hoặc Ctrl + lăn chuột. Trên màn hình cảm ứng, vuốt dọc vẫn cuộn trang cho tới khi bấm − hoặc +, trừ khi nhánh đang mở cao hơn khung.

Nút **Xem requirement** mở modal requirement đầy đủ đã gắn nhãn, giống ải 2: chỉ tô màu, tên nhãn nằm ở chú thích phía trên. Đang ghép thẻ nào thì modal cuộn tới đoạn của thẻ đó và viền nổi. Trong hành trình, thẻ nằm ở đúng đối tượng người chơi đã đặt ở ải Mindmap.

## Thắng, thua và tính điểm

- **Điểm:** mỗi scenario trong bộ mẫu được viết đúng kết quả là 1 điểm, `maxScore` là số scenario trong bộ mẫu. Mỗi câu sai kết quả trừ 1 điểm, thấp nhất là 0, để chọn bừa thì không qua được. Thẻ có mốc số (ví dụ số dư) cần đủ ba câu nhỏ hơn, bằng và lớn hơn.
- **Câu ngoài bộ mẫu:** không cộng điểm. Câu đúng nhưng không bắt buộc và câu requirement không nói tới thì chỉ được nhận xét, câu sai kết quả vẫn bị trừ.
- **Qua khi:** số điểm đủ từ 70% bộ mẫu (`DATA.passRate`), tức 10/13 ở đề Nạp tiền và 10/14 ở đề Hóa đơn điện.
- **Thua khi:** không có.

Màn kết quả gom bộ mẫu theo đối tượng và thẻ trên mindmap, mỗi thẻ ghi đúng mấy câu. Có câu sai hoặc sót thì mặc định chỉ hiện các thẻ cần xem lại, mở sẵn kèm lý do. Màu chỉ nói trạng thái của câu: xanh là đúng, đỏ là sai kết quả, xám nhạt là bỏ sót, không dùng màu nhãn. Đoạn requirement làm nguồn nằm dưới tên thẻ, trùng tên thẻ thì ẩn. Câu sai kết quả gạch kết quả người chơi đã chọn rồi ghi kết quả đúng. Thẻ đúng hết thì thu gọn, để danh sách không dài theo số scenario.

## Các màn

| Đề | Nội dung | Trạng thái |
|---|---|---|
| Nạp tiền điện thoại | 13 scenario | Xong |
| Thanh toán hóa đơn điện | 14 scenario | Xong |

## Dữ liệu và file

- `data.js`: `passRate`, dùng cho mọi đề.
- `topics/<đề>/topic.js`: requirement, nhãn, phần bổ sung và mindmap đúng. Thẻ Hành vi chỉ để xem, thẻ còn lại có mảnh để ghép. `topics/<đề>/viet-scenario.js`: `actions`, `results`, `molds` (mảnh ghép của từng thẻ) và `conditions`, ý nghĩa từng trường ghi ngay trong file. Xem `topics/README.md`.
- `id` của điều kiện cũng là id ghi bằng `SkillLab.note`. `topics/<đề>/cho-ca.js` dùng lại qua trường `ghi`.
- `main.js`: luật chơi. `style.css`: giao diện. `fonts.css`: font nhúng dạng base64.
- Trạng thái lưu bằng `SkillLab.save`: `list` là các câu đã viết (`action`, `result`, `cond`, `text` là điều kiện như người chơi đã ghép), `done` là đã kiểm tra hay chưa.
- Thư viện ngoài: không. Font: Dela Gothic One và Lexend, chép từ `games/xep-mindmap/fonts.css`.
