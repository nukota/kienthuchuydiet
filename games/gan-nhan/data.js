// Nội dung bài. Luật chơi nằm ở main.js. Cách thêm bài: xem README.md.
const DATA = {
  passRate: 0.7,
  // tip: giải thích nhãn. Ví dụ đều lấy từ chuyện đặt đồ ăn để không lộ đáp án của đề. ask: câu hỏi để nhận ra nhãn, hiện ở màn kết quả.
  labels: [
    { name: 'Mục tiêu', tip: 'Tính năng này giúp ích gì cho người dùng. Ví dụ: đặt món nhanh, khỏi xếp hàng.', ask: 'Để được lợi gì?', bg: '#F1EBFD', ink: '#5A35A6' },
    { name: 'Đối tượng', tip: 'Người hoặc vật chính mà tính năng nói tới. Ví dụ: khách hàng, món ăn, đơn hàng.', ask: 'Ai hoặc cái gì?', bg: '#DFF5F5', ink: '#0D5E63' },
    { name: 'Hành vi người dùng', tip: 'Việc người dùng tự làm. Ví dụ: chọn món, nhập địa chỉ.', ask: 'Người dùng làm gì?', bg: '#E2EEFF', ink: '#1B4B97' },
    { name: 'Hành vi hệ thống', tip: 'Việc hệ thống tự làm. Ví dụ: tạo mã đơn, báo giờ giao.', ask: 'Hệ thống làm gì?', bg: '#EAF6D6', ink: '#3F6212' },
    { name: 'Điều kiện', tip: 'Điều phải có trước thì mới làm được. Ví dụ: quán đang mở cửa.', ask: 'Phải có gì trước?', bg: '#FFF1C2', ink: '#6B4700' },
    { name: 'Ràng buộc', tip: 'Giới hạn về giá trị hoặc phạm vi. Ví dụ: tối đa 10 món, chỉ giao trong nội thành.', ask: 'Giới hạn tới đâu?', bg: '#FFE3EC', ink: '#8F1C4B' }
  ],
  levels: [
    {
      id: 'nap-tien',
      title: 'Nạp tiền điện thoại',
      requirement: 'Để người dùng nạp tiền điện thoại nhanh mà không cần ra cửa hàng, người dùng ví đã xác thực tài khoản có thể nạp tiền cho số di động của mình hoặc của người khác. Người dùng chọn nhà mạng, nhập số điện thoại và chọn mệnh giá: 10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ. Tổng tiền nạp tối đa 2.000.000đ mỗi ngày. Giao dịch chỉ được thực hiện khi số dư ví đủ để thanh toán. Sau khi nạp thành công, hệ thống trừ tiền ví và gửi thông báo cho người dùng.',
      // quote phải có nguyên văn trong requirement. text là tên gọn ghi lại cho các ải sau. id được các ải sau dùng lại.
      answers: [
        { id: 'mt', label: 'Mục tiêu', quote: 'nạp tiền điện thoại nhanh mà không cần ra cửa hàng', text: 'Nạp tiền nhanh, không cần ra cửa hàng', why: 'Đây là lợi ích người dùng nhận được, tức là lý do có tính năng này.' },
        { id: 'ndv', label: 'Đối tượng', quote: 'người dùng ví', text: 'Người dùng ví', why: 'Là người dùng tính năng, có trạng thái xác thực và số dư thay đổi khi nạp.' },
        { id: 'xt', label: 'Điều kiện', quote: 'đã xác thực tài khoản', text: 'Đã xác thực tài khoản', why: 'Phải xác thực trước rồi mới được nạp.' },
        { id: 'sdd', label: 'Đối tượng', quote: 'số di động', text: 'Số di động được nạp', why: 'Là thứ nhận tiền nạp, có nhà mạng, là số của mình hoặc của người khác.' },
        { id: 'cm', label: 'Ràng buộc', quote: 'của mình hoặc của người khác', text: 'Của mình hoặc của người khác', why: 'Đoạn này nói được nạp cho những số nào, tức là phạm vi của số di động.' },
        { id: 'hv1', label: 'Hành vi người dùng', quote: 'chọn nhà mạng, nhập số điện thoại và chọn mệnh giá', text: 'Chọn nhà mạng, nhập số, chọn mệnh giá', why: 'Đây là các thao tác người dùng làm trong một lần nạp.' },
        { id: 'mg', label: 'Ràng buộc', quote: '10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ', text: '6 mệnh giá từ 10.000đ đến 500.000đ', why: 'Mệnh giá chỉ được là một trong 6 giá trị này.' },
        { id: 'hm', label: 'Ràng buộc', quote: 'Tổng tiền nạp tối đa 2.000.000đ mỗi ngày', text: 'Tối đa 2.000.000đ mỗi ngày', why: '2.000.000đ là mức cao nhất được nạp trong một ngày.' },
        { id: 'gd', label: 'Đối tượng', quote: 'Giao dịch', text: 'Giao dịch nạp tiền', why: 'Mỗi lần nạp tạo ra một giao dịch, có số tiền và kết quả riêng, nên đây là một đối tượng.' },
        { id: 'sd', label: 'Điều kiện', quote: 'khi số dư ví đủ để thanh toán', text: 'Số dư ví đủ để thanh toán', why: 'Ví phải đủ tiền trước thì giao dịch mới được thực hiện.' },
        { id: 'hv2', label: 'Hành vi hệ thống', quote: 'trừ tiền ví và gửi thông báo cho người dùng', text: 'Trừ tiền ví, gửi thông báo', why: 'Đây là việc hệ thống làm sau khi nạp thành công.' }
      ]
    }
  ]
};
