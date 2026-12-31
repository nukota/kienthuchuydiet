// Luật chơi của Vẽ mindmap. Nội dung đề nằm ở topics/<đề>/, ngưỡng đạt ở data.js, mô tả luật ở README.md.
(function () {
  'use strict';
  const root = document.getElementById('game');
  let level;
  // state = { places: { id thẻ: id object }, order: [id thẻ], done }
  let state;
  let picked = null;
  let showKey = false;   // màn kết quả: đang xem mindmap đúng thay vì bài của người chơi

  const save = () => SkillLab.save(state);
  const card = id => level.cards.find(c => c.id === id);
  const waiting = () => state.order.filter(id => !state.places[id]).map(card);
  const fits = (c, objectId) => c.object === objectId || (c.also || []).includes(objectId);
  const right = () => level.cards.filter(c => fits(c, state.places[c.id])).length;
  // Nhánh đúng của thẻ: giữ chỗ người chơi đặt nếu được chấp nhận, không thì lấy đáp án chính.
  const homeOf = c => (fits(c, state.places[c.id]) ? state.places[c.id] : c.object);
  const nameOf = id => level.objects.find(o => o.id === id).name;

  // Ghép phần chung của đề với đáp án riêng của ải. Nhãn và đoạn nguyên văn của thẻ lấy từ requirement đã gắn nhãn.
  function load(topic, content) {
    const { goal, objects, cards } = topic.mindmap, sources = [...topic.labels, ...topic.more.labels];
    level = { title: topic.title, requirement: topic.requirement.join(' '), labels: topic.labels, more: topic.more, goal, objects,
      cards: cards.map(c => { const [, label, quote] = sources.find(s => s[0] === c.id); return { ...c, label, quote, ...content.cards[c.id] }; }) };
  }

  function fresh() {
    const order = level.cards.map(c => c.id);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    return { places: {}, order, done: false };
  }

  /* ---------- Vẽ ---------- */
  const LABELS = { 'Mục tiêu': 'goal', 'Đối tượng': 'object', 'Hành vi người dùng': 'act', 'Hành vi hệ thống': 'sys', 'Điều kiện': 'cond', 'Ràng buộc': 'rule' };
  let showLabels = true;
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

  const homes = c => [c.object, ...(c.also || [])].map(nameOf);
  // Lúc xếp, thẻ mang màu của nhãn. Khi đã chấm, màu chỉ còn nói đúng hay sai, lý do hiện khi rê chuột, bấm hoặc Tab vào thẻ.
  function chip(c) {
    if (!state.done) return `<li class="chip ${LABELS[c.label]}"><div><span><small>${c.label}</small>${c.text}</span><button class="x" data-act="back" data-id="${c.id}" aria-label="Lấy lại thẻ ${c.text}">✕</button></div></li>`;
    const wrong = !fits(c, state.places[c.id]);
    const note = !wrong ? '' : showKey ? `<p>Chuyển từ ${nameOf(state.places[c.id])}</p>` : `<p>Sai → ${homes(c).join(' hoặc ')}</p>`;
    return `<li class="chip mark ${!wrong ? 'right' : showKey ? 'moved' : 'bad'}" data-card="${c.id}" tabindex="0" aria-describedby="why-${c.id}"><div><span><small>${c.label}</small>${c.text}</span><b aria-hidden="true">${wrong && !showKey ? '✗' : '✓'}</b></div>${note}<p hidden id="why-${c.id}">${c.why}</p></li>`;
  }

  // Đổi giữa bài của người chơi và mindmap đúng: thẻ trượt từ chỗ cũ sang chỗ mới, thẻ sai nằm trên cùng để dễ theo dõi.
  function flip() {
    const spots = () => new Map([...root.querySelectorAll('[data-card]')].map(el => [el.dataset.card, el.getBoundingClientRect()]));
    const old = spots();
    showKey = !showKey;
    render();
    root.querySelector('[data-act=flip]').focus({ preventScroll: true });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.querySelectorAll('[data-card]').forEach(el => {
      const a = old.get(el.dataset.card), b = el.getBoundingClientRect(), wrong = !el.classList.contains('right');
      if (Math.hypot(a.left - b.left, a.top - b.top) < 1) return;
      const z = { position: 'relative', zIndex: wrong ? 2 : 1 };
      el.animate([{ ...z, transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { ...z, transform: 'none' }], { duration: wrong ? 900 : 500, easing: 'cubic-bezier(.4,0,.2,1)' });
    });
  }

  /* ---------- Ghi chú lý do ---------- */
  // Một ô ghi chú dùng chung: đi theo con trỏ, hoặc nằm ở góc thẻ khi chạm hay Tab. Sát mép thì lật sang phía còn chỗ.
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.setAttribute('aria-hidden', 'true');   // trình đọc màn hình đã đọc lý do qua aria-describedby của thẻ
  tip.innerHTML = '<div><p></p></div>';
  document.body.append(tip);
  let tipCard = null, lastInput = '';
  function hideTip() { tipCard = null; tip.classList.remove('on'); }
  function showTip(el, x, y, above) {
    const isNew = tipCard !== el;
    if (isNew) tip.querySelector('p').textContent = card(el.dataset.card).why;
    const w = tip.offsetWidth, hgt = tip.offsetHeight, gap = 14;
    const left = x + gap + w > innerWidth - 8, up = (above || y + gap + hgt > innerHeight - 8) && y - gap - hgt > 0;
    // Vừa hiện thì đặt thẳng vào chỗ, đang hiện thì trượt theo.
    tip.classList.toggle('jump', !tip.classList.contains('on'));
    tip.style.translate = `${Math.max(8, left ? x - gap - w : x + gap)}px ${up ? y - gap - hgt : y + gap}px`;
    if (isNew) { tip.classList.remove('on'); tip.getBoundingClientRect(); }
    tip.classList.add('on'); tipCard = el;
  }
  // Ghi chú nằm ở góc dưới của thẻ, hết chỗ thì lên góc trên, để không che tên thẻ.
  function atCard(el) {
    const r = el.getBoundingClientRect();
    tip.querySelector('p').textContent = card(el.dataset.card).why;
    const above = r.bottom + tip.offsetHeight > innerHeight;
    showTip(el, r.left + r.width * 0.6, above ? r.top + 14 : r.bottom - 22, above);
  }
  root.addEventListener('pointermove', ev => {
    if (ev.pointerType !== 'mouse') return;
    const el = ev.target.closest('[data-card]');
    if (el) showTip(el, ev.clientX, ev.clientY); else hideTip();
  });
  root.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') hideTip(); });
  addEventListener('pointerdown', ev => { lastInput = ev.pointerType; }, true);
  addEventListener('keydown', ev => { lastInput = 'key'; if (ev.key === 'Escape') hideTip(); }, true);
  root.addEventListener('focusin', ev => { if (lastInput !== 'mouse' && ev.target.matches('[data-card]')) atCard(ev.target); });
  root.addEventListener('focusout', hideTip);
  addEventListener('scroll', () => { if (!tipCard) return; if (tipCard === document.activeElement && lastInput !== 'mouse') atCard(tipCard); else hideTip(); }, { passive: true });

  function render() {
    hideTip();
    const list = root.querySelector('.tiles'), seenAt = list && [list.scrollLeft, list.scrollTop];
    const rest = waiting();
    const nodes = level.objects.map(o => {
      const inside = level.cards.filter(c => (state.done && showKey ? homeOf(c) : state.places[c.id]) === o.id);
      return `<li><section class="node ${picked ? 'target' : ''}" data-drop="${o.id}">
        <header><h2>${o.name}</h2></header>
        <ul class="chips">${inside.map(c => chip(c)).join('')}</ul>
        ${picked ? `<button class="btn line" data-act="place" data-id="${o.id}">Đặt vào đây</button>` : inside.length ? '' : `<p class="empty">${state.done ? 'Không có thẻ nào' : 'Chưa xếp thẻ nào vào đây'}</p>`}
      </section></li>`;
    }).join('');
    const map = `<section class="board"><div class="root"><b>${level.title}</b><span>Mục tiêu: ${level.goal}</span></div><ul class="branches">${nodes}</ul></section>`;
    root.innerHTML = state.done ? viewResult(map) : `
      <div class="head"><h1>Vẽ mindmap</h1><span>${rest.length ? `Còn ${rest.length} thẻ chưa xếp` : 'Đã xếp hết'}</span><button class="btn" data-act="check" ${rest.length ? 'disabled' : ''}>Kiểm tra</button></div>
      <header><p>Từ các đoạn đã gắn nhãn: <b>mục tiêu</b> nằm ở gốc, mỗi <b>đối tượng</b> là một nhánh. Việc của bạn là xếp các thẻ <b>hành vi người dùng</b>, <b>hành vi hệ thống</b>, <b>điều kiện</b> và <b>ràng buộc</b> vào đúng đối tượng mà nó nói tới.</p></header>
      ${labelled(picked)}
      <div class="cols">
        <aside class="card"><h2>Thẻ cần xếp (${rest.length})</h2>
          ${rest.length ? '<p class="hint">Chọn một thẻ rồi chọn đối tượng, hoặc kéo thẻ thả vào.</p>' : '<p class="hint">Đã xếp hết. Bạn vẫn đổi chỗ được trước khi kiểm tra.</p>'}
          <div class="tiles">${rest.map(c => `<button class="tile ${LABELS[c.label]}" draggable="true" data-act="pick" data-id="${c.id}" aria-pressed="${picked === c.id}"><small>${c.label}</small>${c.text}${picked === c.id ? `<q>${c.quote}</q>` : ''}</button>`).join('')}</div></aside>
        ${map}
      </div>`;
    // Danh sách thẻ cuộn riêng: vẽ lại thì giữ chỗ đang cuộn, thẻ vừa chọn dài ra thì kéo cho thấy trọn.
    const tiles = root.querySelector('.tiles');
    if (!tiles) return;
    if (seenAt) [tiles.scrollLeft, tiles.scrollTop] = seenAt;
    const on = tiles.querySelector('[aria-pressed=true]');
    if (on) {
      const a = tiles.getBoundingClientRect(), b = on.getBoundingClientRect();
      if (b.bottom > a.bottom) tiles.scrollTop += b.bottom - a.bottom + 6;
      if (b.right > a.right) tiles.scrollLeft += b.right - a.right + 6; else if (b.left < a.left) tiles.scrollLeft -= a.left - b.left + 6;
    }
  }

  function viewResult(map) {
    const n = right(), all = level.cards.length;
    return `
      <header class="score ${n >= all * DATA.passRate ? 'good' : ''}"><div><h1>Đúng ${n}/${all} thẻ</h1><p>${n === all ? 'Mindmap của bạn khớp với đáp án.' : 'Bấm "Xem mindmap đúng" để thấy các thẻ sai chuyển về đâu.'} ${n >= all * DATA.passRate ? `Ải Viết scenario sẽ dùng mindmap này.` : `Cần đúng ít nhất ${Math.ceil(all * DATA.passRate)} thẻ để lấy chìa khóa.`}</p></div>
        <div class="row"><button class="btn line" data-act="restart">Làm lại từ đầu</button><button class="btn" data-act="exit">Về bản đồ</button></div></header>
      <div class="view"><h2>${showKey ? 'Mindmap đúng' : 'Mindmap của bạn'}</h2><ul class="key"><li class="right">✓ ${showKey ? 'Bạn đã xếp đúng' : 'Đúng'}</li>${n < all ? showKey ? '<li class="moved">✓ Thẻ sai đã chuyển về đúng chỗ</li>' : '<li class="bad">✗ Sai chỗ</li>' : ''}</ul>
        ${n < all ? `<button class="btn" data-act="flip">${showKey ? 'Xem lại bài của bạn' : 'Xem mindmap đúng'}</button>` : ''}<p class="hint">Rê chuột hoặc bấm vào thẻ để xem lý do.</p></div>
      ${map}
      ${labelled()}`;
  }

  /* ---------- Luật ---------- */
  function place(id, objectId) {
    if (state.done || !card(id)) return;
    state.places[id] = objectId; picked = null;
    save(); render();
  }
  function check() {
    if (state.done || waiting().length) return;
    state.done = true; picked = null; showKey = false;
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
      ...level.cards.map(c => ({ id: c.id, place: nameOf(homeOf(c)) }))]);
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
    if (act === 'flip') flip();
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

  SkillLab.ready(({ save: saved, topic, content }) => {
    load(topic, content);
    const ok = saved && saved.places && Array.isArray(saved.order) && saved.order.length === level.cards.length && saved.order.every(card) &&
      Object.entries(saved.places).every(([c, o]) => card(c) && level.objects.some(x => x.id === o));
    state = ok ? saved : fresh();
    render();
    if (state.done) writeNotes();
  }, { topic: true });
})();
