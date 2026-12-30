// Nội dung bài. Luật chơi nằm ở main.js. Cách thêm bài: xem README.md.
const DATA = {
  passRate: 0.7,
  labels: [
    { name: 'Mục tiêu', tip: 'Lợi ích mà tính năng mang lại cho người dùng. Dấu hiệu: giúp, để.', bg: '#E8DEFC', ink: '#5A35A6' },
    { name: 'Đối tượng', tip: 'Người hoặc thứ mà nghiệp vụ xoay quanh, có dữ liệu riêng. Ví dụ: độc giả, phiếu mượn. Không phải nút, màn hình hay một giá trị.', bg: '#C9EEEE', ink: '#0D5E63' },
    { name: 'Hành vi', tip: 'Việc người dùng hoặc hệ thống làm. Dấu hiệu: động từ như chọn, nhập, gửi.', bg: '#CFE2FF', ink: '#1B4B97' },
    { name: 'Điều kiện', tip: 'Điều phải đúng trước thì mới được làm. Dấu hiệu: chỉ, mới được, chỉ khi.', bg: '#FFE79A', ink: '#6B4700' },
    { name: 'Ràng buộc', tip: 'Giới hạn về giá trị hoặc phạm vi được chọn. Dấu hiệu: một trong, hoặc, không vượt quá.', bg: '#FFD0E0', ink: '#8F1C4B' }
  ],
  levels: [
    {
      id: 'nap-tien',
      title: 'Nạp tiền điện thoại',
      requirement: 'Tính năng nạp tiền giúp người dùng ví nạp tiền điện thoại nhanh mà không cần ra cửa hàng. Chỉ người dùng đã xác thực tài khoản mới được nạp tiền. Người dùng nạp được cho số điện thoại của mình hoặc của người khác. Để nạp tiền, người dùng chọn nhà mạng, nhập số cần nạp và chọn mệnh giá. Mệnh giá là một trong 6 giá trị: 10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ. Giao dịch nạp tiền chỉ được thực hiện khi số dư ví lớn hơn hoặc bằng mệnh giá. Mỗi ngày, tổng tiền nạp không vượt quá hạn mức 2.000.000đ, tính cả giao dịch đang thực hiện. Sau khi nạp thành công, hệ thống trừ tiền ví và gửi thông báo cho người dùng.',
      // quote phải có nguyên văn trong requirement. text là tên gọn ghi lại cho các ải sau. id được các ải sau dùng lại.
      answers: [
        { id: 'mt', label: 'Mục tiêu', quote: 'nạp tiền điện thoại nhanh mà không cần ra cửa hàng', text: 'Nạp tiền nhanh, không cần ra cửa hàng', why: 'Đây là lợi ích người dùng nhận được, cũng là lý do có tính năng này.' },
        { id: 'ndv', label: 'Đối tượng', quote: 'người dùng ví', text: 'Người dùng ví', why: 'Đây là người thực hiện việc nạp tiền, có dữ liệu riêng là trạng thái xác thực và số dư ví.' },
        { id: 'xt', label: 'Điều kiện', quote: 'đã xác thực tài khoản', text: 'Đã xác thực tài khoản', why: 'Câu này viết "chỉ... mới được": phải xác thực trước thì mới được nạp.' },
        { id: 'sdd', label: 'Đối tượng', quote: 'số điện thoại', text: 'Số điện thoại được nạp', why: 'Đây là nơi nhận tiền nạp, có dữ liệu riêng là nhà mạng và chủ của số.' },
        { id: 'cm', label: 'Ràng buộc', quote: 'của mình hoặc của người khác', text: 'Số của mình hoặc của người khác', why: 'Đoạn này nêu phạm vi các số được nạp, gồm hai trường hợp và cả hai đều cần kiểm tra.' },
        { id: 'hv1', label: 'Hành vi', quote: 'chọn nhà mạng, nhập số cần nạp và chọn mệnh giá', text: 'Chọn nhà mạng, nhập số, chọn mệnh giá', why: 'Đây là ba thao tác người dùng làm trong một lần nạp.' },
        { id: 'mg', label: 'Ràng buộc', quote: '10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ', text: '6 mệnh giá từ 10.000đ đến 500.000đ', why: 'Đoạn này giới hạn giá trị được chọn: mệnh giá chỉ được là một trong 6 số này.' },
        { id: 'hm', label: 'Ràng buộc', quote: 'tổng tiền nạp không vượt quá hạn mức 2.000.000đ', text: 'Tổng tiền nạp mỗi ngày không quá 2.000.000đ', why: '"Không vượt quá" cho biết đây là giới hạn về giá trị: tổng tiền nạp được phép bằng 2.000.000đ nhưng không được hơn.' },
        { id: 'gd', label: 'Đối tượng', quote: 'Giao dịch nạp tiền', text: 'Giao dịch nạp tiền', why: 'Mỗi lần nạp tạo ra một giao dịch, có dữ liệu riêng là mệnh giá và kết quả.' },
        { id: 'sd', label: 'Điều kiện', quote: 'khi số dư ví lớn hơn hoặc bằng mệnh giá', text: 'Số dư ví lớn hơn hoặc bằng mệnh giá', why: 'Câu này viết "chỉ được thực hiện khi": số dư phải đủ trước thì giao dịch mới được thực hiện.' },
        { id: 'hv2', label: 'Hành vi', quote: 'trừ tiền ví và gửi thông báo cho người dùng', text: 'Trừ tiền ví, gửi thông báo', why: 'Đây là hai việc hệ thống làm sau khi nạp thành công.' }
      ]
    }
  ]
};
