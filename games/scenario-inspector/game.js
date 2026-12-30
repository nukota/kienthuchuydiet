registerGame({
  id: 'scenario-inspector',
  title: 'Review Test Scenario',
  desc: 'Nghe đồng nghiệp trình bày scenario, rồi đồng ý hoặc phản đối kèm bằng chứng.',
  stage: 'design',
  kind: 'Phản biện',
  icon: '⚖️',
  // Trang hướng dẫn riêng ở trang mở đầu của cổng, xem mục guide trong sdk/README.md. Đổi luật thì sửa cả ở đây.
  guide: {
    goal: 'Soi ra scenario trùng lặp, thiếu điều kiện, sai nghiệp vụ hay nằm ngoài requirement, trước khi đem đi test.',
    role: 'Bạn là người review, soi từng scenario của đồng nghiệp',
    steps: [
      { title: 'Nghe đồng nghiệp trình bày', says: 'Bộ này không có lỗi nào đâu!', text: 'Mỗi lượt là một test scenario.' },
      { title: 'Đối chiếu rồi quyết định',
        order: { title: 'So scenario với requirement', yes: ['Đồng ý', 'Đúng và đủ điều kiện'], no: ['Phản đối!', 'Có lỗi'] },
        text: 'Cuối bài, tìm các rule chưa có scenario nào kiểm tra.' },
      { title: 'Phản đối: nêu đúng lỗi và bằng chứng',
        kinds: [
          { name: 'Trùng lặp', color: '#2459C4', text: 'Giống một scenario trước đó' },
          { name: 'Thiếu điều kiện', color: '#FFC93C', ink: '#1E2840', text: 'Chưa đủ để biết chắc kết quả' },
          { name: 'Sai nghiệp vụ', color: '#6B3FA8', text: 'Thành công ghi thành thất bại, hoặc ngược lại' },
          { name: 'Nằm ngoài requirement', color: '#FF8A3D', ink: '#1E2840', text: 'Requirement không hề nói tới' }
        ] }
    ],
    warn: 'Khắt khe hơn ải Viết scenario: thành công mà ghi thiếu một điều kiện cũng là lỗi!',
    win: 'Review hết bộ scenario mà còn ít nhất 1 tim',
    lose: 'Hết 3 tim. Phản đối sai, bằng chứng sai hay để lọt lỗi đều mất 1 tim'
  }
});
