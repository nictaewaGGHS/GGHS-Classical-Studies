/* Gadgets: what the teacher's screen (host.js), the students' screen (join.js), the teacher page and Analytics all share.
     Gadgets.LIST            the gadgets, in order
     Gadgets.quizUnits(y)    the units of a year with quiz questions, and Gadgets.questions(unit id) to load them
     Gadgets.recall(unit id) the ready-made recall activities for a unit: the list that the teacher picks from
     Gadgets.results(x)      one saved gadget as HTML, for Analytics (x = the server's 'gadgets' answer for one id)
   Names of students and everything they type go through esc(); quiz questions go through rich(), which lets only <i> through. */
window.Gadgets = (() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = s => esc(String(s == null ? '' : s).replace(/&amp;/g, '&')).replace(/&lt;(\/?)i&gt;/g, '<$1i>');
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  const LIST = [
    { id: 'swap', name: 'Swap and comment', about: 'Students write a paragraph, and each one gets somebody else’s with no name on it. You check the comments before they go back.' },
    { id: 'para', name: 'Build a paragraph', about: 'Exam practice in groups of four. Each student writes one sentence (point, evidence, explain or link), then the class reads the paragraphs side by side.' },
    { id: 'recall', name: 'Recall activity', about: 'Drag and drop. Pick a ready-made one from the list: sort, put in order, match, key words or quiz questions.' },
    { id: 'quick', name: 'Five quick questions', about: 'A starter from any unit’s quiz questions. Everyone works at their own pace, then you show the results.' },
    { id: 'battle', name: 'Quiz battle', about: 'The same questions as a live race. Quicker right answers score more, and the top five go on the board.' },
    { id: 'exit', name: 'Exit ticket', about: 'One question at the end of class, such as “What’s still confusing?”' },
    { id: 'vote', name: 'Quick vote', about: 'The bars move as they vote. Vote again after the debate to see who changed their mind.' },
    { id: 'picker', name: 'Random picker', about: 'Picks a name or makes groups from whoever has joined.' }
  ];
  const kind = id => LIST.find(k => k.id === id);
  const units = y => [].concat(...window.COURSES[y].units.map(u => u.options ? u.options.map(o => ({ id: u.id + '-' + o.id, name: u.name + ': ' + o.name, quiz: !!o.practice })) : [{ id: u.id, name: u.name, quiz: !!u.practice }]));
  const quizUnits = y => units(y).filter(u => u.quiz);
  const ME = document.currentScript.src, cache = {};
  // [{ name, qs: [{ id, q, a: [right, wrong, ...] }] }]: the topics of a unit's badge quizzes (units/<id>/quizzes.json)
  const questions = id => cache[id] = cache[id] || fetch(new URL('../units/' + id + '/quizzes.json', ME)).then(r => { if (!r.ok) throw new Error('no quizzes'); return r.json(); }).then(T => T.filter(t => t.qs.length)).catch(e => { delete cache[id]; throw e; });
  // The recall activities for a unit, in groups for the list: [{ name, list: [{ t: title, make: () => a set-up }] }]. A set-up is what run.js needs:
  // { k: sort, order or match, how: what to do, slots: [names of the boxes], items: [cards], r: [the right box for each card] }
  const load = f => fetch(new URL(f, ME)).then(r => { if (!r.ok) throw new Error('not found'); return r.json(); }), ITAL = s => String(s).replace(/_([^_]+)_/g, '<i>$1</i>');
  const deal = (k, how, slots, items) => { const o = mix(items); return { k, how, slots: slots.map(ITAL), items: o.map(x => ITAL(x[0])), r: o.map(x => x[1]) }; };
  function pairs(P, how) {   // the shorter side goes on the cards
    const len = i => P.reduce((n, p) => n + p[i].length, 0), c = len(0) <= len(1) ? 0 : 1, o = mix(P); return deal('match', how, o.map(p => p[1 - c]), o.map((p, i) => [p[c], i]));
  }
  const ready = a => a.k === 'sort' ? deal('sort', a.how, a.boxes, a.items) : a.k === 'order' ? deal('order', a.how, a.items.map((x, i) => String(i + 1)), a.items.map((x, i) => [x, i])) : pairs(a.items, a.how);
  // n pairs at random, with no two the same on either side
  const some = (P, n) => { const a = new Set(), b = new Set(); return mix(P).filter(p => !a.has(p[0].toLowerCase()) && !b.has(p[1].toLowerCase()) && a.add(p[0].toLowerCase()) && b.add(p[1].toLowerCase())).slice(0, n); };
  async function recall(id) {
    const [A, T, K] = await Promise.all([load('activities.json'), questions(id).catch(() => []), load('../units/' + id + '/search.json').then(x => x.keys, () => [])]), WHAT = { sort: 'Sort', order: 'Put in order', match: 'Match' };
    const own = b => (A[id] || []).filter(a => a.b === b).map(a => ({ t: WHAT[a.k] + ': ' + a.t.replace(/_/g, ''), title: a.t.replace(/_/g, ''), make: () => ready(a) }));
    return [{ name: 'From the booklet', list: own('booklet') }, { name: 'New, for you to check', list: own('new') },
      { name: 'Key words', list: K.length < 6 ? [] : [6, 8, 10].filter(n => n <= K.length).map(n => ({ t: `${n} key words, picked at random`, title: 'Key words', fresh: true, make: () => pairs(some(K.map(k => [k.w[0], k.m]), n), 'Match each key word to its meaning.') })) },
      { name: 'Quiz questions and answers', list: T.map(t => ({ t: t.name, title: t.name, fresh: true, make: () => pairs(some(t.qs.map(q => [q.a[0], q.q]), 6), 'Match each answer to its question.') })) }].filter(g => g.list.length);
  }
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };

  // Bars: rows = [{ t: HTML label, n, was: an earlier number to compare with, right: true for the right answer }]
  function bars(rows, of) {
    return `<div class="gbars">${rows.map(r => `<div class="gbar${r.right ? ' ok' : ''}"><span class="gt">${r.t}${r.right ? ' <b class="gr">✓ Right answer</b>' : ''}</span><span class="gm"><i style="width:${of ? r.n / of * 100 : 0}%"></i></span><b class="gn">${r.n}</b>${r.was == null ? '' : `<span class="gw">was ${r.was}</span>`}</div>`).join('')}</div>`;
  }
  const tally = (n, picks) => { const c = Array(n).fill(0); picks.forEach(p => { if (p >= 0 && p < n) c[p]++; }); return c; };
  const score = (qs, v) => qs.filter((q, i) => (v || [])[i] === q.r).length;
  // Each question with its bars. people = [{ name, v: [picks] }]
  const quizBars = (qs, people) => qs.map((q, i) => { const c = tally(q.a.length, people.map(p => (p.v || [])[i])), all = c.reduce((a, b) => a + b, 0);
    return `<div class="gq"><h3>${i + 1}. ${rich(q.q)}</h3>${bars(q.a.map((a, k) => ({ t: rich(a), n: c[k], right: k === q.r })), all)}<p class="msg">${all ? `${c[q.r]} of ${all} got it right.` : 'Nobody answered this one.'}</p></div>`; }).join('');
  const quizTable = (qs, people, pts) => `<div style="overflow-x:auto"><table class="gtab"><tr><th>Student</th>${qs.map((q, i) => `<th>${i + 1}</th>`).join('')}<th>Right</th>${pts ? '<th>Points</th>' : ''}</tr>${people.map(p => `<tr><td>${esc(p.name)}</td>${qs.map((q, i) => { const x = (p.v || [])[i]; return `<td class="${x == null || x < 0 ? '' : x === q.r ? 'y' : 'n'}">${x == null || x < 0 ? '–' : x === q.r ? '✓' : '✗'}</td>`; }).join('')}<td><b>${score(qs, p.v)} / ${qs.length}</b></td>${pts ? `<td>${p.pts || 0}</td>` : ''}</tr>`).join('')}</table></div>`;
  // A recall activity: each card, where it goes, how many got it right, and the wrong box picked most
  const recallBars = (S, people) => bars(S.items.map((t, i) => { const c = tally(S.slots.length, people.map(p => (p.v || [])[i])), w = c.map((n, k) => [k === S.r[i] ? 0 : n, k]).sort((a, b) => b[0] - a[0])[0];
    return { t: `<b>${rich(t)}</b><br><small>${S.k === 'order' ? 'Number ' : ''}${rich(S.slots[S.r[i]])}${w[0] > 1 ? `<br>${w[0]} put it ${S.k === 'order' ? 'at number ' : S.k === 'sort' ? 'in ' : 'with '}“${rich(S.slots[w[1]])}”` : ''}</small>`, n: c[S.r[i]] }; }), people.length);
  const asQs = S => S.r.map(r => ({ r }));   // so that score() and quizTable() can read a recall activity
  // A group's paragraph: parts = [{ n: name }], t = the sentences, by = who wrote each (left out for the class)
  const para = (parts, t, by) => `<div class="gpara">${parts.map((p, i) => `<p><b>${esc(p.n)}</b>${t[i] ? esc(t[i]) : '<span class="msg">Nothing yet</span>'}${by && by[i] ? ` <small>(${esc(by[i])})</small>` : ''}</p>`).join('')}</div>`;
  // Everyone who voted in the first round and the last one, and changed.
  const moved = people => people.filter(p => { const v = p.v || [], a = v[0], b = v[v.length - 1]; return v.length > 1 && a != null && b != null && a !== b; });
  const LABELS = ['First strength', 'Second strength', 'One next step'];
  const comments = c => `<dl class="gc">${LABELS.map((l, i) => `<dt>${l}</dt><dd>${c[i] ? esc(c[i]) : '<span class="msg">Left blank</span>'}</dd>`).join('')}</dl>`;

  function results(x) {
    const S = x.setup || {}, P = x.rows.map(r => Object.assign({ name: r.name || r.email }, r.result)).sort((a, b) => String(a.name).localeCompare(b.name));
    if (x.gadget === 'quick' || x.gadget === 'battle') return quizTable(S.qs, x.gadget === 'battle' ? P.slice().sort((a, b) => (b.pts || 0) - (a.pts || 0)) : P, x.gadget === 'battle') + quizBars(S.qs, P);
    if (x.gadget === 'recall') return `<p>${P.length ? `Class average: <b>${(P.reduce((n, p) => n + score(asQs(S), p.v), 0) / P.length).toFixed(1)}</b> out of ${S.items.length}. How many put each card in the right place:` : ''}</p>` + recallBars(S, P) + `<p><b>Each student</b> <span class="msg">(the numbers are the cards above, from the top)</span></p>` + quizTable(asQs(S), P);
    if (x.gadget === 'para') return `<p class="gp">${esc(S.q)}</p>` + [...new Set(P.map(p => p.g))].sort((a, b) => a - b).map(g => { const M = P.filter(p => p.g === g), w = S.parts.map((_, i) => M.find(p => p.s && p.s[i])); return `<h3>Group ${g + 1}</h3><p class="msg">${M.map(p => esc(p.name)).join(', ')}</p>${para(S.parts, w.map((p, i) => p && p.s[i]), w.map(p => p && p.name))}`; }).join('');
    if (x.gadget === 'vote') { const last = S.rounds - 1, c = tally(S.opts.length, P.map(p => p.v[last])), was = last ? tally(S.opts.length, P.map(p => p.v[0])) : null, m = moved(P), opt = i => i == null ? 'no vote' : esc(S.opts[i]);
      return bars(S.opts.map((o, i) => ({ t: esc(o), n: c[i], was: was ? was[i] : null })), P.length) + (was ? `<p><b>${plural(m.length, 'student')}</b> changed their mind${m.length ? ': ' + m.map(p => `${esc(p.name)} (${opt(p.v[0])} to ${opt(p.v[last])})`).join(', ') : ''}.</p>` : '')
        + `<div style="overflow-x:auto"><table class="gtab"><tr><th>Student</th>${Array.from({ length: S.rounds }, (_, i) => `<th>${S.rounds > 1 ? 'Vote ' + (i + 1) : 'Vote'}</th>`).join('')}</tr>${P.map(p => `<tr><td>${esc(p.name)}</td>${Array.from({ length: S.rounds }, (_, i) => `<td>${opt(p.v[i])}</td>`).join('')}</tr>`).join('')}</table></div>`; }
    if (x.gadget === 'exit') return P.map(p => `<div class="an-q">${esc(p.t)}<small>${esc(p.name)}</small></div>`).join('');
    if (x.gadget === 'swap') return (S.crit && S.crit.length ? `<p><b>Criteria:</b> ${S.crit.map(esc).join(' · ')}</p>` : '') + P.map(p => `<details class="an-st"><summary><b>${esc(p.name)}</b> <span>· ${!p.t ? 'wrote comments, but no paragraph' : p.c ? `comments by ${esc(p.by)}${p.back ? '' : ', not sent back'}` : 'no comments'}</span></summary>${p.t ? `<div class="gp">${esc(p.t)}</div>` : ''}${p.c ? comments(p.c) : ''}</details>`).join('');
    return '';
  }
  const RESCSS = `.gbars{display:grid;gap:8px;margin:8px 0}.gbar{display:grid;grid-template-columns:minmax(120px,2fr) 3fr 40px auto;gap:12px;align-items:center}.gbar .gm{height:26px;background:#ecdcc4;border-radius:4px;overflow:hidden}.gbar .gm i{display:block;height:100%;background:#a8521f;border-radius:0 4px 4px 0;transition:width .4s}.gbar.ok .gm i{background:#3d7a35}.gbar .gr{color:#2d6b30;font-size:.85em;white-space:nowrap}.gbar .gn{text-align:right}.gbar .gw{color:#5a4636;font-size:.85em;white-space:nowrap}
    .gpara{background:#fff;border:1px solid #e3d6c2;border-radius:10px;padding:8px 16px;margin:8px 0}.gpara p{margin:8px 0;font:19px/1.55 Georgia,serif;overflow-wrap:anywhere}.gpara p>b{display:block;font:700 15px Arial,sans-serif;color:#8a4a1a}.gpara small{font:15px Arial,sans-serif;color:#5a4636}
    .gq{margin:18px 0;padding-top:12px;border-top:1px solid #e3d6c2}.gq h3{margin:0 0 6px}.gtab td.y{color:#2d6b30;font-weight:700}.gtab td.n{color:#b5332a;font-weight:700}.gp{white-space:pre-wrap;overflow-wrap:anywhere;font:19px/1.6 Georgia,serif;background:#fff;border:1px solid #e3d6c2;border-radius:10px;padding:12px 16px;margin:8px 0}.gc{margin:8px 0 14px}.gc dt{font-weight:700;font-size:16px;margin-top:8px}.gc dd{margin:2px 0 0;white-space:pre-wrap;overflow-wrap:anywhere}
    @media(max-width:640px){.gbar{grid-template-columns:1fr 34px}.gbar .gt{grid-column:1/-1}.gbar .gw{grid-column:1/-1}}@media(prefers-reduced-motion:reduce){.gbar .gm i{transition:none}}`;
  // ZEUS42: a name and two digits, with no 0 or 1 to mix up with O and I. Olympian Wars codes are five letters, so they can't be confused.
  const WORDS = 'ZEUS HERA ARES APOLLO HADES HERMES ATHENA ARTEMIS HELEN HECTOR JASON MEDEA CIRCE MEDUSA CHIRON PANDORA SATURN JUNO MARS VENUS VESTA DIANA JUPITER NIKE EROS IRIS ATLAS THOR ODIN LOKI'.split(' ');
  const newCode = () => WORDS[Math.floor(Math.random() * WORDS.length)] + (2 + Math.floor(Math.random() * 8)) + (2 + Math.floor(Math.random() * 8));
  return { esc, rich, plural, LIST, kind, units, quizUnits, questions, recall, mix, bars, tally, score, quizBars, recallBars, asQs, para, quizTable, moved, LABELS, comments, results, RESCSS, newCode };
})();
