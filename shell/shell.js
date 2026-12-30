// Cổng: đọc danh sách game, mở game trong iframe, lưu tiến độ.
// Cổng không biết luật chơi của bất kỳ game nào. Quy ước với game: xem sdk/README.md.
(function () {
  'use strict';
  const KEY = 'skilllab-portal-v1';
  const READY_TIMEOUT = 5000;
  const app = document.getElementById('app');

  /* ---------- Lưu trữ ---------- */
  // { player, players: { [tên]: { [key]: { save, notes, seen, runs: [{ score, maxScore, passed, at }] } } } }
  // key là id của game khi chơi tự do, hoặc "<đề>/<game>" khi chơi một ải. notes là đáp án game ghi lại để ải sau dùng.
  // seen chỉ có ở minigame: true khi bản đồ đã chạy xong hiệu ứng hé lộ cho người chơi này.
  let store = { player: '', players: {} };
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (raw && raw.players) store = raw;
  } catch (e) { console.warn('Không đọc được tiến độ đã lưu:', e); }

  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); return true; }
    catch (e) { console.warn('Không lưu được tiến độ:', e); return false; }
  }
  const emptyRecord = () => ({ save: null, notes: null, runs: [] });
  const readRecord = (player, id) => (Object.hasOwn(store.players, player) && store.players[player][id]) || emptyRecord();
  function writeRecord(player, id, change) {
    if (!Object.hasOwn(store.players, player)) {
      Object.defineProperty(store.players, player, { value: {}, enumerable: true, writable: true, configurable: true });
    }
    const rec = readRecord(player, id);
    change(rec);
    store.players[player][id] = rec;
    return persist();
  }
  const ratio = r => r.score / r.maxScore;
  const hasPassed = runs => runs.some(r => r.passed);
  const bestRun = runs => runs.reduce((best, r) => (!best || ratio(r) > ratio(best) ? r : best), null);

  /* ---------- Nạp thông tin game và đề ---------- */
  const STAGES = window.STAGES;
  const COVERS = window.COVERS || [];
  const games = [];       // game hợp lệ, theo thứ tự giai đoạn rồi tới thứ tự trong registry
  const problems = [];    // { folder, message }

  // Nạp topics/<đề>/topic.js. Phần riêng của từng game do SDK nạp khi mở game.
  function loadTopic(folder) {
    return new Promise(resolve => {
      const el = document.createElement('script'), file = `topics/${folder}/topic.js`;
      let topic = null;
      el.src = `topics/${encodeURIComponent(folder)}/topic.js`;
      el.registerTopic = data => { topic = data; };
      el.onerror = () => resolve({ folder, error: `Không tìm thấy ${file}.` });
      el.onload = () => {
        if (!topic) return resolve({ folder, error: `${file} không gọi registerTopic({...}), hoặc bị lỗi cú pháp.` });
        if (topic.id !== folder) return resolve({ folder, error: `id trong ${file} là "${topic.id}", cần trùng tên thư mục "${folder}".` });
        const missing = ['title', 'story', 'requirement', 'labels', 'more', 'mindmap'].filter(k => !topic[k]);
        resolve(missing.length ? { folder, error: `${file} thiếu ${missing.join(', ')}.` } : { folder, topic });
      };
      document.head.appendChild(el);
    });
  }
  window.registerTopic = data => document.currentScript.registerTopic(data);

  function loadGame(folder) {
    return new Promise(resolve => {
      const el = document.createElement('script');
      let info = null;
      el.src = `games/${encodeURIComponent(folder)}/game.js`;
      el.registerGame = meta => { info = meta; };
      el.onerror = () => resolve({ folder, error: `Không tìm thấy games/${folder}/game.js.` });
      el.onload = () => {
        if (!info) return resolve({ folder, error: 'game.js không gọi registerGame({...}), hoặc bị lỗi cú pháp.' });
        if (info.id !== folder) return resolve({ folder, error: `id trong game.js là "${info.id}", cần trùng tên thư mục "${folder}".` });
        const missing = ['title', 'desc', 'stage'].filter(k => typeof info[k] !== 'string' || !info[k].trim());
        if (missing.length) return resolve({ folder, error: `game.js thiếu ${missing.join(', ')}.` });
        if (!STAGES.some(s => s.id === info.stage)) {
          return resolve({ folder, error: `stage "${info.stage}" không có trong shell/stages.js. Chọn một trong: ${STAGES.map(s => s.id).join(', ')}.` });
        }
        resolve({ folder, info });
      };
      document.head.appendChild(el);
    });
  }
  // Mỗi game.js gọi hàm này. currentScript cho biết lời gọi đến từ thư mục nào.
  window.registerGame = meta => document.currentScript.registerGame(meta);

  /* ---------- Tạo giao diện ---------- */
  // Luôn dùng textContent, nên chữ do game khai báo không chạy được như HTML.
  function h(tag, props, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v);
    }
    el.append(...children.flat(Infinity).filter(c => c != null && c !== false));
    return el;
  }
  const stageOf = g => STAGES.find(s => s.id === g.stage);
  const stageStyle = s => `--stage:${s.color};--tint:${s.tint}`;   // màu của giai đoạn, shell.css dùng lại

  /* ---------- Mục chơi: một ải trong hành trình, hoặc một game chơi tự do ---------- */
  // { key, title, url, game, journey, index }. journey và index chỉ có ở ải. game là null khi ải sắp mở.
  // Hành trình = lộ trình chung (shell/route.js) + một đề (topics/<đề>/topic.js). Có bao nhiêu đề thì có bấy nhiêu hành trình.
  const JOURNEYS = [];
  const journeyOf = topic => ({ ...window.ROUTE, id: topic.id, title: topic.title, topic });
  const mapUrl = j => '#/topic/' + encodeURIComponent(j.id);
  const backUrl = u => u.journey ? mapUrl(u.journey) : '#/';
  const freeUnit = g => ({ key: g.id, title: g.title, url: '#/play/' + encodeURIComponent(g.id), game: g });
  const gatesOf = j => {
    let no = 0;   // số thứ tự ải, chỉ đếm ải chính
    return j.gates.map((gate, i) => ({
      key: `${j.id}/${gate.game}`, title: gate.title, skill: gate.skill, keyName: gate.key, intro: gate.intro, color: gate.color, mini: !!gate.mini, fit: !!gate.fit, no: gate.mini ? 0 : ++no,
      after: gate.after || null, spot: gate.spot, road: gate.road, journey: j, index: i,
      url: `#/gate/${encodeURIComponent(j.id)}/${encodeURIComponent(gate.game)}`,
      game: games.find(g => g.id === gate.game) || null
    }));
  };
  const nameOf = u => u.no ? `Ải ${u.no}. ${u.title}` : u.journey ? `Minigame ${u.title}` : u.title;
  const inJourney = g => window.ROUTE.gates.some(x => x.game === g.id);
  const freeUnits = () => games.filter(g => !inJourney(g)).map(freeUnit);
  const allUnits = () => [...JOURNEYS.flatMap(gatesOf).filter(u => u.game), ...freeUnits()];
  const recordOf = u => readRecord(store.player, u.key);
  // Ải chính trước phải đạt (passed do game quyết định) thì mới có chìa và mở ải chính sau.
  // Ải đã từng chơi thì không khóa lại. Minigame có after thì ẩn hẳn tới khi đạt ải đó.
  const done = u => recordOf(u).runs.some(r => r.passed);
  const played = u => recordOf(u).runs.length > 0;
  // Ải chính phải làm xong trước khi vào u, hoặc undefined.
  const needOf = (u, gates) => u.mini ? gates.find(x => x.game && x.game.id === u.after) : gates.find(x => x.no && x.no === u.no - 1);
  const isOpen = (u, gates) => { const need = needOf(u, gates); return !!u.game && (!need || played(u) || done(need)); };
  const isShown = (u, gates) => !!u.game && (!u.mini || isOpen(u, gates));   // ải chính luôn thấy, minigame phải được hé lộ
  const percent = r => Math.round(ratio(r) * 100);
  const starsOf = best => percent(best) >= 90 ? 3 : best.passed || percent(best) >= 70 ? 2 : 1;
  const fmtDate = iso => new Date(iso).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' });

  function page(active, ...body) {
    const link = (href, text, key) => h('a', { href, 'aria-current': active === key && 'page' }, text);
    app.replaceChildren(
      h('header', { class: 'top' },
        h('a', { class: 'brand', href: '#/' }, 'QC SkillLab'),
        h('nav', {}, link('#/', 'Chọn đề', 'home'), link('#/progress', 'Tiến độ', 'progress'), link('#/leaderboard', 'Leaderboard', 'leaderboard')),
        h('button', { class: 'btn quiet who', onclick: () => { store.player = ''; persist(); render(); } }, `${store.player} · Đổi tên`)),
      h('main', { class: 'wrap' }, body));
  }

  function viewName() {
    const input = h('input', { id: 'name', maxlength: 40, autocomplete: 'nickname', required: true });
    const submit = ev => {
      ev.preventDefault();
      const name = input.value.trim();
      if (!name) return input.focus();
      store.player = name;
      persist();
      render();
    };
    app.replaceChildren(h('main', { class: 'welcome' },
      h('form', { class: 'panel', onsubmit: submit },
        h('img', { src: 'shell/hero.svg', alt: '' }),
        h('h1', {}, 'QC SkillLab'),
        h('p', { class: 'muted' }, 'Tiến độ được lưu theo tên trên trình duyệt này.'),
        h('label', { for: 'name' }, 'Tên người chơi'),
        input,
        h('button', { class: 'btn' }, 'Vào chơi'))));
    input.focus();
  }

  // Hình minh họa: ưu tiên cover của game, rồi tới hình cổng vẽ sẵn, cuối cùng là icon trên nền màu.
  function coverOf(g) {
    const src = g.cover ? `games/${encodeURIComponent(g.id)}/${g.cover}`
      : COVERS.includes(g.id) ? `shell/covers/${encodeURIComponent(g.id)}.svg` : null;
    const icon = () => h('span', { class: 'icon' }, g.icon || '🎮');
    const img = src && h('img', { src, alt: '', onerror: () => img.replaceWith(icon()) });
    return h('span', { class: 'cover', 'aria-hidden': 'true' }, img || icon());
  }

  function statusChip(rec, showScore) {
    const best = bestRun(rec.runs);
    const [kind, text] = hasPassed(rec.runs) ? ['passed', '✓ Đã qua'] : best ? ['failed', 'Chưa qua']
      : rec.save != null ? ['playing', 'Đang chơi dở'] : ['new', 'Chưa chơi'];
    return h('span', { class: 'status ' + kind }, showScore && best ? `${text} · ${best.score}/${best.maxScore}` : text);
  }
  const stageChip = s => h('span', { class: 'stage-chip', style: stageStyle(s) }, `${STAGES.indexOf(s) + 1}. ${s.title}`);

  function gameCard(u) {
    const g = u.game, stage = stageOf(g);
    return h('li', {}, h('a', { class: 'game', href: u.url, style: stageStyle(stage) },
      coverOf(g),
      h('span', { class: 'game-body' },
        stageChip(stage),
        h('strong', {}, g.title),
        h('span', {}, g.desc),
        h('span', { class: 'game-foot' },
          h('span', { class: 'muted' }, [g.kind, g.author].filter(Boolean).join(' · ')),
          statusChip(recordOf(u), true)))));
  }

  function gateStop(u, gates, current) {
    const open = isOpen(u, gates);
    const best = bestRun(recordOf(u).runs);
    const icon = done(u) ? 'done' : open ? 'open' : 'locked';
    const text = best ? `${u.no && !done(u) ? 'Chưa đạt' : 'Tốt nhất'} ${best.score}/${best.maxScore}` : !open ? `Qua ải ${needOf(u, gates).no} để mở`
      : recordOf(u).save != null ? 'Đang chơi dở' : u.mini ? 'Chơi thử' : 'Vào ải';
    const [x, y, nx, ny] = u.spot;
    const body = [
      u === current && h('span', { class: 'here' }, 'Bạn ở đây'),
      u.mini ? coverOf(u.game) : h('img', { src: `shell/map/${icon}.svg`, alt: '' }),
      h('span', { class: 'plate' },
        u.mini && h('span', { class: 'optional' }, 'Minigame, tùy chọn'),
        h('strong', {}, u.no ? `${u.no}. ${u.title}` : u.title),
        h('span', { class: 'small' }, u.skill),
        best && h('span', { class: 'stars', role: 'img', 'aria-label': `${starsOf(best)} trên 3 sao` }, '★'.repeat(starsOf(best)), h('i', {}, '★'.repeat(3 - starsOf(best)))),
        h('span', { class: 'small state' }, text))];
    return h('li', { class: `stop${u.mini ? ' mini' : ''}${u === current ? ' current' : ''}`, style: `--x:${x}%;--y:${y}%;--nx:${nx}%;--ny:${ny}px` },
      open ? h('a', { href: u.url }, body) : h('div', { 'aria-disabled': 'true' }, body));
  }

  // Đường đi, vẽ theo lớp để ngã rẽ liền với đường chính: viền, mặt đường, rồi vạch giữa. Có hai bản, CSS chọn theo bề ngang màn hình.
  function roadMap(j, minis, layout) {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    const set = (el, attrs) => { for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); return el; };
    set(svg, { class: `road ${layout ? 'tall' : 'wide'}`, viewBox: layout ? '0 0 100 1125' : '0 0 1200 580', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
    const lanes = [...minis.filter(u => u.road).map(u => ({ key: u.key, d: u.road[layout] })), { key: 'main', d: j.road[layout] }];
    for (const layer of ['edge', 'fill', 'dash']) {
      for (const { key, d } of lanes) svg.append(set(document.createElementNS(NS, 'path'), { class: `${layer}${key === 'main' ? ' main' : ''}`, 'data-road': key, d }));
    }
    return svg;
  }

  // Đích cuối đường, mở khi đã đủ chìa của các ải chính.
  function doorStop({ title, spot: [x, y, nx, ny] }, missing) {
    return h('li', { class: 'stop door', style: `--x:${x}%;--y:${y}%;--nx:${nx}%;--ny:${ny}px` }, h('div', { 'aria-disabled': missing ? 'true' : null },
      h('img', { src: `shell/map/door-${missing ? 'locked' : 'open'}.svg`, alt: '' }),
      h('span', { class: 'plate' }, h('strong', {}, title), h('span', { class: 'small state' }, missing ? `Còn thiếu ${missing} chìa` : 'Cửa đã mở'))));
  }

  const keyList = main => h('ul', { class: 'keys', 'aria-label': 'Chìa khóa' }, main.map(u => h('li', { class: done(u) ? 'got' : '' },
    h('img', { src: 'shell/map/key.svg', alt: '' }), u.keyName, h('span', { class: 'sr' }, done(u) ? ': đã có' : ': chưa có'))));

  function journeyMap(j) {
    const all = gatesOf(j).filter(u => u.game);
    const gates = all.filter(u => isShown(u, all));
    const main = gates.filter(u => u.no);
    const current = main.find(u => !done(u));
    const got = main.filter(done).length;
    const stops = new Map(gates.map(u => [u.key, gateStop(u, gates, current)]));
    const news = h('p', { class: 'sr', role: 'status' });
    const map = h('div', { class: 'map' }, [0, 1].map(layout => roadMap(j, gates.filter(u => u.mini), layout)),
      h('ol', { class: 'stops', 'aria-label': 'Bản đồ' }, [...stops.values()], doorStop(j.story.door, main.length - got)));
    // Minigame vừa mở mà người chơi chưa thấy trên bản đồ: chạy hiệu ứng một lần. Rời trang giữa chừng thì lần sau chạy lại.
    const player = store.player;
    const fresh = gates.filter(u => u.mini && u.after && !recordOf(u).seen && needOf(u, gates));
    if (fresh.length) {
      window.revealStops(map, fresh.map(u => ({
        key: u.key, stop: stops.get(u.key), from: stops.get(needOf(u, gates).key), color: u.color,
        shown() {
          writeRecord(player, u.key, rec => { rec.seen = true; });
          news.textContent += `Đã hé lộ minigame ${u.title}. `;
        }
      })));
    }
    return h('section', { class: 'journey' },
      h('div', {}, h('a', { class: 'btn quiet back', href: '#/' }, '← Chọn đề khác'), h('h1', {}, j.story.title), h('p', { class: 'muted' }, `${j.topic.story} ${j.story.intro}`)),
      h('div', { class: 'journey-head' },
        h('div', {}, h('h2', {}, `Đề: ${j.title}`),
          h('p', { class: 'muted' }, current ? `Đã có ${got}/${main.length} chìa khóa.` : j.story.done)),
        keyList(main),
        current ? h('a', { class: 'btn', href: current.url }, `${played(current) ? 'Làm lại' : recordOf(current).save != null ? 'Chơi tiếp' : 'Vào'} ải ${current.no}: ${current.title} →`)
          : h('a', { class: 'btn', href: '#/progress' }, 'Xem mình yếu chỗ nào →')),
      map, news);
  }

  // Một đề ở trang chọn đề: tên đề và số chìa đã có.
  function topicCard(j, i) {
    const all = gatesOf(j).filter(u => u.game), main = all.filter(u => u.no), got = main.filter(done).length;
    const started = all.some(u => played(u) || recordOf(u).save != null);
    return h('li', {}, h('a', { class: 'topic', href: mapUrl(j) },
      h('span', { class: 'small muted' }, `Đề ${i + 1}`),
      h('h2', {}, j.title),
      keyList(main),
      h('span', { class: 'topic-go' }, got === main.length ? 'Đã đủ chìa, xem lại →' : started ? `Chơi tiếp, có ${got}/${main.length} chìa →` : 'Bắt đầu →')));
  }

  function viewHome() {
    const free = freeUnits();
    page('home',
      h('div', {}, h('h1', {}, 'Chọn đề'),
        h('p', { class: 'muted' }, 'Mỗi đề là một tính năng cần kiểm thử. Đề nào cũng đi cùng một lộ trình, chìa khóa và tiến độ tính riêng.')),
      problems.length > 0 && h('section', { class: 'problems', role: 'alert' },
        h('strong', {}, `${problems.length} mục chưa nạp được`),
        h('ul', {}, problems.map(p => h('li', {}, h('b', {}, p.folder), ': ' + p.message)))),
      h('ul', { class: 'topics' }, JOURNEYS.map(topicCard)),
      free.length > 0 && h('section', { class: 'result' },
        h('div', {}, h('h2', {}, 'Luyện thêm'), h('p', { class: 'muted' }, 'Bài lẻ, chơi lúc nào cũng được.')),
        h('ul', { class: 'games' }, free.map(gameCard))));
  }

  const table = (heads, rows) => h('div', { class: 'scroll' }, h('table', {},
    h('thead', {}, h('tr', {}, heads.map(t => h('th', {}, t)))),
    h('tbody', {}, rows)));

  // Mỗi lượt là một chấm %, để thấy lần đầu so với lần mới nhất.
  function runTrail(runs) {
    if (!runs.length) return '–';
    const shown = runs.slice(-6);
    const gain = percent(runs[runs.length - 1]) - percent(runs[0]);
    return h('span', { class: 'trail' },
      runs.length > shown.length && h('span', { class: 'muted' }, '… '),
      shown.map(r => h('span', { class: r.passed ? 'run ok' : 'run', title: `${fmtDate(r.at)}: ${r.score}/${r.maxScore}` }, `${percent(r)}%`)),
      runs.length > 1 && h('b', {}, gain > 0 ? `+${gain} so với lần đầu` : gain < 0 ? `${gain} so với lần đầu` : 'bằng lần đầu'));
  }

  function progressTable(units, first) {
    const rows = units.map(u => {
      const { runs, save } = recordOf(u);
      const best = bestRun(runs);
      const gates = u.journey && gatesOf(u.journey);
      const open = !u.journey || isOpen(u, gates);
      return h('tr', {},
        h('td', {}, u.no ? `${u.no}. ${u.title}` : u.title, u.skill && h('span', { class: 'small muted block' }, u.skill)),
        h('td', {}, statusChip({ runs, save })),
        h('td', {}, best ? `${best.score}/${best.maxScore}` : '–'),
        h('td', {}, runTrail(runs)),
        h('td', {}, open ? h('a', { href: u.url }, runs.length ? 'Xem và làm lại' : 'Vào chơi') : h('span', { class: 'muted' }, 'Chưa mở')));
    });
    return table([first, 'Trạng thái', 'Tốt nhất', 'Các lần làm', ''], rows);
  }

  function viewProgress() {
    const free = freeUnits();
    page('progress',
      h('div', {}, h('h1', {}, 'Tiến độ'), h('p', { class: 'muted' }, 'Mỗi lần làm được lưu riêng. Làm lại một phần không ảnh hưởng các phần khác.')),
      JOURNEYS.map(j => {
        const gates = gatesOf(j).filter(u => u.game);
        const played = gates.filter(done);
        const latest = u => percent(recordOf(u).runs[recordOf(u).runs.length - 1]);
        const weak = played.filter(u => latest(u) < 70).sort((a, b) => latest(a) - latest(b))[0];
        return h('section', { class: 'result' }, h('h2', {}, `Đề: ${j.title}`),
          played.length > 0 && h('p', { class: weak ? 'advice' : 'advice good' }, weak
            ? [h('b', {}, `Nên luyện thêm: ${weak.skill}. `), `Lần mới nhất ở ${weak.no ? `ải ${weak.title}` : `minigame ${weak.title}`} bạn đạt ${latest(weak)}%. `, h('a', { href: weak.url }, 'Làm lại')]
            : 'Các phần đã làm đều đạt từ 70% ở lần mới nhất.'),
          progressTable(gates.filter(u => u.no), 'Ải chính'), progressTable(gates.filter(u => u.mini), 'Minigame'));
      }),
      free.length > 0 && h('section', { class: 'result' }, h('h2', {}, 'Luyện thêm'), progressTable(free, 'Bài')));
  }

  // Điểm một game = tỉ lệ của lượt tốt nhất, quy về thang 100, để game có maxScore khác nhau vẫn so được.
  // Điểm tổng = cộng điểm của mọi game. Bằng điểm thì cùng hạng.
  function ranking(list) {
    const rows = Object.keys(store.players).map(player => {
      const played = list.map(u => readRecord(player, u.key).runs).filter(runs => runs.length);
      return {
        player,
        played: played.length,
        passed: played.filter(hasPassed).length,
        points: played.reduce((sum, runs) => sum + Math.round(ratio(bestRun(runs)) * 100), 0)
      };
    }).filter(r => r.played).sort((a, b) => b.points - a.points || a.player.localeCompare(b.player, 'vi'));
    rows.forEach((r, i) => { r.rank = i && rows[i - 1].points === r.points ? rows[i - 1].rank : i + 1; });
    return rows;
  }

  function viewLeaderboard(id) {
    const units = allUnits();
    const picked = units.find(u => u.key === id);
    const list = picked ? [picked] : units;
    const select = h('select', { id: 'board', onchange: ev => { location.hash = '#/leaderboard/' + encodeURIComponent(ev.target.value); } },
      h('option', { value: '' }, 'Tất cả'),
      units.map(u => h('option', { value: u.key, selected: u === picked }, u.journey ? `${nameOf(u)} (${u.journey.title})` : u.title)));
    const rows = ranking(list).map(r => h('tr', { class: r.player === store.player && 'me' },
      h('td', {}, h('span', { class: r.rank <= 3 ? `rank top${r.rank}` : 'rank' }, String(r.rank))),
      h('td', { class: 'name' }, r.player + (r.player === store.player ? ' (bạn)' : '')),
      h('td', {}, `${r.points}/${list.length * 100}`),
      h('td', {}, `${r.passed}/${list.length}`)));
    page('leaderboard',
      h('div', {}, h('h1', {}, 'Leaderboard'),
        h('p', { class: 'muted' }, 'Mỗi ải và mỗi minigame tối đa 100 điểm, tính theo lượt tốt nhất. Bảng này chỉ gồm những người đã chơi trên trình duyệt này.')),
      units.length > 0 && h('div', { class: 'filter' }, h('label', { for: 'board' }, 'Xếp hạng theo'), select),
      rows.length ? table(['Hạng', 'Người chơi', 'Điểm', 'Đã qua'], rows)
        : h('div', { class: 'empty' }, h('strong', {}, 'Chưa có ai trên bảng xếp hạng'), h('p', { class: 'muted' }, 'Chơi xong một game là có điểm ở đây.')));
  }

  // Đáp án của các ải đứng trước, gộp theo id: ải sau thêm trường cho ý đã có, hoặc gắn ý con qua parent.
  function collectNotes(gates, count) {
    const merged = new Map();
    gates.slice(0, count).forEach(u => (recordOf(u).notes || []).forEach(n => merged.set(n.id, { ...merged.get(n.id), ...n })));
    return [...merged.values()];
  }
  /* ---------- Khung chơi ---------- */
  let session = null;   // game đang mở: { frame, onMessage, timer }
  function closeGame() {
    if (session) clearTimeout(session.timer);
    session = null;     // iframe bị gỡ khi vẽ trang mới, nên vòng lặp và âm thanh của game cũng dừng
  }
  const stopPage = (title, text, j) => page('home', h('div', { class: 'empty' }, h('strong', {}, title), text && h('p', { class: 'muted' }, text), h('a', { class: 'btn', href: j ? mapUrl(j) : '#/' }, j ? 'Về bản đồ' : 'Về trang chọn đề')));

  function viewTopic(id) {
    const j = JOURNEYS.find(x => x.id === id);
    if (!j) return stopPage('Không tìm thấy đề này');
    page('home', journeyMap(j));
  }

  function viewGate(journeyId, gameId) {
    const j = JOURNEYS.find(x => x.id === journeyId);
    const gates = j && gatesOf(j);
    const u = gates && gates.find(x => x.game && x.game.id === gameId);
    if (!u) return stopPage('Không tìm thấy ải này', null, j);
    if (!isOpen(u, gates)) return stopPage(`${u.no ? `Ải ${u.no}` : nameOf(u)} chưa mở`, `Đạt từ 70% ở ải ${needOf(u, gates).no} thì ${u.no ? 'ải' : 'minigame'} này mở.`, j);
    openGame(u, gates);
  }
  function viewPlay(id) {
    const u = freeUnits().find(x => x.key === id);
    if (!u) return stopPage('Không tìm thấy game này');
    openGame(u);
  }

  // Bước kế trên lộ trình, kể cả minigame. Ải chính phải đạt mới đi tiếp, minigame thì lúc nào cũng bỏ qua được.
  function nextOf(u, gates) {
    const after = gates.slice(u.index + 1).find(x => x.game);
    return after && (u.mini || done(u)) && isOpen(after, gates) ? after : null;
  }

  // Một bước trong cách chơi, game khai báo ở trường how của game.js. Cấu trúc: xem sdk/README.md.
  function howStep({ title, text, sample, kinds }) {
    return h('li', {}, h('h3', {}, title), text && h('p', {}, text),
      sample && h('p', { class: 'how-sample' },
        sample.words.map(w => [h(w.cut ? 's' : 'span', { style: w.color && `color:${w.color}` }, w.text), ' ']),
        sample.note && h('small', {}, sample.note)),
      kinds && h('dl', {}, kinds.map(k => h('div', {}, h('dt', { style: `background:${k.color};color:${k.ink || '#fff'}` }, k.name), h('dd', {}, k.text)))));
  }

  // Vùng cuộn của trang mở đầu có fit. Chỉ khi nội dung dài hơn khung thì mới nhận focus để cuộn bằng phím mũi tên, và hiện bóng ở mép còn nội dung bị khuất.
  function scrollArea(el, label) {
    const update = () => {
      const room = el.scrollHeight - el.clientHeight;
      const scrolls = room > 1 && getComputedStyle(el).overflowY === 'auto';
      for (const [k, v] of Object.entries({ tabindex: '0', role: 'region', 'aria-label': label })) {
        if (scrolls) el.setAttribute(k, v); else el.removeAttribute(k);
      }
      el.classList.toggle('more-up', scrolls && el.scrollTop > 1);
      el.classList.toggle('more-down', scrolls && el.scrollTop < room - 1);
    };
    el.addEventListener('scroll', update, { passive: true });
    const watch = new ResizeObserver(update);
    [el, ...el.children].forEach(x => watch.observe(x));
    return el;
  }

  // Trang mở đầu minigame: tranh phủ kín màn hình, giới thiệu và cách chơi ở cùng một thẻ. Khung thẻ theo chủ đề ở shell/opening/themes.css, chọn qua data-game. Bấm chơi là vào thẳng ván.
  // Có fit (shell/route.js) thì chỉ phần cách chơi cuộn. Khi đó đoạn giới thiệu nằm sẵn ở hai chỗ, shell.css chỉ hiện một: ở đầu thẻ, hoặc trong vùng cuộn khi màn hình hẹp hay thấp.
  function openingPage(u, gates, play) {
    const after = nextOf(u, gates);
    const how = u.game.how && h('ol', { class: 'how' }, u.game.how.map(howStep));
    const body = h('div', { class: 'opening-body' },
      u.fit && h('p', { class: 'opening-intro' }, u.intro),
      how && [h('h2', {}, 'Cách chơi'), u.fit ? scrollArea(h('div', { class: 'how-scroll' }, how), 'Cách chơi') : how],
      h('p', { class: 'opening-note' }, 'Không chơi vẫn lấy đủ 3 chìa khóa.'));
    return h('section', { class: u.fit ? 'opening fit' : 'opening', 'data-game': u.game.id, style: `background-image:url(shell/opening/${encodeURIComponent(u.game.id)}.svg)` },
      h('div', { class: 'opening-text' },
        h('header', { class: 'opening-head' },
          h('span', { class: 'opening-tag' }, 'Minigame, không bắt buộc'),
          h('h1', {}, u.title),
          h('p', { class: 'opening-intro' }, u.intro)),
        u.fit ? scrollArea(body, 'Giới thiệu và cách chơi') : body,
        h('div', { class: 'opening-acts' },
          h('button', { type: 'button', class: 'btn play-now', onclick: play }, played(u) ? 'Vào chơi lại' : 'Chơi thử'),
          h('a', { class: 'btn quiet', href: after ? after.url : backUrl(u) }, after ? `Bỏ qua, sang ${after.title} →` : 'Để sau, về bản đồ'))));
  }

  // Thông báo trước khi vào ải (bridge trong shell/route.js), null khi không cần hiện.
  // Mỗi bản before, after hiện một lần, tới khi bấm vào ải, bản đã xem lưu ở trường bridge của bài lưu. Người đang làm dở hoặc đã đạt ải thì không nhắc chơi minigame nữa.
  function bridgePage(u, gates, play) {
    const b = u.journey.gates[u.index].bridge, mini = b && gates.find(x => x.game && x.game.id === b.game);
    if (!mini) return null;
    const rec = recordOf(u), kind = played(mini) ? 'after' : 'before', t = b[kind];
    if (rec.bridge === kind || (kind === 'before' && (rec.save || played(u)))) return null;
    const { more } = u.journey.topic;
    const go = () => { writeRecord(store.player, u.key, r => { r.bridge = kind; }); play(); };
    return h('section', { class: 'bridge', style: `background-image:url(shell/opening/${encodeURIComponent(mini.game.id)}.svg)` }, h('div', { class: 'bridge-card' },
      h('h1', {}, t.title), h('p', {}, t.text(more)),
      kind === 'after' && h('dl', {}, more.answers.map(([q, a]) => h('div', {}, h('dt', {}, q), h('dd', {}, a)))),
      t.note && h('p', { class: 'muted' }, t.note),
      h('div', { class: 'bridge-acts' }, t.play && h('a', { class: 'btn', href: mini.url }, t.play),
        h('button', { type: 'button', class: t.play ? 'btn quiet' : 'btn', onclick: go }, t.go))));
  }

  function openGame(u, gates) {
    const g = u.game, player = store.player;
    const note = h('span', { class: 'note', role: 'status' });
    const next = h('span', { class: 'next' });
    const steps = h('div', { class: 'steps' }, u.title);
    let shownKeys = null;   // các bước đang có trên thanh, để biết minigame nào vừa được hé lộ
    const looks = {};       // minigame vừa hé lộ: 'pending' khi còn chờ tới lượt, 'fresh' khi đã bật ra
    const frame = h('iframe', { title: u.title, src: `games/${encodeURIComponent(g.id)}/index.html`, allow: 'fullscreen; autoplay' });
    frame.addEventListener('load', () => frame.focus());   // để game nhận bàn phím ngay
    const saved = ok => { if (!ok) note.textContent = 'Trình duyệt không cho lưu tiến độ.'; return ok; };

    function refresh() {
      if (!gates) return;
      const after = nextOf(u, gates);
      next.replaceChildren(...(after ? [h('a', { class: 'btn sun', href: after.url }, `Tiếp: ${after.title} →`)]
        : u.mini && u === gates.filter(x => x.game).at(-1) ? [h('a', { class: 'btn sun', href: backUrl(u) }, 'Về bản đồ →')] : []));
      // Cả lộ trình luôn hiện trên thanh: ải chính có số, chữ trắng, gạch chân dày; minigame có hình, chữ màu của game, gạch chân mỏng.
      // Minigame chưa được hé lộ thì không có trên thanh, vừa đạt ải là trượt ra.
      const list = gates.filter(x => isShown(x, gates));
      const added = shownKeys ? list.filter(x => !shownKeys.includes(x.key)) : [];
      added.forEach(x => { looks[x.key] = 'pending'; });
      steps.replaceChildren(...list.map(x => {
        const open = x !== u && isOpen(x, gates), name = x.mini ? `Minigame ${x.title}, tùy chọn` : x.title;
        return h(open ? 'a' : 'span', { class: `step${x.mini ? ' extra' : ''}${looks[x.key] ? ' ' + looks[x.key] : ''}`, 'data-key': x.key, href: open ? x.url : null, title: name, style: x.mini && x.color ? `--game:${x.color}` : null, 'aria-current': x === u ? 'step' : null },
          h('b', { class: played(x) && x.mini ? 'seen' : null }, x.mini ? x.game.icon : done(x) && x !== u ? '✓' : String(x.no)), h('span', {}, x.title));
      }));
      shownKeys = list.map(x => x.key);
      if (added.length) window.revealSteps(steps.closest('.play'), added.map(x => ({ key: x.key, title: x.title, icon: x.game.icon, url: x.url, color: x.color || '#FFD84D' })), key => { looks[key] = 'fresh'; });
    }

    const handlers = {
      ready() {
        clearTimeout(session.timer);
        note.textContent = '';
        frame.contentWindow.postMessage({ skilllab: 1, type: 'init', data: {
          player, save: readRecord(player, u.key).save, lesson: gates ? u.journey.id : null, notes: gates ? collectNotes(gates, u.index) : []
        } }, '*');
      },
      save(state) { saved(writeRecord(player, u.key, rec => { rec.save = state; })); },
      note(items) {
        if (!gates) return;
        if (Array.isArray(items)) saved(writeRecord(player, u.key, rec => { rec.notes = items.filter(n => n && typeof n.id === 'string'); }));
      },
      finish(r) {
        const before = bestRun(readRecord(player, u.key).runs);
        const run = { score: r.score, maxScore: r.maxScore, passed: r.passed, at: new Date().toISOString() };
        if (saved(writeRecord(player, u.key, rec => { rec.runs.push(run); }))) {
          note.textContent = `Đã lưu kết quả ${r.score}/${r.maxScore}` + (before && ratio(run) > ratio(before) ? ', kỷ lục mới' : '')
            + (u.keyName ? done(u) ? `. Đã có chìa ${u.keyName}!` : '. Cần 70% để lấy chìa khóa.' : '');
        }
        refresh();
      },
      exit() { location.hash = backUrl(u); }
    };
    const stage = h('div', { class: 'stage' });
    const start = () => {
      const notice = gates && bridgePage(u, gates, start);
      if (notice) return stage.replaceChildren(notice);
      session = {
        frame,
        onMessage: m => { if (Object.hasOwn(handlers, m.type)) handlers[m.type](m.data); },
        timer: setTimeout(() => { note.textContent = 'Game chưa phản hồi. Kiểm tra index.html đã nạp sdk.js và gọi SkillLab.ready chưa.'; }, READY_TIMEOUT)
      };
      stage.replaceChildren(frame);
    };
    refresh();
    app.replaceChildren(h('div', { class: 'play' },
      h('header', { class: 'bar' }, h('a', { class: 'btn quiet', href: backUrl(u) }, '← Bản đồ'),
        steps, note, next),
      stage));
    // Game có guide thì trang mở đầu nêu mục tiêu học và cách chơi (shell/opening/guide.js), không thì là thẻ chung.
    const after = nextOf(u, gates);
    if (u.mini && u.game.guide) stage.append(guidePage(h, { unit: u, played: played(u), play: start, skip: after ? { url: after.url, text: `Bỏ qua, sang ${after.title} →` } : { url: backUrl(u), text: 'Để sau, về bản đồ' } }));
    else if (u.mini) stage.append(openingPage(u, gates, start)); else start();
  }

  window.addEventListener('message', ev => {
    if (!session || ev.source !== session.frame.contentWindow || !ev.data || ev.data.skilllab !== 1) return;
    session.onMessage(ev.data);
  });

  /* ---------- Điều hướng: #/  #/topic/<đề>  #/progress  #/leaderboard/<id>  #/play/<id>  #/gate/<đề>/<game> ---------- */
  function render() {
    closeGame();
    if (!store.player) return viewName();
    const [view, id, sub] = location.hash.replace(/^#\/?/, '').split('/');
    const gameId = decodeURIComponent(id || '');
    if (view === 'topic') return viewTopic(gameId);
    if (view === 'gate') return viewGate(gameId, decodeURIComponent(sub || ''));
    if (view === 'play') return viewPlay(gameId);
    if (view === 'leaderboard') return viewLeaderboard(gameId);
    if (view === 'progress') return viewProgress();
    viewHome();
  }
  window.addEventListener('hashchange', render);

  Promise.all([Promise.all((window.GAMES || []).map(loadGame)), Promise.all((window.TOPICS || []).map(loadTopic))]).then(([results, topics]) => {
    topics.forEach(r => r.error ? problems.push({ folder: r.folder, message: r.error }) : JOURNEYS.push(journeyOf(r.topic)));
    results.forEach(r => r.error ? problems.push({ folder: r.folder, message: r.error }) : games.push(r.info));
    const order = g => STAGES.findIndex(s => s.id === g.stage);
    games.sort((a, b) => order(a) - order(b));
    window.ROUTE.gates.forEach(x => {
      if (!(window.GAMES || []).includes(x.game)) problems.push({ folder: x.game, message: 'lộ trình cần game này nhưng games/registry.js chưa có.' });
    });
    render();
  });
  if (!window.TOPICS) problems.push({ folder: 'topics/registry.js', message: 'file bị lỗi cú pháp hoặc thiếu window.TOPICS.' });
  if (!window.GAMES) problems.push({ folder: 'games/registry.js', message: 'file bị lỗi cú pháp hoặc thiếu window.GAMES.' });
})();
