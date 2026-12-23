/* The badge system for a unit: points for finished work, ranks, a shelf of badges, and a story that moves on as pages are sent. Dec 2026.
   This file is the part every unit shares. Each unit's own story is units/<id>/game.js, which ends with a call to badgeGame({...}).
   tools/unit-pages/build.py loads both on every page of the unit (the strip above the title) and builds <unit>/rank/ (the full page).
   Points come only from the student's own work, never from marking (Nic, 22 Dec 2026), worked out from the usual SP.portal() call:
     page of answers sent 10 · its self-check ticked 5 · assessment Doc opened 20 · assessment Doc handed in 100. Points are never lost.
   Story choices are saved on this device only (localStorage, per student) and are final. Only the teacher gets Try it and the list of
   every choice, so students can't rehearse. The page never hints which choice is best.
   A story: { unit, n (pages in the unit), name, unitName, back, lead, points (what points are called), ranks: [[name, about], ...],
     stages: [{ t: title, q: question, o: [{ t: choice, r: [{ s: what happens, ...anything the story counts }] }], why, src, look: section, at }],
     start() -> the story's own state, step(state, stage, pick, choice, result, index), pic(state, width) -> svg, panel(state) -> html,
     line(state) -> one line for the strip, end(state) -> { t, s, why? }, live(state) -> [{ k, v }] for the year page }
   Optional: roll(stage, choice index, ctx) -> which result (default: any, at random); rank(state, points, ctx) -> index in ranks;
     extra: { name, can(stage, pick), label(stage, pick), text(stage, pick) }: a second go at a finished stage, opened by self-checks;
     mark(stage, choice index, state) -> something to fix at the moment of choosing (kept as pick.m);
     exam: true (no assessment Doc). at: pages needed to open a stage, or 'doc' (Doc handed in); left out = spread evenly. */
