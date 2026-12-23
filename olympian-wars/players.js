/* Olympian Wars: the computer players. They are only ever given OW view(p), which is what a real person in
   that seat could see: their own gods, face-up gods, obols, and what everyone has claimed or shown so far. */
(root => {
  const OW = root.OW || require('./rules.js');
  const { GODS } = OW;
  // lie: how willing to bluff. call: how sure they must be before shouting "Bluff!". sharp: how well they read the table. war: taste for assassinations.
  const WHO = {
    Odysseus: { lie: 1.45, call: .62, sharp: .8, war: 1, about: 'Lies constantly.' },
    Cassandra: { lie: .6, call: .54, sharp: 1.3, war: .9, about: 'Very good at spotting a bluff.' },
    Ajax: { lie: 0, call: .66, sharp: .6, war: 1.2, about: 'Never bluffs. Not once.' },
    Achilles: { lie: .9, call: .55, sharp: .9, war: 1.3, about: 'Always looking for a fight.' },
    Penelope: { lie: .8, call: .7, sharp: 1.1, war: .7, about: 'Patient. Saves up and waits.' },
    Plain: { lie: 1, call: .6, sharp: 1, war: 1, about: '' }
  };
  const KEEP = { zeus: 9, demeter: 8, athena: 6.5, ares: 6.5, hades: 6, aphrodite: 6, hera: 5.5, hephaestus: 4.5, poseidon: 4, artemis: 4, apollo: 3, dionysus: 3, hermes: 3, hekate: 5, pandora: 3 };
  const TEMPT = { zeus: 2, demeter: 1.3, hera: 1, aphrodite: 1, hades: 2, ares: 1.3, athena: 1.4, hephaestus: 1.2 };   // gods people like to lie about

  const choose = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r *= (n - i) / (i + 1); return r; };

  // How likely is it that player q is lying about holding this god?
  function lying(v, q, god, w, noise) {
    const them = v.players[q];
    if (them.shown.includes(god)) return 0;
    let seen = v.hand.filter(g => g === god).length, known = v.hand.length;
    v.players.forEach((x, i) => { seen += x.down.filter(g => g === god).length; known += x.down.filter(g => v.gods.includes(g)).length; if (i !== v.me && i !== q) { seen += x.shown.filter(g => g === god).length; known += x.shown.length; } });
    const left = (god in v.left ? v.left[god] : v.copies) - seen; if (left <= 0) return 1;
    let h = them.cards - them.shown.length; if (h <= 0) return 1;
    if (them.used[god]) h = Math.min(h, them.uses - them.used[god] + 1);   // they used this god already, so a real one went back into the deck: only a card drawn since then could be it
    const pool = v.gods.length * v.copies - OW.ONCE.reduce((n, g) => n + (v.gods.includes(g) ? v.copies - v.left[g] : 0), 0) - known - them.shown.length;
    const has = 1 - choose(pool - left, h) / choose(pool, h);
    let b = (v.phase === 'blockCall' ? .2 : .12) * (TEMPT[god] || 1) * (1 + .35 * w.sharp * Math.min(3, them.caught)) / (1 + .7 * w.sharp * Math.min(4, them.proved));   // liars get a name for it, and so do honest players
    const extra = new Set(them.claims.concat(god)).size - them.cards;   // claimed more different gods than they have cards
    if (extra > 0) b *= 1 + w.sharp * extra;
    const p = (1 - has) * b / (has + (1 - has) * b);
    return Math.max(0, Math.min(.98, p + (noise - .5) * .16));
  }
  const strength = x => x.cards * 10 + Math.min(x.obols, 8);
  // Pick someone, usually the strongest.
  function victim(v, list, rnd, by) {
    let best = list[0], top = -1;
    list.forEach(i => { const sc = by(v.players[i], i) * (.6 + .8 * rnd()); if (sc > top) { top = sc; best = i; } });
    return best;
  }

  function decide(v, name, rnd) {
    const w = WHO[name] || WHO.Plain, me = v.players[v.me], c = v.can, last = me.cards === 1;
    rnd = rnd || Math.random;
    const late = Math.min(3, Math.max(0, v.count / v.players.length - 12) / 8);   // a game that drags on makes everyone bolder
    const holds = g => v.hand.includes(g);
    // the chance of being called out on a lie about this god, as far as this player can tell
    const danger = g => { const out = v.players.reduce((n, x, i) => n + x.down.filter(y => y === g).length + (i !== v.me ? x.shown.filter(y => y === g).length : 0), 0); if (out >= (g in v.left ? v.left[g] : v.copies)) return 1; const many = Math.max(0, new Set(me.claims.concat(g)).size - me.cards); return Math.min(.95, .12 + .16 * out + .12 * many + .05 * me.caught + (me.used[g] ? .4 / (me.uses - me.used[g] + 1) : 0)); };   // the same god twice in a row looks like a lie

    if (v.phase === 'open') {
      const ok = v.gods.filter(g => g !== v.open.used), mine = v.hand.filter(g => ok.includes(g)).sort((a, b) => GODS[a].n - GODS[b].n);
      if (rnd() < .22 * w.lie) return { claim: ok[Math.floor(rnd() * rnd() * Math.min(5, ok.length))] };
      return { claim: mine[0] || ok[ok.length - 1] };
    }
    if (v.phase === 'lose') {
      let worst = 0, lo = 99; v.hand.forEach((g, i) => { const k = KEEP[g] + rnd() * 1.5 - (me.shown.includes(g) ? 1 : 0) - (v.hand.indexOf(g) !== i ? 2 : 0); if (k < lo) { lo = k; worst = i; } });
      return { lose: worst };
    }
    if (v.phase === 'throw') { let give = 0; v.hand.forEach((g, i) => { if (KEEP[g] < KEEP[v.hand[give]]) give = i; }); return { give }; }
    if (v.phase === 'pick') { let take = 0; c.pool.forEach((g, i) => { if (KEEP[g] > KEEP[c.pool[take]]) take = i; }); return { take }; }
    if (v.phase === 'apollo') {
      let give = 0; v.hand.forEach((g, i) => { if (KEEP[g] < KEEP[v.hand[give]]) give = i; });
      let take = 0; c.top.forEach((g, i) => { if (KEEP[g] > KEEP[c.top[take]]) take = i; });
      return KEEP[c.top[take]] > KEEP[v.hand[give]] ? { take, give } : { take: -1 };
    }
    if (v.phase === 'turn') {
      const foes = v.players.map((x, i) => i).filter(i => i !== v.me && !v.players[i].out), rich = Math.max(...foes.map(i => v.players[i].obols));
      const worth = id => {
        switch (id) {
          case 'zeus': return 9 * w.war;
          case 'ares': return 7 * w.war;
          case 'wrath': return 9.5 * w.war;
          case 'hades': return 10;
          case 'hekate': return foes.length === 1 ? (v.players[foes[0]].cards === 1 ? 40 : me.cards > v.players[foes[0]].cards ? 4 : 1) : 6 + (me.cards >= 3 ? 1 : -1.5) + foes.filter(i => v.players[i].cards === 1).length;
          case 'pandora': return Math.max(0, 3 + 1.5 * (5.4 - v.hand.reduce((n, g) => n + KEEP[g], 0) / v.hand.length)) - 3 * late;
          case 'demeter': return me.obols > 8 ? 2 : 6;
          case 'hera': return 1.8 * Math.min(3, foes.filter(i => v.players[i].obols).length);
          case 'aphrodite': return 2.4 * Math.min(2, rich);
          case 'artemis': return rich >= 2 ? 1 + Math.min(3, rich) * .8 : .5;
          case 'poseidon': return 2.7 + .8 * (5.4 + .4 * foes.length - Math.min(...v.hand.map(g => KEEP[g])));   // worst god out, best of the whirlpool back
          case 'dionysus': return 3;
          case 'apollo': return 3.2;
          case 'hermes': return 7;
          case 'sacrifice': return 2.4;
          case 'offering': return 1.2 + (6 - Math.min(...v.hand.map(g => KEEP[g]))) * .4;
        }
        return 0;
      };
      let best = null, top = -1e9;
      Object.keys(c.play).forEach(id => {
        if (c.play[id].no) return;
        const lie = GODS[id] && !holds(id); let sc = worth(id);
        if (lie) {
          if (!w.lie && v.forced !== id) return;
          const d = danger(id); if (d >= 1 && v.forced !== id) return;
          sc = sc * (1 - d) * Math.min(1.25, .55 + .4 * w.lie) - d * (last ? 11 : 6) / Math.max(.5, w.lie);
          if (rnd() > .35 + .3 * w.lie) sc -= 5;
        }
        if (late) {   // save up for Divine Wrath and stop dragging it out
          if (id === 'wrath') sc += 6 * late;
          if (id === 'zeus' || id === 'ares') sc -= 3 * late;   // these get blocked, and the obols are needed
          if (me.obols < 5 && (id === 'sacrifice' || (id === 'demeter' && !lie))) sc += 3 * late;
          if (id === 'hades') sc -= 4 * late; if (id === 'artemis' || id === 'poseidon') sc -= 3 * late;
        }
        if (GODS[id] && !lie) sc -= .25 * (KEEP[id] - 5.2);   // using a god really gives the card away
        sc += (rnd() - .5) * 3.4;
        if (sc > top) { top = sc; best = id; }
      });
      best = best || 'sacrifice';
      const t = c.play[best].targets, m = { play: best };
      if (t.length) m.target = victim(v, t, rnd, ['artemis', 'aphrodite'].includes(best) ? x => x.obols : x => strength(x));
      if (best === 'offering' || best === 'hekate') { m.give = 0; v.hand.forEach((g, i) => { if (KEEP[g] < KEEP[v.hand[m.give]]) m.give = i; }); }
      return m;
    }

    if (v.phase === 'ambush') {   // snatch what was just stolen? More tempting the more there is
      if (holds('artemis')) return { a: 'block', god: 'artemis' };
      const d = danger('artemis');
      return d < 1 && rnd() < (last ? .05 : .11) * v.act.stolen * w.lie * (1 - d * .6) ? { a: 'block', god: 'artemis' } : { a: 'pass' };
    }

    // Answering: accept, block or shout "Bluff!"
    const a = v.act, hitsMe = (v.phase === 'respond' && a.targets.includes(v.me)) || v.phase === 'redirect';
    const deadly = a && GODS[a.god] && GODS[a.god].kill;
    let call = null, sure = 0;
    (c.call || []).forEach(q => { const god = v.phase === 'openCall' ? v.open.claims[q] : v.phase === 'blockCall' ? a.block.god : a.god; const l = lying(v, q, god, w, rnd()); if (l > sure) { sure = l; call = q; } });
    let need = w.call + (last ? .12 : 0) - .1 * late;
    if (hitsMe && deadly) need = last ? .3 : Math.min(need, .5);   // about to lose a god anyway
    else if (!hitsMe && !(v.phase === 'blockCall' && a.by === v.me)) need += .08;   // somebody else's problem
    const truth = (c.block || []).filter(holds);
    if (sure > .97 || (sure > need && !truth.length)) return { a: 'call', on: call };
    if (hitsMe) {
      if (truth.length) return { a: 'block', god: truth.includes('athena') && deadly && a.god !== 'zeus' && truth.length > 1 ? truth.find(g => g !== 'athena') : truth[0] };
      if (w.lie) {
        const opts = c.block.map(g => ({ g, d: danger(g) })).filter(x => x.d < 1).sort((x, y) => x.d - y.d);
        const loss = deadly ? .75 : a.god === 'artemis' ? .09 * Math.min(3, me.obols) : a.god === 'aphrodite' ? .28 : a.god === 'hermes' ? .26 : .14;
        if (opts.length && rnd() < loss * w.lie * (1 - opts[0].d * .6) * (last && !deadly ? .4 : 1)) return { a: 'block', god: opts[0].g };
      }
    }
    return { a: 'pass' };
  }
  root.OWPlayers = { WHO, decide, lying, names: ['Odysseus', 'Cassandra', 'Ajax', 'Achilles', 'Penelope'] };
  if (typeof module !== 'undefined') module.exports = root.OWPlayers;
})(typeof window !== 'undefined' ? window : globalThis);
