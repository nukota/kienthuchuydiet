// Luật chơi của Viết test scenario. Nội dung bài nằm ở data.js, mô tả luật ở README.md.
(function () {
  'use strict';
  const root = document.getElementById('game');
  let level;
  let found = [];     // ghi chú của các ải trước, rỗng khi mở riêng game
  // state = { list: [{ action, result, cond: id điều kiện }], done }
  let state;
  let pick = {}, warning = '';
  let onlyFixes = null;   // màn kết quả: chỉ hiện thẻ cần xem lại. null là chưa chọn, tự bật khi có câu sai hoặc sót
  // Khung nhìn mindmap: at là số thứ tự nhánh đang mở (null là toàn cảnh), cam là vị trí và độ phóng,
  // free là người chơi đang tự kéo hoặc phóng nên không căn lại.
  let at = null, cam = null, free = false, tall = '';

  const save = () => SkillLab.save(state);
  const cond = id => level.conditions.find(c => c.id === id);
  const card = id => level.cards.find(c => c.id === id);
  const needed = () => level.conditions.filter(c => c.need);
  const line = s => `${s.action} ${s.result} ${cond(s.cond).text}`;
  const model = c => `${c.actions[0]} ${c.result} ${c.text}`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Người chơi có thể đã đặt thẻ vào đối tượng khác cũng được chấp nhận ở ải Mindmap: theo chỗ họ đặt.
  const objectOf = c => { const p = (found.find(n => n.id === c.id) || {}).place; return level.objects.includes(p) ? p : c.object; };

  /* ---------- Chấm ---------- */
  function gradeOne(s) {
    const c = cond(s.cond);
    if (!c.actions || !c.actions.includes(s.action)) return 'none';
    if (s.result !== c.result) return 'wrong';
    return c.need ? 'ok' : 'also';
  }
  function gradeNeed(c) {
    const marks = state.list.filter(s => s.cond === c.id).map(gradeOne);
    return marks.includes('ok') ? 'ok' : marks.includes('wrong') ? 'wrong' : 'miss';
  }
  const right = () => needed().filter(c => gradeNeed(c) === 'ok').length;

  function add() {
    if (!pick.action || !pick.result || !pick.cond) return;
    const same = state.list.find(s => s.action === pick.action && s.cond === pick.cond);
    if (same) {
      warning = same.result === pick.result ? 'Bạn đã có scenario này rồi.' : `Bạn đã viết "${line(same)}". Một tình huống chỉ có một kết quả, xóa câu cũ nếu muốn đổi.`;
      return render();
    }
    state.list.push({ action: pick.action, result: pick.result, cond: pick.cond });
    pick = { action: pick.action }; warning = '';
    save(); render();
  }
  function check() {
    if (state.done || !state.list.length) return;
    state.done = true; onlyFixes = null;
    save(); writeNotes();
    SkillLab.finish({ score: right(), maxScore: needed().length, passed: right() >= needed().length * DATA.passRate });
    render(); scrollTo(0, 0);
  }
  function restart() {
    state = { list: [], done: false }; pick = {}; warning = ''; at = null; free = false;
    save(); SkillLab.note(null); render(); scrollTo(0, 0);
  }
  function writeNotes() {
    SkillLab.note(needed().map(c => ({ id: c.id, group: 'Test scenario', text: model(c), quote: card(c.card).quote, place: objectOf(card(c.card)), mark: gradeNeed(c) })));
  }

  /* ---------- Vẽ ---------- */
  const LABELS = { 'Mục tiêu': 'goal', 'Đối tượng': 'object', 'Hành vi': 'act', 'Điều kiện': 'cond', 'Ràng buộc': 'rule' };
  let showLabels = false;
  // Requirement đầy đủ đã gắn nhãn: phần gốc từ ải 1 và phần bổ sung sau khi hỏi BA/PO. focus là id đoạn cần làm nổi.
  function paint(text, labels, focus) {
    let html = '', from = 0;
    labels.map(([id, label, quote]) => ({ id, label, quote, from: text.indexOf(quote) })).sort((a, b) => a.from - b.from).forEach(s => {
      html += text.slice(from, s.from) + `<span class="seg ${LABELS[s.label]} ${s.id === focus ? 'focus' : ''}" title="${s.label}">${s.quote}</span>`;
      from = s.from + s.quote.length;
    });
    return `<p class="req">${html}${text.slice(from)}</p>`;
  }
  function labelled(focus) {
    const { requirement, labels, more } = level, used = new Set([...labels, ...more.labels].map(x => x[1]));
    return `<details class="card given" data-labels ${showLabels ? 'open' : ''}><summary>Requirement đầy đủ, đã gắn nhãn</summary>${paint(requirement, labels, focus)}
      <h3 class="more">Bổ sung sau khi hỏi BA/PO</h3>${paint(more.text, more.labels, focus)}
      <ul class="legend" aria-label="Chú thích màu">${Object.keys(LABELS).filter(l => used.has(l)).map(l => `<li class="${LABELS[l]}">${l}</li>`).join('')}</ul></details>`;
  }
  root.addEventListener('toggle', ev => { if (ev.target.matches('[data-labels]')) showLabels = ev.target.open; }, true);
  function render() {
    const old = root.querySelector('.mine'), top = old ? old.scrollTop : 0, count = old ? old.children.length : 0;
    root.innerHTML = state.done ? viewResult() : viewWork();
    look();
    // Giữ chỗ đang cuộn trong danh sách, vừa thêm câu mới thì về đầu, vì câu mới nhất nằm trên cùng.
    const list = root.querySelector('.mine');
    if (list) list.scrollTop = list.children.length > count ? 0 : top;
  }
  const chip = (key, value, text) => {
    const used = key === 'cond' && state.list.some(s => s.cond === value);
    return `<button class="chip" data-key="${key}" data-value="${value}" aria-pressed="${pick[key] === value}">${text}${used ? ' <small>✓ đã dùng</small>' : ''}</button>`;
  };

  // Các nhánh theo thứ tự trên mindmap. Nhánh cuối là các điều kiện không thuộc thẻ nào.
  function branches() {
    const list = level.objects.map(name => ({ name, cards: level.cards.filter(c => objectOf(c) === name), acts: level.behaviors.filter(b => objectOf(b) === name) }));
    const loose = level.conditions.filter(c => !c.card);
    return loose.length ? [...list, { name: 'Khác', cards: [], acts: [], loose }] : list;
  }
  const written = c => state.list.filter(s => cond(s.cond).card === c.id).length;

  function viewMap() {
    const all = branches();
    const node = (b, i) => {
      const open = at === i;
      const cards = b.cards.map(c => { const n = written(c); return `<li class="from ${c.label === 'Điều kiện' ? 'cond' : 'rule'}">
        <p><small>${c.label}<span>${n ? `✓ ${n} scenario` : 'Chưa có scenario'}</span></small><b>${c.text}</b></p>
        ${open ? `<div class="row">${level.conditions.filter(x => x.card === c.id).map(x => chip('cond', x.id, x.text)).join('')}</div>` : ''}</li>`; }).join('');
      return `<li class="${b.loose ? 'loose' : ''}"><section class="node ${open ? 'open' : ''}" data-branch="${i}">
        <h3>${open ? esc(b.name) : `<button data-act="zoom" data-i="${i}" ${at === null ? '' : 'tabindex="-1"'}>${esc(b.name)}</button>`}</h3>
        ${b.acts.length ? `<ul class="cards">${b.acts.map(x => `<li class="from act"><p><small>Hành vi</small><b>${x.text}</b></p></li>`).join('')}</ul>` : ''}
        ${cards ? `<ul class="cards">${cards}</ul>` : ''}
        ${b.loose ? (open ? `<div class="row">${b.loose.map(c => chip('cond', c.id, c.text)).join('')}</div>` : '<p class="hint">Tình huống không gắn với thẻ nào</p>') : ''}
      </section></li>`;
    };
    return `
      <nav class="tabs" aria-label="Các nhánh mindmap"><button data-act="zoom" data-i="all" aria-pressed="${at === null}">Toàn cảnh</button>
        ${all.map((b, i) => `<button data-act="zoom" data-i="${i}" aria-pressed="${at === i}">${esc(b.name)}</button>`).join('')}
        <span class="tools"><button data-act="scale" data-i="out" aria-label="Thu nhỏ">−</button><button data-act="scale" data-i="in" aria-label="Phóng to">+</button></span></nav>
      <div class="board ${free ? 'free' : ''}"><div class="plane"><div class="root"><b>${level.title}</b><span>Mục tiêu: ${level.goal}</span></div>
        <ul class="branches">${all.map(node).join('')}</ul></div></div>`;
  }

  function viewWork() {
    const ready = pick.action && pick.result && pick.cond;
    return `
      <header><h1>Viết test scenario</h1><p>Đi từng nhánh trên mindmap: mỗi thẻ <b>điều kiện</b>, <b>ràng buộc</b> cần ít nhất một scenario. Ví dụ một câu của tính năng khác: <b>Đặt hàng</b> + <b>thất bại</b> + <b>khi giỏ hàng trống</b>.</p></header>
      ${labelled(pick.cond && cond(pick.cond).card)}
      <div class="cols">
        <section class="card">
          <div><h2>1. Chọn điều kiện trên mindmap</h2><p class="hint">Đây là mindmap ở ải 2, thẻ xếp sai đã được chuyển về đúng chỗ. Bấm vào một nhánh để phóng to, kéo nền để di chuyển. Điều kiện không nhắc tới trong câu thì coi như đã đạt.</p></div>
          ${viewMap()}
        </section>
        <aside class="side work"><section class="card">
          <div><h2>2. Hành động</h2><div class="row">${level.actions.map(a => chip('action', a, a)).join('')}</div></div>
          <div><h2>3. Kết quả</h2><div class="row">${level.results.map(r => chip('result', r, r)).join('')}</div></div>
          <div class="build"><p class="${ready ? '' : 'draft'}" aria-live="polite">${pick.action || '[Hành động]'} ${pick.result || '[kết quả]'} ${pick.cond ? cond(pick.cond).text : '[khi điều kiện]'}</p>
            <button class="btn" data-act="add" ${ready ? '' : 'disabled'}>Thêm</button></div>${warning ? `<p class="warning" role="alert">${warning}</p>` : ''}</section>
          <section class="card"><div class="head"><h2>Đã viết (${state.list.length})</h2><button class="btn" data-act="check" ${state.list.length ? '' : 'disabled'}>Kiểm tra</button></div>
          ${state.list.length ? `<ol class="mine" tabindex="0" aria-label="Các scenario đã viết">${state.list.map((s, i) => `<li><span>${line(s)}</span><button class="x" data-act="remove" data-i="${i}" aria-label="Xóa: ${line(s)}">✕</button></li>`).reverse().join('')}</ol>` : '<p class="hint">Chưa có câu nào. Ghép đủ ba phần rồi bấm Thêm.</p>'}</section></aside>
      </div>`;
  }

  /* ---------- Khung nhìn mindmap ---------- */
  const put = (plane, c) => { plane.style.transform = `translate(${c.x}px,${c.y}px) scale(${c.k})`; };
  // Đưa khung nhìn tới nhánh đang mở hoặc toàn cảnh, trượt từ vị trí cũ sang.
  function look() {
    const board = root.querySelector('.board');
    if (!board) { cam = null; return; }
    const plane = board.firstElementChild, W = board.clientWidth;
    plane.style.setProperty('--w', Math.min(780, W - 24) + 'px');
    board.style.height = '';
    if (free && cam) { if (tall) board.style.height = tall; return put(plane, cam); }
    const old = cam, home = plane.getBoundingClientRect();
    const box = (at === null ? plane : plane.querySelector('.node.open')).getBoundingClientRect();
    // Màn hình hẹp: khung cao theo nhánh đang mở, để chữ không bị thu nhỏ.
    tall = at !== null && W < 560 ? `${box.height * (W - 24) / box.width + 24}px` : '';
    board.style.height = tall;
    const H = board.clientHeight;
    const k = Math.min((W - 24) / box.width, (H - 24) / box.height, at === null ? 1 : 1.15);
    cam = { k, x: W / 2 - (box.left - home.left + box.width / 2) * k, y: H / 2 - (box.top - home.top + box.height / 2) * k };
    if (old) { put(plane, old); plane.getBoundingClientRect(); plane.classList.add('move'); }
    put(plane, cam);
  }
  function zoomBy(f, x, y) {
    const board = root.querySelector('.board'), k = Math.min(2, Math.max(0.3, cam.k * f)), r = k / cam.k;
    cam = { k, x: x - (x - cam.x) * r, y: y - (y - cam.y) * r };
    hold(board); put(board.firstElementChild, cam);
  }
  function hold(board) { free = true; board.classList.add('free'); board.firstElementChild.classList.remove('move'); }
  function zoomTo(i) { at = i; free = false; render(); }

  let drag = null, dragged = false;
  root.addEventListener('pointerdown', ev => {
    dragged = false;
    const board = ev.target.closest('.board');
    // Cảm ứng: vuốt dọc để cuộn trang, chỉ kéo được mindmap sau khi đã tự phóng to.
    if (board && ev.button === 0 && (ev.pointerType === 'mouse' || free)) drag = { board, x: ev.clientX, y: ev.clientY, cam };
  });
  addEventListener('pointermove', ev => {
    if (!drag) return;
    const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
    if (!dragged && Math.hypot(dx, dy) < 6) return;
    dragged = true; hold(drag.board);
    cam = { k: drag.cam.k, x: drag.cam.x + dx, y: drag.cam.y + dy };
    put(drag.board.firstElementChild, cam);
  });
  ['pointerup', 'pointercancel'].forEach(t => addEventListener(t, () => { drag = null; }));
  root.addEventListener('wheel', ev => {
    const board = ev.target.closest('.board');
    if (!board || !ev.ctrlKey) return;
    ev.preventDefault();
    const b = board.getBoundingClientRect();
    zoomBy(ev.deltaY < 0 ? 1.1 : 1 / 1.1, ev.clientX - b.left, ev.clientY - b.top);
  }, { passive: false });
  addEventListener('resize', () => { if (level && !state.done) { free = false; cam = null; look(); } });

  function viewResult() {
    const n = right(), all = needed().length, need = Math.ceil(all * DATA.passRate), pass = n >= need;
    const tags = { ok: '✓ Đúng', wrong: '✗ Sai kết quả', miss: '○ Bỏ sót' };
    // Nhắc lại nếu ý này cũng bị bỏ sót hoặc sai nhãn từ ải 1.
    const slip = c => { const m = (found.find(x => x.id === c.id) || {}).mark; return m === 'miss' ? 'Bạn cũng bỏ sót đoạn này ở ải Gắn nhãn' : m === 'wrong' ? 'Bạn cũng gắn sai đoạn này ở ải Gắn nhãn' : ''; };
    const groups = level.cards.map(c => {
      const list = needed().filter(x => x.card === c.id).map(x => ({ ...x, mark: gradeNeed(x) }));
      return { ...c, place: objectOf(c), list, ok: list.filter(x => x.mark === 'ok').length };
    }).filter(g => g.list.length);
    const fixes = groups.filter(g => g.ok < g.list.length), only = onlyFixes === null ? fixes.length > 0 : onlyFixes;
    const shown = only ? fixes : groups;
    const count = mark => groups.reduce((t, g) => t + g.list.filter(x => x.mark === mark).length, 0);
    // Câu sai kết quả: gạch kết quả người chơi đã chọn, rồi tới kết quả đúng.
    const text = x => { const s = x.mark === 'wrong' && state.list.find(y => y.cond === x.id && gradeOne(y) === 'wrong'); return s ? `${s.action} <s>${s.result}</s> <em>${x.result}</em> ${x.text}` : model(x); };
    // Nguồn của thẻ, nằm ngay dưới tên thẻ. Đoạn requirement trùng y tên thẻ thì không nhắc lại.
    const source = g => [g.quote.toLowerCase() === g.text.toLowerCase() ? '' : `Trong requirement: "${g.quote}"`, slip(g)].filter(Boolean).join('. ');
    const group = g => { const full = g.ok === g.list.length; return `<details class="group" ${full ? '' : 'open'}>
      <summary><span><small>${g.label}</small><b>${g.text}</b>${!full && source(g) ? `<small class="src">${source(g)}</small>` : ''}</span><span class="tally">Đúng ${g.ok}/${g.list.length}</span></summary>
      <ul class="answers">${g.list.map(x => `<li class="${x.mark}"><div><b>${text(x)}</b><span class="mark">${tags[x.mark]}</span></div>${x.mark === 'ok' ? '' : `<p>${x.why}</p>`}</li>`).join('')}</ul></details>`; };
    const branch = name => { const mine = groups.filter(g => g.place === name), now = shown.filter(g => g.place === name);
      return now.length ? `<section class="branch"><h3>${esc(name)}<span>Đúng ${mine.reduce((t, g) => t + g.ok, 0)}/${mine.reduce((t, g) => t + g.list.length, 0)}</span></h3>${now.map(group).join('')}</section>` : ''; };
    const others = state.list.filter(s => ['also', 'none'].includes(gradeOne(s)));
    const view = (on, text) => `<button data-act="only" data-i="${on ? 1 : ''}" aria-pressed="${only === on}">${text}</button>`;
    return `
      <header><h1>Kết quả viết scenario</h1><p>So với bộ scenario mẫu, xếp theo mindmap. Mỗi thẻ ghi bạn viết đúng được mấy câu, bấm vào thẻ để xem từng câu.</p></header>
      <div class="cols">
        <section class="card"><div class="head"><h2>Bộ scenario theo mindmap</h2>${fixes.length ? `<div class="views" role="group" aria-label="Lọc thẻ">${view(true, `Cần xem lại (${fixes.length} thẻ)`)}${view(false, `Tất cả (${groups.length} thẻ)`)}</div>` : ''}</div>
          <ul class="key" aria-label="Chú thích màu">${['ok', 'wrong', 'miss'].map(m => `<li class="${m}">${tags[m]}: ${count(m)} câu</li>`).join('')}</ul>
          ${level.objects.map(branch).join('')}</section>
        <aside class="side summary"><section class="card">
          <div class="score ${pass ? 'good' : ''}"><p>Kết quả</p><strong>${n}/${all} scenario đúng</strong>
            <p>${pass ? 'Đạt rồi, bạn có chìa Kịch bản. Muốn luyện thêm thì thử Chợ cá và Trùm Review trên bản đồ.' : `Cần đúng ít nhất ${need} scenario để lấy chìa khóa. Xem lại rồi thử lần nữa nhé.`}</p></div>
          <div class="row"><button class="btn line" data-act="restart">Làm lại từ đầu</button><button class="btn" data-act="exit">Về bản đồ</button></div></section>
          ${others.length ? `<details class="card more"><summary>Câu ngoài bộ mẫu (${others.length})</summary><p class="hint">Không cộng, không trừ điểm.</p><ul class="answers">${others.map(s => { const also = gradeOne(s) === 'also', c = cond(s.cond);
            return `<li class="${also ? 'ok' : 'none'}"><div><b>${line(s)}</b><span class="mark">${also ? '✓ Đúng, không bắt buộc' : '○ Cần xem lại'}</span></div><p>${also || !c.actions ? c.why : 'Hành động này không đi với điều kiện đó.'}</p></li>`; }).join('')}</ul></details>` : ''}</aside>
      </div>`;
  }

  root.addEventListener('click', ev => {
    if (dragged) { dragged = false; return; }
    const btn = ev.target.closest('button');
    if (!btn) {
      const node = ev.target.closest('.node:not(.open)');
      if (node) zoomTo(Number(node.dataset.branch));
      return;
    }
    const { act, key, value, i } = btn.dataset;
    if (key) {
      pick[key] = pick[key] === value ? null : value; warning = '';
      render();
      root.querySelector(`[data-key="${key}"][data-value="${value}"]`).focus({ preventScroll: true });
    }
    if (act === 'zoom') {
      zoomTo(i === 'all' ? null : Number(i));
      root.querySelector(`.tabs [data-i="${i}"]`).focus({ preventScroll: true });
    }
    if (act === 'scale') { const b = root.querySelector('.board'); zoomBy(i === 'in' ? 1.25 : 0.8, b.clientWidth / 2, b.clientHeight / 2); }
    if (act === 'add') add();
    if (act === 'remove') { state.list.splice(Number(i), 1); warning = ''; save(); render(); }
    if (act === 'check') check();
    if (act === 'only') { onlyFixes = !!i; render(); root.querySelector('.views [aria-pressed=true]').focus(); }
    if (act === 'restart') restart();
    if (act === 'exit') SkillLab.exit();
  });

  // Để cuối file: khi mở riêng game, ready gọi hàm này ngay lập tức.
  SkillLab.ready(({ save: saved, lesson, notes }) => {
    level = DATA.levels.find(l => l.id === lesson) || DATA.levels[0];
    found = notes || [];
    const ok = saved && Array.isArray(saved.list) && saved.list.every(s => cond(s.cond) && level.actions.includes(s.action) && level.results.includes(s.result));
    state = ok ? saved : { list: [], done: false };
    render();
    if (state.done) writeNotes();
  });
})();
