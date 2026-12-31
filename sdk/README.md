# Quy ước giữa game và cổng

Đây là nguồn chính thức cho mọi quy ước kỹ thuật giữa game và cổng. Ví dụ chạy được: `games/_template/`.

## File bắt buộc trong `games/<ten-game>/`

| File | Vai trò |
|---|---|
| `game.js` | Khai báo game với cổng |
| `index.html` | Trang chạy game, phải nạp `../../sdk/sdk.js` trước code của game |
| `README.md` | Mô tả game cho người và AI |

Các file khác tùy người làm game. Game mẫu tách `data.js` (nội dung), `main.js` (luật chơi) và `style.css`. Ảnh và âm thanh nên để trong `assets/`.

## `game.js`

File này chạy ở trang cổng, không chạy trong game. Chỉ gọi `registerGame`, không viết code khác.

| Trường | Bắt buộc | Ý nghĩa |
|---|---|---|
| `id` | Có | Trùng tên thư mục |
| `title` | Có | Tên game |
| `desc` | Có | Một câu nói người chơi phải làm gì |
| `stage` | Có | Giai đoạn kiểm thử, là một `id` trong `shell/stages.js`, ví dụ `'design'` |
| `kind` | Không | Thể loại, ví dụ `'Platformer'` |
| `cover` | Không | Hình minh họa trên thẻ game ở trang chủ, là đường dẫn tính từ thư mục game, ví dụ `'assets/cover.svg'`. Nên dùng tỉ lệ 8:5, từ 640×400, không chứa chữ quan trọng |
| `icon` | Không | Một emoji, hiện thay hình minh họa khi game chưa có hình hoặc hình bị lỗi |
| `author` | Không | Người làm |
| `how` | Không | Cách chơi, hiện ở trang mở đầu khi game là minigame trong hành trình. Xem bên dưới |
| `guide` | Không | Thay cho `how`: trang mở đầu nêu mục tiêu học, vai trò, các bước, cảnh báo và thắng thua. Xem bên dưới |

`how` là một mảng, mỗi phần tử là một bước. Chỉ `title` là bắt buộc:

| Trường | Ý nghĩa |
|---|---|
| `title` | Tên bước, nói ngắn gọn phải làm gì |
| `text` | Một, hai câu giải thích |
| `sample` | Câu ví dụ: `{ words: [{ text, color, cut }], note }`. `cut: true` là chữ bị gạch, `note` là dòng nhỏ bên dưới |
| `kinds` | Các loại cần phân biệt: `[{ name, text, color, ink }]`. `color` là màu nền của tên, `ink` là màu chữ, mặc định trắng |

`guide` do `shell/opening/guide.js` vẽ, hiện có Cửa khẩu và Phiên tòa dùng. Màu và khung của từng game ở `shell/opening/themes.css`:

| Trường | Ý nghĩa |
|---|---|
| `goal` | Chơi để học được gì, hiện trên cùng |
| `role` | Người chơi đóng vai ai và làm việc gì, một câu |
| `steps` | Các bước chơi, mỗi bước một ô, nên có 3 bước: `{ title, text, says, kinds, order }`. Chỉ `title` là bắt buộc, `text` là dòng nhỏ dưới ô |
| `steps[].says` | Lời khai mẫu, hiện trong bong bóng trên hình minh họa. Hình của từng game khai báo ở `PICS` trong `shell/opening/guide.js` |
| `steps[].kinds` | Các loại cần phân biệt, giống `kinds` của `how` |
| `steps[].order` | Bảng lệnh và hai con dấu: `{ title, kind: { name, color, ink }, yes: [dấu, khi nào], no: [dấu, khi nào] }`. `kind` không bắt buộc |
| `warn` | Một câu cảnh báo nổi bật, không bắt buộc |
| `win`, `lose` | Khi nào thắng, khi nào thua |

## Lệnh SDK

### `SkillLab.ready(start, options)`

Gọi một lần khi trang game đã nạp xong. `start` chạy sau đó, không chạy ngay trong lời gọi, và nhận `{ player, save, lesson, notes, topic, content }`:

- `player`: tên người chơi, dạng chuỗi. Người dùng tự nhập, nên hiển thị bằng `textContent`.
- `save`: giá trị của lần gọi `SkillLab.save` gần nhất, hoặc `null`.
- `lesson`, `notes`, `topic`, `content`: chỉ dùng cho game trong hành trình, xem bên dưới. Ngoài hành trình, `notes` là `[]`, còn lại là `null`.

`options` không bắt buộc. `{ topic: true }` nghĩa là game luôn cần một đề: khi mở riêng game, SDK nạp đề đầu tiên trong `topics/registry.js`.

Nếu sau 5 giây game chưa gọi `ready`, cổng hiện cảnh báo.

### `SkillLab.save(state)`

