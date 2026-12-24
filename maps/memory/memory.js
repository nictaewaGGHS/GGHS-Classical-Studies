/* Maps from memory: put the places back on an empty map, using only the pages the student has reached.
   The places come from maps/memory.txt (built into data.js). Address: ?unit=y13-al&map=al-issus&to=2-1 (all can be left out),
   or ?year=y12. With no unit it starts with the unit of the last page they opened.
   Where they are up to: the address, else the class tracker (when the class is on this unit), else the last page of the unit
   opened on this device, else the end of the unit. They can change it. Best scores are kept on this device only. */
(() => {
  const D = window.MEMORY, B = window.MAP_BASE, NS = 'http://www.w3.org/2000/svg', $ = id => document.getElementById(id), svg = $('map'), side = $('side');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const X = lo => lo * B.K * B.U, Y = la => -la * B.U, Q = new URLSearchParams(location.search);
  // Where a unit's pages are, and the last page opened on this device: { unit, page }
  const home = u => D.units[u][2] || `/units/${u}/`, IDS = Object.keys(D.units).filter(u => !D.units[Q.get('unit')] && Q.get('year') ? u.startsWith(Q.get('year')) : true);
  const LAST = (() => { const l = window.SP && SP.lastPage && SP.lastPage(), u = l && Object.keys(D.units).find(u => l.path.includes(home(u))); return u ? { unit: u, page: l.path.split(home(u))[1].split('/')[0] } : {}; })();
  const UNIT = D.units[Q.get('unit')] ? Q.get('unit') : IDS.includes(LAST.unit) ? LAST.unit : IDS[0] || 'y13-al', SECS = D.sections[UNIT], MAPS = D.maps.filter(m => m.unit === UNIT), nth = s => SECS.findIndex(x => x[0] === s);
  MAPS.forEach(m => m.s.forEach(s => { s.x = X(s.lo); s.y = Y(s.la); }));
  $('land').setAttribute('d', B.land); $('lakes').setAttribute('d', B.lakes); $('rivers').setAttribute('d', B.rivers);
  const el = (n, a, kids) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); (kids || []).forEach(k => e.append(k)); return e; };
  const LEAST = 3, store = 'gghs_mapmem';                    // a map opens once this many of its places have been reached
  const best = () => { try { return JSON.parse(localStorage.getItem(store)) || {}; } catch (e) { return {}; } };

  let upto = SECS.length - 1, map = null, level = 'dots', L = [], put = {}, pick = null, step = 'put', got = 0, msg = '', cross = null, first = null, W = 800, H = 600, cam = {};
  const places = m => m.s.filter(s => nth(s.sec) <= upto), trip = () => L.filter(s => !s.off), at = p => [(p.x - cam.x) * cam.s + W / 2, (p.y - cam.y) * cam.s + H / 2];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let bank = [];
  const reach = s => Math.max(30, Math.min(W, H) * .06) * (s.q ? 1.5 : 1);     // how far off still counts, in pixels

  /* ---------- the map ---------- */
  function size() {
    const b = $('mapbox'), P = map.s, x0 = Math.min(...P.map(p => p.x)), x1 = Math.max(...P.map(p => p.x)), y0 = Math.min(...P.map(p => p.y)), y1 = Math.max(...P.map(p => p.y));
    H = b.clientHeight; let gap = 1e9; const full = b.clientWidth, room = full < 700 ? 150 : 190;
    // a small screen scrolls sideways rather than squashing the places together
    P.forEach((p, i) => P.slice(i + 1).forEach(q => { gap = Math.min(gap, Math.hypot(p.x - q.x, p.y - q.y)); }));
    // and a map of a small area can be drawn bigger, so that no two places touch
    const s = Math.min((H - 110) / (y1 - y0), Math.max(200 / B.U, Math.min(1200 / B.U, 60 / gap)));
    const least = Math.min(s, Math.max(14 / B.U, 24 / gap)), fits = Math.min(s, (full - room) / (x1 - x0)); cam.s = Math.max(fits, full < 700 ? Math.max(least, s * .55) : Math.min(s, 16 / gap)); W = Math.max(full, (x1 - x0) * cam.s + room);
    cam.x = (x0 + x1) / 2 + (full < 700 ? 40 : 25) / cam.s; cam.y = (y0 + y1) / 2;
    cam.x = Math.min(cam.x, X(81.5) - W / 2 / cam.s);        // the coastline we have stops at 82 degrees east
    svg.style.width = W + 'px';
  }
  function draw() {
    $('ground').setAttribute('transform', `translate(${W / 2 - cam.x * cam.s} ${H / 2 - cam.y * cam.s}) scale(${cam.s})`);
    const pins = $('pins'); pins.textContent = ''; $('route').textContent = ''; $('cross').textContent = ''; const boxes = [];
    const cv = draw.cv || (draw.cv = document.createElement('canvas').getContext('2d')); cv.font = '700 16px Arial';
    const spots = step === 'put' ? (level === 'dots' ? L.map(at) : []).concat(Object.values(put).map(at)) : L.map(at); spots.forEach(([x, y]) => boxes.push([x - 11, y - 11, x + 11, y + 11]));
    const label = (g, t, x, y) => {
      const w = cv.measureText(t).width + 4, h = 19, r = 12; let done = false;
      for (const pass of [0, 1]) { for (const [a, b, an, dx, dy] of [[x + r + 3, y - h / 2, 'start', r + 5, 5.5], [x - r - 3 - w, y - h / 2, 'end', -r - 5, 5.5], [x - w / 2, y - r - 2 - h, 'middle', 0, -r - 6], [x - w / 2, y + r + 2, 'middle', 0, r + 17]]) {
        if (a < 2 || a + w > W - 2 || b < 2 || b + h > H - 2 || (!pass && boxes.some(o => a < o[2] && a + w > o[0] && b < o[3] && b + h > o[1]))) continue;
        boxes.push([a, b, a + w, b + h]); const e = el('text', { x: dx, y: dy, 'text-anchor': an }); e.textContent = t; const under = el('g', { transform: g.getAttribute('transform') }, [e]); Object.assign(under.dataset, g.dataset); under.classList.add('nm'); pins.prepend(under); done = true; break; } if (done) break; }
    };
    const g = (c, p, r, kids) => { const [x, y] = at(p), e = el('g', { class: c, transform: `translate(${x} ${y})` }, [el('circle', { r }), ...(kids || [])]); pins.append(e); return [e, x, y]; };
    if (step === 'put') {
      if (level === 'dots') L.forEach((s, i) => { if (Object.values(put).includes(s)) return; const [e] = g('slot', s, 9, [el('circle', { r: 20, style: 'fill:transparent;stroke:none' })]); e.dataset.slot = i; e.setAttribute('tabindex', '0'); e.setAttribute('role', 'button'); e.setAttribute('aria-label', 'Empty dot ' + (i + 1)); });
      Object.entries(put).forEach(([n, p]) => { const [e, x, y] = g('put' + (pick === n ? ' on' : ''), p, 8); e.dataset.name = n; label(e, n, x, y); });
      if (cross) { const [x, y] = cross; $('cross').append(el('path', { d: `M${x - 13} ${y}H${x + 13}M${x} ${y - 13}V${y + 13}` })); }
      return;
    }
    if (step === 'marked') L.forEach(s => {
      const p = put[s.n], ok = right(s);
      if (!ok && p) { const [x, y] = at(p), [a, b] = at(s); pins.append(el('line', { class: 'was', x1: x, y1: y, x2: a, y2: b }), el('circle', { class: 'wasdot', cx: x, cy: y, r: 6 })); }
    });
    const T = trip(), line = (a, b) => { const pts = [a, ...(map.s.slice(map.s.indexOf(a) + 1, map.s.indexOf(b)).some(s => !s.off) ? [] : b.w || []).map(p => ({ x: X(p[1]), y: Y(p[0]) })), b].map(at); $('route').append(el('path', { class: 'way', d: 'M' + pts.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L') })); };
    if (map.r && step === 'order') for (let i = 1; i < got; i++) line(T[i - 1], T[i]);
    L.forEach((s, i) => {
      let r;
      if (step === 'order' && !s.off) { const n = T.indexOf(s), on = n < got; r = g('ask' + (on ? ' got' : ''), s, on ? 13 : 9, [el('circle', { r: 20, style: 'fill:transparent;stroke:none' })]); if (on) { const t = el('text', { class: 'no', y: 5 }); t.textContent = n + 1; r[0].append(t); } }
      else if (step === 'order') return;
      else { r = g('real' + (right(s) ? '' : ' miss'), s, 9, right(s) ? [el('path', { class: 'tick', d: 'M-4 0L-1 4L5 -4' })] : []); }
      r[0].dataset.real = i; r[0].setAttribute('tabindex', '0'); r[0].setAttribute('role', 'button'); r[0].setAttribute('aria-label', s.n); label(r[0], s.n, r[1], r[2]);
    });
  }
  const right = s => { const p = put[s.n]; if (!p) return false; if (level === 'dots') return p === s; return p.ok; };
  const near = s => { const p = put[s.n]; return !!p && level !== 'dots' && !p.ok && p.close; };

  /* ---------- the panel ---------- */
  function panel() {
    const score = L.filter(right).length, T = trip(); let h = `<h2>${esc(map.n)}</h2>`;
    if (step === 'put') {
      const down = Object.keys(put).length, b = best()[map.id + '|' + level];
      h += `<p>${esc(map.about)}</p><div class="row lvl" style="margin-top:12px"><button type="button" data-level="dots" aria-pressed="${level === 'dots'}">With dots</button><button type="button" data-level="blank" aria-pressed="${level === 'blank'}">Blank map</button></div>
        <p class="msg" role="status">${esc(msg || (pick ? `Now click where ${pick} goes.` : down === L.length ? 'All done. Check your map.' : 'Choose a name.'))}</p>
        <ul class="bank">${bank.map(n => `<li><button type="button" data-pick="${esc(n)}" class="${put[n] ? 'down' : ''}" aria-pressed="${pick === n}">${esc(n)}</button></li>`).join('')}</ul>
        <div class="row"><button type="button" class="btn alt" data-do="check"${down ? '' : ' disabled'}>Check my map</button></div>${b ? `<p>Your best: ${b[0]} out of ${b[1]}</p>` : ''}`;
    } else if (step === 'marked') {
      const miss = L.filter(s => !right(s));
      h += `<p class="msg" role="status">${score === L.length ? `All ${L.length} right.` : `${score} out of ${L.length} right.`}</p><p>Click a place to see what happened there.</p>
        <div class="row">${miss.length ? '<button type="button" class="btn alt" data-do="fix">Try the wrong ones again</button>' : level === 'dots' ? '<button type="button" class="btn alt" data-do="blank">Now try the blank map</button>' : ''}${map.r && T.length > 2 ? `<button type="button" class="btn ${miss.length ? 'ghost' : level === 'dots' ? 'ghost' : 'alt'}" data-do="order">Put the route in order</button>` : ''}<button type="button" class="btn ghost" data-do="again">Start again</button></div>
        <ul class="marks">${[...miss, ...L.filter(right)].map(s => `<li><button type="button" data-real="${L.indexOf(s)}">${esc(s.n)}</button><span>${right(s) ? 'Right' : near(s) ? 'Close, but not quite' : put[s.n] ? 'Not there' : 'You left this one out'}</span></li>`).join('')}</ul>`;
    } else {
      const all = got === T.length;
      h += `<p class="msg" role="status">${esc(msg || (all ? T.length < map.s.filter(s => !s.off).length ? 'That’s the route so far.' : 'That’s the whole route.' : got ? 'Which place came next?' : 'Which place came first?'))}</p>${all ? '' : '<p>Click the places in the order of the journey.</p>'}
        ${got ? `<p><b>${got}. ${esc(T[got - 1].n)}.</b> ${esc(T[got - 1].i[2])}</p>` : ''}
        <div class="row">${all ? '<button type="button" class="btn alt" data-do="order">Do the route again</button>' : '<button type="button" class="btn ghost" data-do="show">Show me the next one</button>'}<button type="button" class="btn ghost" data-do="again">Back to the empty map</button></div>
        <ol class="marks">${T.slice(0, got).map((s, i) => `<li><button type="button" data-real="${L.indexOf(s)}">${i + 1}. ${esc(s.n)}</button></li>`).join('')}</ol>`;
    }
    side.innerHTML = h;
  }
  function popup(s) {
    const pop = $('pop'); pop.hidden = !s; if (!s) return;
    pop.innerHTML = `<button type="button" class="x" aria-label="Close">×</button><b>${esc(s.n)}</b><p>${esc(s.i[2])} <a href="../${esc(s.i[0])}">Read the page</a></p>${s.q ? '<p class="more">Nobody knows exactly where this was.</p>' : ''}`;
    const [x, y] = at(s), w = pop.offsetWidth, h = pop.offsetHeight, up = y - h - 24 > 4, left = Math.max(6, Math.min(W - w - 6, x - w / 2));
    pop.classList.toggle('under', !up); pop.style.left = left + 'px'; pop.style.top = (up ? y - h - 24 : y + 24) + 'px'; pop.style.setProperty('--tip', Math.max(20, Math.min(w - 20, x - left)) + 'px');
    const b = $('mapbox'); if (left < b.scrollLeft || left + w > b.scrollLeft + b.clientWidth) b.scrollLeft = left - 10;
  }
  $('pop').addEventListener('click', e => { if (e.target.closest('.x')) popup(null); });
  const redo = () => { draw(); panel(); };

  /* ---------- playing ---------- */
  function start(m, lv) {
    map = m; if (lv) level = lv; L = places(m); put = {}; pick = null; step = 'put'; msg = ''; got = 0; cross = null; first = null; bank = shuffle(L.map(s => s.n)); popup(null);
    const u = new URL(location); u.searchParams.set('map', m.id); history.replaceState(null, '', u);
    size(); $('mapbox').scrollLeft = 0; tabs(); redo(); side.scrollTop = 0;
  }
  function drop(p) {                                         // p: a dot, or { x, y } on the blank map
    if (!pick) { msg = 'Choose a name first.'; return panel(); }
    if (put[pick] && put[pick].lock) return;
    for (const n in put) if (put[n] === p) { if (put[n].lock) return; delete put[n]; }
    put[pick] = p; msg = ''; pick = bank.slice(bank.indexOf(pick) + 1).concat(bank).find(n => !put[n]) || null; redo();
  }
  function check() {
    if (level === 'blank') L.forEach(s => { const p = put[s.n]; if (!p) return; const d = Math.hypot(p.x - s.x, p.y - s.y) * cam.s; p.ok = d <= reach(s); p.close = d <= reach(s) * 2.3; });
    step = 'marked'; pick = null; msg = ''; cross = null;
    if (first == null) { first = L.filter(right).length; const b = best(), k = map.id + '|' + level, o = b[k]; if (!o || first / L.length > o[0] / o[1] || (first / L.length === o[0] / o[1] && L.length > o[1])) { b[k] = [first, L.length]; try { localStorage.setItem(store, JSON.stringify(b)); } catch (e) {} } }     // the first go is what counts
    redo(); side.scrollTop = 0; if (!matchMedia('(max-width:900px)').matches) side.focus({ preventScroll: true });
  }
  function next(s) {
    const T = trip(); if (got >= T.length) return popup(s);
    if (s === T[got]) { got++; msg = ''; popup(null); } else if (T.indexOf(s) < got) return popup(s); else { msg = `Not ${s.n} yet. Try another one.`; popup(null); }
    redo();
  }
  side.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.level) return start(map, d.level);
    if (d.pick) { pick = pick === d.pick ? null : d.pick; msg = ''; redo(); const n = side.querySelector(`[data-pick="${CSS.escape(d.pick)}"]`); if (n) n.focus({ preventScroll: true }); return; }
    if (d.real) return popup(L[d.real]);
    if (d.do === 'check') check();
    else if (d.do === 'fix') { L.forEach(s => { if (!right(s)) delete put[s.n]; }); bank = shuffle(L.filter(s => !put[s.n]).map(s => s.n)); step = 'put'; popup(null); redo(); }
    else if (d.do === 'blank') start(map, 'blank');
    else if (d.do === 'again') start(map);
    else if (d.do === 'order') { step = 'order'; got = 0; msg = ''; popup(null); redo(); }
    else if (d.do === 'show') { got++; msg = ''; popup(null); redo(); }
  });
  function hit(t, x, y) {
    const e = t.closest && t.closest('[data-real],[data-slot],[data-name]'); let d = e ? e.dataset : {};
    // two places can be so close that their circles overlap: take the one nearest to the click
    if (x > -99 && (d.slot != null || d.real != null)) { const n = [...svg.querySelectorAll(d.slot != null ? '[data-slot]' : '[data-real]:not(.nm)')].map(g => { const p = at(L[g.dataset.slot || g.dataset.real]); return [Math.hypot(p[0] - x, p[1] - y), g]; }).sort((a, b) => a[0] - b[0])[0]; if (n[0] < 22) d = n[1].dataset; }
    if (step === 'put') {
      if (d.slot != null) return drop(L[d.slot]);
      if (d.name && (!pick || pick === d.name) && bank.includes(d.name)) { pick = pick === d.name ? null : d.name; msg = ''; return redo(); }
      if (level === 'dots') { const n = L.filter(s => !Object.values(put).includes(s)).map(s => [Math.hypot(at(s)[0] - x, at(s)[1] - y), s]).sort((a, b) => a[0] - b[0])[0]; if (n && n[0] < 40) return drop(n[1]); msg = pick ? 'Click one of the dots.' : 'Choose a name first.'; return panel(); }
      return drop({ x: (x - W / 2) / cam.s + cam.x, y: (y - H / 2) / cam.s + cam.y });
    }
    if (d.real != null) step === 'order' ? next(L[d.real]) : popup(L[d.real]); else popup(null);
  }
  svg.addEventListener('click', e => { const r = svg.getBoundingClientRect(); cross = null; hit(e.target, e.clientX - r.left, e.clientY - r.top); });
  svg.addEventListener('keydown', e => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key], k = e.shiftKey ? 3 : 12;
    if (d && step === 'put') { cross = cross || [W / 2, H / 2]; cross = [Math.max(4, Math.min(W - 4, cross[0] + d[0] * k)), Math.max(4, Math.min(H - 4, cross[1] + d[1] * k))]; draw(); e.preventDefault(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const f = e.target.closest('[tabindex]'); if (f !== svg) hit(f, -99, -99); else if (cross) hit(svg, ...cross); }
  });

  /* ---------- which map, and how far they have got ---------- */
  function tabs() {
    $('which').innerHTML = MAPS.map(m => { const n = places(m).length, open = n >= LEAST, from = open ? '' : SECS[m.s.map(s => nth(s.sec)).sort((a, b) => a - b)[LEAST - 1]][2]; return `<button type="button" role="tab" data-map="${m.id}" aria-selected="${m === map}"${open ? '' : ' disabled'}>${esc(m.n)}<small>${open ? n + ' places' : 'Opens at ' + from}</small></button>`; }).join('');
  }
  $('which').addEventListener('click', e => { const b = e.target.closest('button'); if (b) start(MAPS.find(m => m.id === b.dataset.map)); });
  const open = () => MAPS.filter(m => places(m).length >= LEAST);
  function set(i, why, want) {
    upto = i; if (!open().length) upto = SECS.findIndex((s, n) => MAPS.some(m => m.s.filter(p => nth(p.sec) <= n).length >= LEAST)); if (upto !== i) why = `The maps start at ${SECS[upto][1]}.`;
    $('upto').value = SECS[upto][0]; $('why').textContent = why;
    // the map they are working on now: the newest one that is open, not counting the whole campaign
    const O = open(), big = m => m.id.endsWith('-all') && O.length > 1; start(O.find(m => m.id === want) || O.filter(m => !big(m)).pop());
  }
  $('unit').innerHTML = [...new Set(Object.values(D.units).map(u => u[1]))].map(y => `<optgroup label="${esc(y)}">${Object.entries(D.units).filter(u => u[1][1] === y).map(([id, u]) => `<option value="${id}">${esc(u[0])}</option>`).join('')}</optgroup>`).join('');
  $('unit').value = UNIT; $('unit').onchange = e => { location.search = '?unit=' + e.target.value; };
  $('upto').innerHTML = SECS.map(s => `<option value="${s[0]}">${esc(s[1])}</option>`).join('');
  $('upto').onchange = e => { touched = true; set(nth(e.target.value), '', null); };
  let touched = false;
  const seen = () => LAST.unit === UNIT ? nth(LAST.page) : -1;
  if (nth(Q.get('to')) >= 0) set(nth(Q.get('to')), '', Q.get('map'));
  else {
    const l = seen(); set(l >= 0 ? l : SECS.length - 1, l >= 0 ? 'This is the last page you opened. Change it if you’re further on.' : 'Choose the section you’re up to, and you’ll only get places up to there.', Q.get('map'));
    // The class tracker is public (see loadTrack in year.js), and beats the last page if the class is on this unit.
    fetch('https://script.google.com/macros/s/AKfycbxvFWvk37ncjn5yfaa1DAlvtQFsPRPq6ZZ7YbkqsYRWJ_d1_2ZO91kotr9gP2qMyNlV/exec?track=1').then(r => r.json()).then(j => {
      const T = j && j.track || {}, y = UNIT.slice(0, 3), t = UNIT.startsWith('y13-id-') ? T['y13/' + UNIT.slice(7)] : T[y] && T[y].unit === UNIT ? T[y] : null;
      // Pots and Pompeii are tracked by path, not by page, so they go by the last page opened
      if (!t || !t.unit || D.units[UNIT][2] || touched || Object.keys(put).length) return;
      set(Math.max(0, Math.min(SECS.length - 1, Number(t.step) || 0)), 'This is where your class is up to.', Q.get('map'));
    }).catch(() => {});
  }
  let wide = $('mapbox').clientWidth;
  new ResizeObserver(() => { const b = $('mapbox'); if (b.clientHeight === H && b.clientWidth === wide) return; wide = b.clientWidth; size(); draw(); popup(null); }).observe($('mapbox'));
  window.MEM_TEST = { at: n => at(L.find(s => s.n === n)), names: () => L.map(s => s.n), route: () => trip().map(s => s.n), cam };
})();
