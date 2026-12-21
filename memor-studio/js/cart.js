/* カート → ログイン → 内容の確認（見本なので、ここで終わり） */
{
  const M = Memor, {el, yen, cart} = M, $ = s => document.querySelector(s);
  const btn = (text, label, f) => { const b = el('button', text); b.type = 'button'; b.setAttribute('aria-label', label); b.addEventListener('click', f); return b; };
  const ship = () => M.count() ? M.SHIPPING : 0;
  const draw = () => {
    M.keep();
    const n = M.count(), inn = !!M.member;
    $('#empty').hidden = n > 0; $('#filled').hidden = n === 0;
    $('#guest').hidden = inn; $('#member').hidden = !inn;
    if (inn) $('#who').textContent = `${M.member.name}さんでログイン中`;
    $('#lines').replaceChildren(...cart.map((o, i) => {
      const li = el('li'), chip = el('span', null, 'chip'), body = el('div'), q = el('div', null, 'qty'), name = M.TYPE[o.type];
      chip.style.background = o.type === 'frame' ? M.WOOD : M.COLOR[o.color][1];
      body.append(el('h2', name), el('p', M.detail(o)));
      if (inn && o.type !== 'frame') { /* アルバムは、購入済みの撮影データから選ぶ（フレームはアプリで取り込む） */
        const lab = el('label', '使用する写真'), sel = el('select');
        sel.id = 'shoot' + i; lab.htmlFor = sel.id;
        M.SHOOTS.forEach((s, j) => { const op = el('option', s); op.value = j; sel.append(op); });
        sel.value = M.SHOOTS[o.shoot] ? o.shoot : 0; o.shoot = +sel.value;
        sel.addEventListener('change', () => { o.shoot = +sel.value; M.keep(); });
        lab.append(sel); body.append(lab);
      }
      const step = d => () => { o.qty += d; draw(); };
      q.append(btn('−', name + 'を1つ減らす', step(-1)), el('span', o.qty), btn('＋', name + 'を1つ増やす', step(1)));
      li.append(chip, body, q, el('b', yen(M.price(o) * o.qty)));
      return li;
    }));
    $('#sub').textContent = yen(M.sub()); $('#ship').textContent = yen(ship()); $('#total').textContent = yen(M.sub() + ship());
  };
  /* 画面の切り替え：カート → お届け先・お支払い → 内容の確認 */
  const turn = to => {
    ['cart', 'info', 'confirm'].forEach(id => $('#' + id).hidden = id !== to);
    const now = {cart: 0, info: 2, confirm: 3}[to];
    document.querySelectorAll('.steps li').forEach((li, i) => i === now ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current'));
    $(to === 'cart' ? '#order' : '#' + to).focus({preventScroll: true});
    $('.steps').scrollIntoView();
  };
  $('#order').addEventListener('click', () => turn('info'));
  $('#tocart').addEventListener('click', () => turn('cart'));
  $('#back').addEventListener('click', () => turn('info'));

  /* お届け先とお支払い（入力内容はこの画面の中だけで使い、保存も送信もしません） */
  const info = $('#info'), v = id => $('#a-' + id).value.trim(), payment = () => new FormData(info).get('pay');
  const half = e => { e.target.value = e.target.value.normalize('NFKC').replace(/[ー－―‐]/g, '-'); }; /* 全角の数字を半角に */
  ['#a-zip', '#a-tel'].forEach(s => $(s).addEventListener('change', half));
  info.querySelectorAll('[name=pay]').forEach(r => r.addEventListener('change', () => info.querySelectorAll('.way').forEach(w => w.hidden = w.dataset.pay !== payment())));
  $('#dummy').addEventListener('click', () => Object.entries({name: '見本 花子', kana: 'ミホン ハナコ', zip: '000-0000', pref: '東京都', addr: '〇〇市〇〇町1-2-3', bldg: '〇〇マンション101', tel: '00-0000-0000'}).forEach(([k, t]) => { $('#a-' + k).value = t; $('#a-' + k).setCustomValidity(''); }));
  const must = ['name', 'kana', 'addr']; /* 空白だけの入力を防ぐ */
  must.forEach(k => $('#a-' + k).addEventListener('input', e => e.target.setCustomValidity('')));
  info.addEventListener('submit', e => {
    e.preventDefault();
    const blank = must.find(k => !v(k));
    if (blank) { const f = $('#a-' + blank); f.setCustomValidity('入力してください。'); return f.reportValidity(); }
    const paper = cart.some(o => o.type !== 'frame'), frame = cart.some(o => o.type !== 'paper');
    $('#c-lines').replaceChildren(...cart.map(o => { const li = el('li'); li.append(el('b', `${M.TYPE[o.type]} ${o.qty}点　${yen(M.price(o) * o.qty)}`), el('p', `${M.detail(o)}` + (o.type === 'frame' ? '' : `、写真は${M.SHOOTS[o.shoot || 0]}`))); return li; }));
    $('#c-name').textContent = M.member.name + 'さま';
    $('#c-addr').replaceChildren(el('p', `${v('name')}さま（${v('kana')}）`), el('p', `〒${v('zip').replace(/^(\d{3})-?(\d{4})$/, '$1-$2')}　${v('pref')}${v('addr')}${v('bldg') ? '　' + v('bldg') : ''}`), el('p', `電話 ${v('tel')}`));
    $('#c-pay').textContent = payment() === 'card' ? 'クレジットカード（見本の番号）。ご注文時にお支払いが確定します。' : '銀行振込。ご注文から7日以内にお振り込みください。';
    $('#c-total').textContent = $('#total').textContent;
    $('#c-break').textContent = `　商品 ${$('#sub').textContent}、送料 ${$('#ship').textContent}`;
    $('#c-when').replaceChildren(...[paper && 'フォトアルバム：仕上がりの確認後、約3週間で発送', frame && 'デジタルフォトフレーム：ご注文から約1週間で発送（写真は届いたあと、アプリで取り込みます）'].filter(Boolean).map(t => el('p', t)));
    turn('confirm');
  });
  draw();
}
