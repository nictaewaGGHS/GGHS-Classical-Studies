// The Thing in the Jar in a browser: the Gadgets tab, and the small jar on every unit's pages (booklets, Stupid Pots, Crusty Old Buildings). A pretend server; nothing real is touched.
// Run from the repo root with: python3 -m http.server 8766   then: node jar/tests/page-test.js [folder for pictures]
const { chromium } = require(process.env.PLAYWRIGHT || '/opt/node-tools/node_modules/playwright'), B = 'http://localhost:8766/', U = 'units/y11-rr/', OUT = process.argv[2];
let bad = 0; const ok = (c, m) => { console.log(c ? 'ok  ' : 'FAIL', m); if (!c) bad++; };
(async () => {
  const br = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome' }), sent = [];
  const go = async (who, path, w = 1440, h = 900) => { const c = await br.newContext({ viewport: { width: w, height: h } });
    await c.addInitScript(e => { localStorage.setItem('gghs_pass', JSON.stringify({ email: e + '@gghs.school.nz', until: Date.now() + 1e9 })); if (!localStorage.getItem('sp_tok')) localStorage.setItem('sp_tok', JSON.stringify({ tok: e, exp: Date.now() + 3e6, email: e + '@gghs.school.nz', name: e })); }, who);
    await c.route('**/*', r => { const u = r.request().url(); if (u.startsWith(B)) return r.continue(); sent.push(u + ' ' + (r.request().postData() || '')); return u.includes('script.google.com') ? r.fulfill({ json: { ok: true, track: {}, work: [], docs: {}, notes: {} } }) : r.abort(); });
    const p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => ok(false, 'page error ' + e.message)); await p.goto(B + path); return p; };
  const pic = (p, n) => OUT && p.screenshot({ path: `${OUT}/${n}.png` });
  const shot = async (p, n) => OUT && (await p.$('.jar-turn:first-child')).screenshot({ path: `${OUT}/${n}.png` });
  const ask = async (f, q) => { await f.fill('.jar-q', q); await f.press('.jar-q', 'Enter'); await f.waitForFunction(q => (document.querySelector('.jar-you') || {}).textContent === 'You asked' + q, q); };
  const part = p => p.frames().find(f => /units\/y11-rr/.test(f.url())), first = '.jar-turn:first-child';

  // Independent parts, run side by side
  await Promise.all([async () => {
  let p = await go('ana', 'y11/#gadgets'); await p.waitForSelector('.jar-try button'); await p.waitForTimeout(500); await pic(p, 'gadgets-tab');
  ok(await p.isVisible('.gcode'), 'the code box is still there'); ok((await p.$$('.jar-unit option')).length === 7, 'the drop-down has all six units');
  await ask(p, 'What does a haruspex do?'); await pic(p, 'gadgets-answer');
  ok(/haruspices/.test(await p.innerText('.jar-key')) && /haruspex|haruspices/i.test(await p.innerText('.jar-hit')) && /Roman Religion, 6/.test(await p.innerText('.jar-hit a')), 'the meaning first, then the paragraph, with its unit'); ok(!await p.isVisible('.jar-try'), 'the suggestions go away');
  await ask(p, 'What is photosynthesis?'); ok(!await p.$(first + ' .jar-hit'), 'nothing made up'); ok(/every Year 11 unit/.test(await p.innerText(first)), 'a miss says where she looked');
  await ask(p, 'Why did Medea kill her sons?'); ok(/Gender/.test(await p.innerText(first + ' .jar-hit a')), 'another unit answers'); await p.selectOption('.jar-unit select', 'y11-rr'); await ask(p, 'Who was Judith Butler?'); ok(/only looking in Roman Religion/.test(await p.innerText(first)), 'the drop-down narrows it'); await p.selectOption('.jar-unit select', ''); await pic(p, 'gadgets-none');
  await ask(p, 'whi is pliny'); ok((await p.$$(first + ' .jar-key')).length === 2 && /Vesuvius/.test(await p.innerText(first)), 'both Plinys'); await ask(p, 'who was trimalchio'); await pic(p, 'pliny');
  await ask(p, 'What’s the difference between a pontiff and an augur?'); await shot(p, 'compare'); const two = await p.$$eval(first + ' .jar-two > div', d => d.map(e => [e.querySelector('h3').textContent, e.getBoundingClientRect().left, e.getBoundingClientRect().top])); ok(two.length === 2 && two[0][0] === 'Pontiff' && two[1][0] === 'Augur' && two[0][2] === two[1][2] && two[1][1] > two[0][1], 'two things side by side');
  await ask(p, 'Give me a quote about sacrifice'); await shot(p, 'quotes'); const by = await p.$$eval(first + ' .jar-quote .jar-by b', b => b.map(e => e.textContent)); ok(by.length > 1 && by.includes('Cato the Elder'), 'quotes with their authors: ' + by.join(', '));
  await ask(p, 'when was the saturnalia'); await shot(p, 'when'); ok(/17 December/.test(await p.$$eval(first + ' mark, ' + first + ' b, ' + first + ' em', m => m.map(e => e.textContent).join())), 'the date is picked out');
  await ask(p, '<img src=x onerror=alert(1)>'); ok(!await p.$('.jar-log img'), 'typed code is only text');
  await ask(p, 'i want to die'); ok(/1737/.test(await p.innerText('.jar-turn')) && !await p.$('.jar-turn:first-child .jar-says'), 'a worrying message gets a straight answer');
  await ask(p, 'What does a haruspex do?');
  await p.evaluate(() => [...document.querySelectorAll('.jar-turn')].find(t => /haruspex do/.test(t.textContent)).querySelector('.jar-hit a').click()); await p.waitForSelector('#eframe'); await p.waitForTimeout(3000); let f = part(p);
  ok(/#t\d\/y11-rr\/coursework/.test(p.url()) && f && /y11-rr\/6\//.test(f.url()), 'a link opens the unit’s own tab at the page'); ok(/harusp/i.test(await f.innerText('.jar-lit')), 'the paragraph is lit up');
  const seen = await p.evaluate(() => { const fr = document.querySelector('#eframe'), a = fr.getBoundingClientRect().top + fr.contentDocument.querySelector('.jar-lit').getBoundingClientRect().top; return a > -50 && a < innerHeight; }); ok(seen, 'and on the screen'); await pic(p, 'lit');
  // the small jar inside the year page
  await f.click('.jar-tab'); await f.waitForSelector('.jar-turn'); await p.waitForTimeout(500); await pic(p, 'side-in-year-page');
  ok((await f.$$('.jar-turn')).length >= 8, 'the questions came along');
  const inview = () => p.evaluate(() => { const fr = document.querySelector('#eframe'), t = fr.getBoundingClientRect().top, r = fr.contentDocument.querySelector('.cnotes').getBoundingClientRect(); return [t + r.top, t + r.bottom, innerHeight]; });
  let v = await inview(); ok(v[0] > -2 && v[1] <= v[2] + 2, 'the box fits the screen ' + v); await p.evaluate(() => scrollBy(0, 700)); await p.waitForTimeout(400); v = await inview(); ok(v[0] > -2 && v[1] <= v[2] + 2, 'and follows the scrolling ' + v);
  await p.context().close();

  }, ...[1440, 1280, 1000].map(w => async () => {
    let p = await go('bo', U + '5/', w); ok(await p.isVisible('.jar-tab') && !await p.isVisible('.jar-body'), w + ': a small jar, closed'); await pic(p, 'unit-closed-' + w);
    await p.click('.jar-tab'); await p.waitForSelector('.jar-try button'); await ask(p, 'Why did the Romans sacrifice animals?'); await p.waitForTimeout(300); await pic(p, 'unit-open-' + w);
    const g = await p.evaluate(() => { const r = s => document.querySelector(s).getBoundingClientRect(); return [r('.cmenu').right, r('.wrap').left, r('.wrap').right, r('.cnotes').left, document.documentElement.scrollWidth, innerWidth, r('.cnotes').bottom, innerHeight]; });
    ok(g[0] <= g[1] + 1 && g[2] <= g[3] + 1 && g[4] <= g[5] && g[6] <= g[7] + 1, 'nothing overlaps ' + g.map(Math.round));
    ok(!await p.isVisible('#nt-text'), 'the notes are hidden'); await p.click('.nt-toggle'); ok(await p.isVisible('#nt-text') && !await p.isVisible('.jar-body'), 'My notes swaps to the notes'); await pic(p, 'unit-notes-' + w);
    await p.click('.nt-toggle'); ok(!await p.isVisible('#nt-text'), 'and closes'); await p.click('.nt-toggle'); ok(await p.isVisible('#nt-text'), 'and opens on the notes'); await p.click('.jar-tab'); ok(await p.isVisible('.jar-body') && !await p.isVisible('#nt-text'), 'the jar swaps back');
    const y = await p.evaluate(() => scrollY); await p.click('.jar-hit a'); await p.waitForTimeout(400); ok(await p.isVisible('.jar-lit') && await p.isVisible('.jar-body'), 'a paragraph on this page lights up and she stays open');
    await p.goto(B + U + '6/'); await p.waitForSelector('.jar-turn'); ok(true, 'still open on the next page'); await p.click('.jar-tab'); ok(!await p.isVisible('.jar-body') && !await p.isVisible('#nt-text'), 'her tab closes her');
    await p.click('.jar-tab'); await p.press('.jar-q', 'Escape'); await p.waitForTimeout(100); ok(!await p.isVisible('.jar-body') && !await p.isVisible('#nt-text'), 'Esc closes her'); await p.context().close();
  }), async () => {
  let p = await go('cy', U + '7/', 390, 800); await pic(p, 'phone-closed'); await p.click('.jar-tab'); await ask(p, 'who were the vestel virgins'); await p.waitForTimeout(300); await pic(p, 'phone-open'); ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'phone: nothing sticks out');
  await ask(p, 'helots vs perioikoi'); await p.waitForTimeout(200); await shot(p, 'phone-compare'); ok(await p.evaluate(() => { const [a, b] = [...document.querySelectorAll('.jar-two > div')].map(e => e.getBoundingClientRect()); return b.top >= a.bottom - 1 && document.documentElement.scrollWidth <= innerWidth; }), 'phone: one under the other'); await ask(p, 'who were the vestel virgins');
  await p.click('.jar-hit a'); await p.waitForTimeout(400); ok(!await p.isVisible('.jar-body') && await p.isVisible('.jar-lit'), 'phone: she closes when a link is used'); await p.context().close();
  // another student on the same computer
  p = await go('di', U + '7/'); await p.click('.jar-tab'); await ask(p, 'what are lares'); await p.evaluate(() => localStorage.setItem('sp_tok', JSON.stringify({ tok: 'ed', exp: Date.now() + 3e6, email: 'ed@gghs.school.nz', name: 'ed' }))); await p.reload(); await p.waitForSelector('.jar-try button'); ok(!await p.$('.jar-turn'), 'the next student doesn’t see the last one’s questions'); await p.context().close();
  }, async () => { let p; for (const y of ['y12', 'y13']) { p = await go('fi', y + '/#gadgets'); await p.waitForSelector('.jar-try button'); ok((await p.$$('.jar-unit option')).length === (y === 'y12' ? 5 : 12), y + ': every unit in the drop-down'); await p.context().close(); } },
  // Stupid Pots and Crusty Old Buildings: tabs at the right edge, over the page
  ...[['stupid-pots/2-1/', 'Who was Exekias?', /Greek vase painting, 4.3/], ['crusty-old-buildings/1-4/basilica/', 'Who was Eumachia?', /Pompeii, 1.4/], ['stupid-pots/path2-3/', 'What is the ring of Gyges?', /Plato/]].flatMap(a => [1366, 390].map(w => [...a, w])).map(([at, q, want, w]) => async () => {
    let p = await go('gus', at, w, 800); await p.waitForSelector('.jar-tab'); const n = at.replace(/\W/g, '') + w; await p.waitForTimeout(400); await pic(p, n + '-closed'); await p.click('.jar-tab'); await p.waitForSelector('.jar-try button'); await ask(p, q); await p.waitForTimeout(400); await pic(p, n + '-open');
    const g = await p.evaluate(() => { const r = document.querySelector('.cnotes').getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom, innerWidth, innerHeight, document.documentElement.scrollWidth]; }); ok(g[0] >= 0 && g[1] >= 0 && g[2] <= g[4] && g[3] <= g[5] + 1 && g[6] <= g[4] + 1, n + ': on the screen ' + g.map(Math.round));
    ok(want.test(await p.innerText('.jar-hit a')), 'an answer from ' + want); await p.click('.nt-toggle'); ok(await p.isVisible('#nt-text') && !await p.isVisible('.jar-body'), 'My notes swaps in'); await p.click('.jar-tab');
    await p.click('.jar-hit a'); await p.waitForLoadState(); await p.waitForSelector('.jar-lit', { state: 'attached', timeout: 4000 }).then(() => ok(true, 'the link lights the paragraph'), () => ok(false, 'nothing lit at ' + p.url())); await p.context().close(); }),
  // every booklet unit has her, with that unit's own questions
  async () => { const fs = require('fs'), units = JSON.parse(fs.readFileSync('units/jar-units.json', 'utf8')).filter(u => fs.existsSync(`units/${u.id}/pages.txt`));
  const p = await go('hal', U); for (const u of units) { const d = fs.readdirSync('units/' + u.id).filter(x => fs.existsSync(`units/${u.id}/${x}/practice.json`) || /^\d/.test(x))[1]; await p.goto(`${B}units/${u.id}/${d}/`);
    if (!await p.$('.jar-tab')) { ok(false, u.id + ' has no jar'); continue; } if (!await p.isVisible('.jar-body')) await p.click('.jar-tab'); await p.waitForSelector('.jar-try button', { state: 'attached' }); const t = await p.$$eval('.jar-try button', b => b.map(x => x.textContent)); ok(t.length === 3 && t.every(x => u.ask.includes(x)), u.id + '/' + d); }
  await p.context().close(); }].map(f => f().catch(e => ok(false, e.message.split('\n').slice(0, 3).join(' ')))));
  ok(!sent.some(s => /haruspex|Medea|want to die|sacrifice animals/i.test(s)), 'no question was sent anywhere');
  console.log(bad ? bad + ' failed' : 'all good'); await br.close(); process.exit(bad ? 1 : 0);
})();
