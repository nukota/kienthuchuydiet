// Các con số để chỉnh độ khó, câu thoại và 3 loại thông tin, dùng cho mọi đề. Luật chơi nằm ở main.js, mệnh đề của từng đề ở topics/<đề>/cua-khau.js.
// Mỗi type là một quốc tịch, mỗi mệnh đề là một người.
const DATA = {
  passRate: 0.7,
  plotters: 4,          // đủ số người này trong hang ổ tội phạm thì thành phố bị đánh bom
  perOrder: 6,          // số người xét trong một lệnh
  rightRange: [2, 4],   // số người đúng lệnh trong mỗi lệnh, ít nhất và nhiều nhất

  // Tên bịa, không gắn với nước nào có thật.
  names: ['Toma Reli', 'Mira Kado', 'Orin Vasu', 'Sela Donu', 'Bako Lirr', 'Nela Tovi', 'Ruko Amet', 'Dila Moru', 'Pavo Senn',
    'Iska Loru', 'Kemo Darr', 'Yuna Belo', 'Arlo Tiku', 'Zeri Nomo', 'Halo Beni', 'Lumi Rako', 'Davo Kesh', 'Tiva Olun'],

  // Câu nói của người được duyệt sai lệnh, theo thứ tự vào hang ổ tội phạm. Câu cuối nói khi đã đủ người.
  schemes: ['Hề hề, qua cửa dễ như chơi.', 'Dấu duyệt đẹp lắm, ngài sĩ quan ạ.', 'Suỵt. Chờ thêm một người nữa thôi.', 'Đủ người rồi. Hành động!'],
  // Câu than của người bị từ chối nhầm, nói trước khi quay về.
  pleas: ['Ơ, tôi đúng quốc tịch mà!', 'Sĩ quan xem lại lệnh giúp tôi với!', 'Tôi khai đúng mà sao không cho vào?'],
  thanks: ['Cảm ơn sĩ quan!', 'Tới nơi rồi!', 'Cuối cùng cũng được vào!', 'Chào thành phố!'],

  types: [
    { id: 'noi-ro', name: 'Nói rõ', desc: 'Chỉ ra được câu trong requirement viết điều này.' },
    { id: 'ngam-hieu', name: 'Ngầm hiểu', desc: 'Requirement không viết, nhưng ai đọc cũng hiểu như nhau. Làm khác đi là sai.' },
    { id: 'chua-ro', name: 'Chưa rõ', desc: 'Requirement không viết, và có nhiều cách làm hợp lý. Phải hỏi lại BA/PO.' }
  ]
};
