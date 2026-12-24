/* Gadgets: the students' screen. A student types the code from the board, and whatever the teacher launches (host.js) appears here by itself.
   They are signed in with their school Google account, which the database checks, so the teacher sees real names. They never see who wrote what.
   Address: gadgets/?code=ZEUS42 joins straight away (the Gadgets tab on the year pages and the home page send them here). */
(() => {
  const G = window.Gadgets, { esc, rich } = G, $ = id => document.getElementById(id), KEY = 'gadgets_join';
  document.head.append(Object.assign(document.createElement('style'), { textContent: G.RESCSS }));
  let db = null, uid = '', code = '', offs = [], P = null, seat = null, mine = {}, inside = false, hostOn = true, linked = true, skew = 0, last = '', kept = '', shown = '', tick = 0;
  const store = v => { try { v ? sessionStorage.setItem(KEY, v) : sessionStorage.removeItem(KEY); } catch (e) { /* they can type it again */ } };
  const now = () => Date.now() + skew, dk = k => 'gadget_' + (P && P.g) + '_' + k;
  const draft = (k, v) => SP.draft(dk(k), v);

  function form(msg) {
    inside = false; last = ''; $('say').innerHTML = '';
    $('body').innerHTML = `<section class="card"><h2>Join in</h2><p>Type the code from the board.</p><form class="gjoin"><label>The code<input id="j-code" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false"></label><button class="btn alt" id="j-go">Join</button></form><p id="j-msg" role="status"></p>
      <p class="gnote">Your teacher sees your name and what you send. While the code is open, your name, school email and answers are kept on Google Firebase, and Google sees your computer’s internet address. Your teacher’s computer clears them when the code is closed. Your results are saved with your other classwork.</p></section>${kept ? `<section class="card">${kept}</section>` : ''}`;
    $('j-code').value = code; tell(msg); $('body').querySelector('form').onsubmit = e => { e.preventDefault(); join($('j-code').value); };
  }
  const tell = t => { const m = $('j-msg'); if (m) m.innerHTML = t || ''; };

  let busy = false;
  async function join(c) {
    code = String(c).toUpperCase().replace(/[^A-Z0-9]/g, ''); if (!code) return tell('Type the code first.');
    if (/^[A-Z]{5}$/.test(code)) return tell('That looks like an Olympian Wars code. <a href="../olympian-wars/">Join Olympian Wars</a>');
    if (!/^[A-Z]{4,8}\d\d$/.test(code)) return tell('The code is a name and two numbers, such as ZEUS42.');
    if (!SP.user || !token()) { store(code); SP.signinPrompt(); return tell('Sign in at the top of the page with your school account first. Then you’ll go straight in.'); }
    if (busy) return; busy = true; tell('Joining…');
    try {
      db = db || OWFire.open(OW_FIRE, 'gadget'); const t = token(); let u = await db.user(); if (u && u.email !== t.email) { await db.out(); u = null; } if (!u) u = await db.google(t.tok); uid = u.uid;
      if (!await db.get(`gadgets/${code}/host`)) { store(null); busy = false; return tell('There is nothing live with that code. Check it and try again.'); }
      const base = 'gadgets/' + code, me = `${base}/who/${uid}`, name = String(SP.user.full || SP.user.name || t.email).slice(0, 60);
      const there = () => db.set(me, { name, email: u.email, on: true }).then(() => db.bye(me + '/on', false));
      try { mine = JSON.parse(await db.get(`${base}/say/${uid}`)) || {}; } catch (e) { mine = {}; }
      await there(); inside = true; P = null; seat = null; store(code); let one = true;
      offs.push(db.on('.info/serverTimeOffset', v => { skew = v || 0; }));
      offs.push(db.on('.info/connected', yes => { linked = yes || one; if (yes && !one) there().catch(() => { }); if (yes) one = false; bar(); }));
      offs.push(db.on(me + '/on', v => { if (v === false && linked && inside) db.set(me + '/on', true).catch(() => { }); }));   // the same student closed another tab
      offs.push(db.on(base + '/on', v => { hostOn = v !== false; bar(); }));
      offs.push(db.on(base + '/seat/' + uid, v => { if (v) { seat = JSON.parse(v); draw(); } }));
      offs.push(db.on(base + '/pub', v => { if (!v) return over(); const was = P; P = JSON.parse(v); if (was && was.g !== P.g) { held = null; window.scrollTo(0, 0); } if (mine.g !== P.g) mine = { g: P.g, v: {} }; draw(); }));
      clearInterval(tick); tick = setInterval(count, 250);
    } catch (e) { offs.forEach(f => f()); offs = []; tell('That didn’t work. Check the internet and try again. If it keeps happening, tell your teacher.'); }
    busy = false;
  }
  // The sign-in to hand to the database. In student view (the teacher trying it out) it is the teacher's own.
  const token = () => { try { const o = JSON.parse(localStorage.getItem('sp_tok')); return o && o.tok && o.exp > Date.now() + 6e4 && (SP.view || (SP.user && o.email === SP.user.email)) ? o : null; } catch (e) { return null; } };
  function leave() { offs.forEach(f => f()); offs = []; clearInterval(tick); store(null); if (db && uid && code) db.stay(`gadgets/${code}/who/${uid}/on`).catch(() => { }); }
  function over() { if (!inside) return; leave(); code = ''; form('That’s the end. You can close this page.'); }
  function bar() { if (inside) $('say').innerHTML = !linked ? '<p class="gwarn">You have lost the internet. Keep this page open: it carries on by itself when you are back.</p>' : !hostOn ? '<p class="gwarn">Waiting for your teacher’s computer. Keep this page open.</p>' : ''; }
  const send = v => { mine = { g: P.g, v: Object.assign({}, mine.v, v) }; db.set(`gadgets/${code}/say/${uid}`, JSON.stringify(mine)).catch(() => { $('say').innerHTML = '<p class="gwarn">That didn’t send. Refresh the page and try again.</p>'; }); draw(); };

  /* ---------- what each gadget looks like for a student ---------- */
  const card = h => `<section class="card">${h}</section>`, wait = t => card(`<h2>You’re in</h2><p>${t}</p>`), crit = () => P.crit.length ? `<h3>What to look for</h3><ul>${P.crit.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : '';
  const box = (k, label, big) => `<label><b>${label}</b><textarea data-d="${k}" class="${big ? 'big' : ''}" maxlength="${big ? 3000 : 600}"${big ? '' : ' style="min-height:70px"'}></textarea></label>`;
  const V = {
    swap(s, v) {
      if (P.phase === 'write') return card(`<p class="gbig">${esc(P.task)}</p>${crit()}<p>Someone else in the class will comment on it. They won’t see your name.</p>${box('p', 'Your paragraph', true)}<div class="gbtns"><button class="btn alt" data-go="para">${v.p ? 'Send it again' : 'Send'}</button><span class="msg" id="m">${v.p ? 'Sent. You can still change it until the swap.' : ''}</span></div>`);
      const jobs = (s && s.jobs) || [], todo = jobs.find(j => !(v.c && v.c[j.id])); let h = '';
      if (s && s.back) { kept = `<h2>Comments on your paragraph</h2><div class="gp" id="own">${esc(v.p)}</div>${G.comments(s.back)}`; h += card(kept + '<div class="gbtns"><button class="btn ghost" data-go="copy">Copy it all</button><span class="msg" id="m2"></span></div>'); }
      if (todo) h += card(`<h2>Read this paragraph</h2><div class="gp">${esc(todo.t)}</div>${crit()}<p>Write two strengths and one next step. Be kind and be exact. The writer won’t see your name, but your teacher will.</p>${G.LABELS.map((l, i) => box(todo.id + i, l)).join('')}<div class="gbtns"><button class="btn alt" data-go="com:${todo.id}">Send my comments</button><span class="msg" id="m"></span></div>`);
      else if (jobs.length) h += wait('Your comments are sent. Your teacher is checking them.' + (s.back ? '' : ' The comments on your own paragraph will appear here.'));
      else if (!v.p) h += card(`<h2>The swap has started</h2><p>You can still send your paragraph, and your teacher can find someone to comment on it.</p><p><b>${esc(P.task)}</b></p>${box('p', 'Your paragraph', true)}<div class="gbtns"><button class="btn alt" data-go="para">Send</button><span class="msg" id="m"></span></div>`);
      else if (!(s && s.back)) h += wait('Your paragraph is in. Keep this page open.');
      return h;
    },
    para(s, v) {
      if (P.phase === 'wait') return wait('Your teacher is about to make the groups. Each of you writes one sentence of a paragraph.');
      if (!s) return wait('Your teacher is putting you in a group.');
      const q = `<p class="gbig">${esc(P.q)}</p>`;
      if (P.phase === 'show') { const mine = P.groups.find(g => g.n === s.n), rest = P.groups.filter(g => g !== mine); if (mine) kept = `<h2>Your group’s paragraph</h2><p><b>${esc(P.q)}</b></p>${G.para(P.parts, mine.t)}`;
        return card(q + (mine ? `<h2>Your group</h2>${G.para(P.parts, mine.t)}<div class="gbtns"><button class="btn ghost" data-go="cpara">Copy it</button><span class="msg" id="m2"></span></div>` : '')) + `<div class="gside">${rest.map(g => card(`<h2>Group ${g.n + 1}</h2>${G.para(P.parts, g.t)}`)).join('')}</div>`; }
      return card(`${q}<p>You are in <b>group ${s.n + 1}</b>${s.names.length ? ' with ' + s.names.map(esc).join(', ') : ''}. Your sentences join up into one paragraph.${s.parts.some(p => p.me) ? '' : ' Every sentence has a writer, so help your group: read theirs and tell them what would make it better.'}</p>`
        + s.parts.map((p, i) => { const L = `${esc(P.parts[i].n)}${P.parts[i].h ? `: <span style="font-weight:400">${esc(P.parts[i].h)}</span>` : ''}`; return p.me ? `<div class="gmine">${box('s' + i, L)}<div class="gbtns"><button class="btn alt" data-go="par:${i}">${p.t ? 'Send it again' : 'Send'}</button><span class="msg" id="m${i}">${p.t ? 'Sent. You can still change it.' : ''}</span></div></div>` : `<div class="gtheirs"><b>${L}</b>${p.t ? `<div class="gp">${esc(p.t)}</div>` : `<p class="msg">${esc(p.by)} is writing this one.</p>`}</div>`; }).join(''));
    },
    // Cards into boxes, by dragging, or by clicking a card and then a box. held = the card that has been clicked.
    recall(s, v) {
      const a = P.items.map((_, i) => (v.v || [])[i] >= 0 ? v.v[i] : -1), show = P.phase === 'show', order = P.k === 'order', left = a.filter(x => x < 0).length;
      if (show) held = null;
      const chip = i => `<button class="gchip" draggable="true" data-go="r:${i}" aria-pressed="${held === i}">${rich(P.items[i])}</button>`, name = k => (order ? 'number ' : '') + rich(P.slots[k]);
      const done = i => `<span class="gchip ${a[i] === P.r[i] ? 'right' : 'wrong'}">${a[i] === P.r[i] ? '✓' : '✗'} ${rich(P.items[i])}${a[i] === P.r[i] ? '' : `<small>${a[i] < 0 ? 'You didn’t place this one' : 'You put it ' + (order ? 'at ' : P.k === 'sort' ? 'in ' : 'with ') + name(a[i])}</small>`}</span>`;
      const slots = P.slots.map((t, k) => { const own = (show ? P.r : a).map((x, i) => x === k ? i : -1).filter(i => i >= 0); return `<div class="gslot"${show ? '' : ` data-go="s:${k}"`}><b>${rich(t)}</b><div class="gin">${own.map(show ? done : chip).join('')}${!show && held != null && (P.k === 'sort' ? a[held] !== k : !own.length) ? `<button class="gput" data-go="s:${k}">Put it here</button>` : ''}</div></div>`; }).join('');
      return card(`<h2>${show ? `You got ${a.filter((x, i) => x === P.r[i]).length} out of ${a.length}` : esc(P.t)}</h2><p>${rich(P.how)}</p>${show ? '' : `<p class="msg">${left ? 'Drag each card into place, or click a card and then click where it goes.' : 'All done. You can still move cards until your teacher shows the results.'}</p><div class="gbank" data-go="s:-1">${a.map((x, i) => x < 0 ? chip(i) : '').join('') || '<span class="msg">Every card is placed.</span>'}</div>`}<div class="gslots ${P.k}">${slots}</div>`);
    },
    quick(s, v) {
      const a = v.v || [], show = P.phase === 'show', n = P.qs.filter((q, i) => a[i] >= 0).length, right = P.qs.filter((q, i) => a[i] === q.r).length;
      return card((show ? `<h2>You got ${right} out of ${P.qs.length}</h2>` : `<h2>${G.kind('quick').name}</h2><p>${n === P.qs.length ? 'All done. You can change an answer until your teacher shows the results.' : `Work at your own pace. ${n} of ${P.qs.length} answered.`}</p>`)
        + P.qs.map((q, i) => `<div class="gq5"><h3>${i + 1}. ${rich(q.q)}</h3><div class="gans">${q.a.map((t, k) => `<button data-go="q:${i}:${k}" aria-pressed="${a[i] === k}" ${show ? 'disabled' : ''} class="${show ? k === q.r ? 'right' : a[i] === k ? 'wrong' : '' : ''}">${show && k === q.r ? '✓ ' : show && a[i] === k ? '✗ ' : ''}${rich(t)}</button>`).join('')}</div></div>`).join(''));
    },
    battle(s, v) {
      const a = (v.v || {})[P.i], st = s && s.i === P.i ? s : null;
      if (P.phase === 'lobby') return wait('The battle is about to start. Quicker right answers score more.');
      if (P.phase === 'final') return card(st && st.place ? `<h2>You came ${ord(st.place)} out of ${st.of}</h2><p class="gbig">${st.pts} points</p>` : '<h2>The battle is over</h2>');
      const open = P.phase === 'ask' && now() < P.to, soon = P.phase === 'ask' && now() < P.from;
      if (soon) return card(`<p class="msg">Question ${P.i + 1} of ${P.n}</p><p class="gbig">Get ready…</p>`);
      return card(`<p class="msg">Question ${P.i + 1} of ${P.n}</p><p class="gbig">${rich(P.q)}</p>${P.phase === 'ask' ? `<p><span class="gcount" id="left"></span> seconds</p>` : ''}<div class="gans">${P.a.map((t, k) => `<button data-go="b:${k}" aria-pressed="${a === k}" ${open && a == null ? '' : 'disabled'} class="${P.phase === 'answer' ? k === P.r ? 'right' : a === k ? 'wrong' : '' : ''}">${rich(t)}</button>`).join('')}</div>
        <p class="gbig">${P.phase === 'answer' ? a == null ? 'No answer that time.' : !st ? '' : `${a === P.r ? 'Right! +' + st.got + '.' : 'Not this time.'} You are ${ord(st.place)} with ${st.pts}.` : a != null ? 'Locked in.' : open ? '' : 'Time’s up.'}</p>`);
    },
    exit: (s, v) => card(`<p class="gbig">${esc(P.q)}</p>${box('t', 'Your answer', true)}<div class="gbtns"><button class="btn alt" data-go="exit">${v.t ? 'Send it again' : 'Send'}</button><span class="msg" id="m">${v.t ? 'Sent. Thank you. You can still change it.' : ''}</span></div>`),
    vote(s, v) { const a = (v.v || {})[P.round], b = P.round ? (v.v || {})[P.round - 1] : null;
      return card(`<p class="gbig">${esc(P.q)}</p>${P.round ? `<p>Vote again.${b != null ? ` Last time you said <b>${esc(P.opts[b])}</b>.` : ''}</p>` : ''}<div class="gans">${P.opts.map((t, k) => `<button data-go="v:${k}" aria-pressed="${a === k}" ${P.phase === 'open' ? '' : 'disabled'}>${esc(t)}</button>`).join('')}</div><p class="msg">${P.phase !== 'open' ? 'The vote is closed.' : a == null ? '' : 'You’ve voted. You can change your mind until the vote closes.'}</p>`); },
    picker: s => P.phase === 'pick' && s && 'you' in s ? card(s.you ? '<p class="gpickd">It’s you!</p>' : '<h2>Not you this time</h2>') : P.phase === 'groups' && s && s.group ? card(`<p class="gpickd">Group ${s.group}</p><p style="font-size:26px;text-align:center">${s.names.length ? 'with ' + s.names.map(esc).join(', ') : ''}</p>`) : wait('Your teacher is about to pick a name or make groups. Look at the board.')
  };
  let held = null;
  // Put card i in box k (-1 = take it out). A box that holds one card swaps with the card that was there.
  function place(i, k) { const v = P.items.map((_, n) => ((mine.v || {}).v || [])[n] >= 0 ? mine.v.v[n] : -1), was = k >= 0 && P.k !== 'sort' ? v.indexOf(k) : -1; held = null; if (v[i] === k) return draw(); if (was >= 0) v[was] = v[i]; v[i] = k; send({ v }); }
  const recallOn = () => inside && P && P.kind === 'recall' && P.phase === 'go';
  document.addEventListener('dragstart', e => { const c = recallOn() && e.target.closest && e.target.closest('.gchip'); if (c) { e.dataTransfer.setData('text/plain', c.dataset.go); e.dataTransfer.effectAllowed = 'move'; } });
  const over1 = e => recallOn() && e.target.closest && e.target.closest('[data-go^="s:"]');
  document.addEventListener('dragover', e => { const b = over1(e); document.querySelectorAll('.gover').forEach(x => x !== b && x.classList.remove('gover')); if (b) { e.preventDefault(); b.classList.add('gover'); } });
  document.addEventListener('drop', e => { const b = over1(e), c = b && /^r:(\d+)$/.exec(e.dataTransfer.getData('text/plain')); if (b) e.preventDefault(); if (c && +c[1] < P.items.length) place(+c[1], +b.dataset.go.slice(2)); });
  document.addEventListener('dragend', () => document.querySelectorAll('.gover').forEach(x => x.classList.remove('gover')));
  const ord = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');

  function draw() {
    if (!inside || !P) return; const s = seat && seat.g === P.g ? seat : null;
    const h = !P.g ? wait('Waiting for your teacher to start something. Keep this page open.') + (kept ? card(kept) : '') : V[P.kind](s, mine.v || {}); if (h === last) return; last = h;
    const f = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.d : '', at = f ? document.activeElement.selectionStart : 0, g = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.go : '';
    $('body').innerHTML = h;
    document.querySelectorAll('[data-d]').forEach(t => { const k = t.dataset.d, was = draft(k); t.value = was != null ? was : k === 'p' || k === 't' ? (mine.v || {})[k] || '' : /^s\d$/.test(k) && P.kind === 'para' ? ((mine.v || {}).s || {})[k[1]] || '' : ''; t.oninput = () => draft(k, t.value); if (k === f) { t.focus({ preventScroll: true }); t.setSelectionRange(at, at); } });   // what they are typing stays when the page changes around it
    const b = g && document.querySelector(`button[data-go="${g}"]`); if (b) b.focus({ preventScroll: true });   // for anyone using the keyboard
    count();
  }
  function count() { if (!P || P.kind !== 'battle' || P.phase !== 'ask') return; const k = P.i + (now() < P.from ? 's' : now() < P.to ? 'o' : 'x'); if (k !== shown) { shown = k; draw(); } const c = $('left'); if (c) c.textContent = Math.max(0, Math.ceil((P.to - now()) / 1000)); }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-go]'); if (!b || !P) return; const [a, x, y] = b.dataset.go.split(':'), v = mine.v || {}, val = k => { const t = document.querySelector(`[data-d="${k}"]`); return t ? t.value.trim() : ''; }, m = t => { const el = $('m'); if (el) el.textContent = t; };
    if (a === 'para') { if (!val('p')) return m('Write something first.'); send({ p: val('p') }); m('Sent.'); }
    if (a === 'par') { const t = val('s' + x); if (!t) { $('m' + x).textContent = 'Write something first.'; return; } send({ s: Object.assign({}, v.s, { [x]: t }) }); $('m' + x).textContent = 'Sent. You can still change it.'; }
    if (a === 'r' && recallOn()) { const in_ = ((v.v || [])[+x]); if (held === +x) held = null; else if (held != null && in_ >= 0) return place(held, in_); else held = +x; draw(); }
    if (a === 's' && recallOn() && held != null) place(held, +x);
    if (a === 'cpara') { const g = P.groups.find(z => z.n === seat.n); navigator.clipboard.writeText(P.q + '\n\n' + g.t.filter(Boolean).join(' ')).then(() => { $('m2').textContent = 'Copied. Paste it into your notes.'; }, () => { $('m2').textContent = 'Couldn’t copy. Select the words and copy them yourself.'; }); }
    if (a === 'exit') { if (!val('t')) return m('Write something first.'); send({ t: val('t') }); m('Sent. Thank you.'); }
    if (a === 'com') { const c = [0, 1, 2].map(i => val(x + i)); if (!c.every(Boolean)) return m('Write two strengths and one next step first.'); [0, 1, 2].forEach(i => draft(x + i, '')); send({ c: Object.assign({}, v.c, { [x]: c }) }); window.scrollTo(0, 0); }
    if (a === 'q') { const l = P.qs.map((q, i) => (v.v || [])[i] >= 0 ? v.v[i] : -1); l[+x] = +y; send({ v: l }); }
    if (a === 'b') { if ((v.v || {})[P.i] == null) send({ v: Object.assign({}, v.v, { [P.i]: +x }) }); }
    if (a === 'v') send({ v: Object.assign({}, v.v, { [P.round]: +x }) });
    if (a === 'copy') { const t = v.p + '\n\n' + G.LABELS.map((l, i) => l + ': ' + seat.back[i]).join('\n'); navigator.clipboard.writeText(t).then(() => { $('m2').textContent = 'Copied. Paste it into your notes.'; }, () => { $('m2').textContent = 'Couldn’t copy. Select the words and copy them yourself.'; }); }
  });

  const asked = new URLSearchParams(location.search).get('code'); let was = null; try { was = sessionStorage.getItem(KEY); } catch (e) { /* none */ }
  if (asked) history.replaceState(null, '', location.pathname);
  code = (asked || was || '').toUpperCase(); form(''); if (code) join(code);
  let who = SP.user && SP.user.email;
  SP.ready.push(() => { const me = SP.user && SP.user.email; if (who && me !== who) { leave(); kept = ''; form(''); } who = me; if (me && !inside && code && $('j-code')) join($('j-code').value || code); });
})();
