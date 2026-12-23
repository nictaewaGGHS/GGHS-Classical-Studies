/* Olympian Wars: the rules, and nothing about the screen.
   One game is a plain object (g.s) that can be saved as JSON and loaded again, so the same file can run
   one player against the computer now and be the "dealer" for a whole class later.
     const g = OW.create(['Nic', 'Ajax', 'Odysseus']);
     g.waiting()        who the game is waiting for
     g.view(p)          everything player p is allowed to know, and nothing more
     g.act(p, move)     make a move (false if it is not allowed)
     g.auto(p)          the move made for a player who runs out of time
     g.take()           what has happened since the last call, to show on screen (an event with "to" is for that player only)
   Moves: opening {claim}   your turn {play, target, give} (give: the god to swap, or the god to give up if a bluffed Hekate is not called)   answering {a:'pass'} {a:'block', god} {a:'call', on}   (an ambush is {a:'block', god:'artemis'} too)
          giving up a god {lose: position}   Apollo {take, give} or {take: -1}   Poseidon {give}, then {take: position in the whirlpool} */
(root => {
  const GODS = {
    zeus: { n: 1, name: 'Zeus', title: 'God of thunder', power: 'Thunder strike', cost: 3, text: 'Pay 3 obols and assassinate a god.', aim: 1, kill: 1 },
    hera: { n: 2, name: 'Hera', title: 'Goddess of marriage', power: 'Wedding gift', text: 'Three random players each pay you 1 obol.', coins: 1 },
    poseidon: { n: 3, name: 'Poseidon', title: 'God of the sea', power: 'Whirlpool', text: 'Throw in a god, with a random one from each player. Take one back.' },
    hades: { n: 4, name: 'Hades', title: 'God of the underworld', power: 'Katabasis', cost: 2, text: 'Pay 2 obols to swap a fallen god for a new one. This Hades then leaves the game.' },
    apollo: { n: 5, name: 'Apollo', title: 'God of prophecy', power: 'Consult the oracle', text: 'Look at the top two cards of the deck. You may swap one.' },
    athena: { n: 6, name: 'Athena', title: 'Goddess of wisdom', power: 'Strategic planning', cost: 2, text: 'Block only: pay 2 obols to send Zeus or Ares on to a random other player.', guard: 1 },
    hermes: { n: 7, name: 'Hermes', title: 'God of thieves', power: 'Divine courier', text: 'Steal 1 obol from a player. They also miss their next turn.', aim: 1, coins: 1 },
    dionysus: { n: 8, name: 'Dionysus', title: 'God of wine', power: 'Bacchanalia', text: 'Swap one random card with another player and take 1 obol from them.', aim: 1, coins: 1 },
    ares: { n: 9, name: 'Ares', title: 'God of war', power: 'To battle!', cost: 1, text: 'Pay 1 obol. Roll the dice, count from your right, assassinate a god.', kill: 1 },
    demeter: { n: 10, name: 'Demeter', title: 'Goddess of agriculture', power: 'Harvest festival', text: 'Take 3 obols.' },
    hephaestus: { n: 11, name: 'Hephaestus', title: 'God of the forge', power: 'Achilles’ shield', text: 'Block only: defend yourself from any action that loses you obols.', guard: 1 },
    artemis: { n: 12, name: 'Artemis', title: 'Goddess of the hunt', power: 'The hunt', text: 'Destroy 3 of a player’s obols. Or ambush: snatch stolen obols.', aim: 1, coins: 1 },
    aphrodite: { n: 13, name: 'Aphrodite', title: 'Goddess of love', power: 'Cupid’s arrow', text: 'Take 2 obols from one player.', aim: 1, coins: 1 },
    hekate: { n: 14, name: 'Hekate', title: 'Goddess of magic', power: 'Dark Bargain', text: 'Sacrifice Hekate. Three random players each lose a random god.' },
    pandora: { n: 15, name: 'Pandora', title: 'The first woman', power: 'Pandora’s Box', text: 'All hands go into the box and are dealt out again. Then Pandora leaves.' }
  };
  const COMMON = {
    sacrifice: { name: 'Receive Sacrifice', text: 'Collect 1 obol.' },
    offering: { name: 'A Lavish Offering', text: 'Swap one of your gods with the top card of the deck.' },
    wrath: { name: 'Divine Wrath', cost: 5, text: 'Pay 5 obols and destroy a god. This cannot be blocked.', aim: 1 }
  };
  const IDS = Object.keys(GODS), START = 4, HAND = 3, LEAST = 7;   // LEAST: fewest gods a game can be played with
  const LEAVE = ['hades', 'pandora', 'hekate'];
  const ONCE = ['hades', 'pandora'];   // each of these cards works once and then leaves the game
  const STEAL = ['hera', 'aphrodite', 'dionysus', 'hermes'];   // powers that take obols from somebody, so Artemis can ambush them
  const card = id => GODS[id] || COMMON[id];
  // Which gods can answer this one: the same god, plus the two defenders.
  const blockers = god => [god].concat(GODS[god].kill ? ['athena'] : [], GODS[god].coins ? ['hephaestus'] : []);

  // Two of each god, or more when there would not be enough to deal and still leave a deck after every Hades and Pandora has gone.
  const copies = (gods, players, hand) => Math.max(2, Math.ceil((players * (hand || HAND) + 2) / (gods - ONCE.length)));

  function make(s) {
    if (!s.gods) { s.gods = IDS.filter(g => g !== 'artemis'); s.copies = 2; }   // a game saved before Artemis was added
    if (!s.left) { s.left = {}; ONCE.forEach(g => { s.left[g] = !s.gods.includes(g) ? 0 : g === 'hades' && s.hades !== undefined ? s.hades : s.copies; }); }   // how many more times each can be used, by anyone
    const guards = god => blockers(god).filter(g => s.gods.includes(g));
    const blocks = (p, god) => guards(god).filter(g => g !== 'athena' || P[p].obols >= GODS.athena.cost);   // Athena is the only block that costs anything
    let out = [];
    const P = s.players;
    const rnd = () => { let t = s.seed = (s.seed + 0x6D2B79F5) | 0; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const int = n => Math.floor(rnd() * n), pick = a => a[int(a.length)];
    const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = int(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const draw = () => s.deck.shift() || pick(s.gods);   // the deck should never run out, but a game must not stop if it does
    /* Each Hades and each Pandora works once and then leaves the game. After a true claim it is the player's own card. After a bluff that
       nobody called, one leaves the deck, or else somebody's hand. Only the player whose card changes is told, and the deck
       ends up the same size either way, so the table can't tell a true claim from a bluff. */
    const live = god => s.deck.includes(god) || P.some(x => x.hand.includes(god));
    function usedUp(god, by) {   // returns whose hand changed
      const swaps = []; s.left[god]--; leaves(god, by, swaps);
      if (!s.left[god]) { for (let n = 9; n && live(god); n--) leaves(god, by, swaps); s.gods = s.gods.filter(g => g !== god); P.forEach(x => { x.claims = x.claims.filter(g => g !== god); }); }
      return swaps;
    }
    function leaves(god, by, swaps) {
      const i = s.deck.indexOf(god), who = P[by].hand.includes(god) ? by : i >= 0 ? -1 : P.findIndex(x => x.hand.includes(god));
      if (who < 0) { if (i >= 0) s.deck.splice(i, 1); return; }
      const h = P[who].hand; const got = draw(); h[h.indexOf(god)] = got; P[who].shown = P[who].shown.filter(g => g !== god); swaps.push({ to: who, got, mine: who === by });
    }
    // every event carries the table as everyone could see it at that moment, so the screen can show things in order
    const table = () => P.map(x => ({ name: x.name, cards: x.hand.length, down: x.down.slice(), obols: x.obols, skip: !!x.skip, out: !!x.out, shown: x.shown.slice(), claims: x.claims.slice(), uses: x.uses || 0, used: Object.assign({}, x.used), caught: x.caught || 0, proved: x.proved || 0, place: x.place }));
    const say = (e, d) => out.push(Object.assign({ e, table: table() }, d));
    const alive = () => P.map((_, i) => i).filter(i => !P[i].out);
    const others = p => alive().filter(i => i !== p);
    const changed = p => { P[p].shown = []; P[p].claims = []; P[p].used = {}; };
    /* A god really used, for a power or a block, goes back into the deck and is replaced. After a bluff that nobody called, nothing
       changes. Only the player is told, either way, so the table can't tell. "used" and "uses" are what everybody saw, true or not.
       Hades, Pandora and Hekate have their own ways of leaving. */
    function renew(p, god) {
      const me = P[p]; if (me.out || LEAVE.includes(god)) return;
      me.uses = (me.uses || 0) + 1; me.used = me.used || {}; me.used[god] = me.uses; me.claims = me.claims.filter(g => g !== god); me.shown = me.shown.filter(g => g !== god);
      const i = me.hand.indexOf(god); if (i < 0) return say('kept', { to: p, god });
      const got = draw(); me.hand[i] = got; s.deck.push(god); shuffle(s.deck); say('renewed', { to: p, gave: god, got });
    }   // the table can no longer be sure what p holds
    const claimed = (p, g) => { if (!P[p].hand.includes(g)) P[p].lies = (P[p].lies || 0) + 1; if (!P[p].claims.includes(g)) P[p].claims.push(g); };
    const wait = (phase, who) => { s.phase = phase; s.wait = who; };

    if (!s.phase) {   // deal
      s.deck = shuffle(s.gods.flatMap(g => Array(s.copies).fill(g)));
      P.forEach(p => { p.hand = s.deck.splice(0, s.opt.hand || HAND); });
      s.open = { round: 1, claims: {}, used: {} };
      wait('open', alive());
    }

    function playable(p, id) {   // '' if allowed, or the reason it is not
      const c = card(id), me = P[p];
      if (!c || (GODS[id] && !s.gods.includes(id))) return 'No such card';
      if (c.guard) return 'Only for blocking';
      if ((c.cost || 0) > me.obols) return `Costs ${c.cost} obols`;
      if (id === 'hades' && !me.down.length) return 'None of your gods have fallen';
      if (id === 'hekate' && me.hand.length < 2) return 'Not with your last god';
      if (['hera', 'artemis', 'aphrodite'].includes(id) && !others(p).some(i => P[i].obols)) return 'Nobody has any obols';
      return '';
    }
    const targets = (p, id) => !card(id).aim ? [] : others(p).filter(i => !['artemis', 'aphrodite'].includes(id) || P[i].obols);

    /* The opening: everyone claims a god at once and the lowest number leads. */
    function leaders() {
      const o = s.open, ids = Object.keys(o.claims).map(Number).filter(i => !P[i].out);
      const low = Math.min(...ids.map(i => GODS[o.claims[i]].n));
      return ids.filter(i => GODS[o.claims[i]].n === low);
    }
    function openWindow() {
      const o = s.open;
      if (!Object.keys(o.claims).some(i => !P[i].out)) { say('openAgain'); o.claims = {}; o.used = {}; o.round = 1; return wait('open', alive()); }
      o.lead = leaders(); o.passed = [];
      say('leads', { who: o.lead, god: o.claims[o.lead[0]], tie: o.lead.length > 1 });
      wait('openCall', alive().filter(i => o.lead.some(l => l !== i)));
    }
    function openDone() {
      const o = s.open;
      if (o.lead.length === 1) return start(o.lead[0]);
      if (o.round === 1) {
        o.round = 2; o.lead.forEach(i => { o.used[i] = o.claims[i]; }); o.claims = {};
        say('tie', { who: o.lead }); return wait('open', o.lead.slice());
      }
      const w = pick(o.lead); say('tieBroken', { p: w }); start(w);
    }
    function start(p) { s.forced = s.open.claims[p]; s.open = null; s.turn = p; s.count = 1; say('starts', { p, god: s.forced }); if (playable(p, s.forced)) s.forced = null; s.todo = []; wait('turn', [p]); say('turn', { p }); }

    function endTurn() {
      s.act = null; s.forced = null;
      let p = s.turn;
      for (let i = 0; i < P.length * 2 + 1; i++) {
        p = (p + 1) % P.length;
        if (P[p].out) continue;
        if (P[p].skip) { P[p].skip = false; say('missed', { p }); continue; }
        break;
      }
      s.turn = p; s.count++; wait('turn', [p]); say('turn', { p });
    }

    function faceoff(p, god, by, open) {
      const has = P[p].hand.includes(god);
      say('faceoff', { p, god, by, has });
      if (has) { P[p].proved = (P[p].proved || 0) + 1; if (!P[p].shown.includes(god)) P[p].shown.push(god); }
      else P[p].claims = P[p].claims.filter(x => x !== god);
      P[has ? by : p].wrong = (P[has ? by : p].wrong || 0) + 1;
      if (!has) P[p].caught = (P[p].caught || 0) + 1;
      return has;
    }

    /* Each step below either finishes at once or sets who the game waits for. */
    function run() {
      while (s.phase !== 'over' && !s.wait.length) {
        const t = s.todo.shift();
        if (!t) { endTurn(); return; }
        step(t);
      }
    }
    function step(t) {
      const a = s.act;
      if (t.t === 'lose') {
        if (P[t.p].out) return;
        s.losing = { why: t.why, by: t.by };
        if (P[t.p].hand.length === 1) return drop(t.p, 0);
        wait('lose', [t.p]);
      } else if (t.t === 'random') { if (!P[t.p].out) { s.losing = { why: 'bargain', by: a.by }; drop(t.p, int(P[t.p].hand.length)); }
      } else if (t.t === 'openNext') { openWindow(); }
      else if (t.t === 'openWon') { start(t.p); }
      else if (t.t === 'ambush') { if (a.stolen && !P[a.by].out && s.gods.includes('artemis')) wait('ambush', others(a.by)); }   // anyone but the thief may claim Artemis and snatch the lot; the first to speak gets the chance
      else if (t.t === 'proved') {   // the claim was true, so anyone it hits who has not answered yet can still block
        a.proven = true;
        const w = a.targets.filter(i => !P[i].out && !a.answers[i]);
        if (w.length) wait('respond', w); else resolve();
      } else if (t.t === 'hit') { hit(t.p); }
      else if (t.t === 'block') {
        if (P[t.p].out) return;
        a.block = { p: t.p, god: t.god, last: t.last, amb: t.amb, passed: [] };
        say('blocks', { p: t.p, god: t.god, last: t.last, amb: t.amb, by: a.by }); claimed(t.p, t.god);
        wait('blockCall', others(t.p));
      } else if (t.t === 'stands') {
        a.block = null;
        if (t.god === 'athena') { const n = Math.min(P[t.p].obols, GODS.athena.cost); P[t.p].obols -= n; say('pays', { p: t.p, n }); }   // a lie that is caught costs no obols
        renew(t.p, t.god);
        if (t.amb) { const n = Math.min(P[a.by].obols, a.stolen); P[a.by].obols -= n; P[t.p].obols += n; return say('ambushed', { p: t.p, by: a.by, n }); }
        if (t.god === 'athena' && !t.last) {
          const v = pick(others(t.p)); a.redirect = { from: t.p, to: v };
          say('redirect', { from: t.p, to: v, god: a.god });
          wait('redirect', [v]);
        } else say('blocked', { p: t.p, god: t.god });
      } else if (t.t === 'self') {
        if (P[a.by].out) return;
        if (a.god === 'demeter') { P[a.by].obols += 3; say('gain', { p: a.by, n: 3 }); }
        if (a.god === 'hekate') {   // the god given up goes face down, so nobody learns whether it was really Hekate
          const me = P[a.by], who = shuffle(others(a.by)).slice(0, 3);
          s.gone = (s.gone || []).concat(me.hand.splice(me.hand.indexOf(a.give), 1)); me.given = (me.given || 0) + 1; changed(a.by);
          say('bargain', { p: a.by, who }); say('gaveUp', { to: a.by, god: a.give });
          s.todo.unshift(...who.map(p => ({ t: 'random', p })));
        }
        if (a.god === 'pandora') {
          usedUp('pandora', a.by);
          const box = shuffle(alive().flatMap(i => P[i].hand)); alive().forEach(i => { P[i].hand = box.splice(0, P[i].hand.length); changed(i); });
          say('box', { p: a.by, left: s.left.pandora });
        }
        if (a.god === 'hades') {
          const me = P[a.by], back = me.down.pop(); if (!back) return;
          if (s.gods.includes(back)) s.deck.push(back); // a Pandora whose uses have run out stays away
          shuffle(s.deck); const swaps = usedUp('hades', a.by);
          const got = draw(); me.hand.push(got); me.claims = [];
          say('risen', { p: a.by, god: back, away: !s.gods.includes(back), left: s.left.hades }); swaps.forEach(x => say('hadesLeft', x)); say('drew', { p: a.by, god: got, to: a.by });
        }
        if (a.god === 'poseidon') { say('stirs', { p: a.by }); wait('throw', [a.by]); }
        if (a.god === 'apollo') { say('looks', { p: a.by }); wait('apollo', [a.by]); }
      }
    }
    function resolve() {
      const a = s.act, c = GODS[a.god];
      if (c.cost) { P[a.by].obols -= c.cost; say('pays', { p: a.by, n: c.cost }); }
      renew(a.by, a.god);
      s.todo = a.targets.length
        ? a.targets.map(i => a.answers[i] && a.answers[i].a === 'block' ? { t: 'block', p: i, god: a.answers[i].god } : { t: 'hit', p: i })
        : [{ t: 'self' }];
      if (STEAL.includes(a.god)) s.todo.push({ t: 'ambush' });
    }
    function hit(p) {
      const a = s.act, me = P[a.by], you = P[p];
      if (you.out) return;
      if (GODS[a.god].kill) return s.todo.unshift({ t: 'lose', p, why: 'killed', by: a.by });
      if (a.god === 'hermes') { you.skip = true; const n = me.out ? 0 : Math.min(1, you.obols); you.obols -= n; me.obols += n; a.stolen = (a.stolen || 0) + n; if (n) say('paid', { p, by: a.by, n }); return say('skip', { p, by: a.by }); }
      if (a.god === 'artemis') { const n = Math.min(3, you.obols); you.obols -= n; say('destroyed', { p, n, god: a.god }); return; }   // back to the bank, nobody gets them
      if (me.out) return;
      const n = Math.min(you.obols, a.god === 'aphrodite' ? 2 : 1);
      you.obols -= n; me.obols += n; a.stolen = (a.stolen || 0) + n; say('paid', { p, by: a.by, n });
      if (a.god === 'dionysus') {
        const i = int(me.hand.length), j = int(you.hand.length), gave = me.hand[i], got = you.hand[j];
        me.hand[i] = got; you.hand[j] = gave; changed(a.by); changed(p);
        say('swapped', { p, by: a.by });
        say('swapGot', { to: a.by, gave, got }); say('swapGot', { to: p, gave: got, got: gave });
      }
    }
    function drop(p, i) {
      const me = P[p], god = me.hand.splice(i, 1)[0];
      me.down.push(god); me.shown = me.shown.filter(g => g !== god); me.claims = me.claims.filter(g => g !== god);
      say('lost', { p, god, why: s.losing.why, by: s.losing.by }); s.losing = null; s.wait = [];
      if (!me.hand.length) { me.out = true; me.obols = 0; me.place = alive().length + 1; say('out', { p }); }
      const a = alive();
      if (a.length === 1) { s.winner = a[0]; P[a[0]].place = 1; wait('over', []); say('won', { p: a[0] }); }
    }

    function act(p, m) {
      if (!s.wait.includes(p) || !m) return false;
      const a = s.act, done = () => { s.wait = s.wait.filter(i => i !== p); };
      const callOk = m.a === 'call';
      switch (s.phase) {
        case 'open': {
          if (!s.gods.includes(m.claim) || s.open.used[p] === m.claim) return false;
          s.open.claims[p] = m.claim; done(); say('ready', { p });
          if (!s.wait.length) { Object.keys(s.open.claims).forEach(i => claimed(+i, s.open.claims[i])); say('claims', { claims: Object.assign({}, s.open.claims) }); openWindow(); }
          return true;
        }
        case 'openCall': {
          const o = s.open;
          if (callOk) {
            const on = m.on === undefined && o.lead.length === 1 ? o.lead[0] : m.on;
            if (!o.lead.includes(on) || on === p) return false;
            const has = faceoff(on, o.claims[on], p);
            s.wait = [];
            if (has) s.todo = [{ t: 'lose', p, why: 'wrong', by: on }, { t: 'openWon', p: on }];
            else { delete o.claims[on]; s.todo = [{ t: 'lose', p: on, why: 'caught', by: p }, { t: 'openNext' }]; }
            run(); return true;
          }
          if (m.a !== 'pass') return false;
          done(); say('passes', { p }); if (!s.wait.length) openDone(); return true;
        }
        case 'turn': {
          const id = m.play, c = card(id);
          if (!c || playable(p, id) || (s.forced && id !== s.forced)) return false;
          if (c.aim && !targets(p, id).includes(m.target)) return false;
          if ((id === 'offering' || (id === 'hekate' && !P[p].hand.includes('hekate'))) && !P[p].hand[m.give]) return false;
          s.wait = []; s.forced = null;
          if (COMMON[id]) {
            s.act = { by: p, god: id, targets: c.aim ? [m.target] : [], common: true };
            if (id === 'sacrifice') P[p].obols++;
            if (id === 'wrath') P[p].obols -= c.cost;
            say('common', { p, id, target: m.target });
            if (id === 'offering') { const got = s.deck.shift(); s.deck.push(P[p].hand[m.give]); say('drew', { p, god: got, to: p }); P[p].hand[m.give] = got; changed(p); }
            if (id === 'wrath') { s.todo = [{ t: 'lose', p: m.target, why: 'wrath', by: p }]; }
            run(); return true;
          }
          let t = c.aim ? [m.target] : [], dice;
          if (id === 'hera') t = shuffle(others(p).filter(i => P[i].obols)).slice(0, 3);
          if (id === 'ares') {   // count to the right (the seat before yours) round the living players; roll again if it lands on you
            const ring = []; for (let i = 1; i <= P.length; i++) { const q = (p - i + P.length) % P.length; if (!P[q].out) ring.push(q); }
            do { dice = int(6) + 1; } while (ring[(dice - 1) % ring.length] === p);
            t = [ring[(dice - 1) % ring.length]];
          }
          s.act = { by: p, god: id, targets: t, answers: {}, dice, give: id === 'hekate' ? (P[p].hand.includes('hekate') ? 'hekate' : P[p].hand[m.give]) : undefined };
          claimed(p, id); say('calls', { p, god: id, targets: t, dice });
          wait('respond', others(p)); return true;
        }
        case 'respond': {
          if (callOk) {
            if (a.proven) return false;
            const has = faceoff(a.by, a.god, p);
            s.wait = [];
            if (has) { if (a.targets.includes(p)) a.answers[p] = { a: 'pass' }; s.todo = [{ t: 'lose', p, why: 'wrong', by: a.by }, { t: 'proved' }]; }
            else { s.todo = [{ t: 'lose', p: a.by, why: 'caught', by: p }]; say('fails', { p: a.by, god: a.god }); }
            run(); return true;
          }
          if (m.a === 'block') { if (!a.targets.includes(p) || !blocks(p, a.god).includes(m.god)) return false; a.answers[p] = { a: 'block', god: m.god }; say('willBlock', { p, god: m.god }); }
          else if (m.a === 'pass') { a.answers[p] = { a: 'pass' }; say('passes', { p }); }
          else return false;
          done(); if (!s.wait.length) { resolve(); run(); } return true;
        }
        case 'blockCall': {
          const b = a.block;
          if (callOk) {
            const has = faceoff(b.p, b.god, p); s.wait = [];
            s.todo.unshift(...(has ? [{ t: 'lose', p, why: 'wrong', by: b.p }, { t: 'stands', p: b.p, god: b.god, last: b.last, amb: b.amb }]
              : [{ t: 'lose', p: b.p, why: 'caught', by: p }].concat(b.amb ? [] : { t: 'hit', p: b.p })));
            run(); return true;
          }
          if (m.a !== 'pass') return false;
          done(); say('passes', { p });
          if (!s.wait.length) { s.todo.unshift({ t: 'stands', p: b.p, god: b.god, last: b.last, amb: b.amb }); run(); }
          return true;
        }
        case 'ambush': {
          if (m.a === 'block') { if (m.god !== 'artemis') return false; s.wait = []; s.todo.unshift({ t: 'block', p, god: 'artemis', last: true, amb: true }); }
          else if (m.a === 'pass') { done(); say('passes', { p, amb: true }); }
          else return false;
          if (!s.wait.length) run(); return true;
        }
        case 'redirect': {
          if (m.a === 'block') { if (m.god !== 'athena' || !blocks(p, a.god).includes('athena')) return false; s.wait = []; s.todo.unshift({ t: 'block', p, god: 'athena', last: true }); }
          else if (m.a === 'pass') { s.wait = []; s.todo.unshift({ t: 'hit', p }); }
          else return false;
          run(); return true;
        }
        case 'lose': {
          if (!P[p].hand[m.lose]) return false;
          drop(p, m.lose); run(); return true;
        }
        case 'throw': {   // gods stay in their hands, marked, until the whirlpool stops
          if (!P[p].hand[m.give]) return false;
          s.pool = shuffle(alive().map(i => ({ p: i, at: i === p ? m.give : int(P[i].hand.length) }))); s.pool.forEach(x => { x.god = P[x.p].hand[x.at]; });
          say('whirl', { p }); wait('pick', [p]); return true;
        }
        case 'pick': {
          const pool = s.pool, mine = pool.findIndex(x => x.p === p); if (!pool[m.take]) return false;
          const rest = pool.map(x => x.god), got = rest.splice(m.take, 1)[0]; shuffle(rest);
          s.pool = null; s.wait = []; say('whirled', { p });
          pool.forEach((x, i) => { const g = i === mine ? got : rest.pop(); P[x.p].hand[x.at] = g; changed(x.p); say('whirlGot', { to: x.p, gave: x.god, got: g }); });
          run(); return true;
        }
        case 'apollo': {
          const top = s.deck.slice(0, 2);
          if (m.take >= 0) {
            if (!top[m.take] || !P[p].hand[m.give]) return false;
            const got = s.deck.splice(m.take, 1)[0]; s.deck.push(P[p].hand[m.give]); P[p].hand[m.give] = got; say('drew', { p, god: got, to: p });
          }
          changed(p);   // nobody else is told whether a swap was made
          say('looked', { p }); s.wait = []; run(); return true;
        }
      }
      return false;
    }

    function auto(p) {
      switch (s.phase) {
        case 'open': return { claim: P[p].hand.find(g => g !== s.open.used[p]) || s.gods.find(g => g !== s.open.used[p]) };
        case 'turn': return s.forced ? { play: s.forced, target: targets(p, s.forced)[0], give: 0 } : { play: 'sacrifice' };
        case 'lose': return { lose: Math.floor(Math.random() * P[p].hand.length) };
        case 'throw': return { give: 0 };
        case 'pick': return { take: 0 };
        case 'apollo': return { take: -1 };
        default: return { a: 'pass' };
      }
    }

    function view(p) {
      const a = s.act, o = s.open, mine = s.wait.includes(p), v = {
        me: p, phase: s.phase, wait: s.wait.slice(), turn: s.turn, count: s.count, deck: s.deck.length, gods: s.gods.slice(), copies: s.copies, left: Object.assign({}, s.left), winner: s.winner, forced: mine && s.phase === 'turn' ? s.forced : null,
        hand: p >= 0 ? P[p].hand.slice() : [],
        players: table(), lies: s.phase === 'over' ? P.map(x => x.lies || 0) : null,
        act: a && { by: a.by, god: a.god, targets: a.targets.slice(), dice: a.dice, common: !!a.common, proven: !!a.proven, stolen: a.stolen || 0, answers: JSON.parse(JSON.stringify(a.answers || {})), block: a.block && { p: a.block.p, god: a.block.god, last: !!a.block.last, amb: !!a.block.amb }, redirect: a.redirect && Object.assign({}, a.redirect) },
        open: o && { round: o.round, claims: s.phase === 'open' ? {} : Object.assign({}, o.claims), lead: (o.lead || []).slice(), used: o.used[p] }, losing: s.losing
      };
      v.q = [v.count, v.phase, a && v.act.proven, a && a.block && a.block.p + (a.block.last ? 'x' : ''), o && o.round + '-' + v.open.lead + Object.keys(v.open.claims), s.phase === 'lose' ? s.wait[0] + '-' + P[s.wait[0]].down.length : ''].join('|');   // names the question on the table, so a late answer to an old one can be told apart
      if (mine) {
        const y = v.can = {};
        if (s.phase === 'turn') { y.play = {}; s.gods.concat(Object.keys(COMMON)).forEach(id => { y.play[id] = { no: s.forced && s.forced !== id ? 'Not on this turn' : playable(p, id), targets: targets(p, id) }; }); }
        if (s.phase === 'openCall') { y.pass = true; y.call = o.lead.filter(i => i !== p); }
        if (s.phase === 'respond') { y.pass = true; y.call = a.proven ? [] : [a.by]; y.block = a.targets.includes(p) ? blocks(p, a.god) : []; y.poor = a.targets.includes(p) && guards(a.god).length > y.block.length; }
        if (s.phase === 'ambush') { y.pass = true; y.block = ['artemis']; }
        if (s.phase === 'blockCall') { y.pass = true; y.call = [a.block.p]; }
        if (s.phase === 'redirect') { y.pass = true; y.block = blocks(p, a.god).filter(g => g === 'athena'); y.poor = s.gods.includes('athena') && !y.block.length; }
        if (s.phase === 'pick') { y.pool = s.pool.map(x => x.god); y.mine = s.pool.findIndex(x => x.p === p); }
        if (s.phase === 'apollo') y.top = s.deck.slice(0, 2);
      }
      return v;
    }
    return { s, act, auto, view, waiting: () => s.wait.slice(), take: () => { const o = out; out = []; return o; }, save: () => JSON.stringify(s) };
  }

  // opt.obols: how many to start with. opt.hand: gods each, 2 to 4 (3 if not given)
  // opt.out: gods left out of this game, such as ['athena']
  const create = (names, seed, opt) => { let gods = IDS.filter(g => !((opt || {}).out || []).includes(g)); if (gods.length < LEAST) gods = IDS.slice(); return make({ gods, copies: copies(gods.length, names.length, (opt || {}).hand), opt: opt || {}, seed: seed === undefined ? (Math.random() * 4294967296) | 0 : seed | 0, count: 0, todo: [], wait: [], players: names.map(name => ({ name, hand: [], down: [], obols: opt && opt.obols >= 0 ? opt.obols : START, shown: [], claims: [] })) }); };
  root.OW = { ONCE, GODS, COMMON, IDS, LEAST, card, blockers, copies, create, load: json => make(JSON.parse(json)) };
  if (typeof module !== 'undefined') module.exports = root.OW;
})(typeof window !== 'undefined' ? window : globalThis);
