/* Gadgets: the teacher's screen. One code lasts the whole lesson, and any number of gadgets can run under it, one after another.
   run.js decides what each gadget does. This file signs the teacher in, sets gadgets up, draws the screen, passes messages through Firebase
   ('gadgets/<code>' in the database: olympian-wars/build/database-rules.json) and sends finished results to Analytics (server action 'gadgetsave').
   Everything lives on this computer while the code is open. If the page is closed, students wait, and it carries on when it is opened again.
   Address: host.html?kind=quick&year=y11 opens that gadget's set-up. */
(() => {
  const G = window.Gadgets, { esc, rich } = G, $ = id => document.getElementById(id), SAVE = 'gadgets_host', LATER = 'gadgets_unsent', LAST = 'gadgets_last', DAY = 864e5;
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const keep = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* no room: it still works until the page is closed */ } };
  const Q = new URLSearchParams(location.search), first = G.kind(Q.get('kind')) ? Q.get('kind') : '';
  document.head.append(Object.assign(document.createElement('style'), { textContent: G.RESCSS }));
  let db = null, uid = '', email = '', S = null, R = null, code = '', offs = [], skew = 0, sent = {}, batch = null, setup = null, linked = true, ticker = null, note = '', down = false, waiting = false;
  const now = () => Date.now() + skew, body = h => { $('body').innerHTML = h; };
  const say = (t, warn) => { note = t || ''; $('say').innerHTML = note ? `<p class="${warn ? 'gwarn' : 'msg'}">${note}</p>` : ''; };

  /* ---------- signing in: the teacher only (the database checks it too) ---------- */
  let starting = false;
  async function start() {
    if (db && uid || starting) return; if (!SP.token()) { body('<p class="empty">Sign in at the top of the page with your teacher account.</p>'); return; }
    starting = true;
    const only = await new Promise(r => navigator.locks ? navigator.locks.request('gadgets-host', { ifAvailable: true }, l => { r(!!l); return l && new Promise(() => { }); }) : r(true));
    if (!only) return body('<p class="empty">Gadgets is already open in another tab. Use that one, or close it and refresh this page.</p>');
    try {
      db = db || OWFire.open(OW_FIRE, 'teacher'); let u = await db.user(); if (u && u.email !== SP.user.email) { await db.out(); u = null; } if (!u) u = await db.google(SP.token());
      if (!await db.get('teacher').then(() => true, e => { if (/denied/i.test(e.message)) return false; throw e; })) return body('<p class="empty">Only the teacher’s account can launch gadgets. Students join from their year page.</p>');
      uid = u.uid; email = u.email; db.on('.info/serverTimeOffset', v => { skew = v || 0; });
      const s = read(SAVE); if (s && s.code && s.uid === uid && Date.now() - s.at < DAY / 2 && await db.get(`gadgets/${s.code}/host`) === uid) { S = s.S; code = s.code; open(); }
      else { if (s && s.S && s.S.run) { S = s.S; R = GadgetRun(S); store(); } S = R = null; keep(SAVE, null); if (first) setup = first; }
      draw(); sendLater();
    } catch (e) { starting = false; body('<p class="empty">Couldn’t reach the live service. Check the internet, then refresh this page.</p>'); }
  }

  /* ---------- the code ---------- */
  async function newRoom() {
    const all = await db.get('gadgets') || {}; for (const c of Object.keys(all)) await db.remove('gadgets/' + c);   // anything left from another day: names and answers don't stay there
    for (let i = 0; i < 20; i++) { code = G.newCode(); if (!all[code]) break; }
    await db.set('gadgets/' + code, { host: uid, made: db.now, on: true, pub: JSON.stringify({ g: '' }) }); S = { who: {}, run: null }; open();
  }
  function put(path, v) { if (!batch) { batch = {}; Promise.resolve().then(() => { const b = batch; batch = null; db.update(b).catch(() => { }); }); } batch[`gadgets/${code}/${path}`] = v; }
  function open() {
    R = GadgetRun(S); sent = {}; const base = 'gadgets/' + code, lost = () => { if (S) { shut(); say('This code has been closed.'); draw(); } };
    window.GadgetHost = { get S() { return S; }, get R() { return R; }, get code() { return code; } };   // for the tests
    offs.push(db.on('.info/connected', yes => { linked = yes; if (yes) db.bye(base + '/on', false).then(() => db.set(base + '/on', true)).catch(() => { }); draw(); }));
    offs.push(db.each(base + '/who', (u, w) => { if (!w || typeof w.name !== 'string') return; S.who[u] = { name: w.name, email: String(w.email || ''), on: !!w.on }; change(); }, lost));
    offs.push(db.each(base + '/say', (u, t) => { try { R.said(u, JSON.parse(t), now()); } catch (e) { return; } change(); }, lost));
    ticker = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),250)'], { type: 'text/javascript' })));   // a page's own clock slows down behind another tab
    ticker.onmessage = () => { if (S && R.tick(now())) change(); count(); };
    try { navigator.wakeLock.request('screen').catch(() => { }); } catch (e) { /* the screen may sleep */ }
    change();
  }
  function shut() { offs.forEach(f => f()); offs = []; if (ticker) ticker.terminate(); S = R = null; code = ''; keep(SAVE, null); }
  // Something is different: tell the students whatever has changed for them, keep a copy, and draw.
  function change() {
    if (!S) return; const tell = (path, v) => { const t = JSON.stringify(v); if (sent[path] !== t) { sent[path] = t; put(path, t); } };
    tell('pub', R.pub()); Object.keys(S.who).forEach(u => { if (S.who[u].pretend) return; const x = R.seat(u); if (x) tell('seat/' + u, x); });
    keep(SAVE, { at: Date.now(), uid, code, S }); draw();
  }

  /* ---------- results go to Analytics ---------- */
  function store() {   // the gadget that has just finished
    const x = R.record(email); if (!x) return ''; if (!x.rows.length) return 'Nothing was saved, because no real students answered.';
    keep(LATER, (read(LATER) || []).concat(x)); return 'Saving the results…';
  }
  let sending = false;
  async function sendLater() {
    if (sending || !(read(LATER) || []).length) return; sending = true; let last = '';
    try {
      for (let L = read(LATER) || []; L.length; L = read(LATER) || []) { await SP.call('gadgetsave', { gadget: L[0] }); last = L[0].year; keep(LATER, (read(LATER) || []).filter(x => x.id !== L[0].id)); }
      keep(LATER, null); say(`Results saved. They are on the teacher page: ${esc(COURSES[last].year)} › Analytics › Gadgets.`);
    } catch (e) { say(`The results aren’t saved to Analytics yet. ${/Unknown action/.test(e.message) ? 'The server needs its update first.' : esc(e.message)} They are safe on this computer. <button class="btn ghost s" data-do="send">Try again</button>`, true); }
    sending = false;
  }

  /* ---------- setting a gadget up ---------- */
  let picked = [], spare = [];
  const YEARS = Object.values(COURSES), last = () => Object.assign({ year: 'y11', unit: '' }, read(LAST));
  function form(kind) {
    const L = last(), y = COURSES[Q.get('year')] && !form.used ? Q.get('year') : L.year, quiz = kind === 'quick' || kind === 'battle'; form.used = true;
    const f = { swap: `<label>What should they paste in?<textarea id="f-task" rows="2">Paste in one paragraph from your work.</textarea></label><label>What should the comments look for? <small>One on each line. Students see these while they comment.</small><textarea id="f-crit" rows="4">Makes a clear point\nUses evidence from an ancient source\nExplains what the evidence shows</textarea></label>`,
      exit: `<label>The question<textarea id="f-q" rows="2">What’s still confusing?</textarea></label><div class="gbtns">${['What’s still confusing?', 'What is one thing you learned today?', 'What question do you still have?'].map(t => `<button type="button" class="btn ghost s" data-preset="${esc(t)}">${esc(t)}</button>`).join('')}</div>`,
      para: `<label id="f-pastl" hidden>Past exam questions <small>For the exam units. Pick one, and change the words if you like.</small><select id="f-past"></select></label><label>The question<textarea id="f-q" rows="3" placeholder="Explain how a character’s actions reflect the qualities of a classical hero."></textarea></label><label>The sentences <small>One on each line, two to six of them. The words after the colon are the hint students see. Groups are this size.</small><textarea id="f-parts" rows="4">Point: answer the question in one sentence\nEvidence: give a quote or a detail from the text\nExplain: say what your evidence shows\nLink: bring it back to the question</textarea></label>`,
      vote: '<label>The question<textarea id="f-q" rows="2" placeholder="Was Medea right?"></textarea></label><label>The choices <small>One on each line, two to six of them.</small><textarea id="f-opts" rows="4">Yes\nNo</textarea></label>', picker: '' }[kind] || '';
    body(`<section class="card"><h2>${esc(G.kind(kind).name)}</h2><p>${esc(G.kind(kind).about)}</p><form class="gform" id="f"><div class="two"><label>Year<select id="f-year">${YEARS.map(c => `<option value="${c.id}"${c.id === y ? ' selected' : ''}>${esc(c.year)}</option>`).join('')}</select></label>${kind === 'picker' ? '' : '<label>Unit<select id="f-unit"></select></label>'}${quiz ? '<label>Questions from<select id="f-topic"></select></label>' : ''}</div>${kind === 'recall' ? '<label>Activity<select id="f-act"></select></label>' : ''}
      ${kind === 'battle' ? '<div class="two"><label>How many questions<select id="f-n"><option>5</option><option selected>10</option><option>15</option></select></label><label>Seconds for each<select id="f-secs"><option>10</option><option>15</option><option selected>20</option><option>30</option></select></label></div>' : ''}${f}
      ${quiz || kind === 'recall' ? `<details id="f-see"><summary style="cursor:pointer;font-weight:700">Check the ${quiz ? 'questions' : 'answers'} first (hide the board)</summary><div id="f-qs"></div></details>` : ''}
      <div class="gbtns"><button class="btn alt" id="f-go">${S ? 'Launch' : 'Launch and get a code'}</button><button type="button" class="btn ghost" data-do="cancel">Back</button><span class="msg" id="f-msg" role="status"></span></div></form></section>`);
    const msg = t => { $('f-msg').textContent = t; };
    const unitsOf = () => (quiz || kind === 'recall' ? G.quizUnits : G.units)($('f-year').value);
    function fillUnits() { if ($('f-unit')) $('f-unit').innerHTML = (quiz || kind === 'recall' ? '' : '<option value="">No particular unit</option>') + unitsOf().map(u => `<option value="${u.id}"${u.id === L.unit ? ' selected' : ''}>${esc(u.name)}</option>`).join(''); if (quiz) fillTopics(); if (kind === 'recall') fillActs(); if (kind === 'para') fillPast(); }
    let T = [], acts = [], act = null;
    // Recall: the ready-made activities for the unit
    async function fillActs() { const id = $('f-unit').value; $('f-act').innerHTML = ''; act = null; $('f-qs').innerHTML = ''; msg('Loading the activities…');
      try { const g = await G.recall(id); if (!$('f-act') || $('f-unit').value !== id) return; msg(''); acts = [].concat(...g.map(x => x.list)); let i = 0; $('f-act').innerHTML = g.map(x => `<optgroup label="${esc(x.name)}">${x.list.map(a => `<option value="${i++}">${esc(a.t)}</option>`).join('')}</optgroup>`).join(''); dealAct(); } catch (e) { msg('Couldn’t load the activities. Check the internet and try again.'); } }
    function dealAct() { const a = acts[+$('f-act').value]; act = a.make(); const at = k => act.items.filter((_, i) => act.r[i] === k).map(rich);
      $('f-qs').innerHTML = `<div class="gq5"><p>${rich(act.how)}</p>${act.k === 'order' ? `<ol>${act.slots.map((_, k) => `<li>${at(k)[0]}</li>`).join('')}</ol>` : `<ul>${act.slots.map((s, k) => `<li><b>${rich(s)}</b>${act.k === 'sort' ? ': ' : '<br>✓ '}${at(k).join(' · ')}</li>`).join('')}</ul>`}</div>${a.fresh ? '<button type="button" class="btn ghost s" data-deal="1">Pick a new set</button>' : ''}`; }
    // Build a paragraph: NZQA's questions from the exam room, for the units that have an exam
    function fillPast() { const E = window.EXAM_ROOM, t = E.texts.filter(x => x.unit === 'units/' + $('f-unit').value + '/'); $('f-pastl').hidden = !t.length; $('f-past').innerHTML = '<option value="">Choose a past question…</option>' + t.map(x => Object.entries(E.exams[x.exam].papers).sort((a, b) => b[0] - a[0]).map(([y, L]) => `<optgroup label="AS ${x.exam}, ${y}">${L.map(q => `<option>${esc(q)}</option>`).join('')}</optgroup>`).join('')).join(''); }
    async function fillTopics() { const id = $('f-unit').value; $('f-topic').innerHTML = ''; picked = []; msg('Loading the questions…'); try { const t = await G.questions(id); if (!$('f-unit') || $('f-unit').value !== id) return; T = t; msg(''); $('f-topic').innerHTML = '<option value="">The whole unit, mixed</option>' + T.map((x, i) => `<option value="${i}">${esc(x.name)}</option>`).join(''); deal(); } catch (e) { msg('Couldn’t load the questions. Check the internet and try again.'); } }
    const pool = () => $('f-topic').value === '' ? [].concat(...T.map(t => t.qs)) : T[+$('f-topic').value].qs;
    function deal() { const P = G.mix(pool().filter((q, i, a) => a.findIndex(x => x.q === q.q) === i)), n = kind === 'battle' ? +$('f-n').value : 5; picked = P.slice(0, n); spare = P.slice(n); showQs(); }
    function showQs() { $('f-qs').innerHTML = picked.map((q, i) => `<div class="gq5"><b>${i + 1}. ${rich(q.q)}</b><br>✓ ${rich(q.a[0])}<br><span class="msg">Wrong: ${q.a.slice(1).map(rich).join(' · ')}</span><div class="gbtns"><button type="button" class="btn ghost s" data-swap="${i}"${spare.length ? '' : ' disabled'}>Change this one</button></div></div>`).join('') + '<button type="button" class="btn ghost s" data-deal="1">Pick a new set</button>'; }
    $('f').onchange = e => { const id = e.target.id; if (id === 'f-year') { Q.delete('year'); fillUnits(); } if (id === 'f-unit' && quiz) fillTopics(); if ((id === 'f-topic' || id === 'f-n') && quiz) deal(); if (id === 'f-unit' && kind === 'recall') fillActs(); if (id === 'f-unit' && kind === 'para') fillPast(); if (id === 'f-act') dealAct(); if (id === 'f-past' && e.target.value) $('f-q').value = e.target.value; };
    $('f').onclick = e => { const p = e.target.closest('[data-preset]'), s = e.target.closest('[data-swap]'); if (p) $('f-q').value = p.dataset.preset; if (e.target.closest('[data-deal]')) (quiz ? deal : dealAct)(); if (s) { const i = +s.dataset.swap, old = picked[i]; picked[i] = spare.shift(); spare.push(old); showQs(); } };
    $('f').onsubmit = async e => {
      e.preventDefault(); const lines = id => $(id).value.split('\n').map(x => x.trim().slice(0, 200)).filter(Boolean), val = id => $(id).value.trim().slice(0, 500);
      const y = $('f-year').value, unit = $('f-unit') ? $('f-unit').value : '', U = unitsOf().find(u => u.id === unit); let setupIs = {}, title = '';
      if (quiz) { if (!picked.length) return msg('The questions haven’t loaded yet.'); const topic = $('f-topic').selectedOptions[0].textContent; title = $('f-topic').value === '' ? 'Mixed questions' : topic;
        setupIs = { qs: picked.map(q => { const o = G.mix(q.a.map((t, i) => i)); return { id: q.id, q: q.q, a: o.map(i => q.a[i]), r: o.indexOf(0) }; }) }; if (kind === 'battle') setupIs.secs = +$('f-secs').value; }
      if (kind === 'swap') { setupIs = { task: val('f-task') || 'Paste in one paragraph from your work.', crit: lines('f-crit').slice(0, 8) }; title = setupIs.task; }
      if (kind === 'recall') { if (!act) return msg('The activity hasn’t loaded yet.'); setupIs = act; title = acts[+$('f-act').value].title; }
      if (kind === 'para') { setupIs = { q: val('f-q'), parts: lines('f-parts').slice(0, 6).map(x => { const i = x.indexOf(':'); return i > 0 ? { n: x.slice(0, i).trim(), h: x.slice(i + 1).trim() } : { n: x, h: '' }; }) }; title = setupIs.q; if (!title) return msg('Write a question first.'); if (setupIs.parts.length < 2) return msg('Give them at least two sentences to write.'); }
      if (kind === 'exit') { setupIs = { q: val('f-q') }; title = setupIs.q; if (!title) return msg('Write a question first.'); }
      if (kind === 'vote') { setupIs = { q: val('f-q'), opts: lines('f-opts').slice(0, 6) }; title = setupIs.q; if (!title) return msg('Write a question first.'); if (setupIs.opts.length < 2) return msg('Give them at least two choices.'); }
      $('f-go').disabled = true; msg('Launching…'); keep(LAST, { year: y, unit });
      try { if (!S) await newRoom(); } catch (x) { if ($('f-go')) { $('f-go').disabled = false; msg('Couldn’t get a code. Check the internet and try again.'); } return; }
      setup = null; say(''); R.start(kind, { year: y, unit, unitName: U ? U.name : COURSES[y].year, title }, setupIs); change(); window.scrollTo(0, 0);
    };
    fillUnits();
  }

  /* ---------- the screen ---------- */
  const NAMES = ['Ariadne Test', 'Bacchus Test', 'Cassandra Test', 'Dido Test', 'Electra Test', 'Flora Test', 'Galatea Test', 'Hector Test'], pretending = () => S && Object.values(S.who).some(w => w.pretend);
  const same = {}, html = (id, h) => { if (same[id] === h && $(id).childNodes.length) return; same[id] = h; $(id).innerHTML = h; };
  let formFor = '', rolled = '';
  function draw() {
    if (!uid) return; if (down || (document.activeElement && document.activeElement.matches('#body textarea[data-ed]'))) { waiting = true; return; }   // never while a button is being pressed or a comment is being changed
    waiting = false; const r = S && S.run, n = S ? R.here().length : 0;
    html('strip', !S ? '' : `<div class="gstrip${r || setup ? ' on' : ''}"><span class="code">${esc(code)}</span><ol><li>Open your year page on the Classics site</li><li>Click <b>Gadgets</b></li><li>Type this code</li></ol><span class="how">Year page › Gadgets › type the code</span><b>${G.plural(n, 'student')} in</b></div>${linked ? '' : '<p class="gwarn">Your computer has lost the internet. Keep this page open: it carries on by itself when you are back.</p>'}`);
    const tools = !S ? '' : `${r && pretending() ? '' : `<button class="btn ghost" data-do="pretend">${pretending() ? 'Take out the pretend class' : 'Add a pretend class'}</button>`}<button class="btn ghost" data-do="close">Close the code</button>`;
    html('bar', !S ? '' : r ? `<div class="gbtns">${R.buttons()}<span class="sp"></span><button class="btn" data-do="finish">Finish this gadget</button></div>` : setup ? '' : `<div class="gbtns">${tools}</div>`);
    if (setup) { if (formFor !== setup) { formFor = setup; same.body = null; form(setup); } return; } formFor = '';
    if (r) { html('body', R.body() + `<div class="gbtns">${tools}</div>`); roll(); count(); return; }
    html('body', `${S ? `<section class="card"><h2>${n ? 'Who is here' : 'Nobody has joined yet'}</h2><ul class="gchips">${Object.keys(S.who).map(u => `<li class="${S.who[u].on ? '' : 'off'}">${esc(R.short(u))}</li>`).join('')}</ul></section>` : ''}<section class="card"><h2>${S ? 'Launch the next gadget' : 'Pick a gadget'}</h2>${S ? '<p>Students stay in with the same code.</p>' : '<p>You get a code for the board. Nothing appears for students until you launch. The code lasts the whole lesson, however many gadgets you use.</p>'}<div class="gpick">${G.LIST.map(k => `<button data-do="setup:${k.id}"><b>${esc(k.name)}</b>${esc(k.about)}</button>`).join('')}</div></section>
      <p class="gnote">Keep this page open while the class works. Names and answers are kept on Google Firebase only until you close the code. Results go to Analytics on your teacher page.</p>`);
  }
  function count() { const c = document.querySelector('[data-to]'); if (c) c.textContent = Math.max(0, Math.min(Math.round((c.dataset.to - c.dataset.from) / 1000), Math.ceil((c.dataset.to - now()) / 1000))); }
  // A name is picked: run through the others for a moment first.
  function roll() { const el = document.querySelector('[data-roll]'); if (!el) return; const key = S.run.id + el.dataset.roll; if (rolled === key) return; rolled = key; if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const end = el.textContent, L = R.here().map(R.short); let i = 0; const t = setInterval(() => { el.textContent = ++i > 12 ? end : L[Math.floor(Math.random() * L.length)] || end; if (i > 12) clearInterval(t); }, 80); }
  document.addEventListener('pointerdown', () => { down = true; }); const up = () => setTimeout(() => { down = false; if (waiting) draw(); }, 60); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
  document.addEventListener('focusout', () => setTimeout(() => { if (waiting) draw(); }, 80));
  document.addEventListener('input', e => { const d = e.target.dataset && e.target.dataset.ed; if (d && S && S.run) { const [k, i] = d.split(':'); R.edit(k, +i, e.target.value); keep(SAVE, { at: Date.now(), uid, code, S }); } });
  document.addEventListener('change', e => { if (e.target.dataset && e.target.dataset.pick && S && S.run) { R.act(e.target.dataset.pick, e.target.value, now()); change(); } });
  // Anything that ends work students may still be doing takes two clicks.
  let asked = '', askT = 0; const sure = (b, t) => { if (asked === b.dataset.do && Date.now() - askT < 5000) { asked = ''; return true; } asked = b.dataset.do; askT = Date.now(); b.textContent = t; const id = b.closest('#bar') ? 'bar' : 'body'; setTimeout(() => { if (asked && Date.now() - askT >= 4900) { asked = ''; same[id] = null; draw(); } }, 5000); return false; };
  document.addEventListener('click', async e => {
    const b = e.target.closest && e.target.closest('[data-do]'); if (!b) return; const [a, x] = b.dataset.do.split(':'); down = false; if (document.activeElement && document.activeElement !== b && document.activeElement.blur) document.activeElement.blur();
    if (a === 'send') { say('Saving the results…'); return sendLater(); }
    if (a === 'setup') { setup = x; say(''); draw(); return window.scrollTo(0, 0); }
    if (a === 'cancel') { setup = null; return draw(); }
    if (!S) return;
    if (a === 'pretend') { if (pretending()) Object.keys(S.who).forEach(u => { if (S.who[u].pretend) delete S.who[u]; }); else NAMES.forEach((n, i) => { S.who['pretend-' + (i + 1)] = { name: n, email: '', on: true, pretend: true }; }); return change(); }   // taken out only between gadgets, because their answers point to them
    if (a === 'finish') { if (!R.ended() && !sure(b, 'Finish it for everyone?')) return; const t = store(); S.run = null; change(); say(t); window.scrollTo(0, 0); return sendLater(); }
    if (a === 'close') { if (!sure(b, 'Close it for everyone?')) return; const t = S.run ? store() : ''; const c = code; shut(); draw(); say(t || 'The code is closed.'); try { await db.stay(`gadgets/${c}/on`); await db.remove('gadgets/' + c); } catch (z) { /* the next code clears it away */ } return sendLater(); }
    const t = S.run && R.act(a, x, now()); say(t || ''); change();
  });
  window.addEventListener('beforeunload', e => { if (S && S.run) { e.preventDefault(); e.returnValue = ''; } });
  SP.ready.push(() => { if (SP.user) { start(); sendLater(); } }); start();
})();
