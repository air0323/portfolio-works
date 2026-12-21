/* フォト商品の販売ページ：選ぶ → 見た目と料金が変わる → カートに入れる */
{
  const {SIZE, COVER, PAGES, FSIZE, TYPE, COLOR, SET_OFF, SHIPPING, KEYS, yen, price, detail} = Memor;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const form = $('#make');
  const now = () => { const d = new FormData(form), o = {}; KEYS.forEach(k => o[k] = (d.get(k) || '').trim()); return o; };

  /* ---------- 見本の絵 ---------- */
  const use = (s, x, y, w, h) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><use href="#s-${s}" width="400" height="300"/></svg>`;
  const front = (o, x, y, w, h) => { /* 表紙 */
    const [, bg, ink] = COLOR[o.color], m = w * .13, ph = h * .56;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.cover === 'hard' ? 5 : 2}" fill="${bg}" stroke="#231815" stroke-width="3"/><path d="M${x + w * .055} ${y + 2}V${y + h - 2}" stroke="#231815" stroke-width="2" opacity=".35"/>
      <rect x="${x + m - 5}" y="${y + h * .13 - 5}" width="${w - m * 1.7 + 10}" height="${ph + 10}" fill="#fff" stroke="#231815" stroke-width="2"/>${use('birthday', x + m, y + h * .13, w - m * 1.7, ph)}
      <text data-t x="${x + m + (w - m * 1.7) / 2}" y="${y + h * .875}" text-anchor="middle" font-size="${Math.min(w * .085, 25)}" fill="${ink}"></text>`;
  };
  const book = (o, cx, base, k) => { /* 上から少し見下ろした本。厚みは右と下に見える */
    const [w, h] = {s: [215, 215], m: [270, 270], l: [345, 244]}[o.size].map(v => v * k), d = {20: 9, 32: 14, 48: 21}[o.pages] * k, x = cx - w / 2 - d / 2, y = base - h - d, e = o.cover === 'hard' ? 4 : 0, bg = COLOR[o.color][1];
    return `<path d="M${x + 12} ${base + 3}H${x + w + d + 16}L${x + w + d + 2} ${base + 13}H${x + 26}Z" fill="#231815" opacity=".18"/>
      <path d="M${x + d} ${y + d}H${x + w + d}V${y + h + d}H${x + d}Z" fill="${bg}" stroke="#231815" stroke-width="3" stroke-linejoin="round"/>
      <path d="M${x + w - e} ${y + e}L${x + w + d - e} ${y + d + e}V${y + h + d - e}L${x + w - e} ${y + h - e}ZM${x + e} ${y + h - e}L${x + d + e} ${y + h + d - e}H${x + w + d - e}L${x + w - e} ${y + h - e}Z" fill="#fffaf0" stroke="#231815" stroke-width="2" stroke-linejoin="round"/>
      <path d="M${x + w} ${y + d * .5}L${x + w + d * .5} ${y + d * .5 + e}V${y + h + d * .5 - e}M${x + d * .5} ${y + h + d * .5}H${x + w + d * .4}" stroke="#cdbba3" stroke-width="1.5" fill="none"/>${front(o, x, y, w, h)}`;
  };
  const frame = (o, cx, base, k) => { /* 棚に立てたフォトフレーム。10インチは一回り大きい */
    k *= o.fsize === 'f10' ? 1 : .84;
    const w = 348 * k, h = 272 * k, x = cx - w / 2, y = base - h, b = 26 * k, iw = w - b * 2, ih = h - b * 2, X = x + w, p = (a, c) => `${x + a * k} ${y + c * k}`;
    return `<path d="M${x + w * .14} ${base + 2}H${x + w * .9}L${X} ${base + 14}H${x + w * .22}Z" fill="#231815" opacity=".18"/>
      <path d="M${X} ${y + 6 * k}L${X + 9 * k} ${y + 12 * k}V${base - 8 * k}L${X} ${base - 2 * k}Z" fill="#A87740" stroke="#231815" stroke-width="3" stroke-linejoin="round"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${6 * k}" fill="${Memor.WOOD}" stroke="#231815" stroke-width="3"/>
      <path d="M${p(12, 8)}Q${p(160, 14)} ${p(336, 7)}M${p(10, 17)}Q${p(190, 12)} ${p(338, 18)}M${p(10, 256)}Q${p(150, 250)} ${p(338, 258)}M${p(14, 265)}Q${p(200, 260)} ${p(334, 265)}M${p(8, 30)}Q${p(13, 140)} ${p(8, 244)}M${p(17, 30)}Q${p(13, 120)} ${p(18, 244)}M${p(331, 30)}Q${p(336, 120)} ${p(330, 244)}M${p(340, 30)}Q${p(336, 150)} ${p(340, 244)}" fill="none" stroke="#B07F45" stroke-width="${1.6 * k}"/>
      <path d="M${x} ${y}L${x + b} ${y + b}M${X} ${y}L${X - b} ${y + b}M${x} ${base}L${x + b} ${base - b}M${X} ${base}L${X - b} ${base - b}" stroke="#8F6331" stroke-width="2"/>
      <rect x="${x + b}" y="${y + b}" width="${iw}" height="${ih}" fill="#231815" stroke="#231815" stroke-width="5"/>${use('family', x + b, y + b, iw, ih)}`;
  };
  const show = () => {
    const o = now(), v = $('#view');
    form.dataset.type = o.type;
    v.innerHTML = o.type === 'paper' ? book(o, 260, 372, 1.15) : o.type === 'frame' ? frame(o, 256, 352, 1.28) : frame(o, 336, 262, .95) + book(o, 138, 392, .74);
    v.querySelectorAll('[data-t]').forEach(t => t.textContent = o.title);
    v.setAttribute('aria-label', `${TYPE[o.type]}の見本。${detail(o)}`);
    $('#sumname').textContent = TYPE[o.type]; $('#sumdetail').textContent = detail(o);
    $('#price').textContent = price(o).toLocaleString('ja-JP');
    /* 内訳：基本料金・オプション・割引・送料・合計 */
    const paper = o.type !== 'frame', fr = o.type !== 'paper';
    const base = (paper ? SIZE[o.size][1] : 0) + (fr ? FSIZE[o.fsize][1] : 0), opt = paper ? COVER[o.cover][1] + PAGES[o.pages][1] : 0;
    const rows = [[`基本料金（${[paper && 'アルバム ' + SIZE[o.size][0], fr && 'フレーム ' + FSIZE[o.fsize][0]].filter(Boolean).join('＋')}）`, yen(base)],
      [`オプション料金${paper ? `（${COVER[o.cover][0]}・${PAGES[o.pages][0]}）` : ''}`, yen(opt)]];
    if (o.type === 'set') rows.push(['セット割引', '−' + yen(SET_OFF)]);
    rows.push(['送料（1回のご注文につき）', yen(SHIPPING)], ['お支払い合計（税込）', yen(price(o) + SHIPPING)]);
    const b = $('#brk'); b.replaceChildren(...rows.map(([t, v]) => { const d = document.createElement('div'), x = document.createElement('dt'), y = document.createElement('dd'); x.textContent = t; y.textContent = v; d.append(x, y); return d; }));
  };
  form.addEventListener('input', show);
  $$('[data-type]').forEach(a => a.tagName === 'A' && a.addEventListener('click', () => { form.elements.type.value = a.dataset.type; show(); }));

  /* おすすめの組み合わせ */
  const SETS = {first: {type: 'paper', size: 'm', cover: 'soft', pages: '20'}, gift: {type: 'frame', fsize: 'f8'}, growth: {type: 'paper', size: 'm', cover: 'hard', pages: '48', title: 'これまでの きろく'}};
  const apply = k => { Object.entries(SETS[k]).forEach(([n, v]) => form.elements[n].value = v); $('#added').textContent = ''; show(); form.scrollIntoView(); };
  $$('[data-set]').forEach(b => b.addEventListener('click', () => apply(b.dataset.set)));
  form.addEventListener('submit', e => {
    e.preventDefault();
    Memor.add(now());
    $('#added').textContent = 'カートに追加しました。';
  });
  form.addEventListener('input', () => { $('#added').textContent = ''; });

  /* ---------- 中身の見本をめくる ---------- */
  const reel = $('#reel'), go = d => reel.scrollBy({left: d * reel.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'});
  $('#prev').addEventListener('click', () => go(-1)); $('#next').addEventListener('click', () => go(1));
  reel.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); go(e.key === 'ArrowLeft' ? -1 : 1); } });

  /* ---------- 飾ったところ：写真が順番に変わる ---------- */
  const picks = $$('.pick button[data-s]'), play = $('#play');
  let at = 0, timer = 0;
  const put = i => { at = i; picks.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); $('#shown').setAttribute('href', '#s-' + picks[i].dataset.s); };
  const stop = () => { clearInterval(timer); timer = 0; play.textContent = '順番に映す'; };
  picks.forEach((b, i) => b.addEventListener('click', () => { stop(); put(i); }));
  play.addEventListener('click', () => { if (timer) return stop(); put((at + 1) % picks.length); timer = setInterval(() => put((at + 1) % picks.length), 2200); play.textContent = '止める'; });

  show();
  /* マイページの「成長アルバムをつくる」から来たら、最初から48ページ・ハードカバーにしておく */
  let want = location.hash === '#growth';
  try { want = want || sessionStorage.getItem('memor-next') === 'growth'; sessionStorage.removeItem('memor-next'); } catch {}
  if (want) {
    apply('growth');
    $('#added').textContent = '成長アルバムの内容（48ページ・ハードカバー）を入れました。';
    ['load', 'pageshow'].forEach(t => addEventListener(t, () => { apply('growth'); $('#added').textContent = '成長アルバムの内容（48ページ・ハードカバー）を入れました。'; }, {once: true}));
  }
}
