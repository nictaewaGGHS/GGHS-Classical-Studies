/* Olympian Wars: a game with friends. A student who is signed in with their school account starts a table and shares its code.
   Their computer deals (room.js, dealer.js) and they play at the same table. Friends join with the code, like a class game.
   The rules and gods are the ones the teacher last saved (settings.js puts them in the database). Loaded by class.js when it is needed. */
(() => {
  const $ = id => document.getElementById(id), SAVE = 'olympian_wars_friends', MOST = 6, S = OWScreen, box = $('friends');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let db = null, uid = '', code = '', name = '', size = 4, set = null, R = null, back = () => { }, free = null;
  const store = v => { try { v ? sessionStorage.setItem(SAVE, JSON.stringify(v)) : sessionStorage.removeItem(SAVE); } catch (e) { /* the game just can't survive a reload */ } };
  const token = () => { try { const t = JSON.parse(localStorage.getItem('sp_tok')); return t && t.tok && t.exp > Date.now() + 6e4 ? t : null; } catch (e) { return null; } };
  const say = t => { const m = $('fr-msg'); if (m) m.textContent = t; };
  const why = 'Couldn’t start the game. Check the internet and try again. If it keeps happening, tell your teacher.';

  function show(html) { document.body.classList.add('inclass'); $('class').hidden = true; $('setup').hidden = true; box.hidden = false; box.className = ''; box.innerHTML = html; }
  function form(n, home) {
    back = home; name = n || '';
    show(`<h2>Start a game with friends</h2><p>You get a code to share. Up to ${MOST} of you play at one table, and computer players fill any gaps.</p><form><label>Your nickname <input id="fr-name" maxlength="14" autocomplete="off" spellcheck="false"></label><button class="b" id="fr-go">Start</button><button class="b alt" type="button" id="fr-back">Back</button></form><p id="fr-msg" role="status"></p><div id="fr-gb"></div><p class="note">Use a nickname, not your full name. Keep this page open while you play, because your computer deals the cards. The game runs on Google Firebase. It keeps nicknames and moves, and your school Google name and email address so that only our school can start games. Click Finish at the end and they are deleted. Google also keeps your computer’s internet address for a few days.</p>`);
    $('fr-name').value = name; $('fr-back').addEventListener('click', shut);
    box.querySelector('form').addEventListener('submit', e => { e.preventDefault(); name = $('fr-name').value.trim(); if (!OWDealer.tidy(name)) return say('Type a nickname first.'); $('fr-go').disabled = true; begin().catch(() => { say(why); if ($('fr-go')) $('fr-go').disabled = false; }); });
  }
  function shut(msg) { box.hidden = true; box.innerHTML = ''; document.body.classList.remove('inclass'); $('setup').hidden = false; back(typeof msg === 'string' ? msg : ''); }

  /* ---------- signing in: a school Google account, which the database checks as well ---------- */
  function ask() {   // the site's own sign-in has run out, so ask again
    say('Sign in with your school account to start a game.');
    return new Promise((yes, no) => {
      const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.onerror = no;
      s.onload = () => { google.accounts.id.initialize({ client_id: '769994313570-m1hrs55qfpdh6ukbcm2v7kf3absuae1j.apps.googleusercontent.com', hd: 'gghs.school.nz', callback: r => yes(r.credential) }); google.accounts.id.renderButton($('fr-gb'), { theme: 'filled_black', size: 'large' }); }; document.head.append(s);
    });
  }
  async function login() {
    db = db || OWFire.open(OW_FIRE, 'friends'); let u = await db.user(); const t = token();
    if (u && t && t.email && u.email !== t.email) { await db.out(); u = null; }   // somebody else used this tab before
    if (!u && t) try { u = await db.google(t.tok); } catch (e) { /* ask again below */ }
    if (!u) u = await db.google(await ask());
    uid = u.uid;
  }
  // Only one game at a time in this browser, because two dealers would deal two different games.
  const alone = () => free ? true : new Promise(r => navigator.locks ? navigator.locks.request('olympian-wars-friends', { ifAvailable: true }, l => { r(!!l); return l && new Promise(done => { free = done; }); }) : r(true));
  async function settings() { let v = null; try { v = JSON.parse(await db.get('settings')); } catch (e) { /* none saved yet: the normal ones */ } set = OWSettings.clean(v); }

  async function begin() {
    say('Starting…'); if (!await alone()) { $('fr-go').disabled = false; return say('You already have a game open in another tab.'); }
    await login(); await settings(); size = set.players;
    const old = await db.get('mine/' + uid); if (old) await db.remove('friends/' + old).catch(() => { });   // one game each: the last one goes
    for (let i = 0; i < 9; i++) { code = OWRoom.newCode(); if (!await db.get(`rooms/${code}/host`) && !await db.get(`friends/${code}/host`)) break; }
    await db.update({ ['friends/' + code]: { host: uid, made: db.now, info: { on: true, by: OWDealer.tidy(name) } }, ['mine/' + uid]: code });
    run(null);
  }
  // The page was reloaded: carry on with the same game.
  async function resume(home) {
    let s = null; try { s = JSON.parse(sessionStorage.getItem(SAVE)); } catch (e) { /* none */ }
    back = home; show('<h2>Going back to your game…</h2><p id="fr-msg" role="status"></p><div id="fr-gb"></div>');
    try { if (!await alone()) { store(null); return shut('Your game is open in another tab.'); } db = OWFire.open(OW_FIRE, 'friends'); const u = await db.user(); if (!u || u.uid !== s.uid || await db.get(`friends/${s.code}/host`) !== u.uid) throw 0; uid = u.uid; code = s.code; name = s.name; size = s.size; set = OWSettings.clean(s.set); run(s.games); }
    catch (e) { store(null); shut('Your game with friends has finished. You can start a new one.'); }
  }

  /* ---------- the table ---------- */
  function run(games) {
    R = OWRoom.run({
      db, root: 'friends', code, games, options: () => set, changed() { save(); draw(); },
      link(yes) { S.hold(!yes); $('hold').hidden = yes; $('hold').innerHTML = '<div><h2>You have lost the internet</h2><p>Your friends are waiting. It carries on by itself when you are back.</p></div>'; },
      lost() { end(); shut('Your game with friends has finished.'); },
      admit(u, n) {   // a friend who dropped out can come back; otherwise the longest gone makes room
        const W = R.D.st.who, all = Object.keys(W); if (all.length < MOST || all.some(k => !W[k].on && W[k].name.toLowerCase() === OWDealer.tidy(n).toLowerCase())) return true;
        const gone = all.filter(k => !W[k].on).sort((a, b) => W[a].left - W[b].left)[0]; if (!gone) return false; R.remove(gone); return true;
      },
      me: { uid, got(p, ev) { if (p.wait) return; p.names = p.names.map(OWDealer.tidy); S.show(p, ev, x => R && R.D.move(uid, x)); } }
    });
    window.OWFriends.room = R; show(''); box.addEventListener('click', click); R.D.join(uid, name); save(); draw();
  }
  function save() { if (R) store({ uid, code, name, size, set, games: R.D.save() }); }
  function end() { if (R) R.stop(); R = null; window.OWFriends.room = null; store(null); box.removeEventListener('click', click); $('hold').hidden = true; if (free) free(); free = null; if (S.far) S.leave(); }
  window.addEventListener('pagehide', save);

  let asked = '', timer = 0;   // anything that stops a game takes two clicks
  function sure(b, text) { const k = b.dataset.a + (b.dataset.u || ''); clearTimeout(timer); if (asked === k) { asked = ''; return true; } asked = k; b.textContent = text; timer = setTimeout(() => { asked = ''; draw(); }, 4000); return false; }
  async function click(e) {
    const b = e.target.closest('button'); if (!b || !R) return; const D = R.D, a = b.dataset.a;
    if (a === 'size') { size = +b.dataset.n; save(); draw(); }
    if (a === 'deal') { if (D.st.tables.some(t => !t.done) && !sure(b, 'Stop this game?')) return; D.deal(size, true, [Object.keys(D.st.who).filter(u => D.st.who[u].on)]); window.scrollTo(0, 0); draw(); }
    if (a === 'out' && sure(b, 'really?')) { R.remove(b.dataset.u); draw(); }
    if (a === 'end' && sure(b, 'Finish for everyone?')) { const c = code; end(); shut(''); try { await db.set(`friends/${c}/info`, null); await db.remove('friends/' + c); await db.remove('mine/' + uid); await db.forget(); } catch (x) { /* the next game clears it */ } db.out().catch(() => { }); }
  }
  function draw() {
    if (!R || asked) return; const W = R.D.st.who, t = R.D.st.tables[0], going = t && !t.done, us = Object.keys(W), on = us.filter(u => W[u].on), seats = Math.max(3, on.length, size), waiting = t ? on.filter(u => !t.seats.some(s => s.uid === u)) : [];
    box.className = t ? 'fbar' : '';
    const who = `<ul>${us.map(u => `<li class="${W[u].on ? '' : 'gone'}">${esc(W[u].name)}${u === uid ? ' (you)' : `<button data-a="out" data-u="${u}" title="Take ${esc(W[u].name)} out of the game" aria-label="Take ${esc(W[u].name)} out of the game">${t ? '✕' : 'remove'}</button>`}</li>`).join('')}</ul>`, bots = seats - on.length;
    const fill = `${on.length === 1 ? 'Just you so far' : on.length + ' of you'}${bots ? `, with ${bots} computer player${bots === 1 ? '' : 's'}` : ''}.`;
    box.innerHTML = `<div class="fc"><small>Your code</small><b>${code}</b></div>` + (t ? '' : '<p class="big">Friends open Olympian Wars on the Classics site, type this code and a nickname, and click Join.</p>') + who
      + (going ? '' : `<div class="how"><span>Players at the table</span><div class="pick">${[3, 4, 5, 6].map(n => `<button data-a="size" data-n="${n}" aria-pressed="${n === seats}">${n}</button>`).join('')}</div><span>${fill}</span></div>`)
      + (waiting.length ? `<p>${esc(waiting.map(u => W[u].name).join(', '))} can play from the next deal.</p>` : '')
      + `<div class="btns"><button class="b" data-a="deal">${t ? 'Deal a new game' : 'Deal the cards'}</button><button class="b alt" data-a="end">Finish</button></div>`;
  }
  window.OWFriends = { form, resume, room: null };
})();
