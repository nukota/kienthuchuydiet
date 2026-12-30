registerGame({
  id: 'cua-khau',
  title: 'Kiểm soát cửa khẩu',
  desc: 'Làm sĩ quan cửa khẩu: đọc hồ sơ và chỉ cho qua người mang đúng loại thông tin theo chỉ định.',
  stage: 'analysis',
  kind: 'Nhập vai',
  cover: 'assets/cover.svg',
  icon: '🛂',
  how: [
    { title: 'Suy ra quốc tịch của từng người',
      text: 'Mỗi người tị nạn mang một mệnh đề về requirement. Loại thông tin của mệnh đề chính là quốc tịch của họ, hồ sơ không ghi sẵn.',
      kinds: [
        { name: 'Nói rõ', color: '#2459C4', text: 'Chỉ ra được câu trong requirement viết điều này.' },
        { name: 'Ngầm hiểu', color: '#6B3FA8', text: 'Requirement không viết, nhưng ai đọc cũng hiểu như nhau. Làm khác đi là sai.' },
        { name: 'Chưa rõ', color: '#F2933A', ink: '#1D2B33', text: 'Requirement không viết, và có nhiều cách làm hợp lý. Phải hỏi lại BA/PO.' }
      ] },
    { title: 'Đóng dấu theo chỉ định',
      text: 'Duyệt người đúng quốc tịch đang được cho phép, từ chối những người còn lại. Cứ 6 người thì có chỉ định mới.' },
    { title: 'Đừng để khủng bố lọt vào thành phố',
      text: 'Người bị duyệt nhầm là khủng bố trà trộn. Đủ 4 người thì thành phố bị đánh bom và ván kết thúc.' },
    { title: 'Đạt 13/18 điểm là qua bài',
      text: 'Mỗi quyết định đúng được 1 điểm. Không giới hạn thời gian.' }
  ]
});
