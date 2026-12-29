// Luật chơi của Vẽ mindmap. Nội dung bài nằm ở data.js, mô tả luật ở README.md.
(function () {
  'use strict';
  const root = document.getElementById('game');
  let level;
  let found = [];        // ghi chú của các phần đã chơi trước. Rỗng khi mở riêng game.
  // state = { places: { id thẻ: id object }, order: [id thẻ], done }
  let state;
  let picked = null;

  const save = () => SkillLab.save(state);
  const card = id => level.cards.find(c => c.id === id);
  const waiting = () => state.order.filter(id => !state.places[id]).map(card);
  const fits = (c, objectId) => c.object === objectId || (c.also || []).includes(objectId);
  const right = () => level.cards.filter(c => fits(c, state.places[c.id])).length;
  // Nhánh đúng của thẻ: giữ chỗ người chơi đặt nếu được chấp nhận, không thì lấy đáp án chính.
  const homeOf = c => (fits(c, state.places[c.id]) ? state.places[c.id] : c.object);
  const nameOf = id => level.objects.find(o => o.id === id).name;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function fresh() {
    const order = level.cards.map(c => c.id);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    return { places: {}, order, done: false };
  }

  /* ---------- Vẽ ---------- */
  const LABELS = { 'Mục tiêu': 'goal', 'Đối tượng': 'object', 'Hành vi': 'act', 'Điều kiện': 'cond', 'Ràng buộc': 'rule' };
  let showLabels = true;
  // Requirement đã gắn nhãn ở ải 1. focus là id đoạn cần làm nổi.
  function labelled(focus) {
    const text = level.requirement, fixed = id => ['miss', 'wrong'].includes((found.find(n => n.id === id) || {}).mark);
    let html = '', at = 0;
    level.labels.map(([id, label, quote]) => ({ id, label, quote, from: text.indexOf(quote) })).sort((a, b) => a.from - b.from).forEach(s => {
      html += text.slice(at, s.from) + `<span class="seg ${LABELS[s.label]} ${fixed(s.id) ? 'fixed' : ''} ${s.id === focus ? 'focus' : ''}">${s.quote}<b>${s.label}</b></span>`;
      at = s.from + s.quote.length;
    });
    const n = level.labels.filter(([id]) => fixed(id)).length;
    return `<details class="card given" data-labels ${showLabels ? 'open' : ''}><summary>Requirement đã gắn nhãn ở ải 1</summary><p class="req">${html}${text.slice(at)}</p>
      ${n ? `<p class="hint"><span class="fixed">Gạch chân đứt</span>: ${n} đoạn bạn bỏ sót hoặc gắn sai, đã được sửa lại cho đúng.</p>` : ''}</details>`;
  }
  root.addEventListener('toggle', ev => { if (ev.target.matches('[data-labels]')) showLabels = ev.target.open; }, true);

  function chip(c, objectId) {
    const bad = state.done && !fits(c, objectId);
    return `<li class="chip ${c.label === 'Điều kiện' ? 'cond' : 'rule'} ${bad ? 'bad' : ''}">
      <div><span><small>${c.label}</small>${c.text}</span>${state.done ? `<b>${bad ? '✗' : '✓'}</b>` : `<button class="x" data-act="back" data-id="${c.id}" aria-label="Lấy lại thẻ ${c.text}">✕</button>`}</div>
      ${bad ? `<p>Đúng chỗ: <b>${[c.object, ...(c.also || [])].map(nameOf).join('</b> hoặc <b>')}</b>. ${c.why}</p>` : ''}</li>`;
  }

  function render() {
    const rest = waiting();
    const nodes = level.objects.map(o => {
      const inside = level.cards.filter(c => state.places[c.id] === o.id);
      return `<li><section class="node ${picked ? 'target' : ''}" data-drop="${o.id}">
        <header><h2>${o.name}</h2><span>${o.main ? 'Đối tượng chính' : 'Đối tượng phụ'}</span></header>
        <ul class="chips">${level.actions.filter(a => a.object === o.id).map(a => `<li class="chip act"><div><span><small>Hành vi</small>${a.text}</span></div></li>`).join('')}
          ${inside.map(c => chip(c, o.id)).join('')}</ul>
        ${picked ? `<button class="btn line" data-act="place" data-id="${o.id}">Đặt vào đây</button>` : inside.length || state.done ? '' : '<p class="empty">Chưa xếp thẻ nào vào đây</p>'}
      </section></li>`;
    }).join('');
    const map = `<section class="board"><div class="root"><b>${level.title}</b><span>Mục tiêu: ${level.goal}</span></div><ul class="branches">${nodes}</ul></section>`;
    root.innerHTML = state.done ? viewResult(map) : `
      <div class="head"><h1>Vẽ mindmap</h1><span>${rest.length ? `Còn ${rest.length} thẻ chưa xếp` : 'Đã xếp hết'}</span><button class="btn" data-act="check" ${rest.length ? 'disabled' : ''}>Kiểm tra</button></div>
      <header><p>Từ các đoạn đã gắn nhãn: <b>mục tiêu</b> nằm ở gốc, mỗi <b>đối tượng</b> là một nhánh, <b>hành vi</b> đã được đặt sẵn. Việc của bạn là xếp các thẻ <b>điều kiện</b> và <b>ràng buộc</b> vào đúng đối tượng mà nó nói tới.</p></header>
      ${labelled(picked)}
      <div class="cols">
        <aside class="card"><h2>Thẻ cần xếp (${rest.length})</h2>
          ${rest.length ? '<p class="hint">Chọn một thẻ rồi chọn đối tượng, hoặc kéo thẻ thả vào.</p>' : '<p class="hint">Đã xếp hết. Bạn vẫn đổi chỗ được trước khi kiểm tra.</p>'}
          ${rest.map(c => `<button class="tile ${c.label === 'Điều kiện' ? 'cond' : 'rule'}" draggable="true" data-act="pick" data-id="${c.id}" aria-pressed="${picked === c.id}"><small>${c.label}</small>${c.text}${picked === c.id ? `<q>${c.quote}</q>` : ''}</button>`).join('')}</aside>
        ${map}
      </div>`;
  }

  function viewResult(map) {
    const n = right(), all = level.cards.length;
    const asks = found.filter(x => x.tag === 'Chưa rõ');
    return `
      <header class="score ${n >= all * DATA.passRate ? 'good' : ''}"><div><h1>Đúng ${n}/${all} thẻ</h1><p>${n === all ? 'Mindmap của bạn khớp với đáp án.' : 'Thẻ có dấu ✗ kèm chỗ đúng và lý do.'} ${n >= all * DATA.passRate ? `Ải Viết scenario sẽ dùng mindmap này.` : `Cần đúng ít nhất ${Math.ceil(all * DATA.passRate)} thẻ để lấy chìa khóa. Xem chỗ sai bên dưới rồi làm lại nhé.`}</p></div>
        <div class="row"><button class="btn line" data-act="restart">Làm lại từ đầu</button><button class="btn" data-act="exit">Về bản đồ</button></div></header>
      ${map}
${labelled()}
      ${asks.length ? `<details class="card"><summary>${asks.length} điều requirement chưa nói rõ, nên hỏi lại BA/PO</summary><p class="hint">Lấy từ minigame Cửa khẩu bạn đã chơi.</p>
        <ul class="asks">${asks.map(x => `<li>${esc(x.text)}<small>${esc(x.detail || '')}</small></li>`).join('')}</ul></details>` : ''}`;
  }

  /* ---------- Luật ---------- */
  function place(id, objectId) {
    if (state.done || !card(id)) return;
    state.places[id] = objectId; picked = null;
    save(); render();
  }
  function check() {
    if (state.done || waiting().length) return;
    state.done = true; picked = null;
    save();
    writeNotes();
    SkillLab.finish({ score: right(), maxScore: level.cards.length, passed: right() >= level.cards.length * DATA.passRate });
    render(); scrollTo(0, 0);
  }
  function restart() {
    state = fresh(); picked = null;
    save(); SkillLab.note(null); render(); scrollTo(0, 0);
  }
  // Bổ sung đối tượng cho các ý đã ghi ở ải trước.
  function writeNotes() {
    SkillLab.note([...level.objects.map(o => ({ id: o.id, place: o.name })),
      ...level.actions.map(a => ({ id: a.id, place: nameOf(a.object) })), ...level.cards.map(c => ({ id: c.id, place: nameOf(homeOf(c)) }))]);
  }

  /* ---------- Điều khiển ---------- */
  root.addEventListener('click', ev => {
    const btn = ev.target.closest('button');
    if (!btn) return;
    const { act, id } = btn.dataset;
    if (act === 'pick') { picked = picked === id ? null : id; render(); }
    if (act === 'place') place(picked, id);
    if (act === 'back') { delete state.places[id]; save(); render(); }
    if (act === 'check') check();
    if (act === 'restart') restart();
    if (act === 'exit') SkillLab.exit();
  });
  root.addEventListener('dragstart', ev => { const el = ev.target.closest('[data-act=pick]'); if (el) ev.dataTransfer.setData('text/plain', el.dataset.id); });
  const drop = ev => (state.done ? null : ev.target.closest('[data-drop]'));
  root.addEventListener('dragover', ev => {
    const el = drop(ev);
    root.querySelectorAll('.over').forEach(x => { if (x !== el) x.classList.remove('over'); });
    if (el) { ev.preventDefault(); el.classList.add('over'); }
  });
  root.addEventListener('drop', ev => { const el = drop(ev); if (el) { ev.preventDefault(); place(ev.dataTransfer.getData('text/plain'), el.dataset.drop); } });
  root.addEventListener('dragend', () => root.querySelectorAll('.over').forEach(x => x.classList.remove('over')));

  // Để cuối file: khi mở riêng game, ready gọi hàm này ngay lập tức.
  SkillLab.ready(({ save: saved, lesson, notes }) => {
    level = DATA.levels.find(l => l.id === lesson) || DATA.levels[0];
    found = notes || [];
    const ok = saved && saved.places && Array.isArray(saved.order) && saved.order.length === level.cards.length && saved.order.every(card) &&
      Object.entries(saved.places).every(([c, o]) => card(c) && level.objects.some(x => x.id === o));
    state = ok ? saved : fresh();
    render();
    if (state.done) writeNotes();
  });
})();
