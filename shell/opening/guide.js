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
  // Tác giả bộ scenario đứng ở bục khai, sau lưng là huy hiệu cán cân, trước mặt là búa của thẩm phán.
  const WITNESS = `<svg viewBox="0 0 270 122" aria-hidden="true"><g stroke="#DCCBAA" stroke-width="2" fill="none"><path d="M6 14h58v74H6zM206 14h58v74h-58z"/></g><circle cx="135" cy="46" r="36" fill="#F4ECDB" stroke="#B08A45" stroke-width="3"/><g transform="translate(108 18) scale(.54)"><g fill="none" stroke="#A07C38" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M50 18v60M34 82h32M22 30q28-14 56 0"/><path d="M22 30L10 56h24zM78 30L66 56h24z"/></g><path d="M8 56h28q-3 12-14 12T8 56zM64 56h28q-3 12-14 12T64 56z" fill="#A07C38"/><circle cx="50" cy="17" r="5" fill="#A07C38"/></g>
    <path d="M0 96h270v24H0z" fill="#B99B77"/><path d="M0 96h270" stroke="#8F7050" stroke-width="2.500"/>
    <g stroke="#33291F" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"><circle cx="50" cy="12" r="7" fill="#5A2E22"/><path d="M29 42C24 23 36 14 50 14s26 9 21 28l-4 12H33z" fill="#5A2E22"/><path d="M22 104c0-22 10-32 28-32s28 10 28 32z" fill="#A86058"/><path d="M42 73l8 12 8-12z" fill="#fff"/><path d="M45 62v10q5 5 10 0V62z" fill="#F6CBA4"/><path d="M33 40c0-13 7-18 17-18s17 5 17 18-7 25-17 25-17-12-17-25z" fill="#F6CBA4"/><path d="M33 42c0-14 7-22 18-22 10 0 16 8 16 22-5-4-8-7-10-12-5 7-14 10-24 12z" fill="#5A2E22"/><path d="M45 56q5 4 10-1" fill="none"/><path d="M8 88h84v32H8z" fill="#8C6242"/></g><rect x="20" y="97" width="60" height="13" rx="2" fill="#FAF3E3"/>
    <circle cx="43" cy="46" r="2.200" fill="#33291F"/><circle cx="57" cy="46" r="2.200" fill="#33291F"/><g fill="none" stroke="#33291F" stroke-width="1.700"><rect x="37" y="41" width="11" height="10" rx="4"/><rect x="52" y="41" width="11" height="10" rx="4"/><path d="M48 45h4"/></g><g transform="translate(186 54) scale(.46)"><g stroke="#33291F" stroke-width="4" stroke-linejoin="round"><path d="M12 108h92v14H12z" fill="#6E4A30"/><path d="M22 98h72v10H22z" fill="#8C6242"/><path d="M84 60l92-18 3 11-92 20z" fill="#A67A52"/><g transform="rotate(-12 58 64)"><path d="M26 42h64v46H26z" fill="#8C6242"/><path d="M36 42v46M80 42v46" stroke="#C9A24F" stroke-width="5"/><path d="M26 42h64v46H26z" fill="none"/></g></g></g></svg>`;
  const PICS = { 'cua-khau': QUEUE, 'scenario-inspector': WITNESS };   // hình của bước có says, theo id game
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
