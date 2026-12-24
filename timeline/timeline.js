/* The timeline: every event in events.txt on one line, drawn to scale.
   Addresses: #event/marathon   and ?show=y12 or ?show=y12-gr to start with one year or unit. */
(() => {
  const D = window.TIME_DATA, EV = D.events, byId = Object.fromEntries(EV.map(e => [e.id, e]));
  const $ = id => document.getElementById(id), box = $('scroll'), inner = $('inner'), side = $('side');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').toLowerCase();
  const NOW = new Date().getFullYear(), line = y => y > 0 ? y - 1 : y;      // there is no year 0, so 1 CE comes straight after 1 BCE
  const A = -6600, Z = NOW + 5, LEFT = 24, RIGHT = 260, MAX = 45;           // the ends of the line, the room beside them in pixels, and the closest zoom (pixels in a year)
  let S = 1, show = '', sel = null, before = null, labelled = new Set();
  const X = y => LEFT + (line(y) - A) * S, yearAt = x => (x - LEFT) / S + A;
  const has = (e, s) => e.i.some(i => i[0] === s || i[0].startsWith(s + '-')), shown = () => show ? EV.filter(e => has(e, show)) : EV;
  const minS = () => (box.clientWidth - LEFT - RIGHT * .7) / (Z - A);
  const small = () => matchMedia('(max-width:900px)').matches, still = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const say = y => y < 0 ? -y + ' BCE' : y < 1000 ? y + ' CE' : '' + y;

  const mark = k => k === 'battle' ? '<path class="halo" d="M-5-5L5 5M5-5L-5 5"/><path class="cross" d="M-5-5L5 5M5-5L-5 5"/>' : k === 'book' ? '<rect class="shape" x="-6" y="-6" width="12" height="12"/>'
    : k === 'art' ? '<path class="shape" d="M0-8L8 0L0 8L-8 0Z"/>' : k === 'story' ? '<circle class="ring" r="6.5"/>' : '<circle class="shape" r="6.5"/>';
  const icon = k => `<svg width="26" height="26" viewBox="-13 -13 26 26" aria-hidden="true">${mark(k)}</svg>`;
  $('key').innerHTML = [['event', 'Event'], ['battle', 'Battle or war'], ['book', 'Book, play or film'], ['art', 'Art or building'], ['story', 'A date from tradition']].map(([k, n]) => `<span>${icon(k)} ${n}</span>`).join('');

  /* ---------- drawing the line ---------- */
  const cv = document.createElement('canvas').getContext('2d'), wide = {};
  const textW = (t, f) => wide[f + t] || (cv.font = f, wide[f + t] = cv.measureText(t).width);
  const AX = 34, PER = 28, DOTS = 42, ROW = 44, LAB = 40;
  function draw() {
    const H = box.clientHeight, mid = Math.round(H / 2), rows = Math.max(2, Math.floor((mid - AX / 2 - PER - DOTS - 18) / ROW)), L = shown();
    inner.style.width = Math.ceil(X(Z) + RIGHT) + 'px';
    const h = [`<div class="axis" style="top:${mid - AX / 2}px"></div>`];
    D.periods.forEach((p, i) => {
      const up = p.s === 'G', n = D.periods.filter(q => q.s === p.s).indexOf(p) % 2;
      h.push(`<button type="button" tabindex="-1" class="per ${up ? 'g' : 'r'}${n}" data-per="${i}" title="${esc(p.n)}: ${say(p.a)} to ${p.b >= NOW ? 'now' : say(p.b)}" style="left:${X(p.a)}px;width:${X(Math.min(p.b, NOW)) - X(p.a)}px;top:${up ? mid - AX / 2 - PER : mid + AX / 2}px">${X(Math.min(p.b, NOW)) - X(p.a) > textW(p.n, '700 15px Arial') + 20 ? `<span>${esc(p.n)}</span>` : ''}</button>`);
    });
    labelled = new Set();
    for (const s of ['G', 'R']) {
      const up = s === 'G', y0 = up ? mid - AX / 2 - PER : mid + AX / 2 + PER, at = d => up ? y0 - d : y0 + d;     // d: pixels away from the line
      const E = L.filter(e => e.s === s), ends = [];
      E.forEach(e => { const x = X(e.y); let n = [0, 1, 2].find(k => !(ends[k] > x - 15)); if (n == null) n = ends.indexOf(Math.min(...ends)); ends[n] = x; e._d = 10 + n * 14; });
      // names: the most important first. A name sits right of its stem, so where two overlap the earlier one goes farther out; it fits if nobody is pushed off the edge
      const fits = P => { for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; let r = 0; for (let j = i + 1; j < P.length && P[j].x < p.x + p.w + 6; j++) r = Math.max(r, P[j].r + 1); if (r >= rows) return false; p.r = r; } return true; };
      let put = [];
      [...E].sort((a, b) => (b === sel) - (a === sel) || a.z - b.z || b.i.length - a.i.length || a.y - b.y).forEach(e => {
        const x = X(e.y), one = { e, x, r: 0, w: Math.ceil(Math.max(textW(e.n, '700 16px Arial'), textW(e.d, '15px Arial'))) + 23 };
        const i = put.findIndex(p => p.x > x), P = i < 0 ? [...put, one] : [...put.slice(0, i), one, ...put.slice(i)];
        const old = put.map(p => p.r); if (fits(P)) put = P; else put.forEach((p, k) => p.r = old[k]);
      });
      put.forEach(({ e, x, w, r }) => {
        labelled.add(e.id); const d = DOTS + r * ROW, top = up ? at(d) - LAB : at(d), t0 = up ? top + LAB : at(e._d), t1 = up ? at(e._d) : top;
        h.push(`<div class="stem${e === sel ? ' on' : ''}" style="left:${x}px;top:${t0}px;height:${t1 - t0}px"></div><div class="lab${up ? '' : ' r'}${e === sel ? ' on' : ''}" data-ev="${e.id}" style="left:${x}px;width:${w}px;top:${top}px"><small>${esc(e.d)}</small>${esc(e.n)}</div>`);
      });
      E.forEach(e => h.push(`<div class="dot${e === sel ? ' on' : ''}" data-ev="${e.id}" title="${esc(e.d + ': ' + e.n)}" style="left:${X(e.y)}px;top:${at(e._d)}px">${icon(e.k)}</div>`));
    }
    inner.innerHTML = h.join(''); inner.append(tickBox); tickBox.dataset.k = ''; tickBox.style.top = mid - AX / 2 + 'px'; ticks();
  }
  /* the years on the line: only the ones near the window, because there can be thousands */
  const tickBox = document.createElement('div'); tickBox.style.left = 0;
  function ticks() {
    const step = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000].find(s => s * S >= 105) || 2000, w = box.clientWidth;
    const a = Math.floor(yearAt(box.scrollLeft - w) / step) * step, b = Math.min(NOW, yearAt(box.scrollLeft + 2 * w)), k = [a, step, S].join();
    if (tickBox.dataset.k !== k) {
      tickBox.dataset.k = k; let h = '';
      for (let y = Math.max(a, Math.ceil(A / step) * step); y <= b; y += step) { const v = y || 1; h += `<div class="tick${y ? '' : ' born'}" style="position:absolute;left:${X(v)}px">${say(v)}</div>`; }
      tickBox.innerHTML = h;
    }
    const all = Z - A, l = Math.max(0, (yearAt(box.scrollLeft) - A) / all), r = Math.min(1, (yearAt(box.scrollLeft + w) - A) / all);
    $('win').style.left = l * 100 + '%'; $('win').style.width = Math.max(0, r - l) * 100 + '%';
  }
  box.addEventListener('scroll', ticks, { passive: true });
  function strip() {
    const f = y => (line(y) - A) / (Z - A) * 100;
    $('ticks').innerHTML = shown().map(e => `<i class="${e.s === 'R' ? 'r' : ''}" style="left:${f(e.y)}%"></i>`).join('') + [-6000, -5000, -4000, -3000, -2000, -1000, 1, 1000].map(y => `<b style="left:${f(y)}%">${say(y)}</b>`).join('');
  }

  /* ---------- moving about ---------- */
  function zoom(s, year, px) {                 // keep this year at this place in the window
    if (px == null) px = box.clientWidth / 2; if (year == null) year = yearAt(box.scrollLeft + px);
    S = Math.min(MAX, Math.max(minS(), s)); draw(); box.scrollLeft = LEFT + (year - A) * S - px; ticks();
  }
  function fit(a, b) { const w = box.clientWidth, s = Math.min((w - Math.min(260, w * .4)) / Math.max(1, line(b) - line(a)), show || b - a > 60 ? 30 : MAX); zoom(s, (line(a) + line(b)) / 2, w / 2 - Math.min(70, w * .1)); }
  const whole = () => { const L = shown(); L.length ? fit(L[0].y, L[L.length - 1].e || L[L.length - 1].y) : fit(A, Z); };
  const JUMPS = [['The whole line'], ['Bronze Age', -2700, -1100], ['Homer to the tyrants', -800, -508], ['Classical Greece', -510, -399], ['Alexander', -359, -323], ['Fall of the Republic', -133, -23], ['Roman Empire', -31, 200], ['Middle Ages', 900, 1300], ['1500 to today', 1500, NOW]];
  $('jumps').innerHTML = JUMPS.map((j, i) => `<button type="button" data-j="${i}">${j[0]}</button>`).join('');
  $('jumps').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const j = JUMPS[b.dataset.j]; j.length > 1 ? fit(j[1], j[2]) : zoom(0, (A + Z) / 2); });
  $('zin').onclick = () => zoomAt(1.8); $('zout').onclick = () => zoomAt(1 / 1.8);
  function zoomAt(f) {                          // round the chosen event if it is in the window, else round the middle
    const x = sel && X(sel.y) - box.scrollLeft; x != null && sel && x > 0 && x < box.clientWidth ? zoom(S * f, line(sel.y), x) : zoom(S * f);
  }
  box.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); const px = e.clientX - box.getBoundingClientRect().left; zoom(S * Math.exp(-Math.max(-100, Math.min(100, e.deltaY)) * .006), yearAt(box.scrollLeft + px), px); }, { passive: false });
  box.addEventListener('keydown', e => {
    const d = { ArrowLeft: -120, ArrowRight: 120, PageUp: -box.clientWidth * .8, PageDown: box.clientWidth * .8 }[e.key];
    if (d) box.scrollLeft += d; else if (e.key === '+' || e.key === '=') zoomAt(1.5); else if (e.key === '-') zoomAt(1 / 1.5); else return; e.preventDefault();
  });
  let drag = null, moved = 0;                   // a finger scrolls by itself; this is for the mouse
  box.addEventListener('pointerdown', e => { moved = 0; if (e.pointerType === 'mouse' && !e.button) drag = { x: e.clientX, l: box.scrollLeft }; });
  addEventListener('pointermove', e => { if (!drag) return; moved = Math.max(moved, Math.abs(e.clientX - drag.x)); if (moved > 5) { box.classList.add('drag'); box.scrollLeft = drag.l - (e.clientX - drag.x); } });
  addEventListener('pointerup', () => { drag = null; box.classList.remove('drag'); });
  box.addEventListener('click', e => {
    if (moved > 5) return; const t = e.target.closest('[data-ev],[data-per]'); if (!t) return;
    if (t.dataset.ev) go('event/' + t.dataset.ev); else { const p = D.periods[t.dataset.per]; fit(p.a, Math.min(p.b, NOW)); }
  });
  const mini = $('mini'), slide = e => { const r = mini.getBoundingClientRect(); box.scrollLeft = LEFT + (e.clientX - r.left) / r.width * (Z - A) * S - box.clientWidth / 2; };
  mini.addEventListener('pointerdown', e => { mini.setPointerCapture(e.pointerId); slide(e); });
  mini.addEventListener('pointermove', e => { if (mini.hasPointerCapture(e.pointerId)) slide(e); });

  /* ---------- the panel ---------- */
  const unit = id => D.units[id][0], mine = i => +(!!show && (i[0] === show || i[0].startsWith(show + '-')));
  const yrs = n => n === 1 ? '1 year' : n.toLocaleString('en-NZ') + ' years', about = (...e) => e.some(x => /^c\.|s( BCE| CE)?$/.test(x.d)) ? 'about ' : '';
  const Cap = s => s[0].toUpperCase() + s.slice(1);
  function gap() {
    if (!before || before === sel) return '';
    const n = line(sel.y) - line(before.y), b = `<b>${esc(before.n)}</b>`;
    return `<p class="gap">${n ? `${Cap(about(sel, before) + yrs(Math.abs(n)))} ${n > 0 ? 'after' : 'before'} ${b}, the last event you looked at.` : `${about(sel, before) ? 'At about the same time as' : 'The same year as'} ${b}, the last event you looked at.`}</p>`;
  }
  function panel() {
    let h; const L = shown();
    if (sel) {
      const n = L.indexOf(sel), us = new Set(sel.i.map(i => i[0])), it = [...sel.i].sort((a, b) => mine(b) - mine(a)), ago = NOW - sel.y - (sel.y < 0 ? 1 : 0);
      const near = EV.filter(e => e !== sel && !e.i.some(i => us.has(i[0]))).map(e => [Math.abs(line(e.y) - line(sel.y)), e]).filter(e => e[0] <= 60).sort((a, b) => a[0] - b[0]).slice(0, 4).map(e => e[1]).sort((a, b) => a.y - b.y);
      h = `<button class="back" data-go="">All the events</button><p class="at">${esc(sel.d)}</p><h2>${esc(sel.n)}</h2>${ago > 1 ? `<p class="ago">${Cap(about(sel) + yrs(ago))} ago</p>` : ''}${gap()}
        ${sel.k === 'story' ? '<p class="unsure">This date comes from legend or tradition. Nobody can prove it.</p>' : ''}
        ${it.map(i => `<div class="it"><p>${esc(i[3])}</p><a href="${esc(i[1])}">${esc(unit(i[0]))} ${esc(i[2])}</a></div>`).join('')}
        <div class="steps">${L[n - 1] ? `<button class="btn ghost" data-go="event/${L[n - 1].id}">Earlier</button>` : '<span></span>'}${L[n + 1] ? `<button class="btn alt" data-go="event/${L[n + 1].id}">Later</button>` : ''}</div>
        ${near.length ? `<h3>Close in time, in other units</h3><div class="chips">${near.map(e => `<button data-go="event/${e.id}">${esc(e.n)} (${esc(e.d)})</button>`).join('')}</div>` : ''}`;
    } else {
      const q = plain($('find').value.trim()), F = L.filter(e => !q || plain([e.d, e.n, e.a || ''].join(' ')).includes(q));
      h = `<h2>${q ? 'Events found' : 'Click an event'}</h2>${q ? '' : `<p>See what happened, and which pages it is on. Zoom in for more names. Click a second event to see how far apart they are.</p>`}
        ${F.length ? `<ul class="az">${F.map(e => `<li><button data-go="event/${e.id}"><small>${esc(e.d)}</small>${esc(e.n)}</button></li>`).join('')}</ul>` : `<p>No event by that name${show ? ' in this unit or year' : ''}.</p>${show ? '<button class="btn" data-every>Look in every unit</button>' : ''}`}`;
    }
    side.innerHTML = h; side.scrollTop = 0;
  }
  side.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.every != null) { setShow(''); draw(); panel(); return; }
    if (b.dataset.go != null) { go(b.dataset.go); side.focus({ preventScroll: true }); }
  });

  /* ---------- the units side by side ---------- */
  const years = [...new Set(Object.values(D.units).map(u => u[1]))].sort();
  (() => {
    const a = -3100, f = y => (line(y) - a) / (NOW - a) * 100;
    $('units').innerHTML = `<h2>The units side by side</h2><p>Each mark is an event. Click a unit to see only its events on the line.</p>
      <div class="ur head"><span></span><span class="strip" aria-hidden="true">${[-3000, -2000, -1000, 1, 1000, 2000].map(y => `<b style="left:${Math.min(97, Math.max(3, f(y)))}%">${say(y)}</b>`).join('')}</span></div>
      ${years.map(y => `<h3>${esc(y)}</h3>${Object.entries(D.units).filter(u => u[1][1] === y).map(([id, u]) => `<button type="button" class="ur" data-u="${id}"><span>${esc(u[0])}</span><span class="strip" aria-hidden="true">${EV.filter(e => has(e, id) && e.y >= a).map(e => `<i style="left:${f(e.y)}%"></i>`).join('')}</span></button>`).join('')}`).join('')}`;
  })();
  $('units').addEventListener('click', e => { const b = e.target.closest('[data-u]'); if (!b) return; choose(b.dataset.u); $('box').scrollIntoView({ block: 'center', behavior: still() ? 'auto' : 'smooth' }); });

  /* ---------- address, search, filter ---------- */
  $('pick').innerHTML = '<option value="">Every unit</option>' + years.map(y => `<optgroup label="${esc(y)}"><option value="y${y.slice(-2)}">All of ${esc(y)}</option>${Object.entries(D.units).filter(u => u[1][1] === y).map(([id, u]) => `<option value="${id}">${esc(u[0])}</option>`).join('')}</optgroup>`).join('');
  function setShow(v) {
    show = [...$('pick').options].some(o => o.value === v) ? v : ''; $('pick').value = show; strip();
    const u = new URL(location); show ? u.searchParams.set('show', show) : u.searchParams.delete('show'); history.replaceState(history.state, '', u);
  }
  const start = () => show ? whole() : small() ? fit(-510, -399) : fit(-776, 79);
  function choose(v) { setShow(v); $('find').value = ''; if (location.hash.length > 1) { history.pushState(null, '', location.pathname + location.search); read(); } else panel(); start(); }
  $('pick').onchange = e => choose(e.target.value);
  $('find').addEventListener('input', () => { if (sel) go(''); else panel(); });
  $('find').addEventListener('keydown', e => { if (e.key === 'Enter' && $('find').value.trim()) { const b = side.querySelector('.az [data-go]'); if (b) b.click(); } });
  function go(h) { if (location.hash.slice(1) === h) read(); else if (h) location.hash = h; else { history.pushState(null, '', location.pathname + location.search); read(); } }
  function read(first) {
    const [a, b] = decodeURIComponent(location.hash.slice(1)).split('/'), e = a === 'event' && byId[b] || null;
    if (e !== sel) { if (sel) before = sel; sel = e; }
    if (sel && !shown().includes(sel)) setShow('');
    panel(); if (first) start();
    if (!sel) return draw();
    if (S < .8) zoom(1.2, line(sel.y)); else {
      draw(); const x = X(sel.y) - box.scrollLeft, w = box.clientWidth;
      if (x < w * .08 || x > w * .75) { const to = X(sel.y) - w * .4; box.scrollTo({ left: to, behavior: first || still() || Math.abs(to - box.scrollLeft) > 3 * w ? 'auto' : 'smooth' }); }
    }
    if (small() && !first) { const t = side.getBoundingClientRect().top; if (t > innerHeight - 180 || t < 0) scrollTo({ top: scrollY + $('box').getBoundingClientRect().top - 8, behavior: still() ? 'auto' : 'smooth' }); }
  }
  let W = box.clientWidth, Hh = box.clientHeight;
  new ResizeObserver(() => { if (box.clientWidth === W && box.clientHeight === Hh) return; const y = yearAt(box.scrollLeft + W / 2); W = box.clientWidth; Hh = box.clientHeight; zoom(S, y); }).observe(box);
  addEventListener('popstate', () => read());
  setShow(new URLSearchParams(location.search).get('show') || '');
  read(true);
  window.TIME_TEST = { D, X, fit, zoom, labelled: () => labelled, scale: () => S };
})();
