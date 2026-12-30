// Nội dung bài. Luật chơi nằm ở main.js. Cách thêm bài: xem README.md.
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
      actions: ['Nạp tiền', 'Chọn mệnh giá'],
      results: ['thành công', 'thất bại'],
      // Mindmap kế thừa từ ải 2, giống games/ve-mindmap/data.js: gốc, các nhánh đối tượng và hành vi. id trùng với thẻ ở ải 2.
      goal: 'Nạp tiền nhanh, không cần ra cửa hàng',
      objects: ['Người dùng ví', 'Số điện thoại được nạp', 'Giao dịch nạp tiền'],
      behaviors: [
        { id: 'hv1', object: 'Giao dịch nạp tiền', text: 'Chọn nhà mạng, nhập số, chọn mệnh giá' },
        { id: 'hv2', object: 'Giao dịch nạp tiền', text: 'Trừ tiền ví, gửi thông báo qua SMS' },
        { id: 'hv3', object: 'Giao dịch nạp tiền', text: 'Chọn sai nhà mạng thì hệ thống tự đổi cho đúng' },
        { id: 'hv4', object: 'Giao dịch nạp tiền', text: 'Số dư không đủ thì gợi ý nạp thêm vào ví' }
      ],
      // Các thẻ trên mindmap, id trùng với games/gan-nhan/data.js. quote là đoạn requirement của thẻ.
      cards: [
        { id: 'xt', object: 'Người dùng ví', label: 'Điều kiện', text: 'Đã xác thực tài khoản', quote: 'đã xác thực tài khoản' },
        { id: 'sd', object: 'Người dùng ví', label: 'Điều kiện', text: 'Số dư ví lớn hơn hoặc bằng mệnh giá', quote: 'khi số dư ví lớn hơn hoặc bằng mệnh giá' },
        { id: 'cm', object: 'Số điện thoại được nạp', label: 'Ràng buộc', text: 'Số của mình hoặc của người khác', quote: 'của mình hoặc của người khác' },
        { id: 'mg', object: 'Giao dịch nạp tiền', label: 'Ràng buộc', text: '6 mệnh giá từ 10.000đ đến 500.000đ', quote: '10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ' },
        { id: 'hm', object: 'Giao dịch nạp tiền', label: 'Ràng buộc', text: 'Tổng tiền nạp mỗi ngày không quá 2.000.000đ', quote: 'tổng tiền nạp không vượt quá hạn mức 2.000.000đ' },
        { id: 'tb', object: 'Số điện thoại được nạp', label: 'Ràng buộc', text: 'Thuê bao trả trước hoặc trả sau', quote: 'thuê bao trả trước hoặc trả sau' },
        { id: 'tn', object: 'Người dùng ví', label: 'Ràng buộc', text: 'Hạn mức tính theo người nạp, tính lại từ 0 giờ', quote: 'Hạn mức 2.000.000đ tính theo người nạp và tính lại từ 0 giờ mỗi ngày' }
      ],
      // Mỗi điều kiện là một lựa chọn. need: có trong đáp án mẫu. extra: đúng nhưng không bắt buộc.
      // Không có cả hai là requirement không nói tới. actions: các hành động được chấp nhận, cái đầu dùng cho đáp án mẫu.
      conditions: [
        { id: 'sc-xt', card: 'xt', text: 'khi tài khoản chưa xác thực', need: true, actions: ['Nạp tiền'], result: 'thất bại', why: 'Requirement viết chỉ người dùng đã xác thực mới được nạp tiền.' },
        { id: 'sc-sd-more', card: 'sd', text: 'khi số dư ví lớn hơn mệnh giá', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Requirement cho nạp khi số dư lớn hơn hoặc bằng mệnh giá. Có mốc số thì viết đủ ba trường hợp: nhỏ hơn, bằng và lớn hơn.' },
        { id: 'sc-sd-less', card: 'sd', text: 'khi số dư ví nhỏ hơn mệnh giá', need: true, actions: ['Nạp tiền'], result: 'thất bại', why: 'Số dư nhỏ hơn mệnh giá thì giao dịch không được thực hiện.' },
        { id: 'sc-sd-equal', card: 'sd', text: 'khi số dư ví bằng mệnh giá', need: true, actions: ['Nạp tiền'], result: 'thành công', why: '"Lớn hơn hoặc bằng" có tính cả trường hợp bằng. Đây là mốc dễ bị làm sai nhất.' },
        { id: 'sc-cm-other', card: 'cm', text: 'khi số được nạp là của người khác', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Requirement cho phép nạp cho số của người khác.' },
        { id: 'sc-cm-self', card: 'cm', text: 'khi số được nạp là của mình', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Requirement cho phép nạp cho số của mình.' },
        { id: 'sc-mg', card: 'mg', text: 'khi chọn mệnh giá có trong danh sách', need: true, actions: ['Chọn mệnh giá', 'Nạp tiền'], result: 'thành công', why: 'Requirement liệt kê 6 mệnh giá, mệnh giá nào trong đó cũng phải dùng được.' },
        { id: 'sc-hm-over', card: 'hm', text: 'khi tổng tiền nạp trong ngày (tính cả lần này) lớn hơn 2.000.000đ', need: true, actions: ['Nạp tiền'], result: 'thất bại', why: 'Tổng tiền nạp không được vượt quá hạn mức 2.000.000đ.' },
        { id: 'sc-hm-equal', card: 'hm', text: 'khi tổng tiền nạp trong ngày (tính cả lần này) bằng 2.000.000đ', need: true, actions: ['Nạp tiền'], result: 'thành công', why: '"Không vượt quá" nghĩa là đúng 2.000.000đ vẫn được phép.' },
        { id: 'sc-hm-less', card: 'hm', text: 'khi tổng tiền nạp trong ngày (tính cả lần này) nhỏ hơn 2.000.000đ', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Chưa tới hạn mức thì phải nạp được. Có mốc số thì viết đủ ba trường hợp: nhỏ hơn, bằng và lớn hơn.' },
        { id: 'sc-tb-pre', card: 'tb', text: 'khi số được nạp là thuê bao trả trước', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'BA/PO trả lời thuê bao trả trước nạp được.' },
        { id: 'sc-tb-post', card: 'tb', text: 'khi số được nạp là thuê bao trả sau', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'BA/PO trả lời thuê bao trả sau cũng nạp được.' },
        { id: 'sc-tn', card: 'tn', text: 'khi đã qua 0 giờ, dù hôm trước đã dùng hết hạn mức', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'BA/PO trả lời hạn mức được tính lại từ 0 giờ, nên sang ngày mới là nạp được.' },
        { id: 'sc-many', text: 'khi bấm nút Nạp tiền nhiều lần liên tiếp', why: 'Requirement chưa nói tới tình huống này. Nên hỏi lại BA/PO trước khi viết scenario.' }
      ]
    }
  ]
};
