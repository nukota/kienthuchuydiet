# Review Test Scenario

- **Người làm:** chưa ghi
- **Thể loại:** phản biện
- **Giai đoạn kiểm thử:** Thiết kế kiểm thử (`design`)
- **Kỹ năng luyện:** review test scenario của người khác

> Tên trước đây là Scenario Inspector. Thư mục và `id` giữ nguyên là `scenario-inspector`. Đây là ý tưởng mới, không có trong 6 game của kế hoạch ban đầu.

## Cách chơi

Đồng nghiệp trình bày từng scenario và khẳng định không có lỗi. Mỗi scenario là một câu "Làm gì thành công/thất bại khi điều kiện", kèm chi tiết kết quả. Người chơi **Đồng ý** hoặc **Phản đối**. Requirement và các scenario đã review luôn nằm bên cạnh để đối chiếu.

Khi phản đối phải chọn đúng loại lỗi, rồi đưa bằng chứng:

| Loại lỗi | Bằng chứng |
|---|---|
| Trùng lặp | Chọn scenario bị trùng |
| Thiếu điều kiện | Chọn tất cả câu requirement có điều kiện bị thiếu. Chọn thiếu hoặc thừa đều sai |
| Sai nghiệp vụ | Chọn một câu requirement |
| Nằm ngoài requirement | Không cần, chọn đúng loại lỗi là được tính luôn |

Cuối mỗi cấp có một câu chốt: chọn đúng và đủ các rule chưa có scenario nào kiểm tra. Màn hình rộng hiện bộ scenario bên trái, câu hỏi bên phải và đứng yên khi cuộn, để đối chiếu. Chơi bằng chuột, cảm ứng, hoặc phím `Tab` và `Enter`.

## Thắng, thua và tính điểm

- **Mất 1 tim khi:** phản đối nhầm, chọn sai loại lỗi, sai bằng chứng, để lọt lỗi, hoặc sai câu chốt.
- **Qua một cấp khi:** hết cấp mà còn ít nhất 1 tim. Qua cấp trước mới mở cấp sau.
- **Thua khi:** hết tim.
- **Điểm một cấp:** đồng ý đúng 10, đúng loại lỗi 10, đúng bằng chứng 10, đúng câu chốt 20 (`PT`).
- **Điểm gửi cổng sau mỗi lượt chơi một cấp:** `score` là tổng kỷ lục của mọi cấp, `maxScore` là tổng điểm tối đa (hiện là 350). `passed` là `true` khi đã qua mọi cấp.
- **Khi là minigame trong hành trình:** chỉ chơi bài của đề, không có màn chọn cấp. Cổng đã hướng dẫn ở trang mở đầu nên vào thẳng phần review. Mỗi lượt gửi điểm của chính lượt đó, tối đa 130 ở cả hai đề, `passed` là `true` khi còn tim. Bộ scenario đã sửa được ghi lại bằng `SkillLab.note`.

## Các màn

| Màn | Nội dung | Trạng thái |
|---|---|---|
| 1 | Tập Sự, Đăng ký tài khoản: 5 scenario, 3 tim | Xong |
| 2 | Chính Thức, Mã giảm giá khi đặt hàng: 6 scenario, 3 tim | Xong |
| 3 | Trùm Review, Mượn sách thư viện: 7 scenario, 2 tim | Xong |
| Hành trình | Trùm Review, Nạp tiền điện thoại: 7 scenario, 3 tim | Xong |
| Hành trình | Trùm Review, Thanh toán hóa đơn điện: 7 scenario, 3 tim | Xong |

Trên cổng hiện chỉ chơi được bài trong hành trình. Ba cấp còn lại chơi bằng cách mở riêng `index.html` của game.

## Dữ liệu và file

- `data.js`:
  - `CASES`: các cấp. `req` là các câu requirement, `labels` (không bắt buộc) là các đoạn đã gắn nhãn ở ải 1 để tô màu requirement kèm chú thích, `sc` là các scenario. `R` bắt đầu bằng `S|` (thành công) hoặc `F|` (thất bại). `issue` là `null` nếu scenario đúng; nếu sai thì có `type`, `ev` (bằng chứng: số thứ tự câu requirement tính từ 0, `'s0'` là scenario đầu tiên, `'none'` là requirement không nhắc tới) và bản sửa `fixC`, `fixR`.
  - `why` của scenario: viết "câu 1", "câu 2 và 3" thì game tự hiện nguyên văn các câu requirement đó ở phần Căn cứ.
  - `final`: câu chốt. `ok` là các lựa chọn đúng, `notes` là giải thích cho từng lựa chọn.
  - `TYPES`: loại lỗi. `PT`: điểm. `LINES`: lời thoại.
- `topics/<đề>/scenario-inspector.js`: bài dùng trong hành trình, gồm `opp`, `open`, `sc` và `final` như một phần tử của `CASES`. Requirement và nhãn lấy từ `topic.js`, số tim và tên cấp đặt ở cuối `main.js`.
- Cách chơi ở trang mở đầu của cổng nằm trong `how` của `game.js`. Đổi luật hay con số thì sửa cả ở đó và ở `vIntro` trong `main.js`.
- `main.js`: luật chơi, giao diện và phần nối với cổng.
- `style.css`: giao diện. `fonts.css`: font nhúng dạng base64.
- Trạng thái lưu bằng `SkillLab.save`: `v` và các trường trong `SAVED` của `main.js`. Quan trọng nhất là `cleared` (cấp đã qua), `best` (kỷ lục từng cấp), `c` và `i` (cấp và scenario đang chơi), `hearts`, `score`, `log`. Thay hẳn bộ cấp thì tăng `SAVE_VERSION`, bài lưu và kỷ lục cũ sẽ bị bỏ.
- Thư viện ngoài: không. Font: Lexend và Dela Gothic One (SIL OFL 1.1).
