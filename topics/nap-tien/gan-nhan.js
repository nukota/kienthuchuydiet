// Nội dung đề Nạp tiền điện thoại cho game Gắn nhãn. Phần chung nằm ở topic.js, ý nghĩa từng trường: xem games/gan-nhan/README.md.
registerContent({
  answers: {
    mt: { text: 'Nạp tiền nhanh, không cần ra cửa hàng', why: 'Đây là lợi ích người dùng nhận được, tức là lý do có tính năng này.' },
    ndv: { text: 'Người dùng ví', why: 'Là người dùng tính năng, có trạng thái xác thực và số dư thay đổi khi nạp.' },
    xt: { text: 'Đã xác thực tài khoản', why: 'Phải xác thực trước rồi mới được nạp.' },
    sdd: { text: 'Số di động được nạp', why: 'Là thứ nhận tiền nạp, có nhà mạng, là số của mình hoặc của người khác.' },
    cm: { text: 'Của mình hoặc của người khác', why: 'Đây là giới hạn phạm vi số được nạp. Thiếu nó, bạn sẽ không nghĩ tới tình huống nạp cho người khác.' },
    hv1: { text: 'Chọn nhà mạng, nhập số, chọn mệnh giá', why: 'Đây là các thao tác người dùng làm trong một lần nạp.' },
    mg: { text: '6 mệnh giá từ 10.000đ đến 500.000đ', why: 'Mệnh giá chỉ được là một trong 6 giá trị này.' },
    hm: { text: 'Tối đa 2.000.000đ mỗi ngày', why: 'Đây là giới hạn về giá trị. Điều kiện thì trả lời "khi nào được phép", ví dụ đủ số dư.' },
    gd: { text: 'Giao dịch nạp tiền', why: 'Được tạo ra mỗi lần nạp, có số tiền và kết quả. Đây là object chính.' },
    sd: { text: 'Số dư ví đủ để thanh toán', why: 'Trả lời câu hỏi khi nào giao dịch được phép thực hiện.' },
    hv2: { text: 'Trừ tiền ví, gửi thông báo', why: 'Đây là việc hệ thống làm sau khi nạp thành công.' }
  }
});
