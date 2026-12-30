// Ngưỡng đạt và 5 nhãn, dùng cho mọi đề. Luật chơi nằm ở main.js, nội dung đề ở topics/<đề>/.
const DATA = {
  passRate: 0.7,
  labels: [
    { name: 'Mục tiêu', tip: 'Vì sao có tính năng này, người dùng được lợi gì.', bg: '#F1EBFD', ink: '#5A35A6' },
    { name: 'Đối tượng', tip: 'Người hoặc thứ tham gia vào nghiệp vụ, có dữ liệu riêng. Không phải nút, màn hình hay một giá trị.', bg: '#DFF5F5', ink: '#0D5E63' },
    { name: 'Hành vi', tip: 'Người dùng hoặc hệ thống làm gì.', bg: '#E2EEFF', ink: '#1B4B97' },
    { name: 'Điều kiện', tip: 'Khi nào thì được phép. Ví dụ: đã xác thực, đủ số dư.', bg: '#FFF1C2', ink: '#6B4700' },
    { name: 'Ràng buộc', tip: 'Giới hạn về giá trị. Ví dụ: số tiền tối thiểu, tối đa.', bg: '#FFE3EC', ink: '#8F1C4B' }
  ]
};
