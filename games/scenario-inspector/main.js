'use strict';
// Result: "S|chi tiết" = Thành công, "F|chi tiết" = Thất bại
const rOk = r => r.startsWith('S|');
const rTxt = r => (rOk(r) ? 'Thành công' : 'Thất bại') + ': ' + esc(r.slice(2));
/* ========== TRẠNG THÁI ========== */
const S = {cleared: {}, best: {}, sel: [], evSel: [], reqOpen: true, goodOpen: true, screen: 'intro', c: 0, i: 0, phase: 'pitch', hearts: 3, score: 0, total: 0, log: [], pick: null, say: '', sweat: false, fb: null, wreck: 0, laugh: false, shred: false, flip: false};
const C = () => CASES[S.c], SC = () => C().sc[S.i];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const rnd = a => a[Math.floor(Math.random() * a.length)];

/* ========== HIỆU ỨNG ========== */
function fx(text, ok) {
  const f = document.createElement('div'); f.className = 'flash'; document.body.appendChild(f); setTimeout(() => f.remove(), 400);
  const o = document.createElement('div'); o.className = 'objection' + (ok ? ' ok' : ''); o.innerHTML = `${ok ? '' : POINTING}<div class="shout">${burstSvg(ok ? '#1F9D5C' : '#E5484D')}<span>${text}</span></div>`; document.body.appendChild(o); setTimeout(() => o.remove(), 950);
  if (navigator.vibrate) try { navigator.vibrate(ok ? 30 : [40, 30, 60]); } catch (e) {}
}
function shredCard(cb) {
  const el = document.querySelector('.scen'); if (!el) return cb();
  const st = document.createElement('div'); st.className = 'reject'; st.textContent = 'BÁC BỎ'; el.appendChild(st);
  setTimeout(() => {
    const r = el.getBoundingClientRect();
    ['l', 'r'].forEach(side => { const c = el.cloneNode(true); c.className = 'scen half ' + side; Object.assign(c.style, {left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px'}); document.body.appendChild(c); setTimeout(() => c.remove(), 1000); });
    for (let k = 0; k < 14; k++) { const b = document.createElement('span'); b.className = 'confetti'; b.style.left = (r.left + Math.random() * r.width) + 'px'; b.style.top = (r.top + Math.random() * r.height) + 'px'; b.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); b.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg'); document.body.appendChild(b); setTimeout(() => b.remove(), 1200); }
    el.style.visibility = 'hidden';
    if (navigator.vibrate) try { navigator.vibrate([20, 40, 20]); } catch (e) {}
    setTimeout(cb, 450);
  }, 420);
}
function crack() {
  const c = document.createElement('div'); c.className = 'crack';
  const x = 40 + Math.random() * 20, y = 35 + Math.random() * 20;
  const lines = Array.from({length: 9}, (_, k) => { const a = k / 9 * Math.PI * 2 + Math.random() * .4; let px = x, py = y, d = `M${x} ${y}`; for (let j = 0; j < 4; j++) { px += Math.cos(a + (Math.random() - .5) * .8) * (6 + Math.random() * 10); py += Math.sin(a + (Math.random() - .5) * .8) * (6 + Math.random() * 10); d += ` L${px.toFixed(1)} ${py.toFixed(1)}`; } return `<path d="${d}"/>`; }).join('');
  c.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${lines}<circle cx="${x}" cy="${y}" r="2.2"/></svg>`;
  document.body.appendChild(c); setTimeout(() => c.remove(), 1500);
  const h = document.querySelector('.hearts'); if (h) { const r = h.getBoundingClientRect(); const b = document.createElement('span'); b.className = 'heartbreak'; b.innerHTML = IC.broken; b.style.left = (r.left + r.width / 2) + 'px'; b.style.top = r.bottom + 'px'; document.body.appendChild(b); setTimeout(() => b.remove(), 1100); }
}
function bigFx(html, cls, ms) { const o = document.createElement('div'); o.className = 'bigfx ' + cls; o.innerHTML = html; document.body.appendChild(o); setTimeout(() => o.remove(), ms || 1600); }
function shake() { const r = document.querySelector('.room'); if (r) { r.classList.remove('shake'); void r.offsetWidth; r.classList.add('shake'); } }
function loseHeart() { S.hearts = Math.max(0, S.hearts - 1); S.laugh = true; setTimeout(crack, 20); if (S.hearts === 0) setTimeout(() => bigFx(DOOR + '<b>Bạn bị mời ra khỏi phòng họp!</b>', 'door', 1900), 500); setTimeout(() => { const h = document.querySelector('.hearts'); if (h) { h.classList.remove('hit'); void h.offsetWidth; h.classList.add('hit'); } }, 30); }

/* ========== GIAO DIỆN ========== */
// Thanh trên cùng khi chơi: tiến độ từng scenario và tim uy tín.
function progHtml() {
  const n = C().sc.length, nodes = Array.from({length: n + 1}, (_, k) => {
    const l = S.log[k], now = !l && k === S.i, name = k < n ? `Scenario ${k + 1}` : 'Câu chốt';
    return `<li class="${l ? (l.ok ? 'y' : 'n') : now ? 'on' : ''}" aria-label="${name}${l ? (l.ok ? ': đúng' : ': sai') : now ? ': đang xem' : ''}">${l ? (l.ok ? IC.ok : IC.no) : k < n ? k + 1 : 'Chốt'}</li>`;
  });
  return `<ol class="prog" aria-label="Tiến độ">${nodes.join('')}</ol>`;
}
function topBar() {
  const play = S.screen === 'play';
  return `<header class="top ${play ? 'playing' : ''}"><span class="t">${inLesson ? 'Trùm Review' : 'Review test scenario'}</span>${play ? `${progHtml()}<span class="hearts" role="img" aria-label="Còn ${S.hearts} trên ${C().hearts} tim uy tín"><small>Uy tín</small>${Array.from({length: C().hearts}, (_, k) => `<span class="${k < S.hearts ? '' : 'lost'}">${IC.heart}</span>`).join('')}</span>` : ''}</header>`;
}
// Đang là một ải trong hành trình: CASES chỉ còn đúng một bài, bỏ màn chọn cấp.
let inLesson = false;
// v đổi khi bộ cấp thay hẳn, để kỷ lục của bộ cũ không mở khóa cấp mới
const SAVE_VERSION = 2;
const SAVED = ['cleared', 'best', 'sel', 'evSel', 'reqOpen', 'goodOpen', 'screen', 'c', 'i', 'phase', 'hearts', 'score', 'log', 'pick', 'say', 'sweat', 'fb', 'wreck', 'laugh', 'shred', 'flip'];
let shown = {};   // lần vẽ trước: màn, bước và lời thoại, để giữ chỗ cuộn và chỉ chạy hiệu ứng khi có gì mới
function render(anim) {
  SkillLab.save(Object.assign({v: SAVE_VERSION}, Object.fromEntries(SAVED.map(k => [k, S[k]]))));
  const at = [S.screen, S.i, S.phase].join(), side = document.querySelector('.colR'), top = side && shown.at === at ? side.scrollTop : 0;
  const {act, v} = (document.activeElement || document.body).dataset;
  document.getElementById('app').innerHTML = topBar() + ({intro: vIntro, tiers: vTiers, play: vPlay, end: vEnd, final: vFinal})[S.screen](anim);
  if (top) document.querySelector('.colR').scrollTop = top;
  const same = act && document.querySelector(`[data-act="${act}"]${v == null ? '' : `[data-v="${v}"]`}`);
  if (same) same.focus({preventScroll: true});
  shown = {at, say: S.say};
}
// Chỉ hiện khi mở riêng game. Trong hành trình, cổng đã hướng dẫn ở trang mở đầu (guide trong game.js).
function vIntro() {
  return `<main><div class="card"><h2>Cách chơi</h2>
   <p>Đồng nghiệp sẽ trình bày từng test scenario và khẳng định "không có lỗi". Việc của bạn: nghe, rồi <b style="color:var(--hl)">Đồng ý</b> hoặc hô <b style="color:var(--bad)">PHẢN ĐỐI!</b></p>
   <p>Phản đối thì phải nói rõ <b>lỗi gì</b> và đưa <b>bằng chứng</b>.</p>
   <div class="types">${Object.entries(TYPES).map(([k, t]) => `<div class="ty ty-${k}"><strong>${t.name}</strong><span>${esc(t.d)}</span></div>`).join('')}</div>
   <p class="sm mut">Bạn có tim uy tín. Phản đối sai, đưa bằng chứng sai hay để lọt lỗi đều mất 1 tim. Có 3 cấp: Tập Sự, Chính Thức, Trùm Review.</p>
   <button class="btn" data-act="start">Bắt đầu review</button></div></main>`;
}
const lc = t => t.charAt(0).toLowerCase() + t.slice(1);
// Câu scenario: "<Action> thành công/thất bại khi <Condition>", kèm chi tiết kết quả
function sent(A, Cd, Rr, cls) { return `<span class="${cls || 'st'}">${esc(A)} <span class="kq ${rOk(Rr) ? 'ks' : 'kf'}">${rOk(Rr) ? 'thành công' : 'thất bại'}</span> khi ${esc(lc(Cd))}</span><span class="sd">Kết quả: ${esc(Rr.slice(2))}</span>`; }
function scenHtml(s, k, anim) { return `<div class="scen ${anim ? 'in' : ''}"><span class="no">Scenario ${k + 1}<small>/${C().sc.length}</small></span>${sent(s.A, s.C, s.R)}</div>`; }
function afterList(c, n, title, sub) {
  const DROP = {dup: 'Đã loại: trùng', mis: 'Đã loại: nằm ngoài requirement'};
  const list = c.sc.slice(0, n == null ? c.sc.length : n);
  if (!list.length) return '';
  return `<div class="after"><div class="ah">${title || 'Bộ scenario sau khi review'} <span class="mut sm">${sub || '(đã sửa theo đáp án)'}</span></div>${list.map((x, k) => {
    const I = x.issue, drop = I && DROP[I.type], cc = I && I.fixC ? I.fixC : x.C, rr = I && I.fixR ? I.fixR : x.R;
    const tag = drop ? `<span class="tg drop">${drop}</span>` : I ? '<span class="tg fix">Đã sửa</span>' : '';
    return `<div class="ai ${drop ? 'dropped' : ''}"><span class="an">${k + 1}</span><div>${sent(x.A, cc, rr, 'ac')}${tag}</div></div>`;
  }).join('')}</div>`;
}
// Requirement chỉ tô màu theo nhãn, tên nhãn nằm ở chú thích bên dưới.
const LABELS = {'Mục tiêu': 'goal', 'Đối tượng': 'target', 'Hành vi': 'act', 'Điều kiện': 'cond', 'Ràng buộc': 'rule'};
function colored(text, labels = []) {
  let html = '', at = 0;
  labels.map(([label, quote]) => ({label, quote, from: text.indexOf(quote)})).filter(s => s.from >= 0).sort((a, b) => a.from - b.from).forEach(s => {
    html += esc(text.slice(at, s.from)) + `<span class="seg ${LABELS[s.label]}" title="${s.label}">${esc(s.quote)}</span>`;
    at = s.from + s.quote.length;
  });
  return html + esc(text.slice(at));
}
const legend = (labels = []) => labels.length ? `<ul class="legend" aria-label="Chú thích màu">${Object.keys(LABELS).filter(l => labels.some(x => x[0] === l)).map(l => `<li class="${LABELS[l]}">${l}</li>`).join('')}</ul>` : '';
function vPlay(anim) {
  const c = C(), o = c.opp, fin = S.i >= c.sc.length, s = SC();
  const bubble = `<div class="bub ${S.say === shown.say ? '' : 'new'}">${S.say}</div>`;
  const card = fin ? '' : S.shred ? `<div class="trash"><span>Scenario ${S.i + 1}</span><b>Đã bác bỏ</b></div>` : scenHtml(s, S.i, anim);
  const mood = moodOf(S);
  const room = `<div class="room ${mood}">${sceneHtml(o, mood, bubble)}</div>${card}`;
  let ctl = '';
  if (S.phase === 'pitch') ctl = `<div class="two"><button class="big agree" data-act="agree">${IC.ok}Đồng ý</button><button class="big object" data-act="object">PHẢN ĐỐI!</button></div>`;
  else if (S.phase === 'type') ctl = `<span class="ask">Lỗi gì?</span><div class="opts kinds">${Object.entries(TYPES).map(([k, t]) => `<button class="opt ty-${k}" data-act="type" data-v="${k}"><strong>${t.name}</strong><span class="d">${esc(t.d)}</span></button>`).join('')}</div>`;
  else if (S.phase === 'ev') ctl = `<div class="claim ty-${S.pick}"><span>Bạn nói scenario này bị lỗi</span><strong>${TYPES[S.pick].name}</strong></div>`;
  else if (S.phase === 'final') ctl = c.final.multi
    ? `<span class="ask">Câu chốt: chọn TẤT CẢ rule chưa có scenario nào kiểm tra</span><span class="sm mut">Phải chọn đúng và đủ. Thiếu một câu hoặc chọn thừa một câu đều tính là sai, mất 1 tim.</span><div class="opts">${c.final.opts.map((t, k) => `<button class="opt ${S.sel.includes(k) ? 'on' : ''}" data-act="sel" data-v="${k}"><span class="cb" aria-hidden="true">${IC.ok}</span><span><strong>${esc(t)}</strong></span></button>`).join('')}</div><button class="big object" data-act="fin" data-v="-1" ${S.sel.length ? '' : 'disabled'}>CHỐT: PHẢN ĐỐI!</button>`
    : `<span class="ask">Câu chốt: độ phủ</span><div class="opts">${c.final.opts.map((t, k) => `<button class="opt" data-act="fin" data-v="${k}"><span><strong>${esc(t)}</strong></span></button>`).join('')}</div>`;
  else if (S.phase === 'fb') ctl = `<div class="fb ${S.fb.ok ? 'ok' : 'no'}"><span class="mk" aria-hidden="true">${S.fb.ok ? IC.ok : IC.no}</span>${titleHtml(S.fb.title)}${S.fb.i != null && S.fb.i < c.sc.length ? whyBlock(c, S.fb.i) : S.fb.why}</div><button class="btn" data-act="next">${S.hearts === 0 ? 'Kết thúc phiên' : fin && S.log[c.sc.length] ? 'Kết thúc phiên' : 'Tiếp →'}</button>`;
  const reqItems = tag => c.req.map((r, k) => tag(colored(r, c.labels), k)).join('');
  const req = `<section class="req ${S.reqOpen ? 'open' : ''}"><button class="rh" data-act="req" aria-expanded="${S.reqOpen}"><span class="lb">Requirement<small>${esc(c.title.split(' · ')[1])}</small></span><span class="cv"><span class="hint">${S.reqOpen ? 'Thu gọn' : 'Xem'}</span><svg viewBox="0 0 24 24" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></span></button>${S.reqOpen ? `<ol>${reqItems(r => `<li>${r}</li>`)}</ol>${legend(c.labels)}` : ''}</section>`;
  // Bằng chứng chọn thẳng trong hồ sơ, thay chỗ khung requirement, nên không phải đọc lại requirement ở hai nơi.
  const seen = Math.min(S.phase === 'fb' ? S.i + 1 : S.i, c.sc.length);
  let board = '';
  if (S.phase === 'ev') {
    const num = k => `<span class="n">${k + 1}</span>`;
    const [ask, hint, opts] = S.pick === 'dup'
      ? ['Trùng với scenario nào?', '', c.sc.slice(0, S.i).map((x, k) => `<button class="opt" data-act="ev" data-v="s${k}">${num(k)}<span class="evs">${sent(x.A, x.C, x.R)}</span></button>`).join('') || '<p class="mut sm">Chưa có scenario nào trước đó.</p>']
      : S.pick === 'miss'
      ? ['Scenario thiếu điều kiện của những câu requirement nào?', 'Chọn tất cả. Thiếu hoặc thừa một câu đều tính là sai.', reqItems((r, k) => `<button class="opt ${S.evSel.includes(k) ? 'on' : ''}" aria-pressed="${S.evSel.includes(k)}" data-act="evsel" data-v="${k}"><span class="cb" aria-hidden="true">${IC.ok}</span>${num(k)}<span>${r}</span></button>`)]
      : ['Câu requirement nào chứng minh?', '', reqItems((r, k) => `<button class="opt" data-act="ev" data-v="${k}">${num(k)}<span>${r}</span></button>`)];
    board = `<section class="board"><h2>${IC.target}Đưa bằng chứng</h2><div class="bb"><span class="ask">${ask}</span>${hint && `<span class="sm mut">${hint}</span>`}<div class="opts">${opts}</div>${S.pick === 'miss' ? `<button class="big object" data-act="evok" ${S.evSel.length ? '' : 'disabled'}>CHỐT BẰNG CHỨNG</button>` : legend(S.pick === 'dup' ? [] : c.labels)}</div></section>`;
  }
  // Câu chốt: bộ scenario bên trái, câu hỏi bên phải đứng yên khi cuộn, để đối chiếu từng rule.
  if (S.phase === 'final') return `<main class="play fin"><div class="colL">${room}${afterList(c)}${req}</div><div class="colR"><div class="ctl">${ctl}</div></div></main>`;
  return `<main class="play ph-${S.phase}"><div class="colL">${room}<div class="ctl">${ctl}</div></div><div class="colR">${board}${board && S.pick !== 'dup' ? '' : req}${board ? '' : afterList(c, seen, 'Các scenario đã review', `(${seen}/${c.sc.length}, đã sửa theo đáp án)`)}</div></main>`;
}
function vEnd() {
  const c = C(), rows = S.log.map((l, i) => l && {l, i}).filter(Boolean), caught = rows.filter(r => r.l.ok).length;
  const stars = S.hearts === 0 ? 0 : S.hearts === c.hearts ? 3 : S.hearts === c.hearts - 1 ? 2 : 1;
  const name = i => i < c.sc.length ? `Scenario ${i + 1}` : 'Câu chốt';
  const clean = t => t.replace(/!?\s*\+\d+$/, '').replace(/!$/, '');
  const body = (l, i) => i < c.sc.length ? `<div class="es">${sent(c.sc[i].A, c.sc[i].C, c.sc[i].R, 'ac')}</div>` : '';
  const bad = rows.filter(r => !r.l.ok), good = rows.filter(r => r.l.ok);
  const badHtml = bad.map(({l, i}) => `<div class="er bad"><div class="eh"><span class="en">${name(i)}</span><b>${esc(clean(l.label))}</b></div>${body(l, i)}${i < c.sc.length ? whyBlock(c, i) : `<p class="wt">Có ${c.final.ok.length} rule chưa có scenario kiểm tra.</p>` + finRows(c.final, l.pick || [])}</div>`).join('');
  const goodHtml = good.map(({l, i}) => `<div class="er ok"><div class="eh"><span class="en">${name(i)}</span><span class="el">${esc(clean(l.label))}</span></div>${S.goodOpen ? (i < c.sc.length ? body(l, i) : finRows(c.final, l.pick || [])) : ''}</div>`).join('');
  const mood = S.hearts === 0 ? 'laugh' : stars === 3 ? 'ko' : 'cry';
  return `<main class="end">
   <section class="hero ${S.hearts === 0 ? 'lose' : ''}"><div class="ehd"><span class="case">${esc(c.tier)} · ${esc(c.title.split(' · ')[1])}</span><h1>${S.hearts === 0 ? 'Mất hết uy tín' : stars === 3 ? 'Thắng tuyệt đối' : 'Thắng vụ này'}</h1>
    <div class="stars" role="img" aria-label="${stars} trên 3 sao">${[1, 2, 3].map(k => `<span class="${k <= stars ? '' : 'off'}">${IC.star}</span>`).join('')}</div>
    <p>Đúng ${caught}/${rows.length} lượt, còn ${S.hearts}/${c.hearts} tim</p></div>
    <div class="score">${burstSvg('#FFD25E', 16, 38)}<strong>${S.score}</strong><span>điểm</span></div>${person(c.opp[0], mood)}</section>
   <div class="card">
   ${bad.length ? `<section class="eg"><h2>Cần xem lại <span class="mut">(${bad.length})</span></h2>${badHtml}</section>` : '<p class="sm">Không sai lượt nào.</p>'}
   ${good.length ? `<section class="eg"><div class="egh"><h2>Làm đúng <span class="mut">(${good.length})</span></h2><button class="tgl" data-act="good" aria-expanded="${S.goodOpen}">${S.goodOpen ? 'Ẩn câu scenario' : 'Xem câu scenario'}</button></div><div class="egl">${goodHtml}</div></section>` : ''}
   <div class="two"><button class="btn sec" data-act="retry">${inLesson ? 'Làm lại từ đầu' : 'Chơi lại cấp này'}</button>${inLesson ? '<button class="btn" data-act="exit">Về bản đồ</button>' : S.hearts > 0 ? `<button class="btn" data-act="nextcase">${S.c < CASES.length - 1 ? `Mở cấp ${S.c + 2} →` : 'Tổng kết'}</button>` : '<button class="btn" data-act="totiers">Chọn cấp</button>'}</div></div></main>`;
}
function vTiers() {
  return `<main><div class="card"><h1>Chọn cấp độ</h1><p class="mut sm">Thắng cấp trước (còn ít nhất 1 tim) thì mở khóa cấp sau.</p>
   <div class="opts">${CASES.map((c, k) => { const lock = k > 0 && !S.cleared[k - 1]; return `<button class="opt tier ${lock ? 'locked' : ''}" data-act="pick" data-v="${k}" ${lock ? 'disabled' : ''}><span><strong>${c.tier}${lock ? ' · chưa mở' : ''}${S.best[k] != null ? ` · kỷ lục ${S.best[k]}` : ''}</strong><span class="d">${esc(c.note)} ${c.hearts} tim.</span><span class="d">Đối thủ: ${esc(c.opp[2])}, ${esc(c.opp[3])}</span></span></button>`; }).join('')}</div></div></main>`;
}
function vFinal() {
  const tot = CASES.reduce((a, _, k) => a + (S.best[k] || 0), 0);
  const tiers = CASES.map((c, k) => `<div class="tr"><div><b>${esc(c.tier)}</b><span class="mut sm">${esc(c.title.split(' · ')[1])}</span></div><span class="tv ${S.cleared[k] ? '' : 'no'}">${S.best[k] != null ? S.best[k] + ' điểm' : 'Chưa chơi'}</span></div>`).join('');
  const qs = [['Trùng không?', 'Trùng lặp'], ['Đủ điều kiện chưa?', 'Thiếu điều kiện'], ['Kết quả có đúng nghiệp vụ không?', 'Sai nghiệp vụ'], ['Rule đó có trong requirement không?', 'Nằm ngoài requirement'], ['Còn rule nào chưa có scenario?', 'Câu chốt độ phủ']];
  return `<main><div class="card">
   <div class="ehd"><h1>${S.cleared[CASES.length - 1] ? 'Đã hạ Trùm Review!' : 'Hết phiên'}</h1><div class="score"><strong>${tot}</strong><span class="mut">tổng kỷ lục 3 cấp</span></div></div>
   <section class="eg"><h2>Kỷ lục từng cấp</h2><div class="trs">${tiers}</div></section>
   <section class="eg"><h2>5 câu hỏi khi review scenario</h2><ol class="qs">${qs.map(([q, t]) => `<li><b>${q}</b><span>${t}</span></li>`).join('')}</ol></section>
   <button class="btn" data-act="totiers">Về chọn cấp</button></div></main>`;
}

/* ========== LUẬT ========== */
// Hiệu ứng chạy xong mới tính kết quả. Trong lúc chờ thì bỏ qua mọi lần bấm, nếu không bấm đúp sẽ bị tính hai lần.
let busy = false;
function later(fn, ms) { busy = true; setTimeout(() => { busy = false; fn(); }, ms); }
const maxOf = c => c.sc.reduce((n, s) => n + (s.issue ? PT.type + PT.ev : PT.agree), PT.final);
// Cổng chỉ giữ lượt cao nhất, nên gửi tổng kỷ lục của mọi cấp.
function report() {
  // Trong hành trình, mỗi lượt là điểm của chính lượt đó để so được các lần làm.
  if (inLesson) { writeNotes(); SkillLab.finish({score: S.score, maxScore: maxOf(C()), passed: S.hearts > 0}); return; }
  SkillLab.finish({
    score: CASES.reduce((n, _, k) => n + (S.best[k] || 0), 0),
    maxScore: CASES.reduce((n, c) => n + maxOf(c), 0),
    passed: CASES.every((_, k) => !!S.cleared[k])
  });
}
// Bộ scenario đã sửa, bỏ các câu trùng và câu nằm ngoài requirement.
function writeNotes() {
  SkillLab.note(C().sc.map((x, k) => ({x, k})).filter(({x}) => !x.issue || !['dup', 'mis'].includes(x.issue.type)).map(({x, k}) => {
    const I = x.issue || {}, r = I.fixR || x.R;
    return {id: 'review-' + k, group: 'Bộ scenario sau review', text: `${x.A} ${rOk(r) ? 'thành công' : 'thất bại'} khi ${lc(I.fixC || x.C)}`, mark: S.log[k] ? (S.log[k].ok ? 'ok' : 'wrong') : undefined};
  }));
}
function startCase() { if (inLesson) SkillLab.note(null); S.i = 0; S.evSel = []; S.hearts = C().hearts; S.sel = []; S.score = 0; S.log = []; S.wreck = 0; S.laugh = false; S.shred = false; S.flip = false; S.phase = 'pitch'; S.sweat = false; S.say = C().open; S.screen = 'play'; render(true); scrollTo(0, 0); setTimeout(() => { if (S.screen === 'play' && S.i === 0 && S.phase === 'pitch' && !S.log.length) { S.say = SC().pitch; render(); } }, 1800); }
function done(ok, label, why, say, sweat) { if (ok) S.laugh = false; S.log[S.i] = {ok, label, why}; S.fb = {ok, title: label, why, i: S.i}; S.say = say; S.sweat = sweat; S.phase = 'fb'; render(); scrollTo(0, 0); if (!ok) shake(); }
function agree() {
  const s = SC();
  if (!s.issue) { S.score += PT.agree; done(true, 'Chuẩn, scenario này ổn', esc(s.why), rnd(LINES.agreeOk), false); }
  else { loseHeart(); done(false, `Để lọt lỗi ${TYPES[s.issue.type].name}`, esc(s.why), s.escaped, false); }
}
function object() {
  fx('PHẢN ĐỐI!');
  const s = SC();
  if (!s.issue) { later(() => { loseHeart(); done(false, 'Phản đối nhầm', `Scenario này ổn. ${esc(s.why)}`, rnd(LINES.wrongObj), false); }, 700); }
  else later(() => { S.phase = 'type'; S.say = 'Hả?! Lỗi gì, em nói thử coi!'; S.sweat = true; render(); document.querySelector('.ctl').scrollIntoView({block: 'nearest'}); }, 700);
}
function pickType(t) {
  const s = SC();
  if (t !== s.issue.type) { loseHeart(); S.score += 0; done(false, `Sai tên lỗi: đây là ${TYPES[s.issue.type].name}`, esc(s.why), rnd(LINES.badType), false); return; }
  S.score += PT.type; S.pick = t;
  if (t === 'mis') return pickEv('none');
  S.phase = 'ev'; S.say = 'Bằng chứng đâu? Không có bằng chứng là chị không nhận đâu!'.replace('chị', C().opp[2] === 'Bảo' ? 'anh' : 'chị'); render();
  document.querySelector('.board').scrollIntoView({block: innerWidth < 900 ? 'start' : 'nearest'});
}
function pickEv(v) {
  const s = SC(), ev = s.issue.ev, ok = v === 'multi' ? S.evSel.length === ev.length && ev.every(x => S.evSel.includes(x)) : ev.includes(/^\d+$/.test(v) ? +v : v);
  if (ok) { S.score += PT.ev; fx('CHUẨN!', true); busy = true; setTimeout(() => shredCard(() => { busy = false; S.wreck++; S.shred = true; done(true, `Bắt được lỗi ${TYPES[s.issue.type].name}! +${PT.type + PT.ev}`, `${esc(s.why)}`, s.caught, true); }), 500); }
  else { loseHeart(); done(false, 'Bằng chứng không đúng', esc(s.why), rnd(LINES.badEv), false); }
}
// Căn cứ của một scenario: các câu requirement và scenario được nhắc tới
function cites(c, i) {
  const x = c.sc[i], out = [];
  const add = k => { if (!out.includes(k)) out.push(k); };
  (x.issue ? x.issue.ev : []).forEach(e => typeof e === 'number' ? add('c' + e) : /^s\d+$/.test(e) ? add(e) : add('none'));
  (x.why.match(/câu\s+\d+(?:\s*(?:,|và)\s*\d+)*/gi) || []).forEach(m => (m.match(/\d+/g) || []).forEach(d => add('c' + (d - 1))));
  return out.sort((a, b) => (a[0] === b[0] ? +a.slice(1) - +b.slice(1) : a[0] === 'c' ? -1 : 1));
}
const cleanWhy = t => t.replace(/^Đúng câu[^.]*\./i, 'Khớp với requirement.').replace(/\s*\(câu[^)]*\)/gi, '').replace(/\s+của câu \d+/gi, '').replace(/\s+\./g, '.');
function whyBlock(c, i, pre) {
  const x = c.sc[i];
  const rows = cites(c, i).map(k => k === 'none' ? `<div class="ci"><span class="cn">Requirement</span><span>Không có câu nào nói tới điều này.</span></div>`
    : k[0] === 'c' ? `<div class="ci"><span class="cn">Câu ${+k.slice(1) + 1}</span><span>${esc(c.req[+k.slice(1)])}</span></div>`
    : `<div class="ci"><span class="cn">Scenario ${+k.slice(1) + 1}</span><span>${sent(c.sc[+k.slice(1)].A, c.sc[+k.slice(1)].C, c.sc[+k.slice(1)].R, 'st')}</span></div>`).join('');
  return `<p class="wt">${pre ? esc(pre) + ' ' : ''}${esc(cleanWhy(x.why))}</p>${rows ? `<div class="cites"><span class="ch">Căn cứ</span>${rows}</div>` : ''}`;
}
function titleHtml(t) { const m = t.match(/^(.*?)!?\s*\+(\d+)$/); return m ? `<div class="fbt"><strong>${esc(m[1])}</strong><span class="pt">+${m[2]}</span></div>` : `<div class="fbt"><strong>${esc(t)}</strong></div>`; }
function finRows(f, pick) {
  return `<div class="frs">${f.opts.map((t, x) => {
    const need = f.ok.includes(x), got = pick.includes(x);
    const [cls, tag] = need ? (got ? ['g', 'Chọn đúng'] : ['r', 'Bỏ sót']) : (got ? ['y', 'Chọn thừa'] : ['m', 'Đã có scenario']);
    return `<div class="fr ${cls}"><div class="ft"><b>${esc(t)}</b><span class="fg">${tag}</span></div>${f.notes ? `<div class="fn">${esc(f.notes[x])}</div>` : ''}</div>`;
  }).join('')}</div>`;
}
function pickFinal(k) {
  const f = C().final, pick = f.multi ? S.sel.slice().sort() : [k], ok = pick.length === f.ok.length && f.ok.every(x => pick.includes(x));
  S.log[C().sc.length] = {ok, label: ok ? 'Phát hiện chỗ thiếu độ phủ' : 'Bỏ sót chỗ thiếu độ phủ', why: f.why, pick};
  if (ok) { S.score += PT.final; fx('PHẢN ĐỐI!'); later(() => { bigFx(C().boss ? TABLE + '<b>LẬT BÀN!</b><span>SẬP LUÔN CẢ PHÒNG HỌP!</span>' : TABLE + '<b>LẬT BÀN!</b><span>ĐÒN QUYẾT ĐỊNH!</span>', 'flip' + (C().boss ? ' boss' : ''), C().boss ? 2300 : 1700); S.flip = true; S.laugh = false; S.fb = {ok, title: `Đòn quyết định! +${PT.final}`, why: finRows(f, pick) + '<span class="mut sm">Đối phương ngất xỉu.</span>'}; S.say = f.caught; S.sweat = true; S.phase = 'fb'; render(); scrollTo(0, 0); shake(); if (navigator.vibrate) try { navigator.vibrate([60, 40, 120]); } catch (e) {} }, 700); }
  else { const miss = f.ok.filter(x => !pick.includes(x)), extra = pick.filter(x => !f.ok.includes(x));
    loseHeart(); S.fb = {ok, title: miss.length && !extra.length ? `Chọn chưa đủ: còn sót ${miss.length} rule` : !miss.length ? `Chọn thừa ${extra.length} rule đã có scenario` : 'Chọn chưa đúng', why: '<span class="sm">Có ' + f.ok.length + ' rule chưa có scenario kiểm tra.</span>' + finRows(f, pick)}; S.say = f.escaped; S.sweat = false; S.phase = 'fb'; render(); scrollTo(0, 0); shake(); }
}
function next() {
  const c = C();
  if (S.hearts === 0 || S.log[c.sc.length]) { if (S.hearts > 0) S.cleared[S.c] = true; S.best[S.c] = Math.max(S.best[S.c] || 0, S.score); S.screen = 'end'; render(); scrollTo(0, 0); report(); return; }
  S.i++; S.evSel = []; S.sweat = false; S.fb = null; S.laugh = false; S.shred = false;
  if (S.i >= c.sc.length) { S.phase = 'final'; S.say = c.final.q; render(); }
  else { S.phase = 'pitch'; S.say = SC().pitch; render(true); }
  scrollTo(0, 0);
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]'); if (!t || t.disabled || busy) return;
  const a = t.dataset.act;
  if (a === 'exit') SkillLab.exit();
  else if (a === 'start' || a === 'totiers') { S.screen = 'tiers'; render(); scrollTo(0, 0); }
  else if (a === 'pick') { S.c = +t.dataset.v; startCase(); }
  else if (a === 'sel') { const k = +t.dataset.v; S.sel = S.sel.includes(k) ? S.sel.filter(x => x !== k) : S.sel.concat(k); render(); }
  else if (a === 'req') { S.reqOpen = !S.reqOpen; render(); }
  else if (a === 'good') { S.goodOpen = !S.goodOpen; render(); }
  else if (a === 'agree') agree();
  else if (a === 'object') object();
  else if (a === 'type') pickType(t.dataset.v);
  else if (a === 'ev') pickEv(t.dataset.v);
  else if (a === 'evsel') { const k = +t.dataset.v; S.evSel = S.evSel.includes(k) ? S.evSel.filter(x => x !== k) : S.evSel.concat(k); render(); }
  else if (a === 'evok') pickEv('multi');
  else if (a === 'fin') pickFinal(+t.dataset.v);
  else if (a === 'next') next();
  else if (a === 'retry') { startCase(); }
  else if (a === 'nextcase') { if (S.c < CASES.length - 1) { S.c++; startCase(); } else { S.screen = 'final'; render(); scrollTo(0, 0); } }
});

// Bài lưu của bộ cấp cũ thì bỏ. Bài đang chơi không còn khớp với CASES thì chỉ giữ cấp đã mở và kỷ lục.
function restore(save) {
  if (!save || save.v !== SAVE_VERSION) return;
  const c = CASES[save.c], fits = c && Array.isArray(save.log) && save.i <= c.sc.length && save.hearts <= c.hearts;
  if (fits) SAVED.forEach(k => { if (k in save) S[k] = save[k]; });
  else { S.cleared = save.cleared; S.best = save.best; S.screen = 'tiers'; }
  if (S.screen === 'play' && S.phase === 'pitch') S.say = SC().pitch;
}
SkillLab.ready(({save, lesson}) => {
  inLesson = Object.hasOwn(LESSONS, lesson || '');
  if (inLesson) CASES.splice(0, CASES.length, LESSONS[lesson]);
  restore(save);
  if (inLesson && ['intro', 'tiers'].includes(S.screen)) startCase(); else render();
  if (inLesson && S.screen === 'end') writeNotes();
});
