// Phần chung của đề, cổng và cả 6 game cùng dùng. Ý nghĩa từng trường: xem topics/README.md.
registerTopic({
  id: 'hoa-don-dien',
  title: 'Thanh toán hóa đơn điện',
  story: 'Tính năng Thanh toán hóa đơn điện vừa được giao cho bạn.',
  requirement: [
    'Để người dùng trả tiền điện tại nhà mà không phải ra điểm thu, người dùng ví đã xác thực tài khoản có thể thanh toán hóa đơn điện bằng cách nhập mã khách hàng gồm 13 ký tự.',
    'Hệ thống tra cứu và hiển thị kỳ hóa đơn chưa thanh toán.',
    'Người dùng thanh toán toàn bộ số tiền của kỳ hóa đơn.',
    'Giao dịch chỉ được thực hiện khi số dư ví đủ để thanh toán.'
  ],
  labels: [
    ['mt', 'Mục tiêu', 'trả tiền điện tại nhà mà không phải ra điểm thu'],
    ['ndv', 'Đối tượng', 'người dùng ví'],
    ['xt', 'Điều kiện', 'đã xác thực tài khoản'],
    ['hv1', 'Hành vi người dùng', 'thanh toán hóa đơn điện bằng cách nhập mã khách hàng'],
    ['mkh', 'Ràng buộc', 'gồm 13 ký tự'],
    ['hv2', 'Hành vi hệ thống', 'Hệ thống tra cứu và hiển thị'],
    ['hd', 'Đối tượng', 'kỳ hóa đơn'],
    ['ct', 'Điều kiện', 'chưa thanh toán'],
    ['tb', 'Ràng buộc', 'toàn bộ số tiền của kỳ hóa đơn'],
    ['gd', 'Đối tượng', 'Giao dịch'],
    ['sd', 'Điều kiện', 'khi số dư ví đủ để thanh toán']
  ],
  // BA/PO trả lời các mệnh đề Chưa rõ m13 tới m18 trong cua-khau.js.
  more: {
    example: 'có nhiều kỳ chưa thanh toán thì hệ thống hiển thị tất cả, hay chỉ hiện kỳ cũ nhất?',
    answers: [
      ['Có nhiều kỳ chưa thanh toán thì hiển thị kỳ nào?', 'Hiển thị tất cả'],
      ['Có được trả kỳ mới trước kỳ cũ không?', 'Không, phải trả kỳ cũ trước'],
      ['Mã khách hàng gồm loại ký tự nào?', 'Cả chữ và số'],
      ['Mã khách hàng có được lưu lại không?', 'Có, để dùng cho lần thanh toán sau'],
      ['Hóa đơn quá hạn có thanh toán được không?', 'Được'],
      ['Thanh toán xong thì báo cho người dùng qua đâu?', 'Qua SMS']
    ],
    text: 'Mã khách hàng có thể gồm cả chữ và số, và được lưu lại cho lần thanh toán sau. Khi có nhiều kỳ chưa thanh toán, hệ thống hiển thị tất cả. Người dùng phải trả kỳ cũ trước rồi mới trả được kỳ mới. Hóa đơn quá hạn vẫn thanh toán được. Thông báo thanh toán thành công được gửi qua SMS.',
    labels: [
      ['ks', 'Ràng buộc', 'Mã khách hàng có thể gồm cả chữ và số'],
      ['hv3', 'Hành vi hệ thống', 'được lưu lại cho lần thanh toán sau'],
      ['hv4', 'Hành vi hệ thống', 'Khi có nhiều kỳ chưa thanh toán, hệ thống hiển thị tất cả'],
      ['kc', 'Điều kiện', 'phải trả kỳ cũ trước rồi mới trả được kỳ mới'],
      ['qh', 'Ràng buộc', 'Hóa đơn quá hạn vẫn thanh toán được'],
      ['hv5', 'Hành vi hệ thống', 'Thông báo thanh toán thành công được gửi qua SMS']
    ]
  },
  mindmap: {
    goal: 'Trả tiền điện tại nhà, không phải ra điểm thu',
    objects: [
      { id: 'ndv', name: 'Người dùng ví' },
      { id: 'hd', name: 'Hóa đơn điện' },
      { id: 'gd', name: 'Giao dịch thanh toán' }
    ],
    cards: [
      { id: 'hv1', object: 'gd', text: 'Nhập mã khách hàng để thanh toán' },
      { id: 'hv2', object: 'hd', text: 'Tra cứu và hiển thị kỳ hóa đơn' },
      { id: 'hv3', object: 'ndv', text: 'Lưu mã khách hàng cho lần sau' },
      { id: 'hv4', object: 'hd', text: 'Có nhiều kỳ chưa trả thì hiển thị tất cả' },
      { id: 'hv5', object: 'gd', text: 'Thành công thì gửi thông báo qua SMS' },
      { id: 'xt', object: 'ndv', text: 'Đã xác thực tài khoản' },
      { id: 'sd', object: 'ndv', text: 'Số dư ví đủ để thanh toán' },
      { id: 'mkh', object: 'hd', text: 'Mã khách hàng gồm 13 ký tự' },
      { id: 'ks', object: 'hd', text: 'Mã khách hàng gồm cả chữ và số' },
      { id: 'ct', object: 'hd', text: 'Kỳ hóa đơn chưa thanh toán' },
      { id: 'qh', object: 'hd', text: 'Quá hạn vẫn thanh toán được' },
      { id: 'kc', object: 'gd', text: 'Trả kỳ cũ trước rồi mới tới kỳ mới' },
      { id: 'tb', object: 'gd', text: 'Trả toàn bộ số tiền của kỳ' }
    ]
  }
});
