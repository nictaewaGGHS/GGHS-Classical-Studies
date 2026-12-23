/* Gadgets: what the teacher's screen (host.js), the students' screen (join.js), the teacher page and Analytics all share.
     Gadgets.LIST            the six gadgets, in order
     Gadgets.quizUnits(y)    the units of a year with quiz questions, and Gadgets.questions(unit id) to load them
     Gadgets.results(x)      one saved gadget as HTML, for Analytics (x = the server's 'gadgets' answer for one id)
   Names of students and everything they type go through esc(); quiz questions go through rich(), which lets only <i> through. */
window.Gadgets = (() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = s => esc(String(s == null ? '' : s).replace(/&amp;/g, '&')).replace(/&lt;(\/?)i&gt;/g, '<$1i>');
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  const LIST = [
    { id: 'swap', name: 'Swap and comment', about: 'Students write a paragraph, and each one gets somebody else’s with no name on it. You check the comments before they go back.' },
    { id: 'quick', name: 'Five quick questions', about: 'A starter from any unit’s quiz questions. Everyone works at their own pace, then you show the results.' },
    { id: 'battle', name: 'Quiz battle', about: 'The same questions as a live race. Quicker right answers score more, and the top five go on the board.' },
    { id: 'exit', name: 'Exit ticket', about: 'One question at the end of class, such as “What’s still confusing?”' },
    { id: 'vote', name: 'Quick vote', about: 'The bars move as they vote. Vote again after the debate to see who changed their mind.' },
    { id: 'picker', name: 'Random picker', about: 'Picks a name or makes groups from whoever has joined.' }
  ];
  const kind = id => LIST.find(k => k.id === id);
  const units = y => [].concat(...window.COURSES[y].units.map(u => u.options ? u.options.map(o => ({ id: u.id + '-' + o.id, name: u.name + ': ' + o.name, quiz: !!o.practice })) : [{ id: u.id, name: u.name, quiz: !!u.practice }]));
  const quizUnits = y => units(y).filter(u => u.quiz);
  const cache = {};
  // [{ name, qs: [{ id, q, a: [right, wrong, ...] }] }]: the topics of a unit's badge quizzes (units/<id>/quizzes.json)
  const questions = id => cache[id] = cache[id] || fetch(new URL('../units/' + id + '/quizzes.json', ME)).then(r => { if (!r.ok) throw new Error('no quizzes'); return r.json(); }).then(T => T.filter(t => t.qs.length)).catch(e => { delete cache[id]; throw e; });
  const ME = document.currentScript.src;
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
  // Everyone who voted in the first round and the last one, and changed.
  const moved = people => people.filter(p => { const v = p.v || [], a = v[0], b = v[v.length - 1]; return v.length > 1 && a != null && b != null && a !== b; });
  const LABELS = ['First strength', 'Second strength', 'One next step'];
  const comments = c => `<dl class="gc">${LABELS.map((l, i) => `<dt>${l}</dt><dd>${c[i] ? esc(c[i]) : '<span class="msg">Left blank</span>'}</dd>`).join('')}</dl>`;

  function results(x) {
    const S = x.setup || {}, P = x.rows.map(r => Object.assign({ name: r.name || r.email }, r.result)).sort((a, b) => String(a.name).localeCompare(b.name));
    if (x.gadget === 'quick' || x.gadget === 'battle') return quizTable(S.qs, x.gadget === 'battle' ? P.slice().sort((a, b) => (b.pts || 0) - (a.pts || 0)) : P, x.gadget === 'battle') + quizBars(S.qs, P);
    if (x.gadget === 'vote') { const last = S.rounds - 1, c = tally(S.opts.length, P.map(p => p.v[last])), was = last ? tally(S.opts.length, P.map(p => p.v[0])) : null, m = moved(P), opt = i => i == null ? 'no vote' : esc(S.opts[i]);
      return bars(S.opts.map((o, i) => ({ t: esc(o), n: c[i], was: was ? was[i] : null })), P.length) + (was ? `<p><b>${plural(m.length, 'student')}</b> changed their mind${m.length ? ': ' + m.map(p => `${esc(p.name)} (${opt(p.v[0])} to ${opt(p.v[last])})`).join(', ') : ''}.</p>` : '')
        + `<div style="overflow-x:auto"><table class="gtab"><tr><th>Student</th>${Array.from({ length: S.rounds }, (_, i) => `<th>${S.rounds > 1 ? 'Vote ' + (i + 1) : 'Vote'}</th>`).join('')}</tr>${P.map(p => `<tr><td>${esc(p.name)}</td>${Array.from({ length: S.rounds }, (_, i) => `<td>${opt(p.v[i])}</td>`).join('')}</tr>`).join('')}</table></div>`; }
    if (x.gadget === 'exit') return P.map(p => `<div class="an-q">${esc(p.t)}<small>${esc(p.name)}</small></div>`).join('');
    if (x.gadget === 'swap') return (S.crit && S.crit.length ? `<p><b>Criteria:</b> ${S.crit.map(esc).join(' · ')}</p>` : '') + P.map(p => `<details class="an-st"><summary><b>${esc(p.name)}</b> <span>· ${!p.t ? 'wrote comments, but no paragraph' : p.c ? `comments by ${esc(p.by)}${p.back ? '' : ', not sent back'}` : 'no comments'}</span></summary>${p.t ? `<div class="gp">${esc(p.t)}</div>` : ''}${p.c ? comments(p.c) : ''}</details>`).join('');
    return '';
  }
  const RESCSS = `.gbars{display:grid;gap:8px;margin:8px 0}.gbar{display:grid;grid-template-columns:minmax(120px,2fr) 3fr 40px auto;gap:12px;align-items:center}.gbar .gm{height:26px;background:#ecdcc4;border-radius:4px;overflow:hidden}.gbar .gm i{display:block;height:100%;background:#a8521f;border-radius:0 4px 4px 0;transition:width .4s}.gbar.ok .gm i{background:#3d7a35}.gbar .gr{color:#2d6b30;font-size:.85em;white-space:nowrap}.gbar .gn{text-align:right}.gbar .gw{color:#5a4636;font-size:.85em;white-space:nowrap}
    .gq{margin:18px 0;padding-top:12px;border-top:1px solid #e3d6c2}.gq h3{margin:0 0 6px}.gtab td.y{color:#2d6b30;font-weight:700}.gtab td.n{color:#b5332a;font-weight:700}.gp{white-space:pre-wrap;overflow-wrap:anywhere;font:19px/1.6 Georgia,serif;background:#fff;border:1px solid #e3d6c2;border-radius:10px;padding:12px 16px;margin:8px 0}.gc{margin:8px 0 14px}.gc dt{font-weight:700;font-size:16px;margin-top:8px}.gc dd{margin:2px 0 0;white-space:pre-wrap;overflow-wrap:anywhere}
    @media(max-width:640px){.gbar{grid-template-columns:1fr 34px}.gbar .gt{grid-column:1/-1}.gbar .gw{grid-column:1/-1}}@media(prefers-reduced-motion:reduce){.gbar .gm i{transition:none}}`;
  // ZEUS42: a name and two digits, with no 0 or 1 to mix up with O and I. Olympian Wars codes are five letters, so they can't be confused.
  const WORDS = 'ZEUS HERA ARES APOLLO HADES HERMES ATHENA ARTEMIS HELEN HECTOR JASON MEDEA CIRCE MEDUSA CHIRON PANDORA SATURN JUNO MARS VENUS VESTA DIANA JUPITER NIKE EROS IRIS ATLAS THOR ODIN LOKI'.split(' ');
  const newCode = () => WORDS[Math.floor(Math.random() * WORDS.length)] + (2 + Math.floor(Math.random() * 8)) + (2 + Math.floor(Math.random() * 8));
  return { esc, rich, plural, LIST, kind, units, quizUnits, questions, mix, bars, tally, score, quizBars, quizTable, moved, LABELS, comments, results, RESCSS, newCode };
})();
