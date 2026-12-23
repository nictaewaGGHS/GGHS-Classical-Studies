/* You are attacked with Zeus in every way that can happen, and try to block with Athena on the real page.
   Run from the site root with a web server on port 8766: node olympian-wars/tests/block-test.js [folder for pictures] */
const { chromium } = require('/opt/node-tools/node_modules/playwright'), OW = require('../rules.js');
const OUT = process.argv[2] || '/tmp', URL = 'http://localhost:8766/olympian-wars/'; let bad = 0;
const ok = (c, m) => { console.log(c ? 'ok  ' : 'FAIL', m); if (!c) bad++; };
const names = ['You', 'Ajax', 'Penelope', 'Cassandra'];
// Deal a chosen table: your hand, and Ajax with a real Zeus.
function table(hand, turn) {
  const g = OW.create(names, 5); g.take(); const s = g.s, want = [hand, ['zeus', 'demeter', 'hermes'], ['hera', 'apollo', 'dionysus'], ['poseidon', 'hades', 'hermes']];
  s.deck = OW.IDS.flatMap(x => [x, x]); want.forEach((h, p) => { h.forEach(x => s.deck.splice(s.deck.indexOf(x), 1)); s.players[p].hand = h.slice(); });
  if (turn) { s.open = null; s.phase = 'turn'; s.wait = [1]; s.turn = 1; s.count = turn; }
  return g;
}
const attack = hand => { const g = table(hand, 6); g.act(1, { play: 'zeus', target: 0 }); return g; };
const opening = hand => { const g = table(hand); g.act(0, { claim: 'aphrodite' }); g.act(1, { claim: 'zeus' }); g.act(2, { claim: 'hera' }); g.act(3, { claim: 'hades' }); return g; };
const lead = hand => { const g = opening(hand); [0, 2, 3].forEach(p => g.act(p, { a: 'pass' })); g.act(1, { play: 'zeus', target: 0 }); return g; };
const bounced = hand => { for (let i = 1; i < 99; i++) { const g = table(hand, 6); g.s.seed = i * 999; g.act(1, { play: 'zeus', target: 2 }); g.act(0, { a: 'pass' }); g.act(3, { a: 'pass' }); g.act(2, { a: 'block', god: 'athena' }); [0, 1, 3].forEach(p => g.act(p, { a: 'pass' })); if (g.s.act.redirect.to === 0) return g; } };
const proven = hand => { const g = attack(hand); g.act(3, { a: 'call' }); g.act(3, { lose: 0 }); return g; };
(async () => {
  const br = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const open = async (g, timer) => { const c = await br.newContext({ viewport: { width: 1366, height: 650 } }), p = await c.newPage(); g.take();
    await c.addInitScript(s => { localStorage.setItem('gghs_pass', JSON.stringify({ email: 'x@gghs.school.nz', until: Date.now() + 1e9 })); localStorage.setItem('olympian_wars_game', s); }, JSON.stringify({ names, s: g.save() }));
    await p.goto(URL + '#solo'); await p.evaluate(on => OWSettings.save(Object.assign(OWSettings.read(), { timer: on })), timer === '1'); await p.click('#carry'); return p; };
  const HAVE = ['athena', 'ares', 'aphrodite'], NOT = ['ares', 'aphrodite', 'hephaestus'], jobs = [];
  for (const [label, make] of [['a later turn', attack], ['the opening power', lead], ['after a redirect', bounced], ['after someone else proves Zeus is real', proven]])
    for (const hand of [HAVE, NOT]) for (const timer of ['1', '0']) jobs.push(async () => {
      const m = `${label}, ${hand === HAVE ? 'holding' : 'bluffing'} Athena, timer ${timer === '1' ? 'on' : 'off'}`;
      const p = await open(make(hand), timer);
      try {
        await p.waitForSelector('[data-block]', { timeout: 3000 }); const words = await p.$$eval('#stage .btns .b', b => b.map(x => x.innerText.replace(/\n/g, ' ')));
        if (timer === '1') await p.screenshot({ path: `${OUT}/block-${make.name}-${hand === HAVE ? 'have' : 'bluff'}.png` });
        await p.$eval('[data-v=athena]', b => { b.id = 'same'; }); await p.waitForTimeout(6500);   // think while the others answer: the buttons must stay put
        ok(words.some(x => x.startsWith(hand === HAVE ? 'Have Athena' : 'Bluff Athena')), words.join(' | '));
        await p.click('#same', { timeout: 500 }); await p.waitForTimeout(100);
        const a = await p.evaluate(() => ({ said: [...document.querySelectorAll('.say')].map(x => x.textContent).join(), log: document.getElementById('log').textContent }));
        ok(/Athena/.test(a.said + a.log), m);
      } catch (e) { ok(false, m + ': ' + (await p.textContent('#stage h2'))); }
      await p.context().close();
    });
  for (const hand of [HAVE, NOT]) for (const make of [attack, bounced]) jobs.push(async () => {   // not enough obols for Athena
    const g = make(hand); g.s.players[0].obols = 1; const p = await open(g, '0'), m = `one obol, ${make.name}, ${hand === HAVE ? 'holding' : 'bluffing'} Athena`;
    try { await p.waitForSelector('[data-pass]', { timeout: 4000 }); const b = p.locator('#stage .btns .b', { hasText: 'Athena' }); ok(await b.count() === 1 && await b.isDisabled() && /needs 2 obols, you have 1/.test(await b.textContent()), m); await p.screenshot({ path: `${OUT}/block-poor-${make.name}-${hand === HAVE ? 'have' : 'bluff'}.png` }); await p.click('[data-pass]'); } catch (e) { ok(false, m + ': ' + e.message.slice(0, 200)); }
    await p.context().close();
  });
  while (jobs.length) await Promise.all(jobs.splice(0, 4).map(j => j()));
  await br.close(); console.log(bad ? bad + ' FAILED' : 'all good'); process.exit(bad ? 1 : 0);
})();
