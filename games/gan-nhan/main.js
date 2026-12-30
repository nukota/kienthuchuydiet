// Luật chơi của Gắn nhãn requirement. Nội dung bài nằm ở data.js, mô tả luật ở README.md.
(function () {
  'use strict';
  const root = document.getElementById('game');
  let level, words, answers;
  // state = { marks: [tên nhãn hoặc null, mỗi từ một ô], done }
  let state;
  // Chưa lưu: nhãn đang cầm, từ đầu đã bấm, đoạn đang mở để sửa, chữ nhắc.
  let label = DATA.labels[0].name, anchor = null, edit = null, warning = '';
  let spotted = null;       // màn kết quả: id đoạn đang làm nổi
  let bySentence = false;   // màn kết quả: xem requirement theo từng câu thay vì đoạn văn

  const styleOf = name => DATA.labels.find(l => l.name === name);
  const colors = name => `--b:${styleOf(name).bg};--k:${styleOf(name).ink}`;
  const bare = w => w.toLowerCase().replace(/^["“(]+|[.,;:!?"”)]+$/g, '');
  const endsLine = w => /[.!?]$/.test(w);
  const save = () => SkillLab.save(state);

  function load(id) {
    level = DATA.levels.find(l => l.id === id) || DATA.levels[0];
    words = level.requirement.split(/\s+/);
    answers = level.answers.map(a => {
      const want = a.quote.split(/\s+/).map(bare);
      const from = words.findIndex((w, i) => want.every((x, j) => words[i + j] && bare(words[i + j]) === x));
      if (from < 0) console.error('Không tìm thấy trong requirement:', a.quote);
      return { ...a, from, to: from + want.length - 1 };
    });
  }

  /* ---------- Chấm ---------- */
  // Đúng khi quá nửa số từ của đoạn mang đúng nhãn. Có gắn nhưng khác nhãn là sai nhãn, còn lại là bỏ sót.
  function grade(a) {
    const got = state.marks.slice(a.from, a.to + 1), size = got.length;
    const right = got.filter(x => x === a.label).length, any = got.filter(Boolean);
    if (right * 2 >= size) return { mark: 'ok' };
    if (any.length * 2 < size) return { mark: 'miss' };
    const used = [...new Set(any)].sort((x, y) => any.filter(z => z === y).length - any.filter(z => z === x).length);
    return { mark: 'wrong', used: used.find(x => x !== a.label) };
  }
  function runs() {
    const out = [];
    state.marks.forEach((m, i) => {
      if (!m) return;
      const last = out.at(-1);
      if (last && last.to === i - 1 && last.name === m && !endsLine(words[i - 1])) last.to = i; else out.push({ from: i, to: i, name: m });
    });
    return out;
  }
  const extras = () => runs().filter(r => !answers.some(a => a.from <= r.to && a.to >= r.from));

  function check() {
    if (!state.marks.some(Boolean)) { warning = 'Bạn chưa gắn nhãn đoạn nào.'; return render(); }
    state.done = true; anchor = edit = spotted = null;
    save();
    const right = answers.filter(a => grade(a).mark === 'ok').length;
    SkillLab.finish({ score: right, maxScore: answers.length, passed: right >= answers.length * DATA.passRate });
    render(); scrollTo(0, 0);
  }
  function restart() {
    state = { marks: words.map(() => null), done: false };
    anchor = edit = null; warning = '';
    save(); SkillLab.note(null); render(); scrollTo(0, 0);
  }

  /* ---------- Gắn nhãn ---------- */
  function paint(a, b) {
    for (let i = Math.min(a, b); i <= Math.max(a, b); i++) state.marks[i] = label;
    anchor = edit = null; warning = '';
    save(); render();
  }
  function tap(i) {
    if (anchor !== null) return paint(anchor, i);
    edit = state.marks[i] ? runs().find(r => r.from <= i && r.to >= i) : null;
    if (!edit) anchor = i;
    render();
    root.querySelector(`[data-w="${i}"]`).focus({ preventScroll: true });
  }

  /* ---------- Vẽ ---------- */
  const range = r => words.slice(r.from, r.to + 1).join(' ').replace(/[.,;:]+$/, '');

  function render() { root.innerHTML = state.done ? viewResult() : viewWork(); if (state.done) writeNotes(); }

  function viewWork() {
    const all = runs();
    const text = words.map((w, i) => {
      const m = state.marks[i], run = m && all.find(r => r.from <= i && r.to >= i), end = run && run.to === i;
      return `<span class="w ${m ? 'on' : ''} ${anchor === i ? 'anchor' : ''}" role="button" tabindex="0" data-w="${i}" ${m ? `style="${colors(m)}"` : ''}>${w}${m && !end ? ' ' : ''}</span>${end ? `<b class="flag" style="${colors(m)}">${m}</b>` : ''}${m && !end ? '' : ' '}`;
    }).join('');
    return `
      <header><h1>Gắn nhãn requirement</h1><p>Chọn một nhãn, rồi đánh dấu những đoạn thuộc nhãn đó. Phần bạn gắn ở đây sẽ được dùng để dựng mindmap và viết scenario.</p></header>
      <div class="cols">
        <section class="card">
          <div class="labels">
            <div class="row" role="group" aria-label="Chọn nhãn">${DATA.labels.map(l => `<button class="label" data-label="${l.name}" aria-pressed="${l.name === label}" style="${colors(l.name)}">${l.name}</button>`).join('')}</div>
            <p class="tip" style="${colors(label)}"><b>${label}:</b> ${styleOf(label).tip}</p>
          </div>
          <p class="req">${text}</p>
          ${edit ? `<div class="edit" role="group" aria-label="Sửa nhãn"><p>"${range(edit)}" đang là <b>${edit.name}</b></p><div class="row">
            ${DATA.labels.filter(l => l.name !== edit.name).map(l => `<button class="btn small to" data-act="change" data-to="${l.name}" style="${colors(l.name)}">Đổi thành ${l.name}</button>`).join('')}
            <button class="btn small remove" data-act="remove">Gỡ nhãn</button><button class="btn text small" data-act="close">Đóng</button></div></div>` : ''}
          <p class="hint">${anchor !== null ? '<b>Đã chọn từ đầu.</b> Bấm từ cuối của đoạn, hoặc bấm lại chính từ đó nếu đoạn chỉ có một từ. <button class="btn text small" data-act="close">Hủy chọn</button>'
            : 'Kéo chuột qua đoạn cần gắn, hoặc bấm từ đầu rồi bấm từ cuối. Bấm vào đoạn đã tô để đổi hoặc gỡ nhãn.'}</p>
        </section>
        <aside class="card">
          <h2>Đã gắn ${all.length} đoạn</h2>
          ${DATA.labels.map(l => `<p class="count" style="${colors(l.name)}"><span>${l.name}</span><b>${all.filter(r => r.name === l.name).length}</b></p>`).join('')}
          ${warning ? `<p class="warning" role="alert">${warning}</p>` : ''}
          <button class="btn" data-act="check">Kiểm tra</button>
          ${all.length ? '<button class="btn text" data-act="restart">Xóa hết nhãn</button>' : ''}
        </aside>
      </div>`;
  }

  // Requirement kèm kết quả chấm, trả về từng câu.
  function gradedText(graded, other) {
    const sign = { ok: '✓', wrong: '! Đúng ra là', miss: '✗ Thiếu:' }, lines = [''];
    for (let i = 0; i < words.length; i++) {
      const a = graded.find(x => x.from === i), r = !a && other.find(x => x.from === i);
      if (a) lines[lines.length - 1] += `<span data-seg="${a.id}"><span class="seg ${a.mark}" style="${colors(a.label)}">${words.slice(a.from, a.to + 1).join(' ')}</span><b class="flag ${a.mark}" style="${colors(a.label)}">${sign[a.mark]} ${a.label}</b></span> `;
      else if (r) lines[lines.length - 1] += `<span class="seg extra">${words.slice(r.from, r.to + 1).join(' ')}</span><b class="flag extra">Dư: ${r.name}</b> `;
      else lines[lines.length - 1] += words[i] + ' ';
      if (a || r) i = (a || r).to;
      if (endsLine(words[i]) && i < words.length - 1) lines.push('');
    }
    return lines;
  }

  function viewResult() {
    const graded = answers.map(a => ({ ...a, ...grade(a) }));
    const right = graded.filter(a => a.mark === 'ok').length, need = Math.ceil(answers.length * DATA.passRate), pass = right >= need;
    const other = extras(), lines = gradedText(graded, other), fixes = graded.filter(a => a.mark !== 'ok');
    const status = { ok: '✓ Đúng', wrong: '! Sai nhãn', miss: '✗ Thiếu' };
    const view = (on, text) => `<button data-act="view" data-to="${on ? 1 : ''}" aria-pressed="${bySentence === on}">${text}</button>`;
    return `
      <header><h1>Kết quả gắn nhãn</h1><p>Requirement bên dưới đã có đủ nhãn đúng. Đoạn nào bạn sai hoặc thiếu thì có ghi chú ngay cạnh.</p></header>
      <div class="cols result">
        <div class="main">
          <section class="card"><div class="bar"><h2>Requirement</h2><div class="views" role="group" aria-label="Cách xem">${view(false, 'Đoạn văn')}${view(true, 'Từng câu')}</div></div>
            ${bySentence ? `<ol class="req lines">${lines.map(x => `<li>${x}</li>`).join('')}</ol>` : `<p class="req">${lines.join('')}</p>`}
            <p class="legend"><span class="ok">✓ Đúng nhãn</span><span class="wrong">! Sai nhãn</span><span class="miss">✗ Thiếu nhãn</span>${other.length ? '<span class="extra">Dư: không có trong đáp án, không trừ điểm</span>' : ''}</p></section>
          <section class="card"><div><h2>Tổng hợp theo nhãn</h2><p class="hint">Requirement tách thành từng nhóm. Bấm vào một ý để xem vị trí trên requirement.</p></div>
            <div class="groups">${DATA.labels.map(l => { const mine = graded.filter(a => a.label === l.name); return mine.length ? `<div class="group" style="${colors(l.name)}">
              <p><b>${l.name}</b><span>Đúng ${mine.filter(a => a.mark === 'ok').length}/${mine.length}</span></p>
              <ul>${mine.map(a => `<li><button data-act="spot" data-id="${a.id}"><span>${a.quote}</span><small class="${a.mark}">${status[a.mark]}</small></button></li>`).join('')}</ul></div>` : ''; }).join('')}</div></section>
        </div>
        <aside class="card side">
          <div class="score ${pass ? 'good' : ''}"><p>Kết quả</p><strong>${right}/${answers.length} đoạn đúng</strong>
            <p>${pass ? 'Đạt rồi, bạn có chìa Hiểu đề.' : `Cần đúng ít nhất ${need} đoạn để lấy chìa khóa. Xem lại rồi thử lần nữa nhé.`}</p></div>
          <h2>${fixes.length ? `Đoạn cần xem lại (${fixes.length})` : 'Không sai đoạn nào'}</h2>
          ${fixes.length ? '<p class="hint">Bấm vào một dòng để xem lý do và vị trí trên requirement.</p>' : ''}
          ${fixes.length ? `<ul class="fixes">${fixes.map((a, i) => `<li class="fix" data-fix="${a.id}" style="${colors(a.label)}">
            <button data-act="spot" data-id="${a.id}" aria-expanded="${i === 0}"><span class="quote">${a.quote}</span><b class="was ${a.mark}">${a.mark === 'miss' ? '✗' : '!'} ${a.label}</b></button>
            <div class="why" ${i ? 'hidden' : ''}><b class="was ${a.mark}">${a.mark === 'miss' ? `Thiếu: ${a.label}` : `Bạn gắn ${a.used}, đúng ra là ${a.label}`}</b><p>${a.why}</p></div></li>`).join('')}</ul>` : ''}
          ${pass ? '<div class="after"><b>Tiếp theo: Mindmap</b><p>Ải 2 dùng bản đã sửa đúng này, nên sai ở đây không làm bạn sai tiếp.</p></div>' : ''}
          <div class="row"><button class="btn line" data-act="restart">Làm lại từ đầu</button><button class="btn" data-act="exit">Về bản đồ</button></div>
        </aside>
      </div>`;
  }
  // Làm nổi một đoạn trên requirement, cuộn tới nếu nó đang khuất, và mở lý do của đoạn đó nếu có.
  function spot(id) {
    spotted = id;
    root.querySelectorAll('[data-seg]').forEach(el => el.classList.toggle('found', el.dataset.seg === id));
    root.querySelectorAll('.group [data-act=spot]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.id === id)));
    root.querySelectorAll('[data-fix]').forEach(li => {
      const open = li.dataset.fix === id;
      li.firstElementChild.setAttribute('aria-expanded', String(open));
      li.lastElementChild.hidden = !open;
    });
    const row = root.querySelector(`[data-fix="${id}"]`);
    if (row) {   // giữ dòng vừa mở nằm trọn trong danh sách
      const list = row.parentElement, a = list.getBoundingClientRect(), b = row.getBoundingClientRect();
      if (b.top < a.top) list.scrollTop -= a.top - b.top; else if (b.bottom > a.bottom) list.scrollTop += b.bottom - a.bottom;
    }
    root.querySelector(`[data-seg="${id}"]`).scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  }

  function writeNotes() {
    const order = DATA.labels.map(l => l.name);
    SkillLab.note(answers.slice().sort((a, b) => order.indexOf(a.label) - order.indexOf(b.label))
      .map(a => ({ id: a.id, group: a.label, text: a.text, quote: a.quote, mark: grade(a).mark })));
  }

  /* ---------- Điều khiển ---------- */
  const wordAt = ev => { const el = ev.target.closest && ev.target.closest('[data-w]'); return el ? Number(el.dataset.w) : null; };
  let drag = null;
  root.addEventListener('pointerdown', ev => {
    if (state.done || ev.pointerType !== 'mouse' || ev.button) return;
    drag = wordAt(ev);
    if (drag !== null) ev.preventDefault();
  });
  root.addEventListener('pointermove', ev => {
    const i = drag === null ? null : wordAt(ev);
    if (i === null) return;
    root.querySelectorAll('[data-w]').forEach(el => { const n = Number(el.dataset.w); el.classList.toggle('anchor', drag !== i && n >= Math.min(drag, i) && n <= Math.max(drag, i)); });
  });
  addEventListener('pointerup', ev => {
    if (drag === null) return;
    const from = drag, to = wordAt(ev);
    drag = null;
    if (to !== null && to !== from) { skipClick = true; setTimeout(() => { skipClick = false; }); paint(from, to); }
    else if (to === null) render();
  });
  let skipClick = false;   // click bắn ra ngay sau khi kéo xong thì bỏ qua

  root.addEventListener('click', ev => {
    if (skipClick) return;
    const i = wordAt(ev);
    if (i !== null && !state.done) return tap(i);
    const btn = ev.target.closest('button');
    if (!btn) return;
    if (btn.dataset.label) { label = btn.dataset.label; return render(); }
    const act = btn.dataset.act;
    if (act === 'check') check();
    if (act === 'restart') restart();
    if (act === 'exit') SkillLab.exit();
    if (act === 'spot') spot(btn.dataset.id);
    if (act === 'view') { bySentence = !!btn.dataset.to; render(); if (spotted) spot(spotted); root.querySelector('.views [aria-pressed=true]').focus(); }
    if (act === 'close') { anchor = edit = null; render(); }
    if (act === 'change' || act === 'remove') {
      for (let n = edit.from; n <= edit.to; n++) state.marks[n] = act === 'change' ? btn.dataset.to : null;
      edit = null; save(); render();
    }
  });
  addEventListener('keydown', ev => {
    if (!state || state.done) return;
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('[data-w]')) { ev.preventDefault(); tap(Number(ev.target.dataset.w)); }
    if (ev.key === 'Escape' && (anchor !== null || edit)) { anchor = edit = null; render(); }
  });

  // Để cuối file: khi mở riêng game, ready gọi hàm này ngay lập tức.
  SkillLab.ready(({ save: saved, lesson }) => {
    load(lesson);
    // Bài lưu từ lúc còn một nhãn "Hành vi": bài đã chấm thì giữ kết quả, bài đang làm dở thì gắn lại các đoạn đó.
    if (saved && Array.isArray(saved.marks)) saved.marks = saved.marks.map((m, i) => {
      if (m !== 'Hành vi') return m;
      const a = saved.done && answers.find(x => x.from <= i && x.to >= i && x.label.startsWith(m));
      return a ? a.label : null;
    });
    const ok = saved && Array.isArray(saved.marks) && saved.marks.length === words.length && saved.marks.every(m => m === null || styleOf(m));
    state = ok ? saved : { marks: words.map(() => null), done: false };
    render();
  });
})();
