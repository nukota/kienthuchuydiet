// Nội dung đề Thanh toán hóa đơn điện cho game Gắn nhãn. Phần chung nằm ở topic.js, ý nghĩa từng trường: xem games/gan-nhan/README.md.
registerContent({
  answers: {
    mt: { text: 'Trả tiền điện tại nhà, không phải ra điểm thu', why: 'Đây là lợi ích người dùng nhận được, tức là lý do có tính năng này.' },
    ndv: { text: 'Người dùng ví', why: 'Là người dùng tính năng, có trạng thái xác thực và số dư thay đổi khi thanh toán.' },
    xt: { text: 'Đã xác thực tài khoản', why: 'Phải xác thực trước rồi mới được thanh toán.' },
    hv1: { text: 'Nhập mã khách hàng để thanh toán', why: 'Đây là thao tác người dùng làm để trả tiền điện.' },
    mkh: { text: 'Mã khách hàng gồm 13 ký tự', why: 'Đây là giới hạn về độ dài của mã. Mã ngắn hơn hay dài hơn đều không hợp lệ.' },
    hv2: { text: 'Tra cứu và hiển thị kỳ hóa đơn', why: 'Đây là việc hệ thống làm sau khi nhận mã khách hàng.' },
    hd: { text: 'Hóa đơn điện', why: 'Là thứ được thanh toán, có số tiền riêng và trạng thái đã trả hay chưa.' },
    ct: { text: 'Kỳ hóa đơn chưa thanh toán', why: 'Trả lời câu hỏi kỳ hóa đơn phải ở trạng thái nào thì mới được hiển thị để thanh toán.' },
    tb: { text: 'Trả toàn bộ số tiền của kỳ', why: 'Đây là giới hạn về số tiền: phải trả đủ, không trả một phần.' },
    gd: { text: 'Giao dịch thanh toán', why: 'Được tạo ra mỗi lần thanh toán, có số tiền và kết quả. Đây là object chính.' },
    sd: { text: 'Số dư ví đủ để thanh toán', why: 'Trả lời câu hỏi khi nào giao dịch được phép thực hiện.' }
  }
});
