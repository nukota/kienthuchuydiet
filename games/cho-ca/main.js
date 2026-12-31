/* null = bà hiểu; chuỗi = bà hiểu lầm */
const dung_=(e,co)=>e.split('|').some(x=>x.split('+').every(k=>co.has(k)));
function docCau(c,rm){const co=new Set(c.tu.filter((t,i)=>t[1]&&!rm.has(i)).map(t=>t[1]));
 if(!co.size)return'Im re vậy ai biết mua con gì!';
 const l=c.lech.find(x=>(x.co||[]).every(k=>co.has(k))&&x.khong.every(k=>!co.has(k)));if(l)return l.loi;
 if(!dung_(c.can,co))return c.hoi;
 return c.khoi.some(([k,e])=>k.split(',').some(x=>co.has(x))&&!dung_(e,co))?'Câu gì cụt đầu cụt đuôi, tui nghe không ra!':null}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tien=n=>n.toLocaleString('vi-VN')+'đ';
const MAU=['#F28C5B','#4FA3C7','#E7B53C','#6DB58A','#D9738F','#8A86D1','#F5B21E','#5FB3B3'];
const veCa=i=>`<svg viewBox="0 0 120 64" aria-hidden="true"><path d="M88 32 114 12q-5 20 0 40z" fill="${MAU[i]}"/><path d="M52 12q12-14 26-4l-6 10z" fill="${MAU[i]}" opacity=".75"/><ellipse cx="52" cy="33" rx="45" ry="22" fill="${MAU[i]}"/><path d="M12 42q38 20 76-3-6 16-36 16-27 0-40-13z" fill="#fff" opacity=".35"/><path d="M34 16q9 17 0 34" stroke="#00000033" stroke-width="3" fill="none"/><path d="M52 24q6 8 0 16M66 24q6 8 0 16" stroke="#ffffff66" stroke-width="3" fill="none"/><circle cx="22" cy="27" r="6" fill="#fff"/><circle cx="21" cy="27" r="3" fill="#152"/></svg>`;
/* Cá hiếm có dáng riêng: vây lưng cao, đuôi dài nhiều dải, thân có vảy. locked: bóng tối viền vàng kèm ổ khóa. Mỗi hình một bộ id, vì một màn có thể có nhiều hình. */
let rareCount=0;
const rareFish=locked=>{const id='rare'+ ++rareCount,line=locked?'#FFD25E':'#A9560B',body=`url(#${id}b)`,fin=`url(#${id}f)`,
 stops=(...c)=>c.map((x,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${x}"/>`).join(''),
 star=(x,y,r)=>`<path class="star" d="M${x} ${y-r}q${r*.18} ${r*.82} ${r} ${r}q${-r*.82} ${r*.18} ${-r} ${r}q${-r*.18} ${-r*.82} ${-r} ${-r}q${r*.82} ${-r*.18} ${r} ${-r}z" fill="#fff" stroke="#FFC52E" stroke-width=".6"/>`,
 trunk='M8 47C16 31 34 24 54 26C70 27 82 34 90 43C82 55 68 64 50 64C31 64 16 59 8 47Z';
 return `<svg class="rare ${locked?'locked':''}" viewBox="0 0 136 88" aria-hidden="true"><defs><linearGradient id="${id}b" x1="0" y1="0" x2="1" y2=".5">${locked?stops('#2C3D7C','#131D47'):stops('#FFF3B0','#FFC62B','#FF8F3A','#F0647E')}</linearGradient><linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="0">${locked?stops('#24336B','#0F173A'):stops('#FFB52B','#FF7F45','#EE5C8B')}</linearGradient><clipPath id="${id}c"><path d="${trunk}"/></clipPath></defs>
 <g fill="${fin}" stroke="${line}" stroke-width="1.800" stroke-linejoin="round"><path d="M84 43C94 22 112 6 133 4C124 14 121 22 122 28C112 28 104 34 99 41C112 36 124 38 132 45C122 45 114 48 109 52C118 56 124 66 124 82C114 70 102 58 84 46Z"/><path d="M32 30C34 14 44 4 60 2C58 7 59 10 62 13C67 9 73 9 79 11C76 15 77 19 80 22C83 21 87 22 89 25C85 29 84 33 85 39Z"/><path d="M44 62C42 72 36 80 26 85C27 76 28 68 32 60Z"/><path d="M62 62C64 70 62 78 56 85C52 78 50 71 51 63Z"/></g>
 <path d="M90 38Q108 20 126 9M93 44Q110 40 124 43M92 48Q108 56 119 72M44 27Q46 14 55 6M57 26Q61 18 72 13" fill="none" stroke="${locked?'#FFD25E88':'#fff9'}" stroke-width="1.500"/>
 <path d="${trunk}" fill="${body}" stroke="${line}" stroke-width="2"/>
 <g clip-path="url(#${id}c)"><path d="M40 32q6 5 0 10q6 5 0 10q6 5 0 10M51 27q6 5 0 10q6 5 0 10q6 5 0 10M62 29q6 5 0 10q6 5 0 10q6 5 0 10M73 34q5 5 0 10q5 5 0 10" fill="none" stroke="${locked?'#FFD25E55':'#B4570E88'}" stroke-width="1.600"/>${locked?'':'<path d="M18 40Q36 27 66 32Q42 32 22 45Z" fill="#fff" opacity=".85"/><path class="shine" d="M-34 0h14l-18 88h-14z" fill="#fff" opacity=".7"/>'}</g>
 <path d="M31 33q8 13 0 27" fill="none" stroke="${line}" stroke-width="2"/><circle cx="21" cy="43" r="5" fill="${locked?'#FFD25E':'#fff'}"/><circle cx="20" cy="43" r="2.600" fill="#1B2550"/>
 ${locked?'<g stroke="#5B3A00" stroke-width="2"><path d="M49 42v-7a11 11 0 0 1 22 0v7" fill="none" stroke="#5B3A00" stroke-width="8"/><path d="M49 42v-7a11 11 0 0 1 22 0v7" fill="none" stroke="#FFD84D" stroke-width="4"/><rect x="42" y="40" width="36" height="28" rx="6" fill="#FFD84D"/></g><path d="M60 48a4 4 0 0 1 2 7.500l1.500 6.500h-7l1.500-6.500a4 4 0 0 1 2-7.500z" fill="#5B3A00"/>':star(100,14,8)+star(12,24,6)+star(76,76,6)}</svg>`};
const veBa=m=>`<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M18 120q0-34 42-34t42 34z" fill="#7B4FA3"/><path d="M36 120V98q24 12 48 0v22z" fill="#EADFF5"/><circle cx="60" cy="58" r="27" fill="#F0C39B"/><path d="M4 48Q60-14 116 48q-56-14-112 0z" fill="#E9CF8C"/><path d="M4 48Q60-14 116 48" fill="none" stroke="#B99A52" stroke-width="2"/>${m==='hieu'?'<path d="M46 58q5-6 10 0M64 58q5-6 10 0" stroke="#3A2418" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M50 69q10 10 20 0z" fill="#8C2F2F"/>':m==='lam'?'<circle cx="51" cy="58" r="4.500" fill="#3A2418"/><circle cx="69" cy="58" r="4.500" fill="#3A2418"/><path d="M43 50l12-3M77 46l-12 3" stroke="#3A2418" stroke-width="3" stroke-linecap="round"/><ellipse cx="60" cy="73" rx="5" ry="6" fill="#8C2F2F"/>':'<circle cx="51" cy="58" r="3.500" fill="#3A2418"/><circle cx="69" cy="58" r="3.500" fill="#3A2418"/><path d="M52 70q8 5 16 0" stroke="#8C2F2F" stroke-width="3" fill="none" stroke-linecap="round"/>'}</svg>`;

const chu=t=>t.trim().split(/\s+/).length;
// lời kỳ kèo chỉ theo số từ đã gạch, không mách đúng sai
const KEO=['Bớt một ngàn hả? Ừ, được.','Hai ngàn luôn? Kỹ dữ ta!','Nữa hả? Cá tươi mà cậu!','Bốn ngàn rồi đó nghen!','Trời, bớt gì bớt dữ vậy!','Tui bán chớ tui cho đâu!','Lột da tui luôn đi cậu!','Nghe hết ra câu rồi đó!'];
// Requirement chỉ tô màu theo nhãn, tên nhãn nằm ở chú thích bên dưới.
const LABELS = {'Mục tiêu': 'goal', 'Đối tượng': 'target', 'Hành vi người dùng': 'act', 'Hành vi hệ thống': 'sys', 'Điều kiện': 'cond', 'Ràng buộc': 'rule'};
function colored(text, labels = []) {
  let html = '', at = 0;
  labels.map(([, label, quote]) => ({label, quote, from: text.indexOf(quote)})).filter(s => s.from >= 0).sort((a, b) => a.from - b.from).forEach(s => {
    html += esc(text.slice(at, s.from)) + `<span class="seg ${LABELS[s.label]}" title="${s.label}">${esc(s.quote)}</span>`;
    at = s.from + s.quote.length;
  });
  return html + esc(text.slice(at));
}
const legend = (labels = []) => labels.length ? `<ul class="legend" aria-label="Chú thích màu">${Object.keys(LABELS).filter(l => labels.some(x => x[1] === l)).map(l => `<li class="${LABELS[l]}">${l}</li>`).join('')}</ul>` : '';
/* Gọi: ChoCa.mount(el, sap, {luu, onSave(luu), onDone(kq)}) */
const ChoCa={mount(el,sap,opt={}){
 let S,vi,cur,noi,mat,xong,reqOpen=true; // reqOpen: người chơi đang mở hay thu gọn requirement, không lưu vào bài
 const G=t=>chu(t)*sap.gia,H_=sap.ca.length-1,la=i=>i===H_,fish=(i,locked)=>la(i)?rareFish(locked):veCa(i),gt=i=>sap.ca[i].gia||sap.gia,goc=i=>sap.ca[i].tu.length*gt(i);
 // giá thấp nhất mà câu còn đủ nghĩa: thử hết mọi cách gạch
 const RE=new Map();const re=i=>{const c=sap.ca[i];if(!RE.has(c)){const n=c.tu.length;let m=n;for(let b=0;b<1<<n;b++){const rm=new Set();for(let j=0;j<n;j++)if(b>>j&1)rm.add(j);if(n-rm.size<m&&docCau(c,rm)===null)m=n-rm.size}RE.set(c,m*gt(i))}return RE.get(c)};
 const sum=f=>sap.ca.reduce((a,_,i)=>la(i)?a:a+f(i),0);
 const viDau=Math.round((sum(re)+(sum(goc)-sum(re))*sap.noi)/1000)*1000;
 const moi=()=>{S=sap.ca.map(c=>({rm:new Set(),kien:c.kien||sap.kien,phu:0,loi:[],hong:null,thach:null,kqT:null,st:null,gia:0}));vi=viDau;xong=false;mat='';noi='Cá tươi đây! Một từ một ngàn. Bớt từ nào tui bớt tiền từ đó, miễn tui nghe còn hiểu!';mo(0)};
 /* bài lưu: Set đổi thành mảng, cá ghi theo id vì mỗi lượt xếp một thứ tự */
 const luuLai=()=>opt.onSave&&opt.onSave({vi,cur,noi,mat,xong,ca:sap.ca.map(c=>c.id),S:S.map(x=>({...x,rm:[...x.rm],loi:x.loi.map(t=>[t[0],t[1],[...t[2]]])}))});
 const docLai=l=>{sap={...sap,ca:l.ca.map(id=>sap.ca.find(c=>c.id===id))};({vi,cur,noi,mat,xong}=l);S=l.S.map(x=>({...x,rm:new Set(x.rm),loi:x.loi.map(t=>[t[0],t[1],new Set(t[2])])}))};
 const mo=i=>{cur=i};
 const gop=t=>{t=t.replace(/[,\s]+$/,'');return t?t[0].toUpperCase()+t.slice(1):''};
 const cau=i=>gop(sap.ca[i].tu.filter((x,j)=>!S[i].rm.has(j)).map(x=>x[0]).join(' ')),cauGoc=i=>gop(sap.ca[i].tu.map(x=>x[0]).join(' ')),cauGon=i=>sap.ca[i].mau;
 const giaTra=i=>goc(i)-S[i].rm.size*gt(i)+S[i].phu,ky=s=>[...s.rm].sort((a,b)=>a-b).join();
 const con=()=>S.filter((x,i)=>!la(i)&&!x.st).length,du6=()=>S.every((x,i)=>la(i)||x.st==='mua'),moHiem=()=>du6()&&(!!S[H_].st||vi>=re(H_));
 const sang=()=>{for(let k=1;k<=S.length;k++){const j=(cur+k)%S.length;if(!la(j)&&!S[j].st){mat='';noi='Con này nè, trả giá đi!';return mo(j)}}if(moHiem()&&!S[H_].st){mo(H_);mat='hieu';noi='Cậu dư tiền dữ, tui mới dám đem con cá hiếm ra nè!'}};
 const hetCon=()=>{if(du6()&&!S[H_].st)noi+=moHiem()?' Đủ con rồi, mà cậu còn dư tiền mua cá hiếm đó!':` Đủ ${H_} con rồi. Còn cá hiếm thì cậu thiếu ${tien(re(H_)-vi)}, bữa sau nha!`};
 // các từ còn bỏ được nữa trong câu đã trả (bỏ dần từng từ tới khi hết bỏ được)
 const thua=(i,rm)=>{const r=new Set(rm),out=new Set();for(let co=true;co;){co=false;for(let j=0;j<sap.ca[i].tu.length;j++)if(!r.has(j)&&docCau(sap.ca[i],new Set([...r,j]))===null){r.add(j);out.add(j);co=true}}return out};
 // câu trả bậy thiếu từ nào: tìm ít từ nhất cần lấy lại để bà hiểu
 const thieu_=(i,rm)=>{const c=sap.ca[i],a=[...rm].filter(j=>c.tu[j][1]);const thu_=(b,n)=>{if(!n)return docCau(c,new Set([...rm].filter(j=>!b.includes(j))))===null?b:null;for(const j of a)if(!b.length||j>b[b.length-1]){const z=thu_([...b,j],n-1);if(z)return z}return null};for(let n=1;n<=5;n++){const z=thu_([],n);if(z)return new Set(z)}return new Set()};
 // Câu còn lại sau khi gạch rm, gạch ngang từ thừa (extra) và ghi nhãn ngay dưới từ thiếu (lack). Các từ liền nhau cùng loại gộp làm một.
 const sentence=(i,rm,{extra=new Set(),lack=new Set()}={})=>{const parts=[];
  sap.ca[i].tu.forEach(([text],j)=>{if(rm.has(j)&&!lack.has(j))return;const kind=lack.has(j)?'ins':extra.has(j)?'del':'',last=parts[parts.length-1];
   if(last&&last.kind===kind)last.text+=' '+text;else parts.push({kind,text})});
  if(parts.length)parts[0].text=parts[0].text[0].toUpperCase()+parts[0].text.slice(1);
  return parts.map(({kind,text})=>kind==='del'?`<del>${esc(text)}</del>`:kind?`<ins><span>${esc(text)}</span><small>Thiếu</small></ins>`:esc(text)).join(' ')};
 const spare=i=>S[i].st==='mua'?thua(i,S[i].rm):new Set();
 // Không bỏ thêm được từ nào nhưng gạch cách khác thì ngắn hơn: số từ chênh so với câu gọn nhất
 const longer=i=>sap.ca[i].tu.length-S[i].rm.size-re(i)/gt(i);
 const isShortest=i=>!longer(i);
 // Không còn từ thừa mà vẫn chưa gọn nhất thì trong câu không có gì để đánh dấu, nên cần một dòng giải thích
 const hint=(i,extra)=>extra.size||isShortest(i)?'':`<p class="verdict extra">Không thừa từ nào, nhưng gạch cách khác thì <strong>ngắn hơn ${longer(i)} từ</strong>.</p>`;
 const row=(name,html,price='',kind='')=>`<div class="line ${kind}"><span>${name}</span><p>${html}</p><b>${price}</b></div>`;
 const attempts=i=>S[i].loi.map(([,,rm],n,all)=>{const lack=thieu_(i,rm);return row(all.length>1?`Trả bậy ${n+1}`:'Trả bậy',sentence(i,rm,{lack})+(lack.size?'':' (chưa đủ nghĩa)'),'','tried')}).join('');
 // Thua cược vì bỏ sai từ: câu lúc đó, đánh dấu từ bỏ sai. Bài lưu cũ chưa có j thì tìm theo chữ.
 function lostBet(i){const {rm,kqT}=S[i];if(!kqT||!kqT.dam||kqT.trung)return'';
  const j=kqT.j??sap.ca[i].tu.findIndex((t,n)=>!rm.has(n)&&tuCua(i,n)===kqT.chu);return row('Thua cược',sentence(i,rm,{lack:new Set([j])}),'','tried')}
 // Trạng thái một con: [màu, chữ], dùng ở phiếu cá và ở sạp của màn tổng kết
 const status=i=>S[i].st!=='mua'?['lost',NHAN_[S[i].st]||'Chưa mua']:isShortest(i)?['ok','Gọn hết cỡ']:['extra',spare(i).size?'Còn thừa từ':'Còn gọn hơn được'];
 // Phiếu cá: kết quả của một con, title là tên bảng. Dùng khi vừa mua xong và ở màn tổng kết.
 function slip(i,title){const s=S[i],bought=s.st==='mua',extra=spare(i),saved=goc(i)-s.gia,best=bought&&isShortest(i),state=bought?status(i):['lost','Không mua được'];
  return `<article class="slip ${state[0]} ${la(i)?'gold':''}"><div class="slip-top">${fish(i)}<div><h2>${title}</h2><span class="state">${state[1]}</span>${s.kqT?`<span class="state bet ${s.kqT.trung?'won':''}">${s.kqT.trung?'Thắng':'Thua'} cược</span>`:''}</div>${bought?`<div class="paid"><b>${tien(s.gia)}</b><small>${saved>0?'Bớt '+tien(saved):saved<0?'Đắt hơn giá gốc '+tien(-saved):'Bằng giá gốc'}</small>${s.phu?`<small>gồm ${tien(s.phu)} trả bậy</small>`:''}</div>`:''}</div>
   ${row('Câu gốc',esc(cauGoc(i)),tien(goc(i)))}
   ${best?'':row('Gọn nhất',esc(cauGon(i)),tien(re(i)),'best')}
   ${attempts(i)}${lostBet(i)}
   ${bought?row('Bạn mua',sentence(i,s.rm,{extra}),'','mine')+hint(i,extra):''}
   ${la(i)&&bought?`<p class="why"><b>Vì sao hiếm:</b> ${esc(sap.ca[i].hay)}</p>`:''}</article>`}
 const NHAN_={mua:'Đã mua',mat:'Bà không bán',bo:'Đã bỏ qua'};
 function ve(){luuLai();if(xong)return ket(true);const s=S[cur],g=giaTra(cur),g0=goc(cur)+s.phu,doi=g<g0,y=s.hong!=null&&s.hong===ky(s),gio=S.map((x,i)=>i).filter(i=>S[i].st==='mua');
  el.innerHTML=`<div class="cho"><section class="sap"><div class="mai"></div><div class="quay"><div class="ba">${veBa(mat)}<p class="noi ${mat}" aria-live="polite">${esc(noi)}</p></div>
   <div class="da" role="group" aria-label="Cá trên sạp">${sap.ca.map((x,i)=>la(i)?`<button data-ca="${i}" class="hiem ${moHiem()?'':'locked'} ${i===cur?'nay':''} ${S[i].st?'het':''}" ${moHiem()?'':'disabled'}>${fish(i,!moHiem())}<span>${S[i].st?NHAN_[S[i].st]:`Cá hiếm, ${tien(gt(i))} một từ<small>${moHiem()?'Trả giá bằng tiền dư của bạn':du6()?`Bạn dư ${tien(vi)}, còn thiếu ${tien(re(i)-vi)} mới mở được`:`Mua đủ ${H_} con mà còn dư ${tien(re(i))} thì mới mở`}</small>`}</span></button>`:`<button data-ca="${i}" class="${i===cur?'nay':''} ${S[i].st?'het':''}" aria-current="${i===cur}">${veCa(i)}<span>${S[i].st?NHAN_[S[i].st]:tien(goc(i)+S[i].phu)}</span></button>`).join('')}</div></div></section>
   <div class="hai"><section class="ban">
    <details class="req" ${reqOpen?'open':''}><summary>Requirement</summary><p>${colored(sap.req,sap.labels)}</p>${legend(sap.labels)}</details>
    ${s.st?'':`<div class="dau"><h2>Bà bán cá ra giá</h2><div class="tag">${doi?`<s>${tien(g0)}</s>`:''}<b>${tien(g)}</b></div></div>`}
    ${s.thach?`<p class="cau">${sap.ca[cur].tu.map((t,j)=>s.rm.has(j)?'':`<button data-th="${j}" class="${j===s.thach.j?'do':''}" aria-pressed="false">${esc(t[0])}</button>`).join('')}</p>
     <div class="thach"><h3>Cược với bà: câu này còn bớt được nữa không?</h3><div class="the_"><b>Còn, bấm vào từ muốn bỏ</b><span>Bỏ đúng: bớt thêm ${tien(sap.gia+sap.thach.dam)}</span><span class="rui">Bỏ sai nghĩa: trả đủ ${tien(g0)}</span><button class="b1" data-m="dam" ${s.thach.j==null?'disabled':''}>${s.thach.j==null?'Chưa chọn từ nào':`Bỏ luôn chữ “${esc(tuCua(cur,s.thach.j))}”`}</button></div><div class="the_"><b>Hết bớt được rồi</b><span>Đúng là hết: thưởng ${tien(sap.thach.khong)}</span><span class="rui">Còn mà không thấy: trả thêm ${tien(sap.thach.sai)}</span><button class="b1" data-m="khong">Cược là gọn hết rồi</button></div><button class="b2 khoi" data-m="khoi">Không cược, mua luôn ${tien(g)}</button></div>`:s.st?`${slip(cur,NHAN_[s.st])}${con()||(moHiem()&&!S[H_].st)?`<button class="b1" data-m="ke">${con()?'Xem con tiếp theo':'Xem cá hiếm'}</button>`:''}`:`<p class="cau">${sap.ca[cur].tu.map((t,j)=>`<button data-tu="${j}" aria-pressed="${s.rm.has(j)}">${esc(t[0])}</button>`).join(' ')}</p>
    <div class="nut"><button class="b1" data-m="tra" ${g>vi||y?'disabled':''}>${g>vi?'Chưa đủ tiền, gạch bớt đi':y?'Đổi cách nói đã':doi?'Trả '+tien(g):'Mua luôn '+tien(g)}</button>${s.rm.size?'<button class="b2" data-m="lai1">Trả lại hết từ</button>':''}${g>vi&&!la(cur)?'<button class="b3" data-m="bo">Hết tiền, bỏ con này</button>':''}<span class="kien" aria-label="Còn ${s.kien} lần">${s.kien>1?`Trả bậy <b>${s.kien}</b> lần là mất con này`:'<b>Trả bậy lần nữa là mất con này</b>'}</span></div>`}</section>
   <aside class="gio"><div class="vi"><span>Ví còn</span><b>${tien(vi)}</b></div><h3>Giỏ cá <span>${gio.filter(i=>!la(i)).length}/${H_} con${S[H_].st==='mua'?' và cá hiếm':''}</span></h3>${gio.length?`<ol>${gio.map(i=>`<li>${fish(i)}<span>${esc(cau(i))}</span><em>${tien(S[i].gia)}</em></li>`).join('')}</ol>`:'<p class="mo_">Tiền này không đủ mua hết theo giá bà nói. Phải kỳ kèo mới đủ, và còn dư để mua cá hiếm.</p>'}
    <button class="b1" data-m="ve" ${con()?'disabled':''}>${con()?`Còn ${con()} con trên sạp`:moHiem()&&!S[H_].st?'Về nhà, bỏ cá hiếm':'Xách giỏ về nhà'}</button></aside></div></div>`}
 function tra(){const s=S[cur],i=cur;
  const l=docCau(sap.ca[i],s.rm);
  if(l){s.loi.push([cau(i)||'…',l,new Set(s.rm)]);s.kien--;s.phu+=sap.ca[i].phu??sap.phu;mat='lam';if(!s.kien){s.st='mat';noi=l+' Thôi, tui không bán con này nữa!'}else{s.hong=ky(s);noi=l+(la(i)?' Còn một lần nữa thôi nghen!':` Lên ${tien(sap.phu)}!`)}return ve()}
  if(s.rm.size>=sap.thach.tu&&!la(i)&&Math.random()<sap.thach.tile){s.thach={j:null};mat='hieu';noi=`Rồi, ${tien(giaTra(i))} tui bán. Khoan, dám cược với tui không? Câu này còn bớt được nữa không?`;return ve()}
  mua(giaTra(i));ve()}
 const tuCua=(i,j)=>sap.ca[i].tu[j][0].replace(/,$/,'');
 const thu=(i,j)=>docCau(sap.ca[i],new Set([...S[i].rm,j])); // bỏ thêm từ j thì bà còn hiểu không
 const conBo=i=>sap.ca[i].tu.map((t,j)=>j).filter(j=>!S[i].rm.has(j)&&!thu(i,j)).map(j=>tuCua(i,j));
 function mua(g,loiBa){const s=S[cur],i=cur;s.gia=g;vi-=g;s.st='mua';s.thach=null;mat=loiBa&&loiBa[0]||'hieu';
  noi=loiBa?loiBa[1]:(la(i)?'Trời ơi, con hiếm nhất chợ cũng mua được! Phục cậu luôn!':goc(i)-s.rm.size*sap.gia===re(i)?'Trời đất, hết bớt nổi luôn! Mà nghe gọn dễ hiểu, bán!':'Bán liền! Hí hí, con này tui còn lời nha.');hetCon()}
 function tl(dam){const s=S[cur],t=s.thach,H=sap.thach,g=giaTra(cur);if(dam&&t.j==null)return;
  if(g>vi){s.thach=null;mat='lam';noi='Ủa, tiền đâu mà mua? Gạch bớt nữa đi!';return ve()}
  const con_=conBo(cur),chu=dam?tuCua(cur,t.j):'',loi=dam?thu(cur,t.j):null;
  s.kqT={dam,j:t.j,chu,loi,con:con_,trung:dam?!loi:!con_.length};
  if(dam&&!loi){s.rm.add(t.j);mua(g-sap.gia-H.dam,['hieu',`Trời, bỏ chữ “${chu}” nghe vẫn hiểu. Tui thua, thưởng thêm ${tien(H.dam)}!`])}
  else if(dam){const du=goc(cur)+s.phu;if(du>vi){s.st='mat';s.thach=null;mat='lam';noi=`${loi} Thua rồi, trả đủ ${tien(du)}. Không đủ tiền hả? Vậy khỏi mua!`}else mua(du,['lam',`${loi} Thua rồi nghen, trả đủ ${tien(du)}!`])}
  else if(!con_.length)mua(Math.max(0,g-H.khong),['hieu',`Khôn dữ! Bớt từ nào nữa cũng sai nghĩa hết. Thưởng ${tien(H.khong)}!`]);
  else mua(Math.min(vi,g+H.sai),['lam',`Hí hí, còn chữ “${con_[0]}” bỏ được mà không thấy! Thua tui ${tien(H.sai)} nha!`]);ve()}
 const khoiCa=()=>{const g=giaTra(cur),con_=conBo(cur);if(g>vi){S[cur].thach=null;mat='lam';noi='Ủa, tiền đâu mà mua? Gạch bớt nữa đi!';return ve()}mua(g,['',con_.length?'Chắc ăn dữ! Mà câu đó tui còn lời nha.':'Chắc ăn dữ! Uổng ghê, câu đó gọn hết cỡ rồi.']);ve()};
 // Con đáng xem trước ở màn tổng kết: con không mua được, rồi tới con còn gọn hơn được
 const firstToSee=()=>{const all=S.map((x,i)=>i).filter(i=>S[i].st);return all.find(i=>S[i].st!=='mua')??all.find(i=>!isShortest(i))??all[0]};
 // Màn tổng kết. moi: true là vừa về nhà (gửi kết quả), false là mở lại bài đã xong, bỏ trống là chỉ đổi con đang xem.
 function ket(moi){if(!S[cur].st)cur=firstToSee();const mua=S.map((x,i)=>i).filter(i=>S[i].st==='mua'),hiem=S[H_].st==='mua',hut=S.filter((x,i)=>x.st!=='mua'&&!la(i)),max=sum(i=>goc(i)-re(i)),bot=Math.max(0,mua.reduce((a,i)=>la(i)?a:a+goc(i)-S[i].gia,0)),tT=S.filter(x=>x.kqT),tD=tT.filter(x=>x.kqT.trung).length,sai=S.reduce((a,x)=>a+x.loi.length,0),thieu=hut.length;
  const h=thieu?`Về nhà thiếu ${thieu} con cá!`:hiem?'Vua đi chợ! Có cả cá hiếm!':bot>=max?'Trả giá bậc thầy!':bot>=max*.7?'Đi chợ khéo ghê!':'Đủ cá, mà bà bán cá còn lời dữ!';
  const fact=(name,value)=>`<li><span>${name}</span> <b>${value}</b></li>`;
  el.innerHTML=`<div class="cho result"><section class="sap"><div class="mai"></div><div class="quay"><div class="ba">${veBa(thieu?'lam':'hieu')}<h2 class="noi ${thieu?'lam':'hieu'}">${h}</h2></div>
   <div class="da" role="group" aria-label="Kết quả từng con cá">${sap.ca.map((c,i)=>{const [color,label]=status(i),got=S[i].st==='mua';return `<button data-ca="${i}" class="${la(i)?'hiem':''} ${S[i].st?'':'locked'} ${got?'':'missed'} ${i===cur?'nay':''}" aria-current="${i===cur}" ${S[i].st?'':'disabled'}>${fish(i,!S[i].st)}<span>${la(i)?'Cá hiếm: ':''}${got?tien(S[i].gia):la(i)?'chưa mua':'Chưa mua'}${S[i].st?`<small class="${color}">${label}</small>`:''}</span></button>`}).join('')}</div></div></section>
   <div class="hai"><section class="ban">${slip(cur,NHAN_[S[cur].st])}<button class="b1" data-m="xem">Xem con tiếp theo</button></section>
   <aside class="gio"><ul class="saved">${fact('Bớt được',tien(bot))}${fact('Tối đa',tien(max))}</ul><div class="meter" aria-hidden="true"><i style="width:${Math.min(100,bot/max*100)}%"></i></div>
    <ul class="facts">${fact('Cá đã mua',`${H_-thieu}/${H_}`)}${fact('Trả bậy',sai+' lần')}${tT.length?fact('Thắng cược',`${tD}/${tT.length}`):''}</ul>
    ${opt.onExit?'<button class="b1" data-m="thoat">Về bản đồ</button>':''}<button class="${opt.onExit?'b2':'b1'}" data-m="choi">Đi chợ lại</button></aside></div></div>`;
  if(moi==null)return;
  opt.onKet&&opt.onKet();
  if(moi&&opt.onDone)opt.onDone({sap:sap.ten,score:Math.min(bot,max)/1000,maxScore:max/1000,thangThach:tD,caHiem:hiem,mua:mua.filter(i=>!la(i)).length,traBay:sai});scrollTo(0,0)}
 el.addEventListener('toggle',ev=>{if(ev.target.matches('.req'))reqOpen=ev.target.open},true);
 el.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;const x=b.dataset,s=S[cur];let f=null;
  if(xong&&(x.ca!=null||x.m==='xem')){if(x.ca!=null)cur=+x.ca;else do cur=(cur+1)%S.length;while(!S[cur].st);luuLai();ket();el.querySelector(x.ca!=null?`.da [data-ca="${cur}"]`:'[data-m=xem]').focus({preventScroll:true});return}
  if(x.ca!=null){mo(+x.ca);f=`.da [data-ca="${cur}"]`}
  else if(x.th!=null){s.thach.j=s.thach.j===+x.th?null:+x.th;f=`[data-th="${x.th}"]`}
  else if(x.tu!=null&&!s.thach){const j=+x.tu,them=s.rm.has(j);them?s.rm.delete(j):s.rm.add(j);mat='';noi=them?'Ừ, thêm từ thì thêm tiền!':KEO[Math.min(s.rm.size,KEO.length)-1];f=`[data-tu="${j}"]`}
  else switch(x.m){case 'dam':return tl(true);case 'khong':return tl(false);case 'khoi':return khoiCa();case 'tra':return tra();case 'ke':sang();break;case 'lai1':s.rm.clear();mat='';noi='Rồi, khỏi kỳ kèo nữa hả?';break;case 'bo':s.st='bo';s.rm.clear();mat='';noi='Hết tiền hả? Thôi để bữa khác ghé!';sang();break;case 've':xong=true;cur=firstToSee();break;case 'thoat':return opt.onExit();case 'choi':opt.onMoi&&opt.onMoi();sap={...sap,ca:[...sap.ca.slice(0,H_).map(c=>[Math.random(),c]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),sap.ca[H_]]};moi();scrollTo(0,0)}
  ve();if(f){const q=el.querySelector(f);q&&q.focus({preventScroll:true})}});
 if(opt.luu){docLai(opt.luu);xong?ket(false):ve()}else{moi();ve()}}};
