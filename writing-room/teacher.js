/* Writing Room: the teacher's page. Set up a room, watch who is writing, open a student to read along or play their writing back.
   Address: teacher.html#KTM482 opens a room again. */
(() => {
  const $ = id => document.getElementById(id), { esc, many } = WR, body = $('body');
  let db, uid = '', skew = 0, code = '', base = '', offs = [], R = {}, sel = '', one = null, iv = 0, stopPretend = null, ask = '';
  const now = () => Date.now() + skew, BROKE = 'That didn’t work. Check the internet and try again.';
  const say = t => { const m = $('msg'); if (m) m.textContent = t || ''; };
  const safe = f => async (...a) => { try { await f(...a); } catch (e) { console.error(e); say(BROKE); } };

  async function signin(msg) {
    body.innerHTML = `<section class="card"><h2>Teacher sign-in</h2><p>Sign in with your school Google account.</p><div id="g"></div><p id="msg" class="bad" role="alert">${esc(msg || '')}</p></section>`;
    WR.google($('g'), async tok => { try { await db.out().catch(() => { }); await db.google(tok); } catch (e) { return say(BROKE); } begin(); });
  }
  async function begin() {
    const u = await db.user(); if (!u) return signin();
    try { await db.get('writing/index/' + u.uid); } catch (e) { if (!/permission/i.test(String(e && (e.code || e.message)))) return signin(BROKE); await db.out(); return signin(`${u.email} can’t open the teacher page.`); }
    uid = u.uid; $('me').innerHTML = `${esc(u.email)} · <button class="btn sm" id="out">Sign out</button>`; $('out').onclick = async () => { leave(); await db.out(); $('me').textContent = ''; history.replaceState(null, '', location.pathname); signin(); };
    db.on('.info/serverTimeOffset', v => { skew = v || 0; });
    const c = location.hash.slice(1); if (/^[A-Z]{3}\d{3}$/.test(c)) open(c); else home();
  }
  function leave() { document.title = 'Writing Room · Teacher'; offs.forEach(f => f()); offs = []; shut(); clearInterval(iv); if (stopPretend) stopPretend(); stopPretend = null; code = ''; R = {}; ask = ''; }

  /* ---------- setting up ---------- */
  async function home(msg) {
    leave(); history.replaceState(null, '', location.pathname); let past = {}; try { past = await db.get('writing/index/' + uid) || {}; } catch (e) { msg = BROKE; }
    const L = Object.keys(past).map(c => Object.assign({ c }, WR.json(past[c], {}))).sort((a, b) => b.made - a.made);
    body.innerHTML = `<section class="card"><h2>Set up a writing room</h2><form id="f">
      <label class="f">Past paper<select id="pk"><option value="">No past paper</option></select></label>
      <div id="pbox" hidden><label class="f">Which one<select id="pp"></select></label><label class="f" id="pql">Question<select id="pq"></select></label><div id="pwarn"></div><details class="seen"><summary>See what students will see</summary><div id="pv" class="pv"></div></details></div>
      <label class="f">Title<input id="t" maxlength="120" value="Practice essay"></label>
      <label class="f"><span id="tl">The task, as students will see it</span><textarea id="task" maxlength="7000"></textarea></label>
      <label class="f" style="max-width:240px">Minutes<input id="mins" type="number" min="1" max="300" value="60" required></label>
      <label class="c"><input type="checkbox" id="spell">Spell check on</label>
      <label class="c"><input type="checkbox" id="lock" checked>Lock a student’s writing if they leave the page, until I let them back in</label>
      <h3>Who can join</h3>
      <label class="c"><input type="radio" name="w" value="p" checked>Practice: anyone with the code, with a made-up name</label>
      <label class="c"><input type="radio" name="w" value="s">School Google accounts only. Use this once the school has agreed to the monitoring.</label>
      <p id="msg" class="bad" role="alert">${esc(msg || '')}</p><button class="btn alt">Open the room</button></form></section>
      ${L.length ? `<section class="card"><h2>Your rooms</h2><table><tr><th>Title</th><th>Code</th><th>Made</th></tr>${L.map(x => `<tr><td><button class="name" data-c="${esc(x.c)}">${esc(x.title)}</button></td><td>${esc(x.c)}</td><td>${WR.day(x.made)}, ${new Date(x.made).toLocaleTimeString('en-NZ', { hour: 'numeric', minute: '2-digit' })}</td></tr>`).join('')}</table></section>` : ''}`;
    body.querySelectorAll('[data-c]').forEach(b => { b.onclick = () => open(b.dataset.c); });
    papers(); $('f').onsubmit = safe(async e => { e.preventDefault(); const A = 'ABCDEFGHJKLMNPRSTUVWXYZ', pick = s => s[Math.floor(Math.random() * s.length)];
      let c; do c = pick(A) + pick(A) + pick(A) + pick('23456789') + pick('23456789') + pick('23456789'); while (await db.get(`writing/rooms/${c}/host`));
      const title = $('t').value.trim() || 'Writing', made = Math.round(now()), info = { title, task: $('task').value.trim(), mins: Math.min(300, Math.max(1, +$('mins').value || 60)), spell: $('spell').checked, lock: $('lock').checked, paper: $('pk').value ? $('pp').value : '', qn: $('pk').value ? +$('pq').value : 0 };
      await db.set('writing/rooms/' + c, { host: uid, made, info: JSON.stringify(info), practice: body.querySelector('[name=w]:checked').value === 'p', on: true });
      await db.set(`writing/index/${uid}/${c}`, JSON.stringify({ title, made })); open(c); });
  }

  // The lists for choosing a past paper. The title follows the paper until the teacher types their own.
  async function papers() {
    const f = $('f'), W = WR_PAPERS; try { await W.load(); } catch (e) { if ($('f') === f) say('The past papers didn’t load. You can still open a room without one, or refresh to try again.'); return; } if ($('f') !== f) return;
    let auto = $('t').value; const opts = l => l.map(o => `<option value="${esc(o[0])}">${esc(o[1])}</option>`).join('');
    const see = () => { const p = W.get($('pp').value), n = +$('pq').value; $('pv').innerHTML = W.html(p, n); W.wire($('pv')); };
    const one = () => { const p = W.get($('pp').value); $('pql').hidden = p.qs.length < 2; $('pq').innerHTML = opts([[0, 'All of them. Students choose one'], ...p.qs.map(q => [q.n, `Only ${q.n}. ${q.q}`])]); $('pwarn').innerHTML = p.warn.map(w => `<p class="warn">${esc(w)}</p>`).join(''); if ($('t').value === auto) $('t').value = auto = p.title; see(); };
    $('pk').insertAdjacentHTML('beforeend', W.kinds().map(g => `<optgroup label="${esc(g[0])}">${opts(g[1])}</optgroup>`).join(''));
    $('pk').onchange = () => { const k = $('pk').value; $('pbox').hidden = !k; $('tl').textContent = k ? 'Anything to add for students (you can leave this empty)' : 'The task, as students will see it'; if (k) { $('pp').innerHTML = opts(W.of(k)); one(); } else if ($('t').value === auto) $('t').value = auto = 'Practice essay'; };
    $('pp').onchange = one; $('pq').onchange = see;
  }

  /* ---------- a room ---------- */
  const open = safe(async c => {
    leave(); code = c; base = 'writing/rooms/' + c; let i; try { i = await db.get(base + '/info'); } catch (e) { i = null; } if (!i) return home('That room isn’t there any more.');
    R = { info: WR.json(i, {}), practice: await db.get(base + '/practice'), who: {}, st: {}, ctl: {}, lock: {}, clock: null, on: true }; history.replaceState(null, '', '#' + c); sel = '';
    R.paper = null; if (R.info.paper) try { await WR_PAPERS.load(); R.paper = WR_PAPERS.get(R.info.paper); } catch (e) { /* said below */ } if (code !== c) return;
    const link = location.href.replace(/teacher\.html.*$/, '') + '?code=' + c;
    body.innerHTML = `<p><button class="btn ghost sm" id="back">← All rooms</button></p><div id="msg" class="bad" role="alert"></div>
      <div class="two"><section class="card"><h2>${esc(R.info.title)}</h2><div class="code">${c}</div><p>Students go to <b>${esc(link.replace(/^https?:\/\//, '').replace(/\?.*/, ''))}</b> and type the code.</p><p><a href="${esc(link)}" target="_blank" rel="noopener">Open the student page in a new tab</a></p>${R.info.task ? `<details><summary>The task</summary><div class="task">${esc(R.info.task)}</div></details>` : ''}${R.info.paper ? `<details class="seen"><summary>${R.paper ? esc(R.paper.name) : 'The past paper didn’t load. Refresh to try again.'}</summary><div class="pv" id="rv">${R.paper ? WR_PAPERS.html(R.paper, R.info.qn) : ''}</div></details>${R.paper ? R.paper.warn.map(w => `<p class="note">${esc(w)}</p>`).join('') : ''}` : ''}</section>
      <section class="card"><h2>The clock</h2><div class="big" id="clk"></div><div class="row" id="btns" style="margin-top:12px"></div></section></div>
      <section class="card"><h2 id="n"></h2><div id="lk" role="status"></div><div class="scroll"><table><thead><tr><th>Student</th><th>Now</th><th>Words</th><th>Left the page</th><th>Big chunks</th></tr></thead><tbody id="list"></tbody></table></div><div class="row" id="more" style="margin-top:14px"></div></section>
      <section class="card" id="one" hidden></section>`;
    if ($('rv')) WR_PAPERS.wire($('rv')); $('back').onclick = () => home(); body.addEventListener('click', click);
    offs.push(() => body.removeEventListener('click', click));
    ['who', 'st', 'ctl', 'lock', 'clock', 'on'].forEach(k => offs.push(db.on(`${base}/${k}`, v => { R[k] = v == null && k !== 'clock' ? (k === 'on' ? false : {}) : v; draw(); }, () => say(BROKE))));
    iv = setInterval(draw, 1000); draw();
  });
  const st = id => WR.json(R.st[id], { w: 0, a: 0, an: 0, at: 0, pn: 0, pc: 0, ty: 0, d: 0 });
  const ends = id => R.clock && R.clock.end ? R.clock.end + ((R.ctl[id] || {}).extra || 0) * 6e4 : 0;
  function state(id) {
    const s = st(id), w = R.who[id], t = now(), on = w.on === true;
    if (s.d) return ['d', 'Handed in']; if (R.clock && R.clock.start && t > ends(id)) return ['d', 'Time is up']; if (!R.on) return ['i', 'Room closed'];
    if (!on) return [s.ty ? 'a' : 'i', 'Page closed or offline ' + WR.lasted(t - w.on)]; if (s.a) return ['a', 'Away now, ' + WR.lasted(t - s.a)]; if (R.lock[id]) return ['a', 'Locked out, waiting'];
    if (!R.clock || !R.clock.start) return ['i', 'Waiting']; if (!R.st[id]) return ['i', 'Not in full screen yet']; if (!s.ty) return ['i', 'Nothing typed yet'];
    return t - s.ty > 12e4 ? ['i', 'No typing for ' + Math.floor((t - s.ty) / 6e4) + ' min'] : ['w', 'Writing'];
  }
  // Locked out and back at the page, so ready to be let in. Somebody still away would only lock again.
  const waiting = id => !!(R.on && R.lock[id] && R.who[id] && state(id)[1] === 'Locked out, waiting');
  const put = (id, h) => { const e = $(id); if (e && e._h !== h) { e._h = h; e.innerHTML = h; } };   // leaves the page alone when nothing has changed, so a click is never lost
  function draw() {
    if (!code || !$('list')) return; const ids = Object.keys(R.who).sort((a, b) => R.who[a].name.localeCompare(R.who[b].name)), c = R.clock, t = now();
    put('clk', !R.on ? 'Closed' : !c || !c.start ? 'Not started' : t < c.end ? WR.clock(c.end - t) : 'Time is up');
    const b = (k, l, cls = 'ghost') => `<button class="btn sm ${cls}" data-do="${k}">${l}</button>`, sure = (k, q, yes) => ask === k ? `<span>${q}</span>${b(k + '!', yes, 'alt')}${b('no', 'No')}` : '';
    put('btns', !R.on ? '' : !c || !c.start ? b('start', `Start the clock (${R.info.mins} min)`, 'alt') : sure('stop', 'Stop everyone now?', 'Yes, stop') || b('add', '+ 5 min for everyone') + (t < c.end ? b('stop', 'Stop now') : ''));
    put('n', ids.length ? many(ids.length, 'student') : 'Nobody is here yet');
    const wait = ids.filter(waiting); document.title = (wait.length ? `(${wait.length}) ` : '') + 'Writing Room · Teacher';
    put('lk', wait.length ? `<div class="warn row"><b>${many(wait.length, 'student')} locked out.</b>${wait.length > 1 ? b('inall', 'Let everyone back in', 'alt') : ''}</div>` : '');
    put('list', ids.map(id => { const s = st(id), [k, l] = state(id), x = (R.ctl[id] || {}).extra; return `<tr class="${id === sel ? 'sel' : ''}"><td><button class="name" data-open="${esc(id)}">${esc(R.who[id].name)}</button>${s.q ? `<div class="note">Question ${+s.q}</div>` : ''}${x ? `<div class="note">+ ${x} min</div>` : ''}</td><td><span class="st ${k}">${l}</span>${waiting(id) ? ` <button class="btn alt sm" data-in="${esc(id)}">Let back in</button>` : ''}</td><td>${s.w}</td><td class="${s.an ? 'flag' : ''}">${s.an ? `${many(s.an, 'time')}, ${WR.lasted(s.at)}` : 'No'}</td><td class="${s.pn ? 'flag' : ''}">${s.pn ? `${s.pn}, ${many(s.pc, 'character')}` : 'No'}</td></tr>`; }).join(''));
    put('more', (R.practice && R.on && !ids.some(i => /^pretend-/.test(i)) ? b('pretend', 'Add three pretend students') : '') + (ids.length ? b('save', 'Download everyone’s writing') : '') +
      (R.on ? sure('close', 'Close the room? Students can’t write after this.', 'Yes, close it') || b('close', 'Close the room') : sure('del', 'Delete the room and all its writing? This can’t be undone.', 'Yes, delete it') || b('del', 'Delete the room')));
    if (one && R.who[sel]) one.bits();
  }
  const click = safe(async e => {
    const o = e.target.closest('[data-open]'); if (o) return look(o.dataset.open);
    const i = e.target.closest('[data-in]'); if (i) return letIn([i.dataset.in]);
    const d = e.target.closest('[data-do]'); if (!d) return; const k = d.dataset.do, c = R.clock, t = Math.round(now()); say('');
    if (['stop', 'close', 'del'].includes(k)) ask = k; else ask = '';
    if (k === 'start') await db.set(base + '/clock', { start: t, end: t + R.info.mins * 6e4 });
    if (k === 'add') await db.set(base + '/clock/end', Math.max(c.end, t) + 3e5);
    if (k === 'stop!') await stop();
    if (k === 'close!') { $('more').textContent = 'Saving the last words, then closing…'; await stop(); await new Promise(r => setTimeout(r, 4000)); await db.set(base + '/on', false); }
    if (k === 'del!') { const x = code; leave(); await db.remove('writing/rooms/' + x); await db.remove(`writing/index/${uid}/${x}`); return home(); }
    if (k === 'inall') await letIn(Object.keys(R.who).filter(waiting));
    if (k === 'pretend') stopPretend = PretendClass(db, base, { now, clock: () => R.clock, locks: R.info.lock !== false, lock: id => R.lock[id] });
    if (k === 'save') await save();
    if (k === 'extra') await db.set(`${base}/ctl/${sel}/extra`, ((R.ctl[sel] || {}).extra || 0) + 5);
    if (k === 'again') await db.set(`${base}/ctl/${sel}/reopen`, t);
    draw();
  });
  const letIn = ids => { const t = Math.round(now()), u = {}; ids.forEach(id => { u[`${base}/lock/${id}`] = null; u[`${base}/ev/${id}/${String(t).padStart(14, '0')}999`] = JSON.stringify({ k: 'in', at: t }); }); return db.update(u); };
  // Stops the clock for everyone, including anybody with extra time
  async function stop() { const t = Math.round(now()), c = R.clock; if (!c || !c.start) return; const u = { [base + '/clock/end']: Math.min(c.end, t) }; Object.keys(R.ctl).forEach(id => { if (R.ctl[id].extra) u[`${base}/ctl/${id}/extra`] = 0; }); await db.update(u); }

  /* ---------- one student ---------- */
  function shut() { if (one) one.end(); one = null; sel = ''; if ($('one')) $('one').hidden = true; }
  function look(id) {
    shut(); sel = id; const box = $('one'), mine = []; let ops = [], evs = {}, at = [], pos = null, timer = 0, speed = 8, total = 0;
    box.hidden = false; box._h = ''; box.innerHTML = `<div class="row" style="justify-content:space-between"><h2 id="o-name"></h2><button class="btn ghost sm" id="o-x">Close</button></div><div class="row" id="o-bits"></div>
      <div class="view"><div><div class="play"><button class="btn alt sm" id="o-play">Play it back</button><input type="range" id="o-r" min="0" max="1000" value="1000" aria-label="Place in the playback"><select id="o-sp" aria-label="Speed"><option value="1">1×</option><option value="4">4×</option><option value="8" selected>8×</option><option value="30">30×</option></select><button class="btn ghost sm" id="o-now">Latest</button></div>
      <p class="note" id="o-t"></p><div class="paper" id="o-p"></div><p class="note"><mark style="background:#ffd28a">Orange</mark> = arrived all at once.</p></div><div><h3 style="margin-top:12px">What happened</h3><ul class="evs" id="o-e"></ul></div></div>`;
    $('o-name').textContent = R.who[id].name;
    // The playback squeezes every pause down to two seconds
    const line = () => { at = []; let x = 0; ops.forEach((o, i) => { if (i) x += Math.min(2000, Math.max(0, o[0] - ops[i - 1][0])); at.push(x); }); total = x + 1; };
    const paint = () => { const n = pos == null ? ops.length : at.filter(x => x <= pos).length; let s = { t: '', m: '' }; for (let i = 0; i < n; i++) s = WR.apply(s, ops[i]);
      const p = $('o-p'), low = p.scrollTop + p.clientHeight > p.scrollHeight - 40; p.innerHTML = WR.show(s) || '<span class="note">Nothing yet.</span>'; if (low || timer) p.scrollTop = p.scrollHeight;
      $('o-r').value = pos == null ? 1000 : Math.round(pos / total * 1000); $('o-t').textContent = pos == null ? `The writing so far. ${many(WR.words(s.t), 'word')}.` : n ? `At ${WR.time(ops[n - 1][0])}. ${many(WR.words(s.t), 'word')}.` : 'Before the first word.'; };
    const pause = () => { clearInterval(timer); timer = 0; $('o-play').textContent = 'Play it back'; };
    $('o-play').onclick = () => { if (timer) return pause(); if (!ops.length) return; if (pos == null) pos = 0; $('o-play').textContent = 'Pause'; timer = setInterval(() => { pos += 100 * speed; if (pos >= total) { pos = null; pause(); } paint(); }, 100); };
    $('o-sp').onchange = e => { speed = +e.target.value; }; $('o-r').oninput = e => { pause(); pos = +e.target.value >= 1000 ? null : e.target.value / 1000 * total; paint(); }; $('o-now').onclick = () => { pause(); pos = null; paint(); }; $('o-x').onclick = () => { shut(); draw(); };
    const list = () => { const L = Object.keys(evs).sort().map(k => WR.json(evs[k], {})); $('o-e').innerHTML = L.map(e => `<li class="${/away|paste|gone/.test(e.k) ? 'hot' : ''}"><button data-at="${+e.at || 0}"><small>${WR.time(e.at)}</small>${esc(WR.says(e))}${e.x ? `<q>${esc(e.x.length > 160 ? e.x.slice(0, 160) + '…' : e.x)}</q>` : ''}</button></li>`).join('') || '<li class="note">Nothing yet.</li>'; };
    $('o-e').onclick = e => { const b = e.target.closest('[data-at]'); if (!b || !ops.length) return; pause(); const n = ops.filter(o => o[0] <= +b.dataset.at + 50).length; pos = n ? at[n - 1] : -1; paint(); };
    mine.push(db.on(`${base}/log/${id}`, v => { ops = WR.ops(v); line(); if (pos == null) paint(); }, () => say(BROKE)), db.on(`${base}/ev/${id}`, v => { evs = v || {}; list(); }, () => say(BROKE)));
    one = { end: () => { pause(); mine.forEach(f => f()); }, bits: () => { const s = st(id), b = (k, l) => `<button class="btn ghost sm" data-do="${k}">${l}</button>`, [k, l] = state(id); put('o-bits', `<span class="st ${k}">${l}</span>` + (R.on && R.clock && R.clock.start ? b('extra', '+ 5 min for this student') : '') + (waiting(id) ? `<button class="btn alt sm" data-in="${esc(id)}">Let back in</button>` : '') + (R.on && s.d ? b('again', 'Let them carry on') : '')); } };
    draw(); box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- a copy on the teacher's own computer ---------- */
  async function save() {
    const all = await db.get(base), ids = Object.keys(all.who || {}).sort((a, b) => all.who[a].name.localeCompare(all.who[b].name));
    const p = R.paper, asked = n => { const l = p ? WR_PAPERS.only(p, R.info.qn || +n) : []; return l.length === 1 ? `<p><b>Question: ${esc(l[0].q)}</b></p>` : p ? '<p>No question chosen.</p>' : ''; };
    const part = id => { let s = { t: '', m: '' }; WR.ops((all.log || {})[id]).forEach(o => { s = WR.apply(s, o); }); const e = (all.ev || {})[id] || {};
      return `<section><h2>${esc(all.who[id].name)}</h2><p>${esc(all.who[id].email || '')} ${many(WR.words(s.t), 'word')}</p>${asked(WR.json((all.st || {})[id], {}).q)}<div class="t">${WR.show(s) || 'Nothing written.'}</div><h3>What happened</h3><ul>${Object.keys(e).sort().map(k => WR.json(e[k], {})).map(x => `<li>${WR.time(x.at)}: ${esc(WR.says(x))}</li>`).join('')}</ul></section>`; };
    const h = `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>${esc(R.info.title)}</title><style>body{font:17px/1.5 Arial,sans-serif;max-width:800px;margin:30px auto;padding:0 20px}section{break-after:page;border-top:2px solid #cf7a3c;margin-top:30px}.t{white-space:pre-wrap;font:18px/1.6 Georgia,serif}mark{background:#ffd28a}</style><h1>${esc(R.info.title)}</h1><p>${WR.day(all.made)}. Room ${code}. Orange = arrived all at once.</p>${p ? `<p>${esc(p.name)}</p>` : ''}<div class="t">${esc(R.info.task || '')}</div>${ids.map(part).join('')}</html>`;
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([h], { type: 'text/html' })); a.download = `writing-${code}.html`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4);
  }
  try { db = WR.db('teacher'); begin(); } catch (e) { body.innerHTML = `<p class="bad">${BROKE}</p>`; }
})();
