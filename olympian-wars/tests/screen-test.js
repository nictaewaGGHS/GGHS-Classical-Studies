/* Plays the real page in Chrome. Run from the site root with a web server on port 8766:
   node olympian-wars/tests/screen-test.js [folder for pictures] [settings or gods]   (settings = only the last part, gods = that and the games with 2 or 4 gods each) */
const { chromium } = require('/opt/node-tools/node_modules/playwright'), AI = require('../players.js');
const OUT = process.argv[2] || '/tmp', URL = 'http://localhost:8766/olympian-wars/'; let bad = 0;
const ok = (c, m) => { console.log(c ? 'ok  ' : 'FAIL', m); if (!c) bad++; };
(async () => {
  const br = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const open = async (w, h) => { const c = await br.newContext({ viewport: { width: w, height: h } }), p = await c.newPage(); p.errs = [];
    await c.addInitScript(() => localStorage.setItem('gghs_pass', JSON.stringify({ email: 'x@gghs.school.nz', until: Date.now() + 1e9 })));
    p.on('pageerror', e => p.errs.push(e.message)); p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(URL)) p.errs.push(r.status() + r.url()); }); await p.goto(URL + '#solo'); return p; };
  // Plays by clicking what is on the screen, the way a person would.
  const play = async (label, w, h, players, shots, hand = 3) => {
    const p = await open(w, h); await p.evaluate(n => OWSettings.save(Object.assign(OWSettings.read(), { hand: n })), hand); await p.reload(); const seen = {}, over = {}; await p.evaluate(() => { window.OW_TEST_SPEED = .03; });
    if (shots) await p.screenshot({ path: `${OUT}/ow-${label}-setup.png` });
    await p.click(`[data-n="${players}"]`); await p.click('#go');
    let done = false; const t0 = Date.now();
    while (Date.now() - t0 < 80000) {
      const r = await p.evaluate(() => {
        const g = OWScreen.game, st = document.getElementById('stage'), b = [...st.querySelectorAll('button:not(:disabled)')].filter(x => !x.matches('[data-back]'));
        if (st.querySelector('[data-again]')) return { over: true };
        const mine = g.waiting().includes(0), last = b[b.length - 1];
        return { you: (m => m && innerWidth > 1000 && m.getBoundingClientRect().left < document.getElementById('mine').getBoundingClientRect().left)(document.querySelector('#mine .me')), minis: [...document.querySelectorAll('.minis')].some(x => x.scrollWidth > x.clientWidth + 1), dealt: g.s.players.every(x => x.hand.length + x.down.length + (x.given || 0) === g.s.opt.hand) && g.s.opt.hand, n: b.length, phase: g.s.phase, mine, h2: (st.querySelector('h2') || {}).textContent, below: last ? last.getBoundingClientRect().bottom > innerHeight : false, wide: document.documentElement.scrollWidth > innerWidth, hand: document.getElementById('mine').getBoundingClientRect().bottom > innerHeight + 2, clip: st.scrollHeight > st.clientHeight + 2 };
      });
      if (r.over) { done = true; break; }
      if (r.you) over.you = r.h2; if (r.minis) over.minis = r.h2; if (r.dealt !== hand) over.dealt = r.dealt; if (r.wide) over.wide = r.h2; if (w > 1000 && r.below) over.below = r.h2; if (w > 1000 && h >= 650 && r.hand) over.hand = r.h2; if (r.clip) over.clip = r.h2;
      const k = r.phase + (/against who|Which god will you swap|Swap it/.test(r.h2) ? '2' : '');
      if (r.h2 === 'Your turn' && !(await p.evaluate(() => { const c = [...document.querySelectorAll('.com .tile')]; return !document.querySelector('.com') || (c.length === 3 && (innerWidth < 1000 || c[0].getBoundingClientRect().right < document.querySelector('.turn2 .tiles').getBoundingClientRect().left) && c.every(x => { const b = x.getBoundingClientRect(); return innerWidth < 1000 || (b.top > 0 && b.bottom <= innerHeight); })); }))) over.common = 1;
      if (r.n && !seen[k]) { seen[k] = 1; if (shots) await p.screenshot({ path: `${OUT}/ow-${label}-${k}.png` }); }
      if (r.n) await p.evaluate(() => { const b = [...document.querySelectorAll('#stage button:not(:disabled)')].filter(x => !x.matches('[data-back]')); if (b.length) b[Math.floor(Math.random() * b.length)].click(); });
      await p.waitForTimeout(15);
    }
    ok(done, `${label}: a ${players}-player game plays to the end`); ok(!p.errs.length, `${label}: no errors ${p.errs.slice(0, 2)}`); ok(!Object.keys(over).length, `${label}: everything fits the screen ${JSON.stringify(over)}`);
    if (shots) await p.screenshot({ path: `${OUT}/ow-${label}-end.png` });
    console.log('     saw', Object.keys(seen).join(', ')); await p.context().close();
  };
  if (process.argv[3] !== 'settings' && process.argv[3] !== 'gods') { await Promise.all([play('laptop', 1366, 650, 4, 1), play('big', 1600, 900, 6, 1), play('phone', 390, 800, 3, 1)]);
  await Promise.all([play('a', 1366, 650, 5), play('b', 1366, 650, 6), play('c', 1280, 620, 3)]); }
  if (process.argv[3] !== 'settings') {
  await Promise.all([play('four', 1366, 650, 6, 1, 4), play('two', 1366, 650, 4, 1, 2), play('four-phone', 390, 800, 6, 1, 4)]); }
  // timer, pause, reload
  const p = await open(1366, 650); await p.click('#go'); await p.waitForSelector('.tile'); await p.waitForTimeout(1500);
  const w1 = await p.evaluate(() => parseFloat(document.querySelector('.bar i').style.width)); ok(w1 < 99 && w1 > 80, 'timer runs ' + w1);
  await p.click('#b-rules'); await p.waitForTimeout(400); await p.screenshot({ path: `${OUT}/ow-rules.png` }); const a = await p.evaluate(() => document.querySelector('.bar i').style.width); await p.waitForTimeout(800); ok(a === await p.evaluate(() => document.querySelector('.bar i').style.width), 'timer stops while reading the rules'); await p.click('#dlg-x');
  const hand = await p.evaluate(() => OWScreen.game.s.players[0].hand.join()); await p.reload(); await p.click('#carry'); await p.waitForSelector('.tile'); ok(hand === await p.evaluate(() => OWScreen.game.s.players[0].hand.join()), 'a reload carries on with the same cards');
  const leak = await p.evaluate(() => document.getElementById('foes').innerHTML.match(/zeus|hera\b|ares/i)); ok(!leak, 'nothing on the page gives away a hidden god');
  // settings: change them in the game, and on the teacher page in another tab of the same browser
  await p.click('#b-settings'); await p.uncheck('#ows-timer'); await p.screenshot({ path: `${OUT}/ow-settings.png` }); ok(await p.evaluate(() => !document.querySelector('.bar')), 'timer can be switched off');
  await p.check('#ows-timer'); ok(await p.evaluate(() => !!document.querySelector('.bar')), 'and on again'); await p.click('#dlg-x');
  const t = await p.context().newPage(), terr = []; t.on('pageerror', e => /gis is not defined/.test(e.message) || terr.push(e.message)); await t.goto(URL.replace('olympian-wars', 'teacher')); await t.click('[data-y=ow]');
  const put = async (id, v) => { await t.fill('#ows-' + id, v); await t.press('#ows-' + id, 'Tab'); }; await put('turn', '60'); await put('players', '5'); await put('obols', '6'); await put('answer', '999');
  ok(await t.inputValue('#ows-answer') === '90' && /5 to 90/.test(await t.textContent('[data-said]')) || (await t.inputValue('#ows-answer')) === '90', 'a number that is too big is brought back'); await t.evaluate(() => scrollTo(0, 0)); await t.screenshot({ path: `${OUT}/ow-teacher.png` });
  await p.click('#b-new'); ok(await p.getAttribute('[data-n="5"]', 'aria-pressed') === 'true', 'the game picks up the players'); await p.click('#go'); await p.waitForSelector('.tile'); await p.waitForTimeout(3000);
  const st = await p.evaluate(() => ({ o: OWScreen.game.s.players.map(x => x.obols).join(), w: parseFloat(document.querySelector('.bar i').style.width) })); ok(st.o === '6,6,6,6,6' && st.w > 93, 'obols and a 60 second turn ' + JSON.stringify(st));
  await t.click('[data-normal]'); await t.fill('#ows-obols', '7'); await t.press('#ows-obols', 'Tab');
  await p.evaluate(() => { window.OW_TEST_SPEED = .02; const s = OWScreen.game.s; s.players.forEach((x, i) => { if (i > 1) { x.down.push(...x.hand.splice(0)); x.out = true; } }); s.players[1].down.push(...s.players[1].hand.splice(0, 2)); });
  for (let i = 0; i < 2000 && !(await p.$('[data-again]')); i++) { await p.evaluate(() => { const b = [...document.querySelectorAll('#stage button:not(:disabled):not([data-back])')]; if (b.length) b[Math.floor(Math.random() * b.length)].click(); }); await p.waitForTimeout(15); }
  await p.click('[data-again]'); ok(await p.evaluate(() => OWScreen.game.s.players.map(x => x.obols).join()) === '7,7,7,7', 'Play again uses changed settings');
  await t.click('[data-normal]'); await p.reload(); ok(JSON.stringify(await p.evaluate(() => OWSettings.read())) === '{"timer":true,"turn":30,"answer":10,"pause":2,"players":4,"hand":3,"obols":4,"out":[]}', 'back to normal');
  // gods left out: chosen in Settings, where every card shows its power and what blocks it
  ok(await p.locator('#b-gods').count() === 0, 'no separate gods button');
  await p.click('#b-settings'); await p.focus('#dlg [data-god=hera]'); await p.keyboard.press('Space'); await p.screenshot({ path: `${OUT}/ow-settings-gods.png` }); await p.click('#dlg-x'); ok(/Left out: Hera/.test(await p.textContent('#left')), 'leaving Hera out in the game settings');
  await p.click('#b-settings'); const q = await p.locator('.owc').allTextContents(); ok(q.length === 15 && /Blocked by Zeus or Athena/.test(q[0]) && /Can’t be blocked/.test(q[3]) && /Blocked by Artemis or Hephaestus/.test(q[11]) && /Hekate.*Can’t be blocked/.test(q[13]) && /Pandora.*Can’t be blocked/.test(q[14]), 'each card says what blocks it'); await p.click('#dlg [data-normal]'); await p.click('#dlg-x');
  for (const x of ['athena', 'hera', 'apollo', 'hephaestus', 'hades', 'hermes', 'hekate', 'pandora']) await t.uncheck(`[data-god=${x}]`); await put('players', '6');
  await t.click('[data-god=zeus]'); await t.waitForTimeout(100); await t.screenshot({ path: `${OUT}/ow-teacher-gods.png` }); ok(await t.isChecked('[data-god=zeus]') && /at least 7/.test(await t.textContent('[data-fx]')), 'cannot go below seven gods');
  console.log('     says:', await t.textContent('[data-fx]')); await t.locator('fieldset.owf').screenshot({ path: `${OUT}/ow-gods-out.png` });
  await p.reload(); await p.evaluate(() => { window.OW_TEST_SPEED = .02; }); await p.screenshot({ path: `${OUT}/ow-setup-out.png` }); await p.click('#go'); let shown = '', end = false;
  for (let i = 0; i < 3000 && !end; i++) { const h = await p.evaluate(() => { const s = document.getElementById('stage'), h = document.getElementById('game').innerText + [...s.querySelectorAll('button')].map(b => b.dataset.v).join(' '), b = [...s.querySelectorAll('button:not(:disabled):not([data-back])')]; if (s.querySelector('[data-again]')) return ''; if (b.length) b[Math.floor(Math.random() * b.length)].click(); return h; }); if (!h) end = true; else shown += h; await p.waitForTimeout(12); }
  ok(end, 'a 6-player game with eight gods out plays to the end'); ok(!/athena|hera\b|apollo|hephaestus|hades|hermes|hekate|pandora/i.test(shown) && /ares/i.test(shown), 'the eight never appear'); ok(!p.errs.length, 'no errors ' + p.errs);
  await t.click('[data-normal]'); ok(await t.locator('[data-god]:checked').count() === 15 && await p.evaluate(() => OWSettings.read().out.length) === 0, 'Back to normal ticks all fifteen');
  await t.click('[data-y=all]'); ok(await t.locator('.res a').count() > 5, 'All booklets still works'); await t.click('[data-y=y12]'); ok(await t.locator('#tabs button').count() > 4 && !terr.length, 'year tabs still work ' + terr);
  await br.close(); console.log(bad ? bad + ' FAILED' : 'all good'); process.exit(bad ? 1 : 0);
})();
