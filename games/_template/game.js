// Thông tin hiện trên cổng. File này chạy ở trang cổng, nên chỉ gọi registerGame, không viết gì khác.
registerGame({
  id: '_template',                  // bắt buộc, trùng tên thư mục
  title: 'Tên game',                // bắt buộc
  desc: 'Một câu nói người chơi phải làm gì.', // bắt buộc
  stage: 'analysis',                // bắt buộc: giai đoạn trong lộ trình, chọn id trong shell/stages.js
  kind: 'Kéo thả',                  // tùy chọn: thể loại
  // cover: 'assets/cover.svg',     // tùy chọn: hình minh họa tỉ lệ 8:5, bỏ // khi đã có file
  icon: '🎮',                       // tùy chọn: một emoji
  author: 'Tên người làm'           // tùy chọn
  // how: [{ title: 'Tên bước', text: 'Giải thích.' }] // minigame trong hành trình: cách chơi ở trang mở đầu, hoặc dùng guide để nêu cả mục tiêu học, xem sdk/README.md
});
