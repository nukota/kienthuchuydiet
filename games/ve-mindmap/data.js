// Nội dung bài. Luật chơi nằm ở main.js. Cách thêm bài: xem README.md.
// id của object, thẻ và hành vi trùng với games/gan-nhan/data.js, để gắn được các thông tin đã tìm ở ải trước.
const DATA = {
  passRate: 0.7,
  levels: [
    {
      id: 'nap-tien',
      title: 'Nạp tiền điện thoại',
      requirement: 'Tính năng nạp tiền giúp người dùng ví nạp tiền điện thoại nhanh mà không cần ra cửa hàng. Chỉ người dùng đã xác thực tài khoản mới được nạp tiền. Người dùng nạp được cho số điện thoại của mình hoặc của người khác. Để nạp tiền, người dùng chọn nhà mạng, nhập số cần nạp và chọn mệnh giá. Mệnh giá là một trong 6 giá trị: 10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ. Giao dịch nạp tiền chỉ được thực hiện khi số dư ví lớn hơn hoặc bằng mệnh giá. Mỗi ngày, tổng tiền nạp không vượt quá hạn mức 2.000.000đ, tính cả giao dịch đang thực hiện. Sau khi nạp thành công, hệ thống trừ tiền ví và gửi thông báo cho người dùng.',
      // Kết quả gắn nhãn kế thừa từ ải 1: [id, nhãn, đoạn nguyên văn], giống games/gan-nhan/data.js.
      labels: [
        ['mt', 'Mục tiêu', 'nạp tiền điện thoại nhanh mà không cần ra cửa hàng'],
        ['ndv', 'Đối tượng', 'người dùng ví'],
        ['xt', 'Điều kiện', 'đã xác thực tài khoản'],
        ['sdd', 'Đối tượng', 'số điện thoại'],
        ['cm', 'Ràng buộc', 'của mình hoặc của người khác'],
        ['hv1', 'Hành vi', 'chọn nhà mạng, nhập số cần nạp và chọn mệnh giá'],
        ['mg', 'Ràng buộc', '10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ'],
        ['hm', 'Ràng buộc', 'tổng tiền nạp không vượt quá hạn mức 2.000.000đ'],
        ['gd', 'Đối tượng', 'Giao dịch nạp tiền'],
        ['sd', 'Điều kiện', 'khi số dư ví lớn hơn hoặc bằng mệnh giá'],
        ['hv2', 'Hành vi', 'trừ tiền ví và gửi thông báo cho người dùng']
      ],
      // Phần bổ sung sau khi hỏi BA/PO, trả lời các mệnh đề Chưa rõ m13 tới m18 trong games/cua-khau/data.js.
      // Giống nhau ở games/ve-mindmap/data.js và games/viet-scenario/data.js.
      more: {
        text: 'Số điện thoại được nạp có thể là thuê bao trả trước hoặc trả sau. Nếu người dùng chọn sai nhà mạng, hệ thống tự đổi sang nhà mạng đúng của số điện thoại đã nhập. Hạn mức 2.000.000đ tính theo người nạp và tính lại từ 0 giờ mỗi ngày. Nếu số dư ví nhỏ hơn mệnh giá, hệ thống gợi ý nạp thêm tiền vào ví. Thông báo nạp thành công được gửi qua SMS.',
        labels: [
          ['sdd2', 'Đối tượng', 'Số điện thoại được nạp'],
          ['tb', 'Ràng buộc', 'thuê bao trả trước hoặc trả sau'],
          ['hv3', 'Hành vi', 'Nếu người dùng chọn sai nhà mạng, hệ thống tự đổi sang nhà mạng đúng của số điện thoại đã nhập'],
          ['tn', 'Ràng buộc', 'Hạn mức 2.000.000đ tính theo người nạp và tính lại từ 0 giờ mỗi ngày'],
          ['hv4', 'Hành vi', 'Nếu số dư ví nhỏ hơn mệnh giá, hệ thống gợi ý nạp thêm tiền vào ví'],
          ['hv5', 'Hành vi', 'Thông báo nạp thành công được gửi qua SMS']
        ]
      },
      goal: 'Nạp tiền nhanh, không cần ra cửa hàng',
      objects: [
        { id: 'ndv', name: 'Người dùng ví' },
        { id: 'sdd', name: 'Số điện thoại được nạp' },
        { id: 'gd', name: 'Giao dịch nạp tiền' }
      ],
      // object là đáp án chính, also là các đối tượng khác cũng được tính đúng.
      cards: [
        { id: 'hv1', object: 'gd', label: 'Hành vi', text: 'Chọn nhà mạng, nhập số, chọn mệnh giá', quote: 'chọn nhà mạng, nhập số cần nạp và chọn mệnh giá', why: 'Ba thao tác này tạo ra một giao dịch nạp tiền.' },
        { id: 'hv2', object: 'gd', label: 'Hành vi', text: 'Trừ tiền ví, gửi thông báo qua SMS', quote: 'trừ tiền ví và gửi thông báo cho người dùng', why: 'Đây là hai việc hệ thống làm khi một giao dịch thành công.' },
        { id: 'hv3', object: 'gd', also: ['sdd'], label: 'Hành vi', text: 'Chọn sai nhà mạng thì hệ thống tự đổi cho đúng', quote: 'Nếu người dùng chọn sai nhà mạng, hệ thống tự đổi sang nhà mạng đúng của số điện thoại đã nhập', why: 'Việc này xảy ra khi đang tạo giao dịch. Nhà mạng là thông tin của số được nạp, nên đặt ở Số điện thoại được nạp cũng đúng.' },
        { id: 'hv4', object: 'gd', also: ['ndv'], label: 'Hành vi', text: 'Số dư không đủ thì gợi ý nạp thêm vào ví', quote: 'Nếu số dư ví nhỏ hơn mệnh giá, hệ thống gợi ý nạp thêm tiền vào ví', why: 'Việc này xảy ra khi giao dịch không thực hiện được. Số dư là của người dùng ví, nên đặt ở Người dùng ví cũng đúng.' },
        { id: 'xt', object: 'ndv', label: 'Điều kiện', text: 'Đã xác thực tài khoản', quote: 'đã xác thực tài khoản', why: 'Xác thực là trạng thái tài khoản của người dùng ví.' },
        { id: 'cm', object: 'sdd', label: 'Ràng buộc', text: 'Số của mình hoặc của người khác', quote: 'của mình hoặc của người khác', why: 'Đoạn này cho biết số được nạp là của ai.' },
        { id: 'mg', object: 'gd', label: 'Ràng buộc', text: '6 mệnh giá từ 10.000đ đến 500.000đ', quote: '10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ', why: 'Mệnh giá là số tiền của một giao dịch.' },
        { id: 'hm', object: 'gd', also: ['ndv'], label: 'Ràng buộc', text: 'Tổng tiền nạp mỗi ngày không quá 2.000.000đ', quote: 'tổng tiền nạp không vượt quá hạn mức 2.000.000đ', why: 'Tổng tiền nạp là tổng các giao dịch trong ngày. BA/PO trả lời hạn mức tính theo người nạp, nên đặt ở Người dùng ví cũng đúng.' },
        { id: 'sd', object: 'ndv', also: ['gd'], label: 'Điều kiện', text: 'Số dư ví lớn hơn hoặc bằng mệnh giá', quote: 'khi số dư ví lớn hơn hoặc bằng mệnh giá', why: 'Số dư là dữ liệu của người dùng ví. Đây cũng là điều kiện để giao dịch được thực hiện, nên đặt ở Giao dịch nạp tiền cũng đúng.' },
        { id: 'tb', object: 'sdd', label: 'Ràng buộc', text: 'Thuê bao trả trước hoặc trả sau', quote: 'thuê bao trả trước hoặc trả sau', why: 'Đoạn này nói số được nạp thuộc loại thuê bao nào.' },
        { id: 'tn', object: 'ndv', also: ['gd'], label: 'Ràng buộc', text: 'Hạn mức tính theo người nạp, tính lại từ 0 giờ', quote: 'Hạn mức 2.000.000đ tính theo người nạp và tính lại từ 0 giờ mỗi ngày', why: 'Mỗi người nạp có một hạn mức riêng. Hạn mức cộng từ các giao dịch, nên đặt ở Giao dịch nạp tiền cũng đúng.' }
      ]
    }
  ]
};
