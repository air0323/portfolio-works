/* =========================================================
   TOPページ：右端のファスナーで章を切り替える
   ・章は画面いっぱいのステージに重ねて固定
   ・各章の右端に縦のファスナー。スクロールすると引き手が上から下へ動き、
     開いたすき間から次の章が見える
   ・開き切ったら、左の本体（中身）は1枚のまま左へ、右の細いテープは右へ抜ける
     → 写真や文字がまん中で割れない
   ・途中で止めると、下向きなら開き切り、上向きなら閉じる
   ・メニュー／点／矢印キーで章を移動。表紙はマウスで少し動く
   ・ポケット（資料）と写真の帯の動きもここで管理
   ・「視差効果を減らす」設定の人には、章を縦に並べた普通のページとして表示
   ========================================================= */
(function () {
  'use strict';
  var root = document.documentElement;
  var track = document.getElementById('zcTrack');
  var stage = document.getElementById('zcStage');
  if (!track || !stage) return;

  var NS = 'http://www.w3.org/2000/svg';
  var els = Array.prototype.slice.call(stage.querySelectorAll('.zc-ch'));
  var N = els.length, HOLD = 0.3, SPC = 1.3;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var ease = function (x) { var t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
  var easeIn = function (x) { var t = clamp(x, 0, 1); return t * t * t; };
  var f1 = function (n) { return (Math.round(n * 10) / 10).toString(); };

  /* ---------- ファスナーの寸法 ---------- */
  // 右端からファスナーの中心までの距離（中身はこれより左に収める）
  var seamFromRight = function () { return window.innerWidth <= 760 ? 30 : 46; };
  var PITCH = 11;

  /* ---------- 各章のファスナーを用意 ---------- */
  var Z = els.map(function (el, i) {
    el.style.zIndex = String(20 - i);
    var svg = el.querySelector('.zc-zip');
    if (!svg) return { el: el, last: true };
    var tapeL = document.createElementNS(NS, 'polygon'); tapeL.setAttribute('class', 'zc-tapeband');
    var tapeR = document.createElementNS(NS, 'polygon'); tapeR.setAttribute('class', 'zc-tapeband');
    var gL = document.createElementNS(NS, 'g'); gL.setAttribute('class', 'zc-teeth');
    var gR = document.createElementNS(NS, 'g'); gR.setAttribute('class', 'zc-teeth');
    var slider = document.createElementNS(NS, 'g'); slider.setAttribute('class', 'zc-slider');
    slider.innerHTML =
      '<rect class="zc-tab" x="-34" y="-7" width="34" height="14" rx="6"/>' +
      '<rect class="zc-hole" x="-29" y="-3" width="9" height="6" rx="3"/>' +
      '<rect class="zc-sbody" x="-12" y="-17" width="24" height="34" rx="7"/>' +
      '<rect class="zc-shine" x="-8" y="-12" width="4" height="22" rx="2"/>';
    svg.appendChild(tapeL); svg.appendChild(tapeR); svg.appendChild(gL); svg.appendChild(gR); svg.appendChild(slider);
    return {
      el: el, last: false, svg: svg, tapeL: tapeL, tapeR: tapeR, gL: gL, gR: gR, slider: slider,
      panel: el.querySelector('.zc-panel'), tape: el.querySelector('.zc-tape'), teethL: [], teethR: [], H: 0
    };
  });

  var buildTeeth = function (z, W, H) {
    z.svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    z.gL.innerHTML = ''; z.gR.innerHTML = ''; z.teethL = []; z.teethR = [];
    for (var y = -PITCH; y < H + PITCH; y += PITCH) {
      var a = document.createElementNS(NS, 'rect');
      a.setAttribute('width', 11); a.setAttribute('height', 6); a.setAttribute('rx', 2);
      z.gL.appendChild(a); z.teethL.push({ el: a, y: y });
      var b = document.createElementNS(NS, 'rect');
      b.setAttribute('width', 11); b.setAttribute('height', 6); b.setAttribute('rx', 2);
      z.gR.appendChild(b); z.teethR.push({ el: b, y: y + PITCH / 2 });
    }
    z.H = H; z.W = W;
  };

  /* s = 0（閉じている）〜 1（抜けきった） */
  var drawZip = function (z, s) {
    var W = stage.clientWidth, H = stage.clientHeight;
    if (z.W !== W || z.H !== H) buildTeeth(z, W, H);
    var X = W - seamFromRight();
    var u1 = ease(s / 0.62);                 // 引き手が下りる
    var u2 = easeIn((s - 0.5) / 0.5);        // 本体とテープが左右へ抜ける
    var top = 96;                            // 閉じているときの引き手の位置（メニューの下）
    var pullY = top + u1 * (H - top + 60);
    var maxGap = Math.min(150, W * 0.16) * u1 + u2 * 40;
    var gapAt = function (y) { return y >= pullY ? 0 : maxGap * Math.pow(1 - y / Math.max(pullY, 1), 0.8); };
    // 本体（左）とテープ（右）の切り口
    var stepsN = 24, ptsL = [], ptsR = [];
    for (var k = 0; k <= stepsN; k++) {
      var y = (pullY * k) / stepsN, g = gapAt(y) / 2;
      ptsL.push(f1(X - 4 - g) + 'px ' + f1(y) + 'px');
      ptsR.push(f1(X + 4 + g) + 'px ' + f1(y) + 'px');
    }
    var clipL = 'polygon(0 0,' + ptsL.join(',') + ',' + f1(X - 4) + 'px ' + f1(pullY) + 'px,' + f1(X - 4) + 'px 100%,0 100%)';
    var clipR = 'polygon(' + ptsR.join(',') + ',' + f1(X + 4) + 'px 100%,100% 100%,100% 0)';
    var shiftL = -u2 * (X + 60), shiftR = u2 * (W - X + 80);
    z.panel.style.clipPath = clipL;
    z.panel.style.transform = u2 > 0 ? 'translateX(' + f1(shiftL) + 'px) rotate(' + (-2 * u2).toFixed(3) + 'deg)' : '';
    z.tape.style.clipPath = clipR;
    z.tape.style.transform = u2 > 0 ? 'translateX(' + f1(shiftR) + 'px)' : '';
    // テープの帯と歯
    var bandL = [], bandR = [];
    for (var j = 0; j <= stepsN; j++) {
      var yy = (H * j) / stepsN, gg = gapAt(yy) / 2;
      bandL.push([X - 4 - gg, yy]); bandR.push([X + 4 + gg, yy]);
    }
    var poly = function (edge, dx) {
      var a = edge.map(function (p) { return f1(p[0]) + ',' + f1(p[1]); });
      var b = edge.slice().reverse().map(function (p) { return f1(p[0] + dx) + ',' + f1(p[1]); });
      return a.concat(b).join(' ');
    };
    z.tapeL.setAttribute('points', poly(bandL, -14));
    z.tapeR.setAttribute('points', poly(bandR, 14));
    z.tapeL.setAttribute('transform', 'translate(' + f1(shiftL) + ',0)');
    z.tapeR.setAttribute('transform', 'translate(' + f1(shiftR) + ',0)');
    z.teethL.forEach(function (t) { var g = gapAt(t.y) / 2; t.el.setAttribute('x', f1(X - 9 - g + shiftL)); t.el.setAttribute('y', f1(t.y - 3)); });
    z.teethR.forEach(function (t) { var g = gapAt(t.y) / 2; t.el.setAttribute('x', f1(X - 2 + g + shiftR)); t.el.setAttribute('y', f1(t.y - 3)); });
    z.slider.setAttribute('transform', 'translate(' + f1(X + shiftR * 0) + ',' + f1(pullY) + ')');
    z.slider.style.opacity = u2 > 0.4 ? String(Math.max(0, 1 - (u2 - 0.4) * 3)) : '';
  };

  /* ---------- 着地させる要素 ---------- */
  els.forEach(function (el) {
    var pops = el.querySelectorAll('.r-label, .tc-statement, .tc-kicker, .tc-facts li, .tc-rows li, .tc-tiles li, .tc-about > img, .tc-lead, .r-steps, .r-skill > div, .tc-btn, .pocket, .tc-strip, .tc-cover__circle, .tc-cover .p-hero__title2, .tc-cover .p-hero__meta');
    Array.prototype.forEach.call(pops, function (p, k) {
      p.classList.add('tc-pop');
      p.dataset.d = String(Math.min(k * 0.05, 0.4));
      p.dataset.r = String(((k % 3) - 1) * 2);
    });
  });

  /* ---------- 写真の帯：もう1セット並べて途切れずに流す ---------- */
  var strip = stage.querySelector('.r-strip');
  if (strip && !reduce) {
    Array.prototype.slice.call(strip.children).forEach(function (li) {
      var c = li.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      c.querySelectorAll('img').forEach(function (img) { img.alt = ''; });
      strip.appendChild(c);
    });
    strip.classList.add('is-auto');
  }

  /* ---------- 点・メニュー・章番号 ---------- */
  var rail = stage.querySelector('.zc-rail');
  var nowEl = document.getElementById('tcNow');
  var allEl = document.getElementById('tcAll');
  if (allEl) allEl.textContent = (N < 10 ? '0' : '') + N;
  var go;
  var dots = els.map(function (el, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'zc-dot';
    b.setAttribute('aria-label', el.getAttribute('aria-label') || String(i + 1));
    b.innerHTML = '<i></i>';
    b.addEventListener('click', function () { go(i); });
    if (rail) rail.appendChild(b);
    return b;
  });
  var links = Array.prototype.slice.call(stage.querySelectorAll('.tc-lk'));
  var pockets = Array.prototype.slice.call(stage.querySelectorAll('.pocket'));
  var stripOn = false;
  var idOf = function (i) { return els[i] ? els[i].id : ''; };
  var setActive = function (a) {
    dots.forEach(function (d, i) { d.setAttribute('aria-current', String(i === a)); });
    links.forEach(function (l) { l.setAttribute('aria-current', String((l.getAttribute('data-ch') || l.getAttribute('href').replace(/^#/, '')) === idOf(a))); });
    if (nowEl) nowEl.textContent = (a < 9 ? '0' : '') + (a + 1);
    stage.setAttribute('data-tone', els[a].classList.contains('tc--dark') ? 'dark' : 'light');
    if (idOf(a) === 'documents') pockets.forEach(function (p) { p.classList.add('is-out'); });
  };
  var unit = function () { return stage.offsetHeight * SPC; };
  go = function (i) {
    if (reduce) { els[i].scrollIntoView({ block: 'start' }); return; }
    window.scrollTo({ top: Math.ceil(track.getBoundingClientRect().top + window.scrollY + i * unit()) + 1, behavior: 'smooth' });
  };
  var idx = function (hash) {
    var id = (hash || '').replace('#', '');
    for (var i = 0; i < N; i++) if (els[i].id === id) return i;
    return -1;
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var i = idx(a.getAttribute('href'));
    if (i < 0) return;
    e.preventDefault();
    go(i);
    try { history.replaceState(null, '', i ? a.getAttribute('href') : location.pathname); } catch (err) {}
  });

  /* ---------- 動きを減らす設定：章を縦に並べる ---------- */
  if (reduce) {
    root.classList.add('zc-stack');
    pockets.forEach(function (p) { p.classList.add('is-out'); });
    setActive(0);
    if (location.hash && idx(location.hash) > 0) els[idx(location.hash)].scrollIntoView({ block: 'start' });
    return;
  }
  root.classList.add('zc-on');

  /* ---------- スクロール → 開く量 ---------- */
  var frame = function (s) {
    var pos = clamp(s, 0, N - 1), k = Math.min(Math.floor(pos), N - 1);
    var split = k < N - 1 ? clamp((pos - k - HOLD) / (1 - HOLD), 0, 1) : 0;
    return { k: k, split: split, active: split > 0.6 ? k + 1 : k };
  };
  var snapTarget = function (s, dir) {
    var pos = clamp(s, 0, N - 1), k = Math.floor(pos);
    if (k >= N - 1) return null;
    var sp = clamp((pos - k - HOLD) / (1 - HOLD), 0, 1);
    if (sp <= 0.002 || sp >= 0.998) return null;
    return (dir > 0 ? sp > 0.12 : sp > 0.88) ? k + 1 : k + HOLD;
  };
  var paintPops = function (el, p) {
    Array.prototype.forEach.call(el.querySelectorAll('.tc-pop'), function (n) {
      var q = clamp((p - (Number(n.dataset.d) || 0)) * 2.6, 0, 1);
      if (q >= 1) { n.style.opacity = ''; n.style.translate = ''; n.style.rotate = ''; n.style.scale = ''; }
      else {
        n.style.opacity = q.toFixed(3);
        n.style.translate = '0 ' + f1((1 - q) * 40) + 'px';
        n.style.rotate = f1((1 - q) * (Number(n.dataset.r) || 0)) + 'deg';
        n.style.scale = (0.95 + 0.05 * q).toFixed(3);
      }
    });
  };

  var target = 0, cur = 0, raf = 0, last = performance.now(), shown = -1, lastY = window.scrollY, dir = 1, touching = false, timer = 0;
  var prev = els.map(function () { return { s: -1, p: -1 }; });
  var setHeight = function () { track.style.height = (stage.offsetHeight + (N - 1) * unit()) + 'px'; };
  var measure = function () { target = clamp(-track.getBoundingClientRect().top / unit(), 0, N - 1); };
  var apply = function (s) {
    var f = frame(s);
    els.forEach(function (el, i) {
      var on = i === f.k || (i === f.k + 1 && f.split > 0);
      if (on) el.setAttribute('data-on', ''); else el.removeAttribute('data-on');
      var sv = on && i === f.k ? f.split : 0;
      var pv = on ? (i === f.k ? 1 : clamp((f.split - 0.15) / 0.85, 0, 1)) : 0;
      if (!on && prev[i].s === 0 && prev[i].p === 0) return;
      if (prev[i].s === sv && prev[i].p === pv && Z[i].W === stage.clientWidth) return;
      prev[i] = { s: sv, p: pv };
      if (!Z[i].last) drawZip(Z[i], sv);
      paintPops(el, pv);
    });
    if (f.active !== shown) {
      shown = f.active;
      els.forEach(function (el, i) {
        el.inert = i !== shown;
        if (i !== shown) el.setAttribute('aria-hidden', 'true'); else el.removeAttribute('aria-hidden');
      });
      setActive(shown);
    }
    stripOn = idOf(f.k) === 'photo' || (idOf(f.k + 1) === 'photo' && f.split > 0);
  };
  var tick = function (now) {
    var dt = Math.min(64, now - last);
    last = now;
    cur = cur + (target - cur) * (1 - Math.exp(-dt / 110));
    if (Math.abs(target - cur) < 0.0004) cur = target;
    apply(cur);
    raf = cur !== target ? requestAnimationFrame(tick) : 0;
  };
  var kick = function () { measure(); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  var settle = function () {
    if (touching) return;
    var g = snapTarget(target, dir);
    if (g === null) return;
    window.scrollTo({ top: Math.ceil(track.getBoundingClientRect().top + window.scrollY + g * unit()) + 1, behavior: 'smooth' });
  };
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (y !== lastY) dir = y > lastY ? 1 : -1;
    lastY = y;
    kick();
    clearTimeout(timer);
    timer = setTimeout(settle, 170);
  }, { passive: true });
  window.addEventListener('resize', function () { setHeight(); prev.forEach(function (p) { p.s = -1; p.p = -1; }); kick(); });
  window.addEventListener('touchstart', function () { touching = true; }, { passive: true });
  window.addEventListener('touchend', function () { touching = false; clearTimeout(timer); timer = setTimeout(settle, 260); }, { passive: true });
  window.addEventListener('keydown', function (e) {
    var t = e.target;
    if (t && t.closest && t.closest('input, textarea, select, video, .r-strip')) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); go(Math.min(N - 1, shown + 1)); }
    else if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); go(Math.max(0, shown - 1)); }
  });

  setHeight();
  measure();
  cur = target;
  // 閉じたファスナーを全章に描いておく
  Z.forEach(function (z) { if (!z.last) drawZip(z, 0); });
  apply(cur);
  if (location.hash && idx(location.hash) > 0) {
    var i0 = idx(location.hash);
    requestAnimationFrame(function () {
      window.scrollTo(0, Math.ceil(track.getBoundingClientRect().top + window.scrollY + i0 * unit()) + 1);
      kick();
    });
  }

  /* ---------- 表紙：マウスで少し動く ---------- */
  var pr = 0, mx = 0, my = 0;
  stage.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX / window.innerWidth * 2 - 1;
    my = e.clientY / window.innerHeight * 2 - 1;
    if (!pr) pr = requestAnimationFrame(function () {
      pr = 0;
      Array.prototype.forEach.call(stage.querySelectorAll('.zc-ch[data-on] .tc-par'), function (n) {
        var dp = Number(n.dataset.dp) || 0;
        n.style.transform = 'translate3d(' + f1(mx * dp) + 'px,' + f1(my * dp * 0.5) + 'px,0)';
      });
    });
  });

  /* ---------- 写真の帯：自動でゆっくり流れる ---------- */
  if (strip) {
    var paused = false, pos = 0, lastT = 0, SPEED = 28;
    var stepStrip = function (t) {
      if (stripOn && !paused && lastT) {
        var half = strip.children.length / 2;
        var w = strip.children[half].offsetLeft - strip.children[0].offsetLeft;
        pos += SPEED * Math.min(t - lastT, 64) / 1000;
        if (w > 0 && pos >= w) pos -= w;
        strip.scrollLeft = pos;
      }
      lastT = t;
      requestAnimationFrame(stepStrip);
    };
    strip.addEventListener('mouseenter', function () { paused = true; });
    strip.addEventListener('mouseleave', function () { pos = strip.scrollLeft; paused = false; });
    strip.addEventListener('touchstart', function () { paused = true; }, { passive: true });
    strip.addEventListener('touchend', function () { setTimeout(function () { pos = strip.scrollLeft; paused = false; }, 2500); }, { passive: true });
    requestAnimationFrame(stepStrip);
  }
})();
