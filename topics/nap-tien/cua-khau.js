// Nội dung đề Nạp tiền điện thoại cho game Cửa khẩu. Phần chung nằm ở topic.js, ý nghĩa từng trường: xem games/cua-khau/README.md.
registerContent({
  statements: [
    { id: 'm1', about: 'mg', type: 'noi-ro', text: 'Có 6 mệnh giá từ 10.000đ đến 500.000đ', reason: 'Requirement liệt kê đủ 6 mệnh giá.' },
    { id: 'm2', about: 'sd', type: 'noi-ro', text: 'Số dư không đủ thì không nạp được', reason: '"Chỉ được thực hiện khi số dư ví đủ".' },
    { id: 'm3', about: 'cm', type: 'noi-ro', text: 'Người dùng nạp được tiền cho số của người khác', reason: '"Của mình hoặc của người khác".' },
    { id: 'm4', about: 'hm', type: 'noi-ro', text: 'Tổng tiền nạp trong một ngày không vượt quá 2.000.000đ', reason: '"Tối đa 2.000.000đ mỗi ngày".' },
    { id: 'm5', about: 'hv2', type: 'noi-ro', text: 'Nạp thành công thì người dùng nhận được thông báo', reason: '"Gửi thông báo cho người dùng".' },
    { id: 'm6', about: 'hv1', type: 'noi-ro', text: 'Khi nạp tiền, người dùng chọn nhà mạng, nhập số điện thoại và chọn mệnh giá', reason: 'Requirement viết đúng ba thao tác này.' },

    { id: 'm7', about: 'hv2', type: 'ngam-hieu', text: 'Nạp thất bại thì không bị trừ tiền ví', reason: 'Chỉ viết trường hợp thành công thì trừ tiền.' },
    { id: 'm8', about: 'sdd', type: 'ngam-hieu', text: 'Tiền được nạp đúng vào số đã nhập', reason: 'Không viết ra, nhưng nạp sang số khác là sai.' },
    { id: 'm9', about: 'hv2', type: 'ngam-hieu', text: 'Một giao dịch thành công chỉ bị trừ tiền một lần', reason: 'Không viết ra, nhưng trừ hai lần là lỗi mất tiền.' },
    { id: 'm10', about: 'xt', type: 'ngam-hieu', text: 'Tài khoản chưa xác thực thì không nạp được tiền', reason: 'Chỉ viết người đã xác thực thì nạp được, không viết chiều ngược lại.' },
    { id: 'm11', about: 'sdd', type: 'ngam-hieu', text: 'Số điện thoại không hợp lệ thì không nạp được', reason: 'Không có số nhận hợp lệ thì không thể nạp.' },
    { id: 'm12', about: 'hm', type: 'ngam-hieu', text: 'Giao dịch thất bại không tính vào hạn mức ngày', reason: 'Hạn mức tính trên tiền đã nạp, giao dịch thất bại thì chưa nạp được đồng nào.' },

    { id: 'm13', about: 'sd', type: 'chua-ro', text: 'Số dư không đủ thì màn hình gợi ý nạp thêm tiền vào ví', reason: 'Không viết màn hình phản hồi thế nào khi thiếu tiền.' },
    { id: 'm14', about: 'hm', type: 'chua-ro', text: 'Hạn mức 2.000.000đ mỗi ngày tính theo người nạp', reason: 'Cũng có thể tính theo số được nạp.' },
    { id: 'm15', about: 'hm', type: 'chua-ro', text: 'Hạn mức ngày được tính lại từ 0 giờ', reason: 'Cũng có thể tính theo 24 giờ gần nhất.' },
    { id: 'm16', about: 'hv2', type: 'chua-ro', text: 'Thông báo nạp thành công được gửi qua SMS', reason: 'Có viết gửi thông báo, không viết gửi qua đâu.' },
    { id: 'm17', about: 'sdd', type: 'chua-ro', text: 'Thuê bao trả sau cũng nạp được tiền', reason: 'Requirement không nói tới loại thuê bao.' },
    { id: 'm18', about: 'hv1', type: 'chua-ro', text: 'Chọn sai nhà mạng thì hệ thống tự đổi theo số điện thoại đã nhập', reason: 'Cũng có thể báo lỗi để người dùng tự chọn lại.' }
  ]
});
