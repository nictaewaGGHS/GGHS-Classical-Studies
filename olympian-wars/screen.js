/* Olympian Wars: the screen for one person. All rules are in rules.js.
   On its own it runs the game here, against computer players. In a class game (class.js) the teacher's computer is the dealer:
   the same screen is then fed that player's own view of the game, and sends the moves back. */
(() => {
  const { GODS, COMMON, IDS } = OW, AI = OWPlayers, $ = id => document.getElementById(id), SAVE = 'olympian_wars_game';
  const SHORT = { zeus: 'Kill a god', hera: '1 obol from 3 random players', poseidon: 'Whirlpool: swap a god', hades: 'Revive a god', apollo: 'See 2 cards, may swap 1', hermes: 'Steal 1 obol, they miss a turn', dionysus: 'Swap a random card, take 1 obol', ares: 'Dice pick who dies', demeter: 'Take 3 obols', artemis: 'Destroy 3 obols, or ambush a thief', aphrodite: 'Take 2 obols from a player', hekate: '3 random players lose a god', pandora: 'All hands are shuffled', athena: 'Block Zeus or Ares', hephaestus: 'Block losing obols', sacrifice: 'Collect 1 obol', offering: 'Swap a god with the deck', wrath: 'Kill a god, no block' };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let ME = 0, net = null, held = false;   // ME: which seat this person has. net: set in a class game. held: the class game is stopped for now
  let g, names, table, hand, bubbles = {}, queue = [], timers = {}, win = '', beat = null, clock = null, run = 0, watching = false, busy = false, drawn = false;
  const set = () => net ? net.p.set : OWSettings.read(), speed = () => window.OW_TEST_SPEED || set().pause / 2, obols = n => n + (n === 1 ? ' obol' : ' obols');
  const nm = i => i === ME ? 'you' : names[i], Nm = i => i === ME ? 'You' : names[i], does = (i, a, b) => Nm(i) + ' ' + (i === ME ? a : b);
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const god = id => OW.card(id).name;

  const temple = '<svg viewBox="0 0 34 30" fill="none" stroke="#35e0d2" stroke-width="2" aria-hidden="true"><path d="M3 11 17 3l14 8zM5 26h24M3 29h28M8 13v11M14 13v11M20 13v11M26 13v11"/></svg>';
  function card(id, tag, attr) {
    const c = OW.card(id), t = tag || 'div';
    return `<${t} class="card" ${attr || ''}>${temple}<div class="txt"><h3 class="${c.name.length > 9 ? 'lo' : ''}"><span class="${c.name.length > 8 ? 'l' : ''}">${c.n ? c.n + '. ' : ''}${c.name}</span></h3><div class="ti">${c.title || 'Common card'}</div>${c.power ? `<div class="pw">${c.power}</div>` : ''}<div class="tx">${c.text}</div></div><img class="art" src="${OWArt.src(id)}" data-art="${id}" alt=""><div class="cr" data-by="${id}">${esc(OWArt.by(id))}</div></${t}>`;
  }

  /* ---------- the table ---------- */
  function drawTable(hot) {
    const v = g.view(ME), turn = v.phase === 'open' || v.phase === 'openCall' ? -1 : v.turn; hot = hot || [];
    $('foes').innerHTML = table.map((p, i) => i === ME ? '' : `<div class="foe ${i === turn && !p.out ? 'turn' : ''} ${hot.includes(i) ? 'hit' : ''} ${p.out ? 'out' : ''}" title="${esc((AI.WHO[names[i]] || {}).about || '')}"><h3><span>${esc(names[i])}</span><span class="ob"><i></i>${p.obols}</span></h3>
      <div class="minis">${'<div class="mini"></div>'.repeat(p.cards)}${p.down.map(d => `<div class="mini down"><img src="${OWArt.src(d)}" data-art="${d}" alt=""><span class="${god(d).length > 8 ? 'lg' : ''}">${god(d)}</span></div>`).join('')}</div>
      <div class="note">${p.out ? 'Out of the game' : bubbles[i] ? `<span class="say ${/bluff/i.test(bubbles[i]) ? 'red' : ''}">${bubbles[i]}</span>` : [p.skip ? 'Misses next turn' : '', p.shown.length ? 'Has shown <b>' + list(p.shown.map(god)) + '</b>' : ''].filter(Boolean).join('. ')}</div></div>`).join('');
    const me = table[ME];
    $('mine').className = (turn === ME && !me.out ? 'turn ' : '') + (hot.includes(ME) ? 'hit ' : '') + (hand.length + me.down.length > 3 ? 'many' : '');
    $('mine').innerHTML = `<div class="me"><h3>You</h3><span class="ob"><i></i>${obols(me.obols)}</span><div class="note">${me.out ? 'Out of the game' : me.skip ? 'You miss your next turn' : bubbles[ME] ? `<span class="say">${bubbles[ME]}</span>` : me.shown.length ? 'Everyone has seen your ' + list(me.shown.map(god)) : 'Only you can see these'}</div></div>` + hand.map(h => card(h)).join('') + me.down.map(d => `<div class="fallen">${card(d)}</div>`).join('');
  }
  function stage(h) { drawn = false; $('stage').innerHTML = h; }
  function log(t, cls) { const li = document.createElement('li'); li.innerHTML = t; if (cls) li.className = cls; $('log').prepend(li); }

  /* ---------- what just happened: each event is [headline, seconds to show it, extra html] ---------- */
  const against = t => t.length ? ' against ' + list(t.map(nm)) : '';
  function tell(e) {
    const c = e.god && OW.card(e.god);
    switch (e.e) {
      case 'claims': bubbles = {}; Object.keys(e.claims).forEach(i => { bubbles[i] = 'Claims ' + god(e.claims[i]); }); log('Opening claims: ' + Object.keys(e.claims).map(i => Nm(+i) + ' ' + god(e.claims[i])).join(', '), 't'); return ['The claims are in', 1.8, '<p>The lowest number leads, if nobody calls the bluff.</p>'];
      case 'tie': log(`${list(e.who.map(Nm))} tie, so they claim a second god`, 't'); return [`${list(e.who.map(Nm))} tie`, 1.8, '<p>They must each claim a second god.</p>'];
      case 'tieBroken': return [`Another tie. Fate picks ${nm(e.p)}`, 1.8];
      case 'openAgain': return ['Every claim was a lie. Claim again!', 1.8];
      case 'starts': bubbles = {}; log(does(e.p, 'lead', 'leads') + ' with ' + c.name); return [does(e.p, 'lead', 'leads') + ' with ' + c.name, 1.6];
      case 'turn': bubbles = {}; return null;
      case 'missed': log(does(e.p, 'miss', 'misses') + ' a turn', 't'); return [does(e.p, 'miss', 'misses') + ' a turn', 1.3, '<p>Hermes got in the way.</p>'];
      case 'calls': bubbles = {}; bubbles[e.p] = 'Calls ' + c.name; log(`<b>${Nm(e.p)}</b> ${e.p !== ME ? 'calls' : 'call'} on <b>${c.name}</b>${against(e.targets)}`); return null;
      case 'common': bubbles = {}; log(`<b>${Nm(e.p)}</b> ${e.p !== ME ? 'uses' : 'use'} ${god(e.id)}${e.target !== undefined ? ' against ' + nm(e.target) : ''}`); return [`${does(e.p, 'use', 'uses')} ${god(e.id)}`, e.p !== ME ? 1.7 : 1.1, `<div class="two">${card(e.id)}${e.target !== undefined ? `<div><p style="font-size:20px">Against ${nm(e.target)}. It can’t be blocked.</p></div>` : ''}</div>`];
      case 'passes': bubbles[e.p] = e.amb ? 'Lets it go' : 'Accepts'; return null;
      case 'willBlock': bubbles[e.p] = 'Blocks with ' + c.name; return null;
      case 'blocks': bubbles = {}; bubbles[e.p] = 'Claims ' + c.name; log(e.amb ? `<b>${Nm(e.p)}</b> ${e.p !== ME ? 'ambushes' : 'ambush'} ${nm(e.by)} with <b>Artemis</b>` : does(e.p, 'block', 'blocks') + ' with <b>' + c.name + '</b>'); return null;
      case 'faceoff': bubbles = {}; bubbles[e.by] = 'Bluff!'; log(`${does(e.by, 'call', 'calls')} ${e.p === ME ? 'your' : names[e.p] + '’s'} bluff on ${c.name}: ${e.has ? 'it was <b>true</b>' : 'it was a <b>lie</b>'}`);
        return [`${Nm(e.by)}: “Bluff!”`, 3.6, `<p style="font-size:20px">${e.p === ME ? 'Do you' : 'Does ' + names[e.p]} really have ${c.name}?</p><div class="flip"><div class="in"><div class="card back"></div><div class="f">${e.has ? card(e.god) : '<div class="card nope">A lie!</div>'}</div></div></div><p id="res" style="visibility:hidden"><b>${e.has ? `It was true. ${does(e.by, 'lose', 'loses')} a god.` : `No ${c.name}. ${does(e.p, 'lose', 'loses')} a god.`}</b></p>`];
      case 'fails': log(c.name + ' does nothing', 't'); return null;
      case 'pays': log(does(e.p, 'pay', 'pays') + ' ' + obols(e.n), 't'); return null;
      case 'gain': return [`${does(e.p, 'take', 'takes')} ${obols(e.n)}`, 1.2];
      case 'paid': bubbles = {}; log(`${does(e.p, 'lose', 'loses')} ${obols(e.n)} to ${nm(e.by)}`, 't'); return [`${does(e.p, 'pay', 'pays')} ${nm(e.by)} ${obols(e.n)}`, 1.2];
      case 'destroyed': log(does(e.p, 'lose', 'loses') + ' ' + obols(e.n), 't'); return [`Artemis destroys ${obols(e.n)} of ${e.p === ME ? 'yours' : names[e.p] + '’s'}`, 1.6];
      case 'ambushed': log(`${does(e.p, 'snatch', 'snatches')} ${obols(e.n)} from ${nm(e.by)}`, 't'); return [`Ambush! ${does(e.p, 'snatch', 'snatches')} ${obols(e.n)} from ${nm(e.by)}`, 2];
      case 'skip': return [`${does(e.p, 'will miss your', 'will miss their')} next turn`, 1.4];
      case 'swapped': log(`${Nm(e.by)} and ${nm(e.p)} swap a random god`, 't'); return e.by === ME || e.p === ME ? null : [`${Nm(e.by)} and ${nm(e.p)} swap a random god`, 1.5];
      case 'swapGot': return e.to === ME ? [`You gave away ${god(e.gave)} and got ${god(e.got)}`, 2.6, card(e.got)] : null;
      case 'hadesLeft': return e.to === ME ? [e.mine ? `Your Hades has done his work. You drew ${god(e.got)} in his place` : `Your Hades has left the game. You drew ${god(e.got)} in his place`, 2.8, card(e.got)] : null;
      case 'bargain': log(`<b>${Nm(e.p)}</b> ${e.p !== ME ? 'gives' : 'give'} up a god, face down. Hekate strikes ${list(e.who.map(nm))}`); return [`Hekate strikes ${list(e.who.map(nm))}!`, 2.8, `<p style="font-size:20px">${does(e.p, 'give', 'gives')} up a god, face down. ${e.who.length > 1 ? 'They each lose' : does(e.who[0], 'lose', 'loses')} a random god.</p>`];
      case 'gaveUp': return e.to === ME ? [`You gave up ${c.name}`, 1.8, '<p>Nobody else can see which god it was.</p>'] : null;
      case 'box': log(`<b>Pandora’s Box!</b> Everyone’s gods are shuffled and dealt again. Pandora: ${e.left ? e.left + ' left' : 'gone for good'}`); return ['Pandora’s Box is open!', 4.2, `<p style="font-size:20px">Everyone’s gods went into the box and were dealt out again. ${e.left ? `Pandora: ${e.left} left.` : 'Pandora is gone for good.'}${table[ME].out ? '' : ' <b>These are yours now:</b>'}</p><div class="two">${(e.h || g.view(ME).hand).map(h => card(h)).join('')}</div>`];
      case 'renewed': return e.to === ME ? [`Your ${god(e.gave)} goes back in the deck. You drew ${god(e.got)}`, 2.4, card(e.got) + '<p>Only you can see this.</p>'] : null;
      case 'kept': return e.to === ME ? [`Your ${c.name} bluff worked`, 2.4, '<p style="font-size:20px">Nobody called it, so your gods stay the same. Only you can see this.</p>'] : null;
      case 'drew': return e.to === ME ? [`You drew ${c.name}`, 2.2, card(e.god)] : null;
      case 'risen': log(`${does(e.p, 'bring', 'brings')} back a god. Hades: ${e.left ? e.left + ' left' : 'gone for good'}`); return [`${does(e.p, 'bring', 'brings')} back a fallen god`, 1.7, `<p>${c.name} ${e.away ? 'has left the game' : 'is shuffled into the deck'}, and ${nm(e.p)} ${e.p !== ME ? 'draws' : 'draw'} a new card.</p><p>${e.left ? `That Hades leaves the game. <b>Hades: ${e.left} left.</b>` : '<b>Hades returns to the Underworld for good.</b>'}</p>`];
      case 'stirs': return e.p === ME ? null : [`${names[e.p]} stirs up a whirlpool`, 1.4];
      case 'whirl': log('<b>Whirlpool!</b> One god from every player goes in'); return ['Whirlpool!', 1.9, `<p style="font-size:20px">One god from every player is pulled into the sea. ${e.p === ME ? 'You choose' : names[e.p] + ' chooses'} one to take back.</p>`];
      case 'whirled': log(`${does(e.p, 'take', 'takes')} a god back, and the rest are dealt out`, 't'); return e.p === ME ? null : [`${names[e.p]} takes a god back`, 1.6, '<p>The rest are dealt out at random.</p>'];
      case 'whirlGot': return e.to === ME ? [e.gave === e.got ? `You got ${god(e.got)} back` : `You lost ${god(e.gave)} to the sea and got ${god(e.got)}`, 3, card(e.got)] : null;
      case 'looks': return e.p === ME ? null : [`${names[e.p]} looks at the top two cards`, 1.2];
      case 'looked': return e.p === ME ? null : [`${names[e.p]} may have swapped one`, 1.1];
      case 'redirect': log(`Athena sends ${c.name} on to <b>${nm(e.to)}</b>`); return [`Athena sends ${c.name} on to ${nm(e.to)}!`, 2];
      case 'blocked': log(c.name + ' blocks it', 't'); return [`${c.name} blocks it`, 1.3];
      case 'lost': log(`<b>${Nm(e.p)}</b> ${e.p !== ME ? 'loses' : 'lose'} <b>${c.name}</b>`); return [`${does(e.p, 'lose', 'loses')} ${c.name}`, 1.9, `<div class="fallen" style="filter:grayscale(1) brightness(.7)">${card(e.god)}</div>`];
      case 'out': log(`<b>${does(e.p, 'are', 'is')} out</b>`); return [`${does(e.p, 'are', 'is')} out of the game`, 1.8];
    }
    return null;
  }

  function pump() {
    clearTimeout(beat); busy = true;
    const id = run;
    while (queue.length) {
      const e = queue.shift(); if (e.to !== undefined && e.to !== ME && e.e !== 'redirect') continue;
      const t = tell(e); table = e.table;
      if (['renewed', 'swapGot', 'hadesLeft', 'drew', 'gaveUp', 'box', 'whirlGot'].includes(e.e) || (['lost', 'bargain'].includes(e.e) && e.p === ME)) hand = e.h || g.view(ME).hand;
      drawTable(e.e === 'lost' || e.e === 'out' ? [e.p] : []);
      if (!t) continue;
      Object.values(timers).forEach(clearTimeout); timers = {}; stopClock();   // nobody answers the next question until it is on the screen
      stage(`<h2>${t[0]}</h2>${t[2] || ''}`);
      if (e.e === 'faceoff') setTimeout(() => { const f = document.querySelector('.flip'); if (f && id === run) { f.classList.add('on'); $('res').style.visibility = ''; } }, 1100 * speed());
      beat = setTimeout(pump, t[1] * 1000 * speed() * (watching ? .6 : 1)); return;
    }
    busy = false; ask();
  }

  /* ---------- asking ---------- */
  function move(p, m) {
    if (!g || !g.act(p, m)) return false;
    if (p === ME) { stopClock(); }
    queue.push(...g.take());
    if (!busy || p === ME) pump();
    return true;
  }
  function stopClock() { clearInterval(clock); clock = null; }
  function clearAll() { Object.values(timers).forEach(clearTimeout); timers = {}; stopClock(); clearTimeout(beat); }

  function ask() {
    const v = g.view(ME); table = v.players; hand = v.hand;
    if (!net) try { v.phase === 'over' ? localStorage.removeItem(SAVE) : localStorage.setItem(SAVE, JSON.stringify({ names, s: g.save() })); } catch (e) { /* private window */ }
    if (v.phase === 'over') return finish(v);
    const a = v.act, key = v.q;
    const fresh = key !== win; win = key;
    if (fresh) { clearAll(); }
    drawTable(a && ['respond', 'blockCall', 'redirect', 'ambush'].includes(v.phase) ? (v.phase === 'ambush' || (a.block && a.block.amb) ? [a.by] : a.redirect ? [a.redirect.to] : a.block ? [] : a.targets) : []);
    const mine = v.wait.includes(ME); watching = v.players[ME].out;
    if (!net) v.wait.filter(p => p !== ME).forEach(p => {   // the computer players
      const answering = ['respond', 'blockCall', 'openCall', 'redirect', 'ambush'].includes(v.phase);
      if (timers[p] && !(answering && !mine)) return;
      clearTimeout(timers[p]);
      const base = answering ? (mine ? 1600 + Math.random() * 4200 : 350 + Math.random() * 500) : v.phase === 'open' ? 500 + Math.random() * 900 : 900 + Math.random() * 900;
      timers[p] = setTimeout(() => { delete timers[p]; if (g.waiting().includes(p)) move(p, AI.decide(g.view(p), names[p])); }, base * speed() * (watching ? .5 : 1));
    });
    if (!mine) idle(v); else if (fresh || !drawn) { controls(v); drawn = true; startClock(v); }   // buttons already on the screen are left alone while others answer
  }

  function startClock(v) {
    stopClock();
    const o = set(); if (!o.timer) return;
    let left = v.phase === 'turn' || v.phase === 'open' ? o.turn : v.phase === 'lose' || ['apollo', 'throw', 'pick'].includes(v.phase) ? o.answer * 2 : o.answer; const all = left;
    $('stage').insertAdjacentHTML('beforeend', '<div class="bar"><i></i></div>');
    clock = setInterval(() => {
      if (net ? held : $('dlg').open || document.hidden) return;   // paused while reading the rules, but not in a class game, where the others are waiting
      left -= .1; let b = document.querySelector('.bar');
      if (!b) { $('stage').insertAdjacentHTML('beforeend', '<div class="bar"><i></i></div>'); b = document.querySelector('.bar'); }
      b.firstChild.style.width = 100 * left / all + '%'; b.classList.toggle('low', left < 4);
      if (left <= 0) { log('You ran out of time', 't'); move(ME, g.auto(ME)); }
    }, 100);
  }

  const headline = v => {   // what everyone is being asked about
    const a = v.act, t = a && a.targets;
    if (v.phase === 'openCall') return [v.open.lead.length > 1 ? `${list(v.open.lead.map(Nm))} all claim ${god(v.open.claims[v.open.lead[0]])}`.replace(' all', v.open.lead.length > 2 ? ' all' : ' both') : `${does(v.open.lead[0], 'claim', 'claims')} ${god(v.open.claims[v.open.lead[0]])}, the lowest number`, v.open.claims[v.open.lead[0]], 'If it stands, they lead.'];
    if (v.phase === 'ambush') return [`${does(a.by, 'steal', 'steals')} ${obols(a.stolen)}`, 'artemis', a.by === ME ? 'Artemis could ambush you and snatch them.' : `Ambush ${nm(a.by)} with Artemis and snatch ${a.stolen === 1 ? 'it' : 'them all'} for yourself?`];
    if (v.phase === 'blockCall' && a.block.amb) return [`${does(a.block.p, 'ambush', 'ambushes')} ${nm(a.by)} with Artemis`, 'artemis', `If the claim stands, ${nm(a.block.p)} ${a.block.p === ME ? 'snatch' : 'snatches'} the ${obols(a.stolen)} ${nm(a.by)} just stole.`];
    if (v.phase === 'blockCall') return [`${does(a.block.p, 'block', 'blocks')} with ${god(a.block.god)}`, a.block.god, `${Nm(a.by)} called on ${god(a.god)}. ${a.block.god === 'athena' && !a.block.last ? 'If the block stands, it goes on to a random other player.' : 'If the block stands, it stops there.'}`];
    if (v.phase === 'redirect') return [`Athena sends ${god(a.god)} on to ${nm(a.redirect.to)}`, a.god, 'Only another Athena can stop it now.'];
    return [`${does(a.by, 'call', 'calls')} on ${god(a.god)}`, a.god, (a.dice ? `<span class="die">${a.dice}</span>The dice lands on <b>${nm(t[0])}</b>.` : t.length ? `Against <b>${list(t.map(nm))}</b>.` : '') + (a.proven ? ' The claim was true, so it can only be blocked now.' : '') + (a.god in v.left ? `${god(a.god)}: ${v.left[a.god]} left.` : '')];
  };
  function idle(v) {
    if (!v.wait.length && !['respond', 'openCall', 'blockCall', 'redirect', 'ambush'].includes(v.phase)) return stage('<h2>One moment…</h2>');   // our move is on its way to the dealer
    if (['respond', 'openCall', 'blockCall', 'redirect', 'ambush'].includes(v.phase)) { const h = headline(v); return stage(`<div class="two">${card(h[1])}<div><h2>${h[0]}</h2><p>${h[2]}</p><p class="note">Waiting for ${v.wait.length ? list(v.wait.map(nm)) : 'the dealer'}…</p>${skipBtn(v)}</div></div>`); }
    const w = v.wait[0]; stage(`<h2>${v.phase === 'lose' ? names[w] + ' must give up a god' : v.phase === 'open' ? 'Waiting for the other claims…' : names[w] + ({ apollo: ' is looking at the deck…', throw: ' is choosing a god to throw in…', pick: ' is choosing a god to take back…' }[v.phase] || '’s turn')}</h2><p class="note">Thinking…</p>${skipBtn(v)}`);
  }
  const skipBtn = v => net ? '' : v.players[ME].out ? '<div class="btns"><button class="b alt" data-skip>Skip to the end</button></div>' : '';

  function controls(v) {
    const c = v.can, st = $('stage'), on = (sel, fn) => st.querySelectorAll(sel).forEach(b => b.addEventListener('click', () => fn(b.dataset.v)));
    const redraw = h => { const b = st.querySelector('.bar'); stage(h); if (b) st.append(b); drawn = true; };
    const tile = (id, no, tag, cls) => `<button class="tile ${cls}" data-v="${id}" ${no ? 'disabled' : ''} title="${esc(OW.card(id).text)}"><img src="${OWArt.src(id)}" data-art="${id}" alt=""><div><b>${GODS[id] ? GODS[id].n + '. ' : ''}${god(id)}</b><br><span>${OW.card(id).cost && !/^Needs/.test(no) ? '<b style="color:var(--gold);font-size:13.5px">' + obols(OW.card(id).cost) + ':</b> ' : ''}${SHORT[id]}${id in v.left ? ` (${v.left[id]} left)` : ''}</span></div><em>${no || tag}</em></button>`;
    if (v.phase === 'open') {
      redraw(`<h2>${v.open.round === 2 ? 'You tied. Claim a second god' : 'Claim a god'}</h2><p style="margin:0">The lowest number leads and uses that power first. It can be true or a bluff.</p><div class="tiles g12">${v.gods.map(id => tile(id, v.open.used === id ? 'You just claimed this' : '', v.hand.includes(id) ? 'You have this' : 'Bluff', v.hand.includes(id) ? 'have' : '')).join('')}</div>`);
      return on('.tile', id => move(ME, { claim: id }));
    }
    if (v.phase === 'turn') {
      const ids = v.gods.filter(id => !GODS[id].guard).sort((a, b) => v.hand.includes(b) - v.hand.includes(a) || GODS[a].n - GODS[b].n);
      const why = id => c.play[id].no.replace(/^Costs/, 'Needs');
      const menu = () => {
        redraw(`<h2>Your turn</h2><p class="${v.forced ? '' : 'hint'}" style="margin:0">${v.forced ? `You claimed ${god(v.forced)} to lead, so you start with that power.` : 'Call on a god, truly or as a bluff, or use a common card. ' + (v.gods.some(x => GODS[x].guard) ? list(v.gods.filter(x => GODS[x].guard).map(god)) + (v.gods.filter(x => GODS[x].guard).length > 1 ? ' are' : ' is') + ' only for blocking.' : '')}</p><div class="turn2"><section class="com"><h3>Common cards</h3><p class="note">Always yours, no bluffing</p>${Object.keys(COMMON).map(id => tile(id, why(id), '', 'common')).join('')}</section><section><h3>Call on a god</h3><div class="tiles">${ids.map(id => tile(id, why(id), v.hand.includes(id) ? 'You have this' : 'Bluff', v.hand.includes(id) ? 'have' : '')).join('')}</div></section></div>`);
        on('.tile', chosen);
      };
      const chosen = id => {
        const t = c.play[id].targets;
        if (id === 'offering') { redraw(`<h2>Which god will you swap?</h2><div class="two">${v.hand.map((h, i) => card(h, 'button', `data-v="${i}"`)).join('')}</div><div class="btns"><button class="b alt" data-back>Back</button></div>`); on('button.card', i => move(ME, { play: id, give: +i })); }
        else if (id === 'hekate' && !v.hand.includes(id)) { redraw(`<h2>Your bluff: which god would you give up?</h2><p>If nobody calls it, this god leaves the game, face down, so nobody knows it wasn’t Hekate.</p><div class="two">${v.hand.map((h, i) => card(h, 'button', `data-v="${i}"`)).join('')}</div><div class="btns"><button class="b alt" data-back>Back</button></div>`); on('button.card', i => move(ME, { play: id, give: +i })); }
        else if (t.length) { redraw(`<div class="two">${card(id)}<div><h2>${god(id)} against who?</h2><div class="btns">${t.map(i => `<button class="b" data-v="${i}">${esc(names[i])}<small>${v.players[i].cards} ${v.players[i].cards === 1 ? 'god' : 'gods'}, ${obols(v.players[i].obols)}</small></button>`).join('')}</div><div class="btns"><button class="b alt" data-back>Back</button></div></div></div>`); on('.b[data-v]', i => move(ME, { play: id, target: +i })); }
        else return move(ME, { play: id });
        on('[data-back]', menu);
      };
      return menu();
    }
    if (v.phase === 'lose') {
      const L = v.losing, why = { killed: `${Nm(L.by)} assassinated one of your gods.`, wrath: `${Nm(L.by)} called down Divine Wrath.`, wrong: 'The claim was true, so your call was wrong.', caught: 'Your bluff was caught.' }[L.why];
      redraw(`<h2>Which god will you give up?</h2><p>${L.why === 'killed' && L.by === ME ? 'Your own attack came back to you.' : why}</p><div class="two">${v.hand.map((h, i) => card(h, 'button', `data-v="${i}"`)).join('')}</div>`);
      return on('button.card', i => move(ME, { lose: +i }));
    }
    if (v.phase === 'throw') {
      redraw(`<h2>Which god will you throw into the whirlpool?</h2><p>One random god from every other player goes in too. Then you choose one to take back.</p><div class="two">${v.hand.map((h, i) => card(h, 'button', `data-v="${i}"`)).join('')}</div>`);
      return on('button.card', i => move(ME, { give: +i }));
    }
    if (v.phase === 'pick') {
      redraw(`<h2>Take one god back</h2><p>You threw in ${god(c.pool[c.mine])}. The gods you leave are dealt out to the others at random.</p><div class="two pool">${c.pool.map((h, i) => card(h, 'button', `data-v="${i}"`)).join('')}</div>`);
      return on('button.card', i => move(ME, { take: +i }));
    }
    if (v.phase === 'apollo') {
      const first = () => {
        redraw(`<h2>The top two cards of the deck</h2><p>Choose one to take, or keep the gods you have.</p><div class="two">${c.top.map((h, i) => card(h, 'button', `data-v="${i}"`)).join('')}<button class="b alt" data-keep>Keep my gods</button></div>`);
        on('[data-keep]', () => move(ME, { take: -1 }));
        on('button.card', t => { redraw(`<h2>Swap it for which of yours?</h2><div class="two">${v.hand.map((h, i) => card(h, 'button', `data-v="${i}"`)).join('')}</div><div class="btns"><button class="b alt" data-back>Back</button></div>`); on('button.card', i => move(ME, { take: +t, give: +i })); on('[data-back]', first); });
      };
      return first();
    }
    if (v.phase === 'ambush') {
      const h = headline(v), n = v.act.stolen, have = v.hand.includes('artemis');
      redraw(`<div class="two">${card('artemis')}<div class="ans"><h2>${h[0]}</h2><p style="font-size:19px">${h[2]}</p><div class="btns"><button class="b ${have ? '' : 'fake'}" data-block>${have ? 'Have' : 'Bluff'} Artemis<small>${have ? `snatch ${obols(n)}, no risk` : `snatch ${obols(n)}, caught: ${v.players[ME].cards === 1 ? 'you are out' : 'lose 1 god'}`}</small></button><button class="b alt" data-pass>Let it go</button></div></div></div>`);
      on('[data-pass]', () => move(ME, { a: 'pass' })); return on('[data-block]', () => move(ME, { a: 'block', god: 'artemis' }));
    }
    // One step: every answer is its own button, with what it could cost you.
    const h = headline(v), a = v.act, me = v.players[ME], block = (c.block || []).slice().sort((x, y) => v.hand.includes(y) - v.hand.includes(x));
    const deadly = (block.length || c.poor) && GODS[a.god].kill, lose = n => n >= me.cards ? 'you are out' : `lose ${n} ${n === 1 ? 'god' : 'gods'}`;
    const cost = !block.length && !c.poor ? '' : deadly ? lose(1) : { hera: 'lose 1 obol', aphrodite: 'lose ' + obols(Math.min(2, me.obols)), artemis: 'lose ' + obols(Math.min(3, me.obols)), hermes: 'miss your next turn' + (me.obols ? ', lose 1 obol' : ''), dionysus: 'swap a card, lose 1 obol' }[a.god];
    const only = v.phase === 'openCall' ? 'Nobody has been attacked yet, so there is nothing to block.' : v.phase === 'respond' && !block.length && !c.poor ? (a.targets.length ? `Only ${list(a.targets.map(nm))} can block this.` : 'This hits nobody, so it can’t be blocked.') : '';
    redraw(`<div class="two">${card(h[1])}<div class="ans"><h2>${h[0]}</h2><p style="font-size:19px">${h[2]}</p><div class="btns">${block.map(b => v.hand.includes(b) ? `<button class="b" data-block data-v="${b}">Have ${god(b)}<small>${b === 'athena' ? 'block it for 2 obols' : 'block it, no risk'}</small></button>` : `<button class="b fake" data-block data-v="${b}">Bluff ${god(b)}<small>${b === 'athena' ? '2 obols, or if caught: ' : 'caught: '}${lose(deadly ? 2 : 1)}</small></button>`).join('')}${c.poor ? `<button class="b ${v.hand.includes('athena') ? '' : 'fake'}" disabled>${v.hand.includes('athena') ? 'Have' : 'Bluff'} Athena<small>needs 2 obols, you have ${me.obols}</small></button>` : ''}<button class="b alt" data-pass>Accept${cost ? `<small>${cost}</small>` : ''}</button>${(c.call || []).map(q => `<button class="b red" data-call data-v="${q}">Call bluff<small>${c.call.length > 1 ? esc(names[q]) + ', ' : ''}wrong: ${lose(deadly ? 2 : 1)}</small></button>`).join('')}</div>${only ? `<p class="note" style="margin-top:12px">${only}</p>` : ''}</div></div>`);
    on('[data-pass]', () => move(ME, { a: 'pass' })); on('[data-call]', q => move(ME, { a: 'call', on: +q })); on('[data-block]', b => move(ME, { a: 'block', god: b }));
  }

  function finish(v) {
    clearAll(); bubbles = {}; drawTable();
    if (net && win === 'over' + net.p.game + '-' + net.p.again) return;   // already on the screen
    const told = win.startsWith('over' + (net ? net.p.game : '')); win = net ? 'over' + net.p.game + '-' + net.p.again : 'over';
    const order = v.players.map((p, i) => i).sort((a, b) => v.players[a].place - v.players[b].place);
    if (!told || !net) log(`<b>${does(v.winner, 'win', 'wins')}!</b>`);
    stage(`<h2>${v.winner === ME ? 'You win. Olympus is yours!' : names[v.winner] + ' wins'}</h2><p>Now it can be told:</p><ol class="rank">${order.map((i, k) => `<li><b>${k + 1}. ${Nm(i)}</b> told ${v.lies[i]} ${v.lies[i] === 1 ? 'lie' : 'lies'} and ${i === ME ? 'were' : 'was'} ${v.players[i].caught ? 'caught ' + (v.players[i].caught === 1 ? 'once' : v.players[i].caught + ' times') : 'never caught'}</li>`).join('')}</ol><div class="btns">${net ? net.again === net.p.game ? '<p class="note">Waiting for the others at your table, or for your teacher to deal.</p>' : '<button class="b" data-again>Play again</button>' : '<button class="b" data-again>Play again</button><button class="b alt" data-table>Change the table</button>'}</div>`);
  }
  $('stage').addEventListener('click', e => {
    if (net && e.target.closest('[data-again]')) { net.again = net.p.game; net.send({ n: number(), again: 1 }); win = ''; return ask(); }
    if (e.target.closest('[data-again]')) { const o = set(); if (dealt === table3()) start(names.length, g.s.opt); else start(o.players, { obols: o.obols, hand: o.hand, out: o.out }); }   // the same table again, unless the settings have changed since
    if (e.target.closest('[data-table]')) setup(true);
    if (e.target.closest('[data-skip]')) {
      clearAll(); queue = []; let n = 0;
      while (g.s.phase !== 'over' && n++ < 20000) { const p = g.waiting()[0]; if (!g.act(p, AI.decide(g.view(p), names[p]))) g.act(p, g.auto(p)); }
      g.take().forEach(x => { if (x.to === undefined && ['lost', 'out'].includes(x.e)) tell(x); });
      ask();
    }
  });

  /* ---------- a class game: the dealer is the teacher's computer ---------- */
  const number = () => net.n = Math.max(net.n, net.p.ack) + 1;   // every message to the dealer has a higher number than the last
  const far = {   // stands in for the game when the rules are running somewhere else
    view() { const v = net.p.v, s = net.sent; return s && s.game === net.p.game && s.q === v.q && s.n > net.p.ack ? Object.assign({}, v, { wait: v.wait.filter(p => p !== ME), can: undefined }) : v; },   // our answer is on its way, so don't ask again
    act(p, m) { if (p !== ME || held || !far.view().wait.includes(ME)) return false; const x = { n: number(), game: net.p.game, q: net.p.v.q }; net.sent = x; net.send(Object.assign({}, x, m === 'auto' ? { auto: 1 } : { m })); return true; },
    take: () => [], waiting: () => far.view().wait, auto: () => 'auto'
  };
  // p: what the dealer sent. events: [number, event] for everything that may be new.
  function fromDealer(p, events, send) {
    const first = !net; if (first) net = { n: 0, seen: 0, game: 0 };
    net.send = send; const news = p.game !== net.game; net.p = p; ME = p.me; names = p.names; g = far;
    if (news) { net.game = p.game; net.sent = null; net.seen = first ? p.last : 0; begin(); }
    const fresh = events.filter(([n]) => n > net.seen).sort((a, b) => a[0] - b[0]), missed = p.last - net.seen > 60;   // the dealer only keeps the last 60
    net.seen = Math.max(net.seen, p.last);
    if (missed) { clearAll(); queue = []; busy = false; win = ''; fresh.forEach(([, e]) => { if (e.to === undefined) tell(e); }); } else queue.push(...fresh.map(x => x[1]));
    if (!busy) pump();
  }
  function hold(yes) { held = !!yes; }
  function leave() { clearAll(); run++; net = null; ME = 0; held = false; g = null; queue = []; setup(); }

  /* ---------- starting ---------- */
  function begin() { clearAll(); run++; queue = []; bubbles = {}; win = ''; busy = false; watching = false; const v = g.view(ME); table = v.players; hand = v.hand; $('log').innerHTML = ''; $('setup').hidden = true; $('game').hidden = false; }
  const table3 = () => { const o = set(); return [o.players, o.obols, o.hand, o.out].join('|'); }; let dealt = '', redoSetup = () => {};
  function start(n, opt) {
    dealt = table3();
    names = ['You'].concat(AI.names.slice().sort(() => Math.random() - .5).slice(0, n - 1));
    g = OW.create(names, undefined, opt); g.take(); begin(); ask();
  }
  // The first screen: join the class (class.js), with a smaller button to play alone. How many players, and the rest, show only after that.
  function setup(alone) {
    clearAll(); run++; alone = alone === true || !window.OW_FIRE || location.hash === '#solo'; document.body.classList.toggle('alone', alone);
    if (!alone) { $('game').hidden = true; $('setup').hidden = false; redoSetup = () => {}; $('setup').innerHTML = '<button class="b alt" id="solo">Practise on your own against the computer</button>'; $('solo').addEventListener('click', () => setup(true)); return; }
    $('game').hidden = true; $('setup').hidden = false;
    let n = set().players, saved = null; try { saved = JSON.parse(localStorage.getItem(SAVE)); } catch (e) { /* nothing saved */ }
    $('setup').innerHTML = `${window.OW_FIRE ? '<button class="b alt back" id="tojoin">Back to joining a game</button>' : ''}<h2>Bluff, block and outlast the gods</h2><p><span id="each"></span> Claim any god’s power, whether you have them or not. Lose them all and you are out. The last player with a god wins.</p>
      <h3>How many at the table?</h3><div class="pick" id="n">${[3, 4, 5, 6].map(k => `<button data-n="${k}" aria-pressed="${k === n}">${k} players</button>`).join('')}</div>
      <h3>Who you might meet</h3><ul>${AI.names.map(x => `<li><b>${x}.</b> ${AI.WHO[x].about}</li>`).join('')}</ul>
      <p id="left"></p>
      <div class="row"><button class="b" id="go">Deal the cards</button>${saved ? '<button class="b alt" id="carry">Carry on with your last game</button>' : ''}</div>`;
    const left = () => { const o = set().out, c = OW.copies(IDS.length - o.length, n, set().hand); $('each').textContent = `You each hold ${num(set().hand)} secret gods.`; $('left').innerHTML = o.length ? `<b>Left out:</b> ${list(o.map(god))}.${c > 2 ? ` With ${n} players there are ${num(c)} of each god, so there are enough to deal.` : ''} Change this in <b>Settings</b>.` : ''; }; left(); redoSetup = left;
    $('n').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; n = +b.dataset.n; $('n').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); left(); });
    if ($('tojoin')) $('tojoin').addEventListener('click', () => { if (location.hash) history.replaceState(null, '', location.pathname); setup(); });
    $('go').addEventListener('click', () => start(n, { obols: set().obols, hand: set().hand, out: set().out }));
    if (saved) $('carry').addEventListener('click', () => { try { names = saved.names; g = OW.load(saved.s); dealt = table3(); begin(); ask(); } catch (e) { localStorage.removeItem(SAVE); setup(true); } });
  }
  // The gods in the game on the table, or in the next one if no game is open.
  const num = n => ['', '', 'two', 'three', 'four', 'five', 'six'][n] || n;
  const on = () => g && !$('game').hidden, inPlay = () => { const o = set(), now = on(), gods = now ? g.view(ME).gods : IDS.filter(x => !o.out.includes(x)); return { gods, out: IDS.filter(x => !gods.includes(x)), copies: now ? g.view(ME).copies : OW.copies(gods.length, o.players, o.hand) }; };
  const show = h => { $('dlg-in').innerHTML = h; $('dlg').showModal(); $('dlg').scrollTop = 0; };
  $('dlg-x').addEventListener('click', () => $('dlg').close());
  $('b-new').addEventListener('click', () => setup(true));
  $('b-settings').addEventListener('click', () => {   // a change to the timer counts from the question on the screen now
    show('<h2>Settings</h2><p>Saved on this computer.</p>');
    OWSettings.form($('dlg-in'), 'b alt', () => { if (!$('setup').hidden) redoSetup(); if (g && !$('game').hidden && drawn && g.waiting().includes(ME) && !busy) { const b = document.querySelector('.bar'); if (b) b.remove(); startClock(g.view(ME)); } });
  });
  $('b-rules').addEventListener('click', () => show(`<h2>How to play</h2><ul>
    <li><b>Start.</b> Everyone gets ${num(on() && !net ? g.s.opt.hand || 3 : set().hand)} secret gods and ${obols(set().obols)}. You all claim a god, true or not, and the lowest number leads with that power.</li>
    <li><b>Your turn.</b> Call on any god, truly or as a bluff, or use a common card.</li>
    <li><b>Everyone else.</b> Accept it, or shout “Bluff!” The first to shout counts. If it is aimed at you, you can also block, with a god you have or as a bluff.</li>
    <li><b>Blocking.</b> A god is blocked by the same god. Athena also blocks Zeus and Ares, and Hephaestus blocks anything that loses you obols. You can bluff a block, and anyone can call that bluff.</li>
    <li><b>Face-off.</b> If the claim was a lie, the liar loses a god and nothing else happens. If it was true, the person who called it loses a god and the power still works.</li>
    <li><b>A bluffed block that gets caught</b> costs you a god, and then the power hits you as well. Against Zeus or Ares that is two gods. Wrongly calling the bluff when they attack you costs two as well.</li>
    <li><b>Used gods are swapped.</b> When you really use a god, for a power or a block, the card goes back into the deck and you draw a new one. If you were bluffing and nobody calls it, your cards stay the same. Nobody else is told which it was, so watch out for anyone claiming the same god twice in a row.</li>
    <li><b>Hermes</b> steals 1 obol and makes that player miss a turn. Hephaestus can block him too.</li>
    <li><b>Artemis</b> destroys 3 of a player’s obols on your turn. She can also ambush. When anybody steals obols, with Hera, Hermes, Dionysus or Aphrodite, any other player can claim Artemis and snatch them all. The first to claim her gets the chance. It can be a bluff, and anyone can call it.</li>
    <li><b>Athena</b> costs 2 obols each time. She sends the attack to a random other player, even the attacker. Only another Athena can stop it then.</li>
    <li><b>Hades</b> costs 2 obols, and each Hades card works once. Then that card leaves the game for good and its player draws a new one. A bluff that nobody calls uses one up too. When they are all gone, nobody can call on him.</li>
    <li><b>Poseidon</b> pulls one god from every player into his whirlpool. The player who called him chooses which of their own goes in, and everyone else’s is random. Then that player takes one back, and the rest are dealt out at random.</li>
    <li><b>Hekate</b> is free, but you give her up, face down, and three random players each lose a random god. If you were bluffing and nobody calls it, you give up another god instead, and nobody knows. You can’t use her with your last god.</li>
    <li><b>Pandora</b> puts everyone’s gods into the box and deals them out again. You all keep the same number of gods. Like Hades, each Pandora card works once and then leaves the game.</li>
    <li><b>Divine Wrath</b> costs 5 obols and nothing can stop it.</li>
    <li><b>Counting helps.</b> There are only ${num(inPlay().copies)} of each god, and fallen gods stay face up.</li>
    <li><b>Out of time?</b> You collect 1 obol on your turn, or accept when you are answering.</li></ul>`));
  IDS.concat(Object.keys(COMMON), 'back').forEach(id => { new Image().src = `img/${id}.webp`; });   // so no card ever appears without its picture
  setup();
  window.OWScreen = { get game() { return g; }, get me() { return ME; }, show: fromDealer, hold, leave, get far() { return !!net; } };   // game and me are for the tests
})();
