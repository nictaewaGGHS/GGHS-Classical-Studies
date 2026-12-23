/* Olympian Wars: the settings, and the one form that changes them (used on the teacher page and by the Settings button in the game).
   Saved in this browser only. In the class version the teacher's laptop is the dealer, so it should read these and use them for everyone. */
(root => {
  const KEY = 'olympian_wars_settings', HERE = document.currentScript.src.replace(/settings\.js.*$/, '');   // the game's folder, for the pictures when the teacher page shows this form
  const LIST = [
    { id: 'timer', name: 'Timer', kind: 'tick', normal: true, note: 'Turn it off to let everyone take as long as they like.' },
    { id: 'turn', name: 'Seconds for a turn', normal: 30, min: 10, max: 180, note: 'Then the player just collects 1 obol.' },
    { id: 'answer', name: 'Seconds to answer', normal: 10, min: 5, max: 90, note: 'To accept, block or call a bluff. Then it counts as Accept.' },
    { id: 'pause', name: 'Seconds between moves', normal: 2, min: 1, max: 8, note: 'How long each result stays up so everyone can read it.' },
    { id: 'players', name: 'Players at a table', normal: 4, min: 3, max: 6, next: 1, note: 'From 3 to 6. More players means a longer game.' },
    { id: 'hand', name: 'Gods each player starts with', normal: 3, min: 2, max: 4, next: 1, note: 'It can be 2, 3 or 4. With 4 players, 2 gods is about 8 turns, 3 is about 14 and 4 is about 22.' },
    { id: 'obols', name: 'Obols to start with', normal: 4, min: 1, max: 10, next: 1, note: 'Zeus costs 3 and Divine Wrath costs 5.' }
  ];
  // Which gods stop this one, for the line at the bottom of its card.
  const stops = g => { const c = OW.GODS[g]; if (g === 'hephaestus') return 'Only a shield'; return c.aim || c.kill || c.coins || g === 'athena' ? 'Blocked by ' + OW.blockers(g).map(x => OW.GODS[x].name).join(' or ') : 'Can’t be blocked'; };
  // Gods left out: kept as a list of ids, such as ['athena']. The names and rules come from rules.js, which must be loaded first.
  const fewer = v => { const out = Array.isArray(v) ? OW.IDS.filter(g => v.includes(g)) : []; return OW.IDS.length - out.length >= OW.LEAST ? out : []; };
  let mem = null;   // used if the browser will not save
  const tidy = (s, v) => s.kind === 'tick' ? (typeof v === 'boolean' ? v : s.normal) : Number.isFinite(+v) && v !== '' && v !== null && v !== undefined ? Math.min(s.max, Math.max(s.min, Math.round(+v))) : s.normal;
  const clean = v => { const o = {}; LIST.forEach(s => { o[s.id] = tidy(s, (v || {})[s.id]); }); o.out = fewer((v || {}).out); return o; };
  function read() { let v = mem; try { v = JSON.parse(localStorage.getItem(KEY)) || mem; } catch (e) { /* use mem */ } return clean(v); }
  // The teacher's settings also go in the database, for games that students start with friends (friends.js). first: only if there are none there yet.
  let later = 0; const load = f => new Promise((yes, no) => { const s = document.createElement('script'); s.src = HERE + f; s.onload = yes; s.onerror = no; document.head.append(s); });
  function share(first) {
    if (!OWArt.teacher() && !localStorage.getItem(KEY + '_share')) return;
    clearTimeout(later); later = setTimeout(async () => { try {
      if (!root.OW_FIRE) await load('fire-config.js?v=1'); if (!root.OWFire) await load('fire.js?v=2');
      const db = share.db = share.db || OWFire.open(OW_FIRE, 'teacher'), t = JSON.parse(localStorage.getItem('sp_tok') || 'null'); if (!await db.user() && t && t.exp > Date.now()) await db.google(t.tok);
      if (!first || !await db.get('settings')) await db.set('settings', JSON.stringify(read()));
    } catch (e) { /* not the teacher, or no internet: the next save tries again */ } }, first ? 0 : 800);
  }
  // What leaving these gods out means, in plain words.
  function effects(v) {
    const G = OW.GODS, nm = g => G[g].name, on = g => !v.out.includes(g), t = [], n = OW.IDS.length - v.out.length, c = OW.copies(n, v.players, v.hand);
    const and = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
    [['athena', 'kill'], ['hephaestus', 'coins']].forEach(([guard, does]) => {
      const hit = OW.IDS.filter(g => G[g][does] && on(g));
      if (!on(guard) && hit.length) t.push(`Without ${nm(guard)}, ${and(hit.map(g => `only ${nm(g)} can block ${nm(g)}`))}.`);
      if (on(guard) && !hit.length) t.push(`${nm(guard)} has nothing left to block, so you may want to leave ${guard === 'athena' ? 'her' : 'him'} out too.`);
    });
    if (c > 2) t.push(`With ${v.players} players and ${v.hand} gods each, there will be ${c} of each god instead of 2, so there are enough to deal.`);
    return t;
  }
  function save(v) { mem = v; try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* kept in mem */ } share(); }
  const CSS = `.ows{border-collapse:collapse;width:auto;max-width:760px}.ows td{padding:9px 12px 9px 0;border-bottom:1px solid #8886;vertical-align:middle;text-align:left}.ows label{font-weight:700}.ows small{display:block;font-size:15px;opacity:.85}.ows input[type=number]{width:84px;font:700 19px Arial;padding:7px;border-radius:8px;border:2px solid #7a6a5a;background:#fff;color:#140e0b}.ows input[type=checkbox]{width:26px;height:26px}fieldset{border:2px solid #8886;border-radius:10px;margin:18px 0;padding:8px 16px 12px;max-width:760px}legend{font-weight:700;padding:0 6px}fieldset small{font-size:15px}.owf{max-width:1180px;background:#02171d;color:#e9fbf9;border-color:#17626a}.owg{display:grid;grid-template-columns:repeat(auto-fill,272px);gap:18px;justify-content:center;margin:16px 0}.owc s{position:absolute;right:6px;top:147px;width:118px;text-align:center;text-decoration:none;font:9px/1.2 Arial;color:#cfeeea;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.owc s:not(:empty)::before{content:'Art: '}.owp{display:none}.owt div.owp{display:flex;gap:14px;margin:9px 4px 0}.owt small.owp{display:block;margin-top:6px}.owp button{background:none;border:0;padding:2px 0;font:15px Arial;color:#7ff0e6;text-decoration:underline;cursor:pointer}.owp button:focus-visible{outline:3px solid #ffce54}.owk.over .owc{outline:4px dashed #ffce54;outline-offset:6px}.owc{position:relative;display:block;box-sizing:border-box;width:272px;height:182px;border-radius:12px;border:1px solid #1f7d83;background:linear-gradient(178deg,#000 22%,#043a46 100%);color:#fff;padding:24px 0 0 12px;text-align:left;cursor:pointer}.owc input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}.owc b,.owc i,.owc em,.owc span{display:block;width:140px;font-style:normal}.owc b{font:600 15px/1.15 OwOrbitron,Arial;text-transform:uppercase}.owc b.l{font-size:13px}.owc i{font:600 9.5px OwOrbitron,Arial;text-transform:uppercase;color:#cfeeea;margin:2px 0 5px}.owc em{font:700 12px Arial;color:#35e0d2}.owc span{font:400 13.5px/1.25 Arial}.owc q{position:absolute;left:12px;bottom:9px;quotes:none;font:700 13px Arial;color:#ffce54}.owc img{position:absolute;right:10px;top:42px;width:104px;height:104px;box-sizing:border-box;border:3px solid #35e0d2;border-radius:12px;object-fit:cover}.owc u{position:absolute;right:9px;top:7px;width:28px;height:28px;border-radius:50%;background:#35e0d2;color:#01181c;font:700 20px/28px Arial;text-align:center;text-decoration:none;visibility:hidden}.owc:has(:checked){border-color:#35e0d2;box-shadow:0 0 0 3px #35e0d2,0 0 18px 5px #35e0d2b0}.owc:has(:checked) u{visibility:visible}.owc:not(:has(:checked))>:not(input){opacity:.4}.owc:not(:has(:checked)) img{filter:grayscale(1)}.owc:hover{border-color:#fff}.owc:has(:focus-visible){outline:3px solid #ffce54;outline-offset:6px}@font-face{font-family:OwOrbitron;src:url(${HERE}orbitron.woff2) format("woff2");font-weight:400 900}[data-fx]:not(:empty){position:sticky;bottom:0;background:#02171d;padding:6px 0;border-top:2px solid #17626a}dialog [data-fx]{margin-bottom:-12px;bottom:-18px!important}.owf legend{background:#02171d;border-radius:8px;padding:2px 10px}[data-fx] .stop{color:#ffce54}fieldset [data-fx] p{margin:6px 0;font-weight:700;font-size:16px}`;
  // Draws the form in el. Every change saves straight away.
  function form(el, btn, changed) {
    const v = read(), wrap = document.createElement('div');
    wrap.innerHTML = `<style>${CSS}</style><fieldset class="owf"><legend>Gods in play</legend><small>Click a card to take that god out, and again to put them back. A card with a tick and a bright edge is in. Starts with the next new game.</small><small class="owp" data-tip>To change a picture for everyone, drag one from your computer onto its card, or click “Change picture”.</small><input type="file" accept="image/*" data-file hidden><div class="owg">${OW.IDS.map(g => { const c = OW.GODS[g]; return `<div class="owk" data-drop="${g}"><label class="owc"><b class="${c.name.length > 8 ? 'l' : ''}">${c.n}. ${c.name}</b><i>${c.title}</i><em>${c.power}</em><span>${c.text}</span><q>${stops(g)}</q><img src="${OWArt.src(g)}" data-art="${g}" draggable="false" alt=""><s data-by="${g}"></s><u aria-hidden="true">✓</u><input type="checkbox" data-god="${g}" aria-label="${c.name} is in play" ${v.out.includes(g) ? '' : 'checked'}></label><div class="owp"><button type="button" data-pic="${g}">Change picture</button><button type="button" data-orig="${g}">Put the original back</button></div></div>`; }).join('')}</div><div data-fx role="status"></div></fieldset><table class="ows">${LIST.map(s => `<tr><td>${s.kind === 'tick' ? `<input type="checkbox" id="ows-${s.id}" ${v[s.id] ? 'checked' : ''}>` : `<input type="number" id="ows-${s.id}" min="${s.min}" max="${s.max}" value="${v[s.id]}">`}</td><td><label for="ows-${s.id}">${s.name}</label><small>${s.note}${s.next ? ' Starts with the next new game.' : ''}</small></td></tr>`).join('')}</table><p><button type="button" class="${btn}" data-normal>Back to normal</button> <span role="status" data-said></span></p>`;
    el.append(wrap);
    const file = wrap.querySelector('[data-file]'), cards = () => {   // the picture tools show only for the teacher
      wrap.classList.toggle('owt', OWArt.teacher());
      wrap.querySelectorAll('[data-orig]').forEach(b => { b.hidden = !OWArt.mine(b.dataset.orig); });
      wrap.querySelectorAll('[data-by]').forEach(b => { b.textContent = OWArt.by(b.dataset.by); });
    };
    cards(); OWArt.on(cards);
    const fx = no => { wrap.querySelector('[data-fx]').innerHTML = (no ? `<p class="stop">${no}.</p>` : '') + effects(read()).map(x => `<p>${x}</p>`).join(''); }; fx();
    const said = (t, no) => { wrap.querySelector('[data-said]').textContent = no ? '' : t; fx(no && t);   // a refusal shows right under the cards
      if (changed) changed(); };
    const near = t => { wrap.querySelector('[data-fx]').innerHTML = `<p class="stop">${t}.</p>`; };
    wrap.addEventListener('click', async e => {
      const pic = e.target.dataset.pic, orig = e.target.dataset.orig;
      if (pic) { file.dataset.for = pic; file.value = ''; file.click(); }
      if (orig) { e.target.disabled = true; near('Putting the original back'); try { await OWArt.remove(orig); near(`${OW.GODS[orig].name} has the original picture again`); } catch (x) { near(x.message.replace(/\.$/, '')); } e.target.disabled = false; }
    });
    file.addEventListener('change', e => { e.stopPropagation(); if (file.files[0]) OWArt.edit(file.dataset.for, file.files[0], near); });
    // A picture dropped on a card opens to be fitted. A drop that misses does nothing, so the browser never leaves the page to show the file.
    const over = c => wrap.querySelectorAll('.owk').forEach(k => k.classList.toggle('over', k === c)), card = e => e.target.closest && wrap.contains(e.target) && OWArt.teacher() ? e.target.closest('.owk') : null;
    const stop = new AbortController(), on = (n, f) => document.addEventListener(n, e => { if (!wrap.isConnected) return stop.abort(); e.preventDefault(); f(e); }, { signal: stop.signal });
    on('dragover', e => { const c = card(e); over(c); if (e.dataTransfer) e.dataTransfer.dropEffect = c ? 'copy' : 'none'; });
    on('drop', e => { const c = card(e); over(null); if (c) OWArt.edit(c.dataset.drop, e.dataTransfer.files[0], near); });
    wrap.addEventListener('change', e => {
      const god = e.target.dataset.god;
      if (god) {
        const now = read(), out = now.out.filter(g => g !== god).concat(e.target.checked ? [] : god);
        if (OW.IDS.length - out.length < OW.LEAST) { e.target.checked = true; return said(`Keep at least ${OW.LEAST} gods, or there is nothing left to bluff about`, true); }
        now.out = out; save(now); return said('Saved');
      }
      const s = LIST.find(x => 'ows-' + x.id === e.target.id); if (!s) return;
      const now = read(), typed = e.target.value; now[s.id] = tidy(s, s.kind === 'tick' ? e.target.checked : typed); save(now);
      if (s.kind !== 'tick') e.target.value = now[s.id];
      said(s.kind !== 'tick' && +typed !== now[s.id] ? `Saved as ${now[s.id]} (it can be ${s.min} to ${s.max})` : 'Saved');
    });
    wrap.querySelector('[data-normal]').addEventListener('click', () => { const o = {}; LIST.forEach(s => { o[s.id] = s.normal; const i = wrap.querySelector('#ows-' + s.id); if (s.kind === 'tick') i.checked = s.normal; else i.value = s.normal; }); o.out = []; wrap.querySelectorAll('[data-god]').forEach(i => { i.checked = true; }); save(o); said('Back to normal'); });
  }
  root.OWSettings = { LIST, read, save, form, clean, share };
})(window);
