# Đề bài

Mỗi đề là một thư mục trong `topics/`. Mọi đề dùng chung lộ trình (`shell/route.js`) và 6 game, chỉ khác nội dung.

## Thêm một đề

1. Chép `topics/nap-tien/` thành `topics/<ten-de>/`. Tên viết thường, không dấu, nối bằng gạch ngang.
2. Sửa `topic.js`: đặt `id` trùng tên thư mục, rồi thay nội dung.
3. Thay nội dung của 6 file còn lại. Tên file trùng tên thư mục của game.
4. Thêm `'<ten-de>',` vào `topics/registry.js`.
5. Chơi thử cả 6 game của đề từ trang chủ. Muốn thử nhanh một game thì mở `games/<game>/index.html?topic=<ten-de>`.

Không cần sửa code của game, lộ trình hay cổng. Thiếu `topic.js` thì trang chủ báo tên đề và lý do. Thiếu file của một game thì game đó hiện lỗi khi mở, không lấy đề khác thay thế.

Đã có người chơi thì không đổi `id` của đề, vì tiến độ lưu theo `id`.

## `topic.js`: phần chung

| Trường | Ý nghĩa |
|---|---|
| `id`, `title` | Mã và tên đề |
| `story` | Câu mở đầu ở trang bản đồ, phần còn lại của bối cảnh nằm trong `shell/route.js` |
| `requirement` | Mảng, mỗi phần tử là một câu. Trùm Review dẫn chứng theo số thứ tự câu |
| `labels` | Đáp án gắn nhãn: `[id, nhãn, đoạn nguyên văn]` |
| `more` | Phần BA/PO trả lời thêm, dùng từ ải Mindmap: `text` và `labels` là đoạn bổ sung đã gắn nhãn, `answers` là các cặp hỏi đáp, `example` là một điều chưa rõ, viết thành câu hỏi |
| `mindmap` | Mindmap đúng: `goal`, `objects` (`id`, `name`) và `cards` (`id`, `object`, `text`) |

- Nhãn là một trong 6 nhãn ở `games/gan-nhan/data.js`. Đề nên có đủ cả 6.
- Đoạn nguyên văn phải có trong requirement (của `more` thì trong `more.text`), nằm gọn trong một câu và không chồng lên nhau. Trùng nhiều chỗ thì lấy chỗ đầu tiên.
- `id` của thẻ trong `mindmap.cards` phải có trong `labels` hoặc `more.labels`. Nhãn và đoạn nguyên văn của thẻ lấy từ đó.

## File riêng của từng game

Mỗi file chỉ gọi `registerContent({...})`.

| File | Nội dung | Phải khớp với |
|---|---|---|
| `gan-nhan.js` | `answers`: tên gọn (`text`) và lý do (`why`) của từng đoạn | Đủ mọi `id` trong `labels` |
| `cua-khau.js` | `statements`: 18 mệnh đề, đúng 6 mệnh đề mỗi loại | `about` là `id` trong `labels`. Các mệnh đề Chưa rõ được trả lời trong `more` |
| `ve-mindmap.js` | `cards`: lý do (`why`) và các chỗ khác cũng đúng (`also`) | Đủ mọi `id` trong `mindmap.cards` |
| `viet-scenario.js` | `actions`, `results`, `molds`, `conditions` | `card` và khóa của `molds` là `id` trong `mindmap.cards`. Thẻ nào không phải Hành vi người dùng hay Hành vi hệ thống cũng cần một mục trong `molds` và ít nhất một điều kiện `need`. `forms` chỉ dùng các mảnh có trong `molds` |
| `cho-ca.js` | `ca`: 6 cá thường rồi tới 1 cá hiếm | `ghi` là `id` trong `conditions` |
| `scenario-inspector.js` | `opp`, `open`, `sc`, `final` | `ev` là số thứ tự câu trong `requirement`, tính từ 0 |

Cửa khẩu, Chợ cá và Trùm Review chỉ hiện requirement gốc, nên nội dung của ba game này không dùng điều chỉ có trong `more`. Riêng mệnh đề Chưa rõ của Cửa khẩu thì hỏi đúng những điều đó.

Ý nghĩa chi tiết của từng trường nằm trong `README.md` của game, riêng Chợ cá thì ở đầu `games/cho-ca/data.js`.
