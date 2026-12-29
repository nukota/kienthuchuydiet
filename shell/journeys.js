// Hành trình trên trang chủ: một đề đi qua các ải chính theo thứ tự, kèm các minigame tùy chọn.
// Mỗi mục trong gates mở một game trong games/, cổng truyền id của hành trình cho game qua trường lesson (xem sdk/README.md).
// mini: true là minigame, không chặn ải nào. Đặt ngay sau ải mà nó luyện thêm.
// helps, why: màn giới thiệu của minigame, nói nó luyện gì và vì sao đáng chơi. Tranh nền là shell/opening/<game>.svg.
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
      door: { title: 'Phòng test', spot: [91, 24, 27, 740] }
    },
    gates: [
      { game: 'gan-nhan', title: 'Gắn nhãn', skill: 'Phân tích requirement', key: 'Hiểu đề', spot: [14, 29, 27, 70] },
      { game: 'cua-khau', mini: true, title: 'Cửa khẩu', skill: 'Phân loại thông tin',
        color: '#FFB07A',
        helps: 'Phân biệt điều requirement nói rõ, điều ngầm hiểu và điều còn chưa rõ.',
        why: 'Tưởng một điều đã rõ trong khi chưa rõ thì bạn sẽ viết scenario theo suy đoán. Nhận ra sớm thì kịp hỏi BA/PO trước khi dựng mindmap.', spot: [28, 66, 75, 190] },
      { game: 've-mindmap', title: 'Mindmap', skill: 'Hệ thống hóa nghiệp vụ', key: 'Sắp xếp', spot: [41, 23, 27, 290] },
      { game: 'viet-scenario', title: 'Viết scenario', skill: 'Viết test scenario', key: 'Kịch bản', spot: [68, 29, 27, 510] },
      { game: 'cho-ca', mini: true, after: 'viet-scenario', title: 'Chợ cá', skill: 'Rút gọn scenario',
        color: '#7FE0DA',
        helps: 'Bỏ từ thừa trong câu scenario mà vẫn đủ hành động, kết quả và điều kiện.',
        why: 'Câu dài dòng thì người đọc dễ hiểu sai. Cắt quá tay thì mất luôn điều cần kiểm tra.', spot: [58, 71, 75, 570] },
      { game: 'scenario-inspector', mini: true, title: 'Trùm Review', skill: 'Review scenario',
        color: '#FFD25E',
        helps: 'Soát lỗi một bộ scenario: trùng lặp, thiếu điều kiện, sai nghiệp vụ, nằm ngoài requirement.',
        why: 'Viết xong chưa chắc đã đúng và đủ. Biết soát lại thì bắt được chỗ sai, chỗ thiếu trước khi đem đi test.', spot: [80, 71, 75, 780] }
    ]
  }
];