Lưu bài chơi dở, ghi đè lần lưu trước. `state` phải chuyển được sang JSON, nên không chứa hàm hay phần tử HTML.

- Gọi ngay khi trạng thái đổi. Người chơi có thể thoát bất cứ lúc nào và game không được báo trước.
- Không gọi trong từng khung hình của vòng lặp. Với platformer, lưu khi qua checkpoint hoặc qua màn.
- `SkillLab.save(null)` xóa bài chơi dở. `finish` không tự xóa.

### `SkillLab.finish({ score, maxScore, passed })`

Ghi một lượt chơi vào trang Tiến độ và Leaderboard. Gọi đúng một lần khi mỗi lượt kết thúc, kể cả khi thua.

- `score`, `maxScore`: số, với `0 <= score <= maxScore` và `maxScore > 0`. Sai thì SDK báo lỗi.
- `passed`: `true` nếu qua, `false` nếu chưa.
- Game không có điểm: gửi `score` là 1 hoặc 0, `maxScore: 1`.
- Kỷ lục là lượt có tỉ lệ `score / maxScore` cao nhất. Leaderboard quy tỉ lệ này về thang 100, nên `maxScore` lớn hay nhỏ không làm game được cộng nhiều điểm hơn.

Lệnh này không đóng game. Game tự hiện màn hình kết thúc của mình.

### `SkillLab.exit()`

Đóng game và về bản đồ. Cổng luôn có sẵn nút quay lại, nên nút thoát trong game là tùy chọn.

## Game trong hành trình

Lộ trình khai báo ở `shell/route.js`, dùng chung cho mọi đề trong `topics/`. Khi mở game từ hành trình, `ready` nhận thêm:

- `lesson`: id của đề, ví dụ `'nap-tien'`.
- `topic`: phần chung của đề, là dữ liệu trong `topics/<đề>/topic.js`.
- `content`: phần riêng của game này, là dữ liệu trong `topics/<đề>/<ten-game>.js`. Cấu trúc do game quy định, ghi ở [topics/README.md](../topics/README.md).
- `notes`: mảng ghi chú của các ải trước, đã gộp theo `id`. Mảng có thể rỗng, game vẫn phải chơi được.

Đề thiếu file hoặc file bị lỗi thì SDK hiện lỗi trong khung chơi và không gọi `start`.

Minigame khi có `lesson` thì vào thẳng ván, không hiện trang hướng dẫn riêng, vì cổng đã hiện `how` hoặc `guide` ở trang mở đầu. Mở riêng game thì vẫn tự hướng dẫn.

Mỗi lượt gửi `finish` bằng điểm của chính lượt đó, không gửi điểm cộng dồn, để trang Tiến độ so được các lần làm.

### `SkillLab.note(items)`

Ghi lại đáp án của ải để ải sau dùng, không hiện cho người chơi, thay cho lần ghi trước của chính ải này. Các ải sau nhận lại qua `notes`.

- Gọi khi đã chấm xong, và gọi lại khi mở lại màn kết quả.
- Gọi `SkillLab.note(null)` khi bắt đầu lượt mới. Dữ liệu cũ vẫn giữ tới lần ghi sau.
- Ghi đáp án đúng, không ghi câu trả lời sai của người chơi.

| Trường | Ý nghĩa |
|---|---|
| `id` | Bắt buộc. Trùng `id` với ghi chú của ải trước thì các trường được gộp vào ghi chú đó |
| `text` | Nội dung của ý |
| `group` | Nhóm, ví dụ `'Điều kiện'` |
| `quote` | Đoạn nguyên văn trong requirement |
| `mark` | `'ok'`, `'wrong'` (làm sai) hoặc `'miss'` (bỏ sót) |
| `parent` | `id` của ý cha. Dùng khi ý này nói rõ thêm cho một ý của ải trước |
| `tag` | Thẻ của ý con, ví dụ `'Chưa rõ'` |
| `detail` | Lý do |
| `place` | Đối tượng mà ý thuộc về |

## Khi mở riêng game

Mở thẳng `games/<ten-game>/index.html` thì các lệnh vẫn chạy: tên người chơi là "Người chơi thử", bài chơi dở lưu riêng, còn `note`, `finish` và `exit` hiện thông báo ở góc màn hình. Không cần viết code riêng cho trường hợp này.

Thêm `?topic=<id đề>` vào địa chỉ, ví dụ `games/cho-ca/index.html?topic=hoa-don-dien`, để chơi thử một đề như trong hành trình. Bài chơi dở lưu riêng theo đề.

## Giới hạn

- Không đọc hay sửa trang cổng qua `window.parent` hoặc `window.top`.
- Không dùng `localStorage` hay `sessionStorage`. Mọi game chung một vùng lưu trữ nên có thể ghi đè nhau.
- Khung chơi co giãn theo cửa sổ, nên game cần tự vừa với kích thước đó.
