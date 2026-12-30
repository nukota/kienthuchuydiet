// Hiệu ứng hé lộ minigame, gồm revealStops cho bản đồ và revealSteps cho thanh lộ trình.
// Trên bản đồ, chạy một lần khi người chơi về bản đồ sau khi đạt ải.
// Đốm sáng rời ải vừa đạt, chạy theo đường chính tới ngã rẽ rồi vẽ ra con đường mới. Tới nơi thì mây tụ lại và bung ra thẻ minigame.
// revealStops(map, items): items là [{ key, stop, from, color, shown }], stop và from là thẻ minigame và thẻ ải trên bản đồ,
// shown được gọi khi thẻ minigame đã hiện. Máy đặt chế độ giảm chuyển động thì thẻ hiện ngay.
(function () {
  'use strict';
  const SPEED = 0.26;       // px mỗi ms
  const STEP = 4;           // khoảng cách giữa hai điểm lấy mẫu trên đường, px
  const COLORS = ['#FFD84D', '#FF6F91', '#7FD8C8', '#8DB8FF', '#fff'];
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  const rand = (min, max) => min + Math.random() * (max - min);

  function badge(item) {
    const el = document.createElement('span');
    el.className = 'new';
    el.textContent = 'Mới!';
    item.stop.firstElementChild.append(el);
  }

  // Lớp vẽ hiệu ứng phủ lên host, tọa độ tính theo góc trên trái của host.
  function effects(host) {
    const fx = document.createElement('div');
    fx.className = 'fx';
    fx.setAttribute('aria-hidden', 'true');
    host.append(fx);
    // Đo lại vị trí host mỗi lần, vì trang có thể đang cuộn.
    const centerOf = el => { const r = el.getBoundingClientRect(), m = host.getBoundingClientRect(); return { x: r.left - m.left + r.width / 2, y: r.top - m.top + r.height / 2 }; };
    const add = (cls, { x, y }, color) => {
      const el = document.createElement('i');
      el.className = cls;
      el.style.cssText = `left:${x}px;top:${y}px;--c:${color}`;
      fx.append(el);
      return el;
    };
    const fly = (el, frames, options) => { el.animate(frames, { fill: 'both', ...options }).onfinish = () => el.remove(); };
    const spark = (at, color) => fly(add('spark', { x: at.x + rand(-9, 9), y: at.y + rand(-9, 9) }, Math.random() < .5 ? color : '#FFF3B0'),
      [{ transform: `scale(${rand(.6, 1.7)})`, opacity: 1 }, { transform: `translate(${rand(-34, 34)}px,${rand(-30, 44)}px) rotate(${rand(-180, 180)}deg) scale(0)`, opacity: .2 }],
      { duration: rand(500, 1000), easing: 'ease-out' });
    return { fx, centerOf, add, fly, spark };
  }

  window.revealStops = function (map, items) {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
      items.forEach(item => { badge(item); item.shown(); });
      return;
    }
    items.forEach(item => item.stop.classList.add('veiled'));
    // Bản đồ được gắn vào trang ngay sau lời gọi này, đợi một khung hình để đo được vị trí.
    requestAnimationFrame(() => { if (map.isConnected) play(map, items); });
  };

  async function play(map, items) {
    const svg = [...map.querySelectorAll('.road')].find(el => getComputedStyle(el).display !== 'none');
    const { fx, centerOf, add, fly, spark } = effects(map);
    const box = map.getBoundingClientRect();
    const sx = box.width / svg.viewBox.baseVal.width, sy = box.height / svg.viewBox.baseVal.height;
    // Các điểm cách đều trên một path, đổi sang px của bản đồ.
    function sample(path) {
      const total = path.getTotalLength(), points = [];
      let length = 0, last = null;
      for (let i = 0; i <= 600; i++) {
        const p = path.getPointAtLength(total * i / 600), at = { x: p.x * sx, y: p.y * sy };
        if (last) length += Math.hypot(at.x - last.x, at.y - last.y);
        last = at;
        if (!points.length || i === 600 || length - points.at(-1).length >= STEP) points.push({ ...at, length });
      }
      return points;
    }
    const nearest = (points, to) => points.reduce((best, p, i) => Math.hypot(p.x - to.x, p.y - to.y) < Math.hypot(points[best].x - to.x, points[best].y - to.y) ? i : best, 0);

    const main = sample(svg.querySelector('[data-road="main"]'));
    const runs = items.map(item => {
      const paths = [...svg.querySelectorAll('[data-road]')].filter(p => p.dataset.road === item.key);
      const full = paths.length ? paths[0].getAttribute('d') : '';
      const branch = paths.length ? sample(paths[0]) : [];
      paths.forEach(p => p.setAttribute('d', ''));
      const start = nearest(main, centerOf(item.from));
      const lead = branch.length ? main.slice(start, nearest(main, branch[0]) + 1) : [];
      return { item, paths, full, branch, lead };
    });

    // Cuộn để thấy cả ải vừa đạt lẫn chỗ minigame sắp hiện.
    const rects = items.flatMap(item => [item.from, item.stop]).map(el => el.getBoundingClientRect());
    const top = Math.min(...rects.map(r => r.top)) - 24, bottom = Math.max(...rects.map(r => r.bottom)) + 24;
    if (top < 0 || bottom > innerHeight) scrollBy({ top: Math.max(bottom - innerHeight, Math.min(top, (top + bottom - innerHeight) / 2)), behavior: 'smooth' });

    await wait(550);
    if (!map.isConnected) return;
    map.classList.add('dusk');
    new Set(items.map(item => item.from)).forEach(from => {
      from.firstElementChild.animate([{ transform: 'none' }, { transform: 'scale(1.14) rotate(-3deg)' }, { transform: 'scale(.96) rotate(2deg)' }, { transform: 'none' }], { duration: 650, easing: 'ease-in-out' });
      fly(add('ring', centerOf(from), '#FFD84D'), [{ transform: 'scale(.3)', opacity: 1 }, { transform: 'scale(2)', opacity: 0 }], { duration: 800, easing: 'ease-out' });
    });
    await wait(500);
    await Promise.all(runs.map(async run => { await travel(run); await burst(run.item); }));
    await wait(500);
    map.classList.remove('dusk');
    await wait(2600);
    fx.remove();

    function travel({ item, paths, full, branch, lead }) {
      if (!branch.length) return null;
      const leadLength = lead.length ? lead.at(-1).length - lead[0].length : 0;
      const total = leadLength + branch.at(-1).length;
      const comet = add('comet', lead[0] || branch[0], item.color);
      comet.animate([{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 250 });
      return new Promise(resolve => {
        let start = null, lastSpark = 0;
        (function frame(now) {
          if (!map.isConnected) return;   // người chơi đã rời bản đồ, lần sau chạy lại từ đầu
          if (start === null) start = now;
          const gone = Math.min((now - start) * SPEED, total);
          const drawn = branch.filter(p => p.length <= gone - leadLength);
          const at = drawn.at(-1) || lead.findLast(p => p.length - lead[0].length <= gone) || branch[0];
          if (drawn.length) {
            const d = 'M' + drawn.map(p => `${p.x / sx} ${p.y / sy}`).join('L');
            paths.forEach(p => p.setAttribute('d', d));
          }
          comet.style.left = at.x + 'px';
          comet.style.top = at.y + 'px';
          if (now - lastSpark > 28) {
            lastSpark = now;
            spark(at, item.color);
          }
          if (gone < total) return requestAnimationFrame(frame);
          paths.forEach(p => p.setAttribute('d', full));
          fly(comet, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(2.4)', opacity: 0 }], { duration: 300 });
          resolve();
        })(performance.now());
      });
    }

    async function burst(item) {
      const center = centerOf(item.stop);
      // Mây tụ lại che kín chỗ của thẻ, rung lên rồi bung ra.
      const cloud = add('cloud', { x: 0, y: 0 }, '#fff');
      const puffs = Array.from({ length: 11 }, (_, i) => {
        const angle = i / 10 * Math.PI * 2, size = i === 10 ? 120 : rand(66, 92), spread = i === 10 ? 0 : 1;   // cụm cuối nằm giữa
        const el = add('puff', { x: center.x + Math.cos(angle) * 56 * spread, y: center.y + Math.sin(angle) * 50 * spread }, '#fff');
        cloud.append(el);
        el.style.width = el.style.height = size + 'px';
        el.style.margin = -size / 2 + 'px';
        el.animate([{ transform: `translate(${Math.cos(angle) * 60}px,${Math.sin(angle) * 60}px) scale(0)` }, { transform: 'scale(1.12)', offset: .5 }, { transform: 'scale(.94)', offset: .7 }, { transform: 'scale(1.08)' }],
          { duration: 620, delay: rand(0, 130), fill: 'both', easing: 'ease-out' });
        return { el, angle, spread };
      });
      await wait(760);
      if (!map.isConnected) return;
      puffs.forEach(({ el, angle, spread }) => fly(el, [{ transform: 'scale(1.08)' }, { transform: `translate(${Math.cos(angle) * 130 * spread}px,${Math.sin(angle) * 95 * spread}px) scale(0)` }], { duration: 620, easing: 'cubic-bezier(.15,.7,.4,1)' }));
      fly(add('ring', center, item.color), [{ transform: 'scale(.4)', opacity: 1 }, { transform: 'scale(3)', opacity: 0 }], { duration: 900, easing: 'ease-out' });
      for (let i = 0; i < 34; i++) {
        const angle = rand(0, Math.PI * 2), far = rand(70, 190), x = Math.cos(angle) * far, y = Math.sin(angle) * far * .8 - 50, spin = rand(-540, 540);
        fly(add(i % 4 ? 'bit' : 'spark', center, i % 3 ? COLORS[i % COLORS.length] : item.color),
          [{ transform: 'scale(.4)', opacity: 1, easing: 'cubic-bezier(.1,.7,.4,1)' },
            { transform: `translate(${x}px,${y}px) rotate(${spin}deg) scale(${rand(.9, 1.5)})`, opacity: 1, offset: .4, easing: 'ease-in' },
            { transform: `translate(${x * 1.15}px,${y + rand(90, 170)}px) rotate(${spin * 1.8}deg) scale(.8)`, opacity: 0 }],
          { duration: rand(1300, 2200) });
      }
      badge(item);
      item.stop.classList.remove('veiled');
      item.stop.firstElementChild.animate([{ transform: 'translateY(26px) scale(.2) rotate(-14deg)' }, { transform: 'translateY(-20px) scale(1.18) rotate(6deg)', offset: .38 }, { transform: 'translateY(4px) scale(.93) rotate(-3deg)', offset: .62 }, { transform: 'translateY(-5px) scale(1.04) rotate(1deg)', offset: .8 }, { transform: 'none' }],
        { duration: 950, easing: 'ease-out' });
      item.shown();
    }
  }

  // Hé lộ minigame trên thanh lộ trình: game và các mốc khác tối đi, đốm sáng bay từ giữa màn hình lên đúng chỗ của mốc mới,
  // mốc bật ra và một bảng nhỏ chỉ vào nó. play là khung chơi, items là [{ key, title, icon, url, color }].
  // landed(key) được gọi khi mốc bật ra. Lớp tối không chặn bấm, người chơi vẫn dùng game bình thường.
  window.revealSteps = async function (play, items, landed) {
    const bar = play.querySelector('.bar'), stage = play.querySelector('.stage');
    const stepOf = item => [...bar.querySelectorAll('.step')].find(el => el.dataset.key === item.key);   // thanh có thể vẽ lại giữa chừng
    const open = item => { landed(item.key); const el = stepOf(item); el.classList.remove('pending'); el.classList.add('fresh'); };
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
      items.forEach(open);
      return callout(play, items, stepOf);
    }
    await wait(500);   // để người chơi kịp thấy kết quả
    if (!play.isConnected) return;
    const { fx, centerOf, add, fly, spark } = effects(play);
    play.classList.add('spot');
    await wait(250);
    await Promise.all(items.map(async (item, i) => {
      await wait(i * 420);
      if (!play.isConnected) return;
      const from = centerOf(stage), comet = add('comet', from, item.color);
      comet.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.5)', offset: .7 }, { transform: 'scale(1.2)' }], { duration: 380, fill: 'both' });
      fly(add('ring', from, item.color), [{ transform: 'scale(.2)', opacity: 1 }, { transform: 'scale(1.8)', opacity: 0 }], { duration: 700, easing: 'ease-out' });
      await wait(380);
      await new Promise(resolve => {
        const start = performance.now(), side = (i % 2 ? -1 : 1) * Math.min(220, play.clientWidth * .28);
        let lastSpark = 0;
        (function frame(now) {
          if (!play.isConnected) return;
          const t = Math.min(Math.max(0, now - start) / 850, 1), k = t * t * (3 - 2 * t), to = centerOf(stepOf(item));
          const bend = { x: (from.x + to.x) / 2 + side, y: (from.y + to.y) / 2 };
          const mix = axis => (1 - k) ** 2 * from[axis] + 2 * k * (1 - k) * bend[axis] + k * k * to[axis];
          const at = { x: mix('x'), y: mix('y') };
          comet.style.left = at.x + 'px';
          comet.style.top = at.y + 'px';
          if (now - lastSpark > 22) { lastSpark = now; spark(at, item.color); }
          if (t < 1) return requestAnimationFrame(frame);
          resolve();
        })(start);
      });
      open(item);
      fly(comet, [{ transform: 'scale(1.2)', opacity: 1 }, { transform: 'scale(2.6)', opacity: 0 }], { duration: 350 });
      await wait(260);   // mốc đã mở đủ rộng, tâm không còn xê dịch nhiều
      if (!play.isConnected) return;
      const center = centerOf(stepOf(item).querySelector('b'));
      for (const delay of [0, 220]) fly(add('ring', center, item.color), [{ transform: 'scale(.2)', opacity: 1 }, { transform: 'scale(1.5)', opacity: 0 }], { duration: 850, delay, easing: 'ease-out' });
      for (let n = 0; n < 22; n++) {
        const x = rand(-130, 130), y = rand(20, 130), spin = rand(-540, 540);
        fly(add(n % 4 ? 'bit' : 'spark', center, n % 3 ? COLORS[n % COLORS.length] : item.color),
          [{ transform: 'scale(.4)', opacity: 1, easing: 'cubic-bezier(.1,.7,.4,1)' },
            { transform: `translate(${x}px,${y}px) rotate(${spin}deg) scale(1.1)`, opacity: 1, offset: .45, easing: 'ease-in' },
            { transform: `translate(${x * 1.15}px,${y + rand(60, 130)}px) rotate(${spin * 1.8}deg) scale(.7)`, opacity: 0 }],
          { duration: rand(1000, 1700) });
      }
    }));
    if (!play.isConnected) return;
    await wait(350);
    if (play.isConnected) callout(play, items, stepOf);
    await wait(2600);
    play.classList.remove('spot');
    fx.remove();
  };

  // Bảng nhỏ ngay dưới thanh, mũi tên chỉ vào mốc mới. Tự ẩn sau 8 giây, trừ khi người chơi đang trỏ hoặc focus vào nó.
  function callout(play, items, stepOf) {
    const box = document.createElement('div');
    box.className = 'callout';
    box.setAttribute('role', 'status');
    const title = document.createElement('strong');
    title.textContent = 'Minigame mới hé lộ!';
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = '✕';
    close.setAttribute('aria-label', 'Đóng');
    const links = items.map(item => {
      const a = document.createElement('a');
      a.href = item.url;
      a.style.setProperty('--c', item.color);
      a.textContent = `${item.icon} ${item.title} →`;
      return a;
    });
    box.append(title, close, ...links);
    play.append(box);

    function place() {
      const area = play.getBoundingClientRect(), marks = items.map(item => stepOf(item).getBoundingClientRect());
      const center = (marks[0].left + marks.at(-1).right) / 2 - area.left;
      const left = Math.max(10, Math.min(center - box.offsetWidth / 2, area.width - box.offsetWidth - 10));
      box.style.left = left + 'px';
      box.style.top = Math.max(...marks.map(r => r.bottom)) - area.top + 14 + 'px';
      box.style.setProperty('--tip', center - left + 'px');
    }
    place();
    const watch = new ResizeObserver(place);
    watch.observe(play.querySelector('.bar'));
    watch.observe(play.querySelector('.steps'));
    const hide = () => { clearInterval(timer); watch.disconnect(); box.remove(); };
    let left = 8;
    const timer = setInterval(() => { if (!box.isConnected || (!box.matches(':hover,:focus-within') && --left <= 0)) hide(); }, 1000);
    close.addEventListener('click', hide);
  }
})();
