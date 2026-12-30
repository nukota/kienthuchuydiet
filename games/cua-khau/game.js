registerGame({
  id: 'cua-khau',
  title: 'Kiểm soát cửa khẩu',
  desc: 'Làm sĩ quan cửa khẩu: đọc hồ sơ và chỉ cho qua người mang đúng loại thông tin theo lệnh cấp trên.',
  stage: 'analysis',
  kind: 'Nhập vai',
  cover: 'assets/cover.svg',
  icon: '🛂',
  // Trang hướng dẫn riêng ở trang mở đầu của cổng, xem mục guide trong sdk/README.md. Đổi luật thì sửa cả ở đây.
  guide: {
    goal: 'Phân biệt điều requirement nói rõ, ngầm hiểu và chưa rõ, để biết lúc nào phải hỏi lại BA/PO.',
    role: 'Bạn là sĩ quan, xét từng người xin nhập cảnh',
    // Câu trong says chỉ là ví dụ, không lấy từ data.js để khỏi lộ đáp án.
    steps: [
      { title: 'Nghe họ khai', says: 'Quên mật khẩu thì lấy lại qua email', text: 'Mỗi người khai một thông tin về requirement.' },
      { title: 'Đoán quốc tịch qua lời khai',
        kinds: [
          { name: 'Nói rõ', color: '#2459C4', text: 'Requirement có viết' },
          { name: 'Ngầm hiểu', color: '#6B3FA8', text: 'Không viết, nhưng ai cũng hiểu như nhau' },
          { name: 'Chưa rõ', color: '#F2933A', ink: '#1D2B33', text: 'Không viết, phải hỏi BA/PO' }
        ] },
      { title: 'Đóng dấu theo lệnh cấp trên',
        order: { title: 'Lệnh: chỉ cho vào', kind: { name: 'Nói rõ', color: '#2459C4' }, yes: ['Duyệt', 'Đúng quốc tịch này'], no: ['Từ chối', 'Quốc tịch khác'] },
        text: 'Xét xong 6 người, bạn sẽ nhận lệnh mới.' }
    ],
    warn: 'Người bạn cho nhập cư sai có thể là khủng bố!!!!',
    win: 'Quyết định đúng từ 13/18 người',
    lose: 'Duyệt nhầm 4 người, bom nổ'
  }
});
