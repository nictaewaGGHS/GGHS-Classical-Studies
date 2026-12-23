/* A whole pretend class at once, with no network: people join late, drop out, come back, get removed, sit idle and send rubbish.
   node olympian-wars/tests/dealer-test.js [people] [rounds] */
const OW = require('../rules.js'), AI = require('../players.js'), DL = require('../dealer.js');
const N = +process.argv[2] || 30, ROUNDS = +process.argv[3] || 20; let bad = 0, moves = 0, games = 0, big = 0, bytes = 0;
const ok = (c, m) => { if (!c) { bad++; if (bad < 20) console.log('FAIL', m); } };
const o = { timer: true, turn: 30, answer: 10, pause: 2, obols: 4, hand: 3, out: ['pandora'] };
for (let round = 0; round < ROUNDS; round++) {
  let now = 1e6; const box = {}, seen = {}, sent = {}, due = {};
  const out = { changed() { }, send(uid, p, ev, fresh) {
    const len = JSON.stringify(p).length + JSON.stringify(ev).length; big = Math.max(big, len); bytes += len; if (p.removed) { delete box[uid]; return; } if (p.wait) { box[uid] = p; return; }
    if (!fresh && box[uid] && box[uid].game === p.game && ev.length) ok(ev[0][0] > (seen[uid] || 0), 'events in order');
    if (fresh) seen[uid] = p.last;
    ev.forEach(([n, e]) => { seen[uid] = n; ok(e.to === undefined || e.to === p.me || e.e === 'redirect', 'a private event went to the wrong person ' + e.e); });
    // nobody may ever be sent another player's hidden gods
    const real = D.st.tables.find(t => t.id === p.table), s = D.live[p.table].g.s;
    ok(JSON.stringify(p.v.hand) === JSON.stringify(s.players[p.me].hand), 'own hand'); ok(p.v.players.every(x => !x.hand) && !JSON.stringify(p).includes('"deck":['), 'no hidden hands or deck'); ok(real.seats[p.me].uid === uid, 'right seat');
    if (s.players[p.me].out) ok(!p.v.can && !p.v.hand.length, 'nothing for a player who is out');
    box[uid] = p; } };
  let D = DL.create(out, () => o); D.wake(now); D.tick(now);
  const size = 3 + round % 4, late = 3, uids = Array.from({ length: N }, (_, i) => 'u' + i);
  uids.slice(0, N - late).forEach((u, i) => D.join(u, i % 7 === 0 ? 'Ajax' : i % 5 === 0 ? '<b>Mia</b>' : 'P' + i));
  const names = Object.values(D.st.who).map(w => w.name.toLowerCase()); ok(new Set(names).size === names.length, 'nicknames are all different'); ok(names.every(n => !/[<>&"']/.test(n)), 'nicknames are safe');
  D.deal(size, round % 5 !== 4); const T = D.st.tables; ok(T.every(t => t.seats.length >= 3 && t.seats.length <= Math.max(3, size)), 'table sizes'); ok(T.flatMap(t => t.seats).filter(s => s.uid).length === N - late, 'everybody has a seat'); ok(T.every(t => new Set(t.seats.map(s => s.uid ? D.st.who[s.uid].name : s.ai)).size === t.seats.length), 'names differ at a table');
  let step = 0; const idle = uids[2];
  while (D.st.tables.some(t => !t.done) && step++ < 60000) {
    now += 250;
    if (step === 40) uids.slice(N - late).forEach((u, i) => D.join(u, 'Late' + i));
    if (step === 100) D.online(uids[1], false); if (step === 400) D.online(uids[1], true);
    if (step === 120) D.online(uids[3], false); if (step === 300) { const nm = D.st.who[uids[3]].name, t = D.st.tables.find(t => t.seats.some(s => s.uid === uids[3])); D.join('back', nm); uids.push('back'); ok(t.seats.some(s => s.uid === 'back'), 'coming back with the same nickname gives the seat back'); }
    if (step === 150) D.remove(uids[4]);
    if (step === 200) D.pause(true); if (step === 260) D.pause(false);
    if (step === 280) D.hold(true); if (step === 290) D.hold(false);
    if (step === 350) { const j = D.save(); D = DL.create(out, () => o, j); D.wake(now); Object.keys(D.st.who).forEach(u => D.online(u, true)); }
    if (step > 200 && step < 260) { const b = JSON.stringify(D.st.tables.map(t => t.s)); D.tick(now); ok(b === JSON.stringify(D.st.tables.map(t => t.s)), 'nothing moves while paused'); continue; }
    D.tick(now);
    uids.forEach(u => { const p = box[u], w = D.st.who[u]; if (!p || p.wait || !w || !w.on || u === idle || !p.v.wait.includes(p.me) || p.v.phase === 'over') return;
      const k = p.game + p.v.q; if (due[u] !== k) { due[u] = k; sent[u] = now + 1500 + Math.random() * 5000; return; } if (now < sent[u]) return;
      const n = (p.ack || 0) + 1, r = Math.random();
      if (r < .03) return D.move(u, { n, q: 'old', game: p.game, m: { a: 'call' } }); if (r < .06) return D.move(u, { n, q: p.v.q, game: p.game, m: { play: 'zeus', target: 99, claim: 'x', a: '?' } });
      if (r < .08) return D.move(u, { n: 0, q: p.v.q, game: p.game, m: { a: 'pass' } });
      moves++; D.move(u, { n, q: p.v.q, game: p.game, m: AI.decide(p.v, 'Plain') }); });
  }
  games += D.st.tables.length; ok(D.st.tables.every(t => t.done && t.won), `round ${round}: every table finishes (${D.st.tables.filter(t => !t.done).map(t => t.note)})`);
  const t = D.st.tables[0], before = t.game; t.seats.filter(s => s.uid).forEach(s => { if (D.st.who[s.uid].on) D.move(s.uid, { n: (D.st.who[s.uid].ack || 0) + 1, again: 1 }); }); ok(t.game !== before && !t.done, 'when everyone at a table presses Play again it deals again');
}
console.log(`${ROUNDS} rounds of ${N} people, ${games} games, ${moves} moves, biggest message ${big} bytes, about ${Math.round(bytes / games / 1024)} KB a game. ${bad ? bad + ' problems' : 'No problems'}`); process.exit(bad ? 1 : 0);
