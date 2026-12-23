/* Olympian Wars: joining a game with a code: the teacher's class game (host.js) or a friend's (friends.js). That computer deals and runs every table.
   This only passes on what the dealer sends to screen.js, and sends the moves back. No sign-in details are used, just a nickname. */
(() => {
  const $ = id => document.getElementById(id), KEY = 'olympian_wars_class', S = OWScreen;
  if (!window.OW_FIRE) return;
  let db = null, root = 'rooms', uid = '', code = '', name = '', offs = [], info = null, linked = true, mine = null, here = false;
  const store = v => { try { v ? sessionStorage.setItem(KEY, JSON.stringify(v)) : sessionStorage.removeItem(KEY); } catch (e) { /* private window */ } };
  const load = (src, name) => new Promise((yes, no) => { if (window[name]) return yes(); const s = document.createElement('script'); s.src = src; s.onload = yes; s.onerror = () => no(new Error('no script')); document.head.append(s); });

  const box = $('class');
  function form(msg) {
    box.hidden = false;
    box.innerHTML = `<h2>Join a game</h2><form><label>The code <input id="cj-code" maxlength="7" autocomplete="off" autocapitalize="characters" spellcheck="false"></label><label>Your nickname <input id="cj-name" maxlength="14" autocomplete="off" spellcheck="false"></label><button class="b" id="cj-go">Join</button></form><p id="cj-msg" role="status"></p><p class="note">Use a nickname, not your full name. The game keeps your nickname and your moves until the game is closed. It runs on Google Firebase, so Google also sees your computer’s internet address and keeps it for a few days.</p><p><button class="b alt" id="cj-friends">Start a game with friends</button></p>`;
    $('cj-friends').addEventListener('click', e => { e.target.disabled = true; const n = $('cj-name').value; friends().then(() => OWFriends.form(n, form), () => { e.target.disabled = false; say('That didn’t load. Check the internet and try again.'); }); });
    $('cj-code').value = code; $('cj-name').value = name; $('cj-msg').textContent = msg || '';
    box.querySelector('form').addEventListener('submit', e => { e.preventDefault(); join($('cj-code').value, $('cj-name').value); });
  }
  const friends = async () => { await load('fire.js?v=2', 'OWFire'); await load('room.js?v=1', 'OWRoom'); await load('friends.js?v=1', 'OWFriends'); };
  const say = t => { const m = $('cj-msg'); if (m) m.textContent = t; };
  const mates = () => root === 'friends', dealer = () => mates() ? (OWDealer.tidy(info && info.by) || 'your friend') + '’s' : 'your teacher’s';
  // The message over the whole screen while the game can't go on.
  function cover() {
    const t = !here ? '' : !linked ? ['You have lost the internet', 'Keep this page open. It carries on by itself when you are back.'] : info && !info.on ? [`Waiting for ${dealer()} computer`, 'Keep this page open. The game carries on by itself.'] : info && info.paused ? ['Paused', 'Your teacher has stopped the game for a moment.'] : '';
    $('hold').hidden = !t; if (t) $('hold').innerHTML = `<div><h2>${t[0]}</h2><p>${t[1]}</p></div>`;
    S.hold(!!t);
  }
  function lobby(p) {
    if (S.far) S.leave();
    document.body.classList.add('inclass'); $('setup').hidden = true; box.hidden = false;
    box.innerHTML = `<h2>You’re in, <span></span></h2><p class="big">Waiting for ${mates() ? OWDealer.tidy(info && info.by) || 'your friend' : 'your teacher'} to deal the cards.</p><p>Keep this page open.</p>`; box.querySelector('span').textContent = p.name;
  }
  function out(msg) {
    offs.forEach(f => f()); offs = []; here = false; mine = null; store(null); cover();
    if (db && uid && code) { db.stay(`${root}/${code}/who/${uid}`).catch(() => { }); }
    document.body.classList.remove('inclass'); $('b-code').hidden = true; S.leave(); form(msg);
  }
  const send = x => db.set(`${root}/${code}/move/${uid}`, JSON.stringify(x)).catch(() => { });

  async function join(c, n) {
    code = String(c).toUpperCase().replace(/[^A-Z]/g, ''); name = String(n).trim();
    if (code.length !== 5) return say('The code is five letters. It is on the screen of whoever started the game.');
    if (!OWDealer.tidy(name)) return say('Type a nickname first.');
    say('Joining…'); const go = $('cj-go'); if (go) go.disabled = true;
    try {
      await load('fire.js?v=2', 'OWFire'); db = db || OWFire.open(OW_FIRE, 'student'); uid = (await db.guest()).uid;
      root = 'rooms'; if (!await db.get(`rooms/${code}/host`)) root = 'friends';
      if (mates() && !await db.get(`friends/${code}/host`)) { store(null); form('There is no game with that code. Check it and try again.'); return; }
      const old = await db.get(`${root}/${code}/seat/${uid}`), stale = old && /^{"(removed|full)/.test(old.v) ? old.v : '';   // from last time, before we were let back in
      const me = `${root}/${code}/who/${uid}`, there = () => db.set(me, { name, on: true }).then(() => db.bye(me + '/on', false));   // in this order: the database only takes the second once the first is there
      await db.remove(`${root}/${code}/move/${uid}`).catch(() => { });
      here = true; store({ code, name }); info = null; linked = true;
      let first = true;
      offs.push(db.on('.info/connected', yes => { linked = yes || first; if (yes) { first = false; there().catch(() => { }); } cover(); }));
      offs.push(db.on(`${root}/${code}/info`, v => { if (!v) return out(mates() ? 'That game has finished.' : 'That game has finished. Ask your teacher for the new code.'); info = v; cover(); if (mine && mine.wait) lobby(mine); }));
      offs.push(db.on(`${root}/${code}/seat/${uid}`, v => { if (v && v.v && v.v !== stale) got(JSON.parse(v.v), v.ev); }));
      $('b-code').hidden = false; $('b-code').textContent = leave();
    } catch (e) { store(null); form('That didn’t work. Check the internet and try again. If it keeps happening, tell your teacher.'); }
  }
  function got(p, ev) {
    mine = p;
    if (p.full) return out('That table is full. Six is the most.');
    if (p.removed) return out((mates() ? 'You have been taken' : 'Your teacher has taken you') + ' out of the game. You can join again with a different nickname.');
    if (p.wait) return lobby(p);
    p.names = p.names.map(OWDealer.tidy);
    document.body.classList.add('inclass'); box.hidden = true;
    S.show(p, Object.entries(ev || {}).filter(x => x[1]).map(([k, e]) => [+k, JSON.parse(e)]), send);
  }
  const leave = () => mates() ? 'Leave the game' : 'Leave the class game';
  let sure = 0;
  $('b-code').addEventListener('click', () => {   // a second click means it
    if (!sure) { $('b-code').textContent = 'Really leave?'; sure = setTimeout(() => { sure = 0; $('b-code').textContent = leave(); }, 4000); return; }
    clearTimeout(sure); sure = 0; const me = `${root}/${code}/who/${uid}/on`; db.set(me, false).catch(() => { }); out('');
  });
  let was = null; try { was = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { /* nothing */ }
  let had = null; try { had = sessionStorage.getItem('olympian_wars_friends'); } catch (e) { /* nothing */ }
  form(''); if (had) friends().then(() => OWFriends.resume(form), () => form('That didn’t load. Refresh the page.'));
  else if (was) { code = was.code; name = was.name; form('Going back to your game…'); join(code, name); }   // the page was reloaded
})();
