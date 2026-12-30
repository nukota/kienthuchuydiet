'use strict';
// Hình vẽ của game: đồng nghiệp trong phòng họp, các biểu tượng và hiệu ứng truyện tranh. Không chứa luật chơi.
const INK = '#1E2840';

/* ---------- Đồng nghiệp ---------- */
// Ngoại hình chọn theo emoji đầu tiên của opp trong dữ liệu. Emoji lạ thì dùng DEFAULT_LOOK.
const LOOKS = {
  '👩‍🏫': {skin: '#F6CBA4', hair: '#5A2E22', coat: '#E5484D', cut: 'bun', glasses: true},
  '👩‍💼': {skin: '#FAD7B5', hair: '#232A45', coat: '#8A56C9', cut: 'long'},
  '🧑‍💻': {skin: '#E9B48A', hair: '#232A45', coat: '#1F9D7A', cut: 'short'},
  '👨‍💻': {skin: '#E9B48A', hair: '#3A2A22', coat: '#F2803A', cut: 'short', glasses: true}};
const DEFAULT_LOOK = LOOKS['🧑‍💻'];

const HAIR_BACK = {
  bun: '<circle cx="120" cy="18" r="19"/><path d="M68 104c-10-46 14-82 52-82s62 36 52 82c-2 14-8 24-16 32H84c-8-8-14-18-16-32z"/>',
  long: '<path d="M64 112c-12-56 16-92 56-92s68 36 56 92c-2 30 4 58 14 84H50c10-26 16-54 14-84z"/>',
  short: ''};
const HAIR_FRONT = {
  bun: '<path d="M75 92c-2-36 20-56 47-56 26 0 45 20 43 56-12-8-24-22-30-38-12 20-34 32-60 38z"/>',
  long: '<path d="M75 96c-4-40 18-60 45-60s49 20 45 60c-8-10-12-22-12-34-24 4-50 2-62-4-2 14-6 26-16 38z"/>',
  short: '<path d="M70 86c-10-30 6-60 40-62 10-10 34-8 42 4 20 6 26 34 18 58-6-8-10-16-12-26-20 6-48 4-62-4-10 8-18 18-26 30z"/>'};

