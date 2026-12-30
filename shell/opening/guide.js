// Trang mở đầu nêu mục tiêu học trước rồi mới tới cách chơi, dùng cho minigame khai báo guide trong game.js (xem sdk/README.md).
// Mỗi bước là một ô có hình: says là hình minh họa kèm một câu nói, kinds là các loại, order là lệnh kèm hai con dấu.
window.guidePage = (h, { unit, played, skip, play }) => {
  const g = unit.game.guide;
  const tag = k => h('b', { class: 'gd-tag', style: `background:${k.color};color:${k.ink || '#fff'}` }, k.name);

  // Người đứng ở gốc tọa độ giữa hai bàn chân, mặt quay sang phải, tay xách vali.
  const person = (x, skin, coat, pants, hair) => `<g transform="translate(${x} 118)"><path fill="${pants}" d="M-9-30h18v28h5v3H1v-26h-2V1h-12v-3h4z"/><path fill="${coat}" d="M-13-54q1-8 9-8h8q8 0 9 8l3 29h-31z"/>
    <path fill="none" stroke="#1D2B33" stroke-opacity=".3" stroke-width="6" stroke-linecap="round" d="M-1-52l4 17 10 5"/><path fill="none" stroke="#1D2B33" stroke-width="2" d="M13-26v-5h8v5"/><rect x="7" y="-26" width="20" height="17" rx="2" fill="#7B4B2A"/>
    <circle cx="1" cy="-74" r="12" fill="${skin}"/><path fill="${skin}" d="M-4-66h9v8h-9zM12-74l4 4-4 1z"/><g fill="#1D2B33"><circle cx="4" cy="-74" r="1.6"/><circle cx="10" cy="-74" r="1.6"/></g><path fill="none" stroke="#1D2B33" stroke-width="1.5" stroke-linecap="round" d="M4-67h5"/><path fill="${hair}" d="M-13-74c-2-18 24-22 27-6-9 0-13-2-17-4-2 5-5 9-10 10z"/></g>`;
  const QUEUE = `<svg viewBox="0 22 270 100" aria-hidden="true"><path stroke="#1D2B33" stroke-width="3" d="M0 119h270"/>
    ${person(24, '#96613F', '#7D8B4E', '#4A5546', '#2A2024')}${person(80, '#F3CDA8', '#4F7A86', '#584A42', '#8C5A33')}${person(136, '#C68A5E', '#B5573F', '#3C4450', '#2A2024')}
    <path fill="#2F5A62" d="M184 48h78v70h-78z"/><path fill="#1D2B33" d="M174 48l10-16h78l8 16z"/><rect x="198" y="56" width="50" height="40" fill="#FFE9B5" stroke="#1D2B33" stroke-width="3"/>
    <path fill="#37506B" d="M206 96c0-13 7-17 17-17s17 4 17 17z"/><circle cx="223" cy="72" r="9" fill="#D9A47A"/><path fill="#23364B" d="M212 70c1-13 21-13 22-1l-25 1z"/></svg>`;
  // Đồng nghiệp đứng cạnh bảng scenario toàn dấu đạt, tay chỉ vào bảng.
  const PRESENTER = `<svg viewBox="0 0 270 122" aria-hidden="true"><g stroke="#1E2840" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M0 119h270"/><path d="M150 100l-12 18M232 100l12 18"/><rect x="124" y="8" width="136" height="92" rx="4" fill="#fff"/><path fill="#FFD25E" d="M124 12q0-4 4-4h128q4 0 4 4v14H124z"/>
    <g fill="#1F9D5C"><circle cx="143" cy="41" r="7"/><circle cx="143" cy="62" r="7"/><circle cx="143" cy="83" r="7"/></g></g><path d="M140 41l2 3 4-5M140 62l2 3 4-5M140 83l2 3 4-5" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/><path d="M158 41h84M158 62h64M158 83h76" stroke="#C5CDDF" stroke-width="7" stroke-linecap="round"/>
    <g stroke="#1E2840" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><circle cx="66" cy="9" r="8" fill="#5A2E22"/><path d="M42 44C36 22 50 12 66 12s30 10 24 32l-4 14H46z" fill="#5A2E22"/><path d="M36 119c0-28 10-41 30-41s30 13 30 41z" fill="#E5484D"/><path d="M57 78l9 14 9-14z" fill="#fff"/><path d="M86 88l26-24 7 8-24 28z" fill="#E5484D"/><path d="M112 65l8-9 7 6-7 10z" fill="#F6CBA4"/><path d="M60 68v11q6 6 12 0V68z" fill="#F6CBA4"/><path d="M46 42c0-15 8-21 20-21s20 6 20 21-8 29-20 29-20-14-20-29z" fill="#F6CBA4"/><path d="M46 44c0-16 8-25 21-25 12 0 19 9 19 25-6-4-10-8-12-14-6 8-16 12-28 14z" fill="#5A2E22"/><path d="M60 60q7 6 13-1" fill="none"/></g><circle cx="58" cy="49" r="2.500" fill="#1E2840"/><circle cx="74" cy="49" r="2.500" fill="#1E2840"/><g fill="none" stroke="#1E2840" stroke-width="2"><rect x="51" y="43" width="13" height="12" rx="5"/><rect x="68" y="43" width="13" height="12" rx="5"/><path d="M64 48h4"/></g></svg>`;
  const PICS = { 'cua-khau': QUEUE, 'scenario-inspector': PRESENTER };   // hình của bước có says, theo id game
  const svg = html => { const el = h('div', { class: 'gd-pic' }); el.innerHTML = html; return el; };

  const step = (s, i) => h('li', {},
    h('h3', {}, h('i', { 'aria-hidden': 'true' }, String(i + 1)), s.title),
    s.says && h('div', { class: 'gd-queue' }, h('p', { class: 'gd-says' }, s.says), svg(PICS[unit.game.id])),
    s.kinds && h('dl', { class: 'gd-kinds' }, s.kinds.map(k => h('div', {}, h('dt', {}, tag(k)), h('dd', {}, k.text)))),
    s.order && h('div', { class: 'gd-order' },
      h('p', { class: 'gd-sign' }, h('span', {}, s.order.title), s.order.kind && tag(s.order.kind)),
      h('p', { class: 'gd-mark yes' }, h('b', {}, s.order.yes[0]), h('span', {}, s.order.yes[1])),
      h('p', { class: 'gd-mark no' }, h('b', {}, s.order.no[0]), h('span', {}, s.order.no[1]))),
    s.text && h('p', { class: 'gd-text' }, s.text));

  return h('section', { class: 'guide', 'data-game': unit.game.id, style: `background-image:url(shell/opening/${encodeURIComponent(unit.game.id)}.svg)` },
    h('div', { class: 'gd-card' },
      h('header', {}, h('h1', {}, unit.title), h('span', { class: 'gd-opt' }, played ? 'Minigame, bạn đã chơi' : 'Minigame, không bắt buộc')),
      h('div', { class: 'gd-main' },
        h('div', { class: 'gd-goal' }, h('h2', {}, 'Chơi để học gì?'), h('p', {}, g.goal)),
        h('h2', {}, g.role),
        h('ol', {}, g.steps.map(step)),
        g.warn && h('p', { class: 'gd-warn' }, g.warn),
        h('dl', { class: 'gd-ends' }, h('div', { class: 'win' }, h('dt', {}, 'Thắng'), h('dd', {}, g.win)), h('div', { class: 'lose' }, h('dt', {}, 'Thua'), h('dd', {}, g.lose)))),
      h('div', { class: 'gd-acts' },
        h('button', { type: 'button', class: 'btn gd-play', onclick: play }, played ? 'Vào chơi lại' : 'Vào chơi'),
        h('a', { class: 'btn quiet', href: skip.url }, skip.text))));
};
