/* 全ページ共通の動き：ヘッダー、メニュー、写真が貼りつく動き、プラン選び */
{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
  Memor.header();

  /* 下へ読み進めるとヘッダーが隠れ、上へ戻すと出てくる */
  const bar = $('#bar');
  let last = scrollY;
  addEventListener('scroll', () => {
    if (Math.abs(scrollY - last) > 6) { bar.classList.toggle('up', scrollY > last && scrollY > 140); last = scrollY; }
  }, {passive: true});

  /* スマートフォン用メニュー */
  const sheet = $('#sheet'), menu = $('#menu');
  const open = on => {
    sheet.hidden = !on; menu.setAttribute('aria-expanded', on);
    ['main', 'footer', '#bar'].forEach(s => $(s).inert = on);
    document.body.style.overflow = on ? 'hidden' : '';
    (on ? $('#close') : menu).focus({preventScroll: true});
  };
  menu.addEventListener('click', () => open(true));
  $('#close').addEventListener('click', () => open(false));
  sheet.addEventListener('click', e => { if (e.target.closest('a')) open(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) open(false); });

  /* 写真が貼りつき、マーカーの線が引かれる */
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches && 'IntersectionObserver' in window) {
    root.classList.add('live');
    const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), {threshold: .25});
    $$('.slap,.mk.d').forEach(el => seen.observe(el));
  }

  /* プラン一覧：押した目的に合うプランへ印をつける */
  const picks = $$('[data-to]');
  picks.forEach(b => b.addEventListener('click', () => {
    picks.forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('.plist article').forEach(a => a.classList.toggle('hit', a.id === 'p-' + b.dataset.to));
    const name = $('#p-' + b.dataset.to + ' h2').textContent, t = document.createElement('b'), go = document.createElement('a'), rs = document.createElement('a');
    t.textContent = `おすすめのプランは「${name}」です。`;
    go.className = 'btn'; go.href = '#p-' + b.dataset.to; go.textContent = 'プランの内容を見る';
    rs.className = 'btn sub'; rs.href = 'reserve.html#' + b.dataset.to; rs.textContent = 'このプランで予約する';
    $('.pickup .ans').replaceChildren(t, go, rs);
  }));
}

/* フッターの年を今年にそろえる */
document.querySelectorAll('.js-year').forEach(e => { e.textContent = new Date().getFullYear(); });
