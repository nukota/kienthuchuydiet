# Chợ cá scenario

- **Người làm:** chưa ghi
- **Thể loại:** gạch từ, trả giá
- **Giai đoạn kiểm thử:** Thiết kế kiểm thử (`design`)
- **Kỹ năng luyện:** viết scenario ngắn gọn mà vẫn đủ nghĩa

## Cách chơi

Mỗi con cá là một câu scenario dài dòng, giá tính theo số từ. Người chơi bấm vào từ để gạch, giá giảm theo, rồi trả giá để mua. Câu còn lại phải đủ khung: **làm gì + kết quả + khi + điều kiện**. Chơi bằng chuột, cảm ứng, hoặc phím `Tab` và `Enter`. Xem lại hướng dẫn bằng nút **Hướng dẫn**.

Trong game, mỗi ô chữ tính là một từ, ví dụ "nạp tiền" là một từ.

- **Trả giá:** mỗi từ 1.000đ. Bà bán cá nghe hiểu thì bán theo giá đó.
- **Trả bậy:** gạch tới mức câu thiếu ý hoặc đổi nghĩa thì bà hỏi lại và tăng giá con đó 2.000đ. Trả bậy 3 lần là mất con cá.
- **Cược:** câu đã gạch từ 4 từ trở lên thì có 50% khả năng bà rủ cược xem câu còn bớt được nữa không. Có thể không cược và mua luôn.

| Cược | Đúng | Sai |
|---|---|---|
| Còn bớt được, chọn một từ để bỏ | Bớt tiền từ đó và thêm 1.000đ | Trả đủ giá gốc của con cá. Không đủ tiền thì mất con cá |
| Hết bớt được rồi | Bớt 2.000đ | Trả thêm 3.000đ |

- **Cá hiếm:** mua đủ 6 con thường mà ví còn đủ giá thấp nhất của cá hiếm thì mới mở (20.000đ ở đề Nạp tiền, 18.000đ ở đề Hóa đơn điện). Mỗi từ 2.000đ, trả bậy 2 lần là mất, không có cược.
- **Hết tiền:** được bỏ một con để mua con khác.

Tiền ban đầu tính tự động từ đề (`noi`), không đủ mua hết theo giá gốc.

## Thắng, thua và tính điểm

- **Điểm:** số tiền bớt được trên 6 con thường, tính bằng nghìn đồng. Tối đa là số từ gạch được khi mọi câu đều gọn hết cỡ (36 ở đề Nạp tiền, 42 ở đề Hóa đơn điện). Tiền thắng cược giúp bù chỗ chưa gạch hết, nhưng không vượt điểm tối đa. Tiền phạt trả bậy bị trừ vào điểm. Cá hiếm không cộng điểm.
- **Qua khi:** mua đủ 6 con thường.
- **Chưa qua khi:** về nhà mà thiếu cá.
- **Gửi cổng khi:** bấm về nhà, mỗi lượt đi chợ một lần.

Mở riêng game thì lần chơi đầu bắt đầu bằng trang hướng dẫn. Khi là minigame trong hành trình, cổng đã hướng dẫn ở trang mở đầu nên vào thẳng chợ, màn tổng kết có thêm nút Về bản đồ và câu gọn nhất của mỗi con được ghi lại bằng `SkillLab.note`.

Requirement nằm ở đầu thẻ trả giá. Người chơi thu gọn thì khối này giữ nguyên trạng thái tới khi đóng game, không lưu vào bài.

Sau khi mua xong hoặc mất một con, thẻ trả giá đổi thành **phiếu cá**, màn tổng kết cũng dùng phiếu này:

- Thứ tự: câu gốc, câu gọn nhất, các câu đã trả bậy, câu lúc thua cược, câu đã mua. Câu đã mua gọn hết cỡ thì không hiện thêm câu gọn nhất.
- Từ thừa bị gạch ngang, từ thiếu có khung và nhãn "Thiếu" ngay dưới. Từ thừa chỉ có ở câu đã mua, từ thiếu có ở câu trả bậy và ở câu thua cược vì bỏ sai từ.
- Kết quả cược là một nhãn cạnh trạng thái.
- Câu không bỏ thêm được từ nào nhưng gạch cách khác thì ngắn hơn vẫn tính là "Còn gọn hơn được", kèm câu gọn nhất.
- Phiếu không hiện lời bà bán cá.

Màn tổng kết cùng bố cục với lúc chơi: sạp cá ở trên, mỗi con kèm giá đã mua và trạng thái, con không mua được thì mờ đi. Bấm một con thì phiếu của con đó hiện ở dưới, cạnh bảng tổng. Mới vào thì hiện con không mua được, không có thì tới con còn gọn hơn được. Đổi con đang xem không gửi lại kết quả cho cổng.

## Các màn

| Đề | Nội dung | Trạng thái |
|---|---|---|
| Nạp tiền điện thoại | 6 cá thường, 1 cá hiếm | Xong |
| Thanh toán hóa đơn điện | 6 cá thường, 1 cá hiếm | Xong |

Mỗi lần bấm **Đi chợ lại** thì thứ tự 6 con thường được xáo.

## Dữ liệu và file

- `data.js`: `SAP` giữ giá và luật cược, dùng cho mọi đề. Ý nghĩa từng trường của một con cá ghi ở đầu file. Các trường của `SAP`:
  - `gia`, `phu`, `kien`: tiền một từ, tiền tăng khi trả bậy, số lần trả bậy tối đa.
  - `noi`: ví ban đầu nằm ở đâu giữa tổng giá gọn nhất (0) và tổng giá gốc (1).
  - `thach`: luật cược. `tu` là số từ phải gạch, `tile` là khả năng bị rủ, `dam` và `khong` là tiền thưởng, `sai` là tiền phạt.
- `topics/<đề>/cho-ca.js`: `ca` là các con cá, đúng 6 con thường rồi tới cá hiếm. Tên đề, requirement và nhãn lấy từ `topic.js`.
  - `ghi`: id của scenario tương ứng trong `topics/<đề>/viet-scenario.js`.
  - Con cuối cùng trong `ca` luôn là cá hiếm (`hiem: 1`). `mau` phải là một cách gạch gọn nhất.
- Cách chơi ở trang mở đầu của cổng nằm trong `how` của `game.js`. Đổi luật hay con số thì sửa cả ở đó và ở trang hướng dẫn trong `index.html`.
- `main.js`: luật chơi, giao diện và phần nối với cổng ở cuối file.
- Hình cá: `veCa` vẽ 6 con thường, `rareFish` vẽ cá hiếm, có bản khóa và bản đã mở.
- `style.css`: giao diện. `fonts.css`: font nhúng dạng base64. `assets/cover.svg`: hình trên thẻ game.
- Trạng thái lưu bằng `SkillLab.save` là lượt đang chơi: `vi` (tiền còn), `cur` (con đang xem), `noi` và `mat` (lời và nét mặt bà bán cá), `xong` (đang ở màn tổng kết), `ca` (thứ tự cá, theo `id`), `S` (trạng thái từng con: `rm` là các từ đã gạch, `st` là đã mua, mất hay bỏ, `loi` là các lần trả bậy, `thach` là cược đang mở).
- Thư viện ngoài: không. Font: Dela Gothic One và Lexend (SIL OFL 1.1).