/* NỐI VỚI CỔNG
 Chỉ có một sạp nên bài lưu chính là lượt đang chơi, cổng tự giữ lượt điểm cao nhất. */
/* Trang hướng dẫn chiếm cả màn hình, hiện khi bấm nút Hướng dẫn. Mở riêng game thì hiện cả lúc mới vào,
 còn trong hành trình thì cổng đã hướng dẫn ở trang mở đầu (how trong game.js) nên vào thẳng chợ. */
const huongDan=document.getElementById('hdg');
document.querySelector('.hd-ba').innerHTML=veBa('hieu');
const xemHuongDan=mo=>{huongDan.hidden=!mo;for(const id of['dau','cho'])document.getElementById(id).hidden=mo;scrollTo(0,0);document.getElementById(mo?'hdx':'hd').focus({preventScroll:true})};
document.getElementById('hd').onclick=()=>xemHuongDan(true);
document.getElementById('hdx').onclick=()=>xemHuongDan(false);
/* Bài lưu chưa gạch, chưa mua gì thì coi như mới vào */
const daChoi=l=>l&&(l.xong||l.S.some(x=>x.st||x.rm.length||x.loi.length));
const soCa=()=>SAP.ca.filter(c=>!c.hiem).length;
/* đề đổi cá hoặc đổi số từ sau khi người chơi đã lưu thì chơi lại từ đầu */
const conKhop=l=>!!l&&Array.isArray(l.ca)&&l.ca.length===SAP.ca.length&&l.ca.every((id,i)=>{const c=SAP.ca.find(x=>x.id===id);return c&&[...l.S[i].rm,...l.S[i].loi.flatMap(t=>t[2])].every(j=>j<c.tu.length)});
/* Ghi câu gọn nhất của cả sạp qua SkillLab.note. Con có 'ghi' thì chỉ đổi chữ của scenario đã có từ ải trước. */
const ghiSoTay=()=>SkillLab.note(SAP.ca.map(c=>c.ghi?{id:c.ghi,group:'Test scenario',text:c.mau}:{id:'sc-'+c.id,group:'Test scenario',text:c.mau}));
SkillLab.ready(({save,lesson,topic,content})=>{
 Object.assign(SAP,{ten:topic.title,req:topic.requirement.join(' '),labels:topic.labels,ca:content.ca});
 const luot=conKhop(save)?save:null;
 ChoCa.mount(document.getElementById('cho'),SAP,{luu:luot,onSave:SkillLab.save,
  ...(lesson?{onKet:ghiSoTay,onMoi:()=>SkillLab.note(null),onExit:SkillLab.exit}:{}),
  onDone:k=>SkillLab.finish({score:k.score,maxScore:k.maxScore,passed:k.mua===soCa()})});
 if(!lesson&&!daChoi(luot))xemHuongDan(true)},{topic:true});
