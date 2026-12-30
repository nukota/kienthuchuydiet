/* SẠP CÁ, gạch từng từ. Cá của mỗi đề nằm ở topics/<đề>/cho-ca.js: đúng 6 con thường, con cuối cùng là cá hiếm. File này chỉ giữ giá và luật cược, dùng cho mọi đề.
 Cách viết một con cá. tu: [chữ, mã] ; không mã = bỏ đi không đổi nghĩa.
 can: biểu thức phải đúng, 'a+b|c' = (a và b) hoặc c. MỌI cách gạch được chấp nhận phải còn đủ khung scenario: làm gì + kết quả + khi + điều kiện. Câu chỉ nói ý MỘT lần, dài vì kể chi tiết, không lặp lại bằng 'tức là'.
 KHÔNG đưa test data vào (ví còn 20.000đ, nạp 50.000đ). Chỉ dùng con số có sẵn trong requirement.
 lech: có những mã này mà thiếu những mã kia thì câu đổi nghĩa (xét trước, để bà nói cho trúng).
 ghi: id của scenario này trong topics/<đề>/viet-scenario.js, để cổng ghi lại câu gọn nhất.
 khoi: đã giữ một phần của vế này thì phải giữ cho trọn, không thì câu cụt. */
const SAP={gia:1000,phu:2000,kien:3,noi:.61,thach:{tu:4,tile:.5,dam:1000,khong:2000,sai:3000}}; // mỗi con có 'tile' khả năng bị rủ cược, tung riêng để không đếm được; đoán 'hết' mà sai thì trả thêm 'sai'; gạch từ 4 từ trở lên thì bà đố. Đoán đúng 'hết' phải thưởng nhiều hơn 'dam', để chừa sẵn một từ dễ không có lợi
