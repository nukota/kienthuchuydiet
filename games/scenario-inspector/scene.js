'use strict';
// Hình vẽ của game: phòng xử án, tác giả bộ scenario ở bục khai, búa và biểu tượng. Không chứa luật chơi.
const INK = '#33291F';

/* ---------- Người khai ---------- */
// Ngoại hình chọn theo emoji đầu tiên của opp trong dữ liệu. Emoji lạ thì dùng DEFAULT_LOOK.
const LOOKS = {
  '👩‍🏫': {skin: '#F6CBA4', hair: '#5A2E22', coat: '#A86058', cut: 'bun', glasses: true},
  '👩‍💼': {skin: '#FAD7B5', hair: '#2F2A2C', coat: '#7D7292', cut: 'long'},
  '🧑‍💻': {skin: '#E9B48A', hair: '#2F2A2C', coat: '#5F8272', cut: 'short'},
  '👨‍💻': {skin: '#E9B48A', hair: '#3A2A22', coat: '#B0855C', cut: 'short', glasses: true}};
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
const GLOOM = stroke('M94 48v20M106 44v26M118 43v28M130 44v26M142 48v20', 3, '#8A7F96');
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

// Huy hiệu cán cân, dùng trên tường, trong thẻ kết quả và hiệu ứng.
const scales = (c, w = 5) => `<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="M50 18v60M34 82h32M22 30q28-14 56 0"/><path d="M22 30L10 56h24zM78 30L66 56h24z"/></g><path d="M8 56h28q-3 12-14 12T8 56zM64 56h28q-3 12-14 12T64 56z" fill="${c}"/><circle cx="50" cy="17" r="5" fill="${c}"/>`;
const SCALES_ART = `<svg class="art" viewBox="0 0 100 100" aria-hidden="true">${scales('#8A6A2F')}</svg>`;

// Tường gỗ, cột và huy hiệu. Vẽ nhạt để không tranh chỗ với lời khai.
const panel = x => `<path d="M${x} 24h96v76H${x}z" fill="none" stroke="var(--trim)" stroke-width="3"/><path d="M${x + 9} 33h78v58H${x + 9}z" fill="none" stroke="var(--trim)" stroke-width="1.500"/>`;
const column = x => `<path d="M${x} 14h44v106H${x}z" fill="#F4ECDB"/><path d="M${x + 9} 24v90M${x + 18} 24v90M${x + 27} 24v90M${x + 36} 24v90" stroke="var(--trim)" stroke-width="2.500"/><path d="M${x - 7} 4h58v12H${x - 7}zM${x - 5} 114h54v8H${x - 5}z" fill="#E6D8BC"/>`;
const COURT = `<svg class="court" viewBox="0 0 700 172" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g transform="translate(0 6)">${[14, 124, 234, 344].map(panel).join('')}</g>
  <path d="M0 130h700v42H0z" fill="#B99B77"/><path d="M0 130h700" stroke="#8F7050" stroke-width="4"/><path d="M0 143h700" stroke="#A98A65" stroke-width="2"/><g transform="translate(0 8)">${column(462)}${column(650)}</g>
  <circle cx="580" cy="50" r="38" fill="#F4ECDB" stroke="#B08A45" stroke-width="4"/><g transform="translate(552 20) scale(.56)">${scales('#A07C38')}</g></svg>`;
// Búa và đế gõ. Trục xoay của .mallet ở cuối cán (400, 206), xem style.css.
const GAVEL_PARTS = `<g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"><path d="M24 286h192l10 24H14z" fill="#6E4A30"/><path d="M42 264h156v22H42z" fill="#8C6242"/>
  <g class="mallet"><path d="M160 196l206-5q30-3 34 14 0 18-34 15l-206-6z" fill="#A67A52"/><path d="M190 201l150-4" stroke="#C99C72" stroke-width="5"/><path d="M82 150h76v106H82z" fill="#8C6242"/><path d="M96 168v70" stroke="#A97B55" stroke-width="7"/><path d="M74 144h92v24H74zM74 238h92v24H74z" fill="#7A5236"/><path d="M82 180h76M82 226h76" stroke="#D9B25F" stroke-width="7"/></g></g>`;
const GAVEL = `<svg class="gavel" viewBox="0 130 420 186" aria-hidden="true">${GAVEL_PARTS}</svg>`;
// Cú gõ lớn: vòng chấn động, tia và bụi bật ra từ đế.
const SLAM = `<svg viewBox="0 0 420 330" aria-hidden="true"><ellipse class="ring" cx="120" cy="276" rx="110" ry="26"/><ellipse class="ring r2" cx="120" cy="276" rx="110" ry="26"/>
  <g class="rays">${[[-172, 60], [-152, 74], [-128, 60], [-52, 60], [-28, 74], [-8, 60]].map(([a, n]) => `<path transform="translate(120 262) rotate(${a})" d="M104-5L${104 + n} 0 104 5z"/>`).join('')}</g>
  ${GAVEL_PARTS}<g class="dust">${[[-1, 34, 15], [-1, 6, 10], [1, 212, 15], [1, 238, 10]].map(([d, x, r]) => `<circle class="${d < 0 ? 'l' : ''}" cx="${x}" cy="292" r="${r}"/>`).join('')}</g></svg>`;

// Phòng xử án nhìn từ ghế thẩm phán. Màu tường ngả nhẹ theo tâm trạng, xem .room trong style.css.
function sceneHtml(opp, mood, extra) {
  return `${COURT}${person(opp[0], mood)}<div class="stand"><span class="plate">${esc(opp[2])}<small>${esc(opp[3])}</small></span></div>${GAVEL}${extra || ''}`;
}

/* ---------- Biểu tượng ---------- */
const icon = (body, cls) => `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
const line = (d, w = 4) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const HEART = `<path d="M12 21C5 15 2 12 2 7.800A5 5 0 0 1 12 6a5 5 0 0 1 10 1.800C22 12 19 15 12 21z" fill="var(--h,#B5534C)" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
const IC = {
  ok: icon(line('M5 13l5 5L19 7')), no: icon(line('M6 6l12 12M18 6L6 18')), heart: icon(HEART),
  star: icon(`<path d="M12 2l3 7 7.500.6-5.700 5 1.800 7.400L12 18l-6.600 4 1.800-7.400-5.700-5L9 9z" fill="var(--s,#D9B25F)" stroke="${INK}" stroke-width="1.800" stroke-linejoin="round"/>`),
  broken: icon(HEART + `<path d="M13 5l-4 6 5 3-3 6" fill="none" stroke="${INK}" stroke-width="2"/>`),
  stamp: icon('<path d="M9 3h6v3l-1 4v3h6v5H4v-5h6v-3L9 6zM4 20h16v2H4z" fill="currentColor"/>'),
  gavel: icon('<path d="M9 2l8 8-4 4-8-8zM12.500 14.500l1.800-1.800 7.700 7.500-2 2zM2 20h9v2.500H2z" fill="currentColor"/>'),
  book: icon(line('M12 6C9 4 6 4 3 4.500v14C6 18 9 18 12 20c3-2 6-2 9-1.500v-14C18 4 15 4 12 6zM12 6v14', 2.4))};
