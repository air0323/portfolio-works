/* 撮影予約フォーム（見本）：希望日3つ・見積もり・入力チェック */
{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  /* ---------- 予約フォーム（見本） ---------- */
  const t = new Date(); t.setDate(t.getDate() + 1);
  const dates = $$('.f-date'), tomorrow = [t.getFullYear(), String(t.getMonth() + 1).padStart(2, '0'), String(t.getDate()).padStart(2, '0')].join('-');
  const checkDates = () => dates.forEach((d, i) => {
    d.setCustomValidity(!d.value ? '' : dates.some((x, j) => j < i && x.value === d.value) ? 'ほかの希望日と同じ日です。別の日を選んでください。' : '');
  });
  dates.forEach(d => { d.min = tomorrow; d.addEventListener('input', checkDates); });

  /* 希望日は1つから。必要な人だけ3つまで開く */
  const wishes = $$('.wish'), addwish = $('#addwish');
  addwish.addEventListener('click', () => {
    const next = wishes.find(w => w.hidden); next.hidden = false; next.querySelector('input').focus();
    const left = wishes.filter(w => w.hidden).length; addwish.hidden = !left; addwish.textContent = `希望日時を追加する（あと${left}つ）`;
  });

  /* 合計を自動で計算（出張撮影料を変えるときは OUT も） */
  const OUT = 11000, form = $('#form'), yen = n => n.toLocaleString('ja-JP') + '円';
  const bill = () => {
    const o = $('#f-plan').selectedOptions[0], p = +(o && o.dataset.price || 0), out = $('#f-place').selectedIndex === 1;
    $('#b-empty').hidden = p > 0; $('#b-list').hidden = !p; $('#b-out').hidden = !out; $('#b-note').hidden = !out || !p; $('#b-ex') && ($('#b-ex').hidden = !out);
    $('#b-plan').textContent = o ? o.textContent : ''; $('#b-price').textContent = yen(p); $('#b-total').textContent = yen(p + (out ? OUT : 0));
    const d = $('#f-date1').value.split('-');
    $('#s-plan').textContent = p ? o.textContent : '未選択'; $('#s-place').textContent = out ? '出張撮影' : 'スタジオ';
    $('#s-date').textContent = d.length === 3 ? `${+d[1]}月${+d[2]}日（${$('#f-time1').value}）` : '未選択';
  };

  /* 直すところを、その欄のすぐ下に出す */
  const fields = [...form.elements].filter(e => e.matches('input,select'));
  const check = f => {
    const v = f.validity, label = f.closest('label'); let m = label.querySelector('.err');
    const text = v.valid ? '' : v.customError ? f.validationMessage : v.valueMissing ? (f.tagName === 'SELECT' || f.type === 'date' ? '選んでください。' : '入力してください。') : v.typeMismatch ? 'メールアドレスの形で入力してください。例：sample@example.com' : v.rangeUnderflow ? '明日以降の日付を選んでください。' : '入力内容を確認してください。';
    if (text && !m) { m = document.createElement('span'); m.className = 'err'; m.id = f.id + '-err'; label.append(m); }
    if (m) m.textContent = text;
    f.setAttribute('aria-invalid', !v.valid); text ? f.setAttribute('aria-describedby', f.id + '-err') : f.removeAttribute('aria-describedby');
  };
  let tried = false;
  form.addEventListener('input', () => { checkDates(); bill(); $('#done').textContent = ''; if (tried) fields.forEach(check); });
  form.addEventListener('submit', e => {
    e.preventDefault(); tried = true; checkDates(); fields.forEach(check);
    const bad = fields.filter(f => !f.validity.valid);
    if (bad.length) { $('#done').textContent = `あと${bad.length}か所、入力を確認してください。`; return bad[0].focus(); }
    const list = dates.map((d, i) => { const [, m, day] = d.value.split('-'); return d.value && `第${i + 1}希望 ${+m}月${+day}日（${$('#f-time' + (i + 1)).value}）`; }).filter(Boolean).join('、');
    $('#done').innerHTML = ''; const h = document.createElement('b'), p = document.createElement('span'); h.textContent = '撮影予約のお申し込みを受け付けました（予約はまだ確定していません）'; p.textContent = `2営業日以内に、確定できる日程をメールでお知らせします。日程をご確認いただいた時点で、予約が確定します。お申し込み内容：${$('#f-plan').value}、${$('#f-place').value}、お見積金額 ${$('#b-total').textContent}${$('#f-place').selectedIndex === 1 ? '（交通費・施設利用料は別途）' : ''}。${list}。※見本のため、実際には送信されていません。`; $('#done').append(h, p);
  });
  bill();

  /* プランのページから reserve.html#kids のように来たら、そのプランを選んでおく */
  const pick = () => { const i = ['birthday', 'family', 'kids', 'anniversary'].indexOf(location.hash.slice(1)); if (i >= 0) { $('#f-plan').selectedIndex = i + 1; bill(); } };
  pick(); addEventListener('hashchange', pick); addEventListener('pageshow', pick);
}
