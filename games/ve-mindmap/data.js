// Nội dung bài. Luật chơi nằm ở main.js. Cách thêm bài: xem README.md.
// id của object, thẻ và hành vi trùng với games/gan-nhan/data.js, để gắn được các thông tin đã tìm ở ải trước.
const DATA = {
  passRate: 0.7,
  levels: [
    {
      id: 'nap-tien',
      title: 'Nạp tiền điện thoại',
      requirement: 'Để người dùng nạp tiền điện thoại nhanh mà không cần ra cửa hàng, người dùng ví đã xác thực tài khoản có thể nạp tiền cho số di động của mình hoặc của người khác. Người dùng chọn nhà mạng, nhập số điện thoại và chọn mệnh giá: 10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ. Tổng tiền nạp tối đa 2.000.000đ mỗi ngày. Giao dịch chỉ được thực hiện khi số dư ví đủ để thanh toán. Sau khi nạp thành công, hệ thống trừ tiền ví và gửi thông báo cho người dùng.',
      // Kết quả gắn nhãn kế thừa từ ải 1: [id, nhãn, đoạn nguyên văn], giống games/gan-nhan/data.js.
      labels: [
        ['mt', 'Mục tiêu', 'nạp tiền điện thoại nhanh mà không cần ra cửa hàng'],
        ['ndv', 'Đối tượng', 'người dùng ví'],
        ['xt', 'Điều kiện', 'đã xác thực tài khoản'],
        ['sdd', 'Đối tượng', 'số di động'],
        ['cm', 'Ràng buộc', 'của mình hoặc của người khác'],
        ['hv1', 'Hành vi người dùng', 'chọn nhà mạng, nhập số điện thoại và chọn mệnh giá'],
        ['mg', 'Ràng buộc', '10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ'],
        ['hm', 'Ràng buộc', 'Tổng tiền nạp tối đa 2.000.000đ mỗi ngày'],
        ['gd', 'Đối tượng', 'Giao dịch'],
        ['sd', 'Điều kiện', 'khi số dư ví đủ để thanh toán'],
        ['hv2', 'Hành vi hệ thống', 'trừ tiền ví và gửi thông báo cho người dùng']
      ],
      // Phần bổ sung sau khi hỏi BA/PO, trả lời các mệnh đề Chưa rõ m13 tới m18 trong games/cua-khau/data.js.
      // Giống nhau ở games/ve-mindmap/data.js và games/viet-scenario/data.js.
      more: {
        text: 'Số di động được nạp có thể là thuê bao trả trước hoặc trả sau. Nếu người dùng chọn sai nhà mạng, hệ thống tự đổi theo số điện thoại đã nhập. Hạn mức 2.000.000đ tính theo người nạp và tính lại từ 0 giờ mỗi ngày. Khi số dư ví không đủ, hệ thống gợi ý nạp thêm tiền vào ví. Thông báo nạp thành công được gửi qua SMS.',
        labels: [
          ['sdd2', 'Đối tượng', 'Số di động được nạp'],
          ['tb', 'Ràng buộc', 'thuê bao trả trước hoặc trả sau'],
          ['hv3', 'Hành vi hệ thống', 'Nếu người dùng chọn sai nhà mạng, hệ thống tự đổi theo số điện thoại đã nhập'],
          ['tn', 'Ràng buộc', 'Hạn mức 2.000.000đ tính theo người nạp và tính lại từ 0 giờ mỗi ngày'],
          ['hv4', 'Hành vi hệ thống', 'Khi số dư ví không đủ, hệ thống gợi ý nạp thêm tiền vào ví'],
          ['hv5', 'Hành vi hệ thống', 'Thông báo nạp thành công được gửi qua SMS']
        ]
      },
      goal: 'Nạp tiền nhanh, không cần ra cửa hàng',
      objects: [
        { id: 'ndv', name: 'Người dùng ví' },
        { id: 'sdd', name: 'Số di động được nạp' },
        { id: 'gd', name: 'Giao dịch nạp tiền' }
      ],
      // object là đáp án chính, also là các đối tượng khác cũng được tính đúng.
      cards: [
        { id: 'hv1', object: 'gd', label: 'Hành vi người dùng', text: 'Chọn nhà mạng, nhập số, chọn mệnh giá', quote: 'chọn nhà mạng, nhập số điện thoại và chọn mệnh giá', why: 'Làm xong ba thao tác này là tạo ra một giao dịch.' },
        { id: 'hv2', object: 'gd', label: 'Hành vi hệ thống', text: 'Trừ tiền ví, gửi thông báo qua SMS', quote: 'trừ tiền ví và gửi thông báo cho người dùng', why: 'Đây là việc hệ thống làm khi một giao dịch thành công.' },
        { id: 'hv3', object: 'gd', also: ['sdd'], label: 'Hành vi hệ thống', text: 'Chọn sai nhà mạng thì tự đổi theo số', quote: 'Nếu người dùng chọn sai nhà mạng, hệ thống tự đổi theo số điện thoại đã nhập', why: 'Việc này xảy ra khi đang tạo giao dịch. Nhà mạng là thông tin của số được nạp, nên đặt ở Số di động được nạp cũng đúng.' },
        { id: 'hv4', object: 'gd', also: ['ndv'], label: 'Hành vi hệ thống', text: 'Thiếu số dư thì gợi ý nạp thêm vào ví', quote: 'Khi số dư ví không đủ, hệ thống gợi ý nạp thêm tiền vào ví', why: 'Việc này xảy ra khi giao dịch không thực hiện được. Số dư là của người dùng ví, nên đặt ở Người dùng ví cũng đúng.' },
        { id: 'xt', object: 'ndv', label: 'Điều kiện', text: 'Đã xác thực tài khoản', quote: 'đã xác thực tài khoản', why: 'Xác thực là trạng thái tài khoản của người dùng ví.' },
        { id: 'cm', object: 'sdd', label: 'Ràng buộc', text: 'Của mình hoặc của người khác', quote: 'của mình hoặc của người khác', why: 'Đoạn này nói số được nạp là số của ai.' },
        { id: 'mg', object: 'gd', label: 'Ràng buộc', text: '6 mệnh giá từ 10.000đ đến 500.000đ', quote: '10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ', why: 'Mệnh giá là số tiền của một giao dịch.' },
        { id: 'hm', object: 'gd', also: ['ndv'], label: 'Ràng buộc', text: 'Tối đa 2.000.000đ mỗi ngày', quote: 'Tổng tiền nạp tối đa 2.000.000đ mỗi ngày', why: 'Hạn mức cộng số tiền của các giao dịch trong ngày. BA/PO trả lời là tính theo người nạp, nên đặt ở Người dùng ví cũng đúng.' },
        { id: 'sd', object: 'ndv', also: ['gd'], label: 'Điều kiện', text: 'Số dư ví đủ để thanh toán', quote: 'khi số dư ví đủ để thanh toán', why: 'Số dư là dữ liệu của người dùng ví, và cũng là điều kiện để giao dịch được thực hiện.' },
        { id: 'tb', object: 'sdd', label: 'Ràng buộc', text: 'Thuê bao trả trước hoặc trả sau', quote: 'thuê bao trả trước hoặc trả sau', why: 'Đoạn này nói số được nạp thuộc loại thuê bao nào.' },
        { id: 'tn', object: 'ndv', also: ['gd'], label: 'Ràng buộc', text: 'Hạn mức tính theo người nạp, tính lại từ 0 giờ', quote: 'Hạn mức 2.000.000đ tính theo người nạp và tính lại từ 0 giờ mỗi ngày', why: 'Mỗi người nạp có một hạn mức riêng. Hạn mức cộng từ các giao dịch, nên đặt ở Giao dịch nạp tiền cũng đúng.' }
      ]
    }
  ]
};
