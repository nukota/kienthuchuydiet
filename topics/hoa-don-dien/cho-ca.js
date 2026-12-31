// Nội dung đề Thanh toán hóa đơn điện cho game Chợ cá. Phần chung nằm ở topic.js, ý nghĩa từng trường: xem games/cho-ca/data.js.
registerContent({
ca: [
 {id:'du',ghi:'sc-sd-less',mau:'Thanh toán hóa đơn thất bại khi số dư nhỏ hơn tiền hóa đơn',
  tu:[['Người dùng'],['thanh toán hóa đơn','n'],['điện'],['sẽ'],['bị'],['thất bại','r'],['khi','k'],['số dư','sd'],['hiện có'],['trong','tr'],['ví','vi'],['nhỏ hơn','ss'],['tiền hóa đơn','mg'],['cần trả']],
  lech:[{khong:['r'],loi:'Rồi trả được hay không được? Nói lửng lơ vậy sao tui biết!'},{khong:['n'],loi:'Thất bại cái gì? Nói rõ coi!'},{khong:['k'],loi:'Tui nghe dính chùm luôn. Khi nào thì mới vậy?'},{khong:['sd','vi'],loi:'Cái gì nhỏ hơn tiền hóa đơn? Con cá này hả?'},{khong:['sd'],loi:'Cái ví nhỏ hơn tiền hóa đơn hả? Ví da hay ví vải?'},{khong:['ss'],loi:'Số dư với tiền hóa đơn thì sao? Hơn, kém hay bằng nhau?'},{khong:['mg'],loi:'Nhỏ hơn cái gì mới được?'}],
  khoi:[['tr','vi']],can:'n',hoi:''},
 {id:'xt',ghi:'sc-xt',mau:'Thanh toán hóa đơn bị từ chối khi tài khoản chưa xác thực',
  tu:[['Người dùng'],['bấm'],['thanh toán hóa đơn','n'],['bị từ chối','r'],['khi','k'],['tài khoản','tk'],['ví','vi'],['mới'],['đăng ký','dk'],['chưa','ch'],['xác thực','xt']],
  lech:[{khong:['r'],loi:'Rồi trả được hay không được? Nói lửng lơ vậy sao tui biết!'},{khong:['n'],loi:'Từ chối cái gì? Nói rõ coi!'},{khong:['k'],loi:'Tui nghe dính chùm luôn. Khi nào thì mới vậy?'},{co:['xt'],khong:['ch'],loi:'Xác thực rồi mà còn bị từ chối hả? Ngược đời dữ vậy!'},{co:['ch'],khong:['xt'],loi:'Chưa cái gì? Chưa ăn cơm hả?'},{co:['dk'],khong:['xt'],loi:'Mới đăng ký mà xác thực rồi thì vẫn trả tiền ngon lành chớ!'},{co:['xt'],khong:['tk','vi'],loi:'Cái gì chưa xác thực? Tài khoản hay con cá này?'}],
  khoi:[],can:'tk+ch+xt|vi+ch+xt',hoi:'Mà tài khoản đó bị sao mới được?'},
 {id:'ma',ghi:'sc-mkh-less',mau:'Tra cứu hóa đơn thất bại khi mã khách hàng ít hơn 13 ký tự',
  tu:[['Khách'],['tra cứu hóa đơn','n'],['điện'],['bị'],['thất bại','r'],['khi','k'],['mã khách hàng','mk'],['được','dc'],['nhập','nh'],['vào','va'],['có'],['ít hơn','ss'],['13 ký tự','so']],
  lech:[{khong:['r'],loi:'Rồi tra được hay không được? Nói lửng lơ vậy sao tui biết!'},{khong:['n'],loi:'Thất bại cái gì? Nói rõ coi!'},{khong:['k'],loi:'Tui nghe dính chùm luôn. Khi nào thì mới vậy?'},{khong:['mk'],loi:'Cái gì ít hơn 13 ký tự? Tên con cá này hả?'},{co:['so'],khong:['ss'],loi:'Mã 13 ký tự là đúng rồi, sao mà thất bại được?'},{khong:['ss'],loi:'Mã khách hàng thì làm sao? Dài, ngắn hay bỏ trống?'},{khong:['so'],loi:'Ít hơn cái gì mới được?'}],
  khoi:[['dc','nh'],['va','nh']],can:'n',hoi:''},
 {id:'bang',ghi:'sc-sd-equal',mau:'Thanh toán hóa đơn thành công khi số dư bằng tiền hóa đơn',
  tu:[['Thanh toán hóa đơn','n'],['vẫn'],['thành công','r'],['khi','k'],['số dư','sd'],['trong','tr'],['ví','vi'],['vừa','a'],['đúng','b'],['bằng','c'],['tiền hóa đơn','mg'],['cần trả']],
  lech:[{khong:['r'],loi:'Rồi trả được hay không được? Nói lửng lơ vậy sao tui biết!'},{khong:['n'],loi:'Thành công cái gì? Nói rõ coi!'},{khong:['k'],loi:'Tui nghe dính chùm luôn. Khi nào thì mới vậy?'},{khong:['mg'],loi:'Số dư bằng cái gì mới được?'},{khong:['sd'],loi:'Cái gì bằng tiền hóa đơn? Con cá này hả?'},{khong:['a','b','c'],loi:'Số dư với tiền hóa đơn thì sao? Hơn, kém hay bằng nhau?'}],
  khoi:[['tr','vi']],can:'n',hoi:''},
 {id:'roi',ghi:'sc-ct-paid',mau:'Thanh toán hóa đơn thất bại khi hóa đơn đã thanh toán',
  tu:[['Người dùng'],['thanh toán hóa đơn','n'],['sẽ'],['bị'],['thất bại','r'],['khi','k'],['kỳ','ky'],['hóa đơn','hd'],['điện','di'],['này','na'],['đã','da'],['được','dc'],['thanh toán','tt']],
  lech:[{khong:['r'],loi:'Rồi trả được hay không được? Nói lửng lơ vậy sao tui biết!'},{khong:['n'],loi:'Thất bại cái gì? Nói rõ coi!'},{khong:['k'],loi:'Tui nghe dính chùm luôn. Khi nào thì mới vậy?'},{khong:['ky','hd'],loi:'Cái gì đã thanh toán? Hóa đơn hay con cá này?'},{co:['da'],khong:['tt'],loi:'Hóa đơn đã làm sao? Đã rách hả?'},{khong:['tt'],loi:'Hóa đơn đó thì làm sao mới được?'},{khong:['da'],loi:'Trả rồi hay chưa trả? Chưa trả thì phải trả được chớ!'}],
  khoi:[['ky,di,na','hd']],can:'n',hoi:''},
 {id:'phan',ghi:'sc-tb-part',mau:'Thanh toán hóa đơn thất bại khi trả một phần',
  tu:[['Khách'],['thanh toán hóa đơn','n'],['điện'],['bị'],['thất bại','r'],['khi','k'],['chỉ'],['trả','tr'],['một phần','p'],['trong','tg'],['tổng','to'],['số tiền','st'],['của','cu'],['kỳ hóa đơn','ky']],
  lech:[{khong:['r'],loi:'Rồi trả được hay không được? Nói lửng lơ vậy sao tui biết!'},{khong:['n'],loi:'Thất bại cái gì? Nói rõ coi!'},{khong:['k'],loi:'Tui nghe dính chùm luôn. Khi nào thì mới vậy?'},{co:['tr'],khong:['p'],loi:'Trả đủ thì phải xong chớ! Trả bao nhiêu mà thất bại?'},{khong:['p'],loi:'Khi đó thì làm sao? Trả bao nhiêu mới được?'},{khong:['tr'],loi:'Một phần thì làm sao? Trả một phần hay còn nợ một phần?'}],
  khoi:[['tg','st'],['to','st'],['cu','ky']],can:'n',hoi:''},
 // cá hiếm: câu khó, mua bằng tiền dư sau khi đủ các con kia
 {id:'hiem',hiem:1,gia:2000,phu:0,kien:2,mau:'Thanh toán hóa đơn thất bại khi số dư đủ nhưng tài khoản chưa xác thực',
  hay:'Ví đủ tiền mà vẫn bị chặn thì mới chắc là do chưa xác thực, không phải do thiếu tiền. Nhiều người quên ghi rõ điều này.',
  tu:[['Người dùng'],['thanh toán hóa đơn','n'],['điện'],['vẫn'],['thất bại','r'],['khi','k'],['số dư','sd'],['trong','tr'],['ví','vi'],['đủ','du'],['trả','tra'],['tiền hóa đơn','mg'],['nhưng','nh'],['tài khoản','tk'],['vẫn'],['chưa','ch'],['được'],['xác thực','xt']],
  lech:[{khong:['r'],loi:'Rồi trả được hay không được? Nói lửng lơ vậy sao tui biết!'},{khong:['n'],loi:'Thất bại cái gì? Nói rõ coi!'},{khong:['k'],loi:'Tui nghe dính chùm luôn. Khi nào thì mới vậy?'},
   {khong:['sd','du'],loi:'Con này tui bán cho cậu hồi nãy rồi! Con hiếm là ví còn đủ tiền mà vẫn bị chặn kìa!'},{khong:['tk','ch','xt'],loi:'Ví đủ tiền mà cũng thất bại hả? Vậy ai mà trả được nữa!'},
   {khong:['sd'],loi:'Cái gì đủ? Đủ tuổi hả?'},{khong:['du'],loi:'Số dư thì sao? Đủ hay thiếu? Thiếu mà bị chặn thì có gì lạ!'},{co:['ch'],khong:['xt'],loi:'Chưa cái gì? Chưa ăn cơm hả?'},{co:['xt'],khong:['ch'],loi:'Đủ tiền, xác thực rồi mà còn thất bại hả? Ngược đời dữ vậy!'},{khong:['ch','xt'],loi:'Tài khoản đó bị sao mới được?'},{khong:['tk'],loi:'Cái gì chưa xác thực? Tài khoản hay con cá này?'},{khong:['nh'],loi:'Hai chuyện dính một cục, tui nghe không ra!'}],
  khoi:[['tr','vi'],['tra','mg']],can:'n',hoi:''}
]
});
