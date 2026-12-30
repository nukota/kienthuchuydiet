// Hành trình trên trang chủ: một đề đi qua các ải chính theo thứ tự, kèm các minigame tùy chọn.
// Mỗi mục trong gates mở một game trong games/, cổng truyền id của hành trình cho game qua trường lesson (xem sdk/README.md).
// mini: true là minigame, không chặn ải nào. Đặt ngay sau ải mà nó luyện thêm.
// intro (trong gates): đoạn giới thiệu ở trang mở đầu của minigame, nói nó luyện gì và vì sao đáng chơi, viết liền mạch, không đặt câu hỏi.
// Cách chơi ở cùng trang đó lấy từ trường how trong game.js của game. Tranh nền là shell/opening/<game>.svg.
// fit: true thì ở trang mở đầu chỉ phần cách chơi cuộn, tên game và hàng nút đứng yên. Không ghi thì cả thẻ cuộn.
// color: màu của minigame trên thanh lộ trình, lấy theo tranh của game. Chọn màu sáng để đọc được trên nền xanh đậm.
// after: ải chính phải đạt thì minigame mới mở. Không ghi thì minigame mở từ đầu.
// spot là vị trí trên bản đồ: [% ngang, % dọc] theo map.svg và [% ngang, px dọc] theo map-tall.svg cho màn hình hẹp.
// story là bối cảnh: title và intro ở đầu trang chủ, door là đích cuối đường, done hiện khi đủ chìa.
// key: tên chìa khóa nhận được khi đạt ải chính đó (passed).
window.JOURNEYS = [
  {
    id: 'nap-tien',
    title: 'Nạp tiền điện thoại',
    story: {
      title: 'Mở khóa phòng test',
      intro: 'Tính năng Nạp tiền vừa được giao cho bạn. Muốn vào phòng test thì phải biết cần test những gì. Đạt từ 70% mỗi ải để lấy đủ 3 chìa khóa mở cửa. Minigame để luyện thêm, chơi hay không tùy bạn.',
      done: 'Đủ 3 chìa khóa rồi, mời vào phòng test!',
      door: { title: 'Phòng test', spot: [91, 24, 27, 965] }
    },
    gates: [
      { game: 'gan-nhan', title: 'Gắn nhãn', skill: 'Phân tích requirement', key: 'Hiểu đề', spot: [14, 29, 27, 70] },
      { game: 'cua-khau', mini: true, title: 'Cửa khẩu', skill: 'Phân loại thông tin',
        color: '#FFB07A',
        intro: 'Requirement nào cũng có điều nói rõ, điều ngầm hiểu và điều còn bỏ ngỏ. Chỉ cần tưởng nhầm một điều chưa rõ là đã rõ, bạn sẽ viết scenario theo suy đoán. Một ca trực ở cửa khẩu giúp bạn luyện con mắt tách bạch ba loại thông tin ấy, để kịp hỏi BA/PO và dựng mindmap trên nền thật chắc.', spot: [28, 66, 75, 190] },
      { game: 've-mindmap', title: 'Mindmap', skill: 'Hệ thống hóa nghiệp vụ', key: 'Sắp xếp', spot: [41, 23, 27, 290] },
      { game: 'viet-scenario', title: 'Viết scenario', skill: 'Viết test scenario', key: 'Kịch bản', spot: [68, 29, 27, 510] },
      { game: 'cho-ca', mini: true, after: 'viet-scenario', title: 'Chợ cá', skill: 'Rút gọn scenario',
        color: '#7FE0DA', fit: true,
        intro: 'Câu scenario dài dòng thì người đọc dễ hiểu sai, mà cắt quá tay lại mất luôn điều cần kiểm tra. Ở chợ cá, bỏ được một từ thừa là bớt được một ngàn, nên bạn sẽ quen tay gọt câu thật gọn mà vẫn giữ đủ hành động, kết quả và điều kiện.', spot: [69, 71, 75, 735] },
      { game: 'scenario-inspector', mini: true, title: 'Trùm Review', skill: 'Review scenario',
        color: '#FFD25E', fit: true,
        intro: 'Viết xong một bộ scenario chưa chắc nó đã đúng và đủ. Ở đây bạn ngồi ghế người review, vạch ra chỗ trùng lặp, thiếu điều kiện, sai nghiệp vụ hay nằm ngoài requirement trước khi đem đi test. Luyện được con mắt này, bạn cũng tự bắt được lỗi trong bộ scenario của chính mình.', spot: [90, 71, 75, 965] }
    ]
  }
];
