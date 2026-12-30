// Nội dung bài. Luật chơi nằm ở main.js. Cách thêm bài: xem README.md.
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
      actions: ['Nạp tiền', 'Chọn mệnh giá'],
      results: ['thành công', 'thất bại'],
      // Mindmap kế thừa từ ải 2, giống games/ve-mindmap/data.js: gốc, các nhánh đối tượng và hành vi. id trùng với thẻ ở ải 2.
      goal: 'Nạp tiền nhanh, không cần ra cửa hàng',
      objects: ['Người dùng ví', 'Số di động được nạp', 'Giao dịch nạp tiền'],
      behaviors: [
        { id: 'hv1', object: 'Giao dịch nạp tiền', label: 'Hành vi người dùng', text: 'Chọn nhà mạng, nhập số, chọn mệnh giá' },
        { id: 'hv2', object: 'Giao dịch nạp tiền', label: 'Hành vi hệ thống', text: 'Trừ tiền ví, gửi thông báo qua SMS' },
        { id: 'hv3', object: 'Giao dịch nạp tiền', label: 'Hành vi hệ thống', text: 'Chọn sai nhà mạng thì tự đổi theo số' },
        { id: 'hv4', object: 'Giao dịch nạp tiền', label: 'Hành vi hệ thống', text: 'Thiếu số dư thì gợi ý nạp thêm vào ví' }
      ],
      // Các thẻ trên mindmap, id trùng với games/gan-nhan/data.js. quote là đoạn requirement của thẻ.
      cards: [
        { id: 'xt', object: 'Người dùng ví', label: 'Điều kiện', text: 'Đã xác thực tài khoản', quote: 'đã xác thực tài khoản' },
        { id: 'sd', object: 'Người dùng ví', label: 'Điều kiện', text: 'Số dư ví đủ để thanh toán', quote: 'khi số dư ví đủ để thanh toán' },
        { id: 'cm', object: 'Số di động được nạp', label: 'Ràng buộc', text: 'Của mình hoặc của người khác', quote: 'của mình hoặc của người khác' },
        { id: 'mg', object: 'Giao dịch nạp tiền', label: 'Ràng buộc', text: '6 mệnh giá từ 10.000đ đến 500.000đ', quote: '10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ' },
        { id: 'hm', object: 'Giao dịch nạp tiền', label: 'Ràng buộc', text: 'Tối đa 2.000.000đ mỗi ngày', quote: 'Tổng tiền nạp tối đa 2.000.000đ mỗi ngày' },
        { id: 'tb', object: 'Số di động được nạp', label: 'Ràng buộc', text: 'Thuê bao trả trước hoặc trả sau', quote: 'thuê bao trả trước hoặc trả sau' },
        { id: 'tn', object: 'Người dùng ví', label: 'Ràng buộc', text: 'Hạn mức tính theo người nạp, tính lại từ 0 giờ', quote: 'Hạn mức 2.000.000đ tính theo người nạp và tính lại từ 0 giờ mỗi ngày' }
      ],
      // Mỗi điều kiện là một lựa chọn. need: có trong đáp án mẫu. extra: đúng nhưng không bắt buộc.
      // Không có cả hai là requirement không nói tới. actions: các hành động được chấp nhận, cái đầu dùng cho đáp án mẫu.
      conditions: [
        { id: 'sc-xt', card: 'xt', text: 'khi chưa xác thực tài khoản', need: true, actions: ['Nạp tiền'], result: 'thất bại', why: 'Chỉ người đã xác thực mới được nạp.' },
        { id: 'sc-sd-more', card: 'sd', text: 'khi số dư lớn hơn mệnh giá', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Dư tiền thì phải nạp được. Có mốc số thì xét đủ nhỏ hơn, bằng và lớn hơn.' },
        { id: 'sc-sd-less', card: 'sd', text: 'khi số dư nhỏ hơn mệnh giá', need: true, actions: ['Nạp tiền'], result: 'thất bại', why: 'Số dư không đủ thì giao dịch không được thực hiện.' },
        { id: 'sc-sd-equal', card: 'sd', text: 'khi số dư bằng mệnh giá', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Vừa bằng là vẫn đủ. Đây là mốc hay bị làm sai.' },
        { id: 'sc-cm-other', card: 'cm', text: 'khi nạp cho số của người khác', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Requirement cho nạp cho số của người khác.' },
        { id: 'sc-cm-self', card: 'cm', text: 'khi nạp cho số của mình', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Requirement cho nạp cho số của mình.' },
        { id: 'sc-mg', card: 'mg', text: 'khi chọn một trong 6 mệnh giá', need: true, actions: ['Chọn mệnh giá', 'Nạp tiền'], result: 'thành công', why: 'Cả 6 mệnh giá đều phải chọn được.' },
        { id: 'sc-hm-over', card: 'hm', text: 'khi tổng nạp trong ngày lớn hơn 2.000.000đ', need: true, actions: ['Nạp tiền'], result: 'thất bại', why: 'Vượt mức tối đa trong ngày.' },
        { id: 'sc-hm-equal', card: 'hm', text: 'khi tổng nạp trong ngày bằng 2.000.000đ', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Tối đa 2.000.000đ là tính cả 2.000.000đ.' },
        { id: 'sc-hm-less', card: 'hm', text: 'khi tổng nạp trong ngày nhỏ hơn 2.000.000đ', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Chưa tới mức tối đa thì phải nạp được. Có mốc số thì xét đủ nhỏ hơn, bằng và lớn hơn.' },
        { id: 'sc-tb-pre', card: 'tb', text: 'khi số được nạp là thuê bao trả trước', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Requirement cho nạp cho thuê bao trả trước.' },
        { id: 'sc-tb-post', card: 'tb', text: 'khi số được nạp là thuê bao trả sau', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Phần bổ sung cho nạp cả thuê bao trả sau.' },
        { id: 'sc-tn', card: 'tn', text: 'khi qua 0 giờ, dù hôm trước đã nạp đủ 2.000.000đ', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Qua 0 giờ thì hạn mức được tính lại từ đầu.' },
        { id: 'sc-many', text: 'khi bấm nút Nạp nhiều lần', why: 'Requirement chưa nói tới tình huống này. Nên hỏi lại BA/PO trước khi viết scenario.' }
      ]
    }
  ]
};
