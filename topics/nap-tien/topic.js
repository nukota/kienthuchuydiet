// Phần chung của đề, cổng và cả 6 game cùng dùng. Ý nghĩa từng trường: xem topics/README.md.
registerTopic({
  id: 'nap-tien',
  title: 'Nạp tiền điện thoại',
  story: 'Tính năng Nạp tiền vừa được giao cho bạn.',
  requirement: [
    'Để người dùng nạp tiền điện thoại nhanh mà không cần ra cửa hàng, người dùng ví đã xác thực tài khoản có thể nạp tiền cho số di động của mình hoặc của người khác.',
    'Người dùng chọn nhà mạng, nhập số điện thoại và chọn mệnh giá: 10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ.',
    'Tổng tiền nạp tối đa 2.000.000đ mỗi ngày.',
    'Giao dịch chỉ được thực hiện khi số dư ví đủ để thanh toán.',
    'Sau khi nạp thành công, hệ thống trừ tiền ví và gửi thông báo cho người dùng.'
  ],
  labels: [
    ['mt', 'Mục tiêu', 'nạp tiền điện thoại nhanh mà không cần ra cửa hàng'],
    ['ndv', 'Đối tượng', 'người dùng ví'],
    ['xt', 'Điều kiện', 'đã xác thực tài khoản'],
    ['sdd', 'Đối tượng', 'số di động'],
    ['cm', 'Ràng buộc', 'của mình hoặc của người khác'],
    ['hv1', 'Hành vi người dùng', 'chọn nhà mạng, nhập số điện thoại và chọn mệnh giá'],
    ['mg', 'Ràng buộc', '10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ'],
    ['hm', 'Ràng buộc', 'Tổng tiền nạp tối đa 2.000.000đ mỗi ngày'],
    ['gd', 'Đối tượng', 'Giao dịch'],
    ['sd', 'Điều kiện', 'khi số dư ví đủ để thanh toán'],
    ['hv2', 'Hành vi hệ thống', 'trừ tiền ví và gửi thông báo cho người dùng']
  ],
  // BA/PO trả lời các mệnh đề Chưa rõ m13 tới m18 trong cua-khau.js.
  more: {
    example: 'hạn mức 2.000.000đ mỗi ngày tính theo người nạp, hay theo số được nạp?',
    answers: [
      ['Hạn mức 2.000.000đ tính theo ai?', 'Theo người nạp'],
      ['Hạn mức được tính lại lúc nào?', 'Từ 0 giờ mỗi ngày'],
      ['Thuê bao trả sau có nạp được không?', 'Được, cả trả trước và trả sau'],
      ['Chọn sai nhà mạng thì sao?', 'Hệ thống tự đổi theo số đã nhập'],
      ['Số dư không đủ thì màn hình báo gì?', 'Gợi ý nạp thêm tiền vào ví'],
      ['Thông báo gửi qua đâu?', 'Qua SMS']
    ],
    text: 'Số di động được nạp có thể là thuê bao trả trước hoặc trả sau. Nếu người dùng chọn sai nhà mạng, hệ thống tự đổi theo số điện thoại đã nhập. Hạn mức 2.000.000đ tính theo người nạp và tính lại từ 0 giờ mỗi ngày. Khi số dư ví không đủ, hệ thống gợi ý nạp thêm tiền vào ví. Thông báo nạp thành công được gửi qua SMS.',
    labels: [
      ['sdd2', 'Đối tượng', 'Số di động được nạp'],
      ['tb', 'Ràng buộc', 'thuê bao trả trước hoặc trả sau'],
      ['hv3', 'Hành vi hệ thống', 'Nếu người dùng chọn sai nhà mạng, hệ thống tự đổi theo số điện thoại đã nhập'],
      ['tn', 'Ràng buộc', 'Hạn mức 2.000.000đ tính theo người nạp và tính lại từ 0 giờ mỗi ngày'],
      ['hv4', 'Hành vi hệ thống', 'Khi số dư ví không đủ, hệ thống gợi ý nạp thêm tiền vào ví'],
      ['hv5', 'Hành vi hệ thống', 'Thông báo nạp thành công được gửi qua SMS']
    ]
  },
  mindmap: {
    goal: 'Nạp tiền nhanh, không cần ra cửa hàng',
    objects: [
      { id: 'ndv', name: 'Người dùng ví' },
      { id: 'sdd', name: 'Số di động được nạp' },
      { id: 'gd', name: 'Giao dịch nạp tiền' }
    ],
    cards: [
      { id: 'hv1', object: 'gd', text: 'Chọn nhà mạng, nhập số, chọn mệnh giá' },
      { id: 'hv2', object: 'gd', text: 'Trừ tiền ví, gửi thông báo qua SMS' },
      { id: 'hv3', object: 'gd', text: 'Chọn sai nhà mạng thì tự đổi theo số' },
      { id: 'hv4', object: 'gd', text: 'Thiếu số dư thì gợi ý nạp thêm vào ví' },
      { id: 'xt', object: 'ndv', text: 'Đã xác thực tài khoản' },
      { id: 'cm', object: 'sdd', text: 'Của mình hoặc của người khác' },
      { id: 'mg', object: 'gd', text: '6 mệnh giá từ 10.000đ đến 500.000đ' },
      { id: 'hm', object: 'gd', text: 'Tối đa 2.000.000đ mỗi ngày' },
      { id: 'sd', object: 'ndv', text: 'Số dư ví đủ để thanh toán' },
      { id: 'tb', object: 'sdd', text: 'Thuê bao trả trước hoặc trả sau' },
      { id: 'tn', object: 'ndv', text: 'Hạn mức tính theo người nạp, tính lại từ 0 giờ' }
    ]
  }
});
