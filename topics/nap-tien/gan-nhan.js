// Nội dung đề Nạp tiền điện thoại cho game Gắn nhãn. Phần chung nằm ở topic.js, ý nghĩa từng trường: xem games/gan-nhan/README.md.
registerContent({
  answers: {
    mt: { text: 'Nạp tiền nhanh, không cần ra cửa hàng', why: 'Đây là lợi ích người dùng nhận được, tức là lý do có tính năng này.' },
    ndv: { text: 'Người dùng ví', why: 'Là người dùng tính năng, có trạng thái xác thực và số dư thay đổi khi nạp.' },
    xt: { text: 'Đã xác thực tài khoản', why: 'Phải xác thực trước rồi mới được nạp.' },
    sdd: { text: 'Số di động được nạp', why: 'Là thứ nhận tiền nạp, có nhà mạng, là số của mình hoặc của người khác.' },
    cm: { text: 'Của mình hoặc của người khác', why: 'Đoạn này nói được nạp cho những số nào, tức là phạm vi của số di động.' },
    hv1: { text: 'Chọn nhà mạng, nhập số, chọn mệnh giá', why: 'Đây là các thao tác người dùng làm trong một lần nạp.' },
    mg: { text: '6 mệnh giá từ 10.000đ đến 500.000đ', why: 'Mệnh giá chỉ được là một trong 6 giá trị này.' },
    hm: { text: 'Tối đa 2.000.000đ mỗi ngày', why: '2.000.000đ là mức cao nhất được nạp trong một ngày.' },
    gd: { text: 'Giao dịch nạp tiền', why: 'Mỗi lần nạp tạo ra một giao dịch, có số tiền và kết quả riêng, nên đây là một đối tượng.' },
    sd: { text: 'Số dư ví đủ để thanh toán', why: 'Ví phải đủ tiền trước thì giao dịch mới được thực hiện.' },
    hv2: { text: 'Trừ tiền ví, gửi thông báo', why: 'Đây là việc hệ thống làm sau khi nạp thành công.' }
  }
});
