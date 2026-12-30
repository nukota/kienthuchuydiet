// Nội dung các bài và các con số để chỉnh độ khó. Luật chơi nằm ở main.js. Cách thêm bài: xem README.md.
//
// Phần types và levels chép nguyên văn từ games/dap-chuot/data.js. Mỗi type là một quốc tịch, mỗi mệnh đề là một người.
const DATA = {
  passRate: 0.7,
  plotters: 4,          // đủ số người này trong hang ổ tội phạm thì thành phố bị đánh bom
  perOrder: 6,          // số người xét trong một chỉ định
  rightRange: [2, 4],   // số người đúng chỉ định trong mỗi chỉ định, ít nhất và nhiều nhất

  // Tên bịa, không gắn với nước nào có thật.
  names: ['Toma Reli', 'Mira Kado', 'Orin Vasu', 'Sela Donu', 'Bako Lirr', 'Nela Tovi', 'Ruko Amet', 'Dila Moru', 'Pavo Senn',
    'Iska Loru', 'Kemo Darr', 'Yuna Belo', 'Arlo Tiku', 'Zeri Nomo', 'Halo Beni', 'Lumi Rako', 'Davo Kesh', 'Tiva Olun'],

  // Câu nói của người được duyệt sai chỉ định, theo thứ tự vào hang ổ tội phạm. Câu cuối nói khi đã đủ người.
  schemes: ['Hề hề, qua cửa dễ như chơi.', 'Dấu duyệt đẹp lắm, ngài sĩ quan ạ.', 'Suỵt. Chờ thêm một người nữa thôi.', 'Đủ người rồi. Hành động!'],
  thanks: ['Cảm ơn sĩ quan!', 'Tới nơi rồi!', 'Cuối cùng cũng được vào!', 'Chào thành phố!'],

  types: [
    { id: 'noi-ro', name: 'Nói rõ', desc: 'Chỉ ra được câu trong requirement viết điều này.' },
    { id: 'ngam-hieu', name: 'Ngầm hiểu', desc: 'Requirement không viết, nhưng ai đọc cũng hiểu như nhau. Làm khác đi là sai.' },
    { id: 'chua-ro', name: 'Chưa rõ', desc: 'Requirement không viết, và có nhiều cách làm hợp lý. Phải hỏi lại BA/PO.' }
  ],

  levels: [
    {
      id: 'nap-tien',
      title: 'Nạp tiền điện thoại',
      requirement: [
        'Tính năng nạp tiền giúp người dùng ví nạp tiền điện thoại nhanh mà không cần ra cửa hàng. Chỉ người dùng đã xác thực tài khoản mới được nạp tiền. Người dùng nạp được cho số điện thoại của mình hoặc của người khác. Để nạp tiền, người dùng chọn nhà mạng, nhập số cần nạp và chọn mệnh giá. Mệnh giá là một trong 6 giá trị: 10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ. Giao dịch nạp tiền chỉ được thực hiện khi số dư ví lớn hơn hoặc bằng mệnh giá. Mỗi ngày, tổng tiền nạp không vượt quá hạn mức 2.000.000đ, tính cả giao dịch đang thực hiện. Sau khi nạp thành công, hệ thống trừ tiền ví và gửi thông báo cho người dùng.'
      ],
      // Kết quả gắn nhãn kế thừa từ ải 1: [nhãn, đoạn nguyên văn], giống games/gan-nhan/data.js. Bài không có labels thì hiện chữ thường.
      labels: [
        ['Mục tiêu', 'nạp tiền điện thoại nhanh mà không cần ra cửa hàng'], ['Đối tượng', 'người dùng ví'], ['Điều kiện', 'đã xác thực tài khoản'],
        ['Đối tượng', 'số điện thoại'], ['Ràng buộc', 'của mình hoặc của người khác'], ['Hành vi', 'chọn nhà mạng, nhập số cần nạp và chọn mệnh giá'],
        ['Ràng buộc', '10.000đ, 20.000đ, 50.000đ, 100.000đ, 200.000đ hoặc 500.000đ'], ['Ràng buộc', 'tổng tiền nạp không vượt quá hạn mức 2.000.000đ'],
        ['Đối tượng', 'Giao dịch nạp tiền'], ['Điều kiện', 'khi số dư ví lớn hơn hoặc bằng mệnh giá'], ['Hành vi', 'trừ tiền ví và gửi thông báo cho người dùng']
      ],
      // about: id của ý đã gắn nhãn trong games/gan-nhan/data.js mà mệnh đề nói tới, để gắn mệnh đề vào ý đó.
      statements: [
        { id: 'm1', about: 'mg', type: 'noi-ro', text: 'Người dùng chọn được một trong 6 mệnh giá, từ 10.000đ đến 500.000đ', reason: 'Requirement liệt kê đủ 6 mệnh giá.' },
        { id: 'm2', about: 'sd', type: 'noi-ro', text: 'Số dư ví nhỏ hơn mệnh giá thì không nạp được', reason: 'Requirement viết giao dịch chỉ được thực hiện khi số dư "lớn hơn hoặc bằng mệnh giá".' },
        { id: 'm3', about: 'cm', type: 'noi-ro', text: 'Người dùng nạp được tiền cho số của người khác', reason: 'Requirement viết "của mình hoặc của người khác".' },
        { id: 'm4', about: 'hm', type: 'noi-ro', text: 'Trong một ngày, người dùng không nạp được quá 2.000.000đ', reason: 'Requirement viết "không vượt quá hạn mức 2.000.000đ".' },
        { id: 'm5', about: 'hv2', type: 'noi-ro', text: 'Nạp thành công thì người dùng nhận được thông báo', reason: 'Requirement viết "gửi thông báo cho người dùng".' },
        { id: 'm6', about: 'hv1', type: 'noi-ro', text: 'Khi nạp tiền, người dùng chọn nhà mạng, nhập số cần nạp và chọn mệnh giá', reason: 'Requirement viết đúng ba thao tác này.' },

        { id: 'm7', about: 'hv2', type: 'ngam-hieu', text: 'Nạp thất bại thì không bị trừ tiền ví', reason: 'Requirement chỉ viết trừ tiền sau khi nạp thành công. Thất bại mà vẫn trừ là lỗi mất tiền.' },
        { id: 'm8', about: 'sdd', type: 'ngam-hieu', text: 'Tiền được nạp vào đúng số điện thoại đã nhập', reason: 'Requirement không viết, nhưng nạp nhầm sang số khác thì chắc chắn là lỗi.' },
        { id: 'm9', about: 'hv2', type: 'ngam-hieu', text: 'Một giao dịch thành công chỉ bị trừ tiền một lần', reason: 'Requirement không viết, nhưng trừ hai lần cho một giao dịch thì chắc chắn là lỗi.' },
        { id: 'm10', about: 'mg', type: 'ngam-hieu', text: 'Số điện thoại được nạp nhận đúng mệnh giá đã chọn', reason: 'Requirement không viết, nhưng chọn 50.000đ mà chỉ nhận 20.000đ thì chắc chắn là lỗi.' },
        { id: 'm11', about: 'sdd', type: 'ngam-hieu', text: 'Số điện thoại không tồn tại thì không nạp được', reason: 'Requirement không viết, nhưng không có số nhận thì không thể nạp thành công.' },
        { id: 'm12', about: 'hm', type: 'ngam-hieu', text: 'Giao dịch thất bại không bị tính vào hạn mức ngày', reason: 'Hạn mức tính trên tiền nạp, mà giao dịch thất bại thì chưa nạp được đồng nào.' },

        { id: 'm13', about: 'sd', type: 'chua-ro', text: 'Số dư không đủ thì hệ thống gợi ý nạp thêm tiền vào ví', reason: 'Requirement không viết hệ thống phản hồi thế nào. Cũng có thể chỉ báo lỗi.' },
        { id: 'm14', about: 'hm', type: 'chua-ro', text: 'Hạn mức 2.000.000đ mỗi ngày tính theo người nạp', reason: 'Requirement không viết tính theo ai. Cũng có thể tính theo số điện thoại được nạp.' },
        { id: 'm15', about: 'hm', type: 'chua-ro', text: 'Hạn mức ngày được tính lại từ 0 giờ', reason: 'Requirement chỉ viết "mỗi ngày". Cũng có thể tính theo 24 giờ gần nhất.' },
        { id: 'm16', about: 'hv2', type: 'chua-ro', text: 'Thông báo nạp thành công được gửi qua SMS', reason: 'Requirement có viết gửi thông báo, nhưng không viết gửi qua đâu. Cũng có thể gửi trong ứng dụng.' },
        { id: 'm17', about: 'sdd', type: 'chua-ro', text: 'Thuê bao trả sau cũng nạp được tiền', reason: 'Requirement không nói tới loại thuê bao. Cũng có thể chỉ cho nạp thuê bao trả trước.' },
        { id: 'm18', about: 'hv1', type: 'chua-ro', text: 'Chọn sai nhà mạng thì hệ thống tự đổi cho đúng với số điện thoại đã nhập', reason: 'Requirement không viết cách xử lý. Cũng có thể báo lỗi để người dùng tự chọn lại.' }
      ]
    },
    {
      id: 'hoa-don-dien',
      title: 'Thanh toán hóa đơn điện',
      requirement: [
        'Người dùng ví đã xác thực tài khoản có thể thanh toán hóa đơn điện bằng cách nhập mã khách hàng gồm 13 ký tự. Hệ thống tra cứu và hiển thị kỳ hóa đơn chưa thanh toán. Người dùng thanh toán toàn bộ số tiền của kỳ hóa đơn; giao dịch chỉ được thực hiện khi số dư ví đủ để thanh toán.'
      ],
      statements: [
        { id: 'm1', type: 'noi-ro', text: 'Mã khách hàng gồm 13 ký tự', reason: 'Requirement viết đúng con số này.' },
        { id: 'm2', type: 'noi-ro', text: 'Thanh toán toàn bộ số tiền của kỳ hóa đơn', reason: 'Requirement viết đúng câu này.' },
        { id: 'm3', type: 'noi-ro', text: 'Số dư ví không đủ thì không thanh toán được', reason: '"Chỉ được thực hiện khi số dư ví đủ".' },
        { id: 'm4', type: 'noi-ro', text: 'Hệ thống tra cứu và hiển thị kỳ hóa đơn chưa thanh toán', reason: 'Requirement viết đúng câu này.' },
        { id: 'm5', type: 'noi-ro', text: 'Người dùng tìm hóa đơn điện bằng mã khách hàng', reason: '"Bằng cách nhập mã khách hàng".' },
        { id: 'm6', type: 'noi-ro', text: 'Người dùng đã xác thực tài khoản thì được thanh toán hóa đơn điện', reason: 'Requirement mở đầu bằng điều kiện này.' },

        { id: 'm7', type: 'ngam-hieu', text: 'Thanh toán thất bại thì không bị trừ tiền ví', reason: 'Không viết ra, nhưng trừ tiền là lỗi mất tiền.' },
        { id: 'm8', type: 'ngam-hieu', text: 'Hóa đơn đã thanh toán thì không thanh toán lại được', reason: 'Chỉ viết hiển thị kỳ chưa thanh toán.' },
        { id: 'm9', type: 'ngam-hieu', text: 'Hóa đơn hiển thị phải là của mã khách hàng đã nhập', reason: 'Không viết ra, nhưng hiện hóa đơn của người khác là sai.' },
        { id: 'm10', type: 'ngam-hieu', text: 'Thanh toán thành công thì ví bị trừ tiền', reason: 'Có nhắc số dư phải đủ, nhưng không viết bước trừ tiền.' },
        { id: 'm11', type: 'ngam-hieu', text: 'Trả xong một kỳ thì kỳ đó không còn nằm trong danh sách chưa thanh toán', reason: 'Không viết việc đổi trạng thái sau khi trả.' },
        { id: 'm12', type: 'ngam-hieu', text: 'Mã khách hàng không tồn tại thì không thanh toán được', reason: 'Không tìm ra hóa đơn thì không có gì để trả.' },

        { id: 'm13', type: 'chua-ro', text: 'Có nhiều kỳ chưa thanh toán thì hệ thống hiển thị tất cả', reason: 'Cũng có thể chỉ hiện kỳ cũ nhất hoặc mới nhất.' },
        { id: 'm14', type: 'chua-ro', text: 'Thanh toán thành công thì người dùng nhận được SMS', reason: 'Requirement không nhắc tới thông báo.' },
        { id: 'm15', type: 'chua-ro', text: 'Mã khách hàng có thể chứa cả chữ và số', reason: 'Chỉ viết "13 ký tự", không viết loại ký tự.' },
        { id: 'm16', type: 'chua-ro', text: 'Người dùng được trả kỳ mới trước khi trả kỳ cũ', reason: 'Không viết thứ tự thanh toán giữa các kỳ.' },
        { id: 'm17', type: 'chua-ro', text: 'Hóa đơn quá hạn vẫn thanh toán được qua ví', reason: 'Requirement không nói tới hạn thanh toán.' },
        { id: 'm18', type: 'chua-ro', text: 'Mã khách hàng được lưu lại cho lần thanh toán sau', reason: 'Requirement không nói tới việc lưu mã.' }
      ]
    }
  ]
};
