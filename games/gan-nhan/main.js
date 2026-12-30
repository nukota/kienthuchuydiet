// Luật chơi của Gắn nhãn requirement. Nội dung đề nằm ở topics/<đề>/, các con số và nhãn ở data.js, mô tả luật ở README.md.
(function () {
  'use strict';
  const root = document.getElementById('game');
  let level, words, answers;
  // state = { marks: [tên nhãn hoặc null, mỗi từ một ô], done }
  let state;
  // Chưa lưu: nhãn đang cầm, từ đầu đã bấm, đoạn đang mở để sửa, chữ nhắc.
  let label = DATA.labels[0].name, anchor = null, edit = null, warning = '';
  let spotted = null;       // màn kết quả: id đoạn đang xem, null thì xem đoạn sai đầu tiên
  let bySentence = false;   // màn kết quả: xem requirement theo từng câu thay vì đoạn văn

  const styleOf = name => DATA.labels.find(l => l.name === name);
  const colors = name => `--b:${styleOf(name).bg};--k:${styleOf(name).ink}`;
  const bare = w => w.toLowerCase().replace(/^["“(]+|[.,;:!?"”)]+$/g, '');
  const endsLine = w => /[.!?]$/.test(w);
  const save = () => SkillLab.save(state);

  function load(topic, content) {
    level = { requirement: topic.requirement.join(' ') };
    words = level.requirement.split(/\s+/);
    answers = topic.labels.map(([id, label, quote]) => {
      const a = { id, label, quote, ...content.answers[id] };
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

  function render() { root.innerHTML = state.done ? viewResult() : viewWork(); if (state.done) { writeNotes(); light(); } }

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

  /* ---------- Màn kết quả ---------- */
  const STATUS = { ok: 'Gắn đúng', wrong: 'Sai nhãn', miss: 'Bỏ sót' };
  const tag = (name, cls = '') => `<span class="tag ${cls}" style="${colors(name)}">${name}</span>`;
  const mistakes = () => answers.filter(a => grade(a).mark !== 'ok');
  const seen = () => answers.find(a => a.id === spotted) || mistakes()[0] || answers[0];   // đoạn đang xem

  // Requirement tô màu theo nhãn đúng, trả về từng câu. Tên nhãn chỉ hiện khi xem từng câu để đoạn văn không bị ngắt.
  function gradedText() {
    const other = extras(), lines = [''];
    const add = html => { lines[lines.length - 1] += html; };
    for (let i = 0; i < words.length; i++) {
      const a = answers.find(x => x.from === i), r = !a && other.find(x => x.from === i), hit = a || r;
      if (hit) {
        const [, text, end] = words.slice(hit.from, hit.to + 1).join(' ').match(/^(.*?)([.,;:!?]*)$/);
        const flag = html => bySentence ? html : '';
        add(a ? `<span class="seg ${grade(a).mark}" role="button" tabindex="0" data-act="spot" data-id="${a.id}" style="${colors(a.label)}">${text}</span>${flag(`<b class="flag" style="${colors(a.label)}">${a.label}</b>`)}${end} `
          : `<span class="seg extra" title="Gắn dư: ${r.name}">${text}</span>${flag(`<b class="flag extra">Dư: ${r.name}</b>`)}${end} `);
        i = hit.to;
      } else add(words[i] + ' ');
      if (endsLine(words[i]) && i < words.length - 1) lines.push('');
    }
    return lines;
  }

  function viewResult() {
    const right = answers.length - mistakes().length, need = Math.ceil(answers.length * DATA.passRate), pass = right >= need;
    const marks = answers.map(a => grade(a).mark), lines = gradedText();
    const view = (on, text) => `<button data-act="view" data-to="${on ? 1 : ''}" aria-pressed="${bySentence === on}">${text}</button>`;
    const again = `<button class="btn ${pass ? 'line' : ''}" data-act="restart">Làm lại</button>`, exit = `<button class="btn ${pass ? '' : 'line'}" data-act="exit">Về bản đồ</button>`;
    return `
      <header class="card total ${pass ? 'good' : ''}"><div><h1>${right}/${answers.length} đoạn đúng</h1>
        <p>${pass ? 'Đạt rồi, bạn có chìa Hiểu đề. Ải Mindmap sẽ dùng bản đã sửa đúng này.' : `Chưa đạt, cần đúng thêm ${need - right} đoạn để lấy chìa Hiểu đề.`}</p></div>
        <div class="acts">${pass ? again + exit : exit + again}</div></header>
      <div class="cols result">
        <div class="main">
          <section class="card"><div class="bar"><h2>Requirement</h2><div class="views" role="group" aria-label="Cách xem">${view(false, 'Đoạn văn')}${view(true, 'Từng câu')}</div></div>
            ${bySentence ? `<ul class="req lines">${lines.map(x => `<li>${x}</li>`).join('')}</ul>` : `<p class="req">${lines.join('')}</p>`}
            <ul class="legend">${marks.includes('wrong') ? '<li class="wrong"><i></i>Sai nhãn</li>' : ''}${marks.includes('miss') ? '<li class="miss"><i></i>Bỏ sót</li>' : ''}${extras().length ? '<li class="extra"><i></i>Gắn dư, không trừ điểm</li>' : ''}<li>Bấm vào đoạn để xem giải thích</li></ul></section>
          <section class="card"><h2>Kết quả theo nhãn</h2>
            <div class="groups">${DATA.labels.map(l => { const mine = answers.filter(a => a.label === l.name), ok = a => grade(a).mark === 'ok'; return mine.length ? `<details style="${colors(l.name)}">
              <summary>${l.name}<b>${mine.filter(ok).length}/${mine.length}</b></summary>
              <ul>${mine.map(a => `<li><button data-act="spot" data-id="${a.id}"><b class="${ok(a) ? 'ok' : 'miss'}" aria-label="${STATUS[grade(a).mark]}">${ok(a) ? '✓' : '✗'}</b>${a.quote}</button></li>`).join('')}</ul></details>` : ''; }).join('')}</div></section>
        </div>
        <section class="card side" aria-live="polite">${viewSeen()}</section>
      </div>`;
  }

  // Giải thích đoạn đang xem. Đoạn sai có thêm câu hỏi để lần sau phân biệt nhãn đã gắn với nhãn đúng.
  function viewSeen() {
    const a = seen(), { mark, used } = grade(a), wrong = mistakes(), at = wrong.indexOf(a);
    const ask = name => `<p>${styleOf(name).ask} → ${tag(name)}</p>`;
    return `
      <div class="what"><span class="status ${mark}">${STATUS[mark]}</span><div class="title"><p>${a.quote}</p>${at < 0 ? '' : `<span>Câu sai ${at + 1}/${wrong.length}</span>`}</div></div>
      <dl>
        <div><dt>Nhãn</dt><dd>${mark === 'wrong' ? `${tag(used, 'was')} → ` : ''}${tag(a.label)}</dd></div>
        <div><dt>Vì sao</dt><dd>${a.why}</dd></div>
        ${mark === 'ok' ? '' : `<div><dt>Lần sau</dt><dd><p>Tự hỏi đoạn này trả lời câu nào:</p>${mark === 'wrong' ? ask(used) : ''}${ask(a.label)}</dd></div>`}
      </dl>
      ${at < 0 ? (wrong.length ? '<div class="step"><button class="btn" data-act="next">Xem câu sai</button></div>' : '')
        : wrong.length > 1 ? '<div class="step"><button class="btn line" data-act="prev">Câu sai trước</button><button class="btn" data-act="next">Câu sai tiếp theo</button></div>' : ''}`;
  }
  const light = () => root.querySelectorAll('.seg[data-id]').forEach(el => { el.classList.toggle('on', el.dataset.id === seen().id); });
  function spot(id) {
    spotted = id;
    const side = root.querySelector('.side');
    side.innerHTML = viewSeen();
    light();
    side.scrollIntoView({ block: 'nearest' });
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
    const btn = ev.target.closest('button,[data-act]');
    if (!btn) return;
    if (btn.dataset.label) { label = btn.dataset.label; return render(); }
    const act = btn.dataset.act;
    if (act === 'check') check();
    if (act === 'restart') restart();
    if (act === 'exit') SkillLab.exit();
    if (act === 'spot') spot(btn.dataset.id);
    if (act === 'next' || act === 'prev') {   // tới đầu hoặc cuối danh sách thì quay vòng
      const wrong = mistakes(), at = wrong.indexOf(seen());
      spot(wrong[(at + (act === 'next' ? 1 : -1) + wrong.length) % wrong.length].id);
      const same = root.querySelector(`.step [data-act=${act}]`);
      if (same) same.focus({ preventScroll: true });
    }
    if (act === 'view') { bySentence = !!btn.dataset.to; render(); root.querySelector('.views [aria-pressed=true]').focus(); }
    if (act === 'close') { anchor = edit = null; render(); }
    if (act === 'change' || act === 'remove') {
      for (let n = edit.from; n <= edit.to; n++) state.marks[n] = act === 'change' ? btn.dataset.to : null;
      edit = null; save(); render();
    }
  });
  addEventListener('keydown', ev => {
    if (!state) return;
    if (state.done) {
      if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('.seg[data-id]')) { ev.preventDefault(); spot(ev.target.dataset.id); }
      return;
    }
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('[data-w]')) { ev.preventDefault(); tap(Number(ev.target.dataset.w)); }
    if (ev.key === 'Escape' && (anchor !== null || edit)) { anchor = edit = null; render(); }
  });

  SkillLab.ready(({ save: saved, topic, content }) => {
    load(topic, content);
    // Bài lưu từ lúc còn một nhãn "Hành vi": bài đã chấm thì giữ kết quả, bài đang làm dở thì gắn lại các đoạn đó.
    if (saved && Array.isArray(saved.marks)) saved.marks = saved.marks.map((m, i) => {
      if (m !== 'Hành vi') return m;
      const a = saved.done && answers.find(x => x.from <= i && x.to >= i && x.label.startsWith(m));
      return a ? a.label : null;
    });
    const ok = saved && Array.isArray(saved.marks) && saved.marks.length === words.length && saved.marks.every(m => m === null || styleOf(m));
    state = ok ? saved : { marks: words.map(() => null), done: false };
    render();
  }, { topic: true });
})();
