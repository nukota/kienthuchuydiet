// Nội dung đề Thanh toán hóa đơn điện cho game Cửa khẩu. Phần chung nằm ở topic.js, ý nghĩa từng trường: xem games/cua-khau/README.md.
registerContent({
  statements: [
    { id: 'm1', about: 'mkh', type: 'noi-ro', text: 'Mã khách hàng gồm 13 ký tự', reason: 'Requirement viết đúng con số này.' },
    { id: 'm2', about: 'tb', type: 'noi-ro', text: 'Thanh toán toàn bộ số tiền của kỳ hóa đơn', reason: 'Requirement viết đúng câu này.' },
    { id: 'm3', about: 'sd', type: 'noi-ro', text: 'Số dư ví không đủ thì không thanh toán được', reason: '"Chỉ được thực hiện khi số dư ví đủ".' },
    { id: 'm4', about: 'hv2', type: 'noi-ro', text: 'Hệ thống tra cứu và hiển thị kỳ hóa đơn chưa thanh toán', reason: 'Requirement viết đúng câu này.' },
    { id: 'm5', about: 'hv1', type: 'noi-ro', text: 'Người dùng tìm hóa đơn điện bằng mã khách hàng', reason: '"Bằng cách nhập mã khách hàng".' },
    { id: 'm6', about: 'xt', type: 'noi-ro', text: 'Người dùng đã xác thực tài khoản thì được thanh toán hóa đơn điện', reason: 'Requirement mở đầu bằng điều kiện này.' },

    { id: 'm7', about: 'gd', type: 'ngam-hieu', text: 'Thanh toán thất bại thì không bị trừ tiền ví', reason: 'Không viết ra, nhưng trừ tiền là lỗi mất tiền.' },
    { id: 'm8', about: 'ct', type: 'ngam-hieu', text: 'Hóa đơn đã thanh toán thì không thanh toán lại được', reason: 'Chỉ viết hiển thị kỳ chưa thanh toán.' },
    { id: 'm9', about: 'hd', type: 'ngam-hieu', text: 'Hóa đơn hiển thị phải là của mã khách hàng đã nhập', reason: 'Không viết ra, nhưng hiện hóa đơn của người khác là sai.' },
    { id: 'm10', about: 'gd', type: 'ngam-hieu', text: 'Thanh toán thành công thì ví bị trừ tiền', reason: 'Có nhắc số dư phải đủ, nhưng không viết bước trừ tiền.' },
    { id: 'm11', about: 'ct', type: 'ngam-hieu', text: 'Trả xong một kỳ thì kỳ đó không còn nằm trong danh sách chưa thanh toán', reason: 'Không viết việc đổi trạng thái sau khi trả.' },
    { id: 'm12', about: 'hv1', type: 'ngam-hieu', text: 'Mã khách hàng không tồn tại thì không thanh toán được', reason: 'Không tìm ra hóa đơn thì không có gì để trả.' },

    { id: 'm13', about: 'hv2', type: 'chua-ro', text: 'Có nhiều kỳ chưa thanh toán thì hệ thống hiển thị tất cả', reason: 'Cũng có thể chỉ hiện kỳ cũ nhất hoặc mới nhất.' },
    { id: 'm14', about: 'gd', type: 'chua-ro', text: 'Thanh toán thành công thì người dùng nhận được SMS', reason: 'Requirement không nhắc tới thông báo.' },
    { id: 'm15', about: 'mkh', type: 'chua-ro', text: 'Mã khách hàng có thể chứa cả chữ và số', reason: 'Chỉ viết "13 ký tự", không viết loại ký tự.' },
    { id: 'm16', about: 'gd', type: 'chua-ro', text: 'Người dùng được trả kỳ mới trước khi trả kỳ cũ', reason: 'Không viết thứ tự thanh toán giữa các kỳ.' },
    { id: 'm17', about: 'hd', type: 'chua-ro', text: 'Hóa đơn quá hạn vẫn thanh toán được qua ví', reason: 'Requirement không nói tới hạn thanh toán.' },
    { id: 'm18', about: 'hv1', type: 'chua-ro', text: 'Mã khách hàng được lưu lại cho lần thanh toán sau', reason: 'Requirement không nói tới việc lưu mã.' }
  ]
});
