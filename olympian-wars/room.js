/* Olympian Wars: a game that other computers can join. This computer deals (dealer.js) and passes messages through Firebase (fire.js).
   Used by the teacher's class game (host.js, kept under "rooms") and by a student's game with friends (friends.js, kept under "friends").
     const R = OWRoom.run({ db, root, code, games, options, changed, link, lost, admit, me })
     options()      the settings            changed()  something is different, so save and draw    link(yes)  this computer lost or found the internet
     lost()         the room has gone       admit(uid, name)  may this person come in?            me         { uid, got(packet, events) } when this computer has a player too
   It gives back { D, put, stop }: the dealer, a way to write in the room, and the end. */
(() => {
  const newCode = () => { const L = 'BCDFGHJKLMNPQRSTVWXZ', a = crypto.getRandomValues(new Uint32Array(5)); return Array.from(a, x => L[x % L.length]).join(''); };   // no vowels, so it never spells anything
  // The clock runs in a worker, because browsers slow a page's own timers right down when another tab is in front.
  const clock = f => { const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),250)'], { type: 'text/javascript' }))); w.onmessage = f; return w; };

  function run({ db, root, code, games, options, changed, link, lost, admit, me }) {
    const base = `${root}/${code}`, offs = []; let batch = null, D = null, dirty = false, beat = false, mine = null;   // batch: everything sent in one go travels as one message
    function put(path, v) { if (!batch) { batch = {}; Promise.resolve().then(() => { const b = batch; batch = null; db.update(b).catch(() => { }); }); } batch[`${base}/${path}`] = v; }
    function send(u, p, events, all) {
      if (me && u === me.uid) { if (!mine) { mine = []; Promise.resolve().then(() => { const m = mine; mine = null; if (D) me.got(m.p, m); }); } if (all) mine.length = 0; mine.push(...events); mine.p = p; return; }
      if (all) { if (batch) Object.keys(batch).forEach(k => { if (k.startsWith(`${base}/seat/${u}/`)) delete batch[k]; }); put('seat/' + u, { v: JSON.stringify(p) }); return; }
      const whole = batch && batch[`${base}/seat/${u}`];
      const one = (k, v) => { if (whole) { if (v !== null) k === 'v' ? whole.v = v : (whole.ev = whole.ev || {})[k.slice(3)] = v; } else put(`seat/${u}/${k}`, v); };   // the database refuses a parent and its child in one message
      one('v', JSON.stringify(p)); events.forEach(([n, e]) => { one('ev/' + n, JSON.stringify(e)); });
      if (events.length) for (let n = events[0][0]; n <= events[events.length - 1][0]; n++) if (n > OWDealer.KEEP) one('ev/' + (n - OWDealer.KEEP), null);
    }
    D = OWDealer.create({ send, changed() { dirty = true; } }, options, games); D.wake(Date.now());
    const drop = u => { put('who/' + u, null); put('move/' + u, null); };
    offs.push(db.on('.info/connected', yes => {
      D.tick(Date.now()); D.hold(!yes); link(yes);
      if (yes) db.bye(`${base}/info/on`, false).then(() => db.set(`${base}/info/on`, true)).catch(() => { });
    }));
    offs.push(db.each(`${base}/who`, (u, w) => {
      if (!w || typeof w.name !== 'string' || (me && u === me.uid)) return; const k = D.st.who[u];
      if (k && k.asked === w.name) return D.online(u, w.on);
      if (!w.on) return;
      if (!k && admit && !admit(u, w.name)) { put('seat/' + u, { v: JSON.stringify({ full: Date.now() }) }); return drop(u); }
      D.join(u, w.name);
    }, lost));
    offs.push(db.each(`${base}/move`, (u, t) => { try { D.move(u, JSON.parse(t)); } catch (e) { /* not a move */ } }, lost));
    const ticker = clock(() => { if (!D) return; D.tick(Date.now()); if (dirty && !beat) { beat = true; setTimeout(() => { beat = false; if (dirty && D) { dirty = false; changed(); } }, 200); } });
    return { D, put, remove(u) { D.remove(u); drop(u); }, stop() { offs.forEach(f => f()); ticker.terminate(); D = null; } };
  }
  window.OWRoom = { run, newCode };
})();
