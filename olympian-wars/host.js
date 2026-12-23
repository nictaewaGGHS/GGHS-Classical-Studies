/* Olympian Wars: the teacher's screen for the class game. This computer is the dealer: it runs every table (dealer.js) and passes
   messages through Firebase (fire.js). If this page is closed the games wait, and carry on when it is opened again. */
(() => {
  const $ = id => document.getElementById(id), SAVE = 'olympian_wars_host', main = $('host'), DAY = 864e5;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let db = null, uid = '', code = '', D = null, size = OWSettings.read().players, fill = true, plan = null, order = {}, picked = null, drag = false, dirty = false, linked = true, ticker = null, offs = [], beat = false;
  const saved = () => { try { const s = JSON.parse(localStorage.getItem(SAVE)); return s && Date.now() - s.at < DAY / 2 ? s : null; } catch (e) { return null; } };
  const say = t => { main.innerHTML = `<section><p style="font-size:20px">${t}</p></section>`; };

  /* ---------- signing in: only the teacher's Google account may open a game ---------- */
  async function start() {
    if (!window.OW_FIRE) return say('The class game isn’t switched on yet.');
    say('Getting ready…');
    const only = await new Promise(r => navigator.locks ? navigator.locks.request('olympian-wars-host', { ifAvailable: true }, l => { r(!!l); return l && new Promise(() => { }); }) : r(true));
    if (!only) return say('The class game is already open in another tab. Use that one, or close it and refresh this page.');   // two dealers would deal two different games
    try {
      db = OWFire.open(OW_FIRE, 'teacher');
      let u = await db.user(), tok = null; try { tok = JSON.parse(localStorage.getItem('sp_tok')); } catch (e) { /* none */ }
      if (!u && tok && tok.tok && tok.exp > Date.now() + 6e4) try { u = await db.google(tok.tok); } catch (e) { /* ask again below */ }
      if (!u) return signIn(); await ready(u);
    } catch (e) { say('Couldn’t reach the game’s database. Check the internet, then refresh this page.'); }
  }
  function signIn() {
    main.innerHTML = '<section><h2>Sign in to run a class game</h2><p style="font-size:19px">Use your school Google account. Students never need to do this.</p><div id="h-gb"></div></section>';
    const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client';
    s.onload = () => { google.accounts.id.initialize({ client_id: '769994313570-m1hrs55qfpdh6ukbcm2v7kf3absuae1j.apps.googleusercontent.com', hd: 'gghs.school.nz', callback: async r => { try { await ready(await db.google(r.credential)); } catch (e) { say('That sign-in didn’t work. Refresh the page and try again.'); } } }); google.accounts.id.renderButton($('h-gb'), { theme: 'filled_black', size: 'large' }); };
    s.onerror = () => say('Google sign-in didn’t load. Check the internet and refresh this page.'); document.head.append(s);
  }
  async function ready(u) {
    uid = u.uid;
    if (!await db.get('teacher').then(() => true, e => { if (/denied/i.test(e.message)) return false; throw e; })) {   // the database only lets the teacher read this
      await db.out(); return say('Only the teacher’s account can run a class game. Refresh this page to sign in with a different account.'); }
    const s = saved(); let same = false; try { same = !!sessionStorage.getItem(SAVE); } catch (e) { /* no matter */ }
    if (s && s.uid === uid && await db.get(`rooms/${s.code}/host`) === uid) { if (same) return carryOn(s); return welcome(s); }   // a reload goes straight back in
    welcome(null);
  }
  function welcome(s) {
    main.innerHTML = `<section><h2>Set up a class game</h2><p style="font-size:19px">You get a fresh code. Students open Olympian Wars, type the code and choose a nickname. The code lasts until you set up again, however many games you play.</p>${s ? `<p style="font-size:19px">Your last game, <b>${s.code}</b>, is still open.</p>` : ''}<div class="btns" style="justify-content:flex-start">${s ? '<button class="b" id="h-carry">Carry on with ' + s.code + '</button><button class="b alt" id="h-new">Set up a new one</button>' : '<button class="b" id="h-new">Set up a class game</button>'}</div><p class="note" style="margin-top:14px">Keep this page open while the class plays: your computer deals the cards. Change the timer, the gods and everything else in Settings.</p></section>`;
    $('h-new').addEventListener('click', e => { e.target.disabled = true; fresh().catch(() => say('Couldn’t set up the game. Check the internet, then refresh this page.')); });
    if (s) $('h-carry').addEventListener('click', () => carryOn(s));
  }

  /* ---------- the room ---------- */
  const newCode = () => { const L = 'BCDFGHJKLMNPQRSTVWXZ', a = crypto.getRandomValues(new Uint32Array(5)); return Array.from(a, x => L[x % L.length]).join(''); };   // no vowels, so it never spells anything
  async function fresh() {
    const old = await db.get('last/' + uid); if (old && await db.get(`rooms/${old}/host`) === uid) await db.remove('rooms/' + old);
    for (let i = 0; i < 9; i++) { code = newCode(); if (!await db.get(`rooms/${code}/host`)) break; }
    await db.set('rooms/' + code, { host: uid, made: db.now, info: { on: true, paused: false } }); await db.set('last/' + uid, code); plan = null; order = {};
    run(null);
  }
  const carryOn = s => { code = s.code; size = s.size; fill = s.fill; plan = s.plan || null; order = s.order || {}; run(s.games); };

  let batch = null;   // everything sent in one go travels as one message
  function put(path, v) { if (!batch) { batch = {}; Promise.resolve().then(() => { const b = batch; batch = null; db.update(b).catch(() => { }); }); } batch[`rooms/${code}/${path}`] = v; }
  function send(u, p, events, all) {
    if (all) { if (batch) Object.keys(batch).forEach(k => { if (k.startsWith(`rooms/${code}/seat/${u}/`)) delete batch[k]; }); put('seat/' + u, { v: JSON.stringify(p) }); return; }
    const whole = batch && batch[`rooms/${code}/seat/${u}`];
    const one = (k, v) => { if (whole) { if (v !== null) k === 'v' ? whole.v = v : (whole.ev = whole.ev || {})[k.slice(3)] = v; } else put(`seat/${u}/${k}`, v); };   // the database refuses a parent and its child in one message
    one('v', JSON.stringify(p)); events.forEach(([n, e]) => { one('ev/' + n, JSON.stringify(e)); });
    if (events.length) for (let n = events[0][0]; n <= events[events.length - 1][0]; n++) if (n > OWDealer.KEEP) one('ev/' + (n - OWDealer.KEEP), null);
  }
  function run(games) {
    D = OWDealer.create({ send, changed() { dirty = true; } }, OWSettings.read, games); D.wake(Date.now()); window.OWHost = { D, get code() { return code; } };   // for the tests
    try { sessionStorage.setItem(SAVE, '1'); } catch (e) { /* no matter */ }
    offs.push(db.on('.info/connected', yes => {
      linked = yes; D.tick(Date.now()); D.hold(!yes); $('hold').hidden = yes; $('hold').innerHTML = '<div><h2>Your computer has lost the internet</h2><p>Every table is waiting. It carries on by itself when you are back.</p></div>';
      if (yes) db.bye(`rooms/${code}/info/on`, false).then(() => db.set(`rooms/${code}/info/on`, true)).catch(() => { });
    }));
    const lost = () => { stop(); say('This class game has been closed. Refresh the page to set up a new one.'); };
    offs.push(db.each(`rooms/${code}/who`, (u, w) => {
      if (!w || typeof w.name !== 'string') return; const k = D.st.who[u];
      if (!k || k.asked !== w.name) { if (w.on) D.join(u, w.name); } else D.online(u, w.on);
    }, lost));
    offs.push(db.each(`rooms/${code}/move`, (u, t) => { try { D.move(u, JSON.parse(t)); } catch (e) { /* not a move */ } }, lost));
    // The clock runs in a worker, because browsers slow a page's own timers right down when another tab is in front.
    ticker = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),250)'], { type: 'text/javascript' })));
    ticker.onmessage = () => { if (!D) return; D.tick(Date.now()); if (dirty && !beat) { beat = true; setTimeout(() => { beat = false; if (dirty) { dirty = false; save(); draw(); } }, 200); } };
    $('h-pause').hidden = $('h-end').hidden = false; pauseLabel(); awake(); frame(); save();
  }
  function save() { if (D) try { localStorage.setItem(SAVE, JSON.stringify({ at: Date.now(), uid, code, size, fill, plan, order, games: D.save() })); } catch (e) { /* carries on without */ } }
  function stop() { offs.forEach(f => f()); offs = []; if (ticker) ticker.terminate(); ticker = null; D = null; try { localStorage.removeItem(SAVE); sessionStorage.removeItem(SAVE); } catch (e) { /* no matter */ } $('h-pause').hidden = $('h-end').hidden = true; document.body.classList.remove('playing'); $('hold').hidden = true; }
  window.addEventListener('pagehide', save);
  let lock = null; async function awake() { try { lock = await navigator.wakeLock.request('screen'); } catch (e) { /* not allowed: the computer may sleep */ } }
  document.addEventListener('visibilitychange', () => { if (D && !document.hidden) awake(); });

  /* ---------- the screen ---------- */
  function frame() {
    main.innerHTML = `<section class="code"><b>${code}</b><ol><li>Open <b style="all:unset;font-weight:700">Olympian Wars</b> on the Classics site</li><li>Type this code and a nickname</li><li>Click Join</li></ol></section>
      <section><h2 id="h-n"></h2><ul class="who" id="h-who"></ul></section>
      <section><h2 id="h-t">Tables</h2><div class="how"><span>Players at a table</span><div class="pick" id="h-size">${[3, 4, 5, 6].map(n => `<button data-n="${n}">${n}</button>`).join('')}</div><label><input type="checkbox" id="h-fill" ${fill ? 'checked' : ''}>Fill empty seats with computer players</label></div><p id="h-plan" style="font-size:18px"></p><div class="tabs seats" id="h-seats"></div><div class="btns" style="justify-content:flex-start"><button class="b" id="h-deal">Deal</button><button class="b alt" id="h-add">Add a table</button><button class="b alt" id="h-mix">Shuffle everyone</button></div><p class="note" id="h-said" role="status"></p></section>
      <div class="tabs" id="h-tabs"></div>`;
    $('h-size').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { size = +b.dataset.n; plan = null; save(); draw(); } });   // a new size means new tables
    $('h-fill').addEventListener('change', e => { fill = e.target.checked; save(); draw(); });
    $('h-deal').addEventListener('click', () => { if (D.st.tables.some(t => !t.done) && !sure($('h-deal'), 'Stop these games and deal new ones?')) return; D.pause(false); pauseLabel(); const ids = {}; Object.keys(D.st.who).forEach(u => { ids[D.st.who[u].name] = u; });
      D.deal(size, fill, seating().map(g => g.map(n => ids[n]))); if (!plan) order = {}; save(); draw(); window.scrollTo(0, 0); });   // left alone, the next deal is shuffled again
    $('h-add').addEventListener('click', () => { plan = seating(); plan.push([]); save(); draw(); });
    $('h-mix').addEventListener('click', () => { plan = null; order = {}; picked = null; save(); draw(); });
    // Moving somebody: drag their name onto a table, or click the name and then the table.
    const S = $('h-seats'), put1 = k => { if (picked !== null) move(picked, k); picked = null; drag = false; draw(); }, tab = e => e.target.closest('[data-k]');
    S.addEventListener('click', e => { const n = e.target.closest('[data-name]'), x = e.target.closest('[data-x]'), k = tab(e); if (x) { plan = seating(); plan.splice(+x.dataset.x, 1); save(); return draw(); } if (n) { picked = picked === n.dataset.name ? null : n.dataset.name; return draw(); } if (k) put1(+k.dataset.k); });
    S.addEventListener('dragstart', e => { const n = e.target.closest && e.target.closest('[data-name]'); if (!n) return; picked = n.dataset.name; drag = true; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', picked); });
    S.addEventListener('dragover', e => { const k = tab(e); S.querySelectorAll('.over').forEach(x => x !== k && x.classList.remove('over')); if (k && drag) { e.preventDefault(); k.classList.add('over'); } });
    S.addEventListener('drop', e => { const k = tab(e); if (k && drag) { e.preventDefault(); put1(+k.dataset.k); } });
    S.addEventListener('dragend', () => { if (drag) { drag = false; picked = null; draw(); } });
    $('h-who').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !sure(b, 'really?')) return; const u = b.dataset.u; D.remove(u); put('who/' + u, null); put('move/' + u, null); draw(); });
    $('h-tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) D.again(+b.dataset.t); });
    draw();
  }
  // Who sits where at the next deal, as lists of nicknames. Until the teacher changes something it is a shuffle.
  function seating() {
    const names = Object.values(D.st.who).filter(w => w.on || plan).map(w => w.name);
    if (!plan) { names.forEach(n => { if (!(n in order)) order[n] = Math.random(); }); names.sort((a, b) => order[a] - order[b]); return D.split(names.length, size).map(n => names.splice(0, n)); }
    plan = plan.map(g => g.filter(n => names.includes(n)));   // people who have been removed go; people who have dropped out keep their place
    names.filter(n => !plan.some(g => g.includes(n))).forEach(n => { const g = plan.slice().sort((a, b) => a.length - b.length)[0]; if (g && g.length < 6) g.push(n); else plan.push([n]); });
    return plan.map(g => g.slice());
  }
  let note = '';
  function move(name, k) {
    const p = seating(); note = ''; if (!p[k] || p[k].includes(name)) return;
    if (p[k].length >= 6) { note = 'That table is full. Six is the most.'; return; }
    plan = p.map(g => g.filter(n => n !== name)); plan[k].push(name); save();
  }
  let asked = null, askedAt = 0;   // anything that stops a game takes two clicks
  function sure(b, text) { const k = b.id || b.dataset.u; if (asked === k && Date.now() - askedAt < 5000) { asked = null; return true; } asked = k; askedAt = Date.now(); b.textContent = text; setTimeout(() => { if (asked === k) { asked = null; draw(); $('h-end').textContent = 'Finish and close'; } }, 5000); return false; }
  const s = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  function draw() {
    if (!D || !$('h-who')) return; const W = D.st.who, us = Object.keys(W), on = us.filter(u => W[u].on), T = D.st.tables, going = T.some(t => !t.done);
    document.body.classList.toggle('playing', !!T.length);
    $('h-n').textContent = on.length ? `${s(on.length, 'player')} here` : 'Nobody has joined yet';
    if (!asked) $('h-who').innerHTML = us.map(u => `<li class="${W[u].on ? '' : 'gone'}">${esc(W[u].name)}<small>${W[u].on ? W[u].wins ? s(W[u].wins, 'win') : '' : 'has dropped out'}</small><button data-u="${u}" title="Take ${esc(W[u].name)} out of the game">remove</button></li>`).join('');
    $('h-size').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === size));
    if (!drag) {
      const P = seating(), here = Object.fromEntries(us.map(u => [W[u].name, W[u].on])), extra = g => Math.max(3, g.length, fill ? size : 0) - g.filter(n => here[n]).length, ai = P.reduce((n, g) => n + extra(g), 0);
      $('h-plan').textContent = !P.length ? 'When people have joined, they appear here at their tables.' : `${s(on.length, 'player')} at ${s(P.length, 'table')}` + (ai ? `, with ${s(ai, 'computer player')} filling the gaps.` : '.') + (picked ? ` Now click a table for ${picked}.` : ' To move somebody, drag their name to another table, or click the name and then the table.');
      $('h-seats').innerHTML = P.map((g, k) => `<div class="tab ${picked ? 'to' : ''}" data-k="${k}"><h3>Table ${k + 1}${g.length ? '' : `<button data-x="${k}">Take away</button>`}</h3>${g.map(n => `<button draggable="true" data-name="${esc(n)}" class="${here[n] ? '' : 'gone'}" aria-pressed="${picked === n}">${esc(n)}</button>`).join('')}${extra(g) ? `<span class="ai">+ ${s(extra(g), 'computer player')}</span>` : ''}</div>`).join('');
      $('h-deal').disabled = !P.length; $('h-mix').disabled = !on.length; if (!asked) $('h-deal').textContent = T.length ? 'Deal these tables' : 'Deal';
    }
    $('h-t').textContent = T.length ? 'The next deal' : 'Tables'; $('h-said').textContent = note ? note : going ? 'Anyone who joins now takes over from a computer player, or waits for the next deal.' : '';
    $('h-tabs').innerHTML = T.map(t => { const P = D.live[t.id].g.s, turn = P.phase === 'open' || P.phase === 'openCall' ? -1 : P.turn;   // only what everybody at the table can see
      return `<div class="tab ${t.done ? 'done' : ''}"><h3>Table ${t.id}<button data-t="${t.id}">${t.done ? 'Deal this table again' : ''}</button></h3><table>${t.seats.map((x, i) => { const p = P.players[i], w = W[x.uid]; return `<tr class="${p.out ? 'out' : ''} ${i === turn && !t.done ? 'turn' : ''}"><td class="${w ? '' : 'ai'}">${esc(w ? w.name : x.ai)}${w ? w.on ? '' : ' (dropped out)' : ' (computer)'}</td><td class="gods">${'<i></i>'.repeat(p.hand.length)}${'<i class="x"></i>'.repeat(p.down.length)}</td><td class="ob"><i></i>${p.obols}</td></tr>`; }).join('')}</table><p>${t.done ? esc(t.won) + ' wins!' : esc(t.note || '')}</p></div>`; }).join('');
    $('h-tabs').querySelectorAll('button:empty').forEach(b => b.remove());
  }
  const pauseLabel = () => { const p = D && D.st.paused; $('h-pause').textContent = p ? 'Carry on' : 'Pause everyone'; put('info/paused', !!p); };
  $('h-pause').addEventListener('click', () => { D.pause(!D.st.paused); pauseLabel(); });
  $('h-end').addEventListener('click', async e => { if (!sure(e.target, 'Close it for everyone?')) return; const c = code; stop(); e.target.textContent = 'Finish and close'; say('Closing…'); try { await db.set(`rooms/${c}/info`, null); await db.remove('rooms/' + c); } catch (x) { /* the next set-up clears it */ } welcome(null); });
  $('dlg-x').addEventListener('click', () => $('dlg').close());
  $('h-settings').addEventListener('click', () => { $('dlg-in').innerHTML = '<h2>Settings</h2><p>These apply to every table. Students can’t change them.</p>'; OWSettings.form($('dlg-in'), 'b alt', () => { if (!D || !D.st.tables.length) { size = OWSettings.read().players; draw(); } }); $('dlg').showModal(); $('dlg').scrollTop = 0; });
  start();
})();
