/* Olympian Wars: the settings, and the one form that changes them (used on the teacher page and by the Settings button in the game).
   Saved in this browser only. In the class version the teacher's laptop is the dealer, so it should read these and use them for everyone. */
(root => {
  const KEY = 'olympian_wars_settings';
  const LIST = [
    { id: 'timer', name: 'Timer', kind: 'tick', normal: true, note: 'Turn it off to let everyone take as long as they like.' },
    { id: 'turn', name: 'Seconds for a turn', normal: 30, min: 10, max: 180, note: 'Then the player just collects 1 obol.' },
    { id: 'answer', name: 'Seconds to answer', normal: 10, min: 5, max: 90, note: 'To accept, block or call a bluff. Then it counts as Accept.' },
    { id: 'pause', name: 'Seconds between moves', normal: 2, min: 1, max: 8, note: 'How long each result stays up so everyone can read it.' },
    { id: 'players', name: 'Players at a table', normal: 4, min: 3, max: 6, next: 1, note: 'From 3 to 6. Four is about 25 turns.' },
    { id: 'obols', name: 'Obols to start with', normal: 4, min: 1, max: 10, next: 1, note: 'Zeus costs 3 and Divine Wrath costs 5.' },
    { id: 'hadesOnce', name: 'Hades only once a game', kind: 'tick', normal: false, next: 1, note: 'Each player can bring back one god, not more.' }
  ];
  // Gods left out: kept as a list of ids, such as ['athena']. The names and rules come from rules.js, which must be loaded first.
  const fewer = v => { const out = Array.isArray(v) ? OW.IDS.filter(g => v.includes(g)) : []; return OW.IDS.length - out.length >= OW.LEAST ? out : []; };
  let mem = null;   // used if the browser will not save
  const tidy = (s, v) => s.kind === 'tick' ? (typeof v === 'boolean' ? v : s.normal) : Number.isFinite(+v) && v !== '' && v !== null && v !== undefined ? Math.min(s.max, Math.max(s.min, Math.round(+v))) : s.normal;
  function read() { let v = mem; try { v = JSON.parse(localStorage.getItem(KEY)) || mem; } catch (e) { /* use mem */ } const o = {}; LIST.forEach(s => { o[s.id] = tidy(s, (v || {})[s.id]); }); o.out = fewer((v || {}).out); return o; }
  // What leaving these gods out means, in plain words.
  function effects(v) {
    const G = OW.GODS, nm = g => G[g].name, on = g => !v.out.includes(g), t = [], n = OW.IDS.length - v.out.length, c = OW.copies(n, v.players);
    const and = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
    [['athena', 'kill'], ['hephaestus', 'coins']].forEach(([guard, does]) => {
      const hit = OW.IDS.filter(g => G[g][does] && on(g));
      if (!on(guard) && hit.length) t.push(`Without ${nm(guard)}, ${and(hit.map(g => `only ${nm(g)} can block ${nm(g)}`))}.`);
      if (on(guard) && !hit.length) t.push(`${nm(guard)} has nothing left to block, so you may want to leave ${guard === 'athena' ? 'her' : 'him'} out too.`);
    });
    if (c > 2) t.push(`With ${v.players} players, there will be ${c} of each god instead of 2, so there are enough to deal.`);
    return t;
  }
  function save(v) { mem = v; try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* kept in mem */ } }
  // Puts a god in or out from the next new game. Gives back what to tell the person, and whether it worked.
  function setGod(god, on) {
    const now = read(), out = now.out.filter(g => g !== god).concat(on ? [] : god);
    if (OW.IDS.length - out.length < OW.LEAST) return { ok: false, say: `Keep at least ${OW.LEAST} gods, or there is nothing left to bluff about` };
    now.out = out; save(now); return { ok: true, say: 'Saved' };
  }
  const CSS = '.ows{border-collapse:collapse;width:auto;max-width:760px}.ows td{padding:9px 12px 9px 0;border-bottom:1px solid #8886;vertical-align:middle;text-align:left}.ows label{font-weight:700}.ows small{display:block;font-size:15px;opacity:.85}.ows input[type=number]{width:84px;font:700 19px Arial;padding:7px;border-radius:8px;border:2px solid #7a6a5a;background:#fff;color:#140e0b}.ows input[type=checkbox],.owg input{width:26px;height:26px}fieldset{border:2px solid #8886;border-radius:10px;margin:18px 0;padding:8px 16px 12px;max-width:760px}legend{font-weight:700;padding:0 6px}fieldset small{font-size:15px}.owg{display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:9px;margin:10px 0}.owg label{display:flex;gap:8px;align-items:center;cursor:pointer}fieldset [data-fx] p{margin:6px 0;font-weight:700;font-size:16px}';
  // Draws the form in el. Every change saves straight away. The game leaves the gods out of it, because they are ticked in its "The gods" window.
  function form(el, btn, changed, noGods) {
    const v = read(), wrap = document.createElement('div');
    wrap.innerHTML = `<style>${CSS}</style><table class="ows">${LIST.map(s => `<tr><td>${s.kind === 'tick' ? `<input type="checkbox" id="ows-${s.id}" ${v[s.id] ? 'checked' : ''}>` : `<input type="number" id="ows-${s.id}" min="${s.min}" max="${s.max}" value="${v[s.id]}">`}</td><td><label for="ows-${s.id}">${s.name}</label><small>${s.note}${s.next ? ' Starts with the next new game.' : ''}</small></td></tr>`).join('')}</table>${noGods ? '' : `<fieldset><legend>Gods in play</legend><small>Untick a god to leave them out. Nobody can have, claim or bluff that god. Starts with the next new game.</small><div class="owg">${OW.IDS.map(g => `<label><input type="checkbox" data-god="${g}" ${v.out.includes(g) ? '' : 'checked'}> ${OW.GODS[g].n}. ${OW.GODS[g].name}</label>`).join('')}</div><div data-fx role="status"></div></fieldset>`}<p><button type="button" class="${btn}" data-normal>Back to normal</button> <span role="status" data-said></span></p>`;
    el.append(wrap);
    const fx = () => { if (!noGods) wrap.querySelector('[data-fx]').innerHTML = effects(read()).map(x => `<p>${x}</p>`).join(''); }; fx();
    const said = t => { wrap.querySelector('[data-said]').textContent = t; fx(); if (changed) changed(); };
    wrap.addEventListener('change', e => {
      const god = e.target.dataset.god;
      if (god) { const r = setGod(god, e.target.checked); if (!r.ok) e.target.checked = true; return said(r.say); }
      const s = LIST.find(x => 'ows-' + x.id === e.target.id); if (!s) return;
      const now = read(), typed = e.target.value; now[s.id] = tidy(s, s.kind === 'tick' ? e.target.checked : typed); save(now);
      if (s.kind !== 'tick') e.target.value = now[s.id];
      said(s.kind !== 'tick' && +typed !== now[s.id] ? `Saved as ${now[s.id]} (it can be ${s.min} to ${s.max})` : 'Saved');
    });
    wrap.querySelector('[data-normal]').addEventListener('click', () => { const o = {}; LIST.forEach(s => { o[s.id] = s.normal; const i = wrap.querySelector('#ows-' + s.id); if (s.kind === 'tick') i.checked = s.normal; else i.value = s.normal; }); o.out = noGods ? read().out : []; wrap.querySelectorAll('[data-god]').forEach(i => { i.checked = true; }); save(o); said('Back to normal'); });
  }
  root.OWSettings = { LIST, read, save, form, setGod, effects };
})(window);
