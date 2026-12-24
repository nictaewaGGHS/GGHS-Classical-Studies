/* Gadgets: what each gadget does. No network and no page here: host.js passes messages in and out, and tests can run this alone.
   S = { who: { uid: { name, email, on, pretend } }, run: null or the gadget that is live }
   Every gadget has: phase (where it is up to), said (what a student sent), pub (what every student is told), seat (what one student is told),
   act (a button on the teacher's screen), body and buttons (the teacher's screen), and record (what goes to Analytics).
   A student always sends everything they have said in this gadget so far, so nothing is lost if a message goes missing. */
window.GadgetRun = S => {
  const G = window.Gadgets, { esc, rich, plural } = G;
  const people = () => Object.keys(S.who), here = () => people().filter(u => S.who[u].on);
  // First names on the board. Two Mias become Mia T and Mia W.
  function short(u) {
    const w = S.who[u]; if (!w) return 'Somebody'; const p = w.name.trim().split(/\s+/), same = people().filter(x => x !== u && S.who[x].name.trim().split(/\s+/)[0].toLowerCase() === p[0].toLowerCase());
    return p[0] + (same.length && p.length > 1 ? ' ' + p[p.length - 1][0] : '');
  }
  const text = (s, n) => String(s == null ? '' : s).replace(/\u0000/g, '').trim().slice(0, n);
  const btn = (d, t, c) => `<button class="btn ${c || ''}" data-do="${d}">${t}</button>`;
  const hide = (r, what) => btn('open', r.open ? 'Hide ' + what : 'Show ' + what, 'ghost') + (r.open ? btn('names', r.names ? 'Hide names' : 'Show names', 'ghost') : '');
  const BOARD = 'Hidden, so this can stay on the board.';
  const status = (list, done) => `<ul class="gchips">${list.map(u => `<li class="${done(u) ? 'done' : S.who[u].on ? '' : 'off'}">${done(u) ? '✓ ' : ''}${esc(short(u))}</li>`).join('')}</ul>`;
  const rnd = a => a[Math.floor(Math.random() * a.length)];

  const SAMPLE = ['Hesiod says Pandora was made as a punishment for men. He calls her a beautiful evil, which shows that he thinks women look good but cause trouble.', 'The Romans kept their gods happy with sacrifice. If one thing went wrong they had to start the whole thing again.', 'Achilles leaves the battle because Agamemnon takes Briseis. This matters because she is his prize, and a prize shows everybody how much honour he has.', 'Spartan mothers wanted their sons to win or die. One mother gave her son his shield and said “with it or on it”.', 'Caesar crossed the Rubicon with his army in 49 BC. That was against the law, so there was no going back.', 'Medea helps Jason because Eros shoots her with an arrow. I think that means Apollonius wants us to feel sorry for her.', 'The paterfamilias had power over everyone in his house. In real life he was expected to ask his family for advice first.', 'Vestal Virgins had more freedom than most Roman women, but the punishment was terrible if they broke their vow.'];

  const K = {
    /* ---------- Swap and comment. paras: { id: { by, t, rev: who comments, c: [3 comments], hold, back } } ---------- */
    swap: {
      make: () => ({ phase: 'write', paras: {} }), end: r => r.phase === 'comment' && Object.values(r.paras).every(p => p.out || p.back || (p.c && p.hold)),
      mine: (r, u) => Object.keys(r.paras).find(k => r.paras[k].by === u), jobs: (r, u) => Object.keys(r.paras).filter(k => r.paras[k].rev === u),
      said(r, u, v) {
        const t = text(v.p, 3000);
        if (t) { const k = this.mine(r, u), p = k && r.paras[k]; if (!p) r.paras['p' + Math.random().toString(36).slice(2, 9)] = { by: u, t, rev: null, c: null }; else if (!p.rev) p.t = t; }
        if (v.c && typeof v.c === 'object') Object.keys(v.c).forEach(k => { const p = Object.prototype.hasOwnProperty.call(r.paras, k) && r.paras[k]; if (!p || p.rev !== u || p.c || !Array.isArray(v.c[k])) return; const c = [0, 1, 2].map(i => text(v.c[k][i], 600)); if (c.some(Boolean)) p.c = c; });
      },
      bot(r, u) { if (r.phase === 'write') { if (!this.mine(r, u)) return { p: SAMPLE[(Number(u.split('-')[1]) - 1) % SAMPLE.length] }; } else { const k = this.jobs(r, u).find(x => !r.paras[x].c); if (k) return { c: { [k]: ['You made your point clearly in the first sentence.', 'You used a real detail from the story.', 'Next time, say which ancient writer told us this.'] } }; } },
      act(r, a, x) {
        const all = Object.keys(r.paras), p = r.paras[x];
        if (a === 'swap') { const L = G.mix(all.filter(k => !r.paras[k].out)); if (L.length < 2) return 'You need at least two paragraphs to swap.'; L.forEach((k, i) => { r.paras[k].rev = r.paras[L[(i + 1) % L.length]].by; }); r.phase = 'comment'; }
        if (a === 'out' && p) p.out = !p.out;
        if (a === 'pass' && p) { const free = here().filter(u => u !== p.by && u !== p.rev && this.jobs(r, u).every(k => r.paras[k].c)).sort((m, n) => this.jobs(r, m).length - this.jobs(r, n).length)[0];
          if (!free) return 'Nobody is free yet. Try again when someone has finished their comments.'; p.rev = free; p.c = null; p.out = false; }
        if (a === 'back' && p && p.c) { p.back = true; p.hold = false; } if (a === 'hold' && p) p.hold = !p.hold;
        if (a === 'backall') all.forEach(k => { const q = r.paras[k]; if (q.c && !q.hold) q.back = true; });
      },
      edit(r, k, i, t) { const p = r.paras[k]; if (p && p.c && !p.back) p.c[i] = t.slice(0, 600); },
      pub: r => ({ phase: r.phase, task: r.setup.task, crit: r.setup.crit }),
      seat(r, u) { const k = this.mine(r, u), p = k && r.paras[k]; return { jobs: r.phase === 'write' ? [] : this.jobs(r, u).map(j => ({ id: j, t: r.paras[j].t })), in: !!(p && p.rev), back: p && p.back ? p.c : null }; },
      buttons: r => r.phase === 'write' ? btn('swap', 'Swap the paragraphs', 'alt') + hide(r, 'paragraphs') : btn('backall', 'Send all the comments back', 'alt') + hide(r, 'comments'),
      body(r) {
        const ks = Object.keys(r.paras), P = ks.map(k => r.paras[k]), W = r.phase === 'write', who = u => r.names ? esc((S.who[u] || {}).name || 'Somebody') : '';
        const done = W ? P.length : P.filter(p => p.c).length, all = W ? Math.max(here().length, P.length) : P.filter(p => p.rev).length, late = W ? 0 : P.filter(p => !p.rev && !p.out).length;
        return `<section class="card"><p class="gbig">${esc(r.setup.task)}</p>${r.setup.crit.length ? `<ul>${r.setup.crit.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
          <p><span class="gcount">${done} of ${all}</span> ${W ? 'paragraphs are in' : 'sets of comments are in'}${W ? '' : ` · ${P.filter(p => p.back).length} sent back`}</p>
          ${late ? `<p class="gwarn">${plural(late, 'paragraph')} came in after the swap. Show the comments, then use “Find someone to comment”.</p>` : ''}
          ${status(here(), u => W ? P.some(p => p.by === u) : this.jobs(r, u).length && this.jobs(r, u).every(k => r.paras[k].c))}</section>
          <section class="card">${!r.open ? `<p class="msg">${W ? 'The paragraphs' : 'The comments'}: ${BOARD.toLowerCase()}</p>` : ks.length ? ks.map((k, i) => { const p = r.paras[k];
            return `<div class="gswap${p.out ? ' leave' : ''}"><b>Paragraph ${i + 1}${r.names ? ` by ${who(p.by)}` : ''}</b><div class="gp">${esc(p.t)}</div>${W || !p.rev ? `<div class="gbtns">${btn('out:' + k, p.out ? 'Put it back in' : 'Leave this one out', 'ghost s')}${W ? '' : btn('pass:' + k, 'Find someone to comment', 'alt s')}</div>`
              : !p.c ? `<p class="msg">Waiting for ${r.names ? who(p.rev) : 'the'}${r.names ? '’s' : ''} comments.</p><div class="gbtns">${btn('pass:' + k, 'Give it to someone else', 'ghost s')}</div>`
              : p.back ? `<p class="msg">${r.names ? 'Comments by ' + who(p.rev) + '. ' : ''}Sent back ✓</p>${G.comments(p.c)}`
              : `${r.names ? `<p class="msg">Comments by ${who(p.rev)}. You can change the words before you send them.</p>` : '<p class="msg">You can change the words before you send them.</p>'}${G.LABELS.map((l, j) => `<label>${l}<textarea data-ed="${k}:${j}">${esc(p.c[j])}</textarea></label>`).join('')}<div class="gbtns">${btn('back:' + k, 'Send back', 'alt s')}${btn('hold:' + k, p.hold ? 'Held back. Undo' : 'Hold this one back', 'ghost s')}${btn('pass:' + k, 'Get new comments', 'ghost s')}</div>`}</div>`; }).join('') : '<p class="empty">Nothing yet.</p>'}</section>`;
      },
      record(r, real) { const P = Object.values(r.paras), out = {}; const row = u => out[u] = out[u] || {};
        P.forEach(p => { if (real(p.by)) Object.assign(row(p.by), { t: p.t, c: p.c, by: p.rev && p.c ? S.who[p.rev].name : '', back: !!p.back }); if (p.c && real(p.rev)) row(p.rev); });
        return { setup: r.setup, rows: out }; }
    },
    /* ---------- Build a paragraph. groups: [{ who: [uid], parts: [{ u: who writes it, t }], out }] ---------- */
    para: {
      make: () => ({ phase: 'wait', groups: [] }), end: r => r.phase === 'show',
      of: (r, u) => r.groups.findIndex(g => g.who.indexOf(u) >= 0),
      said(r, u, v) { const g = r.groups[this.of(r, u)]; if (r.phase !== 'write' || !g || !v.s || typeof v.s !== 'object') return; g.parts.forEach((p, i) => { const t = p.u === u && text(v.s[i], 600); if (t) p.t = t; }); },
      bot(r, u) { const g = r.phase === 'write' && r.groups[this.of(r, u)], i = g ? g.parts.findIndex(p => p.u === u && !p.t) : -1; if (i >= 0) return { s: { [i]: ['Achilles cares more about honour than about winning the war.', 'When Agamemnon takes Briseis, Achilles stays in his tent and lets the Greeks lose.', 'This shows that losing a prize in public hurts him more than losing friends.', 'So his honour drives his choices, and other people pay for it.'][i % 4] } }; },
      // Someone who comes in late joins the smallest group, and takes a sentence from anyone who still has two to write.
      tick(r) { if (r.phase !== 'write') return false; const late = here().filter(u => this.of(r, u) < 0); late.forEach(u => { const g = r.groups.slice().sort((a, b) => a.who.length - b.who.length)[0], p = g.parts.slice().reverse().find(x => !x.t && g.parts.filter(y => y.u === x.u).length > 1); g.who.push(u); if (p) p.u = u; }); return late.length > 0; },
      act(r, a, x) {
        if (a === 'group') { const L = G.mix(here()), n = r.setup.parts.length, k = Math.ceil(L.length / n); if (L.length < 2) return 'You need at least two people to make groups.';
          r.groups = Array.from({ length: k }, () => ({ who: [], parts: [] })); L.forEach((u, i) => r.groups[i % k].who.push(u)); r.groups.forEach(g => { g.parts = r.setup.parts.map((_, i) => ({ u: g.who[i % g.who.length], t: '' })); }); r.phase = 'write'; }
        if (a === 'show') { if (!r.groups.some(g => g.parts.some(p => p.t))) return 'Nobody has sent a sentence yet.'; r.phase = 'show'; } if (a === 'write') r.phase = 'write';
        const [g, i] = String(x).split('.').map(Number), q = r.groups[g]; if (a === 'out' && q) q.out = !q.out;
        if (a === 'give' && q && q.parts[i] && !q.parts[i].t) { const p = q.parts[i], n = q.who.length, at = q.who.indexOf(p.u), to = q.who.map((_, k) => q.who[(at + 1 + k) % n]).find(u => u !== p.u && S.who[u].on); if (!to) return 'Nobody else in that group is here.'; p.u = to; }
      },
      pub: r => ({ phase: r.phase, q: r.setup.q, parts: r.setup.parts, groups: r.phase === 'show' ? r.groups.map((g, n) => ({ n, t: g.parts.map(p => p.t), out: g.out })).filter(g => !g.out && g.t.some(Boolean)).map(({ n, t }) => ({ n, t })) : null }),
      seat(r, u) { const n = this.of(r, u), g = r.groups[n]; return g ? { n, names: g.who.filter(x => x !== u).map(short), parts: g.parts.map(p => ({ t: p.t, me: p.u === u, by: short(p.u) })) } : null; },
      buttons: r => r.phase === 'wait' ? btn('group', 'Make the groups', 'alt') : r.phase === 'write' ? btn('show', 'Show the class', 'alt') + btn('open', r.open ? 'Hide sentences' : 'Read the sentences first', 'ghost') : btn('write', 'Go back to writing', 'ghost') + btn('names', r.names ? 'Hide names' : 'Show who wrote what', 'ghost'),
      body(r) {
        const top = h => `<section class="card"><p class="gbig">${esc(r.setup.q)}</p>${h}</section>`, all = [].concat(...r.groups.map(g => g.parts));
        if (r.phase === 'wait') return top(`<p>${r.setup.parts.map(p => `<b>${esc(p.n)}</b>`).join(' · ')}</p><p><span class="gcount">${here().length}</span> ready</p>${status(here(), () => false)}<p class="msg">Make the groups when everyone is in. Anyone who comes late is put in a group.</p>`);
        const leave = (g, n) => btn('out:' + n, g.out ? 'Put it back in' : 'Leave this one out', 'ghost s');
        if (r.phase === 'show') return top('') + `<div class="gside">${r.groups.map((g, n) => g.out || !g.parts.some(p => p.t) ? '' : `<section class="card"><h2>Group ${n + 1}</h2>${G.para(r.setup.parts, g.parts.map(p => p.t), r.names && g.parts.map(p => p.t && short(p.u)))}${leave(g, n)}</section>`).join('')}</div>${r.groups.some(g => g.out) ? `<section class="card"><p class="msg">Left out: ${r.groups.map((g, n) => g.out ? `group ${n + 1} ${leave(g, n)}` : '').join(' ')}</p></section>` : ''}`;
        return top(`<p><span class="gcount">${all.filter(p => p.t).length} of ${all.length}</span> sentences are in</p>${r.open ? '' : `<p class="msg">The sentences: ${BOARD.toLowerCase()}</p>`}`) + `<div class="gside">${r.groups.map((g, n) => `<section class="card${g.out ? ' leave' : ''}"><h2>Group ${n + 1}</h2><ul class="gwho">${g.parts.map((p, i) => `<li class="${p.t ? 'done' : ''}">${p.t ? '✓ ' : ''}<b>${esc(r.setup.parts[i].n)}</b> ${esc(short(p.u))}${S.who[p.u].on ? '' : ' (not here)'}${!p.t && g.who.length > 1 ? ' ' + btn(`give:${n}.${i}`, 'Give to someone else', 'ghost s') : ''}${r.open && p.t ? `<div class="gp">${esc(p.t)}</div>` : ''}</li>`).join('')}</ul>${g.who.filter(u => !g.parts.some(p => p.u === u)).map(u => esc(short(u))).join(', ').replace(/(.+)/, '<p class="msg">Helping: $1</p>')}${r.open ? leave(g, n) : ''}</section>`).join('')}</div>`;
      },
      record(r) { const out = {}; r.groups.forEach((g, n) => g.who.forEach(u => { const s = {}; g.parts.forEach((p, i) => { if (p.u === u && p.t) s[i] = p.t; }); out[u] = { g: n, s }; })); return { setup: r.setup, rows: r.groups.some(g => g.parts.some(p => p.t)) ? out : {} }; }
    },
    /* ---------- Recall activity: cards into boxes. said: { uid: [box for each card, -1 = not placed] }. A sort's boxes hold any number of cards, the others hold one. ---------- */
    recall: {
      make: () => ({ phase: 'go', said: {} }), end: r => r.phase === 'show',
      said(r, u, v) { const s = r.setup, used = {}; if (r.phase !== 'go' || !Array.isArray(v.v)) return; const p = s.items.map((_, i) => { const x = v.v[i]; if (!Number.isInteger(x) || x < 0 || x >= s.slots.length || (s.k !== 'sort' && used[x])) return -1; used[x] = 1; return x; }); if (r.said[u] || p.some(x => x >= 0)) r.said[u] = p; },
      bot(r, u) { if (r.phase !== 'go') return; const s = r.setup, p = (r.said[u] || s.items.map(() => -1)).slice(), i = p.indexOf(-1); if (i < 0) return; const free = s.slots.map((_, k) => k).filter(k => s.k === 'sort' || p.indexOf(k) < 0); p[i] = Math.random() < .75 && free.indexOf(s.r[i]) >= 0 ? s.r[i] : rnd(free); return { v: p }; },
      act(r, a) { if (a === 'show') r.phase = 'show'; },
      pub: r => ({ phase: r.phase, t: r.title, k: r.setup.k, how: r.setup.how, slots: r.setup.slots, items: r.setup.items, r: r.phase === 'show' ? r.setup.r : null }), seat: () => null,
      buttons: r => K.quick.buttons(r), full: (r, u) => (r.said[u] || [-1]).every(x => x >= 0),
      body(r) {
        const s = r.setup, ps = Object.keys(r.said).filter(u => r.said[u].some(x => x >= 0)).map(u => ({ name: S.who[u].name, v: r.said[u] })), list = here(), qs = G.asQs(s);
        if (r.phase === 'go') return `<section class="card"><p class="gbig">${esc(r.title)}</p><p>${rich(s.how)}</p><p><span class="gcount">${list.filter(u => this.full(r, u)).length} of ${list.length}</span> have placed every card</p>${status(list, u => this.full(r, u))}<p class="msg">The cards are on their screens. The answers stay hidden until you press Show results.</p></section>`;
        return `<section class="card"><h2>${esc(r.title)}</h2>${ps.length ? `<p><span class="gcount">${(ps.reduce((a, p) => a + G.score(qs, p.v), 0) / ps.length).toFixed(1)}</span> out of ${s.items.length} is the class average</p>` : '<p class="empty">Nobody answered this one.</p>'}${r.names ? G.quizTable(qs, ps.sort((a, b) => a.name.localeCompare(b.name))) : ''}<p><b>How many put each card in the right place</b></p>${G.recallBars(s, ps)}</section>`;
      },
      record: r => ({ setup: r.setup, rows: Object.fromEntries(Object.keys(r.said).filter(u => r.said[u].some(x => x >= 0)).map(u => [u, { v: r.said[u] }])) })
    },
    /* ---------- Five quick questions. said: { uid: [picks] } ---------- */
    quick: {
      make: () => ({ phase: 'go', said: {} }), end: r => r.phase === 'show',
      said(r, u, v) { if (r.phase === 'go' && Array.isArray(v.v)) { const p = r.setup.qs.map((q, i) => Number.isInteger(v.v[i]) && v.v[i] >= 0 && v.v[i] < q.a.length ? v.v[i] : -1); if (p.some(x => x >= 0)) r.said[u] = p; } },
      bot(r, u) { if (r.phase !== 'go') return; const p = (r.said[u] || r.setup.qs.map(() => -1)).slice(), i = p.indexOf(-1); if (i >= 0) { p[i] = guess(r.setup.qs[i]); return { v: p }; } },
      act(r, a) { if (a === 'show') r.phase = 'show'; },
      pub: r => ({ phase: r.phase, qs: r.setup.qs.map(q => ({ q: q.q, a: q.a, r: r.phase === 'show' ? q.r : null })) }), seat: () => null,
      buttons: r => r.phase === 'go' ? btn('show', 'Show results', 'alt') : btn('names', r.names ? 'Hide names' : 'Show each student', 'ghost'),
      full: (r, u) => (r.said[u] || [-1]).every(x => x >= 0),
      body(r) {
        const ps = Object.keys(r.said).map(u => ({ name: S.who[u].name, v: r.said[u] })), list = here();
        if (r.phase === 'go') { const n = list.filter(u => this.full(r, u)).length; return `<section class="card"><p class="gbig">${esc(r.unitName)}</p><p><span class="gcount">${n} of ${list.length}</span> finished</p>${status(list, u => this.full(r, u))}<p class="msg">The questions are on their screens. Results stay hidden until you press Show results.</p></section>`; }
        const avg = ps.length ? ps.reduce((a, p) => a + G.score(r.setup.qs, p.v), 0) / ps.length : 0;
        return `<section class="card"><h2>${esc(r.unitName)}</h2><p><span class="gcount">${avg.toFixed(1)}</span> out of ${r.setup.qs.length} is the class average</p>${r.names ? G.quizTable(r.setup.qs, ps.sort((a, b) => a.name.localeCompare(b.name))) : ''}${G.quizBars(r.setup.qs, ps)}</section>`;
      },
      record: r => ({ setup: r.setup, rows: Object.fromEntries(Object.keys(r.said).map(u => [u, { v: r.said[u] }])) })
    },
    /* ---------- Quiz battle. i = the question, from and to = when it opened and shuts. said: { uid: { i: pick } }, pts, got: points for this question ---------- */
    battle: {
      make: () => ({ phase: 'lobby', i: 0, said: {}, pts: {}, got: {} }), end: r => r.phase === 'final',
      ask(r, now) { r.phase = 'ask'; r.from = now + 1500; r.to = r.from + r.setup.secs * 1000; r.got = {}; },
      reveal(r) { r.phase = 'answer'; },
      said(r, u, v, now) { const q = r.setup.qs[r.i], p = v.v && v.v[r.i]; if (r.phase !== 'ask' || now > r.to + 1000 || !Number.isInteger(p) || p < 0 || p >= q.a.length) return; const m = r.said[u] = r.said[u] || {}; if (r.i in m) return;
        m[r.i] = p; r.got[u] = p === q.r ? 500 + Math.round(500 * Math.min(1, Math.max(0, (r.to - now) / (r.setup.secs * 1000)))) : 0; r.pts[u] = (r.pts[u] || 0) + r.got[u]; },
      bot(r, u, now) { if (r.phase === 'ask' && now > r.from + 800 && !(r.said[u] && r.i in r.said[u])) return { v: Object.assign({}, r.said[u], { [r.i]: guess(r.setup.qs[r.i]) }) }; },
      tick(r, now) { if (r.phase === 'ask' && now > r.from && (now > r.to + 1000 || (here().length && here().every(u => r.said[u] && r.i in r.said[u])))) { this.reveal(r); return true; } },
      act(r, a, x, now) { if (a === 'begin') this.ask(r, now); if (a === 'stop') this.reveal(r); if (a === 'next') { if (r.i + 1 < r.setup.qs.length) { r.i++; this.ask(r, now); } else r.phase = 'final'; } },
      order: r => Object.keys(r.said).sort((a, b) => (r.pts[b] || 0) - (r.pts[a] || 0)),
      place(r, u) { return 1 + Object.keys(r.said).filter(x => (r.pts[x] || 0) > (r.pts[u] || 0)).length; },
      pub(r) { const q = r.setup.qs[r.i], o = { phase: r.phase, i: r.i, n: r.setup.qs.length }; return r.phase === 'ask' || r.phase === 'answer' ? Object.assign(o, { q: q.q, a: q.a, from: r.from, to: r.to, r: r.phase === 'answer' ? q.r : null }) : o; },
      seat(r, u) { return r.phase === 'answer' || r.phase === 'final' ? { i: r.i, got: r.got[u] || 0, pts: r.pts[u] || 0, place: r.said[u] ? this.place(r, u) : 0, of: Object.keys(r.said).length } : null; },
      buttons: r => ({ lobby: btn('begin', 'Start the battle', 'alt'), ask: btn('stop', 'Stop the clock', 'ghost'), answer: btn('next', r.i + 1 < r.setup.qs.length ? 'Next question' : 'Who won?', 'alt'), final: btn('names', r.names ? 'Hide names' : 'Show each student', 'ghost') })[r.phase],
      body(r) {
        const q = r.setup.qs[r.i], list = here(), top = n => `<ol class="gtop">${this.order(r).slice(0, n).map(u => `<li><b>${esc(short(u))}</b><b>${r.pts[u] || 0}</b></li>`).join('')}</ol>`;
        if (r.phase === 'lobby') return `<section class="card"><p class="gbig">${esc(r.unitName)}</p><p>${plural(r.setup.qs.length, 'question')}, ${r.setup.secs} seconds each. Quicker right answers score more. Start when everyone is in.</p><p><span class="gcount">${list.length}</span> ready</p>${status(list, () => false)}</section>`;
        if (r.phase === 'ask') return `<section class="card"><p class="msg">Question ${r.i + 1} of ${r.setup.qs.length}</p><p class="gbig">${rich(q.q)}</p><div class="gans">${q.a.map(a => `<div>${rich(a)}</div>`).join('')}</div><p><span class="gcount" data-to="${r.to}" data-from="${r.from}"></span> seconds · ${list.filter(u => r.said[u] && r.i in r.said[u]).length} of ${list.length} answered</p></section>`;
        if (r.phase === 'answer') { const c = G.tally(q.a.length, Object.values(r.said).map(m => r.i in m ? m[r.i] : -1)); return `<section class="card"><p class="msg">Question ${r.i + 1} of ${r.setup.qs.length}</p><p class="gbig">${rich(q.q)}</p>${G.bars(q.a.map((a, k) => ({ t: rich(a), n: c[k], right: k === q.r })), c.reduce((a, b) => a + b, 0))}</section><section class="card"><h2>Top five</h2>${top(5)}</section>`; }
        const o = this.order(r), w = o.filter(u => (r.pts[u] || 0) === (r.pts[o[0]] || 0)); return `<section class="card"><p class="gpickd">${o.length && r.pts[o[0]] ? esc(w.map(short).join(' and ')) + (w.length > 1 ? ' win!' : ' wins!') : 'Nobody scored.'}</p>${top(5)}</section>${r.names ? `<section class="card">${G.quizTable(r.setup.qs, o.map(u => ({ name: S.who[u].name, pts: r.pts[u], v: r.setup.qs.map((x, i) => i in r.said[u] ? r.said[u][i] : -1) })), true)}</section>` : ''}`;
      },
      record: r => ({ setup: r.setup, rows: Object.fromEntries(Object.keys(r.said).map(u => [u, { v: r.setup.qs.map((q, i) => i in r.said[u] ? r.said[u][i] : -1), pts: r.pts[u] || 0 }])) })
    },
    /* ---------- Exit ticket ---------- */
    exit: {
      make: () => ({ phase: 'go', said: {} }), end: r => Object.keys(r.said).length > 0,
      said(r, u, v) { const t = text(v.t, 1000); if (t) r.said[u] = t; },
      bot(r, u) { if (!r.said[u]) return { t: rnd(['Why the gods care so much about sacrifice.', 'I get the story, but not why it matters for the assessment.', 'All the names. Can we do a chart?', 'Nothing, it made sense today.']) }; },
      act() { }, pub: r => ({ phase: r.phase, q: r.setup.q }), seat: () => null, buttons: r => hide(r, 'answers'),
      body: r => { const us = Object.keys(r.said); return `<section class="card"><p class="gbig">${esc(r.setup.q)}</p><p><span class="gcount">${us.length} of ${Math.max(here().length, us.length)}</span> have answered</p>${status(here(), u => u in r.said)}</section><section class="card">${!r.open ? `<p class="msg">The answers: ${BOARD.toLowerCase()}</p>` : us.map(u => `<div class="gp">${esc(r.said[u])}${r.names ? `<br><b style="font:700 16px Arial">${esc(S.who[u].name)}</b>` : ''}</div>`).join('') || '<p class="empty">Nothing yet.</p>'}</section>`; },
      record: r => ({ setup: r.setup, rows: Object.fromEntries(Object.keys(r.said).map(u => [u, { t: r.said[u] }])) })
    },
    /* ---------- Quick vote. votes: one { uid: pick } for each round ---------- */
    vote: {
      make: () => ({ phase: 'open', votes: [{}] }), end: r => r.phase === 'shut',
      said(r, u, v) { const n = r.votes.length - 1, p = v.v && v.v[n]; if (r.phase === 'open' && Number.isInteger(p) && p >= 0 && p < r.setup.opts.length) r.votes[n][u] = p; },
      bot(r, u) { const n = r.votes.length - 1; if (r.phase === 'open' && !(u in r.votes[n])) return { v: { [n]: n && Math.random() < .6 ? r.votes[0][u] : Math.floor(Math.random() * r.setup.opts.length) } }; },
      act(r, a) { if (a === 'shut') r.phase = 'shut'; if (a === 'reopen') r.phase = 'open'; if (a === 'again') { r.votes.push({}); r.phase = 'open'; } },
      pub: r => ({ phase: r.phase, q: r.setup.q, opts: r.setup.opts, round: r.votes.length - 1 }), seat: () => null,
      buttons: r => (r.phase === 'open' ? btn('shut', 'Close the vote', 'alt') : btn('again', 'Vote again', 'alt') + btn('reopen', 'Keep voting', 'ghost')) + btn('names', r.names ? 'Hide names' : 'Show who voted for what', 'ghost'),
      people: r => [...new Set([].concat(...r.votes.map(Object.keys)))].map(u => ({ u, name: S.who[u].name, v: r.votes.map(m => u in m ? m[u] : null) })),
      body(r) { const n = r.votes.length - 1, last = Object.values(r.votes[n]), c = G.tally(r.setup.opts.length, last), was = n ? G.tally(r.setup.opts.length, Object.values(r.votes[0])) : null, P = this.people(r), m = G.moved(P);
        return `<section class="card"><p class="gbig">${esc(r.setup.q)}</p><div style="font-size:26px">${G.bars(r.setup.opts.map((o, i) => ({ t: esc(o), n: c[i], was: was ? was[i] : null })), last.length)}</div><p><b>${last.length} of ${Math.max(here().length, last.length)}</b> have voted${n ? ` in vote ${n + 1} · <b>${plural(m.length, 'student')}</b> changed their mind since the first vote` : ''}${r.phase === 'shut' ? ' · the vote is closed' : ''}</p>
          ${r.names ? r.setup.opts.map((o, i) => `<h3>${esc(o)}</h3><ul class="gchips">${P.filter(p => p.v[n] === i).map(p => `<li>${esc(p.name)}${n && p.v[0] != null && p.v[0] !== i ? ` (was ${esc(r.setup.opts[p.v[0]])})` : ''}</li>`).join('') || '<li class="off">Nobody</li>'}</ul>`).join('') : ''}</section>`; },
      record(r) { return { setup: Object.assign({ rounds: r.votes.length }, r.setup), rows: Object.fromEntries(this.people(r).map(p => [p.u, { v: p.v }])) }; }
    },
    /* ---------- Random picker. Nothing is saved from this one. ---------- */
    picker: {
      make: () => ({ phase: 'wait', out: {}, used: [], pick: null, groups: null, size: 3 }), end: () => true, said() { }, bot() { },
      in: r => here().filter(u => !r.out[u]),
      act(r, a, x) { const L = this.in(r);
        if (a === 'pick') { if (!L.length) return 'Nobody has joined yet.'; let left = L.filter(u => r.used.indexOf(u) < 0); if (!left.length) { r.used = []; left = L.filter(u => L.length < 2 || u !== r.pick); } r.pick = rnd(left); r.used.push(r.pick); r.groups = null; r.phase = 'pick'; r.roll = (r.roll || 0) + 1; }
        if (a === 'size') r.size = Number(x);
        if (a === 'groups') { if (L.length < 2) return 'You need at least two people to make groups.'; const n = Math.max(1, Math.floor(L.length / r.size)); r.groups = Array.from({ length: n }, () => []); G.mix(L).forEach((u, i) => r.groups[i % n].push(u)); r.phase = 'groups'; r.pick = null; }
        if (a === 'who') { if (r.out[x]) delete r.out[x]; else r.out[x] = 1; } },
      pub: r => ({ phase: r.phase }), seat(r, u) { if (r.phase === 'pick') return { you: r.pick === u }; if (r.phase === 'groups') { const i = r.groups.findIndex(g => g.indexOf(u) >= 0); return { group: i + 1, names: i < 0 ? [] : r.groups[i].filter(x => x !== u).map(short) }; } return null; },
      buttons: r => btn('pick', r.phase === 'pick' ? 'Pick another name' : 'Pick a name', 'alt') + btn('groups', 'Make groups', 'alt') + `<label>of <select data-pick="size" style="font:18px Arial;padding:7px">${[2, 3, 4, 5, 6].map(n => `<option${n === r.size ? ' selected' : ''}>${n}</option>`).join('')}</select></label>`,
      body(r) { const L = this.in(r); return (r.phase === 'pick' ? `<section class="card"><p class="gpickd" data-roll="${r.roll}">${esc(short(r.pick))}</p><p class="msg" style="text-align:center">${L.filter(u => r.used.indexOf(u) < 0).length} still to be picked before anyone gets a second turn</p></section>` : r.phase === 'groups' ? `<section class="card"><div class="ggroups">${r.groups.map((g, i) => `<section><h3>Group ${i + 1}</h3>${g.map(u => esc(short(u))).join('<br>')}</section>`).join('')}</div></section>` : '')
        + `<section class="card"><h2>${plural(L.length, 'person').replace('persons', 'people')} in the draw</h2><p class="msg">Click a name to leave them out, and again to put them back.</p><div class="gchips">${here().map(u => `<button data-do="who:${u}" class="${r.out[u] ? 'off' : ''}" aria-pressed="${!r.out[u]}">${esc(short(u))}</button>`).join('')}</div></section>`; },
      record: () => null
    }
  };
  const guess = q => Math.random() < .6 ? q.r : Math.floor(Math.random() * q.a.length);
  const k = () => K[S.run.kind];
  return {
    short, here,
    start(kind, info, setup) { S.run = Object.assign({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), kind, at: Date.now(), setup, names: false, open: false }, info, K[kind].make()); },
    said(u, v, now) { if (S.run && S.who[u] && v && v.g === S.run.id && v.v && typeof v.v === 'object') k().said(S.run, u, v.v, now); },
    act(a, x, now) { const r = S.run; if (a === 'names') { r.names = !r.names; return; } if (a === 'open') { r.open = !r.open; if (!r.open) r.names = false; return; } return k().act(r, a, x, now); },
    edit(id, i, t) { k().edit(S.run, id, i, t); },
    // The clock: true when something has changed. Pretend students do something every so often.
    tick(now) { const r = S.run; if (!r) return false; let ch = false; people().filter(u => S.who[u].pretend && Math.random() < .12).forEach(u => { const v = k().bot(r, u, now); if (v) { k().said(r, u, v, now); ch = true; } }); return (k().tick && k().tick(r, now)) || ch; },
    pub: () => S.run ? Object.assign({ g: S.run.id, kind: S.run.kind }, k().pub(S.run)) : { g: '' },
    seat(u) { const x = S.run && k().seat(S.run, u); return x ? Object.assign({ g: S.run.id }, x) : null; },
    body: () => k().body(S.run), buttons: () => k().buttons(S.run), ended: () => k().end(S.run),
    // What goes to Analytics: real students only, so never the pretend class or the teacher trying it out.
    record(teacher) {
      const r = S.run, real = u => !!S.who[u] && !S.who[u].pretend && S.who[u].email.toLowerCase() !== teacher.toLowerCase(), x = K[r.kind].record(r, real); if (!x) return null;
      return { id: r.id, gadget: r.kind, year: r.year, unit: r.unit, title: r.title, time: r.at, setup: x.setup, rows: Object.keys(x.rows).filter(real).map(u => ({ email: S.who[u].email, name: S.who[u].name, result: x.rows[u] })) };
    }
  };
};
