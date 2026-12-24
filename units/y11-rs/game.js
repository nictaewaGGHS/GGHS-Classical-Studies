/* Roman Society (Year 11): "Dignitas" game. SAMPLE, Dec 2026.
   Students pass rank quizzes (units/topic-quiz.js, quizzes.txt: 8 out of 10) and climb one rank each time, from slave (servus) through
   freedperson, plebeian, equestrian and patrician, then up the cursus honorum. That is the only way up (Nic, 23 Dec 2026): nine quizzes,
   nine steps. Each rank shows a weekly food bill in sesterces and its meals, and joke marriage prospects turn up as they rise.
   Dignitas = 50 for each quiz passed + the bonus of each husband. The husbands never change the rank.
   Marriage choices are saved on this device only (localStorage, per signed-in student).
   Loaded on every Roman Society page by tools/unit-pages/build.py (because this file exists), and by dignitas/index.html. */
(() => {
  const UNIT = 'y11-rs', $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const root = (document.currentScript && document.currentScript.src || '').replace(/game\.js.*$/, '');
  const ME_LIVE = !!(document.currentScript && document.currentScript.hasAttribute('data-live'));  // .../units/y11-rs/

  // week: a rough weekly food bill in sesterces (HS). foods: what you would get. Prices are a rough guide from Pompeii around AD 79
  // (1 sesterce = 4 asses; wheat about 3 sesterces a modius) and from Cato, Plutarch and Suetonius (src).
  const RANKS = [
    { id: 'servus', name: 'Serva', en: 'slave', sym: '⛓', about: 'You belong to a master and have no rights of your own. Save your peculium (your own money) and serve well: freedom may be the reward (3.1–3.3).',
      week: 'about 3 sesterces a week', foods: ['Wheat ration (about 4 modii a month)', 'Puls (wheat porridge)', 'Windfall olives', 'Fish-pickle dregs', 'Salt', 'Sour wine (lora)'], src: 'Cato, On Agriculture 56–58' },
    { id: 'libertus', name: 'Liberta', en: 'freedwoman', sym: '✦', about: 'Manumitted! Freedpersons could not stand for office or join the equestrian or senatorial orders, and your old master is now your patron: you owe him obsequium and operae (4.1).',
      week: 'about 8 sesterces a week', foods: ['Bakery loaf (2 asses)', 'Lentils', 'Chickpeas', 'Onions', 'Cheap wine from the bar (1 as a cup)'], src: 'Pompeii bar notice' },
    { id: 'plebeius', name: 'Plebeia', en: 'free-born citizen', sym: 'P', about: 'The stain of slavery lasted only one generation. Your family’s next generation is born free: citizens who owe the patron nothing and can run for office (4.1).',
      week: 'about 10 sesterces a week', foods: ['Free grain from the state dole (it goes to the men of the family)', 'Puls (wheat porridge)', 'Cabbage', 'Garlic and onions', 'Cheese', 'Pork sausage (festivals only)'] },
    { id: 'eques', name: 'Eques', en: 'equestrian', sym: '♘', about: 'Your family has land or income worth 400,000 sesterces. You wear the narrow purple stripe and can grow rich in business (2.3).',
      week: 'about 100 sesterces a week', foods: ['Fresh fish', 'Roast pork', 'White bread', 'Figs and honey', 'Garum (fish sauce)', 'Falernian wine (4 asses a cup)'], src: 'Pompeii bar notice' },
    { id: 'patricius', name: 'Patricia', en: 'patrician', sym: '❦', about: 'Patricians were born, not made. But emperors such as Augustus and Claudius could raise a family to patrician rank, so the emperor has done you a favour (2.1).',
      week: 'about 300 sesterces a week', foods: ['Eggs to start', 'Honeyed dormice', 'Sow’s udder', 'Roast hare', 'Stuffed dates', 'Apples to finish'], src: '“From the egg to the apples” (Horace)' },
    { id: 'quaestor', name: 'Quaestor', en: 'first office', sym: 'Q', about: 'First step on the cursus honorum: one of 20 quaestors who look after Rome’s money, with automatic entry to the Senate (2.2).',
      week: 'about 500 sesterces a week', foods: ['Roast boar', 'Stuffed thrushes', 'Sea bream', 'Honey cakes', 'Plenty extra for your clients (2.4)'] },
    { id: 'aedile', name: 'Aedile', en: 'second office', sym: 'A', about: 'One of 4 aediles: law and order in the city, the markets and the games. Good games win votes (2.2).',
      week: 'about 1,000 sesterces a week', foods: ['A public feast for your games', 'Roast ox for the crowd', 'Free wine for voters', 'The bakers’ best loaves (you inspect their scales)'] },
    { id: 'praetor', name: 'Praetor', en: 'third office', sym: '⚖', about: 'One of 8 praetors: you run the courts and can command a small army (2.2).',
      week: 'about 2,000 sesterces a week', foods: ['Oysters from the Lucrine lake', 'Sea urchins', 'Roast peacock', 'Snow-chilled wine', 'Falernian older than your slaves'] },
    { id: 'consul', name: 'Consul', en: 'highest office', sym: 'C', about: 'One of the 2 consuls of the year: you command Rome’s armies. A novus homo who gets here is rare indeed (2.2).',
      week: 'about 5,000 sesterces a week', foods: ['Pike livers', 'Pheasant brains', 'Peacock brains', 'Flamingo tongues', 'Lamprey milt'], src: 'the emperor Vitellius’ favourite dish (Suetonius, Vitellius 13)' },
    { id: 'proconsul', name: 'Proconsul', en: 'governor', sym: '♛', about: 'Sent out to govern a province, sometimes with a large army. The top of the ladder, and your family’s dignitas is secure (2.2).',
      week: 'about 200,000 sesterces a dinner', foods: ['Whatever you like', 'Fish from your own fish ponds', 'Exotic birds', 'A dinner in your “Apollo room”'], src: 'Lucullus’ Apollo-room dinner cost 50,000 drachmas, about 200,000 sesterces (Plutarch, Lucullus 41)' }
  ];
  // Marriage prospects: a joke detail (the players are girls, so every prospect is a man). Each set opens at a rank.
  // The bonus is small on purpose, so the work still does the climbing. bust: which drawn bust to show (bust() below).
  const MARRY = [
    { id: 'm1', at: 'libertus', title: 'Now you are free to marry',
      why: 'As a slave you could only live in contubernium, an unofficial union. Now you can marry under Roman law (4.1). Your prospects:',
      opts: [
        { id: 'partner', bust: 'manbeard', name: 'Felix', label: 'Your partner from slavery, freed at the same time as you', bonus: 1, note: 'Some masters freed slaves so that they could marry (4.1). After years of contubernium, it is finally official.' },
        { id: 'baker', bust: 'man', name: 'Eurysaces', label: 'A freedman baker who has already built his tomb in the shape of a bread oven', bonus: 3, note: 'A real one! The tomb of Eurysaces the freedman baker still stands in Rome. Romantic dinners are always bread.' },
        { id: 'boaster', bust: 'manfat', name: 'Trimalchio', label: 'A rich freedman who never stops telling you how rich he is', bonus: 8, note: 'Named after the show-off freedman in Petronius’ novel, who has a clock and a trumpeter in his dining room so he knows how much of his life has gone.' }
      ] },
    { id: 'm2', at: 'plebeius', title: 'A match in the neighbourhood',
      why: 'Marriages were arranged by the two families for social or financial gain, and you would bring a dowry (G3.2).',
      opts: [
        { id: 'fish', bust: 'manbeard', name: 'Umbricius', label: 'A fishmonger: a lovely man who smells permanently of garum', bonus: 3, note: 'Fish sauce was a luxury, so the family is doing well. Nobody visits you in summer.' },
        { id: 'fuller', bust: 'man', name: 'Fullo', label: 'The richest fuller in town, who cleans togas with urine and brings his work home', bonus: 8, note: 'True: fullers really did, and a big fullery made good money. Your clothes have never been whiter. The atrium has never smelt worse.' },
        { id: 'glad', bust: 'mancurly', name: 'Celadus', label: 'Celadus the gladiator, “the girls’ heart-throb”', bonus: 1, note: 'A real Pompeii graffito. Gladiators were famous but infamis (disgraced), so he brings almost no dignitas. Your mother faints. You get free seats at the games.' }
      ] },
    { id: 'm3', at: 'eques', title: 'Money is calling',
      why: 'The dowry stays “in the husband’s possession”, and it is in the interest of the state that dowries are safe (Digest 23.3.1–2).',
      opts: [
        { id: 'tax', bust: 'manfat', name: 'Publicius', label: 'A tax-collector worth one million sesterces, who counts your dowry every night', bonus: 8, note: 'He is rich enough for the Senate (800,000 sesterces) with change to spare. Conversation: none. He chews with his mouth open and charges you tax on dessert.' },
        { id: 'poet', bust: 'mancurly', name: 'Lucius', label: 'A young poet who writes love poems about you. Badly', bonus: 1, note: 'He rhymes your name with “Vesuvius”. His father is impressed by your family’s 400,000 sesterces.' },
        { id: 'sailor', bust: 'manbeard', name: 'Navius', label: 'A wine merchant who is away at sea eleven months a year', bonus: 3, note: 'Honestly, perfect. As matrona you run the household while he is away (G3.3), and the wine is free.' }
      ] },
    { id: 'm4', at: 'patricius', title: 'Into the old families',
      why: 'Marriage was arranged for influence and connection, and a patrician husband brings an ancient name (G3.2).',
      opts: [
        { id: 'oldfat', bust: 'manoldfat', name: 'Appius', label: 'An old, fat patrician whose family tree goes back to Aeneas, and he will tell you every branch', bonus: 9, note: 'Husbands could be “considerably older” for political reasons (G3.4). He snores like a war elephant and has eaten all the dormice.' },
        { id: 'widower', bust: 'manold', name: 'Servius', label: 'A patrician widower with six children who all need new sandals', bonus: 6, note: 'Sons to carry on the family were the point of marriage (G3.2). Good news: he already has plenty.' },
        { id: 'flamen', bust: 'manpriest', name: 'Quintus', label: 'The priest of Jupiter, who may not ride a horse or touch raw meat', bonus: 3, note: 'True rules for the flamen Dialis (Aulus Gellius 10.15), and he cannot divorce. You are doing all the cooking, forever.' }
      ] },
    { id: 'm5', at: 'praetor', title: 'A marriage for your career',
      why: 'The elite divorced and remarried for political advantage, and a husband could be much older than his wife (G3.4).',
      opts: [
        { id: 'stay', bust: 'man', name: 'Your husband', label: 'Stay with your husband and win a name for fides', bonus: 3, note: 'Pliny praised a wife who was a model of pietas and loved her husband (Letters 4.19). Your rivals call you boring. He calls you sensible.' },
        { id: 'twice', bust: 'manold', name: 'Gnaeus', label: 'A former consul three times your age, who has been married four times', bonus: 6, note: 'Political marriages could be short. His last four wives send you a sympathy card.' },
        { id: 'nephew', bust: 'manwreath', name: 'Drusus', label: 'The emperor’s spoilt nephew, who throws grapes at the slaves. The emperor has not asked you; he has told you', bonus: 9, note: 'Augustus made Tiberius divorce the wife he loved to marry Julia, so say yes. Huge dignitas. Every dinner ends in a tantrum.' }
      ] },
    { id: 'm6', at: 'consul', title: 'Your daughter’s turn',
      why: 'Now you choose a husband for your daughter. Catullus says a bride’s mother owns a third of the choice (G3.2), and Pliny helped his friends pick sons-in-law (G3.4).',
      opts: [
        { id: 'scholar', bust: 'mancurly', name: 'Fuscus', label: 'A young patrician who is “scholarly, well read and eloquent”', bonus: 3, note: 'Pliny’s words about Fuscus Salinator (Letters 6.26). He will bore your dinner guests, but beautifully.' },
        { id: 'general', bust: 'manbeard', name: 'Marcus', label: 'A general with a triumph, three scars and no small talk', bonus: 6, note: 'Military glory brings auctoritas (2.2). He salutes your daughter at breakfast.' },
        { id: 'oldsen', bust: 'manoldfat', name: 'Gaius', label: 'A very old, very rich, very grumpy senator, for the inheritance', bonus: 9, note: 'The booklet says husbands could be “considerably older” (G3.4). Your daughter is not amused, and neither are his nephews.' }
      ] }
  ];
  // Drawn marble portrait busts (original drawings, not photos of real people). Hairstyles follow Roman fashions.
  function bust(kind, w) {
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
      manold: '<path d="M34 40c1-7 5-11 9-12M74 40c-1-7-5-11-9-12" fill="none" stroke="' + ln + '" stroke-width="3"/><path d="M44 28q10-3 20 0M42 37q4-2 8 0M58 37q4-2 8 0M44 58q10 5 20 0" fill="none" stroke="' + ln + '"/>',
      mancurly: '<g fill="#d9d1c4" stroke="' + ln + '">' + [38, 46, 54, 62, 70].map(x => '<circle cx="' + x + '" cy="24" r="5"/>').join('') + [42, 50, 58, 66].map(x => '<circle cx="' + x + '" cy="19" r="5"/>').join('') + '</g>',
      manwreath: '<path d="M33 38c0-12 9-20 21-20s21 8 21 20c-4-5-11-8-21-8s-17 3-21 8z" fill="#d9d1c4" stroke="' + ln + '"/><g fill="#9aa56a" stroke="#5f6b3a">' + [36, 42, 48, 54, 60, 66, 72].map((x, i) => '<ellipse cx="' + x + '" cy="' + (30 - Math.sin(i / 6 * Math.PI) * 5) + '" rx="4" ry="2.4" transform="rotate(-25 ' + x + ' 28)"/>').join('') + '</g>',
      manpriest: '<path d="M33 32q21-14 42 0v4H33z" fill="#d9d1c4" stroke="' + ln + '"/><path d="M54 18v-10" stroke="' + ln + '" stroke-width="3"/><circle cx="54" cy="7" r="3" fill="#d9d1c4" stroke="' + ln + '"/>',
      manfat: '<path d="M30 40c0-13 10-21 24-21s24 8 24 21c-5-6-13-9-24-9s-19 3-24 9z" fill="#d9d1c4" stroke="' + ln + '"/>',
      manoldfat: '<path d="M30 42c1-7 5-11 9-12M78 42c-1-7-5-11-9-12" fill="none" stroke="' + ln + '" stroke-width="3"/><path d="M44 28q10-3 20 0" fill="none" stroke="' + ln + '"/>'
    }[kind] || '';
    const fat = /fat/.test(kind);
    const face = (/old/.test(kind) ? '<path d="M38 50q-2 10 4 14M70 50q2 10-4 14" fill="none" stroke="' + ln + '"/>' : '')
      + (fat ? '<path d="M38 60q16 14 32 0M42 66q12 8 24 0" fill="none" stroke="' + ln + '" stroke-width="1.5"/>' : '');
    return '<svg viewBox="0 0 108 120" width="' + (w || 120) + '" height="' + Math.round((w || 120) * 1.11) + '" aria-hidden="true">'
      + '<rect x="30" y="104" width="48" height="12" rx="2" fill="' + sh + '" stroke="' + ln + '"/><rect x="40" y="96" width="28" height="9" fill="' + sh + '" stroke="' + ln + '"/>'
      + '<path d="M14 98c4-16 18-24 40-24s36 8 40 24z" fill="' + m + '" stroke="' + ln + '"/><path d="M30 80q24 14 48 0M40 77q14 10 28 0" fill="none" stroke="' + sh + '" stroke-width="2"/>'
      + '<rect x="46" y="60" width="16" height="18" fill="' + m + '" stroke="' + ln + '"/>'
      + '<ellipse cx="54" cy="' + (fat ? 46 : 44) + '" rx="' + (fat ? 27 : 20) + '" ry="' + (fat ? 26 : 24) + '" fill="' + m + '" stroke="' + ln + '"/>'
      + '<path d="M45 42q3-2 6 0M57 42q3-2 6 0M54 44v9l-3 2M49 60q5 3 10 0" fill="none" stroke="' + ln + '" stroke-width="1.5"/>'
      + face + hair + '</svg>';
  }
  // A locked husband: a plain silhouette (his name, words and dignitas are not on the page at all until the set opens).
  const mystery = () => '<svg viewBox="0 0 108 120" width="120" height="133" aria-hidden="true"><rect x="30" y="104" width="48" height="12" rx="2" fill="#cbbfae"/><rect x="40" y="96" width="28" height="9" fill="#cbbfae"/><path d="M14 98c4-16 18-24 40-24s36 8 40 24z" fill="#cbbfae"/><rect x="46" y="60" width="16" height="18" fill="#cbbfae"/><ellipse cx="54" cy="44" rx="21" ry="25" fill="#cbbfae"/><text x="54" y="54" text-anchor="middle" font-family="Georgia,serif" font-size="28" fill="#f3ecdc">?</text></svg>';
  // Her current husband: the latest of her own marriages (sets m1 to m5; m6 is her daughter's). "Stay with your husband" keeps the one before.
  function husband(pk) {
    let h = null;
    MARRY.filter(m => m.id !== 'm6').forEach(m => { const o = m.opts.find(o => o.id === pk[m.id]); if (o && o.id !== 'stay') h = { o, m }; });
    return h;
  }
  const husBtn = (pk, href, small) => { const h = husband(pk);
    return h ? `<a class="dg-hus${small ? ' sm' : ''}" href="${href}#dg-${h.m.id}" title="See your husband"><span class="bz">${bust(h.o.bust, small ? 34 : 54)}</span><span>💍 ${small ? '' : 'Current husband: '}<b>${esc(h.o.name)}</b>${small ? '' : `<br><small>${esc(h.o.label)}</small>`}</span></a>`
      : `<a class="dg-hus none${small ? ' sm' : ''}" href="${href}#dg-marry"><span>💍 No husband yet</span></a>`; };
  const TQ = window.TQ, TOP = RANKS.length - 1, EACH = 50;   // dignitas for each topic quiz passed
  const rankAt = n => RANKS[Math.min(n, TOP)];
  let preview = null;  // "Try it" slider on the dignitas page: a pretend number of quizzes passed, so anyone (the teacher too) can see every rank
  const KEY = () => 'dg_' + UNIT + '_' + (preview != null ? 'try' : ((window.SP && SP.who && SP.who()) || 'guest'));
  // Try it choices are kept in memory only, so every visit (and "Back to my real dignitas") starts with a fresh deal.
  let tryPicks = {};
  try { localStorage.removeItem('dg_' + UNIT + '_try'); } catch (e) {}  // old saved Try it choices (before 22 Dec 20:35)
  const picks = () => { if (preview != null) return Object.assign({}, tryPicks); try { return JSON.parse(localStorage.getItem(KEY()) || '{}') || {}; } catch (e) { return {}; } };
  const savePicks = p => { if (preview != null) { tryPicks = Object.assign({}, p); return; } try { localStorage.setItem(KEY(), JSON.stringify(p)); } catch (e) {} };

  // ---- dignitas from the student's work in this unit
  function score(j) {
    const res = TQ.results(UNIT, j), n = Math.min(TOP, TQ.passed(res));
    return Object.assign(sums(n, 'Topic quizzes passed'), { res });
  }
  function sums(n, what) {
    const parts = [{ what, n, each: EACH }], pk = picks();
    MARRY.forEach(m => { const o = m.opts.find(o => o.id === pk[m.id]); if (o) parts.push({ what: 'Marriage: ' + o.label, n: 1, each: o.bonus }); });
    return { parts, passed: n, res: [], total: parts.reduce((a, p) => a + p.n * p.each, 0) };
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
.dg-m{border:2px solid #e3d6c2;border-radius:12px;padding:12px 14px;margin:12px 0;background:#fff}.dg-m.locked{background:#f6f1e8}.dg-back{min-height:250px;justify-content:center;background:repeating-linear-gradient(45deg,#140e0b 0 10px,#2a1f18 10px 20px)!important;color:#f3ecdc!important;border:3px solid #cf7a3c!important}.dg-back .bk{display:block;line-height:0;opacity:.85}.dg-back .bk b{display:none}.dg-back:hover,.dg-back:focus-visible{transform:translateY(-4px);outline:3px solid #cf7a3c;outline-offset:2px}
.dg-face{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;padding:10px 12px;border-radius:12px;border:2px solid #b9a88f;background:#fff;font-size:15px;line-height:1.35}.dg-face b{font:400 20px Georgia,serif}.dg-face em{font-style:normal;font-size:14px;font-weight:700;border-radius:999px;padding:2px 10px;background:#f0d9b5;color:#8a4a1c}
.dg-face.mine{border:3px solid #cf7a3c;background:#fff3e2;box-shadow:0 0 0 3px #140e0b}.dg-face.missed{opacity:.75}.dg-face .miss{font-size:13px;font-weight:700;color:#5a4636}.dg-face .wed{color:#8a4a1c;font-weight:700}
.flip .dg-face{animation:dgflip .6s ease both}.flip .dg-face.missed{animation-delay:.5s}@keyframes dgflip{from{transform:perspective(600px) rotateY(90deg)}to{transform:perspective(600px) rotateY(0)}}
@media (prefers-reduced-motion:reduce){.flip .dg-face{animation:none}.dg-back:hover,.dg-back:focus-visible{transform:none}}
.dg-m .stayb{display:inline-block;width:auto;padding:8px 16px;border-radius:999px;border:2px solid #140e0b;background:#fffaf2;font:700 15px Arial,sans-serif;cursor:pointer}
.dg-hid{display:flex;flex-direction:column;align-items:center;gap:7px;padding:10px 12px 14px;border-radius:12px;border:2px dashed #b9a88f;background:#efe6d6;user-select:none}.dg-hid i{display:block;height:11px;width:90%;border-radius:6px;background:#d6cab8}.dg-m .lk{font:700 13px Arial,sans-serif;background:#140e0b;color:#f3ecdc;border-radius:999px;padding:3px 10px;margin-left:8px;vertical-align:middle}.dg-m .lkw{color:#3a2e26}.dg-m .lkw a{color:#8a4a1c;font-weight:700}
.dg-m .chosen.just{box-shadow:0 0 0 4px #cf7a3c}.dg-m .wed{display:block;color:#e08a4c;font-weight:700;margin-bottom:4px}.dg-m .undo{margin-top:8px;background:#f3ecdc;color:#140e0b;border:0;border-radius:999px;padding:5px 12px;font:700 14px Arial,sans-serif;cursor:pointer;width:auto;display:inline-block}
.dg-m h3{margin:0 0 4px;font:400 21px Georgia,serif}.dg-m .why{font-size:15px;color:#5a4636;margin:0 0 8px}
.dg-opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}
.dg-m button{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;padding:10px 12px;border-radius:12px;border:2px solid #140e0b;background:#fffaf2;font:15px/1.35 Arial,sans-serif;cursor:pointer;color:#140e0b}
.dg-m button b{font:400 20px Georgia,serif}.dg-m button em{font-style:normal;font-size:14px;font-weight:700;color:#8a4a1c;border-radius:999px;padding:2px 10px;background:#f0d9b5}.dg-m button em.bhi{background:#cf7a3c;color:#140e0b}.dg-m button em.blo{background:#efe6d6;color:#5a4636}.bz{display:block;line-height:0}
.dg-m button:hover{background:#f3ecdc}.dg-m button:disabled{cursor:default;opacity:.55}
.dg-m .chosen{display:flex;gap:14px;align-items:center;background:#140e0b;color:#f3ecdc;border-radius:10px;padding:10px 14px}.dg-m .chosen .bz{background:#f3ecdc;border-radius:10px;padding:4px}.dg-m .chosen small{display:block;font-weight:400;margin-top:4px;color:#f0d9b5}
.dg-food{margin:10px 0 0;font-size:16px;background:#f3ecdc;border-radius:10px;padding:10px 14px}.dg-food ul{margin:6px 0 4px;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:6px}.dg-food li{background:#fff;border:1px solid #d9c9b0;border-radius:999px;padding:3px 12px;font-size:15px}.dg-food small{color:#5a4636}.dg-lad li p.fd{font-size:14px;color:#5a3a14}.dg-lad li:not(.done) p.fd{color:#a89a8a}
.dg-hus{display:inline-flex;align-items:center;gap:10px;background:#fffaf2;color:#140e0b;border:2px solid #cf7a3c;border-radius:14px;padding:6px 14px 6px 8px;text-decoration:none;font-size:16px;line-height:1.3}.dg-hus b{font:400 19px Georgia,serif}.dg-hus small{color:#5a4636}.dg-hus .bz{background:#f3ecdc;border-radius:10px}
.dg-hus.none{padding:8px 14px;border-style:dashed}.dg-strip .dg-hus{background:#f3ecdc;color:#140e0b;padding:3px 12px 3px 4px;font-size:15px;font-weight:400}.dg-strip .dg-hus b{color:#8a4a1c;font-size:17px}.dg-strip .dg-hus.none{padding:6px 12px}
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
    el.innerHTML = `<span class="dg-s" aria-hidden="true">⛓</span><span><b>Dignitas</b> · a game for this unit<br><span style="font-size:14px;opacity:.85">${esc(t)}</span></span><span class="dg-bar" aria-hidden="true"><i style="width:0"></i></span><a class="dg-hus none sm" href="${root}dignitas/#dg-marry"><span>💍 No husband yet</span></a><a href="${root}dignitas/">See the game →</a>`; }
  function strip(s) {
    const el = stripEl(); if (!el) return;
    const r = rankAt(s.passed), nx = RANKS[RANKS.indexOf(r) + 1];
    const pct = Math.round(100 * s.passed / TOP);
    const open = MARRY.filter(m => RANKS.findIndex(x => x.id === m.at) <= RANKS.indexOf(r) && !picks()[m.id]).length;
    el.innerHTML = `<span class="dg-s" aria-hidden="true">${esc(r.sym)}</span><span>Dignitas <b>${s.total}</b> · you are ${/^[AEIOU]/.test(r.name) ? 'an' : 'a'} <b>${esc(r.name)}</b> (${esc(r.en)})`
      + `<br><span style="font-size:14px;opacity:.85">Food costs ${esc(r.week)}` + (nx ? ` · next: rank quiz ${s.passed + 1}${window.UP && UP.topics ? ', ' + esc(UP.topics[s.passed]) : ''}` : '') + `</span></span>`
      + `<span class="dg-bar" aria-hidden="true"><i style="width:${pct}%"></i></span>`
      + (RANKS.indexOf(r) > 0 ? husBtn(picks(), root + 'dignitas/', true) : `<a class="dg-hus none sm" href="${root}dignitas/#dg-marry"><span>💍 No husband: a slave cannot marry</span></a>`)
      + `<a href="${root}dignitas/">${open ? 'A marriage prospect is waiting →' : nx ? 'Take the rank quiz →' : 'My path →'}</a>`;
  }

  // ---- the full page (dignitas/index.html)
  const foodBox = r => `<div class="dg-food"><b>🍞 What you eat this week</b> <span class="dg-msg">(food costs ${esc(r.week)})</span><ul>${r.foods.map(f => `<li>${esc(f)}</li>`).join('')}</ul>${r.src ? `<small>From ${esc(r.src)}.</small>` : ''}</div>`;
  let real = null, justPicked = null, hashDone = false;
  // ---- marriage as a card game: an open set shows its husbands face down, in a shuffled order. Click one and he is yours.
  // "Stay with your husband" (set m5) is a separate choice made before you turn a card. Then every card turns over.
  const decks = {};
  function deck(m) {
    if (!decks[m.id]) { const a = m.opts.filter(o => o.id !== 'stay'); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } decks[m.id] = a; }
    return decks[m.id];
  }
  const face = (o, cls, tag) => `<div class="dg-face ${cls}"><span class="bz">${bust(o.bust)}</span>${tag}<b>${esc(o.name)}</b><span>${esc(o.label)}</span><em>+${o.bonus} dignitas</em></div>`;
  function setHtml(m, ri, pk) {
    const need = RANKS.find(x => x.id === m.at), ok = RANKS.indexOf(need) <= ri, got = m.opts.find(o => o.id === pk[m.id]), just = justPicked === m.id;
    const pretendNote = preview != null ? ' (pretend)' : '';
    let h = `<div class="dg-m${ok ? '' : ' locked'}" id="dg-${m.id}"><h3>${esc(m.title)}${ok ? '' : ' <span class="lk">🔒 Locked</span>'}</h3>`
      + (ok ? `<p class="why">${esc(m.why)}</p>` : `<p class="why lkw">These husbands open when you reach <b>${esc(need.name)}</b> (topic quiz ${RANKS.indexOf(need)}). Want a look now? Use <a href="#dg-try">Try it</a>.</p>`);
    if (!ok && !got) return h + `<div class="dg-opts" aria-label="${m.opts.length} husbands, hidden until this opens">` + m.opts.map(() => `<div class="dg-hid" aria-hidden="true"><span class="bz">${mystery()}</span><i style="width:55%"></i><i></i><i style="width:80%"></i><i style="width:40%"></i></div>`).join('') + `</div></div>`;
    if (got) {  // turned over: your husband first, then the ones you missed
      const others = m.opts.filter(o => o !== got && o.id !== 'stay');
      return h + `<div class="dg-opts${just ? ' flip' : ''}" role="status">`
        + face(got, 'mine', `<span class="wed">💍 ${got.id === 'stay' ? (just ? 'You stayed! ' : 'You stayed · ') : just ? 'Married! ' : 'Your husband · '}+${got.bonus} dignitas${pretendNote}</span>`)
        + others.map(o => face(o, 'missed', '<span class="miss">You missed</span>')).join('') + `</div>`
        + `<p class="dg-msg" style="margin:8px 0 0"><small>${esc(got.note)}</small></p>`
        + (preview != null ? `<button type="button" class="undo" data-undo="${m.id}">Undo and shuffle again (Try it only)</button>` : '') + `</div>`;
    }
    const d = deck(m), stay = m.opts.find(o => o.id === 'stay');
    return h + (stay ? `<p style="margin:0 0 8px"><button type="button" class="stayb" data-stay="${m.id}">${esc(stay.label)} (+${stay.bonus} dignitas)</button> <span class="dg-msg">or take a chance on a card:</span></p>` : `<p class="dg-msg" style="margin:0 0 8px">Pick a card. You can’t see who is behind it, and once you turn it over he is your husband.</p>`)
      + `<div class="dg-opts">` + d.map((o, i) => `<button type="button" class="dg-back" data-m="${m.id}" data-c="${i}" aria-label="Face-down husband card ${i + 1} of ${d.length}"><span class="bk" aria-hidden="true">${mystery()}<b>?</b></span><span>Turn me over</span></button>`).join('') + `</div></div>`;
  }
  function full(s) {
    const box = $('dg-full'); if (!box) return;
    const r = rankAt(s.passed), ri = RANKS.indexOf(r), nx = RANKS[ri + 1], pk = picks();
    const pct = Math.round(100 * s.passed / TOP);
    box.innerHTML =
      `<section class="dg-card"><div class="dg-now"><div class="dg-big" aria-hidden="true">${esc(r.sym)}</div><div style="flex:1;min-width:240px">`
      + `<h2>You are ${/^[AEIOU]/.test(r.name) ? 'an' : 'a'} ${esc(r.name)} <span class="dg-msg">(${esc(r.en)})</span></h2><div><b>${s.total}</b> dignitas` + (nx ? ` · pass rank quiz ${s.passed + 1} to become ${/^[AEIOU]/.test(nx.name) ? 'an' : 'a'} <b>${esc(nx.name)}</b>` : ' · the top of the ladder!') + `</div>`
      + `<div class="dg-pbar"><i style="width:${pct}%"></i></div><p style="margin:6px 0 0">${esc(r.about)}</p>${ri && window.SP && SP.user ? `<p style="margin:10px 0 0"><button type="button" class="tq-b g" data-cert="${ri}">Print my rank certificate</button> <a href="${root}../../certificates/">My Hall of Certificates</a></p>` : ''}`
      + foodBox(r) + `<div style="margin-top:10px">${ri > 0 ? husBtn(pk, '', false) : '<span class="dg-hus none"><span>💍 No husband: a slave cannot marry</span></span>'}</div></div></div></section>`
      + `<section class="dg-card" id="dg-marry"><h2>Marriage prospects</h2><p class="dg-msg">Just for fun: new prospects turn up as your family rises. The husbands are face-down cards: pick one and he is yours. The worse the husband, the more dignitas he brings, so it is a gamble. Once you turn a card, it stays turned.</p>`
      + (ri === 0 ? `<div class="dg-m"><h3>No prospects</h3><p class="why" style="margin:0">A slave cannot marry under Roman law: the best you can hope for is contubernium, an unofficial union that your master can break up by selling one of you (3.1–3.3). Earn your freedom first.</p></div>` : '')
      + MARRY.map(m => setHtml(m, ri, pk)).join('')
      + `</section>`
      + `<section class="dg-card"><h2>The ladder</h2><p class="dg-msg">From slave to proconsul. Each rank quiz you pass moves you up one.</p><ol class="dg-lad">`
      + RANKS.map((x, i) => `<li class="${i <= ri ? 'done' : ''}${i === ri ? ' now' : ''}"><span class="s" aria-hidden="true">${esc(x.sym)}</span><div><b>${esc(x.name)}</b> <span class="dg-msg">${esc(x.en)}</span><p>${esc(x.about)}</p><p class="fd">🍞 ${esc(x.week)}: ${esc(x.foods.join(' · '))}</p></div><span class="at">${i && i <= ri ? `<button type="button" class="tq-b g" data-cert="${i}">Certificate</button>` : i ? 'Rank quiz ' + i : ''}</span></li>`).join('')
      + `</ol></section>`
      + `<section class="dg-card"><h2>Where your dignitas comes from</h2><table class="dg-tbl">`
      + s.parts.map(p => `<tr><td>${esc(p.what)}${p.each && p.n > 1 ? ` <span class="dg-msg">(${p.n} × ${p.each})</span>` : ''}</td><td>${p.n * p.each}</td></tr>`).join('')
      + `<tr><td><b>Total</b></td><td>${s.total}</td></tr></table>`
      + `<div class="dg-note">Topic quizzes are the only way up a rank. This is not an assessment: you can have as many tries as you like, and you never lose a rank or any dignitas. Husbands bring dignitas, but they don’t change your rank. Your teacher can see your quiz scores. There is no leaderboard. Roman women could not hold these offices: this game bends history so that you can climb the whole ladder. Food prices are a rough guide. Sample: your marriage choices are saved on this device only.</div></section>`;
    if (window.SP && SP.user) box.insertAdjacentHTML('afterbegin', nextCard(s));
    $('dg-marry').insertAdjacentHTML('beforebegin', badgeCard(s) + `<section class="dg-card" id="dg-try"><h2>Try it</h2><p class="dg-msg">Drag to pretend you have passed more quizzes, then try the marriage prospects below. This is pretend: it doesn’t change your real rank or your real marriage choices.</p>`
      + `<input type="range" id="dg-range" min="0" max="${TOP}" step="1" value="${preview != null ? preview : real || 0}" style="width:100%" aria-label="Pretend topic quizzes passed">`
      + `<div class="row" style="margin-top:8px"><span id="dg-rv" class="dg-msg">${preview != null ? 'Pretend quizzes passed: ' + preview : 'Showing your real rank'}</span>`
      + (preview != null ? ` <button type="button" class="btn ghost" id="dg-real" style="padding:6px 14px;font-size:15px">Back to my real rank</button>` : '') + `</div></section>`);
    box.querySelectorAll('[data-tq]').forEach(b => b.addEventListener('click', () => takeQuiz(+b.dataset.tq)));
    box.querySelectorAll('[data-cert]').forEach(b => b.addEventListener('click', () => TQ.certificate(certs(s)[+b.dataset.cert - 1])));
    const every = $('dg-all'); if (every) every.addEventListener('click', () => { box.innerHTML = '<section class="dg-card"><h2>Every quiz question</h2><p>The right answer comes first here (✓). Students see the answers in a different order each time. Questions marked “new” were written for these quizzes; the rest are also in the practice quizzes on the booklet pages. The final quiz draws from all of them.</p><button type="button" class="tq-b g" id="dg-back">Back</button></section>' + TQ.all(topics).replace(/bg-card/g, 'dg-card'); $('dg-back').addEventListener('click', () => run(true)); box.scrollIntoView({ block: 'start' }); });
    const rg = $('dg-range');
    rg.addEventListener('input', () => { $('dg-rv').textContent = 'Pretend quizzes passed: ' + rg.value; });
    rg.addEventListener('change', () => { if (preview == null) { tryPicks = {}; for (const k in decks) delete decks[k]; } preview = +rg.value; run(true); });
    const back = $('dg-real'); if (back) back.addEventListener('click', () => { preview = null; tryPicks = {}; for (const k in decks) delete decks[k]; run(true); });
    // Face-down cards: the page only knows the card's place (data-c); which husband is behind it lives in deck() in this script.
    box.querySelectorAll('button[data-c]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.m, p = picks(); if (p[id]) return;
      const o = deck(MARRY.find(m => m.id === id))[+b.dataset.c]; p[id] = o.id; savePicks(p); justPicked = id; run(true);
    }));
    box.querySelectorAll('button[data-stay]').forEach(b => b.addEventListener('click', () => {
      const p = picks(); if (p[b.dataset.stay]) return; p[b.dataset.stay] = 'stay'; savePicks(p); justPicked = b.dataset.stay; run(true);
    }));
    box.querySelectorAll('button[data-undo]').forEach(b => b.addEventListener('click', () => {
      const p = picks(); delete p[b.dataset.undo]; savePicks(p); delete decks[b.dataset.undo]; justPicked = null; run(true);
    }));
    if (!hashDone && /^#dg-/.test(location.hash)) { const el = document.querySelector(location.hash); if (el) { el.scrollIntoView({ block: 'center' }); hashDone = true; } }
    if (justPicked) { const el = $('dg-' + justPicked); if (el) el.scrollIntoView({ block: 'center' }); justPicked = null; }
  }

  let last = null, autoTry = false;
  const pretend = () => sums(preview, 'Pretend quizzes passed (Try it)');
  // The next quiz, and every quiz with its badge. The teacher can open any of them, and nothing is saved.
  let topics = null, topicErr = '', quiz = -1, teach = false, account = '';
  const nextCard = s => !topics ? `<section class="dg-card"><p>${esc(topicErr || 'Loading the quizzes…')}</p></section>` : preview != null || s.passed >= TOP ? ''
    : `<section class="dg-card" style="border:3px solid #cf7a3c">${TQ.next(topics, s.passed, 'become <b>' + esc(RANKS[s.passed + 1].name) + '</b>')}</section>`;
  const badgeCard = s => !topics || !(window.SP && SP.user) ? '' : `<section class="dg-card" id="dg-quizzes"><h2>My badges</h2><p class="dg-msg">${teach ? 'You are signed in as the teacher, so you can open any quiz, and nothing is saved.' : 'One for every rank quiz you pass. Practice quizzes on the booklet pages don’t count. Get 10 out of 10 and it turns gold.'}</p>${TQ.list(topics, s.res, preview != null ? 0 : s.passed, { trial: teach })}${teach ? '<p style="margin:12px 0 0"><button type="button" class="tq-b g" id="dg-all">See every quiz question</button></p>' : ''}</section>`;
  function takeQuiz(k) {
    quiz = k; const box = $('dg-full'), was = real;
    box.innerHTML = '<section class="dg-card" style="border:3px solid #cf7a3c" id="dg-quiz"></section>';
    TQ.run($('dg-quiz'), { unit: UNIT, k, topic: topics[k], trial: teach,
      win: n => n >= TQ.PASS && !teach && k === was ? `You are now ${/^[AEIOU]/.test(RANKS[k + 1].name) ? 'an' : 'a'} <b>${esc(RANKS[k + 1].name)}</b> (${esc(RANKS[k + 1].en)}).${MARRY.some(m => m.at === RANKS[k + 1].id) ? ' A marriage prospect is waiting.' : ''}` : '',
      done: async () => { quiz = -1; if (!teach) { box.innerHTML = '<section class="dg-card"><p>Loading…</p></section>'; await TQ.flush(); preview = null; } await run(teach); box.scrollIntoView({ block: 'start' }); } });
    box.scrollIntoView({ block: 'start' });
  }
  function certs(s) {
    return RANKS.slice(1, s.passed + 1).map((x, i) => ({ name: TQ.name(), year: 'Year 11', unit: 'Roman Society', game: 'Dignitas', rank: x.name + ' (' + x.en + ')', about: x.about.replace(/ \([\d.–]+\)/g, ''), n: i + 1, of: TOP, at: (s.res[i] || {}).at,
      pic: `<svg viewBox="0 0 120 120" width="120" height="120"><circle cx="60" cy="60" r="54" fill="#cf7a3c" stroke="#140e0b" stroke-width="4"/><circle cx="60" cy="60" r="45" fill="none" stroke="#fffaf2" stroke-width="2"/><text x="60" y="78" text-anchor="middle" font-family="Georgia,serif" font-size="52" fill="#140e0b">${esc(x.sym)}</text></svg>` }));
  }
  async function run(cached) {
    const box = $('dg-full'), me = window.SP && SP.user ? SP.user.email : '';
    if (quiz >= 0 && me && me === account) return;   // signing in again in the middle of a quiz must not lose it
    quiz = -1; if (box) TQ.style();
    if (!me) {
      account = '';
      stripNote('Sign in with your school Google account to see your rank.');
      if (box) { if (preview == null) { preview = 0; autoTry = true; } full(pretend());
        box.insertAdjacentHTML('afterbegin', '<section class="dg-card"><p style="margin:0"><b>Sign in</b> with your school Google account (top right) to see your own dignitas. Until then, use Try it below to look around.</p></section>'); }
      return;
    }
    if (autoTry) { preview = null; autoTry = false; }
    try {
      if (box && account !== me) { teach = false; account = me;
        await Promise.all([topics || TQ.load(UNIT).then(t => { topics = t; }, e => { topicErr = e.message; }), SP.call('hello', {}).then(j => { teach = !!j.teacher; }, () => {})]); }
      if (!cached || !last) { if (TQ.waiting()) await TQ.flush(); last = await SP.portal(); }
      if (quiz >= 0) return;
      const s = score(last); real = s.passed;
      if (preview == null) strip(s);
      full(preview != null ? pretend() : s);
    } catch (e) {
      stripNote('Couldn’t load your dignitas just now: ' + e.message);
      if (box) box.innerHTML = '<section class="dg-card"><p>Couldn’t load your dignitas: ' + esc(e.message) + '</p></section>';
    }
  }
  // Live standing for the Games Overview on the year page (year.js calls GAMES[id].live(portal) and shows the lines).
  // On that page this file is loaded with data-live, so it only registers this and draws nothing itself.
  (window.GAMES = window.GAMES || {})[UNIT] = { live: j => { const s = score(j), r = rankAt(s.passed), h = husband(picks());
    return [{ k: 'Rank', v: r.name + ' (' + r.en + ')' }, { k: 'Topic quizzes', v: s.passed + ' of ' + TOP }, { k: 'Dignitas', v: String(s.total) },
      { k: 'Married to', v: RANKS.indexOf(r) === 0 && !h ? 'nobody: a slave cannot marry' : h ? h.o.name : 'nobody yet' }]; }, certs: j => certs(score(j)) };
  if (ME_LIVE) return;
  if (window.SP) SP.ready.push(() => run());  // every sign-in and sign-out
  run();
})();
