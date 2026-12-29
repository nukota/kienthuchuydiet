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
        ['hv1', 'Hành vi', 'chọn nhà mạng, nhập số điện thoại và chọn mệnh giá'],
        ['mg', 'Ràng buộc', '10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ'],
        ['hm', 'Ràng buộc', 'Tổng tiền nạp tối đa 2.000.000đ mỗi ngày'],
        ['gd', 'Đối tượng', 'Giao dịch'],
        ['sd', 'Điều kiện', 'khi số dư ví đủ để thanh toán'],
        ['hv2', 'Hành vi', 'trừ tiền ví và gửi thông báo cho người dùng']
      ],
      goal: 'Nạp tiền nhanh, không cần ra cửa hàng',
      objects: [
        { id: 'ndv', name: 'Người dùng ví' },
        { id: 'sdd', name: 'Số di động được nạp' },
        { id: 'gd', name: 'Giao dịch nạp tiền', main: true }
      ],
      // Hành vi có sẵn trên mindmap, người chơi không phải xếp.
      actions: [
        { id: 'hv1', object: 'gd', text: 'Chọn nhà mạng, nhập số, chọn mệnh giá' },
        { id: 'hv2', object: 'gd', text: 'Trừ tiền ví, gửi thông báo' }
      ],
      // object là đáp án chính, also là các đối tượng khác cũng được tính đúng.
      cards: [
        { id: 'xt', object: 'ndv', label: 'Điều kiện', text: 'Đã xác thực tài khoản', quote: 'đã xác thực tài khoản', why: 'Xác thực là trạng thái tài khoản của người dùng ví.' },
        { id: 'cm', object: 'sdd', label: 'Ràng buộc', text: 'Của mình hoặc của người khác', quote: 'của mình hoặc của người khác', why: 'Đoạn này nói số được nạp là số của ai.' },
        { id: 'mg', object: 'gd', label: 'Ràng buộc', text: '6 mệnh giá từ 10.000đ đến 500.000đ', quote: '10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ', why: 'Mệnh giá là số tiền của một giao dịch.' },
        { id: 'hm', object: 'gd', label: 'Ràng buộc', text: 'Tối đa 2.000.000đ mỗi ngày', quote: 'Tổng tiền nạp tối đa 2.000.000đ mỗi ngày', why: 'Hạn mức cộng số tiền của các giao dịch trong ngày. Tính theo ai thì requirement chưa nói.' },
        { id: 'sd', object: 'ndv', also: ['gd'], label: 'Điều kiện', text: 'Số dư ví đủ để thanh toán', quote: 'khi số dư ví đủ để thanh toán', why: 'Số dư là dữ liệu của người dùng ví, và cũng là điều kiện để giao dịch được thực hiện.' }
      ]
    }
  ]
};
