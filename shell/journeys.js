// Hành trình trên trang chủ: một đề đi qua các ải chính theo thứ tự, kèm các minigame tùy chọn.
// Mỗi mục trong gates mở một game trong games/, cổng truyền id của hành trình cho game qua trường lesson (xem sdk/README.md).
// mini: true là minigame, không chặn ải nào. Đặt ngay sau ải mà nó luyện thêm.
// intro (trong gates): đoạn giới thiệu ở trang mở đầu của minigame, nói nó luyện gì và vì sao đáng chơi, viết liền mạch, không đặt câu hỏi.
// Cách chơi ở cùng trang đó lấy từ trường how trong game.js của game. Tranh nền là shell/opening/<game>.svg.
// fit: true thì ở trang mở đầu chỉ phần cách chơi cuộn, tên game và hàng nút đứng yên. Không ghi thì cả thẻ cuộn.
// color: màu của minigame trên thanh lộ trình, lấy theo tranh của game. Chọn màu sáng để đọc được trên nền xanh đậm.
// after: ải chính phải đạt thì minigame và con đường tới nó mới hiện ra trên bản đồ và thanh lộ trình. Không ghi thì minigame hiện từ đầu.
// road là đường đi vẽ trên bản đồ, gồm hai path SVG: [theo khung 1200x580 của map.svg, theo khung 100x1125 của map-tall.svg].
// road của hành trình là đường chính. road của minigame là nhánh rẽ, bắt đầu từ một điểm nằm trên đường chính.
// spot là vị trí trên bản đồ: [% ngang, % dọc] theo map.svg và [% ngang, px dọc] theo map-tall.svg cho màn hình hẹp.
// story là bối cảnh: title và intro ở đầu trang chủ, door là đích cuối đường, done hiện khi đủ chìa.
// key: tên chìa khóa nhận được khi đạt ải chính đó (passed).
// bridge (trong gates): thông báo trước khi vào ải, tùy người chơi đã chơi xong minigame bridge.game hay chưa.
//   before: chưa chơi, có nút mời chơi. after: đã chơi. answers: [câu hỏi, câu trả lời của BA/PO], phải khớp với more trong data.js của ải.
window.JOURNEYS = [
  {
    id: 'nap-tien',
    title: 'Nạp tiền điện thoại',
    road: ['M-20 300C60 300 80 190 168 190S340 155 492 155 680 190 816 190 960 158 1092 158', 'M27 -10V70C27 150 20 210 27 290S20 430 27 510 34 845 27 965'],
    story: {
      title: 'Mở khóa phòng test',
      intro: 'Tính năng Nạp tiền vừa được giao cho bạn. Muốn vào phòng test thì phải biết cần test những gì. Đạt từ 70% mỗi ải để lấy đủ 3 chìa khóa mở cửa. Qua ải, bản đồ còn hé lộ minigame để luyện thêm, chơi hay không tùy bạn.',
      done: 'Đủ 3 chìa khóa rồi, mời vào phòng test!',
      door: { title: 'Phòng test', spot: [91, 24, 27, 965] }
    },
    gates: [
      { game: 'gan-nhan', title: 'Gắn nhãn', skill: 'Phân tích requirement', key: 'Hiểu đề', spot: [14, 29, 27, 70] },
      { game: 'cua-khau', mini: true, after: 'gan-nhan', title: 'Cửa khẩu', skill: 'Phân loại thông tin',
        color: '#FFB07A',
        road: ['M336 166C300 230 372 280 336 350', 'M24 180C45 165 75 160 75 200'],
        intro: 'Requirement nào cũng có điều nói rõ, điều ngầm hiểu và điều còn bỏ ngỏ. Chỉ cần tưởng nhầm một điều chưa rõ là đã rõ, bạn sẽ viết scenario theo suy đoán. Một ca trực ở cửa khẩu giúp bạn luyện con mắt tách bạch ba loại thông tin ấy, để kịp hỏi BA/PO và dựng mindmap trên nền thật chắc.', spot: [28, 66, 75, 190] },
      { game: 've-mindmap', title: 'Mindmap', skill: 'Hệ thống hóa nghiệp vụ', key: 'Sắp xếp', spot: [41, 23, 27, 290],
        bridge: {
          game: 'cua-khau',
          before: {
            title: 'Khoan, requirement này chưa đầy đủ!',
            text: 'Bạn gắn nhãn xong rồi, nhưng requirement vẫn còn 6 điều chưa nói rõ. Ví dụ: hạn mức 2.000.000đ mỗi ngày tính theo người nạp, hay theo số điện thoại được nạp? Vào Cửa khẩu một ca trực để tự tìm ra những chỗ như vậy.',
            note: 'Không chơi cũng không sao, bạn sẽ nhận bản requirement đã bổ sung và gắn nhãn đầy đủ.',
            play: 'Chơi Cửa khẩu', go: 'Bỏ qua, nhận bản đầy đủ'
          },
          after: {
            title: 'Đã tìm ra những điều chưa rõ!',
            text: 'Các điều chưa rõ bạn gặp ở Cửa khẩu đã được BA/PO trả lời. 6 câu trả lời dưới đây đã được thêm vào requirement, bạn sẽ thấy bản đầy đủ có gắn nhãn ở ải Mindmap.',
            go: 'Vào ải Mindmap'
          },
          answers: [
            ['Hạn mức 2.000.000đ tính theo ai?', 'Tính theo người nạp'],
            ['Hạn mức ngày được tính lại lúc nào?', 'Tính lại từ 0 giờ mỗi ngày'],
            ['Thuê bao trả sau có nạp được không?', 'Được, cả thuê bao trả trước và trả sau'],
            ['Chọn sai nhà mạng thì xử lý thế nào?', 'Hệ thống tự đổi cho đúng với số điện thoại đã nhập'],
            ['Số dư không đủ thì hệ thống phản hồi thế nào?', 'Gợi ý nạp thêm tiền vào ví'],
            ['Thông báo nạp thành công gửi qua đâu?', 'Qua SMS']
          ]
        } },
      { game: 'viet-scenario', title: 'Viết scenario', skill: 'Viết test scenario', key: 'Kịch bản', spot: [68, 29, 27, 510] },
      { game: 'cho-ca', mini: true, after: 'viet-scenario', title: 'Chợ cá', skill: 'Rút gọn scenario',
        color: '#7FE0DA', fit: true,
        road: ['M955 174V290C955 345 890 345 828 372', 'M32 700C45 700 75 695 75 723'],
        intro: 'Câu scenario dài dòng thì người đọc dễ hiểu sai, mà cắt quá tay lại mất luôn điều cần kiểm tra. Ở chợ cá, bỏ được một từ thừa là bớt được một ngàn, nên bạn sẽ quen tay gọt câu thật gọn mà vẫn giữ đủ hành động, kết quả và điều kiện.', spot: [69, 71, 75, 735] },
      { game: 'scenario-inspector', mini: true, after: 'viet-scenario', title: 'Trùm Review', skill: 'Review scenario',
        color: '#FFD25E', fit: true,
        road: ['M955 174V290C955 345 1020 345 1080 372', 'M32 805C32 870 75 855 75 935'],
        intro: 'Viết xong một bộ scenario chưa chắc nó đã đúng và đủ. Ở đây bạn ngồi ghế người review, vạch ra chỗ trùng lặp, thiếu điều kiện, sai nghiệp vụ hay nằm ngoài requirement trước khi đem đi test. Luyện được con mắt này, bạn cũng tự bắt được lỗi trong bộ scenario của chính mình.', spot: [90, 71, 75, 965] }
    ]
  }
];
