# QC SkillLab: cổng mini-game

Cổng chứa nhiều mini-game luyện kỹ năng kiểm thử, nối thành một hành trình từ đọc requirement tới bộ test scenario. Mỗi game là một trang web nhỏ nằm trọn trong thư mục riêng, nên nhiều người làm song song mà không đụng code của nhau.

Đây là prototype: dữ liệu hardcode, không backend, không đăng nhập, không bước build. Danh sách game hiện có nằm trong `games/registry.js`.

## Chạy thử

Mở `index.html` bằng trình duyệt. Không cần cài gì.

Nếu game dùng `import` hoặc `fetch` file trong máy, trình duyệt sẽ chặn khi mở trực tiếp. Khi đó chạy `npx serve` trong thư mục này rồi mở địa chỉ được in ra.

## Cấu trúc

```
skilllab/
├── index.html          Trang cổng
├── shell/              Code của cổng: bản đồ, khung chơi, tiến độ, leaderboard
│   ├── route.js        Lộ trình chung của mọi đề: các ải và bối cảnh
│   ├── map/            Phong cảnh bản đồ và các cổng ải, đường đi khai báo ở route.js
│   ├── reveal.js       Hiệu ứng hé lộ minigame trên bản đồ và thanh lộ trình
│   ├── stages.js       Các giai đoạn kiểm thử
│   ├── fonts.css       Font chữ Dela Gothic One và Lexend, nhúng sẵn
│   ├── hero.svg        Hình ở màn hình nhập tên
│   ├── covers.js       Danh sách hình minh họa cổng vẽ sẵn
│   ├── opening/        Tranh nền và khung theo chủ đề của trang mở đầu minigame
│   └── covers/         Các hình đó, mỗi game một file SVG
├── sdk/
│   ├── sdk.js          Cầu nối giữa game và cổng
│   └── README.md       Quy ước giữa game và cổng
├── topics/
│   ├── registry.js     Danh sách đề
│   ├── README.md       Cách thêm đề
│   └── <ten-de>/       Mỗi đề một thư mục: topic.js và nội dung cho từng game
├── games/
│   ├── registry.js     Danh sách game hiện trên cổng
│   ├── _template/      Game mẫu, copy để bắt đầu
│   └── <ten-game>/     Mỗi game một thư mục
├── README.md           File này
├── AGENTS.md           Quy tắc cho AI viết code
└── CLAUDE.md           Trỏ Claude Code tới AGENTS.md
```

Cổng mở game trong `iframe`. CSS, biến và vòng lặp của game không ảnh hưởng cổng hay game khác, và dừng hẳn khi người chơi thoát.

## Hành trình

Trang chủ là danh sách đề. Chọn một đề thì vào bản đồ hành trình của đề đó: 3 ải chính, từ đọc requirement tới bộ test scenario, kèm 3 minigame tùy chọn. Mọi đề đi cùng một lộ trình, khai báo trong `shell/route.js`. Nội dung đề nằm trong `topics/`. Chìa khóa, ải đã mở và tiến độ tính riêng theo từng đề.

Hiện có 2 đề: Nạp tiền điện thoại (`nap-tien`) và Thanh toán hóa đơn điện (`hoa-don-dien`).

Bối cảnh: người chơi được giao tính năng của đề và thu thập đủ 3 chìa khóa. Cánh cửa cuối bản đồ ghi "Sắp ra mắt" và luôn đóng vì chặng sau chưa có. Đạt từ 70% ở mỗi ải chính được một chìa, chưa đạt thì làm lại bao nhiêu lần cũng được. Bối cảnh chỉ nằm ở trang bản đồ (`story` và `key`), không ảnh hưởng luật chơi hay điểm. Minigame không cho chìa.

| Phần | Kỹ năng | Game |
|---|---|---|
| Ải 1. Gắn nhãn | Phân tích requirement | `gan-nhan` |
| Ải 2. Mindmap | Hệ thống hóa nghiệp vụ | `ve-mindmap` |
| Ải 3. Viết scenario | Viết test scenario | `viet-scenario` |
| Minigame Cửa khẩu | Phân loại thông tin | `cua-khau` |
| Minigame Chợ cá | Rút gọn scenario | `cho-ca` |
| Minigame Phiên tòa | Review scenario | `scenario-inspector` |