const stroke = (d, w = 5, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const eyes = (rx, ry, pupil) => [101, 139].map(x => `<ellipse cx="${x}" cy="92" rx="${rx}" ry="${ry}" fill="#fff" stroke="${INK}" stroke-width="3.500"/><circle cx="${x}" cy="92" r="${pupil}" fill="${INK}"/>`).join('');
const drop = (x, y, s = 1) => `<path class="drop" transform="translate(${x} ${y}) scale(${s})" d="M0-12C6-3 9 1 9 6a9 9 0 0 1-18 0c0-5 3-9 9-18z" fill="#BFE6FF" stroke="${INK}" stroke-width="3"/>`;
const GLOOM = stroke('M94 48v20M106 44v26M118 43v28M130 44v26M142 48v20', 3, '#5B6BA8');
// Nét mặt đi từ tự tin tới gục hẳn, theo số lỗi đã bị bắt.
const FACE = {
  smug: stroke('M90 74q10-9 22-3M128 71q12-7 22 2') + [101, 139].map(x => `<ellipse cx="${x}" cy="93" rx="5.500" ry="7.500" fill="${INK}"/><circle cx="${x + 2}" cy="90" r="2" fill="#fff"/>`).join('') + stroke('M106 121q16 10 30-5'),
  nervous: stroke('M90 72q10-6 21 1M129 73q11-7 21-1') + eyes(8, 9, 4) + stroke('M106 123q14 5 28-1') + drop(172, 66),
  sweat: stroke('M88 78l20-9M152 78l-20-9') + eyes(10, 11, 3.5) + stroke('M102 124q5-7 9 0t9 0 9 0 9 0') + drop(174, 62, 1.15) + drop(66, 72),
  shock: GLOOM + stroke('M86 80l20-10M154 80l-20-10', 4) + eyes(12, 14, 2.8) + `<ellipse cx="120" cy="125" rx="11" ry="13" fill="#7C1F2B" stroke="${INK}" stroke-width="4"/>` + drop(176, 60, 1.25) + drop(62, 66, 1.1) + drop(184, 98, .8),
  cry: GLOOM + stroke('M88 78l20-9M152 78l-20-9', 4) + `<path d="M90 98h20v34q-10 8-20 0zM130 98h20v34q-10 8-20 0z" fill="#BFE6FF" stroke="${INK}" stroke-width="3"/>` + stroke('M90 94q11 9 22 0M128 94q11 9 22 0') + `<path d="M108 130q12-16 24 0z" fill="#7C1F2B" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`,
  laugh: stroke('M88 72q11-8 22-1M130 71q11-7 22 1') + stroke('M90 96q11-14 22 0M128 96q11-14 22 0') + `<path d="M98 112h44c0 20-9 28-22 28s-22-8-22-28z" fill="#7C1F2B" stroke="${INK}" stroke-width="4.500" stroke-linejoin="round"/><path d="M103 114h34v6h-34z" fill="#fff"/><path d="M108 134q12-10 24 0-12 8-24 0z" fill="#FF7A85"/>`,
  ko: stroke('M92 84l18 16M110 84l-18 16M130 84l18 16M148 84l-18 16') + stroke('M104 124q16-10 32 0') + `<path d="M122 120h13v12a6.500 6.500 0 0 1-13 0z" fill="#FF7A85" stroke="${INK}" stroke-width="3.500"/>`};
const hand = (x, y, rot, skin) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-13 14c-6-12-4-26 6-28 12-4 22 4 22 16l-3 14z" fill="${skin}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
function armsOf(mood, L) {
  const sleeve = d => `<path d="${d}" fill="${L.coat}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  // Tự tin thì chỉ tay thuyết trình, hoảng thì ôm đầu.
  if (mood === 'smug' || mood === 'nervous') return sleeve('M190 244c14-20 20-44 18-66l-26-2c0 18-6 32-18 44z') + hand(196, 166, 4, L.skin) + stroke('M1-14v-22', 12) + stroke('M1-14v-22', 4.5, L.skin) + '</g>';
  if (mood === 'shock' || mood === 'cry') return sleeve('M40 244c-14-34-10-74 10-104l24 12c-10 24-12 46-2 70z') + sleeve('M200 244c14-34 10-74-10-104l-24 12c10 24 12 46 2 70z') + hand(68, 128, 24, L.skin) + '</g>' + hand(170, 128, -24, L.skin) + '</g>';
  return '';
}
function person(emoji, mood) {
  const L = LOOKS[emoji] || DEFAULT_LOOK, hair = html => `<g fill="${L.hair}" stroke="${INK}" stroke-width="5" stroke-linejoin="round">${html}</g>`;
  const glasses = L.glasses ? `<g fill="#fff" fill-opacity=".18" stroke="${INK}" stroke-width="4"><rect x="82" y="76" width="35" height="32" rx="12"/><rect x="123" y="76" width="35" height="32" rx="12"/>${stroke('M117 88h6', 4)}${mood === 'cry' || mood === 'ko' ? stroke('M128 80l8 10-5 6 9 10', 2.5) : ''}</g>` : '';
  const stars = mood === 'ko' ? [[52, 34, 13], [120, -6, 16], [188, 34, 13]].map(([x, y, r]) => `<path class="dizzy" transform="translate(${x} ${y}) scale(${r / 10})" d="M0-10L3-3 10-3 4.500 2 6.500 9 0 5-6.500 9-4.500 2-10-3-3-3z" fill="#FFD25E" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"/>`).join('') : '';
  return `<svg class="person ${mood}" viewBox="0 -24 240 264" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g class="body">
    <g class="head">${hair(HAIR_BACK[L.cut])}</g>
    <path d="M28 246c0-48 28-66 64-74h56c36 8 64 26 64 74z" fill="${L.coat}" stroke="${INK}" stroke-width="5"/>
    <path d="M94 170l26 46 26-46z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>${stroke('M94 170l-14 24 24 10-8 40M146 170l14 24-24 10 8 40', 4)}
    <path d="M106 138v30q14 16 28 0v-30z" fill="${L.skin}" stroke="${INK}" stroke-width="5"/>
    <g class="head"><path d="M74 90q-12-4-11 9t14 13M166 90q12-4 11 9t-14 13" fill="${L.skin}" stroke="${INK}" stroke-width="5"/><path d="M74 84c0-32 18-52 46-52s46 20 46 52c0 40-20 66-46 66S74 124 74 84z" fill="${L.skin}" stroke="${INK}" stroke-width="5"/>
    ${mood === 'laugh' || mood === 'sweat' ? '<g fill="#FF8A8A" fill-opacity=".55"><circle cx="86" cy="113" r="8"/><circle cx="154" cy="113" r="8"/></g>' : ''}${hair(HAIR_FRONT[L.cut])}${FACE[mood]}${glasses}</g>
    ${armsOf(mood, L)}</g>${stars}</svg>`;
}
const moodOf = ({flip, laugh, wreck, sweat}) => flip ? 'ko' : laugh ? 'laugh' : wreck >= 4 ? 'cry' : wreck === 3 ? 'shock' : wreck === 2 || sweat ? 'sweat' : wreck === 1 ? 'nervous' : 'smug';

// Cảnh phòng họp. Màu tường đổi theo tâm trạng, xem .room trong style.css.
function sceneHtml(opp, mood, extra) {
  return `<div class="wall" aria-hidden="true"></div>${person(opp[0], mood)}
    <div class="table"><span class="plate">${esc(opp[2])}<small>${esc(opp[3])}</small></span>
    <svg class="props" viewBox="0 0 150 60" aria-hidden="true"><g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M8 42h62v8H8z" fill="#FFD25E"/><path d="M13 32h62v10H13z" fill="#5AA9FF"/><path d="M6 23h60v9H6z" fill="#fff"/><path d="M130 24h8a7 7 0 0 1 0 16h-8" fill="none"/><path d="M98 16h33v34h-33z" fill="#fff"/><path d="M98 28h33v10H98z" fill="#E5484D"/></g></svg></div>${extra || ''}`;
}

/* ---------- Biểu tượng ---------- */
const icon = (body, cls) => `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
const line = (d, w = 4) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const HEART = `<path d="M12 21C5 15 2 12 2 7.800A5 5 0 0 1 12 6a5 5 0 0 1 10 1.800C22 12 19 15 12 21z" fill="var(--h,#E5484D)" stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"/>`;
const IC = {
  ok: icon(line('M5 13l5 5L19 7')), no: icon(line('M6 6l12 12M18 6L6 18')), heart: icon(HEART),
  star: icon('<path d="M12 2l3 7 7.500.6-5.700 5 1.800 7.400L12 18l-6.600 4 1.800-7.400-5.700-5L9 9z" fill="var(--s,#FFD25E)" stroke="#1E2840" stroke-width="2" stroke-linejoin="round"/>'),
  broken: icon(HEART + '<path d="M13 5l-4 6 5 3-3 6" fill="none" stroke="#1E2840" stroke-width="2.500" stroke-linejoin="round"/>'),
  target: icon(`<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="12" cy="12" r="2.500" fill="currentColor"/>`)};

/* ---------- Hiệu ứng ---------- */
// Bong bóng gai kiểu truyện tranh, dùng cho câu hô và điểm.
function burst(points, inner, seed = 0) {
  return Array.from({length: points * 2}, (_, k) => {
    const a = k / points * Math.PI, r = k % 2 ? inner : 50 - (k * 7 + seed) % 9;
    return `${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`;
  }).join(' ');
}
const burstSvg = (fill, points = 18, inner = 36) => `<svg class="burst" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="${burst(points, inner)}" fill="${INK}" transform="translate(1.500 2.500)"/><polygon points="${burst(points, inner)}" fill="${fill}" stroke="${INK}" stroke-width="5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
// Cánh tay chỉ thẳng khi phản đối.
const POINTING = `<svg class="pointing" viewBox="0 0 420 150" aria-hidden="true"><g stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><path d="M250 38l180-14v112l-180-14z" fill="#2459C4"/><path d="M226 34h30v94h-30z" fill="#fff"/><path d="M228 42c-28-10-62-8-84 4l-126 2c-16 2-16 26 0 27l106 3c-2 26 12 46 40 48 24 2 46 0 64-6z" fill="#F6CBA4"/><path d="M124 78c14 4 34 4 48-2M130 98c14 4 30 3 42-2M142 114c10 3 20 2 30-2" fill="none"/></g></svg>`;
const TABLE = `<svg class="tb" viewBox="0 0 200 120" aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M34 34h14v78H34zM152 34h14v78h-14z" fill="#A85B22"/><path d="M10 14h180v24H10z" fill="#E08A3C"/></g></svg>`;
const DOOR = `<svg class="dr" viewBox="0 0 120 150" aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M10 6h100v140H10z" fill="#17203A"/><path d="M10 6l64 18v116l-64 6z" fill="#E08A3C"/><circle cx="60" cy="86" r="5" fill="#FFD25E"/></g></svg>`;
