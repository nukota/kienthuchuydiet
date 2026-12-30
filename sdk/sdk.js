// Cầu nối giữa game và cổng. Cách dùng: xem sdk/README.md.
// Mọi game đều nạp file này, nên không sửa khi đang làm một game.
(function () {
  'use strict';
  const inPortal = window.parent !== window;
  const folder = decodeURIComponent(location.pathname.split('/').slice(-2)[0]);
  // Mở riêng game: thêm ?topic=<id đề> vào địa chỉ để chơi thử một đề như trong hành trình.
  const wanted = new URLSearchParams(location.search).get('topic');
  const DEV_KEY = 'skilllab-dev:' + folder + (wanted ? '/' + wanted : '');
  const TOPICS = new URL('../topics/', document.currentScript.src).href;

  // JSON hóa trước khi gửi để dữ liệu ở cổng và khi chạy riêng luôn giống nhau.
  const plain = value => JSON.parse(JSON.stringify(value === undefined ? null : value));
  const send = (type, data) => window.parent.postMessage({ skilllab: 1, type, data: plain(data) }, '*');

  // Khi mở riêng game (không qua cổng), hiện thông báo thay cho cổng.
  function devNote(text) {
    console.info('[SkillLab]', text);
    let el = document.getElementById('skilllab-dev-note');
    if (!el) {
      el = document.createElement('div');
      el.id = 'skilllab-dev-note';
      el.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:99999;background:#1E1E1E;color:#fff;' +
        'padding:8px 12px;border-radius:8px;font:13px/1.4 system-ui,sans-serif;pointer-events:none';
      document.body.appendChild(el);
    }
    el.textContent = 'Chạy riêng: ' + text;
    clearTimeout(devNote.timer);
    devNote.timer = setTimeout(() => el.remove(), 4000);
  }

  function readDevSave() {
    try { return JSON.parse(localStorage.getItem(DEV_KEY)); } catch (e) { return null; }
  }

  /* ---------- Nội dung đề, để trong topics/ ---------- */
  let loaded = null;   // dữ liệu do file đang nạp gửi vào
  window.registerTopic = window.registerContent = data => { loaded = data; };
  function loadFile(path) {
    return new Promise((resolve, reject) => {
      const el = document.createElement('script');
      loaded = null;
      el.src = TOPICS + path;
      el.onload = () => resolve(loaded);
      el.onerror = () => reject(new Error(`Không tìm thấy topics/${path}.`));
      document.head.append(el);
    });
  }
  // Nạp phần chung của đề và phần riêng của game này. Thiếu một trong hai là lỗi, không lấy đề khác thay thế.
  async function loadTopic(id) {
    if (!/^[a-z0-9-]+$/.test(id)) throw new Error(`Tên đề "${id}" không hợp lệ.`);
    const topic = await loadFile(`${id}/topic.js`);
    if (!topic) throw new Error(`topics/${id}/topic.js không gọi registerTopic({...}), hoặc bị lỗi cú pháp.`);
    if (topic.id !== id) throw new Error(`id trong topics/${id}/topic.js là "${topic.id}", cần trùng tên thư mục.`);
    const content = await loadFile(`${id}/${folder}.js`);
    if (!content) throw new Error(`topics/${id}/${folder}.js không gọi registerContent({...}), hoặc bị lỗi cú pháp.`);
    return { topic, content };
  }
  async function firstTopic() {
    await loadFile('registry.js');
    if (!window.TOPICS || !window.TOPICS.length) throw new Error('topics/registry.js chưa có đề nào.');
    return window.TOPICS[0];
  }
  function showError(message) {
    console.error('[SkillLab]', message);
    const box = document.createElement('div');
    box.setAttribute('role', 'alert');
    box.style.cssText = 'max-width:560px;margin:15vh auto;padding:20px 24px;border:2px solid #B3261E;border-radius:12px;background:#fff;color:#1E1E1E;font:16px/1.6 system-ui,sans-serif';
    const title = document.createElement('strong');
    title.textContent = 'Đề này chưa có đủ nội dung cho game';
    const text = document.createElement('p');
    text.style.margin = '8px 0 0';
    text.textContent = message;
    box.append(title, text);
    document.body.replaceChildren(box);
  }

  window.SkillLab = {
    ready(start, options) {
      const begin = async data => {
        let more = { topic: null, content: null };
        try {
          const id = data.lesson || (options && options.topic ? await firstTopic() : null);
          if (id) more = await loadTopic(id);
        } catch (e) { return showError(e.message); }
        start({ ...data, ...more });
      };
      if (!inPortal) return begin({ player: 'Người chơi thử', save: readDevSave(), lesson: wanted, notes: [] });
      window.addEventListener('message', function onInit(ev) {
        if (ev.source !== window.parent || !ev.data || ev.data.skilllab !== 1 || ev.data.type !== 'init') return;
        window.removeEventListener('message', onInit);
        begin(ev.data.data);
      });
      send('ready');
    },

    save(state) {
      if (inPortal) return send('save', state);
      try { localStorage.setItem(DEV_KEY, JSON.stringify(plain(state))); } catch (e) { console.warn('[SkillLab] Không lưu được:', e); }
    },

    note(items) {
      if (items != null && !Array.isArray(items)) throw new Error('SkillLab.note cần một mảng, hoặc null khi bắt đầu lượt mới.');
      if (inPortal) return send('note', items);
      if (items) devNote(`ghi ${items.length} ý cho ải sau`);
    },

    finish(result) {
      const r = result || {};
      const ok = Number.isFinite(r.score) && Number.isFinite(r.maxScore) && r.maxScore > 0 &&
        r.score >= 0 && r.score <= r.maxScore && typeof r.passed === 'boolean';
      if (!ok) throw new Error('SkillLab.finish cần { score, maxScore, passed }, với 0 <= score <= maxScore và passed là true/false.');
      const clean = { score: r.score, maxScore: r.maxScore, passed: r.passed };
      if (inPortal) return send('finish', clean);
      devNote(`kết thúc ${clean.score}/${clean.maxScore}, ${clean.passed ? 'đạt' : 'chưa đạt'}`);
    },

    exit() {
      if (inPortal) return send('exit');
      devNote('game gọi exit(), trên cổng sẽ quay về danh sách game');
    }
  };
})();