- Phải đạt ải chính trước (từ 70%, game gửi `passed`) thì ải chính sau mới mở. Ải đã từng chơi thì không khóa lại. Minigame không chặn ải nào.
- Lúc mới vào, bản đồ và thanh lộ trình chỉ có 3 ải chính. Minigame và con đường tới nó ẩn hẳn cho tới khi đạt ải ghi ở `after` trong `shell/route.js`: đạt ải 1 thì hiện Cửa khẩu, đạt ải 3 thì hiện Chợ cá và Phiên tòa. Minigame đã từng chơi thì luôn hiện.
- Lần đầu về bản đồ sau khi đạt ải, bản đồ chạy hiệu ứng hé lộ một lần cho mỗi người chơi (`shell/reveal.js`), rời trang giữa chừng thì lần sau chạy lại. Máy đặt chế độ giảm chuyển động thì minigame hiện ngay, không có hiệu ứng. Trên thanh lộ trình, hiệu ứng chạy ngay khi đạt ải: game và các mốc khác tối đi, mốc minigame bật ra kèm bảng nhỏ dẫn vào chơi (tự ẩn sau 8 giây).
- Ải sau dùng lại kết quả ải trước: requirement đã gắn nhãn hiện ở ải 2 và 3, mindmap là khung để viết scenario.
- Trước ải Mindmap, cổng hiện một thông báo (`bridge` trong `shell/route.js`, câu hỏi và câu trả lời ở `more` trong `topic.js` của đề). Chưa chơi Cửa khẩu thì báo requirement còn điều chưa rõ và mời chơi. Đã chơi tới kết quả thì báo các điều chưa rõ đã được BA/PO trả lời. Cả hai trường hợp, ải 2 và 3 đều dùng cùng một bản requirement đầy đủ. Mỗi bản thông báo hiện một lần.
- Thanh trên cùng khi chơi hiện cả lộ trình, ải chính có số, chữ trắng và gạch chân dày, minigame là mốc nhỏ có chữ theo màu của game (`color` trong `shell/route.js`) và gạch chân mỏng. Nút Tiếp đi tới bước kế, kể cả minigame.
- Minigame mở đầu bằng một trang của cổng, gồm đoạn giới thiệu và cách chơi. Đây là phần không bắt buộc nên có nút bỏ qua. Minigame có `fit: true` trong `shell/route.js` thì thẻ nằm trọn trong màn hình và chỉ danh sách cách chơi cuộn, màn hình hẹp hoặc thấp thì đoạn giới thiệu cuộn cùng, còn tên game và hàng nút luôn đứng yên. Không ghi `fit` thì cả thẻ cuộn, chỉ hàng nút được ghim. Bấm chơi là vào thẳng ván, game không hiện thêm trang hướng dẫn. Đoạn giới thiệu ở `intro` trong `shell/route.js`, cách chơi ở `how` trong `game.js` của game, tranh nền ở `shell/opening/<ten-game>.svg`, khung thẻ theo chủ đề ở `shell/opening/themes.css` (game chưa có chủ đề thì dùng khung trắng chung).
- Mỗi lượt được lưu riêng. Trang Tiến độ cho thấy các lần làm và gợi ý kỹ năng nên luyện thêm khi lần mới nhất dưới 70%.
- Riêng Cửa khẩu và Phiên tòa, trang mở đầu nêu mục tiêu học trước, rồi mới tới cách chơi kể bằng 3 ô hình: `guide` trong `game.js` của game, vẽ bằng `shell/opening/guide.js` và `guide.css`.
- Số sao trên bản đồ theo lượt tốt nhất: từ 90% được 3 sao, từ 70% hoặc đã qua được 2 sao, còn lại 1 sao.
- Mỗi ải ghi lại đáp án đúng bằng `SkillLab.note`, kể cả chỗ người học làm sai, để lỗi ở ải trước không kéo sang ải sau. Phần này chỉ để ải sau dùng, không có màn hình riêng.

Game có trong `games/registry.js` mà không thuộc lộ trình thì nằm ở mục "Luyện thêm". Mục này tự ẩn khi không có game nào. Game không có trong danh sách đó thì bị ẩn, code vẫn giữ.

Mỗi game thuộc một giai đoạn trong `shell/stages.js`: `analysis` (Phân tích yêu cầu) hoặc `design` (Thiết kế kiểm thử). Giai đoạn quyết định màu của thẻ game. Hình trên thẻ lấy từ trường `cover` trong `game.js`, không có thì lấy trong `shell/covers/`, vẫn không có thì hiện `icon`.

## Leaderboard

- Mỗi ải và mỗi bài lẻ được tính điểm riêng. Điểm là tỉ lệ `score / maxScore` của lượt tốt nhất, quy về thang 100. Điểm tổng cộng tất cả lại.
- Game không cần viết thêm code, chỉ cần gọi `SkillLab.finish`.
- Điểm lưu trong từng trình duyệt, nên bảng chỉ so được những người chơi trên cùng một máy và cùng trình duyệt. Xếp hạng giữa nhiều máy cần có backend.

## Thêm một đề

Thêm một thư mục trong `topics/` và một dòng trong `topics/registry.js`, không cần sửa code. Các bước và cấu trúc dữ liệu: xem [topics/README.md](topics/README.md).

## Thêm một game

1. Copy `games/_template/` thành `games/<ten-game>/`. Tên thư mục viết thường, không dấu, nối bằng gạch ngang, ví dụ `keo-tha-bug`.
2. Điền `README.md` trong thư mục đó: cách chơi, cách tính điểm, các màn.
3. Sửa `game.js`: đặt `id` trùng tên thư mục, điền `title`, `desc` và chọn `stage` trong `shell/stages.js`. Nên thêm hình minh họa bằng trường `cover`.
4. Thêm `'<ten-game>',` vào `games/registry.js`.
5. Game nằm trong hành trình thì thêm vào `gates` trong `shell/route.js`, thêm file `<ten-game>.js` vào mọi đề trong `topics/`, và đọc phần "Game trong hành trình" của quy ước.
6. Viết game trong thư mục của mình. Dùng công nghệ nào cũng được, miễn theo [quy ước với cổng](sdk/README.md).

Nếu khai báo sai, trang chủ của cổng hiện tên game và lý do. Các game khác vẫn chạy bình thường.

## Quy tắc khi làm chung

- **Chỉ sửa trong thư mục game của mình.** Ngoại lệ duy nhất là thêm một dòng vào `games/registry.js`.
- **Không dùng code của game khác.** Cần thì copy sang thư mục mình.
- **Muốn đổi `shell/` hoặc `sdk/`:** báo cả nhóm trước, vì thay đổi ở đây ảnh hưởng mọi game.

## Trước khi báo xong

- [ ] Mở riêng `games/<ten-game>/index.html` thì chơi được.
- [ ] Mở từ cổng thì chơi được, chơi xong có kết quả ở trang Tiến độ và Leaderboard.
- [ ] Đang chơi dở, thoát ra rồi vào lại thì chơi tiếp được.
- [ ] Console của trình duyệt không có lỗi.
- [ ] `README.md` của game khớp với game hiện tại.
