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

  // week: a rough weekly food bill in sesterces (HS). foods: what you would get. Prices are a rough guide from Pompeii around AD 79
  // (1 sesterce = 4 asses; wheat about 3 HS a modius) and from Cato, Plutarch and Suetonius (src).
  const RANKS = [
    { id: 'servus', name: 'Servus', en: 'slave', at: 0, sym: '⛓', about: 'You belong to a master and have no rights of your own. Save your peculium (your own money) and serve well: freedom may be the reward (3.1–3.3).',
      week: 'about 3 HS a week', foods: ['Wheat ration (about 4 modii a month)', 'Puls (wheat porridge)', 'Windfall olives', 'Fish-pickle dregs', 'Salt', 'Sour wine (lora)'], src: 'Cato, On Agriculture 56–58' },
    { id: 'libertus', name: 'Libertus', en: 'freedperson', at: 45, sym: '✦', about: 'Manumitted! You can vote, but you cannot stand for office or join the equestrian or senatorial orders. Your old master is now your patron: you owe him obsequium and operae (4.1).',
      week: 'about 8 HS a week', foods: ['Bakery loaf (2 asses)', 'Lentils', 'Chickpeas', 'Onions', 'Cheap wine from the bar (1 as a cup)'], src: 'Pompeii bar notice' },
    { id: 'plebeius', name: 'Plebeius', en: 'free-born citizen', at: 90, sym: 'P', about: 'The stain of slavery lasted only one generation. Your family’s next generation is born free: citizens who owe the patron nothing and can run for office (4.1).',
      week: 'about 10 HS a week', foods: ['Free grain from the state grain dole', 'Puls (wheat porridge)', 'Cabbage', 'Garlic and onions', 'Cheese', 'Pork sausage (festivals only)'] },
    { id: 'eques', name: 'Eques', en: 'equestrian', at: 135, sym: '♘', about: 'Your family has land or income worth 400,000 sesterces. You wear the narrow purple stripe and can grow rich in business (2.3).',
      week: 'about 100 HS a week', foods: ['Fresh fish', 'Roast pork', 'White bread', 'Figs and honey', 'Garum (fish sauce)', 'Falernian wine (4 asses a cup)'], src: 'Pompeii bar notice' },
    { id: 'patricius', name: 'Patricius', en: 'patrician', at: 180, sym: '❦', about: 'Patricians were born, not made. But emperors such as Augustus and Claudius could raise a family to patrician rank, so the emperor has done you a favour (2.1).',
      week: 'about 300 HS a week', foods: ['Eggs to start', 'Honeyed dormice', 'Sow’s udder', 'Roast hare', 'Stuffed dates', 'Apples to finish'], src: '“From the egg to the apples” (Horace)' },
    { id: 'quaestor', name: 'Quaestor', en: 'first office', at: 225, sym: 'Q', about: 'First step on the cursus honorum: one of 20 quaestors who look after Rome’s money, with automatic entry to the Senate (2.2).',
      week: 'about 500 HS a week', foods: ['Roast boar', 'Stuffed thrushes', 'Sea bream', 'Honey cakes', 'Plenty extra for your clients (2.4)'] },
    { id: 'aedile', name: 'Aedile', en: 'second office', at: 270, sym: 'A', about: 'One of 4 aediles: law and order in the city, the markets and the games. Good games win votes (2.2).',
      week: 'about 1,000 HS a week', foods: ['A public feast for your games', 'Roast ox for the crowd', 'Free wine for voters', 'The bakers’ best loaves (you inspect their scales)'] },
    { id: 'praetor', name: 'Praetor', en: 'third office', at: 315, sym: '⚖', about: 'One of 8 praetors: you run the courts and can command a small army (2.2).',
      week: 'about 2,000 HS a week', foods: ['Oysters from the Lucrine lake', 'Sea urchins', 'Roast peacock', 'Snow-chilled wine', 'Falernian older than your slaves'] },
    { id: 'consul', name: 'Consul', en: 'highest office', at: 350, sym: 'C', about: 'One of the 2 consuls of the year: you command Rome’s armies. A novus homo who gets here is rare indeed (2.2).',
      week: 'about 5,000 HS a week', foods: ['Pike livers', 'Pheasant brains', 'Peacock brains', 'Flamingo tongues', 'Lamprey milt'], src: 'the emperor Vitellius’ favourite dish (Suetonius, Vitellius 13)' },
    { id: 'proconsul', name: 'Proconsul', en: 'governor', at: 450, sym: '♛', about: 'Sent out to govern a province, sometimes with a large army. The top of the ladder, and your family’s dignitas is secure (2.2).',
      week: 'about 200,000 HS a dinner', foods: ['Whatever you like', 'Fish from your own fish ponds', 'Exotic birds', 'A dinner in your “Apollo room”'], src: 'Lucullus’ Apollo-room dinner cost 50,000 drachmas, about 200,000 HS (Plutarch, Lucullus 41)' }
  ];
  // Marriage prospects: a joke detail. Each set opens at a rank. The bonus is small on purpose, so the work still does the climbing.
  // bust: which drawn portrait bust to show (bust() below: original drawings in the style of Roman hairstyles, not real people).
  const MARRY = [
    { id: 'm1', at: 'libertus', title: 'Now you are free to marry',
      why: 'As a slave you could only live in contubernium, an unofficial union. Now you can marry under Roman law (4.1). Your prospects:',
      opts: [
        { id: 'baker', bust: 'bun', name: 'Fortunata', label: 'The baker’s widow, who smells permanently of warm bread', bonus: 5, note: 'You will never pay 2 asses for a loaf again. Your patron sends his congratulations, and his laundry.' },
        { id: 'first', bust: 'plain', name: 'Prima', label: 'A freedwoman from your old household, who reminds everyone she was freed first', bonus: 5, note: 'She was. She was freed in a will, which she says is the classy way (4.1).' },
        { id: 'bar', bust: 'scarf', name: 'Asellina', label: 'The woman who runs the bar where wine costs 1 as', bonus: 5, note: 'A real bar-keeper called Asellina painted election notices on her wall in Pompeii. Your wine is now free. Your liver is worried.' }
      ] },
    { id: 'm2', at: 'plebeius', title: 'A match in the neighbourhood',
      why: 'Marriages were arranged by the two families for social or financial gain, and the bride came with a dowry (G3.2).',
      opts: [
        { id: 'garum', bust: 'bun', name: 'Umbricia', label: 'The fishmonger’s daughter: the dowry is three jars of garum', bonus: 5, note: 'Fish sauce was a luxury, so this is a real dowry. Nobody visits you in summer.' },
        { id: 'fuller', bust: 'plain', name: 'Fullonia', label: 'The fuller’s daughter: her family cleans togas with urine', bonus: 5, note: 'True: fullers really did. Your toga has never been whiter, and the family business has never smelt worse.' },
        { id: 'gladfan', bust: 'scarf', name: 'Vibia', label: 'A girl who sighs over the gladiator Celadus', bonus: 5, note: 'A Pompeii graffito calls the gladiator Celadus “the girls’ heart-throb”. You will be second best, but you will get free seats.' }
      ] },
    { id: 'm3', at: 'eques', title: 'Money is calling',
      why: 'The dowry stays “in the husband’s possession”, and it is in the interest of the state that dowries are safe (Digest 23.3.1–2).',
      opts: [
        { id: 'tax', bust: 'curls', name: 'Publicia', label: 'A tax-collector’s daughter: dowry one million sesterces, conversation none', bonus: 5, note: 'You are now rich enough for the Senate (800,000 HS) with change to spare. Dinner is very quiet.' },
        { id: 'poet', bust: 'bun', name: 'Postumia', label: 'A senator’s daughter who writes love poems like Sulpicia', bonus: 5, note: 'They are mostly about someone else (G3.4). Her father is impressed with your 400,000 sesterces.' },
        { id: 'widow', bust: 'veil', name: 'Aemilia', label: 'A rich widow with three villas, who keeps outliving her husbands', bonus: 5, note: 'Remember the 10 months of mourning before a widow could remarry (G3.1)? She has done it three times. Taste your food carefully.' }
      ] },
    { id: 'm4', at: 'patricius', title: 'Into the old families',
      why: 'Marriage tended to be arranged by the parents, for influence and connection. Patrician brides brought ancient names (G3.2).',
      opts: [
        { id: 'aeneas', bust: 'diadem', name: 'Cornelia', label: 'A patrician girl whose family tree goes back to Aeneas, and she will tell you every branch', bonus: 10, note: 'Pliny calls a match good because “his is a patrician domus” (Letters 6.26). You have now heard about Aeneas 400 times.' },
        { id: 'hair', bust: 'curls', name: 'Flavia', label: 'A girl whose curls take four slaves three hours every morning', bonus: 10, note: 'Tall rows of curls were the fashion in the Flavian period. Breakfast is at noon.' },
        { id: 'vestal', bust: 'veil', name: 'Rubria', label: 'A retired Vestal Virgin, free to marry at last after 30 years', bonus: 10, note: 'True: Vestals served for 30 years and could then marry, though few did. She keeps checking the kitchen fire.' }
      ] },
    { id: 'm5', at: 'praetor', title: 'A marriage for your career',
      why: 'For political reasons, the husband could be much older than his bride, and the elite divorced and remarried for advantage (G3.4).',
      opts: [
        { id: 'stay', bust: 'bun', name: 'Your wife', label: 'Stay with your wife and win a name for fides', bonus: 10, note: 'Pliny praised his wife Calpurnia as a model of pietas (Letters 4.19). Your rivals call you boring. Your wife calls you sensible.' },
        { id: 'consul', bust: 'curls', name: 'Julia', label: 'A consul’s daughter, whose father has married her off four times already', bonus: 10, note: 'Political marriages could be short. Her last three husbands send you a sympathy card.' },
        { id: 'niece', bust: 'diadem', name: 'Antonia', label: 'The emperor’s niece. He has not asked you; he has told you', bonus: 10, note: 'Augustus made Tiberius divorce the wife he loved to marry Julia. Say yes.' }
      ] },
    { id: 'm6', at: 'consul', title: 'Your daughter’s turn',
      why: 'Now you are the paterfamilias choosing a husband for your daughter, as Pliny helped his friends do (G2.2, G3.4).',
      opts: [
        { id: 'scholar', bust: 'man', name: 'Fuscus', label: 'A young patrician who is “scholarly, well read and eloquent”', bonus: 10, note: 'Pliny’s words about Fuscus Salinator (Letters 6.26). He will bore your dinner guests, but beautifully.' },
        { id: 'general', bust: 'manbeard', name: 'Marcus', label: 'A general with a triumph, three scars and no small talk', bonus: 10, note: 'Military glory brings auctoritas (2.2). He salutes your daughter at breakfast.' },
        { id: 'oldsen', bust: 'manold', name: 'Gaius', label: 'A very old, very rich senator, for the inheritance', bonus: 10, note: 'The booklet says husbands could be “considerably older” for political reasons (G3.4). Your daughter is not amused.' }
      ] }
  ];
  // Drawn marble portrait busts (original drawings, not photos of real people). Hairstyles follow Roman fashions.
  function bust(kind) {
    const m = '#ece7dd', sh = '#cbc2b3', ln = '#7d7264';
    const hair = {
      bun: '<path d="M33 40c0-15 9-23 21-23s21 8 21 23c-4-7-11-11-21-11s-17 4-21 11z" fill="#d9d1c4" stroke="' + ln + '"/><ellipse cx="54" cy="16" rx="8" ry="6" fill="#d9d1c4" stroke="' + ln + '"/><path d="M38 31q16-9 32 0" fill="none" stroke="' + ln + '"/>',
      plain: '<path d="M33 42c0-16 9-24 21-24s21 8 21 24c-3-9-10-14-21-14s-18 5-21 14z" fill="#d9d1c4" stroke="' + ln + '"/><path d="M54 18v10" stroke="' + ln + '"/>',
      scarf: '<path d="M30 46c0-20 10-30 24-30s24 10 24 30l-4-2c-2-10-9-17-20-17s-18 7-20 17z" fill="#c9b79c" stroke="' + ln + '"/><path d="M34 30q20-10 40 0" fill="none" stroke="' + ln + '"/>',
      curls: '<g fill="#d9d1c4" stroke="' + ln + '">' + [36, 44, 52, 60, 68].map(x => '<circle cx="' + x + '" cy="24" r="5"/>').join('') + [40, 48, 56, 64].map(x => '<circle cx="' + x + '" cy="16" r="5"/>').join('') + [44, 52, 60].map(x => '<circle cx="' + x + '" cy="9" r="4.5"/>').join('') + '</g><path d="M33 42c0-8 3-13 7-16M75 42c0-8-3-13-7-16" fill="none" stroke="' + ln + '"/>',
      veil: '<path d="M26 70c0-34 12-54 28-54s28 20 28 54h-8c0-22-9-38-20-38s-20 16-20 38z" fill="#ddd5c8" stroke="' + ln + '"/><path d="M36 31q18-8 36 0" fill="none" stroke="' + ln + '" stroke-width="3"/>',
      diadem: '<path d="M33 40c0-15 9-23 21-23s21 8 21 23c-4-7-11-11-21-11s-17 4-21 11z" fill="#d9d1c4" stroke="' + ln + '"/><path d="M37 27l17-9 17 9" fill="none" stroke="#b08a3a" stroke-width="4"/>',
      man: '<path d="M33 38c0-12 9-20 21-20s21 8 21 20c-3-5-6-7-8-7l-3 3-3-4-4 4-3-4-4 4-3-3c-3 0-6 2-9 7z" fill="#d9d1c4" stroke="' + ln + '"/>',
      manbeard: '<path d="M33 38c0-12 9-20 21-20s21 8 21 20c-4-5-11-8-21-8s-17 3-21 8z" fill="#d9d1c4" stroke="' + ln + '"/><path d="M36 50c2 14 9 20 18 20s16-6 18-20c-4 6-10 8-18 8s-14-2-18-8z" fill="#d9d1c4" stroke="' + ln + '"/>',
      manold: '<path d="M34 36c2-6 6-9 10-10M74 36c-2-6-6-9-10-10" fill="none" stroke="' + ln + '" stroke-width="3"/><path d="M42 40q4-2 8 0M58 40q4-2 8 0M44 58q10 5 20 0" fill="none" stroke="' + ln + '"/>'
    }[kind] || '';
    const face = kind === 'manold' ? '<path d="M38 52q-2 10 4 14" fill="none" stroke="' + ln + '"/>' : '';
    return '<svg viewBox="0 0 108 120" width="120" height="133" aria-hidden="true">'
      + '<rect x="30" y="104" width="48" height="12" rx="2" fill="' + sh + '" stroke="' + ln + '"/><rect x="40" y="96" width="28" height="9" fill="' + sh + '" stroke="' + ln + '"/>'
      + '<path d="M14 98c4-16 18-24 40-24s36 8 40 24z" fill="' + m + '" stroke="' + ln + '"/><path d="M30 80q24 14 48 0M40 77q14 10 28 0" fill="none" stroke="' + sh + '" stroke-width="2"/>'
      + '<rect x="46" y="60" width="16" height="18" fill="' + m + '" stroke="' + ln + '"/>'
      + '<ellipse cx="54" cy="44" rx="20" ry="24" fill="' + m + '" stroke="' + ln + '"/>'
      + '<path d="M45 42q3-2 6 0M57 42q3-2 6 0M54 44v9l-3 2M49 60q5 3 10 0" fill="none" stroke="' + ln + '" stroke-width="1.5"/>'
      + face + hair + '</svg>';
  }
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
.dg-opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}
.dg-m button{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;padding:10px 12px;border-radius:12px;border:2px solid #140e0b;background:#fffaf2;font:15px/1.35 Arial,sans-serif;cursor:pointer;color:#140e0b}
.dg-m button b{font:400 20px Georgia,serif}.dg-m button em{font-style:normal;font-size:13px;font-weight:700;color:#8a4a1c}.bz{display:block;line-height:0}
.dg-m button:hover{background:#f3ecdc}.dg-m button:disabled{cursor:default;opacity:.55}
.dg-m .chosen{display:flex;gap:14px;align-items:center;background:#140e0b;color:#f3ecdc;border-radius:10px;padding:10px 14px}.dg-m .chosen .bz{background:#f3ecdc;border-radius:10px;padding:4px}.dg-m .chosen small{display:block;font-weight:400;margin-top:4px;color:#f0d9b5}
.dg-food{margin:10px 0 0;font-size:16px;background:#f3ecdc;border-radius:10px;padding:10px 14px}.dg-food ul{margin:6px 0 4px;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:6px}.dg-food li{background:#fff;border:1px solid #d9c9b0;border-radius:999px;padding:3px 12px;font-size:15px}.dg-food small{color:#5a4636}.dg-lad li p.fd{font-size:14px;color:#5a3a14}.dg-lad li:not(.done) p.fd{color:#a89a8a}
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
    el.innerHTML = `<span class="dg-s" aria-hidden="true">${esc(r.sym)}</span><span>Dignitas <b>${s.total}</b> · you are ${/^[AEIOU]/.test(r.name) ? 'an' : 'a'} <b>${esc(r.name)}</b> (${esc(r.en)})`
      + `<br><span style="font-size:14px;opacity:.85">Food: ${esc(r.week)}` + (nx ? ` · ${nx.at - s.total} more dignitas to ${esc(nx.name)}` : '') + `</span></span>`
      + `<span class="dg-bar" aria-hidden="true"><i style="width:${pct}%"></i></span>`
      + `<a href="${root}dignitas/">${open ? 'A marriage prospect is waiting →' : 'My path →'}</a>`;
  }

  // ---- the full page (dignitas/index.html)
  const foodBox = r => `<div class="dg-food"><b>🍞 What you eat this week</b> <span class="dg-msg">(food costs ${esc(r.week)})</span><ul>${r.foods.map(f => `<li>${esc(f)}</li>`).join('')}</ul>${r.src ? `<small>From ${esc(r.src)}.</small>` : ''}</div>`;
  let real = 0;
  function full(s) {
    const box = $('dg-full'); if (!box) return;
    const r = rankAt(s.total), ri = RANKS.indexOf(r), nx = RANKS[ri + 1], pk = picks();
    const pct = nx ? Math.round(100 * (s.total - r.at) / (nx.at - r.at)) : 100;
    box.innerHTML =
      `<section class="dg-card"><div class="dg-now"><div class="dg-big" aria-hidden="true">${esc(r.sym)}</div><div style="flex:1;min-width:240px">`
      + `<h2>You are ${/^[AEIOU]/.test(r.name) ? 'an' : 'a'} ${esc(r.name)} <span class="dg-msg">(${esc(r.en)})</span></h2><div><b>${s.total}</b> dignitas` + (nx ? ` · ${nx.at - s.total} more to <b>${esc(nx.name)}</b>` : ' · the top of the ladder!') + `</div>`
      + `<div class="dg-pbar"><i style="width:${pct}%"></i></div><p style="margin:6px 0 0">${esc(r.about)}</p>`
      + foodBox(r) + `</div></div></section>`
      + `<section class="dg-card"><h2>Marriage prospects</h2><p class="dg-msg">Just for fun: new prospects turn up as your family rises. Once you choose, it stays chosen.</p>`
      + (ri === 0 ? `<div class="dg-m"><h3>No prospects</h3><p class="why" style="margin:0">A slave cannot marry under Roman law: the best you can hope for is contubernium, an unofficial union that your master can break up by selling one of you (3.1–3.3). Earn your freedom first.</p></div>` : '')
      + MARRY.map(m => {
          const need = RANKS.find(x => x.id === m.at), ok = RANKS.indexOf(need) <= ri, got = m.opts.find(o => o.id === pk[m.id]);
          return `<div class="dg-m${ok ? '' : ' locked'}"><h3>${esc(m.title)}</h3><p class="why">${ok ? esc(m.why) : 'Opens when you reach ' + esc(need.name) + ' (' + need.at + ' dignitas).'}</p>`
            + (got ? `<div class="chosen"><span class="bz">${bust(got.bust)}</span><span><b>${esc(got.name)}</b> · ${esc(got.label)} (+${got.bonus})<small>${esc(got.note)}</small></span></div>`
              : `<div class="dg-opts">` + m.opts.map(o => `<button type="button" data-m="${m.id}" data-o="${o.id}"${ok ? '' : ' disabled'}><span class="bz">${bust(o.bust)}</span><b>${esc(o.name)}</b><span>${esc(o.label)}</span><em>+${o.bonus} dignitas</em></button>`).join('') + `</div>`)
            + `</div>`;
        }).join('')
      + `</section>`
      + `<section class="dg-card"><h2>The ladder</h2><p class="dg-msg">From slave to proconsul. Your work on the Roman Society booklet pages moves you up.</p><ol class="dg-lad">`
      + RANKS.map((x, i) => `<li class="${i <= ri ? 'done' : ''}${i === ri ? ' now' : ''}"><span class="s" aria-hidden="true">${esc(x.sym)}</span><div><b>${esc(x.name)}</b> <span class="dg-msg">${esc(x.en)}</span><p>${esc(x.about)}</p><p class="fd">🍞 ${esc(x.week)}: ${esc(x.foods.join(' · '))}</p></div><span class="at">${x.at} dignitas</span></li>`).join('')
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
