/* お店の共通データ：料金、カート、見本の会員。全ページで最初に読み込みます */
const Memor = (() => {
  /* ---------- 料金（税込・仮）。決まったらここを書き換えます ---------- */
  const SIZE  = {s: ['15cm角', 4400], m: ['20cm角', 6600], l: ['A4横', 8800]};
  const COVER = {soft: ['ソフトカバー', 0], hard: ['ハードカバー', 2200]};
  const PAGES = {20: ['20ページ', 0], 32: ['32ページ', 1650], 48: ['48ページ', 3300]};
  const FSIZE = {f8: ['8インチ', 16500], f10: ['10インチ', 22000]};
  const SET_OFF = 2200, SHIPPING = 770;
  const TYPE  = {paper: 'フォトアルバム', frame: 'デジタルフォトフレーム', set: 'アルバムとフレームのセット'};
  const COLOR = {red: ['あか', '#DC1E17', '#fff'], blue: ['あお', '#0B5CAD', '#fff'], yellow: ['きいろ', '#FFD100', '#231815'], green: ['みどり', '#00854A', '#fff'], white: ['しろ', '#FFFFFF', '#231815']};
  const WOOD = '#E0B982';
  const SHOOTS = ['3歳の誕生日の写真', '家族写真', '保管中の写真ぜんぶ']; /* 見本の撮影データ */

  const yen = n => n.toLocaleString('ja-JP') + '円';
  const album = o => SIZE[o.size][1] + COVER[o.cover][1] + PAGES[o.pages][1];
  const price = o => o.type === 'paper' ? album(o) : o.type === 'frame' ? FSIZE[o.fsize][1] : album(o) + FSIZE[o.fsize][1] - SET_OFF;
  const detail = o => [o.type !== 'frame' && `アルバム：${SIZE[o.size][0]}／${COVER[o.cover][0]}／${PAGES[o.pages][0]}／表紙：${COLOR[o.color][0]}`, o.type !== 'frame' && o.title && `文字「${o.title}」`, o.type !== 'paper' && `フレーム：${FSIZE[o.fsize][0]}／木製ナチュラル`].filter(Boolean).join('、');

  /* ---------- この端末のブラウザにだけ残すもの ---------- */
  const load = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const save = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const ok = o => o && TYPE[o.type] && SIZE[o.size] && COVER[o.cover] && PAGES[o.pages] && FSIZE[o.fsize] && COLOR[o.color] && o.qty > 0;
  const saved = load('memor-cart2'), cart = Array.isArray(saved) ? saved.filter(ok) : [];
  let member = load('memor-member');
  if (!member || typeof member.name !== 'string' || !Array.isArray(member.kids)) member = null;

  const KEYS = ['type', 'size', 'cover', 'pages', 'color', 'title', 'fsize'];
  const count = () => cart.reduce((a, o) => a + o.qty, 0), sub = () => cart.reduce((a, o) => a + price(o) * o.qty, 0);
  /* ヘッダーのカートの数と、ログインの表示 */
  const header = () => {
    const n = count();
    document.querySelectorAll('[data-count]').forEach(e => { e.textContent = n; e.hidden = !n && e.classList.contains('badge'); });
    document.querySelectorAll('[data-cart]').forEach(a => a.setAttribute('aria-label', `カート、${n}点`));
    document.querySelectorAll('[data-account]').forEach(a => {
      a.href = (document.documentElement.dataset.in === 'pages' ? '' : 'pages/') + (member ? 'mypage.html' : 'login.html');
      if (a.classList.contains('ico')) a.setAttribute('aria-label', member ? 'マイページ' : 'ログイン'); else a.textContent = member ? 'マイページ' : 'ログイン';
    });
  };
  const keep = () => { cart.forEach((o, i) => o.qty < 1 && cart.splice(i, 1)); save('memor-cart2', cart); header(); };
  const add = o => { const same = cart.find(c => KEYS.every(k => c[k] === o[k])); same ? same.qty++ : cart.push({...o, qty: 1}); keep(); };
  const sign = m => { member = m; save('memor-member', m); header(); };
  const el = (t, text, cls) => { const e = document.createElement(t); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
  return {SIZE, COVER, PAGES, FSIZE, TYPE, COLOR, WOOD, SHOOTS, SET_OFF, SHIPPING, KEYS, cart, yen, price, detail, count, sub, header, keep, add, sign, el, get member() { return member; }};
})();
