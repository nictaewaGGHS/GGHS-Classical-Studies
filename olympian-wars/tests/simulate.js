/* Thousands of automatic games: checks the rules never break and shows how balanced the gods are.
   node olympian-wars/tests/simulate.js [games per table size] [once]   (once = Hades only once a game) */
const OW = require('../rules.js'), AI = require('../players.js');
const N = +process.argv[2] || 3000, pc = x => (100 * x).toFixed(1) + '%';
const RULE = { hadesOnce: process.argv[3] === 'once' };
let bad = 0, endless = 0; const must = (c, m) => { if (!c) { bad++; if (bad < 10) console.log('BROKEN', m); } };
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
function whole(g) {   // the cards must always add up
  const all = g.s.deck.concat(...g.s.players.map(p => p.hand.concat(p.down))).sort().join();
  must(all === g.s.gods.flatMap(x => Array(g.s.copies).fill(x)).sort().join(), 'cards'); must(g.s.players.every(p => p.obols >= 0 && p.hand.length + p.down.length === 3), 'counts');
}
function game(names, opt = {}) {
  let g = OW.create(names, Math.floor(rnd() * 4e9), opt.rule || RULE); const deal = g.s.players.map(p => p.hand.slice()), ev = []; let steps = 0, windows = 0, ph = '';
  while (g.s.phase !== 'over') {
    if (++steps > 5000) { endless++; return null; }
    const w = g.waiting(); must(w.length > 0, 'stuck in ' + g.s.phase); if (!w.length) return null;
    const p = w[Math.floor(rnd() * w.length)];
    if (g.s.phase + g.s.count !== ph) { ph = g.s.phase + g.s.count; windows++; }
    const v = g.view(p); must(!v.players.some(x => x.hand), 'leak');
    const no = opt.rule ? opt.rule.out : []; must(!JSON.stringify([v.can, v.hand]).match(new RegExp('"(' + (no.join('|') || 'none') + ')"')), 'a god left out is offered');
    const m = opt.auto && rnd() < opt.auto ? g.auto(p) : AI.decide(v, names[p], rnd);
    must(g.act(p, m), 'illegal ' + JSON.stringify(m) + ' in ' + g.s.phase); if (opt.check) { whole(g); if (rnd() < .05) g = OW.load(g.save()); }
    ev.push(...g.take());
  }
  return { g, deal, ev, windows };
}
for (let i = 0; i < 1500; i++) game(['Odysseus', 'Cassandra', 'Ajax', 'Achilles', 'Penelope', 'Plain'].slice(0, 3 + i % 4), { check: 1, auto: i % 2 ? .2 : 0 });
for (let i = 0; i < 1500; i++) {   // any 0 to 5 gods left out, any table size
  const out = OW.IDS.slice().sort(() => rnd() - .5).slice(0, i % 6), n = 3 + i % 4, r = game(['Odysseus', 'Cassandra', 'Ajax', 'Achilles', 'Penelope', 'Plain'].slice(0, n), { check: 1, auto: i % 3 ? 0 : .2, rule: { out } });
  if (r) must(r.g.s.gods.length === 13 - out.length && !r.ev.some(e => out.includes(e.god)), 'left-out god turned up');
}
must(!endless, 'a game never ended'); console.log('Games that never ended:', endless); endless = 0;
console.log('Rule check over 3000 games:', bad ? bad + ' problems' : 'no problems');
for (const n of [3, 4, 5, 6]) {
  const turns = [], wins = {}, held = {}, use = {}, lead = [0, 0], fo = [0, 0]; let blocks = 0, W = 0;
  for (let i = 0; i < N; i++) {
    const r = game(Array(n).fill('Plain')); if (!r) continue;
    turns.push(r.g.s.count); W += r.windows;
    r.deal.forEach((h, p) => new Set(h).forEach(x => { held[x] = (held[x] || 0) + 1; if (p === r.g.s.winner) wins[x] = (wins[x] || 0) + 1; }));
    r.ev.forEach(e => { if (e.e === 'calls') use[e.god] = (use[e.god] || 0) + 1; if (e.e === 'common') use[e.id] = (use[e.id] || 0) + 1; if (e.e === 'starts') { lead[0]++; if (e.p === r.g.s.winner) lead[1]++; } if (e.e === 'faceoff') { fo[0]++; if (!e.has) fo[1]++; } if (e.e === 'blocks') blocks++; });
  }
  turns.sort((a, b) => a - b); const q = f => turns[Math.floor(f * turns.length)], tot = Object.values(use).reduce((a, b) => a + b, 0);
  console.log(`\n${n} players, fair share of wins ${pc(1 / n)}. Turns: middle ${q(.5)}, most games ${q(.1)}-${q(.9)}, longest ${turns[turns.length - 1]}. Decision windows ${(W / N).toFixed(0)}. Leader wins ${pc(lead[1] / lead[0])}. Face-offs a game ${(fo[0] / N).toFixed(1)}, ${pc(fo[1] / fo[0])} were lies. Blocks ${(blocks / N).toFixed(1)}`);
  console.log(OW.IDS.concat(Object.keys(OW.COMMON)).map(x => `${x}: ${held[x] ? 'wins ' + pc(wins[x] / held[x]) + ', ' : ''}played ${pc((use[x] || 0) / tot)}`).join('\n'));
}
const w = {}, pl = {}; for (let i = 0; i < N * 2; i++) { const names = AI.names.slice().sort(() => rnd() - .5).slice(0, 4), r = game(names); if (r) names.forEach((x, p) => { pl[x] = (pl[x] || 0) + 1; if (p === r.g.s.winner) w[x] = (w[x] || 0) + 1; }); }
console.log('\nCharacters at a table of 4:', AI.names.map(x => x + ' ' + pc(w[x] / pl[x])).join(', ')); console.log('Games stopped for going on for ever:', endless); process.exit(bad ? 1 : 0);
