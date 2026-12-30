// Nội dung đề Thanh toán hóa đơn điện cho game Viết scenario. Phần chung nằm ở topic.js, ý nghĩa từng trường: xem games/viet-scenario/README.md.
registerContent({
  actions: ['Thanh toán hóa đơn', 'Tra cứu hóa đơn'],
  results: ['thành công', 'thất bại'],
  // Mỗi điều kiện là một lựa chọn. need: có trong đáp án mẫu. extra: đúng nhưng không bắt buộc.
  // Không có cả hai là requirement không nói tới. actions: các hành động được chấp nhận, cái đầu dùng cho đáp án mẫu.
  conditions: [
    { id: 'sc-xt', card: 'xt', text: 'khi chưa xác thực tài khoản', need: true, actions: ['Thanh toán hóa đơn'], result: 'thất bại', why: 'Chỉ người đã xác thực mới được thanh toán.' },
    { id: 'sc-sd-more', card: 'sd', text: 'khi số dư lớn hơn tiền hóa đơn', need: true, actions: ['Thanh toán hóa đơn'], result: 'thành công', why: 'Dư tiền thì phải thanh toán được. Có mốc số thì xét đủ nhỏ hơn, bằng và lớn hơn.' },
    { id: 'sc-sd-less', card: 'sd', text: 'khi số dư nhỏ hơn tiền hóa đơn', need: true, actions: ['Thanh toán hóa đơn'], result: 'thất bại', why: 'Số dư không đủ thì giao dịch không được thực hiện.' },
    { id: 'sc-sd-equal', card: 'sd', text: 'khi số dư bằng tiền hóa đơn', need: true, actions: ['Thanh toán hóa đơn'], result: 'thành công', why: 'Vừa bằng là vẫn đủ. Đây là mốc hay bị làm sai.' },
    { id: 'sc-mkh-less', card: 'mkh', text: 'khi mã khách hàng ít hơn 13 ký tự', need: true, actions: ['Tra cứu hóa đơn', 'Thanh toán hóa đơn'], result: 'thất bại', why: 'Mã phải gồm đúng 13 ký tự, thiếu là không hợp lệ.' },
    { id: 'sc-mkh-equal', card: 'mkh', text: 'khi mã khách hàng có đúng 13 ký tự', need: true, actions: ['Tra cứu hóa đơn', 'Thanh toán hóa đơn'], result: 'thành công', why: 'Đúng 13 ký tự là hợp lệ. Có mốc số thì xét đủ nhỏ hơn, bằng và lớn hơn.' },
    { id: 'sc-mkh-more', card: 'mkh', text: 'khi mã khách hàng nhiều hơn 13 ký tự', need: true, actions: ['Tra cứu hóa đơn', 'Thanh toán hóa đơn'], result: 'thất bại', why: 'Mã phải gồm đúng 13 ký tự, thừa cũng là không hợp lệ.' },
    { id: 'sc-ks', card: 'ks', text: 'khi mã khách hàng có cả chữ và số', need: true, actions: ['Tra cứu hóa đơn', 'Thanh toán hóa đơn'], result: 'thành công', why: 'Phần bổ sung cho mã gồm cả chữ và số.' },
    { id: 'sc-ct-paid', card: 'ct', text: 'khi kỳ hóa đơn đã thanh toán', need: true, actions: ['Thanh toán hóa đơn'], result: 'thất bại', why: 'Chỉ kỳ chưa thanh toán mới được trả. Trả lại kỳ đã trả là mất tiền hai lần.' },
    { id: 'sc-ct-unpaid', card: 'ct', text: 'khi kỳ hóa đơn chưa thanh toán', extra: true, actions: ['Thanh toán hóa đơn'], result: 'thành công', why: 'Đúng, nhưng các scenario thành công khác đều đã dùng kỳ chưa thanh toán.' },
    { id: 'sc-qh', card: 'qh', text: 'khi hóa đơn đã quá hạn', need: true, actions: ['Thanh toán hóa đơn'], result: 'thành công', why: 'Phần bổ sung cho thanh toán hóa đơn quá hạn.' },
    { id: 'sc-kc-new', card: 'kc', text: 'khi trả kỳ mới mà kỳ cũ chưa trả', need: true, actions: ['Thanh toán hóa đơn'], result: 'thất bại', why: 'Phải trả kỳ cũ trước rồi mới trả được kỳ mới.' },
    { id: 'sc-kc-old', card: 'kc', text: 'khi có nhiều kỳ và trả kỳ cũ trước', need: true, actions: ['Thanh toán hóa đơn'], result: 'thành công', why: 'Trả đúng thứ tự từ kỳ cũ thì phải được.' },
    { id: 'sc-tb-all', card: 'tb', text: 'khi trả toàn bộ số tiền của kỳ', need: true, actions: ['Thanh toán hóa đơn'], result: 'thành công', why: 'Requirement cho thanh toán toàn bộ số tiền của kỳ hóa đơn.' },
    { id: 'sc-tb-part', card: 'tb', text: 'khi chỉ trả một phần số tiền của kỳ', need: true, actions: ['Thanh toán hóa đơn'], result: 'thất bại', why: 'Phải trả toàn bộ số tiền của kỳ, không trả một phần.' },
    { id: 'sc-many', text: 'khi bấm nút Thanh toán nhiều lần', why: 'Requirement chưa nói tới tình huống này. Nên hỏi lại BA/PO trước khi viết scenario.' }
  ]
});
