// Nội dung đề Thanh toán hóa đơn điện cho game Vẽ mindmap. Phần chung nằm ở topic.js, ý nghĩa từng trường: xem games/ve-mindmap/README.md.
registerContent({
  cards: {
    hv1: { also: ['hd'], why: 'Nhập mã là bước đầu của một giao dịch. Mã khách hàng dùng để tìm hóa đơn, nên đặt ở Hóa đơn điện cũng đúng.' },
    hv2: { why: 'Thứ được tra cứu và hiển thị là hóa đơn.' },
    hv3: { also: ['hd'], why: 'Mã được lưu để chính người dùng này dùng lại. Mã khách hàng là thông tin của hóa đơn, nên đặt ở Hóa đơn điện cũng đúng.' },
    hv4: { why: 'Đoạn này nói các kỳ hóa đơn nào được hiển thị.' },
    hv5: { why: 'Đây là việc hệ thống làm khi một giao dịch thành công.' },
    xt: { why: 'Xác thực là trạng thái tài khoản của người dùng ví.' },
    sd: { also: ['gd'], why: 'Số dư là dữ liệu của người dùng ví, và cũng là điều kiện để giao dịch được thực hiện.' },
    mkh: { why: 'Mã khách hàng dùng để tìm ra hóa đơn, độ dài mã là quy định của mã đó.' },
    ks: { why: 'Đoạn này nói mã khách hàng gồm loại ký tự nào. Mã dùng để tìm ra hóa đơn.' },
    ct: { also: ['gd'], why: 'Đã trả hay chưa là trạng thái của kỳ hóa đơn. Đây cũng là điều kiện để giao dịch được thực hiện.' },
    qh: { also: ['gd'], why: 'Quá hạn là trạng thái của hóa đơn. Đoạn này nói giao dịch vẫn được thực hiện, nên đặt ở Giao dịch thanh toán cũng đúng.' },
    kc: { also: ['hd'], why: 'Đây là thứ tự giữa các giao dịch. Kỳ cũ hay mới là thông tin của hóa đơn, nên đặt ở Hóa đơn điện cũng đúng.' },
    tb: { also: ['hd'], why: 'Đây là số tiền của một giao dịch. Số tiền lấy từ kỳ hóa đơn, nên đặt ở Hóa đơn điện cũng đúng.' }
  }
});
