registerGame({
  id: 'cho-ca',
  title: 'Chợ cá scenario',
  desc: 'Gạch bớt từ thừa để trả giá, nhưng câu còn lại vẫn phải là một test scenario đủ nghĩa.',
  stage: 'design',
  kind: 'Gạch từ, trả giá',
  cover: 'assets/cover.svg',
  icon: '🐟',
  how: [
    { title: 'Mỗi con cá là một câu scenario, và có giá riêng',
      text: 'Câu có bao nhiêu từ thì giá bấy nhiêu ngàn. Bấm vào từ nào là gạch từ đó, giá giảm một ngàn. Bấm lại để lấy về.',
      sample: {
        words: [{ text: 'Khách', cut: true }, { text: 'chuyển tiền', color: '#2459C4' }, { text: 'sẽ bị', cut: true }, { text: 'thất bại', color: '#0F5A32' },
          { text: 'khi' }, { text: 'khách', cut: true }, { text: 'nhập sai mã PIN', color: '#8A4B00' }],
        note: 'Câu 9 từ, gạch 3 từ: 9.000đ còn 6.000đ'
      } },
    { title: 'Gạch xong phải còn đủ khung',
      sample: { words: [{ text: 'Làm gì', color: '#2459C4' }, { text: '+' }, { text: 'Kết quả', color: '#0F5A32' }, { text: '+' }, { text: 'khi' }, { text: '+' }, { text: 'Điều kiện', color: '#8A4B00' }] },
      text: 'Gạch tới mức câu thiếu ý hoặc đổi nghĩa thì bà bán cá tăng giá 2.000đ. Ba lần như vậy là mất con cá.' },
    { title: 'Có lúc bà rủ cược',
      text: 'Bà đố câu của bạn còn bớt được nữa hay không. Đoán trúng được thưởng, đoán trật mất tiền. Không chắc thì cứ mua luôn, không mất gì.' },
    { title: 'Mua đủ 6 con, để dành tiền cho cá hiếm',
      text: 'Dư đủ tiền thì bà mới đem cá hiếm ra. Đó là câu khó nhất, và chơi an toàn quá thường không đủ tiền.' }
  ]
});
