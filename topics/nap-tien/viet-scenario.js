// Nội dung đề Nạp tiền điện thoại cho game Viết scenario. Phần chung nằm ở topic.js, ý nghĩa từng trường: xem games/viet-scenario/README.md.
registerContent({
  actions: ['Nạp tiền', 'Chọn mệnh giá'],
  results: ['thành công', 'thất bại'],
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
});
