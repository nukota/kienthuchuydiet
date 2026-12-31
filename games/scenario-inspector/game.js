registerGame({
  id: 'scenario-inspector',
  title: 'Phiên tòa Scenario',
  desc: 'Làm thẩm phán: nghe từng lời khai scenario, rồi chấp nhận hoặc bác bỏ kèm căn cứ.',
  stage: 'design',
  kind: 'Nhập vai',
  icon: '⚖️',
  // Trang hướng dẫn riêng ở trang mở đầu của cổng, xem mục guide trong sdk/README.md. Đổi luật thì sửa cả ở đây.
  guide: {
    goal: 'Soi ra scenario trùng lặp, thiếu điều kiện, sai nghiệp vụ hay nằm ngoài requirement, trước khi đem đi test.',
    role: 'Bạn là thẩm phán, xét từng lời khai của tác giả bộ scenario',
    steps: [
      { title: 'Nghe lời khai', says: 'Thưa tòa, bộ này không có lỗi!', text: 'Mỗi lời khai là một test scenario.' },
      { title: 'Đối chiếu bộ luật rồi phán',
        order: { title: 'Bộ luật chính là requirement', yes: ['Chấp nhận', 'Đúng và đủ điều kiện'], no: ['Bác bỏ', 'Có lỗi'] },
        text: 'Cuối phiên, tuyên án: chọn các rule chưa có lời khai nào kiểm tra.' },
      { title: 'Bác bỏ thì nêu lỗi và căn cứ',
        kinds: [
          { name: 'Trùng lặp', color: '#4F6F8F', text: 'Giống một lời khai trước đó' },
          { name: 'Thiếu điều kiện', color: '#E6CC8B', ink: '#33291F', text: 'Chưa đủ để biết chắc kết quả' },
          { name: 'Sai nghiệp vụ', color: '#75628C', text: 'Thành công ghi thành thất bại, hoặc ngược lại' },
          { name: 'Nằm ngoài requirement', color: '#DDA67E', ink: '#33291F', text: 'Requirement không hề nói tới' }
        ] }
    ],
    warn: 'Khắt khe hơn ải Viết scenario: thành công mà ghi thiếu một điều kiện cũng là lỗi!',
    win: 'Xét xong bộ scenario mà còn ít nhất 1 tim uy tín',
    lose: 'Hết 3 tim. Bác bỏ sai, sai căn cứ hay để lọt lỗi đều mất 1 tim'
  }
});
