# Phiên tòa Scenario

- **Người làm:** chưa ghi
- **Thể loại:** nhập vai
- **Giai đoạn kiểm thử:** Thiết kế kiểm thử (`design`)
- **Kỹ năng luyện:** review test scenario của người khác

> Tên trước đây là Scenario Inspector, Review Test Scenario và Trùm Review. Thư mục và `id` giữ nguyên là `scenario-inspector`. Đây là ý tưởng mới, không có trong 6 game của kế hoạch ban đầu.

## Cách chơi

Người chơi là thẩm phán. Tác giả bộ scenario đứng ở bục khai, đọc từng scenario và khẳng định không có lỗi. Mỗi scenario là một câu "Làm gì thành công/thất bại khi điều kiện", kèm chi tiết kết quả. Người chơi **Chấp nhận** hoặc **Bác bỏ**. Bộ luật và các lời khai đã xét luôn nằm bên cạnh để đối chiếu.

| Trong game gọi là | Nghĩa là |
|---|---|
| Bộ luật, Điều 1, 2, 3 | Requirement và từng câu của nó |
| Lời khai | Một test scenario |
| Bác bỏ, nêu căn cứ | Phản đối, đưa bằng chứng |
| Uy tín | Số tim còn lại |
| Tuyên án | Câu chốt: rule nào chưa có scenario kiểm tra |

Khi bác bỏ phải chọn đúng loại lỗi, rồi nêu căn cứ:

| Loại lỗi | Căn cứ |
|---|---|
| Trùng lặp | Chọn lời khai bị trùng |
| Thiếu điều kiện | Chọn tất cả điều luật có điều kiện bị thiếu. Chọn thiếu hoặc thừa đều sai |
| Sai nghiệp vụ | Chọn một điều luật |
| Nằm ngoài requirement | Không cần, chọn đúng loại lỗi là được tính luôn |

Cuối mỗi cấp là phần tuyên án: chọn đúng và đủ các rule chưa có scenario nào kiểm tra. Màn hình rộng chia hai cột: bên trái là người khai, lời khai và các lựa chọn, bên phải là bộ luật và biên bản lời khai, đứng yên khi cuộn để đối chiếu. Màn hình hẹp dồn thành một cột. Chơi bằng chuột, cảm ứng, hoặc phím `Tab` và `Enter`.

Khi nêu căn cứ, người chơi bấm thẳng vào điều luật (hoặc lời khai cũ) ở cột bên cạnh.

## Thắng, thua và tính điểm

- **Mất 1 tim khi:** bác bỏ nhầm, chọn sai loại lỗi, sai căn cứ, để lọt lỗi, hoặc tuyên án sai.
- **Qua một cấp khi:** hết cấp mà còn ít nhất 1 tim. Qua cấp trước mới mở cấp sau.
- **Thua khi:** hết tim.
- **Điểm một cấp:** chấp nhận đúng 10, đúng loại lỗi 10, đúng căn cứ 10, tuyên án đúng 20 (`PT`).
- **Điểm gửi cổng sau mỗi lượt chơi một cấp:** `score` là tổng kỷ lục của mọi cấp, `maxScore` là tổng điểm tối đa (hiện là 350). `passed` là `true` khi đã qua mọi cấp.
- **Khi là minigame trong hành trình:** chỉ chơi bài của đề, không có màn chọn cấp. Cổng đã hướng dẫn ở trang mở đầu nên vào thẳng phần review. Mỗi lượt gửi điểm của chính lượt đó, tối đa 130 ở cả hai đề, `passed` là `true` khi còn tim. Bộ scenario đã sửa được ghi lại bằng `SkillLab.note`.

## Các màn

| Màn | Nội dung | Trạng thái |
|---|---|---|
| 1 | Sơ thẩm, Đăng ký tài khoản: 5 scenario, 3 tim | Xong |
| 2 | Phúc thẩm, Mã giảm giá khi đặt hàng: 6 scenario, 3 tim | Xong |
| 3 | Tối cao, Mượn sách thư viện: 7 scenario, 2 tim | Xong |
| Hành trình | Phiên tòa Scenario, Nạp tiền điện thoại: 7 scenario, 3 tim | Xong |
| Hành trình | Phiên tòa Scenario, Thanh toán hóa đơn điện: 7 scenario, 3 tim | Xong |

Trên cổng hiện chỉ chơi được bài trong hành trình. Ba cấp còn lại chơi bằng cách mở riêng `index.html` của game.

## Dữ liệu và file

- `data.js`:
  - `CASES`: các cấp. `req` là các câu requirement, `labels` (không bắt buộc) là các đoạn đã gắn nhãn ở ải 1 để tô màu requirement kèm chú thích, `sc` là các scenario. `R` bắt đầu bằng `S|` (thành công) hoặc `F|` (thất bại). `issue` là `null` nếu scenario đúng; nếu sai thì có `type`, `ev` (bằng chứng: số thứ tự câu requirement tính từ 0, `'s0'` là scenario đầu tiên, `'none'` là requirement không nhắc tới) và bản sửa `fixC`, `fixR`.
  - `why` của scenario: viết "câu 1", "câu 2 và 3" thì game tự hiện nguyên văn các câu requirement đó ở phần Căn cứ.
  - `final`: câu chốt. `ok` là các lựa chọn đúng, `notes` là giải thích cho từng lựa chọn.
  - `TYPES`: loại lỗi. `PT`: điểm. `LINES`: lời thoại.
- `topics/<đề>/scenario-inspector.js`: bài dùng trong hành trình, gồm `opp`, `open`, `sc` và `final` như một phần tử của `CASES`. Requirement và nhãn lấy từ `topic.js`, số tim và tên cấp đặt ở cuối `main.js`.
- Cách chơi ở trang mở đầu của cổng nằm trong `guide` của `game.js`. Đổi luật hay con số thì sửa cả ở đó và ở `vIntro` trong `main.js`.
- `main.js`: luật chơi, giao diện và phần nối với cổng.
- `scene.js`: hình vẽ SVG: phòng xử, người khai, búa, cán cân và biểu tượng. Ngoại hình chọn theo emoji đầu tiên của `opp` (`LOOKS`), nét mặt đi theo số lỗi đã bị bắt (`moodOf`). Emoji thứ hai của `opp` không còn dùng.
- `style.css`: giao diện phiên tòa (nền kem, gỗ nâu, xanh rêu), cùng bảng màu với tranh ở trang mở đầu. `fonts.css`, `court-font.css`: font nhúng dạng base64.
- `main.js` tự đổi "câu N" thành "Điều N" và "scenario N" thành "lời khai N" khi hiển thị, nên `data.js` và `topics/` cứ viết "câu", "scenario".
- Trạng thái lưu bằng `SkillLab.save`: `v` và các trường trong `SAVED` của `main.js`. Quan trọng nhất là `cleared` (cấp đã qua), `best` (kỷ lục từng cấp), `c` và `i` (cấp và scenario đang chơi), `hearts`, `score`, `log`. Thay hẳn bộ cấp thì tăng `SAVE_VERSION`, bài lưu và kỷ lục cũ sẽ bị bỏ.
- Thư viện ngoài: không. Font: Lexend và Lora 700 (gói `@fontsource/lora` 6.0.2), đều theo SIL OFL 1.1.
