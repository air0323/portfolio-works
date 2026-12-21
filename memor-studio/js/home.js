{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion:reduce)');

  /* ---------- 内容（決まったらここを書き換えます） ---------- */
  const growth = [['0歳','baby','はじめてのおすわり','ひとりで座れた、うれしい日。'],['2歳','gaze','綿毛に夢中','ふーっと吹く前の、真剣な顔。'],['3歳','birthday','ケーキとろうそく','三角の帽子で、ちょっと主役。'],['4歳','entry','入園の日','制服は、まだ少し大きめ。']];
  /* 写真, 説明, 左, 上, 幅, 傾き, 縦横比, 切り抜き */
  const wall = [
    ['kids','くまさんと一緒なら',0,2,37,-6,'1/1','70 20 300 280'],['birthday','吹き消す前に',39,0,27,4,'3/4','95 0 210 300'],['gaze','綿毛に夢中',69,5,30,-3,'3/4','80 20 215 280'],
    ['entry','ちょっと緊張',3,51,28,5,'3/4','95 20 205 280'],['family','3人そろって',33,47,38,-3,'1/1','0 0 400 300'],['baby','はじめてのおすわり',71,55,28,6,'1/1','0 0 400 300']
  ];
  const pic = (s, alt, vb = '0 0 400 300') => `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${alt}"><use href="#s-${s}" width="400" height="300"/></svg>`;

  $('#grow').innerHTML = growth.map(([a, s, t, d], i) => `<li><span class="age">${a}</span><div class="st${i % 2 ? ' b' : ''}">${pic(s, t + 'の写真イメージ')}</div><b>${t}</b><p>${d}</p></li>`).join('')
    + `<li><span class="age">次は</span><div class="next">どんな一枚？<a class="btn" href="pages/reserve.html">撮影を予約する</a></div></li>
    <li class="line" aria-hidden="true"><svg class="dots" viewBox="0 0 1000 100" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M60 30C140-20 180 60 260 70S400 0 480 30 600 120 680 70 800 0 880 30"/></svg></li>`;
  $('#pair').innerHTML = `<div class="st slap">${pic('birthday', '誕生日の写真イメージ')}</div><div class="st b slap">${pic('family', '家族写真のイメージ')}</div><p>撮った瞬間を、いつもの記憶へ。</p>`;
  $('#wall').innerHTML = wall.map(([s, c, x, y, w, r, a, vb], i) => `<li class="slap" style="--x:${x}%;--y:${y}%;--w:${w}%;--r:${r}deg;--a:${a}"><div class="st${i % 2 ? ' b' : ''}">${pic(s, c + 'の写真イメージ', vb)}</div><p class="tape">${c}</p></li>`).join('');

  /* ---------- 蛍光ペン：見ているプランに移動 ---------- */
  const rows = $$('#plans li'), mark = $('.mark');
  let row = -1;
  const lit = i => { if (i < 0) return; row = i; mark.style.top = rows[i].offsetTop + 'px'; mark.style.height = rows[i].offsetHeight + 'px'; };
  rows.forEach((r, i) => { r.addEventListener('pointerenter', () => lit(i)); r.addEventListener('focusin', () => lit(i)); });

  /* ---------- 特徴：写真に寄る ---------- */
  const feats = $$('.f-list button'), fpic = $('.f-pic>svg'), rings = $$('.f-pic .mk'), at = ['8% 84%','54% 30%','56% 88%'];
  let feat = -1;
  const zoom = i => { if (i === feat) return; feat = i; feats.forEach((b, j) => { b.setAttribute('aria-pressed', j === i); b.closest('li').classList.toggle('on', j === i); }); rings.forEach((g, j) => g.classList.toggle('on', j === i)); fpic.style.transformOrigin = at[i]; fpic.style.transform = 'scale(1.45)'; };
  /* 縦に並べる画面では、項目ごとに寄った写真を添える（押さなくても全部見える） */
  const crop = ['0 250 250 190', '91 37 250 190', '99 250 250 190'];
  feats.forEach((b, i) => {
    const s = fpic.cloneNode(true), d = document.createElement('div');
    ['role', 'aria-label', 'style'].forEach(a => s.removeAttribute(a)); s.setAttribute('aria-hidden', 'true'); s.setAttribute('viewBox', crop[i]);
    s.querySelectorAll('.mk').forEach((m, j) => m.classList.toggle('on', j === i));
    d.className = 'f-thumb'; d.append(s); b.closest('li').prepend(d);
  });
  feats.forEach((b, i) => b.addEventListener('click', () => {
    zoom(i);
    if (root.classList.contains('pin')) { const s = $('#feature'); scrollTo({top: s.offsetTop + (i + .5) / 3 * (s.offsetHeight - innerHeight), behavior: 'instant'}); }
  }));

  /* ---------- スクロールの動き ---------- */
  const top = $('#top'), track = $('.track'), feature = $('#feature');
  let run = 0, tick = 0;
  const done = el => Math.min(1, Math.max(0, -el.getBoundingClientRect().top / Math.max(1, el.offsetHeight - innerHeight)));
  const move = () => {
    tick = 0;
    if (root.classList.contains('pin')) {
      track.style.transform = `translateX(${-done(top) * run}px)`;
      zoom(Math.min(2, Math.floor(done(feature) * 3)));
    }
    const mid = innerHeight * .5, b = $('#plans').getBoundingClientRect();
    if (b.top < innerHeight && b.bottom > 0 && !$('#plans').matches(':hover')) {
      const i = rows.findIndex(r => r.getBoundingClientRect().bottom > mid); lit(i < 0 ? rows.length - 1 : i);
    }
  };
  const setup = () => {
    const pin = innerWidth > 900 && innerHeight >= 620 && !calm.matches;
    root.classList.toggle('pin', pin);
    track.style.transform = ''; top.style.height = '';
    if (pin) { run = Math.max(0, track.scrollWidth - root.clientWidth); top.style.height = innerHeight + run + 'px'; $('.scroller').scrollLeft = 0; }
    $('.scroller').tabIndex = pin ? -1 : 0;
    move(); lit(Math.max(0, row));
  };
  addEventListener('scroll', () => { tick ||= requestAnimationFrame(move); }, {passive: true});
  addEventListener('resize', setup);
  calm.addEventListener('change', setup);
  document.fonts?.ready.then(setup);
  $('#grow').addEventListener('focusin', () => { if (root.classList.contains('pin')) { $('.stage').scrollLeft = 0; scrollTo({top: run, behavior: 'instant'}); } });
  zoom(1); setup();

  /* 下層ページから #gallery や #reserve-birthday で来たときに、その場所とプランを合わせる */
  const arrive = () => {
    const [id, plan] = location.hash.slice(1).split('-'), el = id && document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({behavior: 'instant'});
  };
  arrive(); addEventListener('load', arrive);
  addEventListener('hashchange', () => { if (location.hash.includes('-')) arrive(); });

  /* ---------- フォトフレームの写真切り替え ---------- */
  const picks = $$('.pick button');
  picks.forEach(b => b.addEventListener('click', () => { picks.forEach(x => x.setAttribute('aria-pressed', x === b)); $('#shown').setAttribute('href', '#s-' + b.dataset.s); }));

}
