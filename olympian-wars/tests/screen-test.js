/* Plays the real page in Chrome. Run from the site root with a web server on port 8766:
   node olympian-wars/tests/screen-test.js [folder for pictures] */
const { chromium } = require('/opt/node-tools/node_modules/playwright'), AI = require('../players.js');
const OUT = process.argv[2] || '/tmp', URL = 'http://localhost:8766/olympian-wars/'; let bad = 0;
const ok = (c, m) => { console.log(c ? 'ok  ' : 'FAIL', m); if (!c) bad++; };
(async () => {
  const br = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const open = async (w, h) => { const c = await br.newContext({ viewport: { width: w, height: h } }), p = await c.newPage(); p.errs = [];
    await c.addInitScript(() => localStorage.setItem('gghs_pass', JSON.stringify({ email: 'x@gghs.school.nz', until: Date.now() + 1e9 })));
    p.on('pageerror', e => p.errs.push(e.message)); p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(URL)) p.errs.push(r.status() + r.url()); }); await p.goto(URL); return p; };
  // Plays by clicking what is on the screen, the way a person would.
  const play = async (label, w, h, players, shots) => {
    const p = await open(w, h), seen = {}, over = {}; await p.evaluate(() => { const s = document.getElementById('speed'); s.add(new Option('test', '.03')); s.value = '.03'; });
    if (shots) await p.screenshot({ path: `${OUT}/ow-${label}-setup.png` });
    await p.click(`[data-n="${players}"]`); await p.click('#go');
    let done = false; const t0 = Date.now();
    while (Date.now() - t0 < 50000) {
      const r = await p.evaluate(() => {
        const g = OWScreen.game, st = document.getElementById('stage'), b = [...st.querySelectorAll('button:not(:disabled)')].filter(x => !x.matches('[data-back]'));
        if (st.querySelector('[data-again]')) return { over: true };
        const mine = g.waiting().includes(0), last = b[b.length - 1];
        return { n: b.length, phase: g.s.phase, mine, h2: (st.querySelector('h2') || {}).textContent, below: last ? last.getBoundingClientRect().bottom > innerHeight : false, wide: document.documentElement.scrollWidth > innerWidth, hand: document.getElementById('mine').getBoundingClientRect().bottom > innerHeight + 2, clip: st.scrollHeight > st.clientHeight + 2 };
      });
      if (r.over) { done = true; break; }
      if (r.wide) over.wide = r.h2; if (w > 1000 && r.below) over.below = r.h2; if (w > 1000 && h >= 650 && r.hand) over.hand = r.h2; if (r.clip) over.clip = r.h2;
      const k = r.phase + (/against who|Which god will you swap|Swap it/.test(r.h2) ? '2' : '');
      if (r.h2 === 'Your turn' && !(await p.evaluate(() => { const c = [...document.querySelectorAll('.com .tile')]; return !document.querySelector('.com') || (c.length === 3 && c.every(x => { const b = x.getBoundingClientRect(); return innerWidth < 1000 || (b.top > 0 && b.bottom <= innerHeight); })); }))) over.common = 1;
      if (r.n && !seen[k]) { seen[k] = 1; if (shots) await p.screenshot({ path: `${OUT}/ow-${label}-${k}.png` }); }
      if (r.n) await p.evaluate(() => { const b = [...document.querySelectorAll('#stage button:not(:disabled)')].filter(x => !x.matches('[data-back]')); if (b.length) b[Math.floor(Math.random() * b.length)].click(); });
      await p.waitForTimeout(15);
    }
    ok(done, `${label}: a ${players}-player game plays to the end`); ok(!p.errs.length, `${label}: no errors ${p.errs.slice(0, 2)}`); ok(!Object.keys(over).length, `${label}: everything fits the screen ${JSON.stringify(over)}`);
    if (shots) await p.screenshot({ path: `${OUT}/ow-${label}-end.png` });
    console.log('     saw', Object.keys(seen).join(', ')); await p.context().close();
  };
  await Promise.all([play('laptop', 1366, 650, 4, 1), play('big', 1600, 900, 6, 1), play('phone', 390, 800, 3, 1)]);
  await Promise.all([play('a', 1366, 650, 5), play('b', 1366, 650, 6), play('c', 1280, 620, 3)]);
  // timer, pause, reload
  const p = await open(1366, 650); await p.click('#go'); await p.waitForSelector('.tile'); await p.waitForTimeout(1500);
  const w1 = await p.evaluate(() => parseFloat(document.querySelector('.bar i').style.width)); ok(w1 < 99 && w1 > 80, 'timer runs ' + w1);
  await p.click('#b-gods'); await p.waitForTimeout(400); await p.screenshot({ path: `${OUT}/ow-gods.png` }); const a = await p.evaluate(() => document.querySelector('.bar i').style.width); await p.waitForTimeout(800); ok(a === await p.evaluate(() => document.querySelector('.bar i').style.width), 'timer stops while reading the cards'); await p.click('#dlg-x');
  const hand = await p.evaluate(() => OWScreen.game.s.players[0].hand.join()); await p.reload(); await p.click('#carry'); await p.waitForSelector('.tile'); ok(hand === await p.evaluate(() => OWScreen.game.s.players[0].hand.join()), 'a reload carries on with the same cards');
  const leak = await p.evaluate(() => document.getElementById('foes').innerHTML.match(/zeus|hera\b|ares/i)); ok(!leak, 'nothing on the page gives away a hidden god');
  await p.selectOption('#timer', '0'); ok(await p.evaluate(() => !document.querySelector('.bar')), 'timer can be switched off');
  await br.close(); console.log(bad ? bad + ' FAILED' : 'all good'); process.exit(bad ? 1 : 0);
})();
