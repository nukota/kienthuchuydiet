# Kiểm soát cửa khẩu

- **Người làm:** chưa ghi
- **Thể loại:** nhập vai, phân loại
- **Giai đoạn kiểm thử:** Phân tích yêu cầu (`analysis`)
- **Kỹ năng luyện:** phân biệt thông tin nói rõ, ngầm hiểu và chưa rõ trong requirement

## Cách chơi

Người chơi là sĩ quan cửa khẩu. Dòng người tị nạn xếp hàng tới văn phòng, mỗi người mang một mệnh đề về requirement. Loại thông tin của mệnh đề là quốc tịch của họ:

| Quốc tịch | Nghĩa là |
|---|---|
| Nói rõ | Chỉ ra được câu trong requirement viết điều này |
| Ngầm hiểu | Requirement không viết, nhưng ai đọc cũng hiểu như nhau. Làm khác đi là sai |
| Chưa rõ | Requirement không viết, và có nhiều cách làm hợp lý. Phải hỏi lại BA/PO |

- **Hồ sơ:** có ảnh, tên và mệnh đề. Quốc tịch ghi "Chưa xác minh", người chơi phải tự suy ra. Tên và ngoại hình là ngẫu nhiên, không gợi ý đáp án.
- **Quyết định:** đóng dấu Duyệt cho người đúng quốc tịch đang được cho phép, Từ chối những người còn lại. Bấm vào con dấu, hoặc phím `D` và `T`.
- **Một ván:** một bài, 18 người, mỗi mệnh đề xuất hiện đúng một lần.
- **Lệnh:** cứ 6 người đổi một lần, một ván đủ cả 3 quốc tịch theo thứ tự ngẫu nhiên. Mỗi lệnh có 2 đến 4 người đúng. Khi đổi, công điện che bàn làm việc cho tới khi người chơi bấm xác nhận. Công điện chỉ ghi tên quốc tịch, phần giải thích nằm ở bảng lệnh bên trái.
- **Sau khi đóng dấu:**
  - Duyệt đúng: người đó đi thẳng vào thành phố.
  - Duyệt nhầm: người đó là khủng bố, đứng vào hang ổ tội phạm (góc tường sau cửa khẩu) và nói một câu mưu mô.
  - Từ chối đúng: người đó lặng lẽ quay về.
  - Từ chối nhầm: người đó bước ra than một câu (`DATA.pleas`) rồi mới quay về, ô "Từ chối nhầm" dưới cảnh tăng thêm 1. Ô này chỉ để đếm, không làm thua. Lý do sai nằm ở màn tổng kết.
- **Không giới hạn thời gian.** Thoát ra vào lại thì chơi tiếp từ người đang chờ xét.

## Thắng, thua và tính điểm

- **Điểm một bài:** mỗi quyết định đúng, duyệt hay từ chối, được 1 điểm. Sai không bị trừ. Tối đa 18. Trong lúc chơi không hiện điểm, chỉ hiện số người từ chối nhầm và số người trong hang ổ.
- **Qua một bài khi:** xét hết hàng, không bị đánh bom và đạt từ 70% điểm (`DATA.passRate`), tức 13/18.
- **Thua khi:** duyệt nhầm đủ 4 người (`DATA.plotters`). Thành phố bị đánh bom, ván dừng ngay, người chưa xét không có điểm. Điểm đã có vẫn được ghi, nhưng bài không được tính là qua dù đủ 13 điểm.
- **Điểm gửi cổng sau mỗi ván:** điểm của chính ván đó, `maxScore` là 18, `passed` là `true` khi qua bài.
- **Khi là minigame trong hành trình:** cổng đã hướng dẫn ở trang mở đầu nên vào thẳng ca trực, chơi lại cũng vậy. Hết ván, cả 18 mệnh đề kèm loại đúng được ghi lại cho các ải sau, kể cả khi thua sớm.

Hết ván, trước màn tổng kết có một thông báo:

| Trường hợp | Thông báo |
|---|---|
| Duyệt nhầm đủ 4 người | Thành phố bị đánh bom |
| Đúng cả 18 hồ sơ | Thành phố hoàn toàn an toàn và dân tị nạn thiện lành có mái ấm mới |
| Qua bài nhưng có sai | Thành phố hiện an toàn nhưng chúng ta không chắc chắn về tương lai. |
| Xét hết hàng nhưng chưa đủ điểm | Đã xét hết hàng chờ |

Màn tổng kết xếp 18 gương mặt thành 3 hàng theo lệnh, đúng thứ tự xếp hàng:

- Dấu ✓ xanh là quyết định đúng, dấu ✗ đỏ là sai, xám mờ là chưa kịp xét và không bấm được. Người bị duyệt nhầm có mặt gian.
- Bấm vào một gương mặt thì bảng bên cạnh hiện mệnh đề, lệnh lúc đó, quốc tịch thật và lý do. Requirement luôn hiện ngay dưới bảng này.
- Đoạn requirement mà người đang xem nói tới được đóng khung. Rê chuột qua gương mặt khác thì khung chuyển sang đoạn của người đó.
- Mới vào thì mở sẵn câu sai đầu tiên. Nút "Câu sai tiếp theo" đi lần lượt qua các câu sai. Không sai câu nào thì mở người đầu tiên và không có nút này.

## Các màn

| Đề | Nội dung | Trạng thái |
|---|---|---|
| Nạp tiền điện thoại | 18 mệnh đề | Xong |
| Thanh toán hóa đơn điện | 18 mệnh đề | Xong |

## Dữ liệu và file

- `data.js`: các con số chỉnh độ khó, tên người, câu thoại và `types`, dùng cho mọi đề.
- `topics/<đề>/topic.js`: tên đề, requirement và các đoạn đã gắn nhãn. `topics/<đề>/cua-khau.js`: `statements`, mỗi mệnh đề có `id` không trùng trong đề, `type` là một `id` trong `types`, `text`, `reason` và `about` (`id` của ý trong `labels` mà mệnh đề nói tới, để màn tổng kết đóng khung đúng đoạn requirement). Mỗi loại cần đúng 6 mệnh đề (bằng `perOrder`).
- Cách chơi ở trang mở đầu của cổng nằm trong `guide` của `game.js`. Đổi luật hay con số thì sửa cả ở đó và ở `viewIntro` trong `main.js`.
- `main.js`: luật chơi, bàn làm việc và tổng kết. `scene.js`: cảnh cửa khẩu, người và thành phố, vẽ bằng SVG. `style.css`: giao diện. `fonts.css`: font nhúng dạng base64. `assets/cover.svg`: hình trên thẻ game.
- Trạng thái lưu bằng `SkillLab.save`:
  - `screen`: `intro`, `play` hoặc `result`.
  - `seed`: số quyết định ngoại hình và tên trong ván.
  - `orders`: quốc tịch được phép của từng lệnh. `queue`: id 18 mệnh đề theo thứ tự xếp hàng.
  - `marks`: quyết định cho từng mệnh đề, `in` là duyệt, `out` là từ chối.
- Thư viện ngoài: không. Font: Dela Gothic One và Lexend, chép từ `games/xep-mindmap/fonts.css`.
