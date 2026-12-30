// Ngưỡng đạt và 6 nhãn, dùng cho mọi đề. Luật chơi nằm ở main.js, nội dung đề ở topics/<đề>/.
const DATA = {
  passRate: 0.7,
  // tip: giải thích nhãn. Ví dụ đều lấy từ chuyện đặt đồ ăn để không lộ đáp án của đề. ask: câu hỏi để nhận ra nhãn, hiện ở màn kết quả.
  labels: [
    { name: 'Mục tiêu', tip: 'Tính năng này giúp ích gì cho người dùng. Ví dụ: đặt món nhanh, khỏi xếp hàng.', ask: 'Để được lợi gì?', bg: '#F1EBFD', ink: '#5A35A6' },
    { name: 'Đối tượng', tip: 'Người hoặc vật chính mà tính năng nói tới. Ví dụ: khách hàng, món ăn, đơn hàng.', ask: 'Ai hoặc cái gì?', bg: '#DFF5F5', ink: '#0D5E63' },
    { name: 'Hành vi người dùng', tip: 'Việc người dùng tự làm. Ví dụ: chọn món, nhập địa chỉ.', ask: 'Người dùng làm gì?', bg: '#E2EEFF', ink: '#1B4B97' },
    { name: 'Hành vi hệ thống', tip: 'Việc hệ thống tự làm. Ví dụ: tạo mã đơn, báo giờ giao.', ask: 'Hệ thống làm gì?', bg: '#EAF6D6', ink: '#3F6212' },
    { name: 'Điều kiện', tip: 'Điều phải có trước thì mới làm được. Ví dụ: quán đang mở cửa.', ask: 'Phải có gì trước?', bg: '#FFF1C2', ink: '#6B4700' },
    { name: 'Ràng buộc', tip: 'Giới hạn về giá trị hoặc phạm vi. Ví dụ: tối đa 10 món, chỉ giao trong nội thành.', ask: 'Giới hạn tới đâu?', bg: '#FFE3EC', ink: '#8F1C4B' }
  ]
};
