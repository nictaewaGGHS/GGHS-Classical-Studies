/* A pretend class in Chrome: the teacher and three students, through the practice copy of Firebase with the real database rules.
   Needs a web server on port 8766 at the site root, and the Firebase emulators for auth (9099) and database (9000), project demo-ow (npm firebase-tools@14).
   node writing-room/tests/writing-test.js [folder for pictures] */
const { chromium } = require('/opt/node-tools/node_modules/playwright'), fs = require('fs'), ROOT = __dirname + '/../../';
const OUT = process.argv[2] || '/tmp', B = 'http://localhost:8766/writing-room/', DB = 'http://127.0.0.1:9000/'; let bad = 0;
const ok = (c, m) => { console.log(c ? 'ok  ' : 'FAIL', m); if (!c) bad++; }, wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const own = { Authorization: 'Bearer owner' }, rules = fs.readFileSync(ROOT + 'olympian-wars/build/database-rules.json', 'utf8').replace(/TEACHER_EMAIL/g, 'teach@gghs.school.nz');
  const put = await fetch(DB + '.settings/rules.json?ns=demo-ow', { method: 'PUT', headers: own, body: rules }); ok(put.status === 200, 'the real rules are in the practice database' + (put.status === 200 ? '' : await put.text()));
  const admin = p => fetch(`${DB}${p}.json?ns=demo-ow`, { headers: own }).then(r => r.json()); await fetch(DB + 'writing.json?ns=demo-ow', { method: 'DELETE', headers: own });
  const br = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const person = async (path, id, name) => { const c = await br.newContext({ viewport: { width: 1280, height: 800 }, acceptDownloads: true, permissions: ['clipboard-read', 'clipboard-write'] });
    await c.addInitScript(t => { localStorage.setItem('wr_emulator', '1'); localStorage.setItem('wr_fake', t); }, JSON.stringify({ sub: id, email: id + (id === 'out' ? '@gmail.com' : '@gghs.school.nz'), email_verified: true, name }));
    const p = await c.newPage(); p.setDefaultTimeout(9000); p.on('pageerror', e => ok(false, id + ' page error ' + e.message)); p.on('dialog', d => d.accept()); await p.goto(B + path); return p; };
  const see = (p, t, o) => p.waitForFunction(x => document.body.innerText.includes(x), t, o).catch(() => { throw new Error('never saw: ' + t); }), shot = (p, n) => p.screenshot({ path: `${OUT}/w-${n}.png`, fullPage: !/^s-/.test(n) });

  // Only the teacher gets in
  const nosy = await person('teacher.html', 'mia', 'Mia Tane'); await nosy.click('text=Test sign-in'); await see(nosy, 'can’t open the teacher page'); ok(true, 'a student can’t open the teacher page');
  const t = await person('teacher.html', 'teach', 'Teacher'); await t.click('text=Test sign-in'); await t.fill('#t', 'Medusa <b>essay</b>'); await t.fill('#task', 'Discuss Medusa.\nUse evidence.'); await t.fill('#mins', '10'); await shot(t, 't-setup'); await t.click('text=Open the room');
  const code = await t.textContent('.code'); ok(/^[A-Z]{3}[2-9]{3}$/.test(code), 'a code: ' + code); ok((await t.textContent('main')).includes('Medusa <b>essay</b>'), 'the title shows as typed');

  const letIn = async () => { await t.click('tr:has-text("Ares") [data-in]'); };
  // A student joins a practice room
  const a = await person('', 'a'), join = async (p, n) => { await p.fill('#code', code.toLowerCase()); await p.click('text=Next'); await p.fill('#nm', n); };
  await a.fill('#code', 'AAA222'); await a.click('text=Next'); await see(a, code === 'AAA222' ? '' : 'no writing room'); await join(a, 'Ares'); await see(a, 'What your teacher can see'); await shot(a, 's-notice'); await a.click('#go'); await see(a, 'Waiting for your teacher'); await see(t, 'Ares'); await see(t, 'Waiting');
  ok(await a.locator('#pen').getAttribute('readonly') !== null, 'no writing before the clock starts'); await t.click('[data-do=pretend]'); await t.click('[data-do=start]');
  await a.waitForSelector('#cover', { state: 'hidden' }); await a.click('#pen'); await a.keyboard.type('Medusa was a priestess. ', { delay: 15 }); await t.waitForSelector('.st.w'); await wait(2500);
  const uid = Object.keys(await admin(`writing/rooms/${code}/text`)).find(k => !/^pretend/.test(k)), T = p => admin(`writing/rooms/${code}/${p}/${uid}`); ok(await T('text') === 'Medusa was a priestess. ', 'autosave'); await shot(a, 's-writing');

  // Leaving full screen covers the page; coming back is recorded
  await a.evaluate(() => document.exitFullscreen()); await a.waitForSelector('#cf'); await see(t, 'Away now'); ok(true, 'the teacher sees them leave'); await shot(a, 's-cover'); await see(a, 'Your writing is locked'); await shot(a, 's-locked'); await see(t, '1 student locked out'); await see(t, '1 time, '); ok(await a.locator('#pen').getAttribute('readonly') !== null, 'leaving locks their writing'); await t.evaluate(() => scrollTo(0, 0)); await shot(t, 't-locked');
  await a.reload(); await a.fill('#code', code); await a.click('text=Next'); await a.click('#go'); await see(a, 'Your writing is locked'); ok(await a.inputValue('#pen') === 'Medusa was a priestess. ', 'a refresh doesn’t get round it, and nothing is lost'); await letIn(); await a.waitForSelector('#pen:not([readonly])'); await a.evaluate(() => document.exitFullscreen()); await see(a, 'Your writing is locked'); await letIn(); await a.waitForSelector('#cf'); await wait(2500); ok(!(await T('lock')), 'time to go full screen again without being locked'); await a.click('#cf'); await a.waitForSelector('#pen:not([readonly])');
  ok(true, 'and come back');
  // A paste from outside is flagged; moving their own words isn't
  await a.evaluate(() => navigator.clipboard.writeText('Ovid tells us that Minerva punished her by turning her hair into snakes.')); await a.click('#pen'); await a.keyboard.press('Control+End'); await a.keyboard.press('Control+v'); await see(t, '1, 72 characters'); ok(true, 'a paste is flagged');
  await a.keyboard.press('Control+a'); await a.keyboard.press('Control+x'); await a.keyboard.press('Control+v'); await a.keyboard.press('Control+z'); await a.keyboard.press('Control+z'); await wait(2500); ok(JSON.parse(await T('st')).pn === 1, 'moving their own words isn’t');
  // A browser add-on that slips text in is seen too
  await a.evaluate(() => { const p = document.getElementById('pen'); p.value += ' This sentence was put in by a clever add-on.'; }); await see(t, '2, 1'); ok(true, 'text slipped in by an add-on is flagged');
  const same = async m => { await wait(2600); const text = await a.inputValue('#pen'), log = await T('log'), end = await a.evaluate(l => WR.ops(l).reduce((s, o) => WR.apply(s, o), { t: '', m: '' }).t, log); ok(await T('text') === text && end === text && text.length > 20, m); }; await same('the playback ends at exactly what they wrote');
  // Closing and coming back
  await a.keyboard.press('Control+End'); await a.keyboard.type(' Typed just before the refresh.'); await a.reload(); await a.waitForSelector('#code, #go'); if (await a.locator('#code').count()) { await a.fill('#code', code); await a.click('text=Next'); } await a.click('#go'); await see(a, 'Your writing is locked'); await letIn(); await a.waitForSelector('#pen:not([readonly])');
  ok((await a.inputValue('#pen')).endsWith('Typed just before the refresh.'), 'a refresh loses nothing'); await a.click('#pen'); await a.keyboard.press('Control+End'); await a.keyboard.type(' And on.'); await same('and the playback still matches');
  // Losing the internet
  await a.context().setOffline(true); await a.keyboard.type(' Offline words.'); await wait(1500); await a.context().setOffline(false); await same('words typed offline arrive');
  // The database itself says no
  const key = Object.keys(await T('log'))[0], pth = `writing/rooms/${code}`; const tryit = (m, path, v) => fetch(`${DB}${path}.json?ns=demo-ow&auth=${tk}`, { method: m, body: v === undefined ? undefined : JSON.stringify(v) }).then(r => r.status);
  const tk = (await fetch('http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"returnSecureToken":true}' }).then(r => r.json())).idToken, other = JSON.parse(Buffer.from(tk.split('.')[1], 'base64url')).user_id;
  ok(await tryit('GET', `${pth}/text/${uid}`) === 401 && await tryit('GET', pth) === 401, 'another student can’t read their work'); ok(await tryit('PUT', `${pth}/text/${uid}`, 'x') === 401, 'or write in it'); ok(await tryit('DELETE', `${pth}/lock/${uid}`) === 401, 'or unlock it');
  ok(await tryit('PUT', `${pth}/who/${other}`, { name: 'Zed', on: true }) === 200 && await tryit('PUT', `${pth}/log/${other}/1`, '[]') === 200 && await tryit('PUT', `${pth}/log/${other}/1`, '[1]') === 401 && await tryit('DELETE', `${pth}/log/${other}/1`) === 401, 'a student can’t change or remove their own record'); ok(await tryit('PUT', `${pth}/lock/${other}`, 5) === 200 && await tryit('DELETE', `${pth}/lock/${other}`) === 401, 'or unlock themselves'); ok(await tryit('PUT', `${pth}/clock/end`, 9e12) === 401, 'or the clock');

  // The teacher's view of one student
  await t.click('text=Ares'); await t.waitForSelector('#o-p mark'); const evs = await t.innerText('#o-e'); ok((await t.locator('#o-p mark').allInnerTexts()).join('').includes('Ovid tells us'), 'a paste keeps its mark after being cut and pasted again'); ok(/Left full screen for/.test(evs) && /Pasted 72 characters/.test(evs) && /Added all at once/.test(evs) && /Closed or refreshed/.test(evs) && /Let back in/.test(evs), 'what happened is listed'); await shot(t, 't-student');
  await t.selectOption('#o-sp', '4'); await t.click('#o-play'); await wait(500); const early = (await t.innerText('#o-p')).length; ok(early < (await a.inputValue('#pen')).length, 'it plays back'); await t.click('#o-play'); await t.click('#o-now'); await t.click('[data-do=extra]'); await t.waitForSelector('#list .note'); ok(true, 'extra time for one student');
  // Handing in, and being let back in
  await a.click('#hand'); await see(a, 'Hand in your writing?'); await a.click('#yes'); await see(a, 'Handed in'); await see(t, 'Handed in'); await t.click('[data-do=again]'); await a.waitForSelector('#cover', { state: 'hidden' }); ok(true, 'the teacher can let them carry on');
  await see(t, 'Paris'); await t.waitForFunction(() => [...document.querySelectorAll('#list tr')].filter(r => /pretend/.test(r.innerText) && r.querySelector('.flag')).length === 2, null, { timeout: 40000 }); ok(true, 'pretend students write, leave and paste'); await t.evaluate(() => scrollTo(0, 0)); await shot(t, 't-room');
  // School accounts only
  const s = await person('teacher.html', 'teach', 'Teacher'); await s.click('text=Test sign-in'); await s.fill('#mins', '5'); await s.click('input[value=s]'); await s.click('text=Open the room'); const c2 = await s.textContent('.code'); await s.click('[data-do=start]');
  const g = await person('?code=' + c2, 'mia', 'Mia Tane'); await g.click('text=Test sign-in'); await see(g, 'signed in as Mia Tane'); await g.click('#go'); await g.waitForSelector('#pen:focus:not([readonly])'); await g.keyboard.type('Hello'); await see(s, 'Mia Tane'); await s.waitForSelector('.st.w'); ok(true, 'a school account gets in, late');
  const o = await person('?code=' + c2, 'out', 'Outsider'); await o.click('text=Test sign-in'); await see(o, 'Use your @gghs.school.nz'); ok(await tryit('PUT', `writing/rooms/${c2}/who/${other}`, { name: 'Zed', on: true }) === 401, 'outsiders don’t');
  const g2 = await g.context().newPage(); g2.on('dialog', d => d.accept()); await g2.goto(B + '?code=' + c2); await g2.waitForSelector('#g button'); await g2.click('#g button'); await g2.click('#go'); await g2.waitForSelector('#pen'); const v2 = await g2.inputValue('#pen'); ok(v2 === 'Hello', 'a second tab brings the writing back: ' + v2); await g.bringToFront(); await see(g, 'open somewhere else'); ok(true, 'and the first tab stops');
  // The end
  await a.keyboard.type(' Last words'); await t.click('[data-do=close]'); await t.click('[data-do="close!"]'); await see(a, 'Time is up'); await see(a, 'The room is closed'); ok((await T('text')).includes('Last words'), 'the last words are saved before the room closes');
  const [dl] = await Promise.all([t.waitForEvent('download'), t.click('[data-do=save]')]); const h = fs.readFileSync(await dl.path(), 'utf8'); ok(h.includes('Medusa &lt;b&gt;') && h.includes('Last words') && h.includes('Penelope'), 'the download has everyone');
  await t.click('[data-do=del]'); await t.click('[data-do="del!"]'); await see(t, 'Set up a writing room'); ok(await admin('writing/rooms/' + code) === null, 'deleting the room removes everything');
  await br.close(); console.log(bad ? bad + ' FAILED' : 'all good'); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('FAIL', e.message); process.exit(1); });
