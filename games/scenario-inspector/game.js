registerGame({
  id: 'scenario-inspector',
  title: 'Review Test Scenario',
  desc: 'Nghe đồng nghiệp trình bày scenario, rồi đồng ý hoặc phản đối kèm bằng chứng.',
  stage: 'design',
  kind: 'Phản biện',
  icon: '⚖️',
  how: [
    { title: 'Nghe từng scenario rồi quyết định',
      text: 'Đồng nghiệp trình bày từng test scenario và khẳng định không có lỗi. Bạn chọn Đồng ý, hoặc hô PHẢN ĐỐI!' },
    { title: 'Phản đối thì nêu đúng lỗi và đưa bằng chứng',
      kinds: [
        { name: 'Trùng lặp', color: '#2459C4', text: 'Trùng với một scenario đã trình bày trước đó.' },
        { name: 'Thiếu điều kiện', color: '#FFC93C', ink: '#1B2550', text: 'Chưa ghi đủ điều kiện để biết chắc kết quả.' },
        { name: 'Sai nghiệp vụ', color: '#6B3FA8', text: 'Ghi thành công mà đúng ra phải thất bại, hoặc ngược lại.' },
        { name: 'Nằm ngoài requirement', color: '#FF8A3D', ink: '#1B2550', text: 'Kiểm tra điều mà requirement không hề nói tới.' }
      ] },
    { title: 'Giữ 3 tim uy tín',
      text: 'Phản đối sai, đưa bằng chứng sai hay để lọt lỗi đều mất 1 tim.' },
    { title: 'Khắt khe hơn ải Viết scenario',
      text: 'Ở đây scenario thành công phải ghi đủ mọi điều kiện, thiếu một điều kiện là lỗi.' }
  ]
});
