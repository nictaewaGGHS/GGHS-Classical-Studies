/* The family trees: draws the people in data.js (made from trees.txt by build-trees.py). Click a person to see who they are.
   Addresses: trees/#atreus opens a tree, trees/#atreus/clytemnestra opens a person. */
(() => {
  const D = window.TREE_DATA, $ = s => document.querySelector(s), W = 128, H = 72, GAP = 48, PAD = 16, R = H + GAP;
  const make = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const stage = $('#stage'), pop = $('#pop'), scroll = $('#scroll'), wood = $('#wood');
  const base = id => id.split('*')[0], name = p => p.n.replace(/\u00ad/g, '');
  let T = null, by = {}, on = null;

  // ---- lines. Every place is worked out from the columns and rows in trees.txt.
  const px = x => PAD + x * W, mid = p => px(p.x + p.w / 2), top = p => PAD + p.y * R, end = p => top(p) + H;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function wedding(f) {                       // the line between a couple, and where their children's line starts
    let [a, b] = f.a.map(i => by[i]); if (a.y > b.y || (a.y === b.y && a.x > b.x)) [a, b] = [b, a];
    if (a.y === b.y) { const l = px(a.x + a.w), r = px(b.x), y = top(a) + H / 2; return { d: `M${l} ${y}H${r}`, x: (l + r) / 2, y }; }
    const l = Math.max(a.x, b.x), r = Math.min(a.x + a.w, b.x + b.w), child = T.f.some(g => g.a.length === 1 && g.a[0] === a.id && g.c.includes(b.id));
    const x = child ? px(b.x + b.w * .78) : px((l + r) / 2);
    return { d: `M${x} ${end(a)}V${top(b)}`, x: mid(b), y: end(b) };
  }
  function lines() {
    const out = [], buses = [];
    const lane = (y, a, b, who, want) => {    // lines that run along the same gap get their own height
      const same = buses.find(o => o.y === y && o.who === who); if (same) { same.a = Math.min(same.a, a); same.b = Math.max(same.b, b); return same.h; }
      const taken = buses.filter(o => o.y === y && o.a <= b + 8 && o.b >= a - 8).map(o => o.h);
      const h = [want === 'high' ? 36 : want === 'low' ? 12 : 24, 24, 12, 36].find(v => !taken.includes(v)) || 24;
      buses.push({ y, a, b, h, who }); return h;
    };
    T.f.map((f, i) => [f, i]).sort((x, y) => (y[0].high || 0) - (x[0].high || 0)).forEach(([f, i]) => {
      const cls = (f.dash ? ' dash' : '') + (f.blue ? ' blue' : '') + (f.green ? ' green' : ''), kids = f.c.map(c => by[c]);
      let ox, oy;
      if (f.a.length === 2) {
        if (f.quiet) return;
        const w = wedding(f), lover = f.dash && !kids.length; [ox, oy] = [w.x, w.y];
        out.push(`<path class="wed${lover ? ' dash' : ''}" data-f="${i}" d="${w.d}"/>` + (lover ? '' : `<path class="wed2" d="${w.d}"/>`));
      } else {
        const p = by[f.a[0]]; oy = end(p); ox = mid(p);
        if (p.w > 1.2 && kids.length) ox = clamp(kids.reduce((s, k) => s + mid(k), 0) / kids.length, px(p.x + .15), px(p.x + p.w - .15));
      }
      const side = kids.filter(k => f.a.length === 1 && k.y === by[f.a[0]].y), under = kids.filter(k => !side.includes(k)); let d = '';
      side.forEach(k => { const p = by[f.a[0]], y = top(p) + H / 2; d += p.x < k.x ? `M${px(p.x + p.w)} ${y}H${px(k.x)}` : `M${px(p.x)} ${y}H${px(k.x + k.w)}`; });
      if (under.length) {
        const at = k => k.w > 1.2 ? clamp(ox, px(k.x + .15), px(k.x + k.w - .15)) : mid(k);
        const xs = under.map(at), row = Math.min(...under.map(k => k.y)), who = f.a.join();
        let x0 = ox;
        if (f.via) {
          x0 = px(f.via); const r1 = Math.min(...T.f.filter(g => g.a.join() === who && !g.via).flatMap(g => g.c.map(c => by[c].y))), y1 = PAD + r1 * R - lane(r1, Math.min(ox, x0), Math.max(ox, x0), who);
          d += `M${ox} ${oy}V${y1}H${x0}`; oy = y1;
        }
        const a = Math.min(x0, ...xs), b = Math.max(x0, ...xs), y = PAD + row * R - (a === b ? 24 : lane(row, a, b, f.via ? who + '+' : who, f.high ? 'high' : f.low ? 'low' : ''));
        d += `M${x0} ${oy}V${y}M${a} ${y}H${b}` + under.map((k, j) => `M${xs[j]} ${y}V${top(k)}`).join('');
      }
      if (d) out.push(`<path class="kid${cls}" data-f="${i}" d="${d}"/>`);
    });
    return out.reverse().join('');
  }

  // ---- a tree
  function draw(id) {
    T = D.trees.find(t => t.id === id) || D.trees[0]; by = Object.fromEntries(T.p.map(p => [p.id, p])); shut();
    const w = Math.round(PAD * 2 + Math.max(...T.p.map(p => p.x + p.w)) * W), h = PAD * 2 + Math.max(...T.p.map(p => p.y)) * R + H;
    stage.style.cssText = `width:${w}px;height:${h}px`;
    stage.innerHTML = `<svg width="${w}" height="${h}" aria-hidden="true">${lines()}</svg>`;
    [...T.p].sort((a, b) => a.y - b.y || a.x - b.x).forEach(p => {
      const b = make('button', `per ${p.k}${p.w > 1.2 ? ' big' : ''}`); b.type = 'button'; b.dataset.p = p.id;
      b.append(make('span', '', p.n), make('small', '', p.c)); b.setAttribute('aria-label', `${name(p)}: ${p.c}`); b.setAttribute('aria-haspopup', 'dialog');
      b.style.cssText = `left:${px(p.x)}px;top:${top(p)}px;width:${p.w * W}px;height:${H}px`;
      b.addEventListener('click', () => on === p.id ? close() : open(p.id)); stage.append(b);
    });
    $('#name').textContent = T.n; $('#about').textContent = T.about;
    document.querySelectorAll('#views button').forEach(b => { const s = b.dataset.t === T.id; b.setAttribute('aria-selected', s); b.tabIndex = s ? 0 : -1; });
    scroll.scrollLeft = 0; key();
  }
  function key() {
    const has = k => T.p.some(p => p.k === k), ln = (cls, two) => `<svg width="34" height="12"><path class="${cls}" d="M0 6H34"/>${two ? '<path class="wed2" d="M0 6H34"/>' : ''}</svg>`;
    $('#key').innerHTML = [has('god') && '<span><i class="god"></i>God</span>', has('hero') && '<span><i class="hero"></i>Has a god for a parent</span>', has('mortal') && '<span><i></i>Mortal</span>', has('group') && '<span><i class="group"></i>Group</span>',
      `<span>${ln('wed', 1)}Couple</span>`, `<span>${ln('kid')}Children${T.f.some(f => f.blue) ? (T.f.some(f => f.green) ? ' (blue and green too' : ' (blue too') + ': only so you can tell the lines apart)' : ''}</span>`,
      T.f.some(f => f.dash) && `<span>${ln('kid dash')}Not certain, or not an ordinary parent or couple: click to see why</span>`].filter(Boolean).join('');
  }

  // ---- a person
  function family(id) {                       // everyone they are joined to: {Parents: [[id, note]], ...}
    const same = i => base(i) === base(id), out = { Parents: [], Partner: [], Children: [], 'Brothers and sisters': [] };
    const add = (k, i, n) => { if (!same(i) && !out[k].some(x => base(x[0]) === base(i))) out[k].push([i, n]); };
    T.f.forEach(f => {
      if (f.a.some(same)) { f.a.forEach(i => add('Partner', i, f.c.length ? '' : f.note)); f.c.forEach(i => add('Children', i, f.note)); }
      if (f.c.some(same)) f.a.forEach(i => add('Parents', i, f.note));
    });
    const mum = out.Parents.map(x => base(x[0]));
    T.f.forEach(f => { if (!f.dash && f.a.some(i => mum.includes(base(i)))) f.c.forEach(i => add('Brothers and sisters', i, f.a.length === 2 && mum.length === 2 && !f.a.every(i => mum.includes(base(i))) ? 'half' : '')); });
    return out;
  }
  const label = (k, l) => k === 'Partner' && l.length > 1 ? 'Partners' : k === 'Parents' && l.length === 1 ? 'Parent' : k === 'Children' && l.length === 1 ? 'Child' : k;
  function open(id, quiet) {
    const p = by[id]; if (!p) return; on = id;
    const F = family(id), near = new Set(Object.entries(F).filter(e => e[0] !== 'Brothers and sisters').flatMap(e => e[1].map(x => base(x[0]))));
    stage.classList.add('picked');
    stage.querySelectorAll('.per').forEach(b => { b.classList.toggle('on', base(b.dataset.p) === base(id)); b.classList.toggle('near', near.has(base(b.dataset.p))); });
    stage.querySelectorAll('[data-f]').forEach(l => { const f = T.f[l.dataset.f]; l.classList.toggle('lit', [...f.a, ...f.c].some(i => base(i) === base(id))); });
    pop.replaceChildren();
    const x = make('button', 'x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.addEventListener('click', close);
    const h = make('h3', '', name(p)); h.id = 'popname'; pop.append(x, h, make('p', 'cap', p.c), make('p', '', p.t));
    if (p.v) { const a = make('p', 'alt'); a.append(make('b', '', 'Another version'), p.v); pop.append(a); }
    const dl = make('dl');
    Object.entries(F).forEach(([k, l]) => {
      if (!l.length) return; const dd = make('dd');
      const more = k === 'Brothers and sisters' && l.length > 7 ? l.length - 5 : 0;
      (more ? l.slice(0, 5) : l).forEach(([i, n], j) => { const b = make('button', '', name(by[i])); b.type = 'button'; b.addEventListener('click', () => open(i)); dd.append(j ? ', ' : '', b, n ? ` (${n})` : ''); });
      if (more) dd.append(` and ${more} more`);
      dl.append(make('dt', '', k === 'Brothers and sisters' ? 'Siblings' : label(k, l)), dd);
    });
    const else_ = D.trees.filter(t => t !== T && t.p.some(q => q.id === base(id)));
    if (else_.length) { const dd = make('dd'); else_.forEach((t, j) => { const b = make('button', '', t.n); b.type = 'button'; b.addEventListener('click', () => { draw(t.id); open(base(id)); }); dd.append(j ? ', ' : '', b); }); dl.append(make('dt', '', 'Also in'), dd); }
    if (dl.children.length) pop.append(dl);
    if (p.i.length) {
      const r = make('div', 'read'); r.append(make('b', '', 'Read about them'));
      p.i.forEach(([u, url, n, s, t]) => { const a = make('a', '', `${D.units[u][1]} ${D.units[u][0]}, ${n}: ${t || s}`); a.href = url; r.append(a); }); pop.append(r);
    }
    pop.hidden = false; place(quiet); history.replaceState(null, '', `#${T.id}/${id}`); pop.focus({ preventScroll: true });
  }
  const box = id => stage.querySelector(`[data-p="${id}"]`);
  function place(quiet) {
    const b = box(on); if (!b) return;
    const L = scroll.getBoundingClientRect(); let r = b.getBoundingClientRect();
    if (r.left < L.left || r.right > L.right) { scroll.scrollLeft += r.left - L.left - L.width / 2 + r.width / 2; r = b.getBoundingClientRect(); }
    if (innerWidth <= 760) { if (r.bottom > innerHeight * .4 || r.top < 0) scrollBy({ top: r.top - 30, behavior: quiet ? 'instant' : 'smooth' }); return; }
    // beside the person if there is room, so that the family above and below stays in sight; under a wide box. Always inside the window.
    const wide = r.width > 200, scrollTo_ = y => { scrollBy({ top: y, behavior: 'instant' }); r = b.getBoundingClientRect(); };
    pop.style.maxHeight = (wide ? innerHeight - r.height - 40 : innerHeight - 16) + 'px';
    const w = pop.offsetWidth, h = pop.offsetHeight;
    if (r.top < 8) scrollTo_(r.top - 12); else if (r.bottom > innerHeight - 8) scrollTo_(r.bottom - innerHeight + 12);
    if (wide) pop.style.top = r.bottom + 14 - wood.getBoundingClientRect().top + 'px';   // first, so that the page is long enough to scroll
    if (wide && r.bottom + 14 + h > innerHeight - 8) scrollTo_(r.bottom + 14 + h - innerHeight + 10);
    const O = wood.getBoundingClientRect(), right = r.right - O.left + 14, left = r.left - O.left - w - 14;
    // left or right: the side that hides fewer of the person's own family
    const y = clamp(r.top - 40, 8, innerHeight - h - 8), hides = x => [...stage.querySelectorAll('.near')].filter(e => { const q = e.getBoundingClientRect(); return q.right > x + O.left && q.left < x + O.left + w && q.bottom > y && q.top < y + h; }).length;
    const sides = [right, left].filter(x => x >= 0 && x + w <= O.width).sort((a, b) => hides(a) - hides(b));
    pop.style.left = (wide ? clamp(r.left - O.left + r.width / 2 - w / 2, 4, O.width - w - 4) : sides.length ? sides[0] : clamp(right, 4, O.width - w - 4)) + 'px';
    pop.style.top = (wide ? r.bottom + 14 : y) - O.top + 'px';
  }
  function shut() { on = null; pop.hidden = true; stage.classList.remove('picked'); stage.querySelectorAll('.on,.near,.lit').forEach(e => e.classList.remove('on', 'near', 'lit')); }
  function close() { const b = box(on); shut(); history.replaceState(null, '', '#' + T.id); if (b) b.focus({ preventScroll: true }); }

  // ---- tabs, search, addresses
  D.trees.forEach(t => { const b = make('button', '', t.n); b.type = 'button'; b.dataset.t = t.id; b.setAttribute('role', 'tab'); b.addEventListener('click', () => { draw(t.id); history.pushState(null, '', '#' + t.id); }); $('#views').append(b); });
  $('#views').addEventListener('keydown', e => {
    const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!s) return; const l = [...e.currentTarget.querySelectorAll('button')], n = l[(l.indexOf(document.activeElement) + s + l.length) % l.length]; n.click(); n.focus();
  });
  const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f\u00ad]/g, '').toLowerCase(), found = $('#found'), find = $('#find');
  function search() {
    const q = fold(find.value.trim()); found.hidden = !q; found.replaceChildren(); if (!q) return;
    const hit = D.trees.flatMap(t => t.p.filter(p => !p.id.includes('*')).map(p => ({ t, p, s: fold(p.n).startsWith(q) ? 0 : [p.n, ...(p.a || '').split(', ')].some(a => fold(a).split(' ').some(w => w.startsWith(q))) ? 1 : 9 }))).filter(x => x.s < 9).sort((a, b) => a.s - b.s);
    hit.slice(0, 12).forEach(({ t, p, s }) => { const b = make('button', '', name(p)); b.type = 'button'; b.append(make('small', '', t.n + (s && p.a ? ` · also ${p.a}` : ''))); b.addEventListener('click', () => { find.value = ''; search(); if (t !== T) draw(t.id); open(p.id); }); found.append(b); });
    if (!hit.length) found.append(make('p', '', 'Nobody by that name is on the trees.'));
  }
  find.addEventListener('input', search);
  find.addEventListener('keydown', e => { if (e.key === 'Enter') { const b = found.querySelector('button'); if (b) b.click(); } });
  document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (!found.hidden) { find.value = ''; search(); } else if (on) close(); });
  document.addEventListener('click', e => { if (!e.target.closest('.find') && !found.hidden) { find.value = ''; search(); } if (on && e.target.isConnected && !e.target.closest('.per,.pop,.find,.tabs')) close(); });
  addEventListener('resize', () => { if (on) place(true); });
  scroll.addEventListener('scroll', () => { if (on && innerWidth > 760) { const r = box(on).getBoundingClientRect(), L = scroll.getBoundingClientRect(); if (r.right < L.left || r.left > L.right) close(); } });
  function go() { const [t, p] = decodeURIComponent(location.hash.slice(1)).split('/'); draw(t); if (p) open(p, true); }
  addEventListener('hashchange', go); addEventListener('popstate', go);
  go(); window.TREE_TEST = { D, draw, open, family };
})();
