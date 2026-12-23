/* Olympian Wars: the dealer for the class version. It runs in the teacher's browser and looks after every table at once.
   No screen and no network in here: it is given what players do, and it hands back what each player should be sent.
     const D = OWDealer.create({ send(uid, seat, events, fresh), changed() }, options, saved)
     D.join(uid, name)   D.online(uid, yes)   D.remove(uid)   D.move(uid, { n, q, m })
     D.deal(size, fill, groups)  new tables. groups: lists of who sits together ([] is a table of computer players); without it everyone is shuffled
     D.again(table)      the same table again
     D.pause(yes)   D.hold(yes)        D.tick(now)  call this about four times a second, and D.wake(now) once before it
     D.save()            everything as JSON, so a reload of the page carries on
   options() gives the settings: { timer, turn, answer, pause, obols, hand, out } */
(root => {
  const OW = root.OW || require('./rules.js'), AI = root.OWPlayers || require('./players.js');
  // The longest each event stays on a player's screen, at "2 seconds between moves" (screen.js: tell). Nobody's time to answer starts before they have seen it.
  const SHOW = { claims: 1.8, tie: 1.8, tieBroken: 1.8, openAgain: 1.8, starts: 1.6, missed: 1.3, common: 1.7, faceoff: 3.6, gain: 1.2, paid: 1.2, destroyed: 1.6, skip: 1.4, swapped: 1.5, swapGot: 2.6, hadesLeft: 2.8, bargain: 2.8, gaveUp: 1.8, box: 4.2, drew: 2.2, risen: 1.7, stirs: 1.4, whirl: 1.9, whirled: 1.6, whirlGot: 3, looks: 1.2, looked: 1.1, redirect: 2, blocked: 1.3, lost: 1.9, out: 1.8, renewed: 2.4, kept: 2.4, ambushed: 2 };
  const AWAY = 15000, GRACE = 5000, KEEP = 60;   // away: how long a dropped player keeps their seat before the computer plays for them
  const ANSWERS = ['respond', 'blockCall', 'openCall', 'redirect', 'ambush'];
  // Nicknames may only hold letters, numbers, spaces and a few marks, so they are always safe to put on a screen.
  const tidy = n => String(n || '').normalize('NFC').replace(/['‘`]/g, '’').replace(/[^\p{L}\p{M}\p{N} ’.-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 14).trim();

  function create(out, options, saved) {
    const st = saved ? JSON.parse(saved) : { who: {}, tables: [], next: 1, paused: false, size: 4, fill: true };
    let now = 0; const live = {};   // the running games, by table number
    const rnd = Math.random, speed = () => root.OW_TEST_SPEED || options().pause / 2;
    const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const table = id => st.tables.find(t => t.id === id), of = uid => st.tables.find(t => t.seats.some(s => s.uid === uid));
    const seatOf = (t, uid) => t.seats.findIndex(s => s.uid === uid);
    const human = s => s.uid && st.who[s.uid] && (st.who[s.uid].on || now - st.who[s.uid].left < AWAY);
    const nameOf = s => s.uid && st.who[s.uid] ? st.who[s.uid].name : s.ai;
    const taken = (name, but) => Object.keys(st.who).some(u => u !== but && st.who[u].name.toLowerCase() === name.toLowerCase());

    function boot(t) {   // clocks start again after a reload
      const g = live[t.id] = { g: OW.load(t.s), ready: t.seats.map(() => 0), due: t.seats.map(() => 0), ai: t.seats.map(() => 0), q: t.seats.map(() => ''), ev: [] };
      g.g.take(); return g;
    }
    // What one player is sent: their own view of the game and nothing else.
    function packet(t, i) {
      const L = live[t.id], v = L.g.view(i), o = options(), w = st.who[t.seats[i].uid];
      return { game: t.game, table: t.id, me: i, names: t.seats.map(nameOf), ai: t.seats.map(s => !human(s)), ack: w.ack || 0, last: t.nums[i], again: t.again.length, v, set: { timer: o.timer, turn: o.turn, answer: o.answer, pause: o.pause, obols: (t.opt || {}).obols, hand: (t.opt || {}).hand, copies: L.g.s.copies } };
    }
    function tell(t, i, events, fresh) { const u = t.seats[i].uid; if (u && st.who[u] && !st.who[u].gone) out.send(u, packet(t, i), events, fresh); }
    function wait(uid) { const w = st.who[uid]; if (w) out.send(uid, { wait: true, name: w.name, ack: w.ack || 0 }, [], true); }

    // Collects what just happened at a table and sends it to everyone there.
    function spread(t) {
      const L = live[t.id], ev = L.g.take(); t.s = L.g.save();
      ev.forEach(e => note(t, e));
      t.seats.forEach((s, i) => {
        const mine = []; const hand = L.g.view(i).hand; let sec = 0;
        ev.forEach(e => { if (e.to === undefined || e.to === i || e.e === 'redirect') { mine.push([++t.nums[i], Object.assign({}, e, { h: hand })]); sec += SHOW[e.e] || 0; } });
        L.ready[i] = Math.max(L.ready[i], now) + sec * 1000 * speed();
        tell(t, i, mine, false);
      });
      if (L.g.s.phase === 'over' && !t.done) { t.done = true; const w = t.seats[L.g.s.winner]; t.won = nameOf(w); if (w.uid && st.who[w.uid]) st.who[w.uid].wins = (st.who[w.uid].wins || 0) + 1; }
      clocks(t); out.changed();
    }
    // One short line for the teacher's screen. It only ever says what the whole table can see.
    function note(t, e) {
      const n = i => nameOf(t.seats[i]), c = e.god && OW.card(e.god).name;
      const say = { starts: () => `${n(e.p)} leads with ${c}`, calls: () => `${n(e.p)} calls on ${c}`, common: () => `${n(e.p)} uses ${OW.card(e.id).name}`, faceoff: () => `${n(e.by)} calls ${n(e.p)}’s bluff: ${e.has ? 'it was true' : 'it was a lie'}`, blocks: () => `${n(e.p)} ${e.amb ? 'ambushes' : 'blocks'} with ${c}`, lost: () => `${n(e.p)} loses ${c}`, out: () => `${n(e.p)} is out`, bargain: () => 'Hekate strikes', box: () => 'Pandora’s Box is open', whirl: () => 'Whirlpool!', won: () => `${n(e.p)} wins` }[e.e];
      if (say) t.note = say();
    }
    function clocks(t) {   // sets when each seat must have answered by, whenever it is asked something new
      const L = live[t.id], v = L.g.view(-1), o = options();
      t.seats.forEach((s, i) => {
        if (!v.wait.includes(i)) { L.q[i] = ''; return; }
        if (L.q[i] === v.q) return;
        L.q[i] = v.q;
        const answering = ANSWERS.includes(v.phase), at = Math.max(now, L.ready[i]), people = v.wait.some(p => human(t.seats[p]));
        const secs = v.phase === 'turn' || v.phase === 'open' ? o.turn : answering ? o.answer : o.answer * 2;
        L.due[i] = at + secs * 1000 + GRACE;
        L.ai[i] = at + (answering ? (people ? 1600 + rnd() * 4200 : 350 + rnd() * 500) : v.phase === 'open' ? 500 + rnd() * 900 : 900 + rnd() * 900) * speed();
      });
    }

    function open(seats, opt) {
      const id = st.tables.length ? Math.max(...st.tables.map(t => t.id)) + 1 : 1, t = { id, seats, wins: {} }; st.tables.push(t); start(t, opt); return t;
    }
    function start(t, opt) {
      const o = opt || options(); t.opt = { obols: o.obols, hand: o.hand, out: o.out };
      t.game = st.next++; t.nums = t.seats.map(() => 0);   // each seat counts its own events, so a gap can't give away that somebody else was told something in private
      t.done = false; t.won = ''; t.again = []; t.note = 'Claiming a god to see who leads';
      const g = OW.create(t.seats.map(nameOf), undefined, t.opt); t.s = g.save(); boot(t); live[t.id].ready.fill(now + 800);
      clocks(t); t.seats.forEach((s, i) => tell(t, i, [], true)); out.changed();
    }
    function pickAI(used) { const free = shuffle(AI.names.filter(n => !used.includes(n) && !taken(n))); return free[0] || AI.names.find(n => !used.includes(n)) || AI.names[0]; }
    // A late arrival takes over from a computer player that is still in, at the table with the fewest people.
    function seatLate(uid) {
      const ts = st.tables.filter(t => !t.done && t.seats.some((s, i) => !s.uid && !live[t.id].g.s.players[i].out)).sort((a, b) => a.seats.filter(s => s.uid).length - b.seats.filter(s => s.uid).length);
      if (!ts.length) return false;
      const t = ts[0], i = t.seats.findIndex((s, k) => !s.uid && !live[t.id].g.s.players[k].out);
      t.seats[i].uid = uid; live[t.id].q[i] = ''; clocks(t); t.seats.forEach((s, k) => tell(t, k, [], k === i)); return true;
    }

    let held = false, since = 0;
    function still(paused, hold) {   // stops every clock, and starts them again where they were
      const was = st.paused || held; st.paused = paused; held = hold; const is = paused || hold;
      if (is && !was) since = now;
      if (was && !is) { const d = now - since; Object.values(live).forEach(L => ['ready', 'due', 'ai'].forEach(k => { L[k] = L[k].map(x => x + d); })); Object.values(st.who).forEach(w => { if (!w.on) w.left += d; }); }
    }

    const D = {
      st, live, tidy,
      join(uid, raw) {
        let name = tidy(raw); if (!name) name = 'Player';
        const old = st.who[uid];
        if (old && !old.gone && old.asked === raw) { old.on = true; D.resend(uid); out.changed(); return; }
        const back = Object.keys(st.who).find(u => u !== uid && !st.who[u].on && !st.who[u].gone && st.who[u].name.toLowerCase() === name.toLowerCase());
        if (back) {   // the same nickname as somebody who has dropped out: give them their seat back
          st.who[uid] = Object.assign({}, st.who[back], { on: true, asked: raw, ack: 0 }); delete st.who[back];
          st.tables.forEach(t => { t.seats.forEach(s => { if (s.uid === back) s.uid = uid; }); t.again = t.again.map(u => u === back ? uid : u); });
          D.resend(uid); out.changed(); return;
        }
        let n = name, k = 2; while (taken(n, uid)) n = name.slice(0, 12) + ' ' + k++;
        st.who[uid] = { name: n, asked: raw, on: true, wins: old ? old.wins : 0, ack: old ? old.ack : 0 };
        const t = of(uid); if (t) { t.seats.forEach((s, i) => tell(t, i, [], false)); } else if (!seatLate(uid)) wait(uid);
        out.changed();
      },
      resend(uid) { const t = of(uid); if (t) tell(t, seatOf(t, uid), [], true); else wait(uid); },
      online(uid, on) {
        const w = st.who[uid]; if (!w || !!w.on === !!on) return;
        w.on = !!on; if (!on) w.left = now;
        const t = of(uid); if (t) { t.seats.forEach((s, i) => { if (i !== seatOf(t, uid)) tell(t, i, [], false); }); if (on) { const i = seatOf(t, uid); live[t.id].q[i] = ''; clocks(t); D.resend(uid); } }
        else if (on && !seatLate(uid)) wait(uid);
        out.changed();
      },
      remove(uid) {   // the teacher takes somebody out; the computer carries on in their seat
        const w = st.who[uid]; if (!w) return; const t = of(uid);
        out.send(uid, { removed: true }, [], true); delete st.who[uid];
        if (t) { const i = seatOf(t, uid); t.seats[i].uid = null; t.again = t.again.filter(u => u !== uid); live[t.id].q[i] = ''; clocks(t); t.seats.forEach((s, k) => tell(t, k, [], false)); }
        out.changed();
      },
      // How n people split into tables: as even as possible, never more than size at one table.
      split(n, size) { const k = Math.max(1, Math.ceil(n / size)); return Array.from({ length: n ? k : 0 }, (_, i) => Math.floor(n / k) + (i < n % k ? 1 : 0)); },
      deal(size, fill, groups) {
        const all = shuffle(Object.keys(st.who).filter(u => st.who[u].on)); st.size = size; st.fill = fill;
        st.tables = []; Object.keys(live).forEach(k => delete live[k]);
        const split = () => D.split(all.length, size).map(n => all.splice(0, n)), here = groups && groups.map(g => g.filter(u => all.includes(u)).slice(0, 6));
        if (here) { const left = all.filter(u => !here.some(g => g.includes(u))); left.forEach(u => { const g = here.slice().sort((a, b) => a.length - b.length)[0]; if (g && g.length < 6) g.push(u); else here.push([u]); }); }   // nobody is ever left out
        (here || split()).forEach(g => {
          const seats = g.map(uid => ({ uid })), used = [], n = g.length; const total = Math.max(3, n, fill ? size : 0);
          while (seats.length < total) { const ai = pickAI(used); used.push(ai); seats.push({ uid: null, ai }); }
          shuffle(seats).forEach(s => { if (!s.ai) { s.ai = pickAI(used); used.push(s.ai); } });   // every seat has a computer player ready, in case somebody leaves
          open(seats);
        });
        out.changed();
      },
      again(id) { const t = table(id); if (t) { t.seats.forEach(s => { if (s.uid && !st.who[s.uid]) s.uid = null; }); start(t); } },
      move(uid, x) {
        const w = st.who[uid], t = of(uid); if (!w || !x || !(x.n > (w.ack || 0))) return;
        w.ack = x.n; if (!t) return;
        const i = seatOf(t, uid), L = live[t.id];
        if (x.again) { if (t.done && !t.again.includes(uid)) { t.again.push(uid); if (t.seats.every(s => !human(s) || t.again.includes(s.uid))) return D.again(t.id); t.seats.forEach((s, k) => tell(t, k, [], false)); out.changed(); } return; }
        if (st.paused || x.q !== L.g.view(-1).q || x.game !== t.game) return tell(t, i, [], false);
        if (L.g.act(i, x.auto ? L.g.auto(i) : x.m)) spread(t); else tell(t, i, [], false);
      },
      pause(yes) { still(!!yes, held); out.changed(); },   // the teacher's Pause button
      hold(yes) { still(st.paused, !!yes); },              // the teacher's computer has lost the network, so nobody's time may run out
      tick(t0) {
        now = t0; if (st.paused || held) return;
        st.tables.forEach(t => {
          const L = live[t.id]; if (t.done) return;
          if (t.seats.some(s => s.uid) && !t.seats.some(s => human(s))) return;   // everybody has dropped out: wait for somebody to come back
          if (t.seats.some(s => s.uid) && !t.seats.some((s, i) => human(s) && !L.g.s.players[i].out)) return D.finish(t);   // only computers left: no need to make anyone sit and watch. (A table that was all computers from the start plays on, for the teacher to see.)
          let moved = false;
          for (const i of L.g.waiting()) {
            const s = t.seats[i], auto = human(s);
            if (auto ? !options().timer || now < L.due[i] : now < L.ai[i]) continue;
            const m = auto ? L.g.auto(i) : AI.decide(L.g.view(i), AI.WHO[s.ai] ? s.ai : 'Plain');
            if (!L.g.act(i, m)) L.g.act(i, L.g.auto(i));
            moved = true; break;   // one move at a time, so the others see it before they answer
          }
          if (moved) spread(t);
        });
      },
      finish(t) {
        const L = live[t.id]; let n = 0;
        while (L.g.s.phase !== 'over' && n++ < 20000) { const p = L.g.waiting()[0], s = t.seats[p]; if (!L.g.act(p, AI.decide(L.g.view(p), s.ai))) L.g.act(p, L.g.auto(p)); }
        L.g.take().forEach(e => note(t, e)); t.nums = t.nums.map(n => n + KEEP * 2); spread(t);   // the jump in numbers tells every screen to go straight to the end
      },
      save: () => JSON.stringify(st)
    };
    if (saved) { st.tables.forEach(boot); Object.values(st.who).forEach(w => { w.on = false; w.left = 0; }); }
    // The first tick after a reload sets every clock, with time for people to come back.
    D.wake = t0 => { now = t0; Object.values(st.who).forEach(w => { w.left = now; }); since = now; st.tables.forEach(t => { if (!t.done) clocks(t); }); };
    return D;
  }
  root.OWDealer = { create, tidy, KEEP };
  if (typeof module !== 'undefined') module.exports = root.OWDealer;
})(typeof window !== 'undefined' ? window : globalThis);
