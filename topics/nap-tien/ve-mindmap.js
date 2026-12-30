// Nội dung đề Nạp tiền điện thoại cho game Vẽ mindmap. Phần chung nằm ở topic.js, ý nghĩa từng trường: xem games/ve-mindmap/README.md.
registerContent({
  cards: {
    hv1: { why: 'Làm xong ba thao tác này là tạo ra một giao dịch.' },
    hv2: { why: 'Đây là việc hệ thống làm khi một giao dịch thành công.' },
    hv3: { also: ['sdd'], why: 'Việc này xảy ra khi đang tạo giao dịch. Nhà mạng là thông tin của số được nạp, nên đặt ở Số di động được nạp cũng đúng.' },
    hv4: { also: ['ndv'], why: 'Việc này xảy ra khi giao dịch không thực hiện được. Số dư là của người dùng ví, nên đặt ở Người dùng ví cũng đúng.' },
    xt: { why: 'Xác thực là trạng thái tài khoản của người dùng ví.' },
    cm: { why: 'Đoạn này nói số được nạp là số của ai.' },
    mg: { why: 'Mệnh giá là số tiền của một giao dịch.' },
    hm: { also: ['ndv'], why: 'Hạn mức cộng số tiền của các giao dịch trong ngày. BA/PO trả lời là tính theo người nạp, nên đặt ở Người dùng ví cũng đúng.' },
    sd: { also: ['gd'], why: 'Số dư là dữ liệu của người dùng ví, và cũng là điều kiện để giao dịch được thực hiện.' },
    tb: { why: 'Đoạn này nói số được nạp thuộc loại thuê bao nào.' },
    tn: { also: ['gd'], why: 'Mỗi người nạp có một hạn mức riêng. Hạn mức cộng từ các giao dịch, nên đặt ở Giao dịch nạp tiền cũng đúng.' }
  }
});
