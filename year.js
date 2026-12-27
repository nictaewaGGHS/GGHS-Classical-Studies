/* GGHS Classical Studies: student year page (Year 11, 12 or 13).
   The page sets window.YEAR ('y11', 'y12' or 'y13') and loads courses.js and lms.js first.
   Tabs: Course overview, Gadgets (join in with a code), Games, Class discussion and Peer marking (together.js, when the teacher has turned them on), then one tab per unit in teaching order (Year 13 also has Choose my units, and shows
   only the units a student picked). Each unit: where the class is up to in the booklet, the unit page (for a folder unit,
   loaded from units/<id>/content.html), then the assessment Doc, multiple choice, short answers and drag and drop.
   Address: #overview or #y11-rr. Old term links (#t2, #t2/y11-rr) still open the right unit. */
(() => {
  const C = window.COURSES[window.YEAR], $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const when = t => { const d = new Date(t); return isNaN(d) || !t ? '' : d.toLocaleString('en-NZ', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }); };
  const MW = '../my-work/';
  const ui = C.units.reduce((m, u, i) => (m[u.id] = i, m), {});
  let cur = 'overview', term = 0, track = null, trackAll = null, portal = null;
  const part = {};  // options units: 'content' (default), 'assess' or 'shared'
  // Course selector: with the student's picks loaded, only their units show (all units before that, or when signed out).
  const picks = () => (C.picks && portal && portal.choices) ? portal.choices : null;
  const vis = () => myUnits(C, picks());
  const tUnits = t => termUnits(C, t).filter(u => vis().indexOf(u) >= 0);
  const openPick = t => picks() ? (C.picks || []).filter(p => p.term === t && !picks()[p.id]) : [];
  const setIx = {};  // which set (subtab) is open in each unit
  const curSet = (u, kind) => { const ss = unitSets(u); return ss[Math.min(setIx[(u.key || u.id) + ':' + kind] || 0, ss.length - 1)]; };
  const lastUnit = {};  // the unit last open in each term
  // Read the address: #overview, #t2, #t2/y11-rr or #y11-rr.
  function parse(h) {
    const m = /^t(\d)(?:\/(.+))?$/.exec(h);
    if (m && m[2] && /\/(tasks|content|assessment|coursework)$/.test(m[2])) { const [id, pt] = m[2].split('/'); if (id in ui) part[id] = { assessment: C.units[ui[id]].options ? 'assess' : 'tasks', coursework: 'content' }[pt] || pt; m[2] = id; }
    if (m && TERMS.indexOf(+m[1]) >= 0) {
      const t = +m[1], list = tUnits(t), id = m[2] in ui && list.some(u => u.id === m[2]) ? m[2] : (lastUnit[t] || (list[0] && list[0].id) || '');
      return { term: t, cur: id || (openPick(t).length ? 'hub' : 'overview') };
    }
    if (h in ui) { const u = C.units[ui[h]]; return { term: (u.terms || [TERMS[0]])[0], cur: h }; }
    if (h === 'hub' && C.picks) return { term: 0, cur: 'hub' };
    if (['gadgets', 'games', 'talk', 'peer'].indexOf(h) >= 0) return { term: 0, cur: h };
    return { term: 0, cur: 'overview' };
  }
  const addr = () => cur in ui ? cur : ['hub', 'gadgets', 'games', 'talk', 'peer'].indexOf(cur) >= 0 ? cur : 'overview';
  ({ term, cur } = parse(location.hash.slice(1)));

  document.title = C.year + ' · GGHS Classics';
  // Top tabs: overview, the hub (Year 13), then one tab per unit the student takes, and a "+ choose" tab for any open pick.
  // Class discussion and Peer marking (together.js) have a tab only while the teacher has something there for this year.
  const live = k => (((portal || {}).together || {})[C.id] || {})[k] > 0 || cur === k;
  let topKey = '';
  function topTabs() {
    const k = vis().map(u => u.id).join() + '|' + TERMS.map(t => openPick(t).map(p => p.id).join()).join() + '|' + live('talk') + live('peer');
    if (k === topKey) return; topKey = k;
    $('tabs').innerHTML = `<button data-id="overview">Course overview</button><button data-id="gadgets">Gadgets</button><button data-id="games">Games</button>` + (live('talk') ? '<button data-id="talk">Class discussion</button>' : '') + (live('peer') ? '<button data-id="peer">Peer marking</button>' : '') + (C.picks ? `<button data-id="hub" class="hubt">Choose my units</button>` : '') +
      TERMS.map(t => vis().filter(u => (u.terms || [])[0] === t).map(u => `<button data-id="${u.id}">${esc(u.name)}</button>`).join('') +
        openPick(t).map(p => `<button data-id="hub">+ ${esc(p.name)}</button>`).join('')).join('') +
      vis().filter(u => !(u.terms || []).length).map(u => `<button data-id="${u.id}">${esc(u.name)}</button>`).join('');
  }
  $('tabs').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.id); };
  window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h !== addr()) { ({ term, cur } = parse(h)); draw(); } });
  function go(h) { ({ term, cur } = parse(h)); if (cur in ui) lastUnit[term] = cur; history.replaceState(null, '', '#' + addr()); draw(); window.scrollTo(0, 0); }

  // Where the class is up to: { unit, step }. Units before it are done; in it, sections before step are done.
  // A topic (option) has its own tracker row, saved as '<year>/<option id>'.
  const optTrack = u => u.opt ? ((trackAll || {})[C.id + '/' + u.opt.id] || {}) : null;
  function state(u, i) {
    if (u.opt) { const t = optTrack(u), s = Number(t.step) || 0; return !t.unit || i == null ? 'next' : i < s ? 'done' : i === s ? 'now' : 'next'; }
    if (!track || !track.unit || !(track.unit in ui)) return 'next';
    const t = ui[track.unit], k = ui[u.id];
    if (k < t) return 'done';
    if (k > t) return 'next';
    if (i == null) return 'now';
    const s = Number(track.step) || 0;
    return i < s ? 'done' : i === s ? 'now' : 'next';
  }
  const unitDone = u => u.opt ? Number(optTrack(u).step) >= u.booklet.length && !!optTrack(u).unit : track && track.unit === u.id && Number(track.step) >= u.booklet.length;

  function hereLine(v) {
    if (v && v.opt) { if (!trackAll) return '<p class="here wait">Loading where your topic group is up to…</p>'; const t = optTrack(v), s = Number(t.step) || 0;
      return t.unit ? `<p class="here">Your topic group is up to: <b>${esc(v.opt.name)}</b> · ${s >= v.booklet.length ? 'finished' : esc(v.booklet[s])}</p>` : '<p class="here">Your teacher hasn’t set where your topic group is up to yet.</p>'; }
    if (!track) return '<p class="here wait">Loading where your class is up to…</p>';
    if (!track.unit || !(track.unit in ui)) return '<p class="here">Your teacher hasn’t set where the class is up to yet.</p>';
    const u = C.units[ui[track.unit]], s = Number(track.step) || 0;
    return `<p class="here">We are up to: <b>${esc(u.name)}</b> · ${s >= u.booklet.length ? 'finished' : esc(u.booklet[s])}</p>`;
  }

  const unitInfo = u => (u.optional ? 'Optional extra · ' : '') + (u.exam ? 'Exam' : unitAssess(u).length > 1 ? unitAssess(u).length + ' portfolio submissions' : 'Internal assessment' + (C.overview.exams.some(x => x.unit === u.id) ? ' and exam' : '')) + ' · ' + u.booklet.length + ' booklet sections';
  // Live standing on a game button: each game's own script works it out from the portal call (see courses.js games).
  const gameJs = {};
  function gameLive(g) {
    if (!g.live) return '';
    if (!gameJs[g.id]) { gameJs[g.id] = 1; const sc = document.createElement('script'); sc.src = window.SITE_ROOT + g.live; sc.setAttribute('data-live', '');
      sc.onload = () => { const el = $('games'); if (el) el.outerHTML = games(); }; document.head.appendChild(sc); }
    const G = (window.GAMES || {})[g.id];
    if (!SP.user) return '<span class="gl">Sign in to see your rank.</span>';
    if (!portal || !G) return '<span class="gl">Loading your rank…</span>';
    if (portal.error) return '<span class="gl">Couldn’t load your rank just now.</span>';
    try { return '<span class="gl">' + G.live(portal).map(x => esc(x.k) + ': <b>' + esc(x.v) + '</b>').join('<br>') + '</span>'; } catch (e) { return ''; }
  }
  // Games Overview: the units' badge systems (courses.js games: [...]), if the year has any, and the way to the Games page.
  function games() {
    const all = (h) => `<div class="row"><a class="btn alt" href="${window.SITE_ROOT}games/">🎲 Open the Games page</a>${(C.games || []).length ? `<a class="btn ghost" href="${window.SITE_ROOT}certificates/">🏛 My Hall of Certificates</a>` : ''}<span class="msg">${h}</span></div>`;
    if (!(C.games || []).length) return `<section class="card" id="games"><h2>Games</h2>${all('Every game, for every year.')}</section>`;
    return `<style>.ulist a.game{display:block;font:700 18px Arial,sans-serif;padding:14px 16px;border-radius:12px;border:2px solid #cf7a3c;background:#fff;color:#140e0b;text-decoration:none}.ulist a.game:hover{background:#f3ecdc}.ulist .game span,.ulist .game em{display:block;font-weight:400;font-size:15px;color:#5a4636;font-style:normal}.ulist .game em{color:#8a4a1c;font-weight:700}.ulist .game .gl{margin-top:8px;padding-top:8px;border-top:1px solid #e6dccb;font-size:16px;color:#140e0b}.ulist .game .gl b{color:#8a4a1c}.ulist div.game{font:700 18px Arial,sans-serif;padding:14px 16px;border-radius:12px;border:2px dashed #d9c9b0;background:#faf6ee;color:#5a4636}</style>
      <section class="card" id="games"><h2>Games Overview</h2>
        <div class="ulist">${C.games.map(g => g.url && !g.soon
          ? `<a class="game" href="${window.SITE_ROOT + g.url}">🎲 ${esc(g.name)}<em>${esc(g.unit)}</em><span>${esc(g.about)}</span>${gameLive(g)}</a>`
          : `<div class="game">🎲 ${esc(g.name)}<em>${esc(g.unit)} · Coming soon</em><span>${esc(g.about)}</span></div>`).join('')}</div>${all('All the other games, for every year.')}
      </section>`;
  }
  // Gadgets tab: the code box. The teacher launches gadgets in class (gadgets/), and nothing shows here until there is a code to type.
  const gadgetTab = () => `<style>.gcode{display:flex;flex-wrap:wrap;gap:12px;align-items:end}.gcode label{display:grid;gap:4px;font-weight:700}.gcode input{font:700 34px Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;width:260px;padding:10px 14px;border:3px solid #140e0b;border-radius:12px;background:#fff;box-sizing:border-box}</style>
    <section class="card"><h2>Gadgets</h2><p>When your teacher puts a code on the board, type it here to join in: quick questions, votes, quiz battles and more.</p>
      <form class="gcode" action="${window.SITE_ROOT}gadgets/"><label>The code<input name="code" maxlength="12" required autocomplete="off" autocapitalize="characters" spellcheck="false"></label><button class="btn alt">Join</button></form></section><div id="jar"></div>`;
  // Ask the Thing in the Jar (jar/): shows only in a year with a unit she can look through (units/jar-units.json).
  function jarCard() { const at = window.SITE_ROOT + 'jar/', V = '?v=5', put = () => { if (cur === 'gadgets' && $('jar')) Jar.mount($('jar'), { year: window.YEAR }); };
    if (window.Jar) return put(); if (gameJs.jar) return; gameJs.jar = 1;
    document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: at + 'jar.css' + V })); document.head.appendChild(Object.assign(document.createElement('script'), { src: at + 'jar.js' + V, onload: put, onerror: () => { gameJs.jar = 0; } })); }
  // Games tab: the year's badge systems, then every game on the Games page (games/list.js).
  function gamesTab() {
    if (!window.GAME_LIST && !gameJs.list) { gameJs.list = 1; const sc = document.createElement('script'); sc.src = window.SITE_ROOT + 'games/list.js?v=2'; sc.onload = () => { if (cur === 'games') draw(); }; document.head.appendChild(sc); }
    return games() + `<style>.gms{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px;margin-top:12px}.gms a{display:block;overflow:hidden;border:2px solid #d9c9b0;border-radius:12px;background:#fff;color:#140e0b;text-decoration:none;font-size:16px}.gms a:hover{border-color:#cf7a3c}.gms img{display:block;width:100%;height:auto;aspect-ratio:8/5;object-fit:cover}.gms div{padding:10px 14px 14px}.gms b{display:block;font:400 21px/1.25 Georgia,serif}.gms em{display:block;font-style:normal;font-weight:700;font-size:15px;color:#8a4a1c;margin:2px 0 4px}</style>
      <section class="card"><h2>All the games</h2><p>Any year can play any game.</p><div class="gms">${(window.GAME_LIST || []).map(g => `<a href="${window.SITE_ROOT + g.url}"><img src="${window.SITE_ROOT}games/img/${esc(g.img)}" alt="" width="640" height="400"><div><b>${esc(g.name)}</b><em>${g.with ? 'Goes with ' + esc(g.with) : 'For every unit'}</em>${esc(g.about)}</div></a>`).join('')}</div></section>`;
  }
  // How the year is assessed: internals from each unit's (or topic's) taskInfo.standard, exams from the course's overview.
  // Units that share a standard (Year 13's Term 1 choices) share a row.
  function assessTable() {
    const O = C.overview, rows = [];
    const open = [].concat(...TERMS.map(t => openPick(t).map(p => p.units)));  // a choice not made yet: show all of its units
    C.units.filter(u => vis().indexOf(u) >= 0 || [].concat(...open).indexOf(u.id) >= 0).forEach(u => {
      const T = u.taskInfo || ((u.options || []).find(o => o.taskInfo) || {}).taskInfo, m = T && /^(.*?), version \d+: (.*) \((\d+) credits\)$/.exec(T.standard);
      if (m) { const std = m[1] + ': ' + m[2], r = rows.find(x => x.std === std); if (r) r.names.push(u.name); else rows.push({ names: [u.name], std, credits: m[3], how: 'Internal' }); }
      O.exams.filter(x => x.unit === u.id).forEach(x => rows.push({ names: [u.name], std: x.std, credits: x.credits, how: x.how || 'Exam' }));
    });
    return `<section class="card" id="c-year"><h2>How the year is assessed</h2>
        <div style="overflow-x:auto"><table><thead><tr><th>Unit</th><th>Standard</th><th>Credits</th><th>How</th></tr></thead><tbody>
        ${rows.map(r => `<tr><td><b>${r.names.map(esc).join('</b> or <b>')}</b></td><td>${esc(r.std)}</td><td>${esc(r.credits)}</td><td>${r.how}</td></tr>`).join('')}</tbody></table></div>
        ${O.note ? `<p>${esc(O.note)}</p>` : ''}
        <p>The task, the marking schedule and your Doc are on each unit’s Assessment tab. Past papers and essay plans for the exams are in the <a href="${window.SITE_ROOT}exam-room/">Exam room</a>.</p>
      </section>`;
  }
  function overview() {
    const O = C.overview;
    return `<section class="card"><h2>${esc(C.title)}</h2>
        ${O.intro.map(p => `<p>${esc(p)}</p>`).join('')}
        <h3>Big questions for the year</h3>
        <ul>${O.questions.map(q => `<li>${esc(q)}</li>`).join('')}</ul>
      </section>
      <section class="card"><h2>Where we are up to</h2>
        <div class="path">${vis().map(u => { const st = unitDone(u) ? 'done' : state(u); return `<button class="nd ${st}" data-go="${u.id}"><small>${st === 'now' ? 'We are here' : st === 'done' ? 'Done' : esc(termLabel(u))}</small><b>${esc(u.name)}</b></button>`; }).join('')}</div>
        ${hereLine()}
      </section>
      ${games()}<section class="card" id="maps"><h2>Maps</h2>
        <p>Click a place to see what happened there and which pages it is on, or follow a journey stop by stop.</p>
        <div class="row"><a class="btn alt" href="${window.SITE_ROOT}maps/#year/${C.units[0].id.slice(0, 3)}">Open the maps</a> <a class="btn ghost" href="${window.SITE_ROOT}maps/memory/?year=${C.units[0].id.slice(0, 3)}">Maps from memory</a></div>
      </section>
      <section class="card" id="trees"><h2>Family trees</h2>
        <p>The gods, the house of Atreus, the royal family of Troy and Alexander’s family. Click a person to see who they are and which pages they are on.</p>
        <div class="row"><a class="btn alt" href="${window.SITE_ROOT}trees/#${{ y11: 'first-gods', y12: 'olympians', y13: 'alexander' }[C.units[0].id.slice(0, 3)]}">Open the family trees</a></div>
      </section>
      <section class="card" id="timeline"><h2>Timeline</h2>
        <p>See which came first, and how many years are between the people and events in your units.</p>
        <div class="row"><a class="btn alt" href="${window.SITE_ROOT}timeline/?show=${C.units[0].id.slice(0, 3)}">Open the timeline</a></div>
      </section>
      <section class="card" id="scholars"><h2>Scholar bank</h2>
        <p>What the scholars in your units argue, who disagrees with them, and how to use them in an essay.</p>
        <div class="row"><a class="btn alt" href="${window.SITE_ROOT}scholars/#debates/${C.units[0].id.slice(0, 3)}">Open the scholar bank</a></div>
      </section>
      <section class="card"><h2>Units</h2>
        <div class="ulist">${TERMS.map(t => openPick(t).map(p => `<button data-go="hub" class="pickme">${esc(p.name)}: choose yours<span>${esc(p.about || '')}</span></button>`).join('') + tUnits(t).filter(u => (u.terms || [])[0] === t).map(u => `<button data-go="${u.id}">${esc(u.name)}<span>${esc(termLabel(u))} · ${unitInfo(u)}</span><span class="uabout">${esc(O.units[u.id] || '')}</span></button>`).join('')).join('')}</div>
      </section>
      ${assessTable()}
      <section class="card"><h2>Your work and feedback</h2>
        <p>Your teacher’s marks and comments, your assessment Docs and your scores are all on My work.</p>
        <div class="row"><a class="btn alt" href="${MW}#${C.units[0].id}">Open My work</a></div>
      </section>`;
  }

  // Each card (Doc, multiple choice, short answers) has its own set tabs when a unit has more than one set.
  const KINDS = { doc: 'My assessment Doc', mcq: 'Multiple choice', sa: 'Short answers', dnd: 'Drag and drop' };
  function setTabs(u, kind) {
    const ss = unitSets(u); if (ss.length < 2) return '';
    const S = curSet(u, kind);
    return `<div class="tabs sm settabs" data-kind="${kind}">${ss.map((x, i) => `<button data-s="${i}" aria-selected="${x.id === S.id}">${esc(x.name)}</button>`).join('')}</div>`;
  }
  function about(u, kind) { const S = curSet(u, kind); return unitSets(u).length > 1 && S.about ? `<p class="msg">${esc(S.about)}</p>` : ''; }
  function cardDoc(u) {
    if (!unitAssess(u).length) return u.exam ? (u.examInfo ? cardExam(u) : `<section class="card exam" id="c-doc"><h2>Exam unit</h2><p>${esc(u.name)} is assessed in the external exam, so there is no assessment Doc. Use the questions in Coursework to practise.</p></section>`) : '';
    const S = curSet(u, 'doc');
    return `<section class="card" id="c-doc"><h2>${KINDS.doc}</h2>${setTabs(u, 'doc')}<div id="docin">${S.assess ? docHtml(u, S.assess) : '<p class="wait">This set has no assessment Doc.</p>'}</div></section>`;
  }
  // Unit with taskInfo in its tasks.js: the assessment task, question prompts, schedule and exemplar, shown above the student's Doc.
  // pages: the booklet pages that go with a part; pressing one opens it in Coursework (see .pglink in draw).
  function cardTask(u) {
    const x = u.taskInfo; if (!x) return '';
    const G = ['Achieved', 'Merit', 'Excellence'], ps = a => a.map(p => `<p>${esc(p)}</p>`).join(''), ul = a => `<ul>${a.map(q => `<li>${esc(q)}</li>`).join('')}</ul>`;
    const links = a => !a.length ? '' : `<p class="tklinks">${a.map(url => { const pg = u.pages.find(p => p.url === url); return `<button class="pglink" data-url="${esc(url)}">Read ${esc(pg.name)}</button>`; }).join('')}</p>`;
    const cols = a => `<div class="tkcols">${a.map((c, i) => `<section><h3>${G[i]}</h3>${c}</section>`).join('')}</div>`;
    const fold = (id, t, html) => `<details class="card tkfold" id="${id}"><summary>${t}</summary>${html}</details>`;
    const draftNote = t => !t ? '' : SP.user && SP.user.teacher ? `<div class="tkbox"><p><b>Draft for Nic to check.</b> ${esc(t)}</p></div>` : '<p class="msg">Your teacher hasn’t checked this yet.</p>';
    // exemplarDraft: the same, for the exemplar only. A task with no intro has no question prompts.
    // draft: words Claude wrote that Nic has not checked yet; a note at the top says so until that line is taken out of tasks.js. Students only see that it hasn't been checked.
    return `<section class="card" id="c-task"><h2>The task${x.draft ? ' <span class="ph">Draft</span>' : ''}</h2>
        ${draftNote(x.draft)}
        <p class="msg">${esc(x.standard)} · ${esc(x.level)}</p>
        <p class="lede"><b>${esc(x.lead)}</b></p>${ps(x.task)}${x.exam ? `<p>${esc(x.exam)}</p>` : ''}
        ${x.ideas ? `<div class="tkbox"><h3>${esc(x.ideasName)}</h3>${ul(x.ideas)}</div>` : ''}${x.thinking ? `<div class="tkbox"><h3>${esc(x.thinkingName || 'Thinking sociologically')}</h3>${ps(x.thinking)}</div>` : ''}
        <div class="row"><button class="btn alt" id="todoc">Go to my Doc ↓</button></div></section>
      ${!x.intro ? '' : `<section class="card" id="c-prompts"><h2>Question prompts</h2>
        <div class="tkbox"><h3>${esc(x.intro.name)}</h3><p>${esc(x.intro.prompts[0])}</p>${ul(x.intro.prompts.slice(1))}${links(x.intro.pages)}</div>
        ${x.steps.map(st => `<p style="margin:18px 0 8px"><b>${esc(st.head)}</b></p>
        <div class="tkgrid">${st.parts.map(p => `<section><h3>${esc(p.name)}</h3>${p.about ? `<p>${esc(p.about)}</p>` : ''}${p.groups.map(([h, qs]) => (h ? `<p class="grp">${esc(h)}</p>` : '') + ul(qs)).join('')}${links(p.pages)}</section>`).join('')}</div>`).join('')}
        ${x.sources ? `<div class="tkbox"><h3>Key sources</h3>${ul(x.sources)}</div>` : ''}</section>`}
      ${fold('c-sched', 'Assessment schedule: how it is marked', cols(x.criteria.map((c, i) => `<p><b>${esc(c)}</b></p>` + x.schedule.map(r => ul(r[i])).join(''))))}
      ${x.exemplar ? fold('c-exem', 'Exemplar: what each grade looks like', draftNote(x.exemplarDraft) + (x.exemplarNote ? `<p>${esc(x.exemplarNote)}</p>` : '') + cols(x.exemplar.map(ps))) : ''}`;
  }
  // The exam's themes and past questions. Used by an exam unit, and by a unit with an optional exam.
  function examPapers(x) {
    return `${(x.about || []).map(p => `<p>${esc(p)}</p>`).join('')}<p><b>${esc(x.themesName || 'The four themes')}</b></p>${x.themesNote ? `<p>${esc(x.themesNote)}</p>` : ''}<ul>${x.themes.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <p style="margin-top:14px"><b>Past exam questions</b> (${esc(x.papersNote || 'practise planning an answer to one from each paper')})</p>
      ${x.papers.map(p => `<details style="margin-top:6px"><summary>${esc(p.name)}</summary><ol>${p.qs.map(q => `<li>${esc(q)}</li>`).join('')}</ol></details>`).join('')}`;
  }
  // optExam: { name, about, choices: [{ name, about, from (a unit with examInfo) or its own examInfo }] }. The external exam that goes with an
  // internally assessed unit, when which exam a student sits depends on the student. Shown under the Doc.
  function cardOptExam(u) {
    const o = u.optExam; if (!o) return '';
    const info = c => c.examInfo || Object.values(window.COURSES).flatMap(x => x.units).find(v => v.id === c.from).examInfo;
    return `<section class="card exam" id="c-optexam"><h2>${esc(o.name)}</h2>${o.about.map(p => `<p>${esc(p)}</p>`).join('')}
      ${o.choices.map(c => `<h3>${esc(c.name)}</h3>${c.about.map(p => `<p>${esc(p)}</p>`).join('')}${examPapers(info(c))}`).join('')}</section>`;
  }
  // Exam unit with examInfo (themes + past papers) in its tasks.js: what the exam asks, for practice. Nothing is sent.
  function cardExam(u) {
    const x = u.examInfo;
    return `<section class="card exam" id="c-doc"><h2>Exam unit</h2>
      <p>${esc(u.name)} is assessed in the external exam, so there is no assessment Doc. In the exam you choose ONE question. Your short answers in Coursework build the evidence you will use.</p>
      ${examPapers(x)}
    </section>`;
  }
  // examRoom: this unit's text in the exam room (exam-room/), or a list when students sit different exams on it (who = the button's words). External exams only.
  function cardExamRoom(u) {
    const a = [].concat(u.examRoom || []); if (!a.length) return '';
    return `<section class="card" id="c-examroom"><h2>Exam room</h2><p>Practise for the external exam (${esc(a.map(x => x.std).join(' or '))}): past papers with a timer, essay plans, and quotes to learn.</p><div class="row">${a.map(x => `<a class="btn alt" href="${window.SITE_ROOT}exam-room/#${esc(x.id)}">${x.who ? `${esc(x.who)}: ${esc(x.std)}` : 'Open the exam room'}</a>`).join('')}</div></section>`;
  }
  function cardMcq(u) {
    const m = curSet(u, 'mcq').mcq;
    return `<section class="card" id="c-mcq"><h2>${KINDS.mcq} <span class="ph">Sample</span></h2>${setTabs(u, 'mcq')}${about(u, 'mcq')}
        <p>${esc(m.set)}: answer from memory, then press Check.</p>
        ${m.qs.map((x, i) => `<div class="q" data-i="${i}"><b>${i + 1}. ${esc(x.q)}</b><div class="opts">${x.o.map((o, j) => `<label><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join('')}</div><div class="fbk"></div></div>`).join('')}
        <div class="row"><button class="btn" id="chk">Check</button><button class="btn ghost" id="again" hidden>Try again</button><span class="msg" id="mmsg"></span></div>
      </section>`;
  }
  function cardSa(u) {
    const S = curSet(u, 'sa');
    return `<section class="card" id="c-sa"><h2>${KINDS.sa} <span class="ph">Sample</span></h2>${setTabs(u, 'sa')}${about(u, 'sa')}
      ${S.sa.map((s, k) => `<div class="sa" data-task="${esc(s.task)}" style="margin-top:${k ? 26 : 10}px">
        <p><b>${esc(s.q)}</b></p>
        <textarea aria-label="Your answer"></textarea>
        <div class="row"><button class="btn go">Submit</button><span class="msg"></span></div>
        ${s.model && s.checks ? `<details class="selfchk" hidden><summary>Check your answer</summary>
          <p class="msg">Read the model answer, then tick each thing your answer did. Then improve your answer above and resubmit if you want.</p>
          <div class="model"><b>Model answer</b><br>${esc(s.model)}</div>
          ${s.checks.map((c, i) => `<label class="ck"><input type="checkbox" data-i="${i}"> ${esc(c)}</label>`).join('')}
          <div class="row"><button class="btn ghost scsave">Save my self-check</button><span class="msg scmsg"></span></div></details>` : ''}</div>`).join('')}
        <p class="msg" style="margin-top:12px">Your teacher’s feedback appears on <a href="${MW}#${u.id}">My work</a>.</p></section>`;
  }
  // Unit page: a folder unit's content.html, loaded once and kept. Only its <article id="unit-page"> is used.
  const pages = {};
  // What a unit embeds: its topic's site (options units) or its own booklet pages (unit.site, e.g. units/y11-rr/).
  const siteOf = u => u.opt || (u.site ? { id: 'pages', site: u.site, siteName: u.siteName || u.name, name: u.name, own: true } : null);
  const EMB = SP.view ? 'sv_emb:' : 'emb:';   // student view keeps its own places (student-view.js)
  const embKey = u => EMB + (u.key || u.id);
  function cardPage(u) {
    const es = siteOf(u);
    if (es) { const home = SITE_ROOT + es.site, last = localStorage.getItem(embKey(u));
      return `<section class="card embed" id="c-page"><div class="ebar"><h2>${esc(es.siteName || es.name)}</h2>
          <button class="btn ghost" id="ehome">${es.own ? 'All sections' : 'Topic home'}</button><button class="btn alt" id="efs">Full screen</button><a class="btn ghost" id="efull" href="${esc(last || home)}" target="_blank" rel="noopener">Open in a new tab</a></div>
        <iframe id="eframe" data-opt="${esc(es.id)}" title="${esc(es.siteName || es.name)}" src="${esc(last || home)}"></iframe></section>`; }
    if (!u.folder) return '';
    const p = pages[u.id];
    return `<section class="card" id="c-page"><details class="upage" open><summary>Unit page</summary>
        <div class="upbody">${p == null ? '<p class="wait">Loading the unit page…</p>' : p}</div>
        <p class="msg"><a href="${esc(unitPath(u, 'content.html'))}" target="_blank" rel="noopener">Open the unit page on its own</a></p></details></section>`;
  }
  async function loadPage(u) {
    if (!u.folder || pages[u.id] != null) return;
    try {
      const html = await fetch(unitPath(u, 'content.html') + '?v=' + (u.v || 1)).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); });
      const a = new DOMParser().parseFromString(html, 'text/html').getElementById('unit-page');
      pages[u.id] = a ? a.innerHTML : '<p class="wait">This unit page has no unit-page section yet.</p>';
    } catch (e) { pages[u.id] = '<p class="wait">Couldn’t load the unit page.</p>'; }
    const b = cur === u.id && $('c-page'); if (b) b.querySelector('.upbody').innerHTML = pages[u.id];
  }
  // Embedded topic site (same website, so the sign-in and saved answers are shared). The frame grows to fit its page,
  // remembers the last page, and sends links that leave the topic site to the whole window.
  function wireEmbed(u) {
    const f = $('eframe'), es = siteOf(u); if (!f || !es) return;
    const home = new URL(SITE_ROOT + es.site, location.href).pathname;
    let ro = null, first = true;
    const fit = () => { try { const d = f.contentDocument; if (d && d.documentElement) f.style.height = Math.max(600, d.documentElement.scrollHeight) + 'px'; } catch (e) {} };
    f.onload = () => {
      let w; try { w = f.contentWindow.location; } catch (e) { return; }
      if (w.pathname.indexOf(home) !== 0) { location.href = w.href; return; }
      localStorage.setItem(embKey(u), w.href); const full = $('efull'); if (full) full.href = w.href;
      markPage(u, w.pathname);
      const d = f.contentDocument; d.documentElement.classList.add('in-lms');
      // Links out of the topic site (e.g. the GGHS Classics home link) open in the whole window, not inside the frame.
      d.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href]'); if (!a || a.target) return;
        const to = new URL(a.href, w.href); if (to.origin === location.origin && to.pathname.indexOf(home) !== 0) { e.preventDefault(); location.href = to.href; } });
      // Links that leave with target="_top" to this same year page (e.g. "Open the Tasks tab") switch tabs here instead of reloading.
      d.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[target=_top]'); if (!a) return;
        const to = new URL(a.href, w.href); if (to.pathname === location.pathname && to.hash) { e.preventDefault(); location.hash = to.hash.slice(1); window.scrollTo(0, 0); } });
      fit(); if (ro) ro.disconnect(); if (window.ResizeObserver) { ro = new ResizeObserver(fit); ro.observe(d.body); }
      setTimeout(fit, 400); setTimeout(fit, 1500);
      if (!first) f.scrollIntoView({ block: 'start' }); first = false;
    };
    $('ehome').onclick = () => { f.src = SITE_ROOT + es.site; };
    const fs = $('efs'); if (!f.requestFullscreen) fs.hidden = true; else fs.onclick = () => f.requestFullscreen().catch(() => {});
  }
  // ---- Course selector hub: "Choose my units" ----
  // Groups the student chooses in: the course's pick groups, then the topic choice of every unit with options they take.
  function hubGroups() {
    const g = (C.picks || []).map(p => ({ id: p.id, name: p.name, term: p.term, about: p.about, opts: p.units.map(id => { const u = C.units[ui[id]]; return { id, name: u.name, blurb: u.blurb || u.group }; }) }));
    vis().filter(u => u.options).forEach(u => g.push({ id: u.id, name: u.name + ' topic', term: (u.terms || [])[0], about: 'Choose your topic for ' + u.name + '.', opts: u.options.map(o => ({ id: o.id, name: o.name, blurb: o.about })) }));
    return g;
  }
  const isClosed = id => !!(portal && (portal.closed || []).indexOf(id) >= 0);
  function hubHtml() {
    const head = `<section class="card hub"><h2>Choose my units</h2>
      <p>Some units are compulsory. An optional extra is there if you want it. For the others, pick the one you want: tap <b>Add</b>, or drag a card into <b>My year</b>. You can change your mind until your teacher closes the choice.</p>`;
    if (!SP.user) return head + '<p><b>Sign in to choose your units.</b></p><div class="gbtn"></div></section>';
    if (!portal) return head + '<p class="wait">Loading your choices…</p></section>';
    if (portal.error) return head + '<p class="wait">Couldn’t load your choices: ' + esc(portal.error) + '</p></section>';
    const ch = portal.choices || {}, groups = hubGroups();
    const left = groups.map(g => `<div class="hgrp"><div class="grp">Term ${g.term} · ${esc(g.name)} · pick 1${isClosed(g.id) ? ' · closed' : ''}</div>
        ${g.opts.map(o => { const on = ch[g.id] === o.id; return `<div class="hcard${on ? ' on' : ''}" draggable="${!on && !isClosed(g.id)}" data-g="${g.id}" data-o="${esc(o.id)}"><b>${esc(o.name)}</b><span>${esc(o.blurb || '')}</span>
          ${on ? '<em>In my year ✓</em>' : isClosed(g.id) ? '<em>Closed by your teacher</em>' : `<button class="btn ghost hadd">Add</button>`}</div>`; }).join('')}</div>`).join('');
    const right = TERMS.map(t => {
      const comp = vis().filter(u => (u.terms || [])[0] === t);
      const slots = groups.filter(g => g.term === t && !ch[g.id] && (C.picks || []).some(p => p.id === g.id));
      return `<div class="hterm"><div class="grp">Term ${t}</div>
        ${comp.map(u => { const p = pickOf(C, u), tg = u.options && groups.find(g => g.id === u.id), topic = tg && tg.opts.find(o => o.id === ch[u.id]);
          return `<div class="hmine"><b>${esc(u.name)}</b><span>${p ? 'Your choice' : u.optional ? 'Optional extra · exam' : u.exam ? 'Compulsory · exam' : 'Compulsory'}</span>${tg ? `<span class="htopic">${topic ? 'Topic: ' + esc(topic.name) : '<i>Topic: not chosen yet</i>'}</span>` : ''}</div>`; }).join('')}
        ${slots.map(g => `<div class="hslot" data-g="${g.id}">Drop your ${esc(g.name.toLowerCase())} here</div>`).join('')}</div>`; }).join('');
    return head + `<div class="hub2"><div><h3>Units to choose from</h3>${left}</div><div class="myyear" id="myyear"><h3>My year</h3>${right}</div></div>
      <div class="row"><span class="msg" id="hmsg"></span></div></section>`;
  }
  async function pick(g, o) {
    const m = $('hmsg'); if (m) m.textContent = 'Saving…';
    try { const j = await SP.call('choose', { unit: g, option: o }); portal.choices = j.choices; portal.closed = j.closed || portal.closed; draw(); const m2 = $('hmsg'); if (m2) m2.textContent = 'Saved.'; }
    catch (e) { const m2 = $('hmsg'); if (m2) m2.textContent = e.message; }
  }
  function wireHub() {
    const el = $('unit'); gbtn(el.querySelector('.gbtn'));
    el.querySelectorAll('.hadd').forEach(b => b.onclick = () => { const c = b.closest('.hcard'); pick(c.dataset.g, c.dataset.o); });
    let drag = null;
    el.querySelectorAll('.hcard[draggable=true]').forEach(c => c.addEventListener('dragstart', e => { drag = c; e.dataTransfer.setData('text/plain', c.dataset.o); }));
    const zone = $('myyear'); if (!zone) return;
    zone.addEventListener('dragover', e => { if (drag) { e.preventDefault(); zone.classList.add('over'); } });
    zone.addEventListener('dragleave', () => zone.classList.remove('over'));
    zone.addEventListener('drop', e => { e.preventDefault(); zone.classList.remove('over'); if (drag) pick(drag.dataset.g, drag.dataset.o); drag = null; });
  }
  function unitTabs() {
    const list = tUnits(term);
    const op = openPick(term);
    return list.length || op.length ? `<div class="tabs sm" id="utabs">${list.map(u => `<button data-go="t${term}/${u.id}" aria-selected="${u.id === cur}">${esc(u.name)}${u.optional ? ' <span class="tspan">Optional</span>' : ''}${(u.terms || []).length > 1 ? ` <span class="tspan">${esc(termLabel(u))}</span>` : ''}</button>`).join('')}${op.map(p => `<button data-go="hub" aria-selected="false">+ ${esc(p.name)}</button>`).join('')}</div>` : '';
  }
  // Options units: which topic this student has (from the server), the part tabs, and the Choose your topic card.
  const chosen = u => portal && portal.choices && (u.options || []).find(o => o.id === portal.choices[u.id]);
  // part: 'content' (the topic site), 'assess' (mini task tracker + assignment Doc) or 'shared'.
  // The shared part shows only when the unit's tasks.js says sharedReady: true (it holds sample questions until then).
  const partOf = u => { const o = chosen(u), p = part[u.id] || 'content'; return p === 'shared' && !u.sharedReady || p === 'assess' && !o ? 'content' : p; };
  const viewUnit = u => { if (!u.options || partOf(u) === 'shared') return u; const o = chosen(u); return o ? optionUnit(u, o) : null; };
  function pageTabs(u) {
    const p = part[u.id] === 'tasks' ? 'tasks' : 'content', b = (id, t) => `<button data-p="${id}" aria-selected="${p === id}">${t}</button>`;
    return `<div class="tabs sm" id="ptabs">${b('content', 'Coursework')}${b('tasks', 'Assessment')}</div>`;
  }
  // Highlight the tracker node of the page open in the frame.
  function markPage(u, path) {
    if (u.opt || !u.pages) return;
    document.querySelectorAll('#c-track .pgnd').forEach(n => n.classList.toggle('open', path.replace(/index\.html$/, '').endsWith('/' + u.site + n.dataset.url)));
  }
  function partTabs(u) {
    const o = chosen(u), p = partOf(u), b = (id, t) => `<button data-p="${id}" aria-selected="${p === id}">${t}</button>`;
    return `<div class="tabs sm" id="ptabs">${o ? b('content', 'Content: ' + esc(o.name)) + b('assess', 'Assessment') : b('content', 'Choose your topic')}${u.sharedReady ? b('shared', 'Shared part') : ''}</div>`;
  }
  // Assessment tab: every page of the topic site is a mini task (its thick description box).
  const miniSubs = p => ((portal && portal.subs) || []).filter(x => String(x.page) === p.id);
  function cardMinis(v) {
    const o = v.opt, ps = o.pages || [];
    if (!SP.user) return '<section class="card"><h2>Mini tasks</h2><p>Sign in to see your mini tasks.</p></section>';
    if (!portal) return '<section class="card"><h2>Mini tasks</h2><p class="wait">Loading your mini tasks…</p></section>';
    const st = p => { const it = miniSubs(p), l = it[it.length - 1], fb = it.filter(x => x.mark || x.comment).pop();
      return p.read ? { c: 'm0', t: 'Just to read' } : fb ? { c: 'm3', t: fb.mark ? 'Mark: ' + fb.mark : 'Feedback' } : l ? { c: 'm2', t: 'Submitted ' + when(l.time) } : { c: 'm0', t: 'Not started' }; };
    const ask = askPages(o), done = ask.filter(p => miniSubs(p).length).length, marked = ps.filter(p => st(p).c === 'm3').length;
    const groups = [...new Set(ps.map(p => p.path))];
    return `<section class="card" id="c-minis"><h2>Mini tasks: ${esc(o.siteName || o.name)}</h2>
      <p>${o.miniNote ? esc(o.miniNote) : `Each page of ${esc(o.siteName || o.name)} has a thick description box at the bottom.`} You have submitted <b>${done} of ${ask.length}</b>${marked ? `, and <b>${marked}</b> have feedback` : ''}. Tap a page to open it in Content.</p>
      <div class="mbar"><span style="width:${ask.length ? Math.round(100 * done / ask.length) : 0}%"></span></div>
      ${groups.map(g => `<div class="grp">${esc(g)}${o.paths && o.paths[g] ? ' · ' + esc(o.paths[g]) : ''}</div><div class="minis">${ps.filter(p => p.path === g).map(p => { const x = st(p); return `<button class="mini ${x.c}" data-url="${esc(p.url)}"><b>${esc(p.name)}</b><span>${esc(x.t)}</span></button>`; }).join('')}</div>`).join('')}
      <p class="msg" style="margin-top:12px">Your teacher’s comments are on <a href="${MW}#${v.id}">My work</a>.</p></section>`;
  }
  function wireMinis(v) {
    $('unit').querySelectorAll('.mini').forEach(b => b.onclick = () => { localStorage.setItem(EMB + v.key, SITE_ROOT + v.opt.site + b.dataset.url); part[v.id] = 'content'; draw(); window.scrollTo(0, 0); });
  }
  function chooseHtml(u) {
    let body;
    if (!SP.user) body = '<p><b>Sign in to choose your topic.</b> Press the Google button below (or at the top right).</p><div class="gbtn"></div>';
    else if (!portal) body = '<p class="wait">Loading…</p>';
    else if (portal.error) body = '<p class="wait">Couldn’t load your topic: ' + esc(portal.error) + '</p>';
    else body = `<p>Pick the topic you want to study. You can change it later on Choose my units, until your teacher closes the choice.</p>
        <div class="opts2">${u.options.map(o => `<div class="opt"><h3>${esc(o.name)}</h3><p>${esc(o.about)}</p>
          <div class="row"><button class="btn pick" data-o="${esc(o.id)}">Choose ${esc(o.name)}</button><a class="btn ghost" href="${esc(SITE_ROOT + o.site)}" target="_blank" rel="noopener">Look at ${esc(o.siteName || 'the site')}</a></div></div>`).join('')}</div>
        <div class="row"><span class="msg" id="cmsg"></span></div>`;
    return `<section class="card" id="c-choose"><h2>${esc(u.name)}: choose your topic <span class="ph">${esc(termLabel(u))}</span></h2>${body}
      ${u.sharedReady ? '<p class="msg">Until you choose, you can still do the <b>Shared part</b> (the tab above).</p>' : ''}</section>`;
  }
  function wireChoose(u) {
    $('unit').querySelectorAll('.pick').forEach(b => b.onclick = async () => {
      const o = u.options.find(x => x.id === b.dataset.o), m = $('cmsg');
      if (!b.dataset.sure) { $('unit').querySelectorAll('.pick').forEach(x => { delete x.dataset.sure; x.textContent = 'Choose ' + u.options.find(y => y.id === x.dataset.o).name; }); b.dataset.sure = 1; b.textContent = 'Yes, choose ' + o.name; m.textContent = 'Press again to confirm.'; return; }
      b.disabled = true; m.textContent = 'Saving…';
      try { const j = await SP.call('choose', { unit: u.id, option: o.id }); portal.choices = j.choices; part[u.id] = 'content'; draw(); }
      catch (e) { m.textContent = e.message; b.disabled = false; }
    });
  }
  // "One thing I'll do differently" from the End of unit page of the unit before (units/end-of-unit.js), until the student hides it.
  const goalOff = u => 'goal_off_' + u.id + '_' + ((SP.user || {}).email || '');
  function goalLine(u) {
    const list = vis(), prev = list[list.findIndex(x => x.id === u.id) - 1], G = (SP.user && portal && portal.goals) || {}, g = prev && (G[prev.id] || G[prev.id + '-' + ((portal && portal.choices) || {})[prev.id]]);
    if (!g || localStorage.getItem(goalOff(u))) return '';
    return `<div class="fb"><b>After ${esc(prev.name)}, you said you’d do this differently:</b><br>${esc(g)}<div class="row"><button class="btn ghost goalhide" data-u="${u.id}">Hide this</button></div></div>`;
  }
  // The End of unit page opens in the Coursework frame like the booklet pages. A topic with its own website opens it as a page.
  document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('.endlink'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey || !(cur in ui)) return;
    const U = C.units[ui[cur]], v = viewUnit(U), es = v && siteOf(v); if (!es || a.href.indexOf(new URL(SITE_ROOT + es.site, location.href).href) !== 0) return;
    e.preventDefault(); localStorage.setItem(embKey(v), a.href); part[U.id] = 'content'; draw(); });
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.goalhide'); if (!b) return; localStorage.setItem(goalOff({ id: b.dataset.u }), '1'); b.closest('.goalbox').innerHTML = ''; });
  const endBits = u => (endUrl(u.opt || u) ? `<p class="msg">Finished the unit? <a class="endlink" href="${esc(SITE_ROOT + endUrl(u.opt || u))}">End of unit: look back</a></p>` : '') + `<div class="goalbox">${goalLine(u)}</div>`;
  function trackCard(u) {
    return `<section class="card" id="c-track"><h2>${esc(u.opt ? u.name + ': ' + u.opt.name : u.name)} <span class="ph">${esc(termLabel(u))}</span></h2>
        <div class="path">${u.booklet.map((b, i) => { const st = unitDone(u) ? 'done' : state(u, i), pg = !u.opt && u.site && (u.pages || [])[i];
          return pg ? `<button class="nd ${st} pgnd" data-url="${esc(pg.url)}" title="Open ${esc(b)}"><small>${st === 'now' ? 'We are here' : st === 'done' ? 'Done' : '&nbsp;'}</small><b>${esc(b)}</b></button>`
            : `<div class="nd ${st}"><small>${st === 'now' ? 'We are here' : st === 'done' ? 'Done' : '&nbsp;'}</small><b>${esc(b)}</b></div>`; }).join('')}</div>
        ${!u.opt && u.site && u.pages ? '<p class="msg">Tap a section to open its page.</p>' : ''}
        ${hereLine(u)}
        ${endBits(u)}
      </section>`;
  }
  function unitHtml(u) {
    return `${trackCard(u)}
      ${cardPage(u)}${cardDoc(u)}${cardMcq(u)}${cardSa(u)}
      ${cardDnd(u)}`;
  }
  function cardDnd(u) {
    const d = curSet(u, 'dnd').dnd; if (!d) return '';
    return `<section class="card dnd" id="c-dnd"><h2>Drag and drop <span class="ph">Sample</span></h2>${setTabs(u, 'dnd')}${about(u, 'dnd')}
        <p>Match each term to its meaning. Drag a term into a box, or tap a term and then tap a box.</p>
        <div class="bank" id="bank"></div>
        ${d.pairs.map((p, i) => `<div class="pair"><div class="slot" data-i="${i}" aria-label="Box for meaning ${i + 1}"></div><div class="mean">${esc(p[1])}</div></div>`).join('')}
        <div class="row"><button class="btn" id="dchk">Check</button><button class="btn ghost" id="dagain" hidden>Try again</button><span class="msg" id="dmsg"></span></div>
      </section>`;
  }
  function switchSet(u, kind, i) {
    setIx[(u.key || u.id) + ':' + kind] = i;
    const el = $('c-' + kind), t = document.createElement('div');
    t.innerHTML = ({ doc: cardDoc, mcq: cardMcq, sa: cardSa, dnd: cardDnd })[kind](u);
    el.replaceWith(t.firstElementChild);
    ({ doc: wireDoc, mcq: wireMcq, sa: u => { wireSa(u); fillSa(u); }, dnd: wireDnd })[kind](u);
  }

  function docStatus(x) {
    if (!x) return '<span class="status s0">Not started</span>';
    if (x.mark || x.comment) return '<span class="status s3">Marked</span>';
    if (x.submitted) return '<span class="status s2">Submitted ' + esc(when(x.submitted)) + '</span>';
    return '<span class="status s1">In progress</span>';
  }
  function docHtml(u, aid) {
    if (!SP.user) return '<p><b>You’re not signed in yet.</b> Press the Google button below (or at the top right, where it may say “Sign in as …”) to create or open your Doc.</p><div class="gbtn"></div>';
    if (!portal) return '<p class="wait">Loading your Doc…</p>';
    if (portal.error) return '<p class="wait">Couldn’t load your Doc: ' + esc(portal.error) + ' Try signing out and in again, then reload the page.</p>';
    const a = portal.assess[aid], x = portal.docs[aid];
    if (!a) return '<p class="wait">This assessment isn’t set up on the server yet. Tell your teacher. <span class="sm">(The server is still running an older version.)</span></p>';
    return `<p><b>${esc(a.title)}</b></p>
      <div class="row" style="margin-top:0">${docStatus(x)}${a.due ? '<span class="msg">Due ' + esc(a.due) + '</span>' : ''}</div>
      ${!x ? `<p>Your assessment is a Google Doc that your teacher owns. Create it once, then do all your work in it.</p><div class="row"><button class="btn alt" id="mk">Create my Doc</button><span class="msg" id="dm"></span></div>`
        : `<div class="row"><a class="btn alt" href="${esc(x.url)}" target="_blank" rel="noopener">Open my Doc</a>${x.submitted ? '' : '<button class="btn" id="sub">Submit (locks your Doc)</button>'}<span class="msg" id="dm"></span></div>
           ${x.submitted ? '<p class="msg">Your Doc is locked because you submitted it. Ask your teacher if you need to change it.</p>' : ''}
           ${x.mark || x.comment ? `<p class="msg">You have feedback: <a href="${MW}#${u.id}">see it on My work</a>.</p>` : ''}`}`;
  }
  function gbtn(g, n) { n = n || 0; if (!g || !g.isConnected) return; if (window.google && google.accounts) { try { google.accounts.id.renderButton(g, { theme: 'filled_black', size: 'large', text: 'signin_with', shape: 'pill' }); } catch (e) {} } else if (n < 20) setTimeout(() => gbtn(g, n + 1), 300); }
  function wireDoc(u) {
    const box = $('docin'), aid = curSet(u, 'doc').assess; if (!box || !aid) return;
    box.innerHTML = docHtml(u, aid);
    gbtn(box.querySelector('.gbtn'));
    const mk = $('mk'), sub = $('sub'), dm = $('dm');
    if (mk) mk.onclick = async () => { mk.disabled = true; dm.textContent = 'Making your Doc…'; try { await SP.call('opendoc', { aid }); await loadPortal(); } catch (e) { dm.textContent = e.message; mk.disabled = false; } };
    if (sub) sub.onclick = async () => { if (!sub.dataset.sure) { sub.dataset.sure = 1; sub.textContent = 'Yes, submit and lock it'; dm.textContent = 'You will not be able to edit after this.'; return; } sub.disabled = true; dm.textContent = 'Submitting…'; try { await SP.call('submitdoc', { aid }); await loadPortal(); } catch (e) { dm.textContent = e.message; sub.disabled = false; } };
  }

  function wireMcq(u) {
    const m = curSet(u, 'mcq').mcq, box = $('c-mcq');
    $('chk').onclick = async () => {
      let score = 0; const ans = []; let all = true;
      m.qs.forEach((x, i) => {
        const el = box.querySelector(`.q[data-i="${i}"]`), pick = el.querySelector('input:checked');
        if (!pick) { all = false; return; }
        const v = +pick.value; ans.push(v);
        el.classList.toggle('right', v === x.a); el.classList.toggle('wrong', v !== x.a);
        el.querySelector('.fbk').textContent = v === x.a ? 'Correct.' : 'Answer: ' + x.o[x.a];
        if (v === x.a) score++;
      });
      if (!all) { $('mmsg').textContent = 'Answer every question first.'; return; }
      $('mmsg').textContent = `You got ${score} out of ${m.qs.length}.`;
      $('chk').hidden = true; $('again').hidden = false;
      box.querySelectorAll('.q input').forEach(r => r.disabled = true);
      if (SP.user) { try { await SP.call('mcq', { page: u.id, set: m.set, score, total: m.qs.length, answers: ans }); $('mmsg').textContent += ' Saved.'; } catch (e) { $('mmsg').textContent += ' Not saved: ' + e.message; } }
      else $('mmsg').textContent += ' Sign in to save your score.';
    };
    $('again').onclick = () => {
      box.querySelectorAll('.q').forEach(el => { el.classList.remove('right', 'wrong'); el.querySelector('.fbk').textContent = ''; el.querySelectorAll('input').forEach(r => { r.disabled = false; r.checked = false; }); });
      $('chk').hidden = false; $('again').hidden = true; $('mmsg').textContent = '';
    };
  }

  // Self-check: after submitting, show the model answer and a tick-list; the ticks are saved on the latest submission.
  const selfText = (s, box) => { const t = [...box.querySelectorAll('.ck input')]; return `${t.filter(x => x.checked).length} of ${t.length}: ` + s.checks.map((c, i) => (t[i].checked ? '✓ ' : '✗ ') + c).join(' | '); };
  function wireSelf(u, card) {
    const box = card.querySelector('.selfchk'); if (!box) return;
    const s = curSet(u, 'sa').sa.find(x => x.task === card.dataset.task), m = box.querySelector('.scmsg');
    box.querySelector('.scsave').onclick = async () => {
      if (!SP.user) { m.textContent = 'Please sign in first.'; return; }
      m.textContent = 'Saving…';
      try { await SP.call('selfcheck', { page: u.id, task: s.task, self: selfText(s, box) }); m.textContent = 'Saved. Your teacher can see your self-check.'; }
      catch (e) { m.textContent = e.message; }
    };
  }
  const showSelf = (card, saved) => {
    const box = card.querySelector('.selfchk'); if (!box) return; box.hidden = false; box.open = !saved;
    if (saved) box.querySelectorAll('.ck input').forEach((x, i) => { const part = saved.split(': ').slice(1).join(': ').split(' | ')[i] || ''; x.checked = part.indexOf('✓') === 0; });
  };
  function wireSa(u) {
    $('unit').querySelectorAll('.sa').forEach(card => {
      wireSelf(u, card);
      const ta = card.querySelector('textarea'), btn = card.querySelector('.go'), msg = card.querySelector('.row .msg'), task = card.dataset.task;
      btn.onclick = async () => {
        if (!ta.value.trim()) { msg.textContent = 'Write something first.'; return; }
        if (!SP.user) { msg.textContent = 'Please sign in first.'; SP.signinPrompt(); return; }
        btn.disabled = true; msg.textContent = 'Sending…';
        try { await SP.call('submit', { page: u.id, title: C.year + ' · ' + u.name, task, text: ta.value }); msg.textContent = 'Submitted. You can edit and resubmit.'; btn.textContent = 'Resubmit'; showSelf(card); const m = card.querySelector('.scmsg'); if (m) m.textContent = 'Tick what this version does, then save.'; }
        catch (e) { msg.textContent = e.message; }
        btn.disabled = false;
      };
    });
  }

  // Drag and drop: mouse drag, or tap a term then tap a box (works on touch screens and keyboards).
  function wireDnd(u) {
    const d = curSet(u, 'dnd').dnd; if (!d) return; const bank = $('bank'), slots = [...$('c-dnd').querySelectorAll('.slot')];
    let sel = null, done = false;
    const order = d.pairs.map((p, i) => i).sort(() => Math.random() - .5);
    bank.innerHTML = order.map(i => `<button class="chip" draggable="true" data-i="${i}">${esc(d.pairs[i][0])}</button>`).join('');
    const pick = c => { if (done) return; if (sel) sel.classList.remove('sel'); sel = sel === c ? null : c; if (sel) sel.classList.add('sel'); };
    const place = (chip, target) => {
      if (done || !chip) return;
      if (target.classList.contains('slot') && target.firstChild && target.firstChild !== chip) bank.appendChild(target.firstChild);
      target.appendChild(chip); chip.classList.remove('sel'); sel = null; $('dmsg').textContent = '';
    };
    $('c-dnd').addEventListener('click', e => {
      const chip = e.target.closest('.chip');
      if (chip) { if (sel && sel !== chip && chip.parentNode.classList.contains('slot')) { place(sel, chip.parentNode); return; } pick(chip); return; }
      const slot = e.target.closest('.slot, .bank'); if (slot && sel) place(sel, slot);
    });
    $('c-dnd').addEventListener('dragstart', e => { const c = e.target.closest('.chip'); if (!c || done) return e.preventDefault(); sel = c; e.dataTransfer.setData('text/plain', c.dataset.i); });
    [...slots, bank].forEach(t => {
      t.addEventListener('dragover', e => { e.preventDefault(); t.classList.add('over'); });
      t.addEventListener('dragleave', () => t.classList.remove('over'));
      t.addEventListener('drop', e => { e.preventDefault(); t.classList.remove('over'); place(sel, t); });
    });
    $('dchk').onclick = async () => {
      if (slots.some(s => !s.firstChild)) { $('dmsg').textContent = 'Put a term in every box first.'; return; }
      let score = 0; const ans = [];
      slots.forEach(s => { const v = +s.firstChild.dataset.i, ok = v === +s.dataset.i; ans.push(v); if (ok) score++; s.classList.add(ok ? 'right' : 'wrong'); });
      done = true; $('dchk').hidden = true; $('dagain').hidden = false;
      $('dmsg').textContent = `You got ${score} out of ${slots.length}.` + (score < slots.length ? ' Red boxes are wrong.' : '');
      if (SP.user) { try { await SP.call('mcq', { page: u.id, set: d.set, score, total: slots.length, answers: ans }); $('dmsg').textContent += ' Saved.'; } catch (e) { $('dmsg').textContent += ' Not saved: ' + e.message; } }
      else $('dmsg').textContent += ' Sign in to save your score.';
    };
    $('dagain').onclick = () => switchSet(u, 'dnd', setIx[(u.key || u.id) + ':dnd'] || 0);
  }

  // Announcements from the teacher page for this year, at the top of every tab. The newest three show; older ones fold away.
  function drawNotices() {
    let el = $('notices'); if (!el) { el = document.createElement('div'); el.id = 'notices'; $('tabs').before(el); }
    if (!SP.user) { el.innerHTML = '<p class="msg">Sign in to see your class announcements.</p>'; return; }
    if (portal && portal.error) { el.innerHTML = '<p class="msg">Couldn’t load your class announcements. Refresh the page to try again.</p>'; return; }
    const all = ((portal && portal.announcements) || []).filter(x => x.year === C.id);
    const one = x => `<div class="notice">${noticeText(x.text)}<p class="msg">Posted ${esc(when(x.posted))}${x.changed ? ' · changed ' + esc(when(x.changed)) : ''}</p></div>`;
    el.innerHTML = all.length ? `<section class="card" aria-label="Announcements"><h2>Announcements</h2>${all.slice(0, 3).map(one).join('')}${all.length > 3 ? `<details><summary>Older announcements (${all.length - 3})</summary>${all.slice(3).map(one).join('')}</details>` : ''}</section>` : '';
  }

  const markTab = () => $('tabs').querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.id === cur && !(cur === 'hub' && b.textContent.indexOf('+') === 0)));
  function draw() {
    topTabs(); markTab();
    $('unit').onclick = null;
    if (cur === 'overview') {
      $('unit').innerHTML = overview();
      $('unit').querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
      return;
    }
    if (cur === 'hub') { $('unit').innerHTML = hubHtml(); wireHub(); return; }
    if (cur === 'gadgets') { if (!document.querySelector('.gcode')) { $('unit').innerHTML = gadgetTab(); jarCard(); } return; }   // a code half typed stays
    if (cur === 'games') { $('unit').innerHTML = gamesTab(); return; }
    if (cur === 'talk' || cur === 'peer') { if (!$('together')) $('unit').innerHTML = '<div id="together"></div>'; Together.mount($('together'), cur, C.id); return; }
    if (!(cur in ui)) {
      const op = openPick(term);
      $('unit').innerHTML = (op.length ? op.map(p => `<section class="card"><h2>Term ${term}: ${esc(p.name)}</h2><p>${esc(p.about || '')} You haven’t chosen yet.</p><div class="row"><button class="btn alt" data-go="hub">Choose my units</button></div></section>`).join('') : `<section class="card"><h2>Term ${term}</h2><p>Nothing planned for Term ${term} yet.</p></section>`);
      $('unit').onclick = e => { const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go); };
      return;
    }
    const U = C.units[ui[cur]], u = viewUnit(U);
    const topic = U.options && u && u.opt, pt = partOf(U);
    const own = !U.options && U.site, ptask = own && part[U.id] === 'tasks';
    $('unit').innerHTML = (U.options ? partTabs(U) : own ? pageTabs(U) : '') + (!u ? chooseHtml(U) : own ? (ptask ? cardTask(u) + cardDoc(u) + cardOptExam(u) + cardExamRoom(u) : trackCard(u) + cardPage(u))
      : !topic ? unitHtml(u) : pt === 'assess' ? cardTask(u) + cardDoc(u) + trackCard(u) + cardMinis(u) : endBits(u) + cardPage(u));
    $('unit').onclick = e => {
      if (e.target.id === 'todoc') { $('c-doc').scrollIntoView({ block: 'start' }); return; }
      const g = e.target.closest('#utabs button'); if (g) { go(g.dataset.go); return; }
      const p = e.target.closest('#ptabs button'); if (p) { part[U.id] = p.dataset.p; draw(); if (p.dataset.p === 'assess' && SP.user) loadPortal(); return; }
      const n = e.target.closest('.pgnd,.pglink');
      if (n && topic) { localStorage.setItem(embKey(u), SITE_ROOT + u.opt.site + n.dataset.url); part[U.id] = 'content'; draw(); window.scrollTo(0, 0); return; }
      if (n) { localStorage.setItem(embKey(U), SITE_ROOT + U.site + n.dataset.url); if (part[U.id] === 'tasks') { part[U.id] = 'content'; draw(); if (n.classList.contains('pglink')) window.scrollTo(0, 0); } else { const f = $('eframe'); if (f) f.src = SITE_ROOT + U.site + n.dataset.url; } return; }
      const b = e.target.closest('.settabs button'); if (b && u) switchSet(u, b.closest('.settabs').dataset.kind, +b.dataset.s);
    };
    if (!u) { wireChoose(U); gbtn($('unit').querySelector('.gbtn')); return; }
    if (topic) { if (pt === 'assess') { wireDoc(u); wireMinis(u); } else wireEmbed(u); return; }
    if (own) { if (ptask) wireDoc(u); else wireEmbed(u); return; }
    wireDoc(u); wireMcq(u); wireSa(u); wireDnd(u); fillSa(u); loadPage(u); wireEmbed(u);
  }
  // Redraw only the tracker bits, so typing and answers on the page are kept.
  function redrawPath() {
    if (!(cur in ui)) { draw(); return; }
    const u = viewUnit(C.units[ui[cur]]), card = $('c-track');
    if (!u) return;
    if (card) { const t = document.createElement('div'); t.innerHTML = trackCard(u); card.replaceWith(t.firstElementChild); }
  }

  async function fillSa(u) {
    if (!SP.user) return;
    try {
      const j = await SP.call('mine', { page: u.id });
      if (cur !== u.id) return;
      $('unit').querySelectorAll('.sa').forEach(card => {
        const it = j.items.filter(x => x.task === card.dataset.task); if (!it.length) return;
        const ta = card.querySelector('textarea'); if (!ta.value) ta.value = it[it.length - 1].answer;
        card.querySelector('.go').textContent = 'Resubmit'; showSelf(card, it[it.length - 1].self);
        card.querySelector('.row .msg').textContent = 'Submitted. Edit and resubmit any time.';
      });
    } catch (e) {}
  }
  // Where the class is up to is public (no sign-in needed): the server answers a plain GET with ?track=1.
  const SERVER = 'https://script.google.com/macros/s/AKfycbxvFWvk37ncjn5yfaa1DAlvtQFsPRPq6ZZ7YbkqsYRWJ_d1_2ZO91kotr9gP2qMyNlV/exec';
  async function loadTrack() {
    let j = null;
    try { j = await fetch(SERVER + '?track=1').then(r => r.json()); } catch (e) {}
    if ((!j || !j.ok) && SP.user) { try { j = await SP.call('track'); } catch (e) {} }
    trackAll = j && j.track || {}; track = trackAll[C.id] || {};
    redrawPath();
  }
  async function loadPortal() {
    try { portal = await SP.call('portal'); } catch (e) { portal = { error: e.message }; }
    drawNotices(); topTabs(); markTab();
    { const el = $('games'); if (el) el.outerHTML = games(); }
    { const el = document.querySelector('.goalbox'); if (el && cur in ui) el.innerHTML = goalLine(C.units[ui[cur]]); }
    if (C.picks && (cur === 'hub' || cur === 'overview' || cur === 'term' || (cur in ui && vis().indexOf(C.units[ui[cur]]) < 0))) { if (cur in ui && vis().indexOf(C.units[ui[cur]]) < 0) ({ term, cur } = parse('t' + term)); draw(); return; }
    if (C.picks && cur in ui && $('utabs') && openPick(term).length) { draw(); return; }
    if (cur in ui) { const U = C.units[ui[cur]], f = $('eframe'), o = U.options && chosen(U);
      // Don't reload the embedded site if the student is reading it and their topic hasn't changed.
      if (U.options) { if (!(f && o && f.dataset.opt === o.id && partOf(U) === 'content')) draw(); } else if (!(U.site && part[U.id] !== 'tasks')) wireDoc(U); }
  }
  let loaded = '';   // the student whose work is on the page
  SP.ready.push(() => {
    if (!SP.user) { portal = null; loaded = ''; drawNotices(); draw(); return; }
    if (loaded === SP.user.email) return; loaded = SP.user.email; portal = null;
    drawNotices(); draw(); loadPortal();
  });
  drawNotices(); draw(); loadTrack();
  if (SP.user) { loaded = SP.user.email; loadPortal(); }
})();
