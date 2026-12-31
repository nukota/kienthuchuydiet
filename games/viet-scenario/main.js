// Luật chơi của Viết test scenario. Nội dung đề nằm ở topics/<đề>/, ngưỡng đạt ở data.js, mô tả luật ở README.md.
(function () {
  'use strict';
  const root = document.getElementById('game');
  const box = document.getElementById('box');   // modal requirement và danh sách đã viết
  let level;
  let found = [];     // ghi chú của các ải trước, rỗng khi mở riêng game
  // state = { list: [{ action, result, cond: id điều kiện, text: điều kiện như người chơi đã ghép }], done }
  // pick = { action, result, card: id thẻ đang ghép, rel, val: hai mảnh đã chọn, cond: id điều kiện khi đã ghép đủ }
  let state;
  let pick = {}, warning = '';
  let onlyFixes = null;   // màn kết quả: chỉ hiện thẻ cần xem lại. null là chưa chọn, tự bật khi có câu sai hoặc sót
  // Khung nhìn mindmap: at là số thứ tự nhánh đang mở (null là toàn cảnh), cam là vị trí và độ phóng,
  // free là người chơi đang tự kéo hoặc phóng nên không căn lại.
  let at = 0, cam = null, free = false, tall = '';

  const save = () => SkillLab.save(state);
  const cond = id => level.conditions.find(c => c.id === id);
  const card = id => level.cards.find(c => c.id === id);
  const needed = () => level.conditions.filter(c => c.need);
  const line = s => `${s.action} ${s.result} ${s.text}`;
  const model = c => `${c.actions[0]} ${c.result} ${c.text}`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Người chơi có thể đã đặt thẻ vào đối tượng khác cũng được chấp nhận ở ải Mindmap: theo chỗ họ đặt.
  const objectOf = c => { const p = (found.find(n => n.id === c.id) || {}).place; return level.objects.includes(p) ? p : c.object; };

  // Ghép phần chung của đề với bộ scenario mẫu. Mindmap là đáp án đúng của ải 2: thẻ hành vi chỉ để xem, thẻ còn lại có mảnh để ghép điều kiện.
  function load(topic, content) {
    const { goal, objects, cards } = topic.mindmap, sources = [...topic.labels, ...topic.more.labels];
    const full = cards.map(c => { const [, label, quote] = sources.find(s => s[0] === c.id); return { ...c, label, quote, object: objects.find(o => o.id === c.object).name }; });
    const isAct = c => c.label.startsWith('Hành vi');   // Hành vi người dùng hoặc Hành vi hệ thống
    level = { title: topic.title, requirement: topic.requirement.join(' '), labels: topic.labels, more: topic.more, goal, objects: objects.map(o => o.name),
      behaviors: full.filter(isAct), cards: full.filter(c => !isAct(c)), ...content };
    // Cách ghép nào không có trong conditions thì thành một điều kiện requirement không nói tới, chỉ để nhận xét.
    const known = new Set(content.conditions.flatMap(c => c.forms.map(f => `${c.card}|${f}`)));
    const others = Object.entries(content.molds).flatMap(([card, m]) => m.rels.flatMap(r => m.vals.map(v => ({ id: `${card}|${r}|${v}`, card, forms: [`${r}|${v}`], text: `khi ${m.subject} ${r} ${v}`, why: m.other }))));
    level.conditions = [...content.conditions, ...others.filter(c => !known.has(c.id))];
  }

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
  const wrongs = () => state.list.filter(s => gradeOne(s) === 'wrong').length;
  const points = () => Math.max(0, right() - wrongs());   // mỗi câu sai kết quả trừ 1 điểm

  // Câu đã viết có cùng hành động và điều kiện với câu đang ghép.
  const twin = () => pick.action && pick.cond ? state.list.find(s => s.action === pick.action && s.cond === pick.cond) : undefined;

  function add() {
    if (!pick.action || !pick.result || !pick.cond) return;
    const same = twin();
    if (same) {
      warning = same.result === pick.result ? `Câu này trùng ý với "${line(same)}" bạn đã viết.` : `Bạn đã viết "${line(same)}", cùng một tình huống. Một tình huống chỉ có một kết quả, xóa câu cũ nếu muốn đổi.`;
      return render();
    }
    state.list.push({ action: pick.action, result: pick.result, cond: pick.cond, text: phrase() });
    pick = { action: pick.action }; warning = '';
    save(); render();
  }
  function check() {
    if (state.done || !state.list.length) return;
    state.done = true; onlyFixes = null;
    save(); writeNotes();
    SkillLab.finish({ score: points(), maxScore: needed().length, passed: points() >= needed().length * DATA.passRate });
    render(); scrollTo(0, 0);
  }
  function restart() {
    state = { list: [], done: false }; pick = {}; warning = ''; at = 0; free = false;
    save(); SkillLab.note(null); render(); scrollTo(0, 0);
  }
  function writeNotes() {
    SkillLab.note(needed().map(c => ({ id: c.id, group: 'Test scenario', text: model(c), quote: card(c.card).quote, place: objectOf(card(c.card)), mark: gradeNeed(c) })));
  }

  /* ---------- Vẽ ---------- */
  const LABELS = { 'Mục tiêu': 'goal', 'Đối tượng': 'object', 'Hành vi người dùng': 'act', 'Hành vi hệ thống': 'sys', 'Điều kiện': 'cond', 'Ràng buộc': 'rule' };
  // Requirement đầy đủ đã gắn nhãn: phần gốc từ ải 1 và phần bổ sung sau khi hỏi BA/PO. focus là id đoạn cần làm nổi.
  function paint(text, labels, focus) {
    let html = '', from = 0;
    labels.map(([id, label, quote]) => ({ id, label, quote, from: text.indexOf(quote) })).sort((a, b) => a.from - b.from).forEach(s => {
      html += text.slice(from, s.from) + `<span class="seg ${LABELS[s.label]} ${s.id === focus ? 'focus' : ''}" title="${s.label}">${s.quote}</span>`;
      from = s.from + s.quote.length;
    });
    return `<p class="req">${html}${text.slice(from)}</p>`;
  }
  function openRequirement() {
    const { requirement, labels, more } = level, used = new Set([...labels, ...more.labels].map(x => x[1]));
    const focus = pick.card;
    box.innerHTML = `${boxHead('Requirement đầy đủ, đã gắn nhãn')}
      <ul class="legend" aria-label="Chú thích màu">${Object.keys(LABELS).filter(l => used.has(l)).map(l => `<li class="${LABELS[l]}">${l}</li>`).join('')}</ul>
      <div class="scroll" tabindex="0">${paint(requirement, labels, focus)}<h3 class="extra">Bổ sung sau khi hỏi BA/PO</h3>${paint(more.text, more.labels, focus)}</div>`;
    box.className = 'reading';
    box.showModal();
    const seg = box.querySelector('.focus');
    if (seg) seg.scrollIntoView({ block: 'center' });
  }
  const boxHead = title => `<div class="head"><h2 id="box-title">${title}</h2><form method="dialog"><button class="btn line">Đóng</button></form></div>`;

  // Danh sách đã viết, gom theo mindmap. filter: 'all', 'empty' (thẻ chưa có câu nào) hoặc số thứ tự nhánh.
  function openList(filter) {
    const all = branches(), blank = level.cards.filter(c => !written(c)).length;
    const item = s => `<li><span>${s.action} <b>${s.result}</b> ${s.text}</span>${removeButton(s)}</li>`;
    const group = (list, c) => `<div class="group-of"><p class="from ${c.label === 'Điều kiện' ? 'cond' : 'rule'}"><b>${c.text}</b></p>
      ${list.length ? `<ul>${list.map(item).join('')}</ul>` : '<p class="hint">Chưa có scenario</p>'}</div>`;
    const section = b => {
      const cards = filter === 'empty' ? b.cards.filter(c => !written(c)) : b.cards;
      if (filter === 'empty' && !cards.length) return '';
      const count = b.cards.reduce((t, c) => t + written(c), 0);
      return `<section><h3>${esc(b.name)}<span>${count} câu</span></h3>${cards.map(c => group(state.list.filter(s => cond(s.cond).card === c.id), c)).join('')}</section>`;
    };
    const tab = (value, text) => `<button data-filter="${value}" aria-pressed="${filter === value}">${text}</button>`;
    const body = all.filter((b, i) => typeof filter === 'string' || filter === i).map(section).join('');
    box.innerHTML = `${boxHead(`Các scenario đã viết (${state.list.length})`)}
      <div class="tabs" role="group" aria-label="Lọc danh sách">${tab('all', 'Tất cả')}${tab('empty', `Thẻ chưa có scenario (${blank})`)}${all.map((b, i) => tab(i, esc(b.name))).join('')}</div>
      <div class="scroll groups ${filter === 'all' ? 'wide' : ''}" tabindex="0">${body || '<p class="hint">Thẻ nào cũng đã có scenario.</p>'}</div>`;
    box.className = 'listing';
    listFilter = filter;
    if (!box.open) box.showModal();
  }
  let listFilter = 'all';
  const removeButton = s => `<button class="x" data-act="remove" data-i="${state.list.indexOf(s)}" aria-label="Xóa: ${line(s)}">✕</button>`;
  function remove(i) { state.list.splice(i, 1); warning = ''; save(); render(); }
  box.addEventListener('click', ev => {
    const btn = ev.target.closest('button');
    if (!btn) return;
    const { filter, act, i } = btn.dataset;
    if (filter !== undefined) {
      openList(/^\d+$/.test(filter) ? Number(filter) : filter);
      box.querySelector(`[data-filter="${filter}"]`).focus();
    }
    if (act === 'remove') {
      const top = box.querySelector('.scroll').scrollTop;
      remove(Number(i)); openList(listFilter);
      const scroll = box.querySelector('.scroll');
      scroll.scrollTop = top; scroll.focus({ preventScroll: true });
    }
  });

  function render() {
    const old = root.querySelector('.mine'), top = old ? old.scrollTop : 0, count = old ? old.children.length : 0;
    // Các hàng cuộn ngang (chip, tên nhánh) giữ nguyên chỗ đang cuộn sau khi vẽ lại.
    const left = [...root.querySelectorAll('.strip')].map(e => e.scrollLeft);
    root.innerHTML = state.done ? viewResult() : viewWork();
    fitChips();
    root.querySelectorAll('.strip').forEach((e, i) => { e.scrollLeft = left[i] || 0; });
    look();
    // Giữ chỗ đang cuộn trong danh sách, vừa thêm câu mới thì về đầu, vì câu mới nhất nằm trên cùng.
    const list = root.querySelector('.mine');
    if (list) list.scrollTop = list.children.length > count ? 0 : top;
    // Đưa câu trùng vào tầm nhìn, chỉ cuộn trong danh sách, không cuộn trang.
    const same = list && list.querySelector('.twin');
    if (same) {
      const l = list.getBoundingClientRect(), r = same.getBoundingClientRect();
      if (r.top < l.top) list.scrollTop -= l.top - r.top + 8;
      else if (r.bottom > l.bottom) list.scrollTop += r.bottom - l.bottom + 8;
    }
  }
  const chip = (key, value) => `<button class="chip" data-key="${key}" data-value="${value}" aria-pressed="${pick[key] === value}">${value}</button>`;
  // Điều kiện đang ghép, mảnh chưa chọn hiện dấu ba chấm.
  const phrase = () => pick.card ? `khi ${level.molds[pick.card].subject} ${pick.rel || '…'} ${pick.val || '…'}` : '';
  // Khung ghép điều kiện của một thẻ trên mindmap.
  function viewMold(id) {
    const m = level.molds[id], mine = pick.card === id;
    const row = (key, name, list) => `<div class="row" role="group" aria-label="${name}">${list.map(x => `<button class="chip" data-card="${id}" data-key="${key}" data-value="${x}" aria-pressed="${mine && pick[key] === x}">${x}</button>`).join('')}</div>`;
    return `<div class="mold ${mine ? 'now' : ''}"><b>Khi ${m.subject}</b>${row('rel', 'Mảnh thứ nhất', m.rels)}${m.vals.length > 1 ? row('val', 'Mảnh thứ hai', m.vals) : `<b>${m.vals[0]}</b>`}</div>`;
  }
  // Mỗi lúc chỉ ghép một thẻ: chọn mảnh ở thẻ khác thì bỏ các mảnh đang chọn.
  function choosePiece(id, key, value) {
    const { vals } = level.molds[id];
    if (pick.card !== id) Object.assign(pick, { card: id, rel: null, val: null });
    pick[key] = pick[key] === value ? null : value;
    if (vals.length === 1) pick.val = pick.rel ? vals[0] : null;
    if (!pick.rel && !pick.val) pick.card = null;
    const made = pick.rel && pick.val && level.conditions.find(c => c.card === id && c.forms.includes(`${pick.rel}|${pick.val}`));
    pick.cond = made ? made.id : null;
  }

  // Các nhánh theo thứ tự trên mindmap.
  function branches() {
    return level.objects.map(name => ({ name, cards: level.cards.filter(c => objectOf(c) === name), acts: level.behaviors.filter(b => objectOf(b) === name) }));
  }
  const written = c => state.list.filter(s => cond(s.cond).card === c.id).length;

  function viewMap() {
    const all = branches();
    const node = (b, i) => {
      const open = at === i;
      const cards = b.cards.map(c => { const n = written(c); return `<li class="from ${c.label === 'Điều kiện' ? 'cond' : 'rule'}">
        <p><small>${c.label}<span>${n ? `✓ ${n} scenario` : 'Chưa có scenario'}</span></small><b>${c.text}</b></p>
        ${open ? `${viewMold(c.id)}` : ''}</li>`; }).join('');
      return `<li><section class="node ${open ? 'open' : ''}" data-branch="${i}">
        <h3>${open ? esc(b.name) : `<button data-act="zoom" data-i="${i}" ${at === null ? '' : 'tabindex="-1"'}>${esc(b.name)}</button>`}</h3>
        ${b.acts.length && open ? `<p class="hint">${b.acts.length} hành vi, không cần ghép điều kiện</p>` : b.acts.length ? `<ul class="cards">${b.acts.map(x => `<li class="from ${LABELS[x.label]}"><p><small>${x.label}</small><b>${x.text}</b></p></li>`).join('')}</ul>` : ''}
        ${cards ? `<ul class="cards">${cards}</ul>` : ''}
      </section></li>`;
    };
    return `
      <nav class="tabs" aria-label="Các nhánh mindmap"><span class="strip"><button data-act="zoom" data-i="all" aria-pressed="${at === null}">Toàn cảnh</button>
        ${all.map((b, i) => `<button data-act="zoom" data-i="${i}" aria-pressed="${at === i}">${esc(b.name)}</button>`).join('')}</span>
        <span class="tools"><button data-act="scale" data-i="out" aria-label="Thu nhỏ">−</button><button data-act="scale" data-i="in" aria-label="Phóng to">+</button></span></nav>
      <div class="board ${free ? 'free' : ''}"><div class="plane"><div class="root"><b>${level.title}</b><span>Mục tiêu: ${level.goal}</span></div>
        <ul class="branches">${all.map(node).join('')}</ul></div></div>`;
  }

  function viewWork() {
    const ready = pick.action && pick.result && pick.cond;
    const slot = (text, empty) => `<span class="slot ${text ? 'on' : ''}">${text || empty}</span>`;
    const choices = (title, key, list) => `<div class="pick"><h2>${title}</h2><div class="chips">
      <button class="arrow" data-act="slide" data-i="-1" aria-label="${title}: xem các lựa chọn trước">‹</button>
      <div class="strip"><div class="row">${list.map(x => chip(key, x)).join('')}</div></div>
      <button class="arrow" data-act="slide" data-i="1" aria-label="${title}: xem thêm lựa chọn">›</button></div></div>`;
    return `
      <header class="top"><div><h1>Viết test scenario</h1><p>Một thẻ có thể cần nhiều scenario, bạn tự nghĩ xem cần những trường hợp nào. Điều kiện không nhắc tới thì coi như đã đạt. Câu sai kết quả bị trừ 1 điểm.</p></div>
        <button class="btn line" data-act="requirement">Xem requirement</button></header>
      <div class="cols desk">
        <div class="left">
          <section class="card compose">
            ${choices('1. Hành động', 'action', level.actions)}
            ${choices('2. Kết quả', 'result', level.results)}
            <div class="build"><p aria-live="polite">${slot(pick.action, 'Hành động')} ${slot(pick.result, 'kết quả')} ${slot(phrase(), 'ghép điều kiện ở mindmap bên dưới')}</p>
              <button class="btn" data-act="add" ${ready ? '' : 'disabled'}>Thêm</button></div>${warning ? `<p class="warning" role="alert">${warning}</p>` : ''}</section>
          <section class="card map"><div class="head"><h2>3. Ghép điều kiện trên mindmap</h2><p class="hint">Bấm vào một nhánh để mở, kéo nền để di chuyển</p></div>
            ${viewMap()}</section>
        </div>
        <section class="card written"><div class="head"><h2>Đã viết (${state.list.length})</h2><button class="btn line" data-act="list" ${state.list.length ? '' : 'disabled'}>Mở rộng</button></div>
          ${state.list.length ? `<ol class="mine" tabindex="0" aria-label="Các scenario đã viết">${state.list.map(s => `<li class="${s === twin() ? 'twin' : ''}"><span>${s === twin() ? '<small>Trùng tình huống đang ghép</small>' : ''}${line(s)}</span>${removeButton(s)}</li>`).reverse().join('')}</ol>` : '<p class="hint mine">Chưa có câu nào. Ghép đủ ba phần rồi bấm Thêm.</p>'}
          <button class="btn" data-act="check" ${state.list.length ? '' : 'disabled'}>Kiểm tra</button></section>
      </div>`;
  }

  // Chip xuống tối đa 2 dòng. Nhiều hơn thì nới hàng chip rộng ra cho vừa 2 dòng rồi cuộn ngang.
  function fitChips() {
    root.querySelectorAll('.chips').forEach(chips => {
      const strip = chips.querySelector('.strip'), row = strip.firstElementChild, [prev, next] = chips.querySelectorAll('.arrow');
      chips.classList.remove('over'); row.style.width = '';
      const lines = () => new Set([...row.children].map(c => c.offsetTop)).size;
      if (lines() <= 2) return;
      chips.classList.add('over');
      let low = strip.clientWidth, high = [...row.children].reduce((t, c) => t + c.offsetWidth + 9, 0);
      while (high - low > 4) {
        const mid = (low + high) / 2;
        row.style.width = mid + 'px';
        if (lines() <= 2) high = mid; else low = mid;
      }
      row.style.width = Math.ceil(high) + 'px';
      const edges = () => { prev.disabled = strip.scrollLeft < 2; next.disabled = strip.scrollLeft + strip.clientWidth > strip.scrollWidth - 2; };
      strip.addEventListener('scroll', edges); edges();
    });
  }

  /* ---------- Khung nhìn mindmap ---------- */
  const put = (plane, c) => { plane.style.transform = `translate(${c.x}px,${c.y}px) scale(${c.k})`; };
  // Đưa khung nhìn tới nhánh đang mở hoặc toàn cảnh, trượt từ vị trí cũ sang.
  function look() {
    const board = root.querySelector('.board');
    if (!board) { cam = null; return; }
    const plane = board.firstElementChild, W = board.clientWidth;
    plane.classList.remove('move'); plane.style.transform = '';   // đo ở cỡ gốc
    plane.style.setProperty('--w', Math.min(780, W - 24) + 'px');
    board.style.height = '';
    if (free && cam) { if (tall) board.style.height = tall; board.classList.add('free'); return put(plane, cam); }
    const old = cam, home = plane.getBoundingClientRect();
    const view = (at === null ? plane : plane.querySelector('.node.open')).getBoundingClientRect();
    // Màn hình hẹp: khung cao theo nhánh đang mở, để chữ không bị thu nhỏ.
    tall = at !== null && W < 560 ? `${view.height * (W - 24) / view.width + 24}px` : '';
    board.style.height = tall;
    const H = board.clientHeight, fit = Math.min((W - 24) / view.width, (H - 24) / view.height, at === null ? 1 : 1.15);
    // Nhánh đang mở không thu nhỏ quá mức đọc được. Nhánh cao hơn khung thì canh từ đầu nhánh, phần dưới kéo để xem.
    const k = at === null ? fit : Math.max(fit, Math.min(0.85, (W - 24) / view.width)), cut = view.height * k > H - 23;
    board.classList.toggle('cut', cut);
    cam = { k, x: W / 2 - (view.left - home.left + view.width / 2) * k, y: cut ? 12 - (view.top - home.top) * k : H / 2 - (view.top - home.top + view.height / 2) * k };
    if (old) { put(plane, old); plane.getBoundingClientRect(); plane.classList.add('move'); }
    put(plane, cam);
  }
  function zoomBy(f, x, y) {
    const board = root.querySelector('.board'), k = Math.min(2, Math.max(0.3, cam.k * f)), r = k / cam.k;
    cam = { k, x: x - (x - cam.x) * r, y: y - (y - cam.y) * r };
    hold(board); put(board.firstElementChild, cam);
  }
  function hold(board) { free = true; board.classList.add('free'); board.firstElementChild.classList.remove('move'); }
  function shift(board, dy) { hold(board); cam = { ...cam, y: cam.y - dy }; put(board.firstElementChild, cam); }
  // Dùng bàn phím tới một điều kiện đang bị khuất thì đưa nó vào khung.
  root.addEventListener('focusin', ev => {
    const board = ev.target.matches('.chip') && ev.target.closest('.board');
    if (!board) return;
    const b = board.getBoundingClientRect(), c = ev.target.getBoundingClientRect();
    if (c.bottom > b.bottom) shift(board, c.bottom - b.bottom + 12);
    else if (c.top < b.top) shift(board, c.top - b.top - 12);
  });
  function zoomTo(i) { at = i; free = false; render(); }

  let drag = null, dragged = false;
  root.addEventListener('pointerdown', ev => {
    dragged = false;
    const board = ev.target.closest('.board');
    // Cảm ứng: vuốt dọc để cuộn trang, chỉ kéo được mindmap sau khi đã tự phóng to.
    if (board && ev.button === 0 && (ev.pointerType === 'mouse' || free || board.matches('.cut'))) drag = { board, x: ev.clientX, y: ev.clientY, cam };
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
    if (!board) return;
    const b = board.getBoundingClientRect();
    if (!ev.ctrlKey) {
      // Nhánh dài hơn khung: lăn chuột xem tiếp nhánh, tới mép thì trang cuộn như thường.
      const n = board.matches('.cut') && board.querySelector('.node.open').getBoundingClientRect();
      const dy = !n ? 0 : ev.deltaY > 0 ? Math.min(ev.deltaY, n.bottom - b.bottom + 12) : Math.max(ev.deltaY, n.top - b.top - 12);
      if (dy * ev.deltaY > 0) { ev.preventDefault(); shift(board, dy); }
      return;
    }
    ev.preventDefault();
    zoomBy(ev.deltaY < 0 ? 1.1 : 1 / 1.1, ev.clientX - b.left, ev.clientY - b.top);
  }, { passive: false });
  function refit() { if (level && !state.done) { fitChips(); look(); } }
  addEventListener('resize', () => { free = false; cam = null; refit(); });
  document.fonts.addEventListener('loadingdone', refit);   // chữ đổi bề rộng khi font nạp xong

  function viewResult() {
    const n = points(), lost = wrongs(), all = needed().length, need = Math.ceil(all * DATA.passRate), pass = n >= need;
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
    const text = x => { const s = x.mark === 'wrong' && state.list.find(y => y.cond === x.id && gradeOne(y) === 'wrong'); return s ? `${s.action} <s>${s.result}</s> <em>${x.result}</em> ${s.text}` : model(x); };
    // Nguồn của thẻ, nằm ngay dưới tên thẻ. Đoạn requirement trùng y tên thẻ thì không nhắc lại.
    const source = g => [g.quote.toLowerCase() === g.text.toLowerCase() ? '' : `Trong requirement: "${g.quote}"`, slip(g)].filter(Boolean).join('. ');
    const group = g => { const full = g.ok === g.list.length; return `<details class="group" ${full ? '' : 'open'}>
      <summary><span><small>${g.label}</small><b>${g.text}</b>${!full && source(g) ? `<small class="src">${source(g)}</small>` : ''}</span><span class="tally">Đúng ${g.ok}/${g.list.length}</span></summary>
      <ul class="answers">${g.list.map(x => `<li class="${x.mark}"><div><b>${text(x)}</b><span class="mark">${tags[x.mark]}</span></div>${x.mark === 'ok' ? '' : `<p>${x.why}</p>`}</li>`).join('')}</ul></details>`; };
    const branch = name => { const mine = groups.filter(g => g.place === name), now = shown.filter(g => g.place === name);
      return now.length ? `<section class="branch"><h3>${esc(name)}<span>Đúng ${mine.reduce((t, g) => t + g.ok, 0)}/${mine.reduce((t, g) => t + g.list.length, 0)}</span></h3>${now.map(group).join('')}</section>` : ''; };
    const others = state.list.filter(s => !cond(s.cond).need || gradeOne(s) === 'none');
    const view = (on, text) => `<button data-act="only" data-i="${on ? 1 : ''}" aria-pressed="${only === on}">${text}</button>`;
    return `
      <header><h1>Kết quả viết scenario</h1><p>So với bộ scenario mẫu, xếp theo mindmap. Mỗi thẻ ghi bạn viết đúng được mấy câu, bấm vào thẻ để xem từng câu.</p></header>
      <div class="cols">
        <section class="card"><div class="head"><h2>Bộ scenario theo mindmap</h2>${fixes.length ? `<div class="views" role="group" aria-label="Lọc thẻ">${view(true, `Cần xem lại (${fixes.length} thẻ)`)}${view(false, `Tất cả (${groups.length} thẻ)`)}</div>` : ''}</div>
          <ul class="key" aria-label="Chú thích màu">${['ok', 'wrong', 'miss'].map(m => `<li class="${m}">${tags[m]}: ${count(m)} câu</li>`).join('')}</ul>
          ${level.objects.map(branch).join('')}</section>
        <aside class="side summary"><section class="card">
          <div class="score ${pass ? 'good' : ''}"><p>Kết quả</p><strong>${n}/${all} điểm</strong><p>Đúng ${right()} câu${lost ? `, trừ ${lost} câu sai kết quả` : ''}</p>
            <p>${pass ? 'Đạt rồi, bạn có chìa Kịch bản. Muốn luyện thêm thì thử Chợ cá và Trùm Review trên bản đồ.' : `Cần ít nhất ${need} điểm để lấy chìa khóa. Xem lại rồi thử lần nữa nhé.`}</p></div>
          <div class="row"><button class="btn line" data-act="restart">Làm lại từ đầu</button><button class="btn" data-act="exit">Về bản đồ</button></div></section>
          ${others.length ? `<details class="card more"><summary>Câu ngoài bộ mẫu (${others.length})</summary><p class="hint">Không được cộng điểm, sai kết quả thì vẫn bị trừ.</p><ul class="answers">${others.map(s => { const g = gradeOne(s), c = cond(s.cond), [look, tag] = { also: ['ok', '✓ Đúng, không bắt buộc'], wrong: ['wrong', '✗ Sai kết quả'], none: ['none', '○ Cần xem lại'] }[g];
            return `<li class="${look}"><div><b>${line(s)}</b><span class="mark">${tag}</span></div><p>${g !== 'none' || !c.actions ? c.why : 'Hành động này không đi với điều kiện đó.'}</p></li>`; }).join('')}</ul></details>` : ''}</aside>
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
      const own = btn.dataset.card;
      if (own) choosePiece(own, key, value); else pick[key] = pick[key] === value ? null : value;
      warning = '';
      render();
      root.querySelector(`${own ? `[data-card="${own}"]` : ''}[data-key="${key}"][data-value="${value}"]`).focus({ preventScroll: true });
    }
    if (act === 'zoom') {
      zoomTo(i === 'all' ? null : Number(i));
      root.querySelector(`.tabs [data-i="${i}"]`).focus({ preventScroll: true });
    }
    if (act === 'scale') { const b = root.querySelector('.board'); zoomBy(i === 'in' ? 1.25 : 0.8, b.clientWidth / 2, b.clientHeight / 2); }
    if (act === 'add') add();
    if (act === 'remove') remove(Number(i));
    if (act === 'requirement') openRequirement();
    if (act === 'list') openList('all');
    if (act === 'slide') { const strip = btn.parentElement.querySelector('.strip'); strip.scrollBy({ left: i * strip.clientWidth * 0.8, behavior: 'smooth' }); }
    if (act === 'check') check();
    if (act === 'only') { onlyFixes = !!i; render(); root.querySelector('.views [aria-pressed=true]').focus(); }
    if (act === 'restart') restart();
    if (act === 'exit') SkillLab.exit();
  });

  SkillLab.ready(({ save: saved, topic, content, notes }) => {
    load(topic, content);
    found = notes || [];
    // Bài lưu trước khi có mảnh ghép: chưa có text, và có thể chứa câu nay không còn ghép được.
    if (saved && Array.isArray(saved.list)) saved.list = saved.list.filter(s => cond(s.cond)).map(s => ({ ...s, text: s.text || cond(s.cond).text }));
    const ok = saved && Array.isArray(saved.list) && saved.list.every(s => level.actions.includes(s.action) && level.results.includes(s.result));
    state = ok ? saved : { list: [], done: false };
    render();
    if (state.done) writeNotes();
  }, { topic: true });
})();
