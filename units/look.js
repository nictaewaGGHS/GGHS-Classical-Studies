/* Depth studies on the booklet pages of a unit about art (tools/unit-pages/build.py: study / lead / dot / term / shot lines), built to work like
   the viewers on Stupid Pots. A study has several views of one work. Press a number to zoom in on that feature, or a chip (art, technique,
   ideology) to light up the part it describes. Below it: three practice activities made from the same words. Nothing here is saved or sent. */
(function () {
  'use strict';
  var KIND = { A: 'Art', T: 'Technique', I: 'Ideology' };
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function btn(cls, html) { var b = el('button', cls, html); b.type = 'button'; return b; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function gone(img) {
    img.addEventListener('error', function () {
      if (img.dataset.gone) return;
      img.dataset.gone = 1; img.style.visibility = 'hidden';
      (img.closest('.dx-stage,.shot-pic') || img.parentNode).appendChild(el('span', 'dx-gone', 'This photo didn’t load. The link to it still works.'));
    });
  }

  function study(box) {
    var D = JSON.parse(box.querySelector('script').textContent), V = D.views, cur = 0, z = 1, cx = 50, cy = 50, n = 0;
    V.forEach(function (v) { v.dots.forEach(function (d) { d.n = v.letters ? String.fromCharCode(65 + n) : n + 1; n++; }); });
    var main = el('div', 'dx-main'), stage = el('div', 'dx-stage'), inner = el('div', 'dx-in'), pic = el('img'), side = el('div', 'dx-side'), panel = el('div', 'dx-panel');
    var tabs = el('div', 'dx-tabs'), tools = el('div', 'dx-tools'), cap = el('p', 'dx-cap'), feats = el('div', 'dx-feats'), terms = el('div', 'dx-terms');
    panel.setAttribute('aria-live', 'polite');
    gone(pic);
    inner.appendChild(pic); stage.appendChild(inner); stage.appendChild(tools);
    side.appendChild(panel);
    var left = el('div', 'dx-left'); left.appendChild(stage); left.appendChild(cap);
    main.appendChild(left); main.appendChild(side);

    function fit() {
      var v = V[cur], W = stage.clientWidth, H = stage.clientHeight, r = Math.min(W / v.w, H / v.h);
      inner.style.width = v.w * r + 'px'; inner.style.height = v.h * r + 'px';
      place();
    }
    function place() {
      var W = stage.clientWidth, H = stage.clientHeight, w = inner.offsetWidth, h = inner.offsetHeight;
      function at(size, win, c) {
        var big = size * z;
        if (big <= win) return (win - big) / 2;
        return Math.max(win - big, Math.min(0, win / 2 - c / 100 * big));
      }
      inner.style.transform = 'translate(' + at(w, W, cx) + 'px,' + at(h, H, cy) + 'px) scale(' + z + ')';
      inner.style.setProperty('--un', 1 / z);
      stage.classList.toggle('zoomed', z > 1.01);
      if (z > 1.2 && V[cur].big && pic.src !== V[cur].big && !V[cur].asked) {
        var v = V[cur], b = new Image(); v.asked = 1;
        b.onload = function () { v.src = v.big; if (V[cur] === v) pic.src = v.big; };
        b.src = v.big;
      }
    }
    function say(kind, title, text) {
      panel.innerHTML = '<p class="dx-k"></p><h4></h4><p class="dx-t"></p>';
      panel.children[0].textContent = kind; panel.children[1].innerHTML = title; panel.children[2].innerHTML = text;
    }
    function mark(b) {
      box.querySelectorAll('.dx-feats .on,.dx-terms .on').forEach(function (x) { x.classList.remove('on'); });
      box.querySelectorAll('.dx-dot.on').forEach(function (x) { x.classList.remove('on'); });
      box.querySelectorAll('.dx-feats button,.dx-terms button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      if (b) b.classList.add('on');
    }
    function show(i, keep) {
      cur = i; z = 1; cx = cy = 50;
      var v = V[i];
      if (pic.dataset.gone) { delete pic.dataset.gone; pic.style.visibility = ''; var g = stage.querySelector('.dx-gone'); if (g) g.remove(); }
      pic.src = v.src; pic.alt = v.cap;
      cap.innerHTML = v.cap + ' ' + v.credit;
      inner.querySelectorAll('.dx-dot,.dx-area').forEach(function (x) { x.remove(); });
      v.dots.forEach(function (d) {
        var b = btn('dx-dot', d.n); b.style.left = d.x + '%'; b.style.top = d.y + '%'; b.setAttribute('aria-label', d.n + ': ' + d.name.replace(/<[^>]+>/g, ''));
        b.onclick = function (e) { e.stopPropagation(); feature(i, d); }; d.b = b; inner.appendChild(b);
      });
      tabs.querySelectorAll('button').forEach(function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); });
      if (!keep) { mark(null); say('Start here', v.tab || D.title || 'The whole work', v.dots.length ? 'Press a number on the photo to zoom in on it, or choose from the lists below.' : 'Use + and drag to look around.'); }
      fit();
    }
    function feature(i, d) {
      if (cur !== i || inner.querySelector('.dx-area')) show(i, true);
      mark(d.chip); d.b.classList.add('on');
      cx = d.x; cy = d.y; z = Math.max(z, 2.6); place();
      say('Look closely', d.n + ' · ' + d.name, d.text);
    }
    function term(t, b) {
      show(t.v, true); mark(b);
      var a = el('span', 'dx-area'); a.style.cssText = 'left:' + t.x + '%;top:' + t.y + '%;width:' + t.w + '%;height:' + t.h + '%'; inner.appendChild(a);
      cx = t.x + t.w / 2; cy = t.y + t.h / 2;
      z = Math.max(1, Math.min(3, 70 / Math.max(t.w, t.h)));
      place(); say(KIND[t.k], t.name, t.text);
    }

    if (V.length > 1) V.forEach(function (v, i) { var b = btn('', v.tab || 'View ' + (i + 1)); b.onclick = function () { show(i); }; tabs.appendChild(b); });
    var max = null;
    function bigger(on) { main.classList.toggle('dx-max', on); document.documentElement.style.overflow = on ? 'hidden' : ''; max.innerHTML = on ? '✕ Close' : '⤢ Bigger'; fit(); if (!on) max.focus(); }
    [['+', 'Zoom in', function () { z = Math.min(6, z * 1.4); place(); }], ['−', 'Zoom out', function () { z = Math.max(1, z / 1.4); place(); }], ['⟲', 'Show the whole picture', function () { show(cur); }],
      ['⤢ Bigger', 'Make this viewer bigger', function () { bigger(!main.classList.contains('dx-max')); }]].forEach(function (t, k) { var b = btn('', t[0]); b.title = t[1]; if (k < 3) b.setAttribute('aria-label', t[1]); b.onclick = t[2]; tools.appendChild(b); if (k === 3) max = b; });
    main.addEventListener('keydown', function (e) { if (e.key === 'Escape' && main.classList.contains('dx-max')) bigger(false); });

    // Drag to look around when zoomed in.
    var drag = null;
    stage.addEventListener('pointerdown', function (e) { if (z <= 1.01 || e.target.closest('button')) return; drag = { x: e.clientX, y: e.clientY, cx: cx, cy: cy }; stage.setPointerCapture(e.pointerId); inner.style.transition = 'none'; });
    stage.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var hx = 50 * stage.clientWidth / (inner.offsetWidth * z), hy = 50 * stage.clientHeight / (inner.offsetHeight * z);
      var lim = function (v, h) { return h >= 50 ? 50 : Math.max(h, Math.min(100 - h, v)); };
      cx = lim(drag.cx - (e.clientX - drag.x) / (inner.offsetWidth * z) * 100, hx); cy = lim(drag.cy - (e.clientY - drag.y) / (inner.offsetHeight * z) * 100, hy); place();
    });
    ['pointerup', 'pointercancel'].forEach(function (k) { stage.addEventListener(k, function () { drag = null; inner.style.transition = ''; }); });

    V.forEach(function (v, i) {
      if (!v.dots.length) return;
      var g = el('div', 'dx-row', '<span>' + (v.tab || 'Features') + '</span>');
      v.dots.forEach(function (d) { var b = btn('', '<i>' + d.n + '</i>' + d.name); b.onclick = function () { feature(i, d); near(); }; d.chip = b; g.appendChild(b); });
      feats.appendChild(g);
    });
    ['A', 'T', 'I'].forEach(function (k) {
      var ts = D.terms.filter(function (t) { return t.k === k; });
      if (!ts.length) return;
      var g = el('div', 'dx-row k' + k, '<span>' + KIND[k] + '</span>');
      ts.forEach(function (t) { var b = btn('', t.name); b.onclick = function () { term(t, b); near(); }; g.appendChild(b); });
      terms.appendChild(g);
    });
    // On a phone the lists sit well below the photo: bring it back into view.
    function near() { var r = stage.getBoundingClientRect(); if (r.top < 60 || r.top > innerHeight * 0.6) window.scrollTo({ top: scrollY + r.top - 100, behavior: 'smooth' }); }

    if (V.length > 1) box.appendChild(tabs);
    if (terms.children.length) { terms.insertBefore(el('p', 'dx-h', 'Choose an idea and see it on the work'), terms.firstChild); box.appendChild(terms); }
    box.appendChild(main);
    feats.insertBefore(el('p', 'dx-h', 'Or choose a feature'), feats.firstChild); box.appendChild(feats);
    show(0);
    addEventListener('resize', fit);
    if (window.ResizeObserver) new ResizeObserver(fit).observe(stage);
    practice(box, D);
  }

  // Put each label in its place: press a label then the place, or drag it.
  function match(host, words, places, note) {
    // words: [{t, ok: place number}]; places: [{node}]
    var bank = el('div', 'dx-bank'), bar = el('div', 'dx-bar'), msg = el('span', 'dx-msg'), held = null, many = words.length > places.length;
    msg.setAttribute('role', 'status');
    function hold(c) { if (held) held.classList.remove('held'); held = held === c ? null : c; if (held) held.classList.add('held'); }
    var chips = shuffle(words).map(function (w) {
      var c = btn('dx-chip', w.t); c.draggable = true; c.w = w;
      c.addEventListener('dragstart', function (e) { if (held !== c) hold(c); e.dataTransfer.setData('text/plain', ''); e.dataTransfer.effectAllowed = 'move'; });
      c.onclick = function (e) { e.stopPropagation(); if (held && held !== c && c.parentNode !== bank && !many) { var p = c.parentNode.at; put(p); } else hold(c); };
      return c;
    });
    function clean() { host.querySelectorAll('.good,.bad').forEach(function (x) { x.classList.remove('good', 'bad'); }); msg.textContent = ''; }
    function put(i) {
      if (!held) return;
      clean();
      var s = places[i].slot;
      if (!many && s.firstChild && s.firstChild !== held) bank.appendChild(s.firstChild);
      s.appendChild(held); hold(held);
    }
    places.forEach(function (p, i) {
      p.slot.at = i;
      p.node.addEventListener('click', function () { put(i); });
      p.node.addEventListener('keydown', function (e) { if (e.target === p.node && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); put(i); } });
      p.node.tabIndex = 0; p.node.setAttribute('role', 'button');
      p.node.addEventListener('dragover', function (e) { e.preventDefault(); }); p.node.addEventListener('drop', function (e) { e.preventDefault(); put(i); });
    });
    bank.addEventListener('dragover', function (e) { e.preventDefault(); });
    bank.addEventListener('drop', function (e) { e.preventDefault(); if (held) { clean(); bank.appendChild(held); hold(held); } });
    bank.addEventListener('click', function () { if (held && held.parentNode !== bank) { clean(); bank.appendChild(held); hold(held); } });
    function reset() { if (held) hold(held); clean(); chips.forEach(function (c) { bank.appendChild(c); }); }
    function add(t, cls, f) { var b = btn('btn ' + cls, t); b.onclick = f; bar.appendChild(b); }
    add('Check', '', function () {
      clean(); var ok = 0, set = 0;
      chips.forEach(function (c) { if (c.parentNode === bank) return; set++; var good = c.w.ok === c.parentNode.at; if (good) ok++; c.classList.add(good ? 'good' : 'bad'); });
      msg.textContent = !set ? 'Put a label in place first.' : ok === chips.length ? 'All ' + ok + ' right!' : ok + ' of ' + chips.length + ' right.';
    });
    add('Show answers', 'ghost', function () { reset(); chips.forEach(function (c) { places[c.w.ok].slot.appendChild(c); c.classList.add('good'); }); });
    add('Start again', 'ghost', reset);
    bar.appendChild(msg);
    host.insertBefore(bank, host.firstChild); host.insertBefore(el('p', 'dx-note', note + ' Press a label, then press where it goes. You can drag it too.'), bank); host.appendChild(bar);
    reset();
  }

  function practice(box, D) {
    var wrap = el('div', 'dx-try'), acts = [], bar = el('div', 'dx-tabs'), body = el('div');
    var V = D.views.filter(function (v) { return v.dots.length >= 4; }), lab = V[0];
    if (lab) acts.push(['Label it', function (h) {
      var fig = el('div', 'dx-label'), im = el('img'), list = el('ol', 'dx-slots'); im.src = lab.src; im.alt = 'The work, with numbers to label'; gone(im); fig.appendChild(im);
      if (lab.h > lab.w) fig.classList.add('tall');
      var ds = shuffle(lab.dots), places = ds.map(function (d, i) {
        var s = el('span', 'dx-spot', i + 1); s.style.left = d.x + '%'; s.style.top = d.y + '%'; fig.appendChild(s);
        var li = el('li', '', '<i>' + (i + 1) + '</i>'), slot = el('span', 'slot'); li.appendChild(slot); list.appendChild(li); li.setAttribute('aria-label', 'Place ' + (i + 1));
        return { node: li, slot: slot };
      });
      var two = el('div', 'dx-two'); two.appendChild(fig); two.appendChild(list); h.appendChild(two);
      match(h, ds.map(function (d, i) { return { t: d.name, ok: i }; }), places, 'What is at each number?');
    }]);
    var kinds = ['A', 'T', 'I'].filter(function (k) { return D.terms.some(function (t) { return t.k === k; }); });
    if (kinds.length > 1 && D.terms.length > 3) acts.push([kinds.map(function (k) { return KIND[k]; }).join(', ').replace(/, ([^,]*)$/, ' or $1') + '?', function (h) {
      var g = el('div', 'dx-bins'), places = kinds.map(function (k) { var b = el('div', 'dx-bin', '<b>' + KIND[k] + '</b>'), s = el('div', 'slot'); b.appendChild(s); g.appendChild(b); b.setAttribute('aria-label', KIND[k]); return { node: b, slot: s }; });
      h.appendChild(g);
      match(h, shuffle(D.terms).slice(0, 9).map(function (t) { return { t: t.name, ok: kinds.indexOf(t.k) }; }), places, 'Is it about how the work looks, how it was made, or the idea behind it?');
    }]);
    var all = []; D.views.forEach(function (v) { if (!v.letters) v.dots.forEach(function (d) { all.push([v, d]); }); });
    if (all.length > 5) acts.push(['Name the detail', function (h) {
      var g = el('div', 'dx-crops'), four = [];
      // Four that can't be mistaken for each other: different names, and not close together on the same photo.
      shuffle(all).forEach(function (x) { if (four.length < 4 && !four.some(function (y) { return y[1].name === x[1].name || y[0] === x[0] && Math.hypot(y[1].x - x[1].x, (y[1].y - x[1].y) * x[0].h / x[0].w) < 26; })) four.push(x); });
      var places = four.map(function (x, i) {
        var v = x[0], d = x[1], f = el('div', 'dx-crop'), w = el('div', 'win'), im = el('img'), s = el('div', 'slot'), Z = v.h > v.w ? 2.6 : 3.4, r = v.h / v.w * 100 / 75; // the window is 4:3
        im.src = v.src; im.alt = 'Detail ' + (i + 1); gone(im);
        var L = Math.max(1 - Z, Math.min(0, 0.5 - d.x / 100 * Z)), T = Math.max(1 - Z * r, Math.min(0, 0.5 - d.y / 100 * Z * r));
        im.style.cssText = 'width:' + Z * 100 + '%;left:' + L * 100 + '%;top:' + T * 100 + '%';
        w.appendChild(im); f.appendChild(w); f.appendChild(s); g.appendChild(f); f.setAttribute('aria-label', 'Detail ' + (i + 1));
        return { node: f, slot: s };
      });
      h.appendChild(g);
      match(h, four.map(function (x, i) { return { t: x[1].name, ok: i }; }), places, 'These are cut out of the photos above.');
      var more = btn('btn ghost', 'Four more'); more.onclick = function () { go(acts.length - 1); }; h.querySelector('.dx-bar').insertBefore(more, h.querySelector('.dx-msg'));
    }]);
    if (!acts.length) return;
    function go(i) { body.innerHTML = ''; var h = el('div'); acts[i][1](h); body.appendChild(h); bar.querySelectorAll('button').forEach(function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); }); }
    wrap.appendChild(el('p', 'ak', 'Please recall')); wrap.appendChild(el('h4', '', 'Now try it without the notes'));
    acts.forEach(function (a, i) { var b = btn('', a[0]); b.onclick = function () { go(i); }; bar.appendChild(b); });
    wrap.appendChild(bar); wrap.appendChild(body); box.appendChild(wrap);
    // The pictures in it only load when it is nearly on screen.
    if (window.IntersectionObserver) { var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { o.disconnect(); go(0); } }, { rootMargin: '600px' }); o.observe(wrap); } else go(0);
  }

  document.querySelectorAll('.dx').forEach(study);

  // A photo card's picture opens bigger.
  var dlg;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.shot-pic');
    if (!b) return;
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'lk-box';
      dlg.innerHTML = '<img alt=""><p><span></span><button type="button" class="btn">Close</button></p>';
      dlg.addEventListener('click', function (x) { if (x.target === dlg || x.target.closest('button')) dlg.close(); });
      document.body.appendChild(dlg);
    }
    var big = dlg.querySelector('img'), small = b.querySelector('img');
    big.src = b.dataset.big; big.alt = small.alt;
    dlg.setAttribute('aria-label', small.alt);
    dlg.querySelector('span').textContent = small.alt;
    dlg.showModal();
  });
  document.querySelectorAll('.shot-pic img').forEach(gone);
})();
