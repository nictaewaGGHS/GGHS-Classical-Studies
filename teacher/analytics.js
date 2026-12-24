/* Teacher page: the Analytics tab. Six views:
     Who needs a hand     who is behind where the class is up to (the Booklet tracker), and who has gone quiet
     Section by section   how many students sent each section, questions left blank, tick-list points not ticked
     Topic quizzes        how each badge quiz is going, the questions most often missed, and who is stuck (units/topic-quiz.js)
     Gadgets              the results of each gadget run in class (../gadgets/), from the server's 'gadgets' action
     To mark              work with no mark or comment yet, and students who have had no feedback
     End of unit          the class's End of unit answers (units/end-of-unit.js)
   All but Gadgets and End of unit use only what the teacher page has already loaded, so they need nothing new from the server.
   Topic quizzes are the only quiz scores here. The practice quiz on each booklet page is never sent (students are told so).
   Students' answers live only on the server ('Reflections' and 'Unit reviews' in the Sheet). When a student hides their name on the
   unit review, the server sends no name and no email. The made-up class is written here and is never saved. */
window.AnalyticsTools = ({ out, esc, when, course, subs, here, data, track, sampleClass, open }) => {
  const RATE = ['Not yet', 'A bit', 'Mostly', 'Very sure'];
  const HELPED = { booklet: 'The booklet', talk: 'Talking in class', quiz: 'Practice quizzes', games: 'The games', videos: 'Videos' };
  const CSS = `.an-lg{display:flex;gap:6px 18px;flex-wrap:wrap;font-size:16px;margin:10px 0}.an-lg i{display:inline-block;width:16px;height:16px;border-radius:4px;margin-right:7px;vertical-align:-2px}
    .an-r{display:grid;grid-template-columns:210px 1fr;gap:12px;align-items:center;margin:8px 0;font-size:17px}.an-b{display:flex;gap:2px;height:30px}
    .an-b span{display:grid;place-items:center;min-width:24px;font:700 15px Arial;border-radius:4px}.an-l1{background:#dba672;color:#140e0b}.an-l2{background:#bd6f35;color:#140e0b}.an-l3{background:#8c451b;color:#fff}.an-l4{background:#4a220d;color:#fff}
    .an-h{display:flex;align-items:center;gap:10px}.an-h i{display:block;height:20px;border-radius:0 4px 4px 0;background:#a8521f}
    .an-q{margin:8px 0;padding:10px 14px;background:#fff;border:1px solid #e3d6c2;border-radius:10px;white-space:pre-line}.an-q small{display:block;color:#5a4636;font-size:15px;margin-top:2px}
    .an-st{border-top:1px solid #d9c9b0}.an-st summary{cursor:pointer;padding:12px 0;font-size:18px}.an-st summary span{color:#5a4636;font-size:16px}.an-st dl{margin:0 0 16px}.an-st dt{font-weight:700;font-size:16px;margin-top:10px}.an-st dd{margin:2px 0 0;white-space:pre-line}
    .an-m{display:block;height:14px;border-radius:0 4px 4px 0;background:#ecdcc4;overflow:hidden}.an-m i{display:block;height:100%;background:#a8521f;border-radius:0 4px 4px 0}
    .an-s summary{display:grid;grid-template-columns:20px 170px 150px 120px 1fr;gap:12px;align-items:center;list-style:none}.an-s summary::-webkit-details-marker{display:none}.an-s summary::before{content:'▸';color:#8a4a1a}.an-s[open] summary::before{content:'▾'}
    .an-s summary .why{color:#140e0b;font-size:16px}.an-s ul{margin:0 0 14px 32px;padding-left:18px;font-size:17px}
    .an-sec{display:grid;grid-template-columns:300px 1fr 90px;gap:12px;align-items:center;margin:7px 0;font-size:16px}.an-line{border-top:3px solid #140e0b;margin:12px 0;padding-top:4px;font:700 15px Arial}
    .an-t td:last-child{text-align:right}.an-t td{vertical-align:middle}
    @media(max-width:700px){.an-r,.an-sec{grid-template-columns:1fr;gap:3px}.an-s summary{grid-template-columns:20px 1fr}.an-s summary>*{grid-column:2}.an-s summary::before{grid-column:1;grid-row:1}}`;
  const VIEWS = { help: 'Who needs a hand', sections: 'Section by section', quiz: 'Topic quizzes', gadgets: 'Gadgets', mark: 'To mark', end: 'End of unit' };
  let view = 'help';
  const nav = () => `<div class="tabs sm" id="an-views">${Object.keys(VIEWS).map(k => `<button data-av="${k}" aria-selected="${k === view}">${VIEWS[k]}</button>`).join('')}</div>`;
  let unitId = '', got = {}, err = {}, sample = null, seq = 0;   // sample: null = until real answers arrive, then true or false once chosen

  // ---- Made-up class, written for the look of the page. Section ratings run in booklet order.
  function made(u) {
    const S = [
      ['Ariadne', '44334343', 'My answers on the last part. I used three sources and explained each one.', 'You said to add evidence. I went back and added a source.', 'Send each section the week we do it, not all at the end.'],
      ['Atalanta', '43323221', 'Learning all the names.', 'I was told to explain more. I tried, but I still run out of time.', 'Ask for help sooner when I’m lost.'],
      ['Cassandra', '44444344', 'Spotting what the source left out.', 'You said to say why the source matters, so I now end each answer with that.', 'Read the whole question before I start.'],
      ['Daphne', '33212121', 'I finished it.', 'I didn’t look at my feedback until today.', 'Check My work every Monday.'],
      ['Electra', '43433232', 'My assessment paragraph on my best source.', 'You said my quote was too long, so I cut it to the important words.', 'Practise with the quizzes before we write.'],
      ['Hermione', '44444444', 'Everything, but mostly my sources.', 'You said to write less. I am working on it.', 'Write shorter answers.'],
      ['Ismene', '32222121', 'Asking a question in class.', '', 'Do the reading before class.'],
      ['Phaedra', '43333222', 'Getting full marks on a quiz.', 'You told me to name the source. I do that every time now.', 'Use the key words in my answers.']];
    const V = [
      ['', ['talk', 'games'], 'There were so many people and I lost track of who was who.', 'A one-page chart of the people.'],
      ['Hermione Sample', ['booklet', 'quiz'], 'Nothing really.', 'More sources to read.'],
      ['', ['videos', 'quiz', 'talk'], 'The last two weeks felt rushed.', 'Start the assessment earlier.'],
      ['Ariadne Sample', ['booklet', 'talk'], 'The middle has a lot of new words at once.', 'Do the key words first.'],
      ['Phaedra Sample', ['games'], 'Long readings on a Friday.', 'Quizzes on Fridays.'],
      ['', ['talk', 'videos'], 'I got lost halfway and was too shy to ask.', 'A way to ask questions without putting my hand up.'],
      ['Electra Sample', ['quiz', 'talk'], '', 'More time on the sources.']];
    return { reflections: S.map((x, i) => ({ name: x[0] + ' Sample', sent: Math.max(3, u.pages.length - i % 5), sure: Object.fromEntries(secs[u.id].map((p, k) => [p.id, Number(x[1][k % 8])])), proud: x[2], feedback: x[3], goal: x[4] })),
      reviews: V.map(x => ({ name: x[0], helped: x[1], dragged: x[2], change: x[3], hide: !x[0] })) };
  }
  // Every unit with an End of unit page, and every Ideologies topic with one. secs = what students rate on that page (end/secs.json).
  const units = () => [].concat(...course().units.map(u => (u.endpage ? [u] : []).concat((u.options || []).filter(o => o.endpage).map(o => Object.assign({}, o, { id: u.id + '-' + o.id, name: u.name + ': ' + o.name })))));
  const secs = {};
  async function fetchIt(u) {
    const n = ++seq;
    if (!secs[u.id]) try { secs[u.id] = await fetch('../' + endUrl(u) + 'secs.json?v=' + Date.now()).then(r => { if (!r.ok) throw 0; return r.json(); }); } catch (e) { err[u.id] = 'Couldn’t load this unit’s sections. Refresh the page to try again.'; }
    if (n === seq && here()) draw();
    try { const j = await SP.call('endclass', { unit: u.id }); got[u.id] = j; if (secs[u.id]) err[u.id] = ''; }
    catch (e) { err[u.id] = e.message === 'Unknown action.' ? 'The answers server needs its update before the class’s answers can show.' : e.message; }
    if (n === seq && here()) draw();
  }
  function drawEnd() {
    const us = units(), C = course(), top = `<style>${CSS}</style>${nav()}<section class="card"><h2>${esc(C.year)} analytics</h2>`;
    if (!us.length) { out.innerHTML = top + `<p>No ${esc(C.year)} unit has an End of unit page yet. The first one is on Roman Religion, in Year 11.</p></section>`; return; }
    const u = us.find(x => x.id === unitId) || us[0], real = got[u.id], any = !!real && real.reflections.length + real.reviews.length > 0;
    const demo = sample === null ? !any : sample, P = secs[u.id], d = !P ? null : demo ? made(u) : real;
    const R = d ? d.reflections.filter(x => !x.test) : [], V = d ? d.reviews.filter(x => !x.test) : [], tests = d ? d.reflections.concat(d.reviews).filter(x => x.test).length : 0;
    const sentN = x => demo ? x.sent : askPages(u).filter(p => subs().some(s => String(s.email).toLowerCase() === x.email && s.page === p.id)).length;
    let h = top + `<h3>End of unit: ${esc(u.name)}</h3>
      ${us.length > 1 ? `<div class="row">${us.map(x => `<button class="btn ${x === u ? 'alt' : 'ghost'} s" data-unit="${x.id}">${esc(x.name)}</button>`).join('')}</div>` : ''}
      <p>${d ? `<b>${R.length}</b> reflection${R.length === 1 ? '' : 's'} and <b>${V.length}</b> unit review${V.length === 1 ? '' : 's'} sent.` : esc(err[u.id] || 'Loading…')} <a href="../${esc(endUrl(u))}" target="_blank">Open the students’ page</a></p>
      ${tests ? '<p class="msg">Answers you sent yourself are shown below as a test and aren’t counted.</p>' : ''}
      ${demo ? `<div class="card sample" style="margin-bottom:0"><b>Made-up class.</b> These students and answers are invented so you can see how the page looks. Nothing here is saved.${err[u.id] ? '<br>' + esc(err[u.id]) : real && !any ? '<br>No real answers have been sent yet.' : ''}</div>` : ''}
      <div class="row"><button class="btn ghost s" id="an-sw">${demo ? 'Show my real class' : 'Show the made-up class'}</button></div></section>`;
    if (d) {
      const quote = (x, t) => `<div class="an-q">${esc(t)}<small>${x.test ? 'You (test)' : x.hide ? 'Name hidden by the student' : esc(x.name)}</small></div>`;
      const said = f => d.reviews.filter(x => x[f]).map(x => quote(x, x[f])).join('') || '<p class="msg">Nothing written yet.</p>';
      h += `<section class="card"><h2>How sure the class feels</h2><p class="msg">Each bar is one ${P[0].part ? 'part of the unit' : 'section'}. The numbers are how many students tapped each answer.</p>
        <div class="an-lg">${RATE.map((t, i) => `<span><i class="an-l${i + 1}"></i>${t}</span>`).join('')}</div>
        ${P.map(p => { const c = [1, 2, 3, 4].map(n => R.filter(x => x.sure[p.id] === n).length), all = c.reduce((a, b) => a + b, 0);
          return `<div class="an-r"><span>${esc(p.name)}${p.part ? `<br><small>${esc(p.short)}</small>` : ''}</span>${all ? `<div class="an-b">${c.map((n, i) => n ? `<span class="an-l${i + 1}" style="flex:${n} 1 0" title="${RATE[i]}: ${n} of ${all}">${n}</span>` : '').join('')}</div>` : '<span class="msg">No taps yet</span>'}</div>`; }).join('')}</section>
      <section class="card"><h2>What they thought of the unit</h2><h3>What helped most</h3>
        ${Object.keys(HELPED).map(k => ({ k, n: V.filter(x => x.helped.indexOf(k) >= 0).length })).sort((a, b) => b.n - a.n).map(x => `<div class="an-r"><span>${HELPED[x.k]}</span><div class="an-h"><i style="width:${V.length ? x.n / V.length * 85 : 0}%"></i><b>${x.n}</b></div></div>`).join('')}
        <h3>What dragged, or lost them</h3>${said('dragged')}<h3>One thing to change for next year</h3>${said('change')}</section>
      <section class="card"><h2>Each student’s reflection</h2><p class="msg">Click a name to read it. Students know you can see their name here.</p>
        ${d.reflections.slice().sort((a, b) => a.name.localeCompare(b.name)).map(x => { const low = P.filter(p => x.sure[p.id] && x.sure[p.id] < 3);
          return `<details class="an-st"><summary><b>${esc(x.name)}</b>${x.test ? ' (you, test)' : ''} <span>· ${sentN(x)} of ${askPages(u).length} sections sent${low.length ? ' · less sure about ' + low.map(p => esc(p.part ? p.name : p.short)).join(', ') : ''}</span></summary><dl>
            <dt>How sure they feel</dt><dd>${P.map(p => esc(p.name) + ': ' + (RATE[x.sure[p.id] - 1] || 'no answer')).join('\n')}</dd>
            ${[['Proudest of', x.proud], ['Feedback they got, and what they did with it', x.feedback], ['One thing they’ll do differently next', x.goal]].map(([t, v]) => `<dt>${t}</dt><dd>${v ? esc(v) : '<span class="msg">Left blank</span>'}</dd>`).join('')}
            ${x.updated ? `<dt>Sent</dt><dd>${esc(when(x.updated))}</dd>` : ''}</dl></details>`; }).join('') || '<p class="empty">No reflections yet.</p>'}</section>`;
    }
    out.innerHTML = h;
    out.querySelector('#an-sw').onclick = () => { sample = !demo; draw(); };
    out.querySelectorAll('[data-unit]').forEach(b => b.onclick = () => { unitId = b.dataset.unit; sample = null; show(); });
  }

  // ---- The class and its work, for the other three views ----
  const RECENT = 10, BEHIND = 3, QUIET = 14;   // Of the last 10 sections the class finished: 'Check in first' = 3 or more not sent, or any not sent and 14 days quieter than a typical classmate
  const low = x => String(x || '').toLowerCase(), plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  const has = x => x.mark || x.comment || x.marked;
  let list = null, asked = '';   // the real class list, once the server has class lists; until then, whoever has done some work
  async function fetchList() {
    if (asked === SP.user.email) return; asked = SP.user.email;
    try { list = (await SP.call('classes')).list || []; } catch (e) { list = null; if (e.message !== 'Unknown action.') asked = ''; }
    if (list && list.length && here() && view !== 'end') draw();
  }
  // Everything with sections to send: a unit with booklet pages, or one topic of a unit with topics.
  const groups = C => [].concat(...C.units.map((u, k) => u.options ? u.options.map(o => ({ id: o.id, key: C.id + '/' + o.id, u, k, opt: o, name: u.name + ': ' + o.name, pages: o.pages || [], practice: o.practice, site: o.site }))
    : [{ id: u.id, u, k, name: u.name, pages: u.pages || [], practice: u.practice, site: u.site }])).filter(g => g.pages.length);
  // The sections the class has finished, going by the Booklet tracker.
  function duePages(C, T, g) {
    const t = T[C.id] || {}, now = C.units.findIndex(u => u.id === t.unit);
    if (g.k < now) return g.pages;
    if (!g.opt) return g.k === now ? g.pages.slice(0, Number(t.step) || 0) : [];
    const o = T[g.key], done = o && o.unit ? g.opt.booklet.slice(0, Number(o.step) || 0) : [];
    return g.pages.filter(p => done.some(b => b === p.path || b.startsWith(p.path + ':')));
  }
  // Units with a badge ladder: their topic quizzes are saved under '<unit>-rankquiz' (see units/topic-quiz.js).
  const isQuiz = x => /-rankquiz$/.test(x.page);
  const ladders = C => (C.games || []).filter(g => /^units\//.test(g.url || '')).map(g => ({ id: g.url.split('/')[1], name: g.unit, game: g.name }));
  const quizPages = C => ladders(C).map(l => l.id + '-rankquiz');
  let madeUp = {};
  function sampleData(C) {
    if (madeUp[C.id]) return madeUp[C.id];
    const s = sampleClass(), T = {}, mid = C.units[Math.floor(C.units.filter((u, i) => { const p = pickOf(C, u); return !u.optional && (!p || p.units[0] === u.id); }).length / 2) + (C.picks || []).length];
    T[C.id] = { unit: mid.id, step: Math.round(mid.booklet.length * .3) };
    return madeUp[C.id] = { D: s, T, list: s.list };
  }
  function build() {
    const C = course(), me = low(SP.user && SP.user.email), real = data(), ids = {}, gs = groups(C);
    const roster = (list || []).filter(x => x.cls === C.id), found = {};
    [...real.subs, ...real.docs, ...(real.mcq || []).filter(isQuiz)].forEach(x => { if (low(x.email) !== me) found[low(x.email)] = x.name || x.email; });
    const any = roster.length || Object.keys(found).length, demo = sample === null ? !any : sample, src = demo ? sampleData(C) : { D: real, T: track() || {} };
    const ps = demo ? src.list.filter(x => x.cls === C.id) : roster.length ? roster.map(x => ({ email: low(x.email), name: x.name || found[low(x.email)] || x.email })) : Object.keys(found).map(e => ({ email: e, name: found[e] }));
    ps.forEach(p => ids[p.email] = 1);
    const last = {}, act = {}, docs = {}, pick = {}, seen = (e, t) => { t = +new Date(t); if (t && !(act[e] > t)) act[e] = t; };
    src.D.subs.forEach(x => { const e = low(x.email); if (!ids[e]) return; const k = e + '|' + x.page, was = last[k]; last[k] = Object.assign({}, x, { email: e, before: !!was && (was.before || !!has(was)) }); seen(e, x.time); });
    src.D.docs.forEach(x => { const e = low(x.email); if (!ids[e]) return; docs[e + '|' + x.aid] = x; seen(e, x.submitted || x.edited || x.created); });
    (src.D.mcq || []).filter(isQuiz).forEach(x => { if (ids[low(x.email)]) seen(low(x.email), x.time); });
    (src.D.choices || []).forEach(c => { pick[low(c.email) + '|' + c.unit] = c.option; });
    const sent = (e, pg) => last[e + '|' + pg.id];
    const takes = (e, g) => { const p = pickOf(C, g.u), c = p && pick[e + '|' + p.id], o = g.opt && pick[e + '|' + g.u.id];
      return p && c && c !== g.u.id || g.opt && o && o !== g.opt.id ? false : !g.u.optional && (!p || c) && (!g.opt || o) ? true : g.pages.some(pg => sent(e, pg)); };
    gs.forEach(g => { g.who = ps.filter(p => takes(p.email, g)); g.due = duePages(C, src.T, g); g.live = g.due.filter(pg => g.who.some(p => sent(p.email, pg))); });
    return { C, demo, any, roster: roster.length, ps: ps.sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true })), gs, sent, act, docs, last, T: src.T };
  }
  const banner = B => B.demo ? `<div class="card sample" style="margin-bottom:0"><b>Made-up class.</b> These are the pretend students, Student 1 to Student 20. Nothing here is saved.${B.any ? '' : '<br>No real student has sent anything yet.'}</div>` : '';
  const swap = B => `<div class="row"><button class="btn ghost s" id="an-sw">${B.demo ? 'Show my real class' : 'Show the made-up class'}</button></div>`;
  const head = (B, h, about) => `<style>${CSS}</style>${nav()}<section class="card"><h2>${esc(B.C.year)}: ${h}</h2><p>${about}</p>${!B.demo && !B.roster ? '<p class="msg">Until your class list is set up, this can only show students who have sent something, taken a topic quiz or started an assessment. Someone who has done nothing at all won’t be here.</p>' : ''}${banner(B)}${swap(B)}</section>`;
  const meter = (n, of) => `<span class="an-m" aria-hidden="true"><i style="width:${of ? n / of * 100 : 0}%"></i></span>`;
  const wire = B => { out.querySelector('#an-sw').onclick = () => { sample = !B.demo; draw(); }; };

  // ---- Who needs a hand ----
  function drawHelp() {
    const B = build(), t = B.T[B.C.id] || {}, cu = B.C.units.find(u => u.id === t.unit), acts = Object.values(B.act).sort((a, b) => a - b), usual = acts[Math.floor(acts.length / 2)] || 0;   // when a typical student last did something, so holidays and one keen student don’t make everyone look quiet
    const place = cu ? `The class is up to <b>${esc(cu.name)}</b>${cu.booklet[t.step] ? ', ' + esc(cu.booklet[t.step]) : ''}.` : '';
    let h = head(B, 'who needs a hand', cu ? `${place} This looks at the last ${RECENT} sections the class finished, so old gaps don’t swamp what matters now. Sections nobody has sent aren’t counted.` : 'This compares each student with where the class is up to, so set that on the <b>Booklet tracker</b> first.');
    if (cu) {
      const rows = B.ps.map(p => {
        const mine = B.gs.filter(g => g.who.indexOf(p) >= 0), all = [].concat(...mine.map(g => g.live.map(pg => ({ g, pg })))), due = all.slice(-RECENT), miss = due.filter(x => !B.sent(p.email, x.pg)), older = all.slice(0, -RECENT).filter(x => !B.sent(p.email, x.pg));
        const act = B.act[p.email], quiet = Math.floor((usual - (act || 0)) / 864e5), why = [];
        // An assessment is worth a mention once at least half of the students doing it have got further.
        const aids = {}; mine.forEach(g => unitSetsAll(g.u, g.opt ? g.opt.id : '-').forEach(s => { if (s.assess) (aids[s.assess] = aids[s.assess] || { n: g.u.options && !s.option ? g.u.name + ' (shared part)' : g.name }); }));
        const doc = [];
        Object.keys(aids).forEach(a => { const who = B.gs.filter(g => unitSetsAll(g.u, g.opt ? g.opt.id : '-').some(s => s.assess === a)).reduce((m, g) => { g.who.forEach(x => m[x.email] = 1); return m; }, {}), es = Object.keys(who), d = B.docs[p.email + '|' + a];
          const half = f => es.filter(e => B.docs[e + '|' + a] && f(B.docs[e + '|' + a])).length * 2 >= es.length;
          if (!d && half(() => true)) doc.push(aids[a].n + ' assessment not started'); else if (d && !d.submitted && !d.marked && half(x => x.submitted || x.marked)) doc.push(aids[a].n + ' assessment not submitted'); });
        if (miss.length) why.push(plural(miss.length, 'section') + ' behind');
        const still = miss.length > 0 && quiet >= QUIET;
        if (still) why.push(act ? 'has gone quiet' : 'nothing sent yet');
        if (doc.length) why.push(doc.length > 1 ? doc.length + ' assessments to chase' : doc[0]);
        return { p, due: due.length, miss, older, doc, act, why, level: miss.length >= BEHIND || still ? 2 : miss.length || doc.length ? 1 : 0 };
      }).sort((a, b) => b.level - a.level || b.miss.length - a.miss.length || b.doc.length - a.doc.length);
      const part = (n, title, about) => { const r = rows.filter(x => x.level === n); return `<section class="card"><h2>${title} <span class="sm" style="font-family:Arial">${plural(r.length, 'student')}</span></h2><p class="msg">${about}</p>
        ${r.map(x => `<details class="an-st an-s"><summary><b>${esc(x.p.name)}</b>${meter(x.due - x.miss.length, x.due)}<span>${x.due - x.miss.length} of ${x.due} sent</span><span class="why">${x.why.map(esc).join(' · ')}</span></summary>
          <ul>${x.miss.map(m => `<li>${esc(m.g.name)}: ${esc(m.pg.name)}</li>`).join('')}${x.doc.map(d => `<li>${esc(d)}</li>`).join('')}${x.older.length ? `<li>Older gaps: ${x.older.map(m => esc(m.g.name) + ' ' + esc(m.pg.name.split(' ')[0])).join(', ')}</li>` : ''}<li>${x.act ? 'Last sent or worked on something: ' + esc(when(x.act)) : 'Hasn’t sent anything yet'}</li></ul></details>`).join('') || '<p class="empty">Nobody.</p>'}</section>`; };
      h += part(2, 'Check in first', `${BEHIND} or more sections behind, or behind and quiet for ${QUIET} days longer than most of the class. Click a name to see what’s missing.`)
        + part(1, 'Keep an eye on', 'One or two sections behind, or an assessment that at least half the class has got further with.') + part(0, 'On track', 'Everything the class has finished lately is sent.');
    } else h += '<div class="row"><button class="btn alt" data-tab="tracker">Open the Booklet tracker</button></div>';
    out.innerHTML = h; wire(B);
    out.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => open(b.dataset.tab, 'grid'));
  }

  // ---- Section by section ----
  let secId = '', loadSeq = 0;
  const pageCache = {};
  // A section's questions come from the page itself, and its tick-lists from its practice.json.
  const pageInfo = (g, pg) => { const base = '../' + g.site + pg.url; return pageCache[base] = pageCache[base] || Promise.all([fetch(base), g.practice ? fetch(base + 'practice.json') : null]).then(async ([a, b]) => {
    if (!a.ok || (b && !b.ok)) throw new Error('Couldn’t load ' + pg.name + '.');
    return { qs: [...new DOMParser().parseFromString(await a.text(), 'text/html').querySelectorAll('textarea[data-q]')].map(t => t.dataset.q), models: b ? (await b.json()).models : [] };
  }).catch(e => { delete pageCache[base]; throw e; }); };
  const answered = text => String(text || '').split(/\n\n(?=Q: )/).map(b => (/^Q: ([^\n]*)\nA: /.exec(b.trim()) || [])[1]).filter(Boolean);
  const hash = s => { let h = 7; for (const c of s) { h = Math.imul(h ^ c.charCodeAt(0), 2654435761); h ^= h >>> 15; } return (h >>> 0) % 1000 / 1000; };
  function drawSections() {
    const B = build(), gs = B.gs.filter(g => g.who.length || !g.opt), t = B.T[B.C.id] || {}, g = gs.find(x => x.id === secId) || gs.find(x => x.u.id === t.unit && x.who.length) || gs[0];
    let h = head(B, 'section by section', 'Where the whole class drops off, and which questions to go over again.');
    const count = pg => g.who.filter(p => B.sent(p.email, pg)).length, here1 = g.due.length && g.due.length < g.pages.length ? g.due.length : -1;
    h += `<section class="card"><h2>Sections sent</h2><div class="row" style="margin:0 0 12px"><label for="an-u"><b>Unit</b></label><select id="an-u" style="font:17px Arial;padding:8px;max-width:100%">${gs.map(x => `<option value="${esc(x.id)}"${x === g ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select><span class="msg">${plural(g.who.length, 'student')}</span></div>
      ${g.pages.map((pg, i) => pg.read ? '' : (i === here1 ? '<div class="an-line">The class is up to here</div>' : '') + `<div class="an-sec"><span>${esc(pg.name)}</span>${meter(count(pg), g.who.length)}<b>${count(pg)} of ${g.who.length}</b></div>`).join('')}</section>
      <div id="an-qs">${g.practice ? '<section class="card"><p class="msg">Loading the questions…</p></section>' : ''}</div>`;
    out.innerHTML = h; wire(B);
    out.querySelector('#an-u').onchange = e => { secId = e.target.value; draw(); };
    if (g.practice) questions(B, g, ++loadSeq); else loadSeq++;
  }
  async function questions(B, g, n) {
    const FEW = 3, blank = [], missed = [], pages = g.pages.filter(pg => g.who.filter(p => B.sent(p.email, pg)).length >= FEW);
    let failed = '';
    await Promise.all(pages.map(async pg => { try {
      const { qs, models } = await pageInfo(g, pg), left = {}, tick = {}; let full = 0;
      g.who.forEach(p => { const x = B.sent(p.email, pg); if (!x) return;
        if (B.demo) { full++; qs.forEach(q => { const hard = hash(q) ** 4 * .7; if (hash(p.email + q) < hard) left[q] = (left[q] || 0) + 1; });
          models.forEach(m => m.c.forEach((c, i) => { if (hash(p.email + pg.id) < .6) { const k = m.n + '|' + i, r = tick[k] = tick[k] || { m, c, no: 0, of: 0 }; r.of++; if (hash(p.email + c) < hash(c + m.n) ** 2 * .6) r.no++; } })); return; }
        const did = answered(x.answer);
        // Sent before a question was reworded: leave it out, or the new wording would look blank.
        if (did.length && did.every(q => qs.indexOf(q) >= 0)) { full++; qs.forEach(q => { if (did.indexOf(q) < 0) left[q] = (left[q] || 0) + 1; }); }
        String(x.self || '').split('\n').slice(1).forEach(l => { const k = /^([✓✗]+) (.*?)…?$/.exec(l), m = k && (models.find(y => y.q === k[2]) || models.find(y => y.q.startsWith(k[2])));
          if (m && m.c.length === k[1].length) m.c.forEach((c, i) => { const id = m.n + '|' + i, r = tick[id] = tick[id] || { m, c, no: 0, of: 0 }; r.of++; if (k[1][i] === '✗') r.no++; }); }); });
      if (full >= FEW) Object.keys(left).forEach(q => blank.push({ pg, q, no: left[q], of: full }));
      Object.values(tick).forEach(r => { if (r.of >= FEW && r.no) missed.push(Object.assign({ pg }, r)); });
    } catch (e) { failed = e.message; } }));
    const box = out.querySelector('#an-qs'); if (n !== loadSeq || !box || !here() || view !== 'sections') return;
    const top = a => a.filter(x => x.no > 1).sort((x, y) => y.no / y.of - x.no / x.of || y.no - x.no).slice(0, 8);
    const table = (a, what, row) => a.length ? `<div style="overflow-x:auto"><table class="an-t"><tr><th>Section</th><th>${what}</th><th style="text-align:right">Students</th></tr>${a.map(x => `<tr><td>${esc(x.pg.name)}</td><td>${row(x)}</td><td style="white-space:nowrap"><b>${x.no} of ${x.of}</b></td></tr>`).join('')}</table></div>` : `<p class="empty">Nothing to show yet.</p>`;
    box.innerHTML = `${failed ? `<p class="msg">${esc(failed)} The lists below may be missing some questions.</p>` : ''}<section class="card"><h2>Questions most often left blank</h2><p class="msg">Out of the students who sent that section. A section counts once ${FEW} students have sent it.</p>${table(top(blank), 'Question', x => esc(x.q))}</section>
      <section class="card"><h2>What students say they missed</h2><p class="msg">After sending an answer, students can tick what it covered. These are the points most often left unticked, by the students who used the tick-list.</p>${table(top(missed), 'Point left unticked', x => `${x.c}<br><span class="sm" style="color:#5a4636">${esc(x.m.q)}</span>`)}</section>`;
  }

  // ---- Topic quizzes ----
  let quizId = '', quizSeq = 0;
  const quizSets = {};
  const quizSet = id => quizSets[id] = quizSets[id] || fetch('../units/' + id + '/quizzes.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error('Couldn’t load this unit’s quizzes. Refresh the page to try again.'); return r.json(); }).catch(e => { delete quizSets[id]; throw e; });
  const PASS = 8;
  // Tries for the made-up class. Some questions are harder for everyone, so the lists have a shape.
  function madeTries(id, T, who) {
    const out = [], every = [].concat(...T.map(t => t.qs)), by = (f, a) => a.slice().sort((x, y) => f(x) - f(y));
    who.forEach(p => { const reach = Math.floor(hash(p.email + id) * T.length * .8), last = hash(id + p.email), extra = last < .25 ? 3 : last < .5 ? 1 : 0;
      for (let k = 0; k <= reach; k++) { const h = hash(p.email + id + k), fails = k === reach ? extra : h < .12 ? 2 : h < .4 ? 1 : 0;
        for (let n = 0; n < fails + (k < reach ? 1 : 0); n++) { const key = p.email + k + n, bad = n < fails ? 3 + Math.floor(hash(key) * 3) : Math.floor(hash(key) * 3);
          const ask = by(q => hash(key + q.id), T[k].final ? every : T[k].qs).slice(0, 10), wrong = by(q => hash(q.id) + hash(key + q.q) * .5, ask).slice(0, bad);
          out.push({ email: p.email, page: id + '-rankquiz', set: 'q' + (k + 1), score: 10 - bad, total: 10, answers: JSON.stringify(ask.map(q => [q.id, wrong.indexOf(q) < 0 ? 0 : 1 + Math.floor(hash(key + q.id) ** 2 * (q.a.length - 1))])) }); } } });
    return out;
  }
  async function drawQuiz() {
    const n = ++quizSeq, B = build(), L = ladders(B.C), t = B.T[B.C.id] || {}, l = L.find(x => x.id === quizId) || L.find(x => x.id === t.unit) || L[0];
    const h = head(B, 'topic quizzes', 'The quizzes students pass to go up a rank. They need 8 out of 10, and can try as often as they like. This is practice, not assessment, so nothing here is a mark.');
    const pickUnit = `<div class="row" style="margin:0 0 12px"><label for="an-u"><b>Unit</b></label><select id="an-u" style="font:17px Arial;padding:8px;max-width:100%">${L.map(x => `<option value="${esc(x.id)}"${x === l ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select>`;
    const put = body => { out.innerHTML = h + body; wire(B); out.querySelectorAll('[data-av]').forEach(goView); out.querySelector('#an-u').onchange = e => { quizId = e.target.value; draw(); }; };
    put(`<section class="card"><h2>${esc(l.name)}</h2>${pickUnit}</div><p class="msg">Loading the quizzes…</p></section>`);
    let T; try { T = await quizSet(l.id); } catch (e) { if (n === quizSeq && here() && view === 'quiz') put(`<section class="card"><h2>${esc(l.name)}</h2>${pickUnit}</div><p class="msg">${esc(e.message)}</p></section>`); return; }
    if (n !== quizSeq || !here() || view !== 'quiz') return;
    const g = B.gs.find(x => x.id === l.id || (x.site || '').split('/')[1] === l.id), page = l.id + '-rankquiz';
    const tries = B.demo ? madeTries(l.id, T, g ? g.who : B.ps) : (data().mcq || []).filter(x => x.page === page), mine = {};
    tries.forEach(x => { const m = /^q(\d+)$/.exec(x.set), e = low(x.email), k = m && m[1] - 1; if (!m || k >= T.length) return; const r = (mine[e] = mine[e] || [])[k] = (mine[e] || [])[k] || { best: 0, n: 0 }; r.n++; r.best = Math.max(r.best, Number(x.score) || 0); });
    const S = B.ps.filter(p => mine[p.email] || g && g.who.indexOf(p) >= 0).map(p => { const R = mine[p.email] || []; let up = 0; while (R[up] && R[up].best >= PASS) up++; return { p, R, up, now: up < T.length && R[up] || { best: 0, n: 0 } }; });
    const stuck = S.filter(x => x.now.n >= 2).sort((a, b) => b.now.n - a.now.n), name = k => (T[k].final ? 'Final quiz: ' : 'Quiz ' + (k + 1) + ': ') + T[k].name;
    // Every question that has been asked: how often it was wrong, and the wrong answer picked most.
    const sec = Object.fromEntries([].concat(...T.map(q => q.secs)).map(s => [s.slug, s.n + ', '])), ids = {}, seen = {}, me = low(SP.user && SP.user.email); T.forEach(q => q.qs.forEach(x => ids[x.id] = Object.assign({ from: q.name }, x)));
    let told = !tries.length;
    tries.forEach(x => { if (low(x.email) === me) return; let a = x.answers; if (a != null) told = true; try { a = typeof a === 'string' ? JSON.parse(a.replace(/^'/, '')) : a; } catch (e) { a = null; }
      (Array.isArray(a) ? a : []).forEach(([id, pick]) => { if (!ids[id]) return; const r = seen[id] = seen[id] || { q: ids[id], of: 0, no: 0, picks: {} }; r.of++; if (pick) { r.no++; r.picks[pick] = (r.picks[pick] || 0) + 1; } }); });
    const hard = Object.values(seen).filter(r => r.of >= 3 && r.no > 1).sort((a, b) => b.no / b.of - a.no / a.of || b.no - a.no).slice(0, 12);
    const most = r => { const [k, c] = Object.entries(r.picks).sort((a, b) => b[1] - a[1])[0]; return `${r.q.a[k] || ''} <span class="sm">(${c === 1 ? 'once' : c === 2 ? 'twice' : c + ' times'})</span>`; };
    put(`<section class="card"><h2>${esc(l.name)}</h2>${pickUnit}<span class="msg">${plural(S.length, 'student')} · badge game: ${esc(l.game)}</span></div><p class="msg">How many students have passed each quiz.</p>
        ${T.map((q, k) => { const ok = S.filter(x => x.R[k] && x.R[k].best >= PASS), av = ok.length ? ok.reduce((a, x) => a + x.R[k].n, 0) / ok.length : 0;
          return `<div class="an-sec"><span>${esc(name(k))}</span>${meter(ok.length, S.length)}<b>${ok.length} of ${S.length}</b></div>${av >= 1.5 ? `<p class="msg" style="margin:0 0 8px">Took ${av.toFixed(1).replace('.0', '')} tries each on average.</p>` : ''}`; }).join('')}</section>
      <section class="card"><h2>Stuck</h2><p class="msg">Two or more tries at their next quiz without passing it yet.</p>${stuck.length ? `<div style="overflow-x:auto"><table class="an-t"><tr><th>Student</th><th>Quiz</th><th>Best so far</th><th style="text-align:right">Tries</th></tr>${stuck.map(x => `<tr><td><b>${esc(x.p.name)}</b></td><td>${esc(name(x.up))}</td><td>${x.now.best} out of 10</td><td>${x.now.n}</td></tr>`).join('')}</table></div>` : '<p class="empty">Nobody.</p>'}</section>
      <section class="card"><h2>Questions most often wrong</h2><p class="msg">Out of the times each question was asked. A question counts once it has been asked 3 times.</p>${!told ? '<p>The server needs its update before the answers to each question can show.</p>' : hard.length ? `<div style="overflow-x:auto"><table class="an-t"><tr><th>Question</th><th>Wrong answer picked most</th><th style="text-align:right">Wrong</th></tr>${hard.map(r => `<tr><td><b>${r.q.q}</b><br><span class="sm">Right answer: ${r.q.a[0]} · <a href="../units/${esc(l.id)}/${esc(r.q.p)}/#${esc(r.q.s)}" target="_blank">${esc((sec[r.q.p] || "") + r.q.t)}</a></span></td><td>${most(r)}</td><td style="white-space:nowrap"><b>${r.no} of ${r.of}</b></td></tr>`).join('')}</table></div>` : '<p class="empty">Nothing to show yet.</p>'}</section>
      <section class="card"><h2>Each student</h2><p class="msg">Click a name to see their quizzes.</p>${S.slice().sort((a, b) => b.up - a.up).map(x => `<details class="an-st an-s"><summary><b>${esc(x.p.name)}</b>${meter(x.up, T.length)}<span>${x.up} of ${T.length} passed</span><span class="why">${x.up === T.length ? 'Top rank' : x.R.length ? '' : 'Hasn’t taken one yet'}</span></summary><ul>${x.R.map((r, k) => r ? `<li>${esc(name(k))}: best ${r.best} out of 10, ${r.n === 1 ? '1 try' : r.n + ' tries'}</li>` : '').join('') || '<li>No quizzes yet</li>'}</ul></details>`).join('') || '<p class="empty">Nobody yet.</p>'}</section>`);
  }

  // ---- To mark ----
  function drawMark() {
    const B = build(), now = Date.now(), days = t => Math.max(0, Math.floor((now - new Date(t)) / 864e5)), ago = t => { const d = days(t); return d ? plural(d, 'day') : 'Today'; };
    const rows = [], oldest = a => a.reduce((m, x) => new Date(x) < new Date(m) ? x : m);
    B.gs.forEach(g => g.pages.forEach(pg => { const w = g.who.map(p => B.sent(p.email, pg)).filter(x => x && !has(x)); if (w.length) rows.push({ g, pg, n: w.length, again: w.filter(x => x.before).length, t: oldest(w.map(x => x.time)) }); }));
    const docs = [];
    B.C.units.forEach(u => unitSetsAll(u).filter(s => s.assess).forEach(s => { const w = B.ps.map(p => ({ p, d: B.docs[p.email + '|' + s.assess] })).filter(x => x.d && x.d.submitted && !has(x.d)); if (w.length) docs.push({ u, name: u.name + (s.name && unitSetsAll(u).length > 1 ? ': ' + s.name : ''), who: w.map(x => x.p.name), t: oldest(w.map(x => x.d.submitted)) }); }));
    const byAge = (a, b) => new Date(a.t) - new Date(b.t); docs.sort(byAge);
    const units = B.gs.map(g => ({ g, r: rows.filter(x => x.g === g) })).filter(x => x.r.length).map(x => Object.assign(x, { n: x.r.reduce((a, y) => a + y.n, 0), t: oldest(x.r.map(y => y.t)) })).sort(byAge);
    const all = Object.values(B.last), none = B.ps.filter(p => { const w = all.filter(x => x.email === p.email); return w.length && !w.some(x => has(x) || x.before) && !Object.keys(B.docs).some(k => k.startsWith(p.email + '|') && has(B.docs[k])); });
    out.innerHTML = head(B, 'to mark', 'Work students have sent that has no mark or comment yet, longest wait first.') +
      `<section class="card"><h2>Assessments</h2>${docs.length ? `<div style="overflow-x:auto"><table class="an-t"><tr><th>Assessment</th><th>Waiting</th><th>Longest wait</th><th></th></tr>${docs.map(x => `<tr><td><b>${esc(x.name)}</b></td><td>${x.who.map(esc).join(', ')}</td><td>${ago(x.t)}</td><td>${B.demo ? '' : `<button class="btn ghost s" data-go="${x.u.id}" data-v="assess">Mark</button>`}</td></tr>`).join('')}</table></div>` : '<p class="empty">Nothing waiting.</p>'}</section>
      <section class="card"><h2>Coursework</h2>${units.length ? units.map(x => `<details class="an-st"><summary><b>${esc(x.g.name)}</b> <span>· ${x.n} waiting across ${plural(x.r.length, 'section')} · longest wait: ${ago(x.t).toLowerCase()}</span></summary>
        <div style="overflow-x:auto"><table class="an-t"><tr><th>Section</th><th>Waiting</th><th>Longest wait</th></tr>${x.r.map(y => `<tr><td>${esc(y.pg.name)}</td><td>${plural(y.n, 'student')}${y.again ? ` <span class="sm">(${y.again} sent again after your feedback)</span>` : ''}</td><td>${ago(y.t)}</td></tr>`).join('')}</table></div>${B.demo ? '' : `<div class="row"><button class="btn ghost s" data-go="${x.g.u.id}" data-v="work">Mark ${esc(x.g.u.name)}</button></div>`}</details>`).join('') : '<p class="empty">Nothing waiting.</p>'}</section>
      <section class="card"><h2>No feedback yet</h2><p class="msg">These students have sent work but haven’t had a mark or comment on anything this year.</p><p>${none.map(p => esc(p.name)).join(', ') || 'Nobody. Every student who has sent work has heard back at least once.'}</p></section>`;
    wire(B);
    out.querySelectorAll('[data-go]').forEach(b => b.onclick = () => open(b.dataset.go, b.dataset.v));
  }

  // ---- Gadgets run in class ----
  let runs = null, runErr = '', opened = {}, sureOf = '';
  async function fetchGadgets(removeId) {
    try { runs = (await SP.call(removeId ? 'gadgetremove' : 'gadgets', removeId ? { id: removeId } : {})).gadgets; runErr = ''; }
    catch (e) { runErr = e.message === 'Unknown action.' ? 'The answers server needs its update before gadget results can show.' : e.message; }
    if (here() && view === 'gadgets') draw();
  }
  function drawGadgets() {
    const C = course(), L = (runs || []).filter(x => x.year === C.id), unit = x => (Gadgets.units(C.id).find(u => u.id === x.unit) || {}).name || '';
    out.innerHTML = `<style>${CSS}${Gadgets.RESCSS}</style>${nav()}<section class="card"><h2>${esc(C.year)}: gadgets</h2><p>What your class sent each time you ran a gadget, newest first. Click one to see the answers.</p><div class="row"><a class="btn alt s" href="../gadgets/host.html" target="_blank">Launch a gadget</a></div>
      ${runErr ? `<p class="msg">${esc(runErr)}</p>` : !runs ? '<p class="empty">Loading…</p>' : !L.length ? `<p class="empty">Nothing yet. Results arrive here when you finish a gadget with ${esc(C.year)}.</p>` : ''}</section>
      ${L.map(x => { const o = opened[x.id]; return `<section class="card"><h2>${esc((Gadgets.kind(x.gadget) || {}).name || x.gadget)}: ${esc(x.title)}</h2><p class="msg">${[unit(x), when(x.time), plural(x.students, 'student')].filter(Boolean).map(esc).join(' · ')}</p>
        <div class="row"><button class="btn ghost s" data-run="${esc(x.id)}">${o ? 'Hide the results' : 'See the results'}</button>${o ? `<button class="btn ghost s" data-del="${esc(x.id)}">${sureOf === x.id ? 'Click again to delete' : 'Delete these results'}</button>` : ''}</div>
        ${o === 1 ? '<p class="empty">Loading…</p>' : typeof o === 'string' ? `<p class="msg">${esc(o)}</p>` : o ? Gadgets.results(o) : ''}</section>`; }).join('')}`;
    out.querySelectorAll('[data-run]').forEach(b => b.onclick = async () => { const id = b.dataset.run; if (opened[id]) { delete opened[id]; return draw(); } opened[id] = 1; draw();
      try { const g = (await SP.call('gadgets', { id })).gadget; if (opened[id]) opened[id] = g; } catch (e) { if (opened[id]) opened[id] = e.message; } if (here() && view === 'gadgets') draw(); });
    out.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { const id = b.dataset.del; if (sureOf !== id) { sureOf = id; return draw(); } sureOf = ''; delete opened[id]; b.disabled = true; b.textContent = 'Deleting…'; fetchGadgets(id); });
  }

  const goView = b => { b.onclick = () => { view = b.dataset.av; show(); const x = out.querySelector(`[data-av=${view}]`); if (x) x.focus({ preventScroll: true }); }; };
  function draw() {
    ({ help: drawHelp, sections: drawSections, quiz: drawQuiz, gadgets: drawGadgets, mark: drawMark, end: drawEnd })[view]();
    out.querySelectorAll('[data-av]').forEach(goView);
  }
  function show() {
    draw(); if (!SP.user) return;
    if (view === 'gadgets') { fetchGadgets(); return; }
    if (view !== 'end') { fetchList(); return; }
    const us = units(), u = us.find(x => x.id === unitId) || us[0]; if (u) fetchIt(u);
  }
  return { show, quizPages };
};
