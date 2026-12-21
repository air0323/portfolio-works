/* お問い合わせフォーム（見本）：入力チェックと受付メッセージ。送信・保存はしません */
{
  const $ = s => document.querySelector(s), form = $('#cform'), body = $('#q-body');
  const fields = [...form.elements].filter(e => e.matches('input,select,textarea'));
  body.addEventListener('input', () => { $('#q-count').textContent = `${body.value.length} / 1000文字`; });
  const check = f => {
    const v = f.validity, label = f.closest('label'); let m = label.querySelector('.err');
    const text = v.valid ? '' : f.type === 'checkbox' ? '同意のうえ、チェックを入れてください。' : v.valueMissing ? (f.tagName === 'SELECT' ? '選んでください。' : '入力してください。') : v.typeMismatch ? 'メールアドレスの形で入力してください。例：sample@example.com' : v.patternMismatch ? '数字とハイフンで入力してください。例：03-0000-1234' : '入力内容を確認してください。';
    if (text && !m) { m = document.createElement('span'); m.className = 'err'; m.id = f.id + '-err'; label.append(m); }
    if (m) m.textContent = text;
    f.setAttribute('aria-invalid', !v.valid); text ? f.setAttribute('aria-describedby', f.id + '-err') : f.removeAttribute('aria-describedby');
  };
  let tried = false;
  form.addEventListener('input', () => { $('#c-done').textContent = ''; if (tried) fields.forEach(check); });
  form.addEventListener('submit', e => {
    e.preventDefault(); tried = true; fields.forEach(check);
    const bad = fields.filter(f => !f.validity.valid);
    if (bad.length) { $('#c-done').textContent = `あと${bad.length}か所、入力を確認してください。`; return bad[0].focus(); }
    const h = document.createElement('b'), p = document.createElement('span');
    h.textContent = 'お問い合わせを受け付けました';
    p.textContent = `お問い合わせの種類：${$('#q-kind').value}。2営業日以内にメールでご返信します。※見本のため、実際には送信されていません。`;
    $('#c-done').replaceChildren(h, p);
  });
}
