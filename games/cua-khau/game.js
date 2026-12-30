registerGame({
  id: 'cua-khau',
  title: 'Kiểm soát cửa khẩu',
  desc: 'Làm sĩ quan cửa khẩu: đọc hồ sơ và chỉ cho qua người mang đúng loại thông tin theo chỉ định.',
  stage: 'analysis',
  kind: 'Nhập vai',
  cover: 'assets/cover.svg',
  icon: '🛂',
  // Trang hướng dẫn riêng ở trang mở đầu của cổng, xem mục guide trong sdk/README.md. Đổi luật thì sửa cả ở đây.
  guide: {
    goal: 'Phân biệt được điều requirement nói rõ, ngầm hiểu và chưa rõ, để kịp hỏi lại BA/PO thay vì viết scenario theo suy đoán.',
    role: 'Bạn là sĩ quan cửa khẩu',
    task: 'Mỗi người khai một điều về requirement. Loại của điều đó là quốc tịch của họ.',
    steps: [
      { title: 'Xem chỉ định', text: 'Quốc tịch nào đang được vào. Cứ 6 người thì đổi một lần.' },
      { title: 'Đọc lời khai, đoán quốc tịch',
        kinds: [
          { name: 'Nói rõ', color: '#2459C4', text: 'Có viết trong requirement' },
          { name: 'Ngầm hiểu', color: '#6B3FA8', text: 'Không viết, nhưng ai cũng hiểu như nhau' },
          { name: 'Chưa rõ', color: '#F2933A', ink: '#1D2B33', text: 'Không viết, có nhiều cách làm, phải hỏi BA/PO' }
        ] },
      { title: 'Đóng dấu', text: 'Đúng quốc tịch thì Duyệt, còn lại thì Từ chối.' }
    ],
    warn: 'Người bạn cho nhập cư sai có thể là khủng bố!!!!',
    win: 'Quyết định đúng từ 13/18 người',
    lose: 'Duyệt nhầm 4 người, bom nổ'
  }
});
