// Nội dung đề Thanh toán hóa đơn điện cho game Gắn nhãn. Phần chung nằm ở topic.js, ý nghĩa từng trường: xem games/gan-nhan/README.md.
registerContent({
  answers: {
    mt: { text: 'Trả tiền điện tại nhà, không phải ra điểm thu', why: 'Đây là lợi ích người dùng nhận được, tức là lý do có tính năng này.' },
    ndv: { text: 'Người dùng ví', why: 'Là người dùng tính năng, có trạng thái xác thực và số dư thay đổi khi thanh toán.' },
    xt: { text: 'Đã xác thực tài khoản', why: 'Phải xác thực trước rồi mới được thanh toán.' },
    hv1: { text: 'Nhập mã khách hàng để thanh toán', why: 'Đây là thao tác người dùng làm để trả tiền điện.' },
    mkh: { text: 'Mã khách hàng gồm 13 ký tự', why: 'Mã chỉ được dài đúng 13 ký tự, ngắn hơn hay dài hơn đều không hợp lệ.' },
    hv2: { text: 'Tra cứu và hiển thị kỳ hóa đơn', why: 'Đây là việc hệ thống làm sau khi nhận mã khách hàng.' },
    hd: { text: 'Hóa đơn điện', why: 'Là thứ được thanh toán, có số tiền riêng và trạng thái đã trả hay chưa.' },
    ct: { text: 'Kỳ hóa đơn chưa thanh toán', why: 'Kỳ hóa đơn phải còn chưa trả thì mới được hiển thị để thanh toán.' },
    tb: { text: 'Trả toàn bộ số tiền của kỳ', why: 'Mỗi lần phải trả đủ số tiền của kỳ, không được trả một phần.' },
    gd: { text: 'Giao dịch thanh toán', why: 'Mỗi lần thanh toán tạo ra một giao dịch, có số tiền và kết quả riêng, nên đây là một đối tượng.' },
    sd: { text: 'Số dư ví đủ để thanh toán', why: 'Ví phải đủ tiền trước thì giao dịch mới được thực hiện.' }
  }
});
