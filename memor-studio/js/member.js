/* ログイン、会員登録、マイページ（すべて見本。入力した内容はどこにも送りません） */
{
  const M = Memor, {el} = M, $ = s => document.querySelector(s);
  const toCart = location.hash === '#cart'; /* カートから来たときは、終わったらカートへ戻す */

  /* ログイン */
  if ($('#login')) {
    if (toCart) { $('#from').hidden = false; $('#toreg').href = 'register.html#cart'; }
    $('#already').hidden = !M.member; if (M.member) $('#already b').textContent = `${M.member.name}さんでログイン中です。`;
    $('#login').addEventListener('submit', e => { e.preventDefault(); M.sign({name: '佐藤 美咲', kids: ['はなちゃん']}); location.href = toCart ? 'cart.html' : 'mypage.html'; });
    $('#forgot').addEventListener('click', () => { $('#forgotmsg').textContent = '見本のため、再設定のメールは送られません。'; });
  }

  /* 会員登録：入力 → 確認 → 完了 */
  if ($('#reg')) {
    const form = $('#reg'), steps = document.querySelectorAll('.steps li'), kids = $('#kids');
    const go = n => { ['#s1', '#s2', '#s3'].forEach((s, i) => $(s).hidden = i !== n); steps.forEach((li, i) => i === n ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current')); $('#s' + (n + 1)).focus({preventScroll: true}); $('.steps').scrollIntoView(); };
    const more = () => {
      const i = kids.children.length + 1, row = el('div', null, 'kid');
      const a = el('label', '呼び名'), ai = el('input'), b = el('label', '誕生日（任意）'), bi = el('input');
      ai.id = 'kid' + i; ai.maxLength = 12; ai.placeholder = 'はなちゃん'; a.htmlFor = ai.id; bi.id = 'birth' + i; bi.type = 'date'; b.htmlFor = bi.id;
      a.append(ai); b.append(bi); row.append(a, b); kids.append(row); $('#morekid').hidden = i >= 3;
    };
    more(); $('#morekid').addEventListener('click', () => { more(); kids.lastElementChild.querySelector('input').focus(); });
    const kidList = () => [...kids.children].map(r => [...r.querySelectorAll('input')].map(i => i.value.trim())).filter(k => k[0]);
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#r-name'), blank = !name.value.trim();
      name.setCustomValidity(blank ? 'お名前を入力してください。' : ''); if (blank) return name.reportValidity();
      $('#v-name').textContent = name.value.trim(); $('#v-mail').textContent = $('#r-mail').value;
      $('#v-kids').textContent = kidList().map(([n, b]) => n + (b ? `（${b.split('-').map(Number).join('/')}生まれ）` : '')).join('、') || '登録なし';
      $('#v-news').textContent = $('#r-news').checked ? '受け取る' : '受け取らない';
      go(1);
    });
    $('#r-name').addEventListener('input', e => e.target.setCustomValidity(''));
    $('#fix').addEventListener('click', () => go(0));
    $('#done').addEventListener('click', () => { M.sign({name: $('#r-name').value.trim(), kids: kidList().map(k => k[0])}); $('#hello').textContent = `${M.member.name}さん、ようこそ。`; $('#next').href = toCart ? 'cart.html' : 'mypage.html'; $('#next').textContent = toCart ? 'カートに戻る' : 'マイページを見る'; go(2); });
  }

  /* マイページ */
  if ($('#my')) {
    if (location.hash === '#demo' && !M.member) M.sign({name: '佐藤 美咲', kids: ['はなちゃん']});
    $('#demo').addEventListener('click', () => { M.sign({name: '佐藤 美咲', kids: ['はなちゃん']}); draw(); scrollTo(0, 0); });
    const draw = () => {
      $('#my').hidden = !M.member; $('#out').hidden = !!M.member; if (!M.member) return;
      $('#m-hello').textContent = `${M.member.name}さん、おかえりなさい。`; $('#m-name').textContent = M.member.name;
      $('#m-kids').textContent = M.member.kids.join('、') || '登録なし';
    };
    const day = n => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - n); return d; };
    const limit = n => { const d = day(n); d.setMonth(d.getMonth() + 6); return d; };
    const f = d => `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
    document.querySelectorAll('[data-ago]').forEach(e => e.textContent = f(day(+e.dataset.ago)));
    document.querySelectorAll('[data-limit]').forEach(e => e.textContent = f(limit(+e.dataset.limit)));
    document.querySelectorAll('[data-left]').forEach(e => {
      const n = +e.dataset.left, left = Math.round((limit(n) - day(0)) / 864e5), all = Math.round((limit(n) - day(n)) / 864e5);
      e.textContent = `保管期限まで あと${left}日`; e.classList.toggle('soon', left <= 30);
      e.closest('li').querySelector('[data-bar]').style.width = Math.max(4, left / all * 100) + '%';
      if (left <= 30) e.closest('li').classList.add('soon');
    });
    document.querySelectorAll('.dl').forEach(b => b.addEventListener('click', () => { $('#dlmsg').textContent = '見本のため、写真データは保存されません。'; }));
    $('#logout').addEventListener('click', () => { M.sign(null); draw(); scrollTo(0, 0); });
    draw();
    /* 成長の記録：年齢で切り替え、「ならべて見る」で全部 */
    const ages = document.querySelectorAll('[data-age]');
    ages.forEach(b => b.addEventListener('click', () => {
      ages.forEach(x => x.setAttribute('aria-pressed', x === b));
      const all = b.dataset.age === 'all'; $('#ages').classList.toggle('row', all);
      document.querySelectorAll('[data-a]').forEach(a => a.hidden = !all && a.dataset.a !== b.dataset.age);
    }));
    document.querySelectorAll('#settings input').forEach(i => i.addEventListener('change', () => { $('#m-setmsg').textContent = `「${i.parentElement.textContent.trim()}」を${i.checked ? 'オン' : 'オフ'}にしました（見本のため保存されません）。`; }));
    document.querySelectorAll('[data-next]').forEach(a => a.addEventListener('click', () => { try { sessionStorage.setItem('memor-next', a.dataset.next); } catch {} }));
  }
}