(() => {
  const me = document.currentScript, LIVE = !!(me && me.hasAttribute('data-live'));
  const UNITS = (me && me.src || '').replace(/badge-game\.js.*$/, '');
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const css = `
.bg-strip{display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:#140e0b;color:#f3ecdc;border-radius:14px;padding:10px 16px;margin:14px 0 6px;border:2px solid #cf7a3c;font:16px/1.4 Arial,sans-serif}
.bg-strip .p{background:#f3ecdc;border-radius:12px;line-height:0;padding:3px;flex:none}.bg-strip b{font:400 20px Georgia,serif;color:#e08a4c}.bg-strip .w{flex:1;min-width:220px}
.bg-bar{height:10px;background:#3a2e26;border-radius:99px;overflow:hidden;margin-top:6px}.bg-bar i{display:block;height:100%;background:#cf7a3c}
.bg-strip a{color:#140e0b;background:#cf7a3c;border-radius:999px;padding:7px 15px;font-weight:700;text-decoration:none;white-space:nowrap}
.bg-wrap{max-width:980px;margin:0 auto;padding:10px 20px 60px;font:18px/1.5 Arial,sans-serif;color:#140e0b}
.bg-wrap h1{font:400 40px Georgia,serif;margin:10px 0 4px}.bg-wrap h2{font:400 27px Georgia,serif;margin:0 0 6px}.bg-wrap h3{font:400 21px Georgia,serif;margin:0 0 4px}
.bg-card{background:#fffaf2;border:2px solid #d9c9b0;border-radius:14px;padding:18px 22px;margin:16px 0}.bg-card.act{border:3px solid #cf7a3c}.bg-card p{margin:0 0 10px}
.bg-now{display:flex;gap:22px;align-items:center;flex-wrap:wrap}.bg-now>div:last-child{flex:1;min-width:250px}.bg-pic{background:#f3ecdc;border-radius:14px;line-height:0;padding:6px;border:2px solid #d9c9b0}.bg-pic svg{max-width:100%;height:auto}
.bg-now .bg-bar{height:16px;background:#e8dcc6}.bg-msg{font-size:16px;color:#5a4636}
.bg-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;margin-top:12px}
.bg-opts button{padding:18px 16px;border-radius:12px;border:2px solid #140e0b;background:#fff;font:700 18px/1.35 Arial,sans-serif;color:#140e0b;cursor:pointer;text-align:center}.bg-opts button:hover,.bg-opts button:focus-visible{background:#f0d9b5;outline:3px solid #cf7a3c}
.bg-go{display:inline-block;width:auto;padding:12px 24px;border-radius:999px;border:0;background:#140e0b;color:#f3ecdc;font:700 18px Arial,sans-serif;cursor:pointer}.bg-go.x{background:#cf7a3c;color:#140e0b}.bg-go.g{background:#fff;color:#140e0b;border:2px solid #140e0b;padding:8px 16px;font-size:16px}
.bg-res{border:2px solid #140e0b;border-radius:12px;background:#fff;padding:14px 18px;margin:10px 0;font-size:20px;line-height:1.45}.bg-res.x{border-color:#cf7a3c;background:#fff3e2}.bg-res p:last-child{margin:0}
.bg-why{background:#f3ecdc;border-left:5px solid #cf7a3c;border-radius:8px;padding:10px 14px;margin:12px 0;font-size:16px}
.bg-shelf{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:10px 0 0}.bg-shelf a{display:flex;width:56px;height:56px;border-radius:50%;align-items:center;justify-content:center;font:700 15px Arial,sans-serif;text-decoration:none;border:2px dashed #b9a88f;background:#efe6d6;color:#5a4636}
.bg-shelf a.on{border:3px solid #140e0b;background:radial-gradient(circle at 35% 30%,#f2c48f,#cf7a3c 65%);color:#140e0b}.bg-shelf a.gold{border-color:#a87a12;background:radial-gradient(circle at 35% 30%,#fff3bf,#e3b423 65%);box-shadow:0 0 0 3px #f6e2a0}
.bg-lad{list-style:none;margin:10px 0 0;padding:0;display:flex;flex-direction:column-reverse;gap:6px}.bg-lad li{display:flex;gap:12px;padding:9px 12px;border-radius:12px;border:2px solid #e3d6c2;background:#fff;color:#5a4636}.bg-lad li b{font:400 20px Georgia,serif}.bg-lad li p{margin:0;font-size:15px}.bg-lad li span{margin-left:auto;white-space:nowrap;font-size:14px}
.bg-lad li.on{border-color:#140e0b;color:#140e0b}.bg-lad li.now{background:#fff3e2;border-color:#cf7a3c;box-shadow:0 0 0 3px #cf7a3c}
.bg-tbl{width:100%;border-collapse:collapse;font-size:16px}.bg-tbl td{padding:6px 4px;border-bottom:1px solid #e3d6c2}.bg-tbl td:last-child{text-align:right;font-weight:700}
.bg-log{border-top:1px solid #e3d6c2;padding:12px 0}.bg-tags{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:8px 0 0}.bg-tags li{background:#fff;border:2px solid #140e0b;border-radius:999px;padding:4px 13px;font-size:16px}.bg-tags li.off{border:2px dashed #b9a88f;color:#5a4636;text-decoration:line-through}.bg-tags li.hot{background:#f0d9b5;border-color:#cf7a3c}
.bg-m{margin:8px 0}.bg-m .tr{height:14px;background:#e8dcc6;border-radius:99px;overflow:hidden}.bg-m .tr i{display:block;height:100%;background:#140e0b}
.bg-pop{animation:bgpop .35s ease both}@keyframes bgpop{from{transform:scale(.96);opacity:.2}to{transform:none;opacity:1}}@media (prefers-reduced-motion:reduce){.bg-pop{animation:none}}`;
  const meter = (name, n, top, say) => `<div class="bg-m"><b>${esc(name)}</b> <span class="bg-msg">${esc(say == null ? n : say)}</span><div class="tr" role="img" aria-label="${esc(name)} ${n} of ${top}"><i style="width:${Math.max(0, Math.min(100, Math.round(100 * n / top)))}%"></i></div></div>`;
  const tags = (L, cls) => L.length ? `<ul class="bg-tags">${L.map(x => { const [t, c] = Array.isArray(x) ? x : [x, cls || '']; return `<li class="${c || ''}">${esc(t)}</li>`; }).join('')}</ul>` : '';

  function badgeGame(G) {
    const root = UNITS + G.unit + '/', N = G.n, R = G.ranks, K = G.stages.length, X = G.extra;
    // Which ranks open where: evenly up to every page done (15 points each); the last one also needs the Doc handed in (not in an exam unit).
    const full = 15 * N, top = R.length - 1, even = G.exam ? top : top - 1;
    const rankAt = i => i > even ? full + 120 : Math.round(full * i / even / 5) * 5;
    // Pages needed for each stage: its own at, or spread evenly with the last one on the last page.
    const free = G.stages.filter(s => s.at == null).length; let fi = 0;
    const need = G.stages.map(s => s.at != null ? s.at : Math.max(1, Math.round(N * ++fi / free)));
    const key = () => 'bg_' + G.unit + '_' + ((window.SP && SP.who && SP.who()) || 'guest');
    let trial = null, portal = null, isTeacher = false, err = '', fresh = -1, freshX = false, showAll = false;
    const load = () => { if (trial) return trial.picks; try { const p = JSON.parse(localStorage.getItem(key()) || '[]'); return Array.isArray(p) ? p.filter(x => x && x.c != null).slice(0, K) : []; } catch (e) { return []; } };
    const save = p => { if (trial) { trial.picks = p; return true; } try { localStorage.setItem(key(), JSON.stringify(p)); return true; } catch (e) { return false; } };

    function score(j) {
      const pages = {};
      ((j && j.subs) || []).forEach(x => { const p = String(x.page); if (x.task !== 'Page answers' || p.indexOf(G.unit + '-') !== 0) return;
        const o = pages[p.slice(G.unit.length + 1)] || (pages[p.slice(G.unit.length + 1)] = {}); if (x.self) o.self = 1; });
      // The assessment Doc's id gains a number when its template changes (y11-rr4), so any version of it counts.
      const docs = G.exam ? [] : Object.keys((j && j.docs) || {}).filter(k => k.indexOf(G.unit) === 0 && /^\d*$/.test(k.slice(G.unit.length))).map(k => j.docs[k]);
      const c = { pages, sent: Object.keys(pages).length, self: Object.values(pages).filter(p => p.self).length, open: docs.some(d => d.id) ? 1 : 0, doc: docs.some(d => d.submitted) ? 1 : 0 };
      return total(c);
    }
    function total(c) {
      c.parts = [['Pages of answers sent', c.sent, 10], ['Self-checks ticked', c.self, 5]].concat(G.exam ? [] : [['Assessment Doc opened', c.open, 20], ['Assessment Doc handed in', c.doc, 100]]);
      c.total = c.parts.reduce((a, p) => a + p[1] * p[2], 0); return c;
    }
    const ctx = () => trial ? total({ pages: {}, sent: N, self: N, open: 1, doc: 1 }) : score(portal);
    const isOpen = (i, c) => need[i] === 'doc' ? c.doc && c.sent > 0 : c.sent >= need[i];
    // The extra go at stage i opens once as many self-checks are ticked as pages were needed for the stage.
    const extraOpen = (i, c) => X && c.self >= (need[i] === 'doc' ? N : need[i]);
    function replay(picks) {
      const st = G.start ? G.start() : {}; st.n = 0;
      picks.forEach((p, i) => { const S = G.stages[i], o = S && S.o[p.c]; if (!o) return; st.n = i + 1; G.step && G.step(st, S, p, o, o.r[p.r] || o.r[0], i); });
      return st;
    }
    const rankOf = (st, c) => { let r = 0; for (let i = 0; i <= top; i++) if (c.total >= rankAt(i)) r = i; return G.rank ? G.rank(st, r, c) : r; };
    const nextLine = (c, picks) => { const i = picks.length; if (i >= K) return 'The story is finished.'; if (isOpen(i, c)) return 'You have a choice to make.';
      if (need[i] === 'doc') return 'Hand in your assessment Doc for the last part of the story.';
      const m = need[i] - c.sent; return `Send ${m} more page${m > 1 ? 's' : ''} of answers and the story goes on.`; };
    const toNext = (r, c) => { if (G.rank) return ''; if (r >= top) return 'You are at the very top.'; const d = rankAt(r + 1) - c.total; return `${d} more ${G.points} to ${R[r + 1][0]}`; };
    const pct = (r, c) => r >= top ? 100 : G.rank ? Math.round(100 * r / top) : Math.round(100 * (c.total - rankAt(r)) / (rankAt(r + 1) - rankAt(r)));

    const GG = window.GAMES = window.GAMES || {};
    GG[G.unit + '-rank'] = { live: j => { const c = score(j), st = replay(load()); return [{ k: 'Rank', v: R[rankOf(st, c)][0] }, { k: G.points[0].toUpperCase() + G.points.slice(1), v: String(c.total) }].concat(G.live ? G.live(st) : []); } };
    if (LIVE) return;
    if (!$('bg-css')) { const s = document.createElement('style'); s.id = 'bg-css'; s.textContent = css; document.head.appendChild(s); }

    function strip() {
      const hero = document.querySelector('main section.hero'); if (!hero) return;
      let el = $('bg-strip'); if (!el) { el = document.createElement('div'); el.id = 'bg-strip'; el.className = 'bg-strip'; hero.insertAdjacentElement('beforebegin', el); }
      const on = window.SP && SP.user, ok = on && portal, c = ok ? ctx() : null, picks = ok ? load() : [], st = replay(picks), r = ok ? rankOf(st, c) : 0;
      const say = !on ? 'Sign in with your school Google account to see your rank.' : err ? 'Couldn’t load your rank just now: ' + err : !ok ? 'Loading your rank…' : nextLine(c, picks);
      const wait = ok && picks.length < K && isOpen(picks.length, c);
      el.innerHTML = `<span class="p" aria-hidden="true">${G.pic(st, 58)}</span><span class="w"><b>${esc(ok ? R[r][0] : G.name)}</b>${ok ? ` · ${c.total} ${esc(G.points)}` : ' · a game for this unit'}<br><span style="font-size:15px">${esc(say)}</span>`
        + `<span class="bg-bar" style="display:block" aria-hidden="true"><i style="width:${ok ? pct(r, c) : 0}%"></i></span></span><a href="${root}rank/">${wait ? 'Choose →' : 'My rank →'}</a>`;
    }

    const whyBox = S => `<div class="bg-why"><b>What’s real:</b> ${esc(S.why)}${S.src ? ` <small>(${esc(S.src)})</small>` : ''}${S.look ? ` <a href="${root}${S.look.toLowerCase().replace(/\./g, '-')}/">Section ${esc(S.look)}</a>` : ''}</div>`;
    function extraBit(i, p, c) {
      if (!X || (X.can && !X.can(G.stages[i], p))) return '';
      if (p.x != null) return `<div class="bg-res x"><p><b>${esc(X.name)}:</b> ${esc(X.text(G.stages[i], p))}</p></div>`;
      if (extraOpen(i, c)) return `<p><button type="button" class="bg-go x" data-x="${i}">${esc(X.label(G.stages[i], p))}</button></p>`;
      return `<p class="bg-msg">${esc(X.locked)}</p>`;
    }
    function result(i, picks, c, open) {
      const S = G.stages[i], p = picks[i], o = S.o[p.c], r = o.r[p.r] || o.r[0];
      const said = G.said ? G.said(S, p, o, r, replay(picks.slice(0, i + 1))) : '';
      return `<p class="bg-msg">You chose: <b>${esc(o.t)}</b></p><div class="bg-res${open ? ' bg-pop' : ''}" ${open ? 'id="bg-res" tabindex="-1"' : ''}><p>${esc(r.s)}</p>${said ? `<p><b>${esc(said)}</b></p>` : ''}</div>${extraBit(i, p, c)}${whyBox(S)}`;
    }
    function everything() {
      return `<section class="bg-card act"><h2>Every choice</h2><p>Only you can see this list. Students see one choice at a time, with no hint about what it does.</p><button type="button" class="bg-go g" id="bg-hide">Back to Try it</button></section>`
        + G.stages.map((S, i) => `<section class="bg-card"><p class="eyebrow">${i + 1} · opens ${need[i] === 'doc' ? 'when the Doc is handed in' : 'after ' + need[i] + ' page' + (need[i] > 1 ? 's' : '')}</p><h2>${esc(S.t)}</h2><p>${esc(S.q)}</p>${S.o.map(o => `<div class="bg-res"><p><b>${esc(o.t)}</b></p>${o.r.map(r => `<p>${esc(r.s)}</p>`).join('')}</div>`).join('')}${X && S.x ? `<p><b>${esc(X.name)}:</b> ${esc(Array.isArray(S.x) ? S.x.join(' / ') : S.x)}</p>` : ''}${whyBox(S)}</section>`).join('');
    }
    function page() {
      const box = $('bg-full'); if (!box) return;
      if (!window.SP || !SP.user) { box.innerHTML = `<section class="bg-card bg-now"><div class="bg-pic">${G.pic(replay([]), 170)}</div><div><p><b>Sign in</b> with your school Google account (top right) to start.</p></div></section>`; return; }
      if (err && !trial) { box.innerHTML = `<section class="bg-card"><p>Couldn’t load your work just now: ${esc(err)}</p></section>`; return; }
      if (!portal && !trial) { box.innerHTML = '<section class="bg-card"><p>Loading…</p></section>'; return; }
      if (trial && showAll) { box.innerHTML = everything(); wire(); return; }
      const c = ctx(), picks = load(), st = replay(picks), r = rankOf(st, c), i = picks.length;
      let act;
      if (fresh >= 0 && picks[fresh]) act = `<section class="bg-card act"><p class="eyebrow">Part ${fresh + 1} of ${K}</p><h2>${esc(G.stages[fresh].t)}</h2>${result(fresh, picks, c, !freshX)}<button type="button" class="bg-go" id="bg-next">Next →</button></section>`;
      else if (i < K && isOpen(i, c)) { const S = G.stages[i];
        act = `<section class="bg-card act bg-pop"><p class="eyebrow">Part ${i + 1} of ${K}</p><h2 id="bg-q" tabindex="-1">${esc(S.t)}</h2><p style="font-size:20px">${esc(S.q)}</p>${G.before ? G.before(S, c, st) : ''}<div class="bg-opts">${order(S).map(k => `<button type="button" data-o="${k}">${esc(S.o[k].t)}</button>`).join('')}</div><p class="bg-msg" style="margin-top:10px">Once you choose, you can’t take it back.</p></section>`; }
      else if (i < K) act = `<section class="bg-card act"><h2>${i ? 'To be continued' : 'Not started yet'}</h2><p style="font-size:20px">${esc(nextLine(c, picks))}</p><a class="bg-go" style="text-decoration:none" href="${root}">Go to the booklet pages</a></section>`;
      else { const E = G.end(st, c); act = `<section class="bg-card act"><p class="eyebrow">The end</p><h2 id="bg-q" tabindex="-1">${esc(E.t)}</h2><p style="font-size:20px">${esc(E.s)}</p>${E.why ? `<div class="bg-why"><b>What’s real:</b> ${esc(E.why)}</div>` : ''}</section>`; }
      const pages = window.BG_PAGES || [];
      box.innerHTML = (trial ? `<section class="bg-card"><h2>Try it</h2><p>You are signed in as the teacher, so everything is open and nothing is saved. Students get one part at a time as they send pages.</p><p style="margin:0"><button type="button" class="bg-go g" id="bg-again">Start again</button> <button type="button" class="bg-go g" id="bg-all">See every choice</button></p></section>` : '')
        + act
        + `<section class="bg-card"><div class="bg-now"><div class="bg-pic">${G.pic(st, 210)}</div><div><h2>${esc(R[r][0])}</h2><p>${esc(R[r][1])}</p><p style="margin:0"><b>${c.total}</b> ${esc(G.points)}${toNext(r, c) ? ' · ' + esc(toNext(r, c)) : ''}</p><div class="bg-bar"><i style="width:${pct(r, c)}%"></i></div></div></div>${G.panel ? G.panel(st) : ''}</section>`
        + (pages.length ? `<section class="bg-card"><h2>My badges</h2><p class="bg-msg">One for every page you send. Tick its self-check too and it turns gold.</p><ul class="bg-shelf">${pages.map(p => { const g = trial ? { self: 1 } : c.pages[p.slug]; return `<li><a class="${g ? (g.self ? 'gold' : 'on') : ''}" href="${root}${esc(p.slug)}/" title="${esc(p.n + ' ' + p.title)}" aria-label="${esc(p.n + ' ' + p.title + ': ' + (g ? (g.self ? 'gold badge' : 'badge earned') : 'not earned yet'))}">${esc(p.n)}</a></li>`; }).join('')}</ul></section>` : '')
        + (picks.length && fresh < 0 ? `<section class="bg-card"><h2>The story so far</h2>${picks.map((p, k) => `<details class="bg-log"${X && p.x == null && extraOpen(k, c) && (!X.can || X.can(G.stages[k], p)) ? ' open' : ''}><summary><b>${k + 1}. ${esc(G.stages[k].t)}</b></summary>${result(k, picks, c, false)}</details>`).reverse().join('')}</section>` : '')
        + `<section class="bg-card"><h2>The ladder</h2><ol class="bg-lad">${R.map((x, k) => `<li class="${k <= r ? 'on' : ''}${k === r ? ' now' : ''}"><div><b>${esc(x[0])}</b><p>${esc(x[1])}</p></div>${G.rank ? '' : `<span>${rankAt(k)} ${esc(G.points)}</span>`}</li>`).join('')}</ol></section>`
        + `<section class="bg-card"><h2>Where your ${esc(G.points)} come from</h2><table class="bg-tbl">${c.parts.map(p => `<tr><td>${esc(p[0])} <span class="bg-msg">(${p[1]} × ${p[2]})</span></td><td>${p[1] * p[2]}</td></tr>`).join('')}<tr><td><b>Total</b></td><td>${c.total}</td></tr></table><p class="bg-msg" style="margin:10px 0 0">Points come from finishing your work, not from marks, and you never lose any. There is no leaderboard. Your story is saved on this computer only, so play it on the same one each time.</p></section>`;
      wire();
      const f = $('bg-res') || (moved && $('bg-q')); if (f) { f.focus({ preventScroll: true }); const a = box.querySelector('.act'); if (a && moved) a.scrollIntoView({ block: 'start' }); } moved = false;
    }
    let moved = false; const orders = {};
    const order = S => orders[S.t] || (orders[S.t] = (a => { if (G.keepOrder) return a; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })(S.o.map((_, k) => k)));
    let drawn = 0;
    function wire() {
      drawn = performance.now();
      const on = (id, f) => { const b = $(id); if (b) b.addEventListener('click', f); }, again = () => { moved = true; page(); strip(); };
      $('bg-full').querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => {
        if (performance.now() - drawn < 350) return;   // a double click on Next must not choose
        const p = load().slice(), i = p.length, S = G.stages[i], c = ctx(); if (!S || !isOpen(i, c)) return page();
        const k = +b.dataset.o, r = G.roll ? G.roll(S, k, c, replay(p)) : Math.floor(Math.random() * S.o[k].r.length);
        const pick = { c: k, r }, m = G.mark && G.mark(S, k, replay(p)); if (m) pick.m = m;
        p.push(pick); save(p); fresh = i; freshX = false; again();
      }));
      $('bg-full').querySelectorAll('[data-x]').forEach(b => b.addEventListener('click', () => { const p = load().slice(), i = +b.dataset.x; if (!p[i] || p[i].x != null) return; p[i] = Object.assign({}, p[i], { x: Math.floor(Math.random() * 1000) }); save(p); freshX = true; page(); strip(); }));
      on('bg-next', () => { fresh = -1; again(); });
      on('bg-again', () => { trial.picks = []; fresh = -1; Object.keys(orders).forEach(k => delete orders[k]); again(); });
      on('bg-all', () => { showAll = true; page(); }); on('bg-hide', () => { showAll = false; page(); });
    }
    let run = 0;
    async function start(quiet) {
      const mine = ++run, box = $('bg-full');
      if (box) { $('bg-title').textContent = G.name; $('bg-lead').textContent = G.lead; document.title = G.name + ' · ' + G.unitName; }
      if (!quiet) { trial = null; portal = null; fresh = -1; showAll = false; } err = '';
      strip(); if (!quiet) page();
      if (!window.SP || !SP.user) return;
      const t = box && !quiet ? SP.call('hello', {}).then(j => !!j.teacher, () => false) : Promise.resolve(false);
      try { const j = await SP.portal(); if (mine !== run) return; portal = j; } catch (e) { if (mine !== run) return; err = e.message; }
      const teach = await t; if (mine !== run) return;
      if (teach && !trial) trial = { picks: [] };
      page(); const tr = trial; trial = null; strip(); trial = tr;
    }
    if (window.SP) SP.ready.push(() => start());
    start();
    const g = $('gmsg'); if (g) new MutationObserver(() => { if (/^Sent /.test(g.textContent)) start(true); }).observe(g, { childList: true, characterData: true, subtree: true });
  }
  window.BG = { esc, meter, tags };
  window.badgeGame = badgeGame;
  (window.BADGE_STORIES || []).forEach(badgeGame); window.BADGE_STORIES = null;
})();
