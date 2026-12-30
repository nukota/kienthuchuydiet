// Nội dung bài. Luật chơi nằm ở main.js. Cách thêm bài: xem README.md.
const DATA = {
  passRate: 0.7,
  labels: [
    { name: 'Mục tiêu', tip: 'Vì sao có tính năng này, người dùng được lợi gì.', bg: '#F1EBFD', ink: '#5A35A6' },
    { name: 'Đối tượng', tip: 'Người hoặc thứ tham gia vào nghiệp vụ, có dữ liệu riêng. Không phải nút, màn hình hay một giá trị.', bg: '#DFF5F5', ink: '#0D5E63' },
    { name: 'Hành vi người dùng', tip: 'Người dùng bấm, nhập, chọn gì.', bg: '#E2EEFF', ink: '#1B4B97' },
    { name: 'Hành vi hệ thống', tip: 'Hệ thống tự làm gì.', bg: '#EAF6D6', ink: '#3F6212' },
    { name: 'Điều kiện', tip: 'Khi nào thì được phép. Ví dụ: đã xác thực, đủ số dư.', bg: '#FFF1C2', ink: '#6B4700' },
    { name: 'Ràng buộc', tip: 'Giới hạn về giá trị. Ví dụ: số tiền tối thiểu, tối đa.', bg: '#FFE3EC', ink: '#8F1C4B' }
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
        { id: 'cm', label: 'Ràng buộc', quote: 'của mình hoặc của người khác', text: 'Của mình hoặc của người khác', why: 'Đây là giới hạn phạm vi số được nạp. Thiếu nó, bạn sẽ không nghĩ tới tình huống nạp cho người khác.' },
        { id: 'hv1', label: 'Hành vi người dùng', quote: 'chọn nhà mạng, nhập số điện thoại và chọn mệnh giá', text: 'Chọn nhà mạng, nhập số, chọn mệnh giá', why: 'Đây là các thao tác người dùng làm trong một lần nạp.' },
        { id: 'mg', label: 'Ràng buộc', quote: '10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ', text: '6 mệnh giá từ 10.000đ đến 500.000đ', why: 'Mệnh giá chỉ được là một trong 6 giá trị này.' },
        { id: 'hm', label: 'Ràng buộc', quote: 'Tổng tiền nạp tối đa 2.000.000đ mỗi ngày', text: 'Tối đa 2.000.000đ mỗi ngày', why: 'Đây là giới hạn về giá trị. Điều kiện thì trả lời "khi nào được phép", ví dụ đủ số dư.' },
        { id: 'gd', label: 'Đối tượng', quote: 'Giao dịch', text: 'Giao dịch nạp tiền', why: 'Được tạo ra mỗi lần nạp, có số tiền và kết quả. Đây là object chính.' },
        { id: 'sd', label: 'Điều kiện', quote: 'khi số dư ví đủ để thanh toán', text: 'Số dư ví đủ để thanh toán', why: 'Trả lời câu hỏi khi nào giao dịch được phép thực hiện.' },
        { id: 'hv2', label: 'Hành vi hệ thống', quote: 'trừ tiền ví và gửi thông báo cho người dùng', text: 'Trừ tiền ví, gửi thông báo', why: 'Đây là việc hệ thống làm sau khi nạp thành công.' }
      ]
    }
  ]
};
