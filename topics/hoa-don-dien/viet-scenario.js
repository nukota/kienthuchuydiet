// Nội dung đề Thanh toán hóa đơn điện cho game Viết scenario. Phần chung nằm ở topic.js, ý nghĩa từng trường: xem games/viet-scenario/README.md.
registerContent({
  actions: ['Thanh toán hóa đơn', 'Tra cứu hóa đơn'],
  results: ['thành công', 'thất bại'],
  // Mảnh ghép của từng thẻ: "khi" + subject + một mảnh rels + một mảnh vals. vals chỉ có một mảnh thì hiện sẵn, không cần chọn.
  // other: lời giải thích khi người chơi ghép ra câu không có trong conditions.
  molds: {
    xt: { subject: 'tài khoản', rels: ['đã', 'chưa'], vals: ['xác thực', 'liên kết ngân hàng'], other: 'Requirement chỉ nói tới xác thực tài khoản, không nói tới liên kết ngân hàng.' },
    sd: { subject: 'số dư ví', rels: ['nhỏ hơn', 'bằng', 'lớn hơn'], vals: ['tiền hóa đơn', 'tổng tiền mọi kỳ'], other: 'Requirement nói trả theo từng kỳ, nên số dư so với tiền của kỳ đang trả.' },
    mkh: { subject: 'số ký tự của mã khách hàng', rels: ['nhỏ hơn', 'bằng', 'lớn hơn'], vals: ['13'] },
    ks: { subject: 'mã khách hàng', rels: ['có', 'không có'], vals: ['cả chữ và số', 'ký tự đặc biệt'], other: 'Phần bổ sung chỉ nói mã có thể gồm cả chữ và số. Trường hợp khác nên hỏi lại BA/PO.' },
    ct: { subject: 'kỳ hóa đơn', rels: ['đã', 'chưa'], vals: ['thanh toán'] },
    qh: { subject: 'hóa đơn', rels: ['đã', 'chưa'], vals: ['quá hạn'] },
    kc: { subject: 'có nhiều kỳ và trả', rels: ['kỳ cũ', 'kỳ mới'], vals: ['trước', 'sau'] },
    tb: { subject: 'trả', rels: ['toàn bộ', 'một phần'], vals: ['số tiền của kỳ', 'số tiền của mọi kỳ'], other: 'Requirement chỉ nói tới số tiền của từng kỳ. Trả nhiều kỳ một lúc thì nên hỏi lại BA/PO.' }
  },
  // forms: các cách ghép ra điều kiện này, viết 'mảnh rels|mảnh vals'. need: có trong đáp án mẫu. extra: đúng nhưng không bắt buộc.
  // actions: các hành động được chấp nhận, cái đầu dùng cho đáp án mẫu.
  conditions: [
    { id: 'sc-xt', forms: ['chưa|xác thực'], card: 'xt', text: 'khi chưa xác thực tài khoản', need: true, actions: ['Thanh toán hóa đơn'], result: 'thất bại', why: 'Chỉ người đã xác thực mới được thanh toán.' },
    { id: 'sc-sd-more', forms: ['lớn hơn|tiền hóa đơn'], card: 'sd', text: 'khi số dư lớn hơn tiền hóa đơn', need: true, actions: ['Thanh toán hóa đơn'], result: 'thành công', why: 'Dư tiền thì phải thanh toán được. Có mốc số thì xét đủ nhỏ hơn, bằng và lớn hơn.' },
    { id: 'sc-sd-less', forms: ['nhỏ hơn|tiền hóa đơn'], card: 'sd', text: 'khi số dư nhỏ hơn tiền hóa đơn', need: true, actions: ['Thanh toán hóa đơn'], result: 'thất bại', why: 'Số dư không đủ thì giao dịch không được thực hiện.' },
    { id: 'sc-sd-equal', forms: ['bằng|tiền hóa đơn'], card: 'sd', text: 'khi số dư bằng tiền hóa đơn', need: true, actions: ['Thanh toán hóa đơn'], result: 'thành công', why: 'Vừa bằng là vẫn đủ. Đây là mốc hay bị làm sai.' },
    { id: 'sc-mkh-less', forms: ['nhỏ hơn|13'], card: 'mkh', text: 'khi mã khách hàng ít hơn 13 ký tự', need: true, actions: ['Tra cứu hóa đơn', 'Thanh toán hóa đơn'], result: 'thất bại', why: 'Mã phải gồm đúng 13 ký tự, thiếu là không hợp lệ.' },
    { id: 'sc-mkh-equal', forms: ['bằng|13'], card: 'mkh', text: 'khi mã khách hàng có đúng 13 ký tự', need: true, actions: ['Tra cứu hóa đơn', 'Thanh toán hóa đơn'], result: 'thành công', why: 'Đúng 13 ký tự là hợp lệ. Có mốc số thì xét đủ nhỏ hơn, bằng và lớn hơn.' },
    { id: 'sc-mkh-more', forms: ['lớn hơn|13'], card: 'mkh', text: 'khi mã khách hàng nhiều hơn 13 ký tự', need: true, actions: ['Tra cứu hóa đơn', 'Thanh toán hóa đơn'], result: 'thất bại', why: 'Mã phải gồm đúng 13 ký tự, thừa cũng là không hợp lệ.' },
    { id: 'sc-ks', forms: ['có|cả chữ và số'], card: 'ks', text: 'khi mã khách hàng có cả chữ và số', need: true, actions: ['Tra cứu hóa đơn', 'Thanh toán hóa đơn'], result: 'thành công', why: 'Phần bổ sung cho mã gồm cả chữ và số.' },
    { id: 'sc-ct-paid', forms: ['đã|thanh toán'], card: 'ct', text: 'khi kỳ hóa đơn đã thanh toán', need: true, actions: ['Thanh toán hóa đơn'], result: 'thất bại', why: 'Chỉ kỳ chưa thanh toán mới được trả. Trả lại kỳ đã trả là mất tiền hai lần.' },
    { id: 'sc-ct-unpaid', forms: ['chưa|thanh toán'], card: 'ct', text: 'khi kỳ hóa đơn chưa thanh toán', extra: true, actions: ['Thanh toán hóa đơn'], result: 'thành công', why: 'Đúng, nhưng các scenario thành công khác đều đã dùng kỳ chưa thanh toán.' },
    { id: 'sc-qh', forms: ['đã|quá hạn'], card: 'qh', text: 'khi hóa đơn đã quá hạn', need: true, actions: ['Thanh toán hóa đơn'], result: 'thành công', why: 'Phần bổ sung cho thanh toán hóa đơn quá hạn.' },
    { id: 'sc-kc-new', forms: ['kỳ mới|trước', 'kỳ cũ|sau'], card: 'kc', text: 'khi trả kỳ mới mà kỳ cũ chưa trả', need: true, actions: ['Thanh toán hóa đơn'], result: 'thất bại', why: 'Phải trả kỳ cũ trước rồi mới trả được kỳ mới.' },
    { id: 'sc-kc-old', forms: ['kỳ cũ|trước', 'kỳ mới|sau'], card: 'kc', text: 'khi có nhiều kỳ và trả kỳ cũ trước', need: true, actions: ['Thanh toán hóa đơn'], result: 'thành công', why: 'Trả đúng thứ tự từ kỳ cũ thì phải được.' },
    { id: 'sc-tb-all', forms: ['toàn bộ|số tiền của kỳ'], card: 'tb', text: 'khi trả toàn bộ số tiền của kỳ', need: true, actions: ['Thanh toán hóa đơn'], result: 'thành công', why: 'Requirement cho thanh toán toàn bộ số tiền của kỳ hóa đơn.' },
    { id: 'sc-tb-part', forms: ['một phần|số tiền của kỳ'], card: 'tb', text: 'khi chỉ trả một phần số tiền của kỳ', need: true, actions: ['Thanh toán hóa đơn'], result: 'thất bại', why: 'Phải trả toàn bộ số tiền của kỳ, không trả một phần.' },
    { id: 'sc-xt-ok', forms: ['đã|xác thực'], card: 'xt', text: 'khi đã xác thực tài khoản', extra: true, actions: ['Thanh toán hóa đơn'], result: 'thành công', why: 'Đúng, nhưng các scenario thành công khác đều đã ngầm hiểu là đã xác thực.' },
    { id: 'sc-qh-not', forms: ['chưa|quá hạn'], card: 'qh', text: 'khi hóa đơn chưa quá hạn', extra: true, actions: ['Thanh toán hóa đơn'], result: 'thành công', why: 'Đúng, nhưng các scenario thành công khác đều đã dùng hóa đơn chưa quá hạn.' }
  ]
});
