// Trang mở đầu nêu mục tiêu học trước rồi mới tới cách chơi, dùng cho minigame khai báo guide trong game.js (xem sdk/README.md).
window.guidePage = (h, { unit, played, skip, play }) => {
  const g = unit.game.guide;
  const step = (s, i) => h('li', {}, h('i', { 'aria-hidden': 'true' }, String(i + 1)), h('div', {},
    h('h3', {}, s.title), s.text && h('p', {}, s.text),
    s.kinds && h('dl', {}, s.kinds.map(k => h('div', {}, h('dt', { style: `background:${k.color};color:${k.ink || '#fff'}` }, k.name), h('dd', {}, k.text))))));
  return h('section', { class: 'guide', 'data-game': unit.game.id, style: `background-image:url(shell/opening/${encodeURIComponent(unit.game.id)}.svg)` },
    h('div', { class: 'gd-card' },
      h('header', {}, h('h1', {}, unit.title), h('span', { class: 'gd-opt' }, played ? 'Minigame, bạn đã chơi' : 'Minigame, không bắt buộc')),
      h('div', { class: 'gd-main' },
        h('div', { class: 'gd-goal' }, h('h2', {}, 'Chơi để học gì?'), h('p', {}, g.goal)),
        h('h2', {}, g.role), h('p', {}, g.task),
        h('ol', {}, g.steps.map(step)),
        g.warn && h('p', { class: 'gd-warn' }, g.warn),
        h('dl', { class: 'gd-ends' }, h('div', { class: 'win' }, h('dt', {}, 'Thắng'), h('dd', {}, g.win)), h('div', { class: 'lose' }, h('dt', {}, 'Thua'), h('dd', {}, g.lose)))),
      h('div', { class: 'gd-acts' },
        h('button', { type: 'button', class: 'btn gd-play', onclick: play }, played ? 'Vào chơi lại' : 'Vào chơi'),
        h('a', { class: 'btn quiet', href: skip.url }, skip.text))));
};
