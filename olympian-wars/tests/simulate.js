/* Thousands of automatic games: checks the rules never break and shows how balanced the gods are.
   node olympian-wars/tests/simulate.js [games per table size] [gods=2]   (gods = how many each) */
const OW = require('../rules.js'), AI = require('../players.js');
const N = +process.argv[2] || 3000, pc = x => (100 * x).toFixed(1) + '%';
const RULE = { hand: +(process.argv.find(x => /^gods=/.test(x)) || 'gods=3').slice(5) };
let bad = 0, endless = 0; const must = (c, m) => { if (!c) { bad++; if (bad < 10) console.log('BROKEN', m); } };
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
function whole(g) {   // the cards must always add up
  const all = g.s.deck.concat(...g.s.players.map(p => p.hand.concat(p.down)), g.s.gone || []).sort().join();
  const n = {}; all.split(',').forEach(x => { n[x] = (n[x] || 0) + 1; }); const c = g.s.copies, inn = OW.IDS.filter(x => !OW.ONCE.includes(x) && g.s.gods.includes(x));
  must(inn.every(x => n[x] === c) && Object.keys(n).every(x => OW.ONCE.includes(x) || inn.includes(x)), 'cards'); must(g.s.deck.length >= 2, 'the deck ran low');
  OW.ONCE.forEach(o => { const live = g.s.deck.concat(...g.s.players.map(p => p.hand)).filter(x => x === o).length; must((n[o] || 0) <= c && live <= g.s.left[o] && (g.s.left[o] > 0) === g.s.gods.includes(o), o + ' count'); }); must(g.s.players.every(p => p.obols >= 0 && p.hand.length + p.down.length + (p.given || 0) === (g.s.opt.hand || 3)), 'counts');
}
function game(names, opt = {}) {
  let g = OW.create(names, Math.floor(rnd() * 4e9), opt.rule || RULE); const deal = g.s.players.map(p => p.hand.slice()), ev = []; let steps = 0, windows = 0, ph = '';
  while (g.s.phase !== 'over') {
    if (++steps > 5000) { endless++; return null; }
    const w = g.waiting(); must(w.length > 0, 'stuck in ' + g.s.phase); if (!w.length) return null;
    const p = w[Math.floor(rnd() * w.length)];
    if (g.s.phase + g.s.count !== ph) { ph = g.s.phase + g.s.count; windows++; }
    const v = g.view(p); must(!v.players.some(x => x.hand), 'leak');
    const no = opt.rule && opt.rule.out || []; must(!JSON.stringify([v.can, v.hand]).match(new RegExp('"(' + (no.join('|') || 'none') + ')"')), 'a god left out is offered');
    const m = opt.auto && rnd() < opt.auto ? g.auto(p) : AI.decide(v, names[p], rnd);
    must(g.act(p, m), 'illegal ' + JSON.stringify(m) + ' in ' + g.s.phase); ev.push(...g.take()); if (opt.check) { whole(g); if (rnd() < .05) g = OW.load(g.save()); }
  }
  return { g, deal, ev, windows };
}
for (let i = 0; i < 1500; i++) game(['Odysseus', 'Cassandra', 'Ajax', 'Achilles', 'Penelope', 'Plain'].slice(0, 3 + i % 4), { check: 1, auto: i % 2 ? .2 : 0 });
for (let i = 0; i < 1500; i++) {   // any 0 to 6 gods left out, any table size, 2 to 4 gods each
  const out = OW.IDS.slice().sort(() => rnd() - .5).slice(0, i % 11 % 7), n = 3 + i % 4, r = game(['Odysseus', 'Cassandra', 'Ajax', 'Achilles', 'Penelope', 'Plain'].slice(0, n), { check: 1, auto: i % 3 ? 0 : .2, rule: { out, hand: 2 + i % 7 % 3 } });
  if (r) must(r.g.s.gods.length + OW.ONCE.filter(o => !r.g.s.left[o] && !out.includes(o)).length === OW.IDS.length - out.length && [['hades', 'risen'], ['pandora', 'box']].every(([o, ev]) => r.ev.filter(e => e.e === ev).length === (out.includes(o) ? 0 : r.g.s.copies - r.g.s.left[o])) && !r.ev.some(e => out.includes(e.god)), 'left-out god turned up');
}
{   // Hades: each card works once. A true claim, a bluff with a Hades in the deck and a bluff with one only in a hand must look the same to the table
  const run = (mine, theirs) => {
    const g = OW.create(['A', 'B', 'C'], 5), s = g.s, pool = s.gods.flatMap(x => Array(s.copies).fill(x)), get = x => pool.splice(pool.indexOf(x), 1)[0];
    [mine, theirs, ['ares', 'dionysus', 'hermes']].forEach((h, i) => { s.players[i].hand = h.map(get); }); s.players[0].down = [get('hera')]; s.deck = pool; s.open = null; g.take();
    const say = []; const claim = p => { s.phase = 'turn'; s.wait = [p]; s.turn = p; s.act = null; must(g.act(p, { play: 'hades' }), 'Hades refused'); s.wait.slice().forEach(q => g.act(q, { a: 'pass' })); say.push(...g.take()); };
    claim(0); return { g, s, claim, say, pub: () => JSON.stringify(say.filter(e => e.to === undefined)) + s.deck.length };
  };
  const real = run(['hades', 'zeus'], ['demeter', 'athena', 'apollo']), deck = run(['zeus', 'poseidon'], ['demeter', 'athena', 'apollo']), held = run(['zeus', 'poseidon'], ['hades', 'hades', 'apollo']);
  must(real.pub() === deck.pub() && deck.pub() === held.pub(), 'the table can tell a Hades bluff from the truth'); must([real, deck, held].every(r => r.s.left.hades === 1 && r.s.players[0].hand.length === 3 && !r.s.players[0].down.length), 'Hades cards after one use');
  must([real, deck, held].every(r => r.s.players[0].obols === 2), 'Hades costs 2'); must(real.say.some(e => e.e === 'hadesLeft' && e.to === 0 && e.mine) && !deck.say.some(e => e.e === 'hadesLeft') && held.say.some(e => e.e === 'hadesLeft' && e.to === 1 && !e.mine), 'who is told');
  held.s.players[2].down = ['demeter']; held.s.deck.splice(held.s.deck.indexOf('demeter'), 1); held.claim(2); must(held.s.left.hades === 0 && !held.s.gods.includes('hades') && !JSON.stringify([held.s.deck, held.s.players.map(p => p.hand)]).includes('hades') && held.g.view(held.s.turn).can.play.hades === undefined, 'Hades gone after two');
}
{   // Hekate and Pandora: a bluff that nobody calls must look the same as the truth, and the box keeps everyone's number of gods
  const play = (hand, m, call) => {
    const g = OW.create(['A', 'B', 'C', 'D'], 9), s = g.s, pool = s.gods.flatMap(x => Array(s.copies).fill(x)), get = x => pool.splice(pool.indexOf(x), 1)[0];
    [hand, ['zeus', 'hera', 'apollo'], ['ares', 'dionysus', 'hermes'], ['demeter', 'apollo']].forEach((h, i) => { s.players[i].hand = h.map(get); }); s.players[3].down = [get('hera')]; s.players[0].shown = [hand[0]];
    s.deck = pool; s.open = null; s.phase = 'turn'; s.wait = [0]; s.turn = 0; s.seed = 5; g.take(); const ok = g.act(0, m); if (!ok) return { ok, g, s };
    if (call) g.act(1, { a: 'call' }); else [1, 2, 3].forEach(p => g.act(p, { a: 'pass' })); const ev = g.take();
    return { ok, g, s, ev, pub: JSON.stringify(ev.filter(e => e.to === undefined)) };
  };
  const real = play(['zeus', 'hekate', 'athena'], { play: 'hekate' }), lie = play(['zeus', 'poseidon', 'athena'], { play: 'hekate', give: 1 });
  must(real.pub === lie.pub && !/poseidon/.test(lie.pub), 'a Hekate bluff shows'); must(real.s.gone.join() === 'hekate' && lie.s.gone.join() === 'poseidon', 'the god given up'); must([real, lie].every(r => r.s.players[0].hand.length === 2 && r.s.players[0].obols === 4 && r.ev.filter(e => e.e === 'lost').length === 3 && new Set(r.ev.filter(e => e.e === 'lost').map(e => e.p)).size === 3 && !r.ev.some(e => e.e === 'lost' && e.p === 0)), 'three others lose one god each');
  must(!play(['zeus'], { play: 'hekate', give: 0 }).ok && !play(['zeus', 'hera'], { play: 'hekate' }).ok, 'Hekate refused'); const c = play(['zeus', 'poseidon', 'athena'], { play: 'hekate', give: 1 }, 1); must(!c.s.gone && c.s.wait.join() === '0' && c.s.players[0].obols === 4, 'a caught Hekate'); must(!JSON.stringify(lie.g.view(1)).includes('give'), 'the view hides the choice');
  const box = play(['zeus', 'pandora', 'athena'], { play: 'pandora' }); must(box.s.players.map(p => p.hand.length).join() === '3,3,3,2' && box.s.players.every(p => !p.shown.length && !p.claims.length) && box.ev.some(e => e.e === 'box') && box.s.left.pandora === 1, 'the box'); const lieBox = play(['zeus', 'poseidon', 'athena'], { play: 'pandora' }), tidy = r => r.pub.replace(/"god":"\w+"/g, ''); must(tidy(box) === tidy(lieBox) && box.s.deck.length === lieBox.s.deck.length && lieBox.s.left.pandora === 1, 'a Pandora bluff shows'); whole(lieBox.g); whole(real.g); whole(lie.g); whole(box.g);
}
{   // Artemis's ambush: anyone but the thief can snatch what was just stolen. It is claimed, called and swapped like any other god
  const go = (hand, god, m, extra) => { const g = OW.create(['A', 'B', 'C', 'D'], 9, { out: extra }), s = g.s, pool = s.gods.flatMap(x => Array(s.copies).fill(x)), get = x => pool.splice(pool.indexOf(x), 1)[0]; [[god, 'zeus'], ['ares', 'demeter'], hand, ['apollo', 'demeter']].forEach((h, i) => { s.players[i].hand = h.map(get); }); s.deck = pool; s.open = null; s.phase = 'turn'; s.wait = [0]; s.turn = 0; must(g.act(0, { play: god, target: 1 }), god + ' refused'); [1, 2, 3].forEach(p => g.act(p, { a: 'pass' })); g.take(); return { g, s, ob: () => s.players.map(p => p.obols).join() }; };
  for (const [god, n] of [['aphrodite', 2], ['hermes', 1], ['dionysus', 1], ['hera', 3]]) {
    const pub = [['artemis', 'zeus'], ['hera', 'zeus']].map(h => { const r = go(h, god); must(r.s.phase === 'ambush' && r.s.wait.join() === '1,2,3' && r.g.view(1).act.stolen === n && !r.g.act(0, { a: 'block', god: 'artemis' }) && !r.g.act(2, { a: 'block', god: 'athena' }), 'no ambush after ' + god); const had = r.s.players[2].obols; must(r.g.act(2, { a: 'block', god: 'artemis' }) && r.s.phase === 'blockCall' && r.s.wait.join() === '0,1,3', 'ambush refused'); [0, 1, 3].forEach(p => r.g.act(p, { a: 'pass' })); must(r.s.players[2].obols === had + n && r.s.players[0].obols === 4 && r.s.phase === 'turn' && r.s.turn === (god === 'hermes' ? 2 : 1), 'ambush of ' + god + ' paid ' + r.ob()); must(r.s.deck.filter(x => x === 'artemis').length === 2, 'Artemis goes back'); return JSON.stringify(r.g.take().filter(e => e.to === undefined)); });
    must(pub[0] === pub[1], 'an ambush bluff shows after ' + god);
  }
  let r = go(['hera', 'zeus'], 'aphrodite'); r.g.act(2, { a: 'block', god: 'artemis' }); r.g.act(0, { a: 'call' }); must(r.s.phase === 'lose' && r.s.wait.join() === '2', 'a caught ambush'); r.g.act(2, { lose: 0 }); must(r.ob() === '6,2,4,4' && r.s.turn === 1, 'the thief keeps the obols');
  r = go(['artemis', 'zeus'], 'aphrodite'); r.g.act(2, { a: 'block', god: 'artemis' }); r.g.act(0, { a: 'call' }); r.g.act(0, { lose: 0 }); must(r.ob() === '4,2,6,4', 'a true ambush that was called'); must(go(['hera', 'zeus'], 'demeter').s.phase === 'turn' && go(['hera', 'zeus'], 'aphrodite', 0, ['artemis']).s.phase === 'turn', 'an ambush with nothing to snatch');
}
{   // Poseidon: choose one to throw in, everyone else's is random, choose one to take back
  const g = OW.create(['A', 'B', 'C', 'D'], 9), s = g.s, pool = s.gods.flatMap(x => Array(s.copies).fill(x)), get = x => pool.splice(pool.indexOf(x), 1)[0];
  [['hera', 'hermes'], ['zeus'], ['demeter'], ['ares']].forEach((h, i) => { s.players[i].hand = h.map(get); while (s.players[i].hand.length + s.players[i].down.length < 3) s.players[i].down.push(pool.pop()); });
  s.deck = pool; s.open = null; s.phase = 'turn'; s.wait = [0]; s.turn = 0; g.take(); must(g.act(0, { play: 'poseidon' }), 'Poseidon refused'); [1, 2, 3].forEach(p => g.act(p, { a: 'pass' }));
  must(s.phase === 'throw' && !g.act(0, { give: 5 }) && g.act(0, { give: 1 }) && s.phase === 'pick', 'throwing in'); const can = g.view(0).can; must(can.pool.slice().sort().join() === 'ares,demeter,hermes,zeus' && can.pool[can.mine] === 'hermes', 'the whirlpool'); must(!/zeus|demeter|hermes/.test(JSON.stringify([1, 2, 3].map(p => { const v = g.view(p); delete v.hand; delete v.gods; v.players.forEach(x => delete x.down); return v; }))), 'the others cannot see in'); whole(g);
  g.act(0, { take: can.pool.indexOf('zeus') }); const ev = g.take(); must(s.players[0].hand.join() === 'hera,zeus' && s.players.map(p => p.hand.length).join() === '2,1,1,1' && s.turn === 1, 'taking one back'); must(!/"(got|gave)"/.test(JSON.stringify(ev.filter(e => e.to === undefined))) && ev.filter(e => e.e === 'whirlGot').length === 4, 'who is told'); whole(g);
}
{   // The swap: a god really used is replaced, a bluff changes nothing, and nothing the others are sent may differ
  const go = (hand, block) => { const g = OW.create(['A', 'B', 'C', 'D'], 9), s = g.s, pool = s.gods.flatMap(x => Array(s.copies).fill(x)), get = x => pool.splice(pool.indexOf(x), 1)[0];
    [hand, ['zeus', 'hera'], ['pandora', 'dionysus'], ['demeter', 'pandora']].forEach((h, i) => { s.players[i].hand = h.map(get); }); s.players[0].down = [get('hekate')]; s.deck = pool; s.open = null; s.phase = 'turn'; s.wait = [block ? 1 : 0]; s.turn = block ? 1 : 0; s.seed = 5; g.take(); return g; };
  const pub = g => [JSON.stringify(g.take().filter(e => e.to === undefined).map(e => Object.assign({}, e, { dice: 0, targets: 0, p: 0, table: e.table.map(t => [t.cards, t.shown, t.claims, t.used, t.uses]) }))), g.s.deck.length].join(), all = g => { for (let i = 0; i < 9 && ['respond', 'blockCall'].includes(g.s.phase); i++) g.act(g.s.wait[0], { a: 'pass' }); };
  for (const x of ['hera', 'hermes', 'demeter', 'artemis', 'aphrodite']) { const r = [[x, 'hephaestus'], ['apollo', 'hephaestus']].map(h => { const g = go(h), t = OW.GODS[x].aim ? 1 : undefined; must(g.act(0, { play: x, target: t }), 'swap ' + x); all(g); const ev = g.s.players[0].hand.slice(); return { g, ev, pub: pub(g) }; }); must(r[0].pub === r[1].pub, 'the table can tell the truth from a bluff: ' + x); must(r[0].ev.length === 2 && r[0].ev[1] === 'hephaestus' && r[1].ev.join() === 'apollo,hephaestus', 'swapped ' + x + r[0].ev); }
  const b = [['hephaestus', 'apollo'], ['ares', 'apollo']].map(h => { const g = go(h, 1); g.act(1, { play: 'aphrodite', target: 0 }); g.act(2, { a: 'pass' }); g.act(3, { a: 'pass' }); must(g.act(0, { a: 'block', god: 'hephaestus' }), 'the block'); all(g); return { hand: g.s.players[0].hand.join(), pub: pub(g), o: g.s.players[0].obols }; }); must(b[0].pub === b[1].pub && b[1].hand === 'ares,apollo' && b.every(x => x.o === 4), 'a block is swapped in secret');
  const c = go(['demeter', 'apollo']); c.act(0, { play: 'demeter' }); c.act(1, { a: 'call' }); c.act(1, { lose: 0 }); must(!c.s.players[0].shown.length && c.s.players[0].hand.length === 2 && c.s.players[0].obols === 7, 'a proved god is swapped too');
}
for (const n of [1, 2]) {   // Athena costs 2 obols when she works, so she can't be used with fewer
  const g = OW.create(['A', 'B', 'C'], 5), s = g.s; s.open = null; s.phase = 'turn'; s.wait = [1]; s.turn = 1; g.act(1, { play: 'zeus', target: 0 }); s.players[0].obols = n; g.act(2, { a: 'pass' });
  const did = g.act(0, { a: 'block', god: 'athena' }); must(did === (n === 2) && !!g.view(0).can === !did && (did || g.view(0).can.poor), 'Athena with ' + n); if (did) { [1, 2].forEach(p => g.act(p, { a: 'pass' })); must(s.players[0].obols === 0 && s.players[1].obols === 1, 'Athena paid'); }
}
for (const hand of [2, 3, 4]) for (const call of ['block', 'attack']) {   // the two ways to lose two gods to one Zeus: a block that is a lie, or wrongly calling the attack
  const g = OW.create(['A', 'B', 'C'], 5, { hand }), s = g.s, pool = s.gods.flatMap(x => Array(s.copies).fill(x)), get = x => pool.splice(pool.indexOf(x), 1)[0];
  s.players.forEach((p, i) => { p.hand = [['hermes', 'hermes', 'demeter', 'demeter'], ['zeus', 'hera', 'hera', 'apollo'], ['ares', 'ares', 'apollo', 'dionysus']][i].slice(0, hand).map(get); });
  s.deck = pool; s.open = null; s.phase = 'turn'; s.wait = [1]; s.turn = 1; g.act(1, { play: 'zeus', target: 0 });
  if (call === 'block') { g.act(2, { a: 'pass' }); g.act(0, { a: 'block', god: 'athena' }); g.act(2, { a: 'call' }); } else g.act(0, { a: 'call' });
  let n = 0; while (s.wait.includes(0) && n++ < 9 && s.turn === 1) must(g.act(0, s.phase === 'lose' ? { lose: 0 } : { a: 'pass' }), 'double loss move');
  if (s.phase === 'respond') g.act(2, { a: 'pass' });
  while (s.phase === 'lose' && s.wait.includes(0)) g.act(0, { lose: 0 });
  must(s.players[0].hand.length === hand - 2 && !!s.players[0].out === (hand === 2) && s.phase === 'turn' && !s.wait.includes(1), `double loss, ${hand} gods, ${call}: ` + JSON.stringify([s.players[0], s.phase, s.wait])); whole(g);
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
