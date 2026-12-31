// Nội dung đề Nạp tiền điện thoại cho game Viết scenario. Phần chung nằm ở topic.js, ý nghĩa từng trường: xem games/viet-scenario/README.md.
registerContent({
  actions: ['Nạp tiền', 'Chọn mệnh giá'],
  results: ['thành công', 'thất bại'],
  // Mảnh ghép của từng thẻ: "khi" + subject + một mảnh rels + một mảnh vals. vals chỉ có một mảnh thì hiện sẵn, không cần chọn.
  // other: lời giải thích khi người chơi ghép ra câu không có trong conditions.
  molds: {
    xt: { subject: 'tài khoản', rels: ['đã', 'chưa'], vals: ['xác thực', 'liên kết ngân hàng'], other: 'Requirement chỉ nói tới xác thực tài khoản, không nói tới liên kết ngân hàng.' },
    sd: { subject: 'số dư ví', rels: ['nhỏ hơn', 'bằng', 'lớn hơn'], vals: ['mệnh giá', '2.000.000đ'], other: '2.000.000đ là hạn mức nạp trong ngày. Số dư ví thì so với mệnh giá.' },
    cm: { subject: 'số được nạp', rels: ['là', 'không phải là'], vals: ['số của mình', 'số của người khác'] },
    mg: { subject: 'mệnh giá', rels: ['là', 'không phải là'], vals: ['một trong 6 mức'], other: 'Người dùng chỉ chọn trong 6 mức. Requirement không nói tới mức khác, nên hỏi lại BA/PO.' },
    hm: { subject: 'tổng nạp trong ngày', rels: ['nhỏ hơn', 'bằng', 'lớn hơn'], vals: ['2.000.000đ', 'số dư ví'], other: 'Hạn mức trong ngày là 2.000.000đ, không tính theo số dư ví.' },
    tb: { subject: 'số được nạp', rels: ['là', 'không phải là'], vals: ['thuê bao trả trước', 'thuê bao trả sau'] },
    tn: { subject: 'đã nạp đủ 2.000.000đ và', rels: ['chưa qua', 'đã qua'], vals: ['0 giờ', '24 giờ từ lần nạp'], other: 'Hạn mức tính lại lúc 0 giờ, không phải sau 24 giờ.' }
  },
  // forms: các cách ghép ra điều kiện này, viết 'mảnh rels|mảnh vals'. need: có trong đáp án mẫu. extra: đúng nhưng không bắt buộc.
  // actions: các hành động được chấp nhận, cái đầu dùng cho đáp án mẫu.
  conditions: [
    { id: 'sc-xt', forms: ['chưa|xác thực'], card: 'xt', text: 'khi chưa xác thực tài khoản', need: true, actions: ['Nạp tiền'], result: 'thất bại', why: 'Chỉ người đã xác thực mới được nạp.' },
    { id: 'sc-sd-more', forms: ['lớn hơn|mệnh giá'], card: 'sd', text: 'khi số dư lớn hơn mệnh giá', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Dư tiền thì phải nạp được. Có mốc số thì xét đủ nhỏ hơn, bằng và lớn hơn.' },
    { id: 'sc-sd-less', forms: ['nhỏ hơn|mệnh giá'], card: 'sd', text: 'khi số dư nhỏ hơn mệnh giá', need: true, actions: ['Nạp tiền'], result: 'thất bại', why: 'Số dư không đủ thì giao dịch không được thực hiện.' },
    { id: 'sc-sd-equal', forms: ['bằng|mệnh giá'], card: 'sd', text: 'khi số dư bằng mệnh giá', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Vừa bằng là vẫn đủ. Đây là mốc hay bị làm sai.' },
    { id: 'sc-cm-other', forms: ['là|số của người khác', 'không phải là|số của mình'], card: 'cm', text: 'khi nạp cho số của người khác', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Requirement cho nạp cho số của người khác.' },
    { id: 'sc-cm-self', forms: ['là|số của mình', 'không phải là|số của người khác'], card: 'cm', text: 'khi nạp cho số của mình', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Requirement cho nạp cho số của mình.' },
    { id: 'sc-mg', forms: ['là|một trong 6 mức'], card: 'mg', text: 'khi chọn một trong 6 mệnh giá', need: true, actions: ['Chọn mệnh giá', 'Nạp tiền'], result: 'thành công', why: 'Cả 6 mệnh giá đều phải chọn được.' },
    { id: 'sc-hm-over', forms: ['lớn hơn|2.000.000đ'], card: 'hm', text: 'khi tổng nạp trong ngày lớn hơn 2.000.000đ', need: true, actions: ['Nạp tiền'], result: 'thất bại', why: 'Vượt mức tối đa trong ngày.' },
    { id: 'sc-hm-equal', forms: ['bằng|2.000.000đ'], card: 'hm', text: 'khi tổng nạp trong ngày bằng 2.000.000đ', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Tối đa 2.000.000đ là tính cả 2.000.000đ.' },
    { id: 'sc-hm-less', forms: ['nhỏ hơn|2.000.000đ'], card: 'hm', text: 'khi tổng nạp trong ngày nhỏ hơn 2.000.000đ', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Chưa tới mức tối đa thì phải nạp được. Có mốc số thì xét đủ nhỏ hơn, bằng và lớn hơn.' },
    { id: 'sc-tb-pre', forms: ['là|thuê bao trả trước', 'không phải là|thuê bao trả sau'], card: 'tb', text: 'khi số được nạp là thuê bao trả trước', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Requirement cho nạp cho thuê bao trả trước.' },
    { id: 'sc-tb-post', forms: ['là|thuê bao trả sau', 'không phải là|thuê bao trả trước'], card: 'tb', text: 'khi số được nạp là thuê bao trả sau', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Phần bổ sung cho nạp cả thuê bao trả sau.' },
    { id: 'sc-tn', forms: ['đã qua|0 giờ'], card: 'tn', text: 'khi qua 0 giờ, dù hôm trước đã nạp đủ 2.000.000đ', need: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Qua 0 giờ thì hạn mức được tính lại từ đầu.' },
    { id: 'sc-xt-ok', forms: ['đã|xác thực'], card: 'xt', text: 'khi đã xác thực tài khoản', extra: true, actions: ['Nạp tiền'], result: 'thành công', why: 'Đúng, nhưng các scenario thành công khác đều đã ngầm hiểu là đã xác thực.' },
    { id: 'sc-tn-before', forms: ['chưa qua|0 giờ'], card: 'tn', text: 'khi đã nạp đủ 2.000.000đ và chưa qua 0 giờ', extra: true, actions: ['Nạp tiền'], result: 'thất bại', why: 'Chưa qua 0 giờ thì hạn mức chưa được tính lại, nạp thêm là vượt mức.' }
  ]
});
