/* The map page: every place in places.txt, the journeys in journeys.txt and the maps for each unit in unit-maps.txt.
   Addresses: #place/delphi  #year/y12  #journey/argonauts  #journey/argonauts/3  and ?show=y12 or ?show=y12-gr to start with one year or unit. */
(() => {
  const D = window.MAP_DATA, B = window.MAP_BASE, NS = 'http://www.w3.org/2000/svg';
  const $ = id => document.getElementById(id), svg = $('map'), side = $('side');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const X = lo => lo * B.K * B.U, Y = la => -la * B.U;
  const PLACES = D.places, byId = Object.fromEntries(PLACES.map(p => [p.id, p]));
  [...PLACES, ...D.journeys.flatMap(j => j.s)].forEach(p => { p.x = X(p.lo); p.y = Y(p.la); });
  $('land').setAttribute('d', B.land); $('lakes').setAttribute('d', B.lakes); $('rivers').setAttribute('d', B.rivers);

  /* names of seas and lands: [name, latitude, longitude, sea?, from zoom, to zoom] (zoom = pixels in a degree) */
  const NAMES = [['Mediterranean Sea', 33.9, 18.2, 1, 9, 90], ['Black Sea', 43.3, 34.3, 1, 9, 140], ['Aegean Sea', 38.75, 25.15, 1, 45, 260], ['Adriatic Sea', 42.6, 16.3, 1, 30, 200], ['Ionian Sea', 37.9, 18.8, 1, 38, 200], ['Tyrrhenian Sea', 39.9, 12.2, 1, 34, 200], ['Caspian Sea', 41.5, 50.8, 1, 9, 140], ['Red Sea', 24, 36.6, 1, 14, 140], ['Persian Gulf', 27, 51.2, 1, 14, 140], ['Atlantic Ocean', 44, -8, 1, 9, 100], ['Arabian Sea', 21, 64, 1, 9, 100],
    ['ITALY', 43.3, 12.3, 0, 20, 130], ['GREECE', 39.65, 21.6, 0, 45, 160], ['EGYPT', 27.6, 29.3, 0, 9, 160], ['MACEDON', 41.3, 22.3, 0, 60, 260], ['THRACE', 42.2, 25.6, 0, 26, 260], ['ASIA MINOR', 39, 32.4, 0, 20, 160], ['PERSIA', 31.6, 55.5, 0, 9, 140], ['MESOPOTAMIA', 34.8, 42.3, 0, 26, 160], ['BACTRIA', 36, 65.6, 0, 24, 160], ['INDIA', 27.6, 74, 0, 9, 160], ['LIBYA', 28.6, 17, 0, 9, 160], ['GAUL', 47, 3, 0, 9, 140], ['SPAIN', 40, -4, 0, 9, 140], ['ICELAND', 64.9, -18.5, 0, 9, 140], ['SWEDEN', 61, 15, 0, 9, 140], ['BRITAIN', 52.6, -1.4, 0, 9, 140], ['PELOPONNESE', 37.35, 22.05, 0, 110, 420], ['THESSALY', 39.6, 22.1, 0, 170, 420], ['ATTICA', 38.05, 23.85, 0, 300, 1200], ['SICILY', 37.5, 14.1, 0, 60, 300]];

  /* ---------- what is showing ---------- */
  let year = '', popOff = false, show = '', view = 'all', sel = null, stop = -1, W = 800, H = 600;
  const cam = { x: X(23), y: Y(38.5), s: .12 };          // the middle of the map, and pixels in a map unit
  const LIM = { x0: X(-26), x1: X(80), y0: Y(67), y1: Y(19) }, MAX = 1500 / B.U;
  const HOME = [[44.3, 11.5], [34, 30.5]], J = () => D.journeys.find(j => j.id === view);
  const has = (p, s) => p.i.some(i => i[0] === s || i[0].startsWith(s + '-'));
  const inShow = p => (!show || has(p, show)) && (!year || view !== 'year' || has(p, year));
  const shown = () => PLACES.filter(inShow);
  const minS = () => Math.max(W / (LIM.x1 - LIM.x0), H / (LIM.y1 - LIM.y0));
  const clamp = (v, a, b) => a > b ? (a + b) / 2 : Math.min(b, Math.max(a, v));
  function tidy(c) {
    c.s = clamp(c.s, minS(), MAX);
    c.x = clamp(c.x, LIM.x0 + W / 2 / c.s, LIM.x1 - W / 2 / c.s); c.y = clamp(c.y, LIM.y0 + H / 2 / c.s, LIM.y1 - H / 2 / c.s);
    return c;
  }

  /* ---------- drawing ---------- */
  const el = (n, a, kids) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); (kids || []).forEach(k => e.append(k)); return e; };
  const mark = (p, r) => {
    const g = [];
    if (p.q) g.push(el('circle', { class: 'ring', r: r + 3 }));
    if (p.k === 'battle') { const a = r * .8, d = `M${-a} ${-a}L${a} ${a}M${a} ${-a}L${-a} ${a}`; g.push(el('path', { class: 'halo', d }), el('path', { class: 'cross', d })); }
    else if (p.k === 'holy') g.push(el('path', { class: 'mark', d: `M0 ${-r * 1.35}L${r * 1.35} 0L0 ${r * 1.35}L${-r * 1.35} 0Z` }));
    else if (p.k === 'land') g.push(el('path', { class: 'mark', d: `M0 ${-r * 1.2}L${r * 1.25} ${r * .95}L${-r * 1.25} ${r * .95}Z` }));
    else g.push(el('circle', { class: 'mark', r }));
    return g;
  };
  const cv = document.createElement('canvas').getContext('2d'), wide = {};
  const textW = (t, f) => wide[f + t] || (cv.font = f, wide[f + t] = cv.measureText(t).width);
  const hits = (b, L) => L.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]);
  const zoomNow = () => cam.s * B.U;

  function draw() {
    const tx = W / 2 - cam.x * cam.s, ty = H / 2 - cam.y * cam.s, z = zoomNow();
    $('ground').setAttribute('transform', `translate(${tx} ${ty}) scale(${cam.s})`);
    const at = p => [p.x * cam.s + tx, p.y * cam.s + ty], out = ([x, y]) => x < -30 || y < -30 || x > W + 30 || y > H + 30;
    const boxes = [[W - 245, 0, W, 66]], dots = [], pins = $('pins'), j = J();
    pins.textContent = '';
    const label = (g, t, x, y, r, must) => {              // right, left, above, below: the first side with room, then the first that only covers small dots
      const w = textW(t, '700 16px Arial') + 4, h = 19;
      for (const pass of must ? [0, 1, 2] : [0, 1]) for (const [a, b, an, dx, dy] of [[x + r + 4, y - h / 2, 'start', r + 5, 5.5], [x - r - 4 - w, y - h / 2, 'end', -r - 5, 5.5], [x - w / 2, y - r - 3 - h, 'middle', 0, -r - 7], [x - w / 2, y + r + 3, 'middle', 0, r + 18]]) {
        const box = [a, b, a + w, b + h];
        if (a < 3 || a + w > W - 3 || b < 3 || b + h > H - 3 || (pass < 2 && hits(box, boxes)) || (!pass && hits(box, dots))) continue;
        boxes.push(box); const e = el('text', { x: dx, y: dy, 'text-anchor': an }); e.textContent = t; g.append(e); return true;
      }
      return false;
    };
    $('route').textContent = '';
    if (j) {
      if (!j.x) j.s.forEach((s, i) => { if (s.w || j.s[i + 1]) ways(j, i).forEach(w => $('route').append(el('path', { class: 'way' + (w.q ? ' dots' : '') + (stop >= 0 && i >= stop ? ' later' : ''), d: w.p.map((p, k) => (k ? 'L' : 'M') + (p[0] * cam.s + tx).toFixed(1) + ' ' + (p[1] * cam.s + ty).toFixed(1)).join('') }))); });
      const order = j.s.map((s, i) => i).sort((a, b) => (b === stop) - (a === stop) || Math.abs(a - stop) - Math.abs(b - stop));
      const vis = order.filter(i => !out(at(j.s[i])));
      vis.forEach(i => { const [x, y] = at(j.s[i]); boxes.push([x - 13, y - 13, x + 13, y + 13]); });
      vis.map(i => {
        const s = j.s[i], [x, y] = at(s), g = el('g', { class: 'pin stop' + (s.q ? ' guess' : '') + (i === stop ? ' on' : i < stop ? ' done' : ''), transform: `translate(${x} ${y})`, 'data-stop': i });
        g.append(el('circle', { class: 'disc', r: i === stop ? 16 : 12.5 })); const n = el('text', { class: 'num', y: 5 }); n.textContent = i + 1; g.append(n);
        label(g, s.n, x, y, i === stop ? 17 : 13, i === stop); return g;
      }).reverse().forEach(g => pins.append(g));
    } else {
      const big = p => p === sel || p.z === 1 || z >= (p.z === 2 ? 75 : 190) || (show && shown().length < 25);
      const L = shown().filter(p => !out(at(p))).sort((a, b) => (b === sel) - (a === sel) || a.z - b.z || b.i.length - a.i.length);
      L.forEach(p => { const [x, y] = at(p), r = big(p) ? 8 : 4; (big(p) ? boxes : dots).push([x - r, y - r, x + r, y + r]); });
      L.map(p => {
        const [x, y] = at(p), b = big(p), r = p === sel ? 9 : b ? 6.5 : 3.6;
        const g = el('g', { class: 'pin' + (p === sel ? ' on' : '') + (b ? '' : ' small'), transform: `translate(${x} ${y})`, 'data-place': p.id }, [el('circle', { class: 'hit', r: b ? 15 : 10 })]);
        const t = el('title'); t.textContent = p.n; g.append(t);
        if (p === sel) g.append(el('circle', { class: 'glow', r: 17 }));
        mark(p, r).forEach(m => g.append(m));
        if (b) label(g, p.n, x, y, p === sel ? 18 : p.q ? 10 : 8, p === sel);
        return g;
      }).reverse().forEach(g => pins.append(g));
    }
    popAt(tx, ty);
    const nm = $('names'); nm.textContent = '';
    NAMES.forEach(([t, la, lo, sea, a, b]) => {
      if (z < a || z > b) return;
      const x = X(lo) * cam.s + tx, y = Y(la) * cam.s + ty, w = sea ? textW(t, 'italic 17px Georgia') : textW(t, '15px Georgia') + t.length * 3, box = [x - w / 2 - 3, y - 15, x + w / 2 + 3, y + 5];
      if (box[0] < 0 || box[2] > W || box[1] < 0 || box[3] > H || hits(box, boxes)) return;
      boxes.push(box); const e = el('text', { class: sea ? 'sea' : 'reg', x, y }); e.textContent = t; nm.append(e);
    });
  }
  /* the small pop-up beside the place that was clicked */
  const pop = $('pop');
  function popFill() {
    const j = J(), s = j ? j.s[stop] : sel;
    pop.hidden = !s || popOff; if (pop.hidden) return;
    const it = j ? s.i : [...s.i].sort((a, b) => mine(b) - mine(a)).slice(0, 1), more = s.i.length - it.length;
    pop.innerHTML = `<button type="button" class="x" aria-label="Close">×</button><b>${esc(s.n)}</b>${it.map(i => `<p>${esc(i[3])} <a href="${esc(i[1])}">Read the page</a></p>`).join('')}${more ? `<p class="more">${more} more thing${more > 1 ? 's' : ''} happened here. See the list ${small() ? 'below' : 'beside'} the map.</p>` : ''}`;
  }
  function popAt(tx, ty) {
    if (pop.hidden) return;
    const s = J() ? J().s[stop] : sel, x = s.x * cam.s + tx, y = s.y * cam.s + ty;
    pop.classList.toggle('off', x < 0 || y < 0 || x > W || y > H);
    const w = pop.offsetWidth, h = pop.offsetHeight, up = y - h - 26 > 4 || y > H / 2, left = clamp(x - w / 2, 6, W - w - 6);
    pop.classList.toggle('under', !up); pop.style.left = left + 'px'; pop.style.top = (up ? y - h - 26 : y + 26) + 'px'; pop.style.setProperty('--tip', clamp(x - left, 20, w - 20) + 'px');
  }
  pop.addEventListener('click', e => { if (e.target.closest('.x')) { popOff = true; pop.hidden = true; } });
  /* the way from one stop to the next: straight lines through the bends, with the corners rounded a little */
  const made = {};
  function ways(j, i) {
    const k = j.id + i; if (made[k]) return made[k];
    const a = j.s[i], b = j.s[i + 1]; if (!b) return made[k] = [];
    const pts = [[a.x, a.y, 0]]; (a.w || [[0, []]]).forEach(([q, w]) => w.forEach(p => pts.push([X(p[1]), Y(p[0]), q])));
    pts.push([b.x, b.y, a.w ? a.w[a.w.length - 1][0] : 0]);
    const out = [];
    for (let n = 1; n < pts.length; n++) {
      const p0 = pts[n - 2] || pts[n - 1], p1 = pts[n - 1], p2 = pts[n], p3 = pts[n + 1] || p2, seg = [];
      for (let t = 0; t <= 1.001; t += .125) {
        const h = u => { const m1 = (p2[u] - p0[u]) * .22, m2 = (p3[u] - p1[u]) * .22, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * p1[u] + (t3 - 2 * t2 + t) * m1 + (3 * t2 - 2 * t3) * p2[u] + (t3 - t2) * m2; };
        seg.push([h(0), h(1)]);
      }
      const last = out[out.length - 1];
      if (last && last.q === p2[2]) last.p.push(...seg.slice(1)); else out.push({ q: p2[2], p: seg });
    }
    return made[k] = out;
  }

  /* ---------- moving about ---------- */
  let anim = 0, due = 0;
  const redraw = () => { if (!due) due = requestAnimationFrame(() => { due = 0; draw(); }); };
  const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  function fly(to, now) {
    cancelAnimationFrame(anim); tidy(to);
    if (now || still()) { Object.assign(cam, to); return redraw(); }
    const from = { ...cam }, t0 = performance.now(), ms = 650;
    const step = t => {
      const k = Math.min(1, Math.max(0, (t - t0) / ms)), e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
      cam.s = from.s * (to.s / from.s) ** e; cam.x = from.x + (to.x - from.x) * e; cam.y = from.y + (to.y - from.y) * e;
      draw(); if (k < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  }
  function fit(pts, most, now, high) {                           // pts: things with x and y
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const s = Math.min((most || 200) / B.U, (W - Math.min(130, W * .2)) / (x1 - x0 || 1), (H - (high || 120)) / (y1 - y0 || 1));   // room at the top for the buttons
    fly({ x: (x0 + x1) / 2, y: (y0 + y1) / 2 - 18 / s, s }, now);
  }
  const whole = now => {
    const j = J(); if (j) return fit([...j.s, ...j.s.flatMap(s => (s.w || []).flatMap(w => w[1].map(p => ({ x: X(p[1]), y: Y(p[0]) }))))], 200, now);
    if (show || view === 'year') return fit(shown(), 260, now);
    fit((W < 600 ? [[43, 11], [33, 30]] : HOME).map(p => ({ x: X(p[1]), y: Y(p[0]) })), 200, now);
  };
  const zoomBy = (f, px, py, now) => {
    const s = clamp(cam.s * f, minS(), MAX), dx = (px == null ? 0 : px - W / 2), dy = (py == null ? 0 : py - H / 2);
    fly({ s, x: cam.x + dx / cam.s - dx / s, y: cam.y + dy / cam.s - dy / s }, now);
  };
  const spot = e => { const r = svg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  svg.addEventListener('wheel', e => { e.preventDefault(); const [x, y] = spot(e); zoomBy(Math.exp(-clamp(e.deltaY * (e.deltaMode ? 30 : 1), -160, 160) * .0022), x, y, true); }, { passive: false });
  const fingers = new Map(); let moved = 0, pressed = null;
  svg.addEventListener('pointerdown', e => {
    if (e.button) return; cancelAnimationFrame(anim); if (!fingers.size) { moved = 0; pressed = e.target.closest('.pin'); } fingers.set(e.pointerId, spot(e)); svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener('pointermove', e => {
    if (!fingers.has(e.pointerId)) return;
    const was = fingers.get(e.pointerId), is = spot(e), other = [...fingers].find(([id]) => id !== e.pointerId);
    fingers.set(e.pointerId, is); moved += Math.hypot(is[0] - was[0], is[1] - was[1]);
    if (moved < 6) return; svg.classList.add('drag');
    if (other) {
      const o = other[1], d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
      cam.x -= (is[0] - was[0]) / 2 / cam.s; cam.y -= (is[1] - was[1]) / 2 / cam.s;
      zoomBy(d(is, o) / d(was, o), (is[0] + o[0]) / 2, (is[1] + o[1]) / 2, true);
    } else fly({ s: cam.s, x: cam.x - (is[0] - was[0]) / cam.s, y: cam.y - (is[1] - was[1]) / cam.s }, true);
  });
  const lift = e => {
    if (!fingers.delete(e.pointerId) || fingers.size) return; svg.classList.remove('drag');
    if (e.type === 'pointerup' && moved < 6 && pressed) { const d = pressed.dataset; go(d.place ? 'place/' + d.place : 'journey/' + view + '/' + (+d.stop + 1)); }
  };
  svg.addEventListener('pointerup', lift); svg.addEventListener('pointercancel', lift);
  svg.addEventListener('dblclick', e => { if (e.target.closest('.pin')) return; const [x, y] = spot(e); zoomBy(2, x, y); });
  svg.addEventListener('keydown', e => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (d) fly({ s: cam.s, x: cam.x + d[0] * 90 / cam.s, y: cam.y + d[1] * 90 / cam.s }, true);
    else if (e.key === '+' || e.key === '=') zoomBy(1.5); else if (e.key === '-') zoomBy(1 / 1.5); else return;
    e.preventDefault();
  });
  $('zin').onclick = () => zoomBy(1.7); $('zout').onclick = () => zoomBy(1 / 1.7); $('zall').onclick = () => whole();

  /* ---------- the panel ---------- */
  const unit = id => D.units[id][0], mine = i => +(!!show && (i[0] === show || i[0].startsWith(show + '-')));
  const mapsOf = y => D.journeys.filter(j => j.unit.startsWith(y + '-'));
  const item = (i, first) => `<div class="it${first ? ' first' : ''}"><p>${esc(i[3])}</p><a href="${esc(i[1])}">${esc(unit(i[0]))} ${esc(i[2])}</a></div>`;
  const far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) / B.U * 111;      // about how many kilometres
  function panel() {
    const j = J(); let h;
    if (j && stop < 0) {
      h = `<h2>${esc(j.n)}</h2>${j.about.map(t => `<p>${esc(t)}</p>`).join('')}<div class="row"><button class="btn alt" data-go="journey/${j.id}/1">${j.x ? 'Start' : 'Start the journey'}</button>${j.m ? ` <a class="btn ghost" href="memory/?unit=${j.unit}">Put the places back from memory</a>` : ''}</div>
        <ol class="az stops">${j.s.map((s, i) => `<li><button data-go="journey/${j.id}/${i + 1}"><span class="no">${i + 1}</span>${esc(s.n)}</button></li>`).join('')}</ol>`;
    } else if (j) {
      const s = j.s[stop], p = s.p && byId[s.p], end = stop === j.s.length - 1;
      h = `<button class="back" data-go="journey/${j.id}">${j.x ? 'The whole list' : 'All the stops'}</button><p class="count">${j.x ? 'Place' : 'Stop'} ${stop + 1} of ${j.s.length}</p><h2>${esc(s.n)}</h2>${p ? `<p class="at">${esc(p.at)}</p>` : ''}
        ${s.q ? '<p class="unsure">Nobody knows exactly where this was.</p>' : ''}${s.i.map((i, n) => item(i, !n)).join('')}
        <div class="steps">${stop ? `<button class="btn ghost" data-go="journey/${j.id}/${stop}">Back</button>` : '<span></span>'}${end ? `<button class="btn ghost" data-go="journey/${j.id}">${j.x ? 'See the whole map' : 'See the whole way'}</button>` : `<button class="btn alt" data-go="journey/${j.id}/${stop + 2}">${j.x ? 'Next place' : 'Next stop'}</button>`}</div>
        ${p ? `<h3>More about this place</h3><div class="chips"><button data-go="place/${p.id}">${esc(p.n)} in every unit</button></div>` : ''}`;
    } else if (sel) {
      const it = [...sel.i].sort((a, b) => mine(b) - mine(a));
      const near = shown().filter(p => p !== sel).map(p => [far(p, sel), p]).filter(n => n[0] < 160).sort((a, b) => a[0] - b[0]).slice(0, 6);
      const trips = D.journeys.filter(q => q.s.some(s => s.p === sel.id));
      h = `<button class="back" data-go="">All the places</button><h2>${esc(sel.n)}</h2><p class="at">Now: ${esc(sel.at)}</p>
        ${sel.q ? '<p class="unsure">Nobody knows exactly where this was.</p>' : ''}${it.map((i, n) => item(i, !n)).join('')}
        ${trips.length ? `<h3>Also on these maps</h3><div class="chips">${trips.map(q => `<button data-go="journey/${q.id}/${q.s.findIndex(s => s.p === sel.id) + 1}">${esc(q.n)}</button>`).join('')}</div>` : ''}
        ${near.length ? `<h3>Close by</h3><div class="chips">${near.map(n => `<button data-go="place/${n[1].id}">${esc(n[1].n)}</button>`).join('')}</div>` : ''}`;
    } else if (view === 'year') {
      const L = mapsOf(year);
      h = `<h2>Year ${year.slice(1)} maps</h2><p>Choose a map, or click any place.</p><ul class="az">${L.map(q => `<li><button data-go="journey/${q.id}"><b>${esc(q.n)}</b><small>${q.x ? q.s.length + ' places' : 'A journey with ' + q.s.length + ' stops'}</small></button></li>`).join('')}</ul>`;
    } else {
      const q = plain($('find').value.trim()), all = shown(), L = all.filter(p => !q || plain(p.n + ' ' + (p.a || '') + ' ' + p.at).includes(q)).sort((a, b) => (plain(b.n).startsWith(q) - plain(a.n).startsWith(q)) || a.n.replace(/^The /, '').localeCompare(b.n.replace(/^The /, '')));
      h = `<h2>${q ? 'Places found' : 'Click a place'}</h2>${q ? '' : `<p>See what happened there, and which pages it is on. Zoom in for more places. There are ${all.length} here.</p>`}
        ${L.length ? `<ul class="az">${L.map(p => `<li><button data-go="place/${p.id}">${esc(p.n)}</button></li>`).join('')}</ul>` : `<p>No place by that name${show ? ' in this unit or year' : ''}.</p>${show ? '<button class="btn" data-every>Look in every unit</button>' : ''}`}`;
    }
    side.innerHTML = h; side.scrollTop = 0;
  }
  side.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.every != null) { setShow(''); panel(); return; }
    if (b.dataset.go != null) { go(b.dataset.go); side.focus({ preventScroll: true }); }
  });
  const small = () => matchMedia('(max-width:900px)').matches;

  /* ---------- tabs, address, search, filter ---------- */
  $('views').innerHTML = [['', 'All the places'], ['y11', 'Year 11'], ['y12', 'Year 12'], ['y13', 'Year 13']].map(([id, n]) => `<button role="tab" data-v="${id}">${n}</button>`).join('');
  $('views').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(b.dataset.v && 'year/' + b.dataset.v); });
  $('subs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go('journey/' + b.dataset.v); });
  const years = [...new Set(Object.values(D.units).map(u => u[1]))].sort();
  $('pick').innerHTML = '<option value="">Every unit</option>' + years.map(y => `<optgroup label="${esc(y)}"><option value="y${y.slice(-2)}">All of ${esc(y)}</option>${Object.entries(D.units).filter(u => u[1][1] === y).map(([id, u]) => `<option value="${id}">${esc(u[0])}</option>`).join('')}</optgroup>`).join('');
  function setShow(v) {
    show = [...$('pick').options].some(o => o.value === v) ? v : ''; $('pick').value = show;
    const u = new URL(location); show ? u.searchParams.set('show', show) : u.searchParams.delete('show'); history.replaceState(history.state, '', u);
  }
  $('pick').onchange = e => { setShow(e.target.value); $('find').value = ''; if (location.hash.length > 1) go(''); else { panel(); whole(); } };
  $('find').addEventListener('input', () => { if (sel) go('', true); else panel(); });
  $('find').addEventListener('keydown', e => { if (e.key === 'Enter' && $('find').value.trim()) { const b = side.querySelector('.az [data-go]'); if (b) b.click(); } });
  let keep = false;
  function go(h, stay) { keep = !!stay; if (location.hash.slice(1) === h) read(); else if (h) location.hash = h; else { history.pushState(null, '', location.pathname + location.search); read(); } }
  function read(now) {
    const [a, b, c] = decodeURIComponent(location.hash.slice(1)).split('/'), old = view + year;
    const j = a === 'journey' && D.journeys.find(q => q.id === b);
    year = j ? j.unit.slice(0, 3) : a === 'year' && mapsOf(b).length ? b : ''; view = j ? j.id : year ? 'year' : 'all'; popOff = false; stop = j && j.s[c - 1] ? c - 1 : -1; sel = a === 'place' && byId[b] || null;
    if (sel && !inShow(sel)) setShow('');
    $('tools').hidden = !!year; $('subs').hidden = !year; if (view === 'year' && show) setShow('');
    if (year && $('subs').dataset.y !== year) { $('subs').dataset.y = year; $('subs').innerHTML = mapsOf(year).map(q => `<button role="tab" data-v="${q.id}">${esc(q.n)}</button>`).join(''); }
    [...$('views').children].forEach(t => t.setAttribute('aria-selected', t.dataset.v === year));
    [...$('subs').querySelectorAll('button')].forEach(t => t.setAttribute('aria-selected', t.dataset.v === view));
    key(); panel(); size(); popFill();
    if (j && stop >= 0) {
      const s = j.s[stop];
      if (j.x) { const near = Math.min(...j.s.filter(o => o.x !== s.x || o.y !== s.y).map(o => Math.hypot(o.x - s.x, o.y - s.y))) / B.U, z = clamp(55 / near, 60, 900); fly({ x: s.x, y: s.y - 40 / (z / B.U), s: z / B.U }, now); }      // places: stay at this zoom, and leave room above for the pop-up
      else fit([j.s[stop - 1], s, j.s[stop + 1]].filter(Boolean), 260, now, Math.min(330, H * .6));
    }
    else if (sel) {
      const x = (sel.x - cam.x) * cam.s, y = (sel.y - cam.y) * cam.s, z = Math.max(zoomNow(), sel.z === 1 ? 70 : sel.z === 2 ? 110 : 230);
      if (now || z > zoomNow() + 1 || Math.abs(x) > W * .38 || Math.abs(y) > H * .36) fly({ x: sel.x, y: sel.y, s: z / B.U }, now); else redraw();
    } else if (!keep && (old !== view + year || now || j)) whole(now);
    else redraw();
    keep = false;
    if (small() && !now && (sel || stop >= 0)) { const t = side.getBoundingClientRect().top; if (t > innerHeight - 180 || t < 0) window.scrollTo({ top: scrollY + $('mapbox').getBoundingClientRect().top - 8, behavior: still() ? 'auto' : 'smooth' }); }
  }
  function key() {
    const m = (p, r) => { const s = el('svg', { width: 26, height: 26, viewBox: '-13 -13 26 26', class: 'pin' }, mark(p, r)); return s.outerHTML; };
    const w = d => `<svg width="46" height="14" viewBox="0 0 46 14"><path class="way${d ? ' dots' : ''}" d="M4 7H43"/></svg>`;
    const j = J(), ring = `<span>${m({ k: 'town', q: 1 }, 4.5)} Nobody knows the exact spot</span>`;
    const ways = j && j.s.flatMap(s => s.w || []);
    $('key').innerHTML = j && j.x ? (j.s.some(s => s.q) ? `<span><svg class="pin stop guess" width="30" height="30" viewBox="-15 -15 30 30"><circle r="12"/><text class="num" y="5">3</text></svg> Nobody knows the exact spot</span>` : '') : j ? `${ways.some(x => !x[0]) ? `<span>${w()} The way they went</span>` : ''}${ways.some(x => x[0]) ? `<span>${w(1)} ${j.id === 'odysseus' ? 'Only a guess' : 'No real ship could go this way'}</span>` : ''}<span><svg class="pin stop guess" width="30" height="30" viewBox="-15 -15 30 30"><circle r="12"/><text class="num" y="5">3</text></svg> Nobody knows the exact spot</span>`
      : `<span>${m({ k: 'town' }, 6.5)} Town</span><span>${m({ k: 'battle' }, 7)} Battle</span><span>${m({ k: 'holy' }, 6)} Sacred place</span><span>${m({ k: 'land' }, 6.5)} Mountain, island, river or region</span>${ring}`;
  }
  function size() { const r = $('mapbox'); W = r.clientWidth; H = r.clientHeight; }
  new ResizeObserver(() => { const w = W, h = H; size(); if (w !== W || h !== H) { tidy(cam); redraw(); } }).observe($('mapbox'));
  window.addEventListener('popstate', () => read());
  document.fonts && document.fonts.ready.then(() => redraw());
  setShow(new URLSearchParams(location.search).get('show') || '');
  read(true);
  window.MAP_TEST = { cam, zoomNow, D };
})();
