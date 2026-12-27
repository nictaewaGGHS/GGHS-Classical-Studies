/* Writing Room: the student's page. They join with the teacher's code, read what is recorded, then write in full screen.
   Every change is saved to the database every couple of seconds, and to this browser at once in case the internet drops. */
(() => {
  const $ = id => document.getElementById(id), { esc } = WR, body = $('body');
  let db, uid = '', code = '', base = '', name = '', info = {}, practice = false, clock = null, ctl = {}, on = true, skew = 0, linked = true, lostAt = 0;
  let pen = null, text = '', pend = [], st = null, begun = false, sent = 0, copied = '', away = null, back = 0, wentAt = 0, tab = Math.random().toString(36).slice(2), other = false, offs = [], beat = 0, evn = 0, warned = '', locked = 0, easy = false, paper = null, quoted = '';
  const now = () => Date.now() + skew, KEEP = () => `wr_${code}_${uid}`, keep = v => { try { v == null ? localStorage.removeItem(KEEP()) : localStorage.setItem(KEEP(), v); } catch (e) { /* the database still has it */ } };
  const ends = () => clock && clock.end ? clock.end + (ctl.extra || 0) * 6e4 : 0;
  const running = () => !!(on && !other && clock && clock.start && now() < ends() && !st.d);
  const locks = () => info.lock !== false;   // the teacher's choice; only the teacher can undo a lock
  const lock = () => { if (locks() && !locked) { locked = Math.round(now()); db.set(`${base}/lock/${uid}`, locked).catch(fail); } };
  const full = () => !document.documentElement.requestFullscreen || !!document.fullscreenElement;

  /* ---------- joining ---------- */
  function form(msg) {
    body.innerHTML = `<section class="card"><h2>Join a writing room</h2><form id="f"><label class="f">The code from your teacher<input id="code" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false"></label><p id="msg" class="bad" role="alert">${msg || ''}</p><button class="btn alt">Next</button></form></section>`;
    $('code').value = code || (new URLSearchParams(location.search).get('code') || ''); $('code').focus();
    $('f').onsubmit = e => { e.preventDefault(); look($('code').value); };
  }
  const oops = t => { if ($('msg')) $('msg').textContent = t; else form(esc(t)); };
  const BROKE = 'That didn’t work. Check the internet and try again. If it keeps happening, tell your teacher.';
  async function look(c) {
    code = c.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (!/^[A-Z]{3}\d{3}$/.test(code)) return oops('The code is three letters and three numbers, such as KTM482.');
    try {
      const u = await db.user() || await db.guest(); base = 'writing/rooms/' + code;   // looking at a code needs some kind of sign-in; a guest one carries no name
      const [i, p, o] = await Promise.all(['info', 'practice', 'on'].map(k => db.get(base + '/' + k)));
      if (!i) return oops('There is no writing room with that code. Check it and try again.');
      if (!o) return oops('That writing room has been closed.');
      info = WR.json(i, {}); practice = p === true; paper = null;
      if (info.paper) { await WR_PAPERS.load(); paper = WR_PAPERS.get(info.paper); if (!paper) return oops('This room’s past paper isn’t there any more. Tell your teacher.'); } await sign(u);
    } catch (e) { oops(BROKE); }
  }
  async function sign(u) {
    if (practice ? u.isAnonymous : !u.isAnonymous && u.email) return hello(u);
    if (practice) { await db.out(); return hello(await db.guest()); }
    body.innerHTML = `<section class="card"><h2>${esc(info.title)}</h2><p>Sign in with your school Google account to go in.</p><div id="g"></div><p id="msg" class="bad" role="alert"></p></section>`;
    WR.google($('g'), async tok => { const p = WR.who(tok); if (!String(p.email).toLowerCase().endsWith('@' + WR_CONFIG.domain)) return oops('Use your @' + WR_CONFIG.domain + ' account.');
      try { const g = await db.google(tok); name = p.name || p.email; hello(g); } catch (e) { oops(BROKE); } });
  }
  async function hello(u) {
    uid = u.uid; const was = await db.get(`${base}/who/${uid}`).catch(() => null); if (was) name = was.name; else if (!practice) name = name || u.displayName || u.email;
    body.innerHTML = `<section class="card"><h2>${esc(info.title)}</h2>
      ${practice ? `<label class="f">A made-up name<input id="nm" maxlength="40" autocomplete="off"></label><p class="note">This is a practice room, so don’t use a real name.</p>` : `<p>You’re signed in as <b>${esc(name)}</b>.</p>`}
      ${paper ? `<p>This room uses a past paper. ${paper.src.length ? 'The question and the sources are' : 'The question is'} beside your writing${paper.src.length ? ', so you never need to leave the page. Click a picture to make it bigger' : ''}.</p>` : ''}
      <h3>What your teacher can see</h3><ul class="plain">
      <li>What you write, while you write it, and a playback of how it was written.</li>
      <li>When you leave this page or full screen, and for how long.</li>
      ${locks() ? '<li><b>If you leave this page or full screen, even by accident, your writing locks.</b> It stays saved, but you can’t carry on until your teacher lets you back in. Closing or refreshing the page locks it too.</li>' : ''}
      <li>When a big chunk of text arrives at once, such as a paste, and what it was.</li>
      <li>When your page closes or loses the internet.</li></ul>
      <h3>What this page can’t see</h3><p>Your camera, your microphone, your screen, your other tabs, or anything else on your computer.</p>
      <p class="note">Your writing${practice ? '' : ', name and school email'} and this record are kept on Google Firebase until your teacher deletes the room. Google also sees your computer’s internet address.</p>
      <p id="msg" class="bad" role="alert"></p><button class="btn alt" id="go">${was ? 'Go back in' : 'I understand, go in'}</button></section>`;
    if (practice) { $('nm').value = name; $('nm').focus(); }
    $('go').onclick = async () => { if (practice) name = $('nm').value.trim(); if (!name) return oops('Type a made-up name first.');
      $('go').disabled = true; const fs = goFull(); try { await enter(was); await fs; } catch (e) { offs.forEach(f => f()); offs = []; if ($('go')) $('go').disabled = false; oops(BROKE); } };
  }
  const goFull = () => full() ? null : document.documentElement.requestFullscreen({ navigationUI: 'hide' }).then(() => navigator.keyboard && navigator.keyboard.lock && navigator.keyboard.lock(['Escape'])).catch(() => { });   // where the browser allows it, Esc must be held down to leave, so one tap doesn't lock anybody out

  /* ---------- the room ---------- */
  async function enter(was) {
    const me = `${base}/who/${uid}`, here = () => db.set(me, { name: String(name).slice(0, 60), email: practice ? '' : user.email, on: true, tab }).then(() => db.bye(me + '/on', db.now));
    const user = await db.user();
    const [t, s, c, k, l] = await Promise.all([db.get(`${base}/text/${uid}`), db.get(`${base}/st/${uid}`), db.get(base + '/clock'), db.get(`${base}/ctl/${uid}`), db.get(`${base}/lock/${uid}`)]);
    skew = await new Promise(ok => { const f = db.on('.info/serverTimeOffset', v => { ok(v || 0); setTimeout(() => f(), 0); }); });
    st = Object.assign({ w: 0, a: 0, an: 0, at: 0, pn: 0, pc: 0, ty: 0, d: 0 }, WR.json(s, {})); text = t || ''; clock = c; ctl = k || {}; locked = l || 0;
    wentAt = was ? st.a || (typeof was.on === 'number' ? was.on : now()) : 0; st.a = 0; if (!running()) wentAt = 0;
    await here(); page(); if (wentAt) lock();
    let mine = null; try { mine = localStorage.getItem(KEEP()); } catch (e) { /* none */ }
    if (mine != null && mine !== text) { pend.push([now(), ...WR.diff(text, mine), 'r']); text = mine; }   // typed just before the page closed, never sent
    pen.value = text;
    let one = true;
    offs.push(db.on('.info/connected', yes => { if (!yes && !one) { linked = false; lostAt = now(); } if (yes) { if (!one) { linked = true; here().catch(() => { }); if (lostAt && running()) event({ k: 'net', ms: now() - lostAt, at: lostAt }); lostAt = 0; } one = false; } draw(); }));
    offs.push(db.on(me + '/tab', v => { if (v && v !== tab && linked) { flush(); other = true; draw(); } }));
    offs.push(db.on(me + '/on', v => { if (typeof v === 'number' && linked && !other) db.set(me + '/on', true).catch(() => { }); }));   // the same student closed an older tab
    offs.push(db.on(`${base}/lock/${uid}`, v => { locked = v || 0; watch(); }));
    offs.push(db.on(base + '/clock', v => { clock = v; draw(); }), db.on(base + '/on', v => { if (on && !v && !pend.length && sent >= 0) keep(null); on = !!v; draw(); }));
    offs.push(db.on(`${base}/ctl/${uid}`, v => { ctl = v || {}; if (st.d && ctl.reopen > st.d) { st.d = 0; status(); } draw(); }));
    offs.push(db.on(base + '/info', v => { if (v) { info = WR.json(v, info); $('task').textContent = info.task || ''; showTask(); $('ttl').textContent = info.title; pen.spellcheck = !!info.spell; } }));
    ['visibilitychange', 'fullscreenchange'].forEach(e => document.addEventListener(e, watch)); ['blur', 'focus', 'pagehide'].forEach(e => window.addEventListener(e, watch));
    beat = setInterval(tick, 1000); draw();
  }
  function page() {
    document.body.classList.add('writing'); $('top').hidden = true; body.hidden = true;
    document.body.insertAdjacentHTML('beforeend', `<div class="wbar"><span class="ttl" id="ttl">${esc(info.title)}</span><button class="btn sm" id="pb" hidden>Hide the paper</button><span id="wc"></span><span class="clk" id="clk" role="timer"></span><button class="btn sm" id="hand">Hand in</button></div>
      <details class="wtask" open><summary>The task</summary><div id="task">${esc(info.task || '')}</div></details><div class="wsay" id="say" role="status" hidden></div>
      <div class="wmid"><aside id="side" aria-label="The past paper" tabindex="0" hidden></aside><textarea id="pen" aria-label="Your writing" placeholder="Write here" autocomplete="off" autocorrect="off" data-gramm="false" data-gramm_editor="false" data-enable-grammarly="false" readonly></textarea></div>
      <div class="wfoot"><span id="saved"></span><span>Your teacher can see your writing, when you leave this page, and big pastes.</span></div><div class="cover" id="cover" hidden></div>`);
    if (paper) {
      const s = $('side'); s.innerHTML = WR_PAPERS.html(paper, info.qn); WR_PAPERS.wire(s);
      s.querySelectorAll('[name=wq]').forEach(i => { i.onchange = () => { st.q = +i.value; status(); }; });
      ['copy', 'dragstart'].forEach(e => s.addEventListener(e, () => { quoted = String(getSelection()); }));
      $('pb').onclick = () => { s.hidden = !s.hidden; $('pb').textContent = s.hidden ? 'Show the paper' : 'Hide the paper'; pen.focus(); };
    }
    showTask();
    pen = $('pen'); pen.spellcheck = !!info.spell;
    pen.addEventListener('input', e => change(e.inputType || ''));
    ['copy', 'cut'].forEach(e => pen.addEventListener(e, () => { copied = pen.value.slice(pen.selectionStart, pen.selectionEnd); }));
    pen.addEventListener('dragstart', () => { copied = pen.value.slice(pen.selectionStart, pen.selectionEnd); });
    $('hand').onclick = () => cover('hand');
  }

  // The question, sources and task stay hidden until the clock starts
  let began = false;
  function showTask() { const go = !!(clock && clock.start); document.querySelector('.wtask').hidden = !go || !info.task; if (paper && go !== began) { $('side').hidden = $('pb').hidden = !go; $('pb').textContent = 'Hide the paper'; } began = go; }
  const flat = s => s.replace(/\s+/g, ' ').trim();

  /* ---------- writing ---------- */
  function change(how) {
    const v = pen.value; if (v === text) return;
    if (pen.readOnly || locked || !running()) { pen.value = text; return; }   // a browser add-on tried to change it
    const d = WR.diff(text, v), t = now(), last = pend[pend.length - 1], undo = /^history/.test(how), mine = copied && d[2].trim() && copied.includes(d[2].trim()), cite = paper && quoted && d[2].trim() && flat(quoted).includes(flat(d[2]));
    const big = d[2].length >= WR.BIG && !undo, kind = big ? (mine ? 'm' : cite ? 'q' : 'p') : '';
    if (!kind && !d[1] && last && !last[4] && !last[2] && last[1] + last[3].length === d[0] && t - last[0] < 700 && last[3].length < 40) last[3] += d[2]; else pend.push([t, ...d, kind]);
    text = v; st.ty = t; st.w = WR.words(v); keep(v);
    if (kind === 'p') { st.pn++; st.pc += d[2].length; event({ k: 'paste', how: how === 'insertFromPaste' ? 'paste' : 'other', n: d[2].length, x: d[2].slice(0, 1500) }); note('A big chunk of text arrived at once. Your teacher can see this.'); }
    if (kind === 'q') event({ k: 'quote', n: d[2].length, x: d[2].slice(0, 1500) });
    count();
  }
  const fail = () => { sent = -1; draw(); };
  const key = () => String(Math.round(now())).padStart(14, '0') + String(evn++ % 1000).padStart(3, '0');
  function event(e) { db.update({ [`${base}/ev/${uid}/${key()}`]: JSON.stringify(Object.assign({ at: now() }, e)), [`${base}/st/${uid}`]: JSON.stringify(st) }).catch(fail); }
  function status() { db.set(`${base}/st/${uid}`, JSON.stringify(st)).catch(fail); }
  function flush() {
    if (!pend.length || other || !on) return; const p = pend; pend = []; st.w = WR.words(text); sent = 1;
    db.update({ [`${base}/text/${uid}`]: text, [`${base}/log/${uid}/${key()}`]: JSON.stringify(p), [`${base}/st/${uid}`]: JSON.stringify(st) })
      .then(() => { if (sent === 1) sent = 2; if (st.d && !pend.length) keep(null); draw(); }).catch(() => { pend = p.concat(pend); fail(); });
  }
  let n = 0;
  function tick() { if (pen && begun && running() && pen.value !== text) change('other'); if (++n % 2 === 0) flush(); watch(); draw(); }

  /* ---------- leaving the page ---------- */
  // Being away = this page can't be seen, isn't the one being used, or isn't full screen. Less than a second is let go.
  const why = () => document.hidden ? 'tab' : !document.hasFocus() ? 'win' : !full() && !easy ? 'fs' : '';
  const RANK = { fs: 1, win: 2, tab: 3 };
  function watch(e) {
    if (!st || !begun) return;
    if (locked) easy = true; else if (full()) easy = false;   // someone just let back in has time to press the full screen button
    const w = running() ? (e && e.type === 'pagehide' ? 'tab' : why()) : '';
    if (w && !away) { away = { at: now(), why: w }; st.a = away.at; flush(); status(); }
    else if (w) { if (RANK[w] > RANK[away.why]) away.why = w; if (now() - away.at >= 1000) lock(); }
    else if (!w && away) { const ms = Math.min(now(), ends() || now()) - away.at, a = away; away = null; st.a = 0;
      if (ms < 1000) status(); else { st.an++; st.at += ms; event({ k: 'away', why: a.why, ms, at: a.at }); if (running()) { lock(); note(`You left for ${WR.lasted(ms)}. Your teacher can see this.`); } } }
    draw();
  }

  /* ---------- the screen ---------- */
  let noteOff = 0;
  function note(t) { warned = t; clearTimeout(noteOff); noteOff = setTimeout(() => { warned = ''; draw(); }, 9000); draw(); }
  function count() { $('wc').textContent = WR.many(WR.words(pen.value), 'word'); }
  let covered = null;
  function cover(k) {
    if (k === covered) return; covered = k; $('cover').hidden = !k; if (!k) { if (running()) pen.focus(); return; }
    const T = {
      other: ['This is open somewhere else', '<p>You have opened this writing room in another tab or on another computer. Carry on there.</p>'],
      off: ['The room is closed', '<p>Your teacher has closed this room. Your writing was saved. You can close this page.</p>'],
      done: ['Handed in', '<p>Your writing is saved and your teacher has it. You can close this page.</p><p>Handed in by mistake? Keep this page open and tell your teacher, who can let you carry on.</p>'],
      time: ['Time is up', '<p>Your writing is saved and your teacher has it. Stay on this page until your teacher says to close it.</p>'],
      wait: ['You’re in', `<p>Waiting for your teacher to start the clock. Your page opens by itself.</p>${full() ? '' : '<button class="btn alt" id="cf">Go full screen</button>'}`],
      lock: ['Your writing is locked', '<p>You left the page. Everything you wrote is saved.</p><p>Put your hand up. Your teacher can let you back in, and this page opens by itself. Stay on it while you wait.</p>'],
      full: [wentAt || away ? 'Go back to full screen' : 'Ready to write', '<p>You can write only in full screen. The clock keeps going.</p><button class="btn alt" id="cf">Go full screen</button>'],
      hand: ['Hand in your writing?', `<p>You have written ${WR.many(WR.words(text), 'word')}. After you hand in, you can’t change it.</p><div class="row"><button class="btn alt" id="yes">Yes, hand in</button><button class="btn ghost" id="no">Keep writing</button></div>`]
    }[k];
    $('cover').innerHTML = `<div class="card" role="dialog" aria-modal="true"><h2>${T[0]}</h2>${T[1]}</div>`;
    if ($('cf')) $('cf').onclick = async () => { await goFull(); watch(); draw(); };
    if (k === 'hand') { $('no').onclick = () => { cover(''); draw(); }; $('yes').onclick = () => { change('other'); flush(); st.d = now(); event({ k: 'hand' }); cover(''); draw(); }; }
    const b = $('cover').querySelector('button'); if (b) b.focus();
  }
  function draw() {
    if (!pen || !st) return; showTask(); if (st.q) { const i = $('side').querySelector(`[name=wq][value="${+st.q}"]`); if (i) i.checked = true; } const run = running(), left = ends() - now();
    if (run && !begun && full()) { begun = true; if (wentAt) { const ms = now() - wentAt; st.an++; st.at += ms; event({ k: 'gone', ms, at: wentAt }); wentAt = 0; } else event({ k: 'start' }); }
    if (!run && pend.length) flush();
    pen.readOnly = !run || !!locked || !full(); if (paper) $('side').querySelectorAll('input').forEach(i => { i.disabled = !run || !!locked; }); $('hand').hidden = !run || !!locked;
    $('clk').textContent = clock && clock.start ? WR.clock(st.d ? 0 : left) : ''; $('clk').hidden = !!st.d; $('clk').classList.toggle('low', left < 3e5);
    const s = !linked ? 'No internet. Keep writing: it is saved on this computer and sends itself when you’re back.' : sent < 0 ? 'Something didn’t save. Keep this page open and tell your teacher.' : warned || (run && left < 3e5 && left > 285e3 ? 'Five minutes left.' : '');
    $('say').hidden = !s; $('say').textContent = s; $('saved').textContent = pend.length || sent === 1 ? 'Saving…' : sent === 2 ? 'Saved' : ''; count();
    const k = other ? 'other' : !on ? 'off' : st.d ? 'done' : !clock || !clock.start ? 'wait' : left <= 0 ? 'time' : locked ? 'lock' : !full() ? 'full' : covered === 'hand' ? 'hand' : ''; cover(k);
    if (k === 'wait' && $('cf') && full()) $('cf').remove();
  }
  window.addEventListener('beforeunload', e => { flush(); if (pen && running()) e.preventDefault(); });
  try { db = WR.db('student'); form(); if ($('code').value) look($('code').value); } catch (e) { form(BROKE); }
})();
