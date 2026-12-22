/* Hekate and Pandora on the real page: what you see when you use them, truly and as a bluff, and when somebody else does.
   Run from the site root with a web server on port 8766: node olympian-wars/tests/cards-test.js [folder for pictures] */
const { chromium } = require('/opt/node-tools/node_modules/playwright'), OW = require('../rules.js');
const OUT = process.argv[2] || '/tmp', URL = 'http://localhost:8766/olympian-wars/'; let bad = 0;
const ok = (c, m) => { console.log(c ? 'ok  ' : 'FAIL', m); if (!c) bad++; };
const names = ['You', 'Ajax', 'Penelope', 'Cassandra'];
function table(hand, turn, theirs) {
  const g = OW.create(names, 5); g.take(); const s = g.s, want = [hand, theirs || ['zeus', 'demeter', 'hermes'], ['hera', 'apollo', 'dionysus'], ['poseidon', 'ares', 'hermes']];
  s.deck = s.gods.flatMap(x => Array(s.copies).fill(x)); want.forEach((h, p) => { h.forEach(x => s.deck.splice(s.deck.indexOf(x), 1)); s.players[p].hand = h.slice(); });
  s.open = null; s.phase = 'turn'; s.wait = [turn]; s.turn = turn; s.count = 6; return g;
}
(async () => {
  const br = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const open = async g => { const c = await br.newContext({ viewport: { width: 1366, height: 650 } }), p = await c.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); g.take();
    await c.addInitScript(s => { localStorage.setItem('gghs_pass', JSON.stringify({ email: 'x@gghs.school.nz', until: Date.now() + 1e9 })); if (!localStorage.getItem('olympian_wars_game')) localStorage.setItem('olympian_wars_game', s); }, JSON.stringify({ names, s: g.save() }));
    await p.goto(URL); await p.evaluate(() => { OWPlayers.decide = v => v.can.pass ? { a: 'pass' } : v.phase === 'lose' ? { lose: 0 } : { play: 'sacrifice' }; }); await p.click('#carry'); return p; };   // the others accept everything
  const see = (p, re) => p.waitForFunction(r => new RegExp(r).test(document.getElementById('stage').textContent), re, { timeout: 25000 }), done = async (p, m) => { ok(!p.errs.length, m + ': no errors ' + p.errs); await p.context().close(); };
  const run = async (m, f) => { try { await f(); } catch (e) { ok(false, m + ': ' + e.message.slice(0, 160)); } };
  await Promise.all([
    run('Hekate, held', async () => { const p = await open(table(['hekate', 'athena', 'apollo'], 0)); await p.click('.tile[data-v=hekate]'); await see(p, 'Hekate strikes'); await p.screenshot({ path: `${OUT}/cards-hekate.png` }); await see(p, 'You gave up Hekate'); await see(p, 'loses'); await p.waitForTimeout(4500);
      const log = await p.textContent('#log'); ok(/You give up a god, face down\. Hekate strikes \w+ and \w+/.test(log) && (log.match(/\w+ loses /g) || []).length === 2, 'you sacrifice Hekate and two others lose a god'); await done(p, 'Hekate, held'); }),
    run('Hekate, bluff', async () => { const p = await open(table(['zeus', 'athena', 'apollo'], 0)); await p.click('.tile[data-v=hekate]'); await see(p, 'which god would you give up'); await p.screenshot({ path: `${OUT}/cards-hekate-bluff.png` }); await p.click('#stage button.card[data-v="2"]'); await see(p, 'You gave up Apollo'); ok(await p.evaluate(() => OWScreen.game.s.players[0].hand.join()) === 'zeus,athena' && !/Apollo/.test(await p.textContent('#log')), 'a bluff gives up the god you chose, and the log does not say which'); await done(p, 'Hekate, bluff'); }),
    run('Hekate, last god', async () => { const g = table(['hekate'], 0); g.s.players[0].down = ['hera', 'zeus']; const p = await open(g); ok(await p.isDisabled('.tile[data-v=hekate]') && /last god/.test(await p.textContent('.tile[data-v=hekate]')), 'not with your last god'); await done(p, 'last god'); }),
    run('Pandora', async () => { const p = await open(table(['pandora', 'athena', 'apollo'], 0)); ok(/2 left/.test(await p.textContent('.tile[data-v=pandora]')), 'her button says 2 left'); await p.click('.tile[data-v=pandora]'); await see(p, 'These are yours now'); await p.waitForTimeout(300); await p.screenshot({ path: `${OUT}/cards-pandora.png` });
      const r = await p.evaluate(() => ({ stage: [...document.querySelectorAll('#stage .card h3')].map(x => x.textContent.replace(/^\d+\. /, '').toLowerCase()).join(), mine: [...document.querySelectorAll('#mine .card h3')].map(x => x.textContent.replace(/^\d+\. /, '').toLowerCase()).join(), real: OWScreen.game.s.players[0].hand.join(), left: OWScreen.game.s.left.pandora, clip: document.getElementById('stage').scrollHeight > document.getElementById('stage').clientHeight + 2 }));
      ok(r.stage === r.real && r.mine === r.real && r.left === 1 && !r.clip, 'your new gods are shown ' + JSON.stringify(r)); ok(/Pandora: 1 left/.test(await p.textContent('#stage')), 'and 1 left'); await done(p, 'Pandora'); }),
    run('Hekate against you', async () => { const g = table(['zeus', 'athena', 'apollo'], 1, ['hekate', 'demeter', 'hermes']); g.s.players[3].hand.splice(0).forEach(x => g.s.players[3].down.push(x)); g.s.players[3].out = true; g.act(1, { play: 'hekate' }); const p = await open(g); await see(p, 'Ajax calls on Hekate'); await p.click('[data-pass]'); await see(p, 'Hekate strikes'); ok(/you/.test(await p.textContent('#stage h2')), 'it says when she strikes you'); await see(p, 'You lose'); await p.screenshot({ path: `${OUT}/cards-hekate-you.png` }); await done(p, 'Hekate against you'); })
  ]);
  await br.close(); console.log(bad ? bad + ' FAILED' : 'all good'); process.exit(bad ? 1 : 0);
})();
