/* Roman Society (Year 11): "Dignitas" game. SAMPLE, Dec 2026.
   Students earn dignitas for their work on the booklet pages and climb from slave (servus) through freedperson,
   plebeian, equestrian and patrician, then up the cursus honorum. Each rank shows a weekly food bill in sesterces and its
   meals, and joke marriage prospects turn up as they rise.
   Everything is worked out on the page from the student's own work (one SP.portal() call, the same one the checklist uses):
     each booklet page sent 10 · each page with its self-check ticks saved 5 (never the teacher's marking: Nic, 22 Dec)
     assessment Doc opened 20 · assessment Doc handed in 100 · plus a small bonus for each marriage choice.
   No server change: marriage choices are saved on this device only (localStorage, per signed-in student).
   Loaded on every Roman Society page by tools/unit-pages/build.py (because this file exists), and by dignitas/index.html. */
(() => {
  const UNIT = 'y11-rs', AID = 'y11-rs', $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const root = (document.currentScript && document.currentScript.src || '').replace(/game\.js.*$/, '');  // .../units/y11-rs/

  // The ladder. "at" = dignitas needed. The facts come from the Roman Society booklet (sections 2.1 to 4.2).
  // food: a rough weekly food bill in sesterces (HS) and what is on the table. Prices are a rough guide from Pompeii around AD 79
  // (1 sesterce = 4 asses; wheat about 3 HS a modius) and from Cato, Plutarch and Suetonius.
  const RANKS = [
    { id: 'servus', name: 'Servus', en: 'slave', at: 0, sym: '⛓', about: 'You belong to a master and have no rights of your own. Save your peculium (your own money) and serve well: freedom may be the reward (3.1–3.3).',
      week: 'about 3 HS', food: 'Rations from your master: about 4 modii of wheat a month, windfall olives, fish-sauce dregs and sour wine (Cato, On Agriculture 56–58).' },
    { id: 'libertus', name: 'Libertus', en: 'freedperson', at: 45, sym: '✦', about: 'Manumitted! You can vote, but you cannot stand for office or join the equestrian or senatorial orders. Your old master is now your patron: you owe him obsequium and operae (4.1).',
      week: 'about 8 HS', food: 'Now you buy your own food: a loaf from the bakery (about 2 asses), lentils, and wine from the bar, where “for one as you can drink wine” (Pompeii).' },
    { id: 'plebeius', name: 'Plebeius', en: 'free-born citizen', at: 90, sym: 'P', about: 'The stain of slavery lasted only one generation. Your family’s next generation is born free: citizens who owe the patron nothing and can run for office (4.1).',
      week: 'about 10 HS', food: 'Free grain from the state grain dole for citizens, puls (wheat porridge), cabbage and onions. Pork sausage if it is a festival.' },
    { id: 'eques', name: 'Eques', en: 'equestrian', at: 135, sym: '♘', about: 'Your family has land or income worth 400,000 sesterces. You wear the narrow purple stripe and can grow rich in business (2.3).',
      week: 'about 100 HS', food: 'Fresh fish, roast meat, figs and honey, and Falernian wine: at the Pompeii bar “for four asses you can drink Falernian”.' },
    { id: 'patricius', name: 'Patricius', en: 'patrician', at: 180, sym: '❦', about: 'Patricians were born, not made. But emperors such as Augustus and Claudius could raise a family to patrician rank, so the emperor has done you a favour (2.1).',
      week: 'about 300 HS', food: 'Dinner parties on couches: eggs to start, honeyed dormice, sow’s udder, and apples to finish (“from the egg to the apples”).' },
    { id: 'quaestor', name: 'Quaestor', en: 'first office', at: 225, sym: 'Q', about: 'First step on the cursus honorum: one of 20 quaestors who look after Rome’s money, with automatic entry to the Senate (2.2).',
      week: 'about 500 HS', food: 'Feeding voters as well as yourself: every client at your morning salutatio hopes for a dinner invitation (2.4).' },
    { id: 'aedile', name: 'Aedile', en: 'second office', at: 270, sym: 'A', about: 'One of 4 aediles: law and order in the city, the markets and the games. Good games win votes (2.2).',
      week: 'about 1,000 HS', food: 'Public feasts for the games you put on. You also check the market sellers are not cheating, so the bakers give you their best loaves.' },
    { id: 'praetor', name: 'Praetor', en: 'third office', at: 315, sym: '⚖', about: 'One of 8 praetors: you run the courts and can command a small army (2.2).',
      week: 'about 2,000 HS', food: 'Oysters from the Lucrine lake, peacock, and wine older than your slaves.' },
    { id: 'consul', name: 'Consul', en: 'highest office', at: 350, sym: 'C', about: 'One of the 2 consuls of the year: you command Rome’s armies. A novus homo who gets here is rare indeed (2.2).',
      week: 'about 5,000 HS', food: 'The emperor Vitellius’ favourite dish: pike livers, pheasant and peacock brains, flamingo tongues and lamprey milt (Suetonius, Vitellius 13).' },
    { id: 'proconsul', name: 'Proconsul', en: 'governor', at: 450, sym: '♛', about: 'Sent out to govern a province, sometimes with a large army. The top of the ladder, and your family’s dignitas is secure (2.2).',
      week: 'whatever you like', food: 'One dinner like Lucullus’ in his Apollo room cost 50,000 drachmas, about 200,000 HS, or about 1,300 years of your old slave rations (Plutarch, Lucullus 41).' }
  ];
  // Marriage prospects: a joke detail. Each opens at a rank. The bonus is small on purpose, so the work still does the climbing.
  const MARRY = [
    { id: 'm1', at: 'libertus', title: 'Now you are free to marry',
      why: 'As a slave you could only live in contubernium, an unofficial union. Now you can marry under Roman law (4.1). Your prospects:',
      opts: [
        { id: 'baker', label: 'The baker’s widow, who smells permanently of warm bread', bonus: 5, note: 'You will never pay 2 asses for a loaf again. Your patron sends his congratulations, and his laundry.' },
        { id: 'first', label: 'A freedwoman from your old household, who reminds everyone she was freed first', bonus: 5, note: 'She was. She was freed in a will, which she says is the classy way (4.1).' }
      ] },
    { id: 'm2', at: 'plebeius', title: 'A match in the neighbourhood',
      why: 'Marriages were arranged by the two families for social or financial gain, and the bride came with a dowry (G3.2).',
      opts: [
        { id: 'garum', label: 'The fishmonger’s daughter: the dowry is three jars of garum', bonus: 5, note: 'Fish sauce was a luxury, so this is a real dowry. Nobody visits you in summer.' },
        { id: 'fuller', label: 'The fuller’s daughter: her family cleans togas with urine', bonus: 5, note: 'True (fullers really did). Your toga has never been whiter, and the family business never smells worse.' }
      ] },
    { id: 'm3', at: 'eques', title: 'Money is calling',
      why: 'The dowry stays “in the husband’s possession”, and it is in the interest of the state that dowries are safe (Digest 23.3.1–2).',
      opts: [
        { id: 'tax', label: 'A tax-collector’s daughter: dowry one million sesterces, conversation none', bonus: 10, note: 'You are now rich enough for the Senate (800,000 HS) with change to spare. Dinner is very quiet.' },
        { id: 'poet', label: 'A senator’s daughter who writes love poems like Sulpicia', bonus: 10, note: 'They are mostly about someone else (G3.4). Her father is impressed with your 400,000 sesterces.' }
      ] },
    { id: 'm4', at: 'praetor', title: 'A marriage for your career',
      why: 'For political reasons, the husband could be much older than his bride, and the elite divorced and remarried for advantage (G3.4).',
      opts: [
        { id: 'aeneas', label: 'A patrician girl whose family tree goes back to Aeneas, and she will tell you every branch', bonus: 15, note: 'Pliny calls a match like this good because “his is a patrician domus” (Letters 6.26). You have heard about Aeneas 400 times.' },
        { id: 'stay', label: 'Stay with your wife and win a name for fides', bonus: 15, note: 'Pliny praised Calpurnia as a model of pietas (Letters 4.19). Your rivals call you boring. Your wife calls you sensible.' },
        { id: 'consul', label: 'Marry a consul’s daughter, whose father has married her off four times already', bonus: 15, note: 'Political marriages could be short. Her last three husbands send you a sympathy card.' }
      ] }
  ];
  const rankAt = d => RANKS.reduce((r, x) => d >= x.at ? x : r, RANKS[0]);
  let preview = null;  // "Try it" slider on the dignitas page: a pretend total, so anyone (the teacher too) can see every rank
  const KEY = () => 'dg_' + UNIT + '_' + (preview != null ? 'try' : ((window.SP && SP.who && SP.who()) || 'guest'));
  const picks = () => { try { return JSON.parse(localStorage.getItem(KEY()) || '{}') || {}; } catch (e) { return {}; } };
  const savePicks = p => { try { localStorage.setItem(KEY(), JSON.stringify(p)); } catch (e) {} };

  // ---- dignitas from the student's work in this unit
  function score(j) {
    const subs = (j.subs || []).filter(x => x.task === 'Page answers' && String(x.page).indexOf(UNIT + '-') === 0);
    const pages = {};
    subs.forEach(x => { const p = pages[x.page] || (pages[x.page] = {}); p.sent = 1; if (x.mark || x.comment) p.marked = 1; if (x.self) p.self = 1; });
    const ps = Object.values(pages), doc = (j.docs || {})[AID] || {};
    const parts = [
      { what: 'Booklet pages sent', n: ps.length, each: 10 },
      { what: 'Self-checks ticked', n: ps.filter(p => p.self).length, each: 5 },
      { what: 'Assessment Doc opened', n: doc.id ? 1 : 0, each: 20 },
      { what: 'Assessment Doc handed in', n: doc.submitted ? 1 : 0, each: 100 }
    ];
    const pk = picks();
    MARRY.forEach(m => { const o = m.opts.find(o => o.id === pk[m.id]); if (o) parts.push({ what: 'Marriage: ' + o.label, n: 1, each: o.bonus }); });
    return { parts, total: parts.reduce((a, p) => a + p.n * p.each, 0), sent: ps.length };
  }

  // ---- look
  const css = `
.dg-strip{display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:#140e0b;color:#f3ecdc;border-radius:14px;padding:10px 16px;margin:14px 0 6px;border:2px solid #cf7a3c;font:16px/1.4 Arial,sans-serif}
.dg-strip .dg-s{width:46px;height:46px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;font:400 22px Georgia,serif;background:radial-gradient(circle at 35% 30%,#f2c48f,#cf7a3c 65%);color:#140e0b;border:2px solid #f3ecdc}
.dg-strip b{font:400 21px Georgia,serif;color:#e08a4c}.dg-strip .dg-bar{flex:1;min-width:140px;height:10px;background:#3a2e26;border-radius:99px;overflow:hidden}.dg-strip .dg-bar i{display:block;height:100%;background:#cf7a3c}
.dg-strip a{color:#140e0b;background:#cf7a3c;border-radius:999px;padding:6px 14px;font-weight:700;text-decoration:none;white-space:nowrap}
.dg-wrap{max-width:980px;margin:0 auto;padding:10px 20px 60px;font:18px/1.5 Arial,sans-serif;color:#140e0b}
.dg-wrap h1{font:400 40px Georgia,serif;margin:10px 0 4px}.dg-wrap h2{font:400 27px Georgia,serif;margin:0 0 6px}
.dg-card{background:#fffaf2;border:2px solid #d9c9b0;border-radius:14px;padding:18px 22px;margin:16px 0}
.dg-now{display:flex;gap:22px;align-items:center;flex-wrap:wrap}.dg-big{width:110px;height:110px;flex:none;border-radius:50%;border:4px solid #140e0b;display:flex;align-items:center;justify-content:center;font:400 46px Georgia,serif;background:radial-gradient(circle at 35% 30%,#f2c48f,#cf7a3c 60%,#8a4a1c)}
.dg-pbar{height:16px;background:#e8dcc6;border-radius:99px;overflow:hidden;margin:8px 0 4px}.dg-pbar i{display:block;height:100%;background:#cf7a3c}
.dg-lad{list-style:none;margin:10px 0 0;padding:0;display:flex;flex-direction:column-reverse;gap:6px}
.dg-lad li{display:flex;gap:14px;align-items:flex-start;padding:10px 12px;border-radius:12px;border:2px solid #e3d6c2;background:#fff}
.dg-lad li .s{width:44px;height:44px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;font:400 20px Georgia,serif;border:2px dashed #b9a88f;color:#b9a88f;background:#efe6d6}
.dg-lad li.done{border-color:#140e0b}.dg-lad li.done .s{border:2px solid #140e0b;color:#140e0b;background:radial-gradient(circle at 35% 30%,#f2c48f,#cf7a3c 65%)}
.dg-lad li.now{background:#fff3e2;border-color:#cf7a3c;box-shadow:0 0 0 3px #cf7a3c}
.dg-lad li>div{flex:1;min-width:0}.dg-lad li b{font:400 21px Georgia,serif}.dg-lad li .at{margin-left:auto;font-size:14px;color:#5a4636;white-space:nowrap}.dg-lad li p{margin:2px 0 0;font-size:15px;color:#3a2e26}
.dg-lad li:not(.done) p{color:#8a7a6a}
.dg-tbl{width:100%;border-collapse:collapse;font-size:16px}.dg-tbl td{padding:6px 4px;border-bottom:1px solid #e3d6c2}.dg-tbl td:last-child{text-align:right;font-weight:700}
.dg-m{border:2px solid #e3d6c2;border-radius:12px;padding:12px 14px;margin:12px 0;background:#fff}.dg-m.locked{opacity:.6}
.dg-m h3{margin:0 0 4px;font:400 21px Georgia,serif}.dg-m .why{font-size:15px;color:#5a4636;margin:0 0 8px}
.dg-m button{display:block;width:100%;text-align:left;margin:6px 0;padding:10px 14px;border-radius:10px;border:2px solid #140e0b;background:#fffaf2;font:700 16px Arial,sans-serif;cursor:pointer;color:#140e0b}
.dg-m button:hover{background:#f3ecdc}.dg-m button:disabled{cursor:default;opacity:.55}
.dg-m .chosen{background:#140e0b;color:#f3ecdc;border-radius:10px;padding:10px 14px;font-weight:700}.dg-m .chosen small{display:block;font-weight:400;margin-top:4px;color:#f0d9b5}
.dg-food{margin:8px 0 0;font-size:16px;background:#f3ecdc;border-radius:10px;padding:8px 12px}.dg-lad li p.fd{font-size:14px;color:#5a3a14}.dg-lad li:not(.done) p.fd{color:#a89a8a}
.dg-note{font-size:14px;background:#fff3e2;border-left:4px solid #cf7a3c;padding:8px 12px;margin-top:12px}
.dg-msg{font-size:16px;color:#5a4636}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---- the strip on every Roman Society page (under the page title)
  function stripEl() {
    // At the very top of the page (above the title), so it is on screen without scrolling.
    const hero = document.querySelector('main section.hero'); if (!hero) return null;
    let el = $('dg-strip'); if (!el) { el = document.createElement('div'); el.id = 'dg-strip'; el.className = 'dg-strip'; hero.insertAdjacentElement('beforebegin', el); }
    return el;
  }
  // No score to show (not signed in, or the server didn't answer): the strip still shows, with the way in.
  function stripNote(t) { const el = stripEl(); if (!el) return;
    el.innerHTML = `<span class="dg-s" aria-hidden="true">⛓</span><span><b>Dignitas</b> · a game for this unit<br><span style="font-size:14px;opacity:.85">${esc(t)}</span></span><span class="dg-bar" aria-hidden="true"><i style="width:0"></i></span><a href="${root}dignitas/">See the game →</a>`; }
  function strip(s) {
    const el = stripEl(); if (!el) return;
    const r = rankAt(s.total), nx = RANKS[RANKS.indexOf(r) + 1];
    const pct = nx ? Math.round(100 * (s.total - r.at) / (nx.at - r.at)) : 100;
    const open = MARRY.filter(m => RANKS.findIndex(x => x.id === m.at) <= RANKS.indexOf(r) && !picks()[m.id]).length;
    el.innerHTML = `<span class="dg-s" aria-hidden="true">${esc(r.sym)}</span><span>Dignitas <b>${s.total}</b> · you are a <b>${esc(r.name)}</b> (${esc(r.en)})`
      + `<br><span style="font-size:14px;opacity:.85">Food: ${esc(r.week)} a week` + (nx ? ` · ${nx.at - s.total} more dignitas to ${esc(nx.name)}` : '') + `</span></span>`
      + `<span class="dg-bar" aria-hidden="true"><i style="width:${pct}%"></i></span>`
      + `<a href="${root}dignitas/">${open ? 'A marriage prospect is waiting →' : 'My path →'}</a>`;
  }

  // ---- the full page (dignitas/index.html)
  let real = 0;
  function full(s) {
    const box = $('dg-full'); if (!box) return;
    const r = rankAt(s.total), ri = RANKS.indexOf(r), nx = RANKS[ri + 1], pk = picks();
    const pct = nx ? Math.round(100 * (s.total - r.at) / (nx.at - r.at)) : 100;
    box.innerHTML =
      `<section class="dg-card"><div class="dg-now"><div class="dg-big" aria-hidden="true">${esc(r.sym)}</div><div style="flex:1;min-width:240px">`
      + `<h2>You are a ${esc(r.name)} <span class="dg-msg">(${esc(r.en)})</span></h2><div><b>${s.total}</b> dignitas` + (nx ? ` · ${nx.at - s.total} more to <b>${esc(nx.name)}</b>` : ' · the top of the ladder!') + `</div>`
      + `<div class="dg-pbar"><i style="width:${pct}%"></i></div><p style="margin:6px 0 0">${esc(r.about)}</p>`
      + `<p class="dg-food"><b>On your table this week (${esc(r.week)}):</b> ${esc(r.food)}</p></div></div></section>`
      + `<section class="dg-card"><h2>Marriage prospects</h2><p class="dg-msg">Just for fun: new prospects turn up as your family rises. Once you choose, it stays chosen.</p>`
      + MARRY.map(m => {
          const need = RANKS.find(x => x.id === m.at), ok = RANKS.indexOf(need) <= ri, got = m.opts.find(o => o.id === pk[m.id]);
          return `<div class="dg-m${ok ? '' : ' locked'}"><h3>${esc(m.title)}</h3><p class="why">${ok ? esc(m.why) : 'Opens when you reach ' + esc(need.name) + ' (' + need.at + ' dignitas).'}</p>`
            + (got ? `<div class="chosen">You chose: ${esc(got.label)} (+${got.bonus})<small>${esc(got.note)}</small></div>`
              : m.opts.map(o => `<button type="button" data-m="${m.id}" data-o="${o.id}"${ok ? '' : ' disabled'}>${esc(o.label)} <span style="font-weight:400">(+${o.bonus})</span></button>`).join(''))
            + `</div>`;
        }).join('')
      + `</section>`
      + `<section class="dg-card"><h2>The ladder</h2><p class="dg-msg">From slave to proconsul. Your work on the Roman Society booklet pages moves you up.</p><ol class="dg-lad">`
      + RANKS.map((x, i) => `<li class="${i <= ri ? 'done' : ''}${i === ri ? ' now' : ''}"><span class="s" aria-hidden="true">${esc(x.sym)}</span><div><b>${esc(x.name)}</b> <span class="dg-msg">${esc(x.en)}</span><p>${esc(x.about)}</p><p class="fd">🍞 ${esc(x.week)} a week: ${esc(x.food)}</p></div><span class="at">${x.at} dignitas</span></li>`).join('')
      + `</ol></section>`
      + `<section class="dg-card"><h2>Where your dignitas comes from</h2><table class="dg-tbl">`
      + s.parts.map(p => `<tr><td>${esc(p.what)}${p.each && p.n > 1 ? ` <span class="dg-msg">(${p.n} × ${p.each})</span>` : ''}</td><td>${p.n * p.each}</td></tr>`).join('')
      + `<tr><td><b>Total</b></td><td>${s.total}</td></tr></table>`
      + `<div class="dg-note">Only you and your teacher can see this. There is no leaderboard, and you never lose dignitas. Only men could hold office in Rome: in this game you climb as a Roman family would, generation by generation. Food prices are a rough guide. Sample: your marriage choices are saved on this device only.</div></section>`;
    box.insertAdjacentHTML('beforeend', `<section class="dg-card" id="dg-try"><h2>Try it</h2><p class="dg-msg">Drag to see each rank and try the marriage prospects. This is pretend: it doesn’t change your real dignitas.</p>`
      + `<input type="range" id="dg-range" min="0" max="500" step="10" value="${preview != null ? preview : real}" style="width:100%" aria-label="Pretend dignitas">`
      + `<div class="row" style="margin-top:8px"><span id="dg-rv" class="dg-msg">${preview != null ? 'Pretend dignitas: ' + preview : 'Showing your real dignitas'}</span>`
      + (preview != null ? ` <button type="button" class="btn ghost" id="dg-real" style="padding:6px 14px;font-size:15px">Back to my real dignitas</button>` : '') + `</div></section>`);
    const rg = $('dg-range');
    rg.addEventListener('input', () => { $('dg-rv').textContent = 'Pretend dignitas: ' + rg.value; });
    rg.addEventListener('change', () => { if (preview == null) { try { localStorage.removeItem('dg_' + UNIT + '_try'); } catch (e) {} } preview = +rg.value; run(true); });
    const back = $('dg-real'); if (back) back.addEventListener('click', () => { preview = null; run(true); });
    box.querySelectorAll('button[data-m]').forEach(b => b.addEventListener('click', () => {
      const p = picks(); if (p[b.dataset.m]) return; p[b.dataset.m] = b.dataset.o; savePicks(p); run(true);
    }));
  }

  let last = null, autoTry = false;
  const pretend = () => { const parts = [{ what: 'Pretend dignitas (Try it)', n: 1, each: preview }], pk = picks();
    MARRY.forEach(m => { const o = m.opts.find(o => o.id === pk[m.id]); if (o) parts.push({ what: 'Marriage: ' + o.label, n: 1, each: o.bonus }); });
    return { parts, total: parts.reduce((a, p) => a + p.n * p.each, 0) }; };
  async function run(cached) {
    const box = $('dg-full');
    if (!window.SP || !SP.user) {
      stripNote('Sign in with your school Google account to see your rank.');
      if (box) { if (preview == null) { preview = 0; autoTry = true; } full(pretend());
        box.insertAdjacentHTML('afterbegin', '<section class="dg-card"><p style="margin:0"><b>Sign in</b> with your school Google account (top right) to see your own dignitas. Until then, use Try it at the bottom to look around.</p></section>'); }
      return;
    }
    if (autoTry) { preview = null; autoTry = false; }
    try {
      if (!cached || !last) last = await SP.portal();
      const s = score(last); real = s.total;
      if (preview == null) strip(s);
      full(preview != null ? pretend() : s);
    } catch (e) {
      stripNote('Couldn’t load your dignitas just now: ' + e.message);
      if (box) box.innerHTML = '<section class="dg-card"><p>Couldn’t load your dignitas: ' + esc(e.message) + '</p></section>';
    }
  }
  if (window.SP) SP.ready.push(() => run());  // every sign-in and sign-out
  run();
  // After "Send my answers" works, count the new page.
  const g = $('gmsg'); if (g) new MutationObserver(() => { if (/^Sent /.test(g.textContent)) run(); }).observe(g, { childList: true, characterData: true, subtree: true });
})();
