/* Ask the Thing in the Jar: a student types a question, and the Sibyl of Cumae finds the best paragraphs in the booklets and shows them in
   the booklets' own words. It is a look-up, not an AI: it runs in the browser, and nothing anyone types is sent anywhere.
     JarFind(units)          the look-up, with no page and no network (jar/tests/ runs it alone). units = [{ id, name, ...jar.json }]
     Jar.mount(el, { year }) her card in the Gadgets tab of a year page (year.js)
     on a unit's pages       a small jar under My notes that opens her in the same place (units with @jar in pages.txt; those two sites: stupid-pots/lms.js)
   What she looks through: units/<id>/jar.json, made by tools/unit-pages/build.py (Stupid Pots and Crusty Old Buildings: site-jar.py), and the
   list of units in units/jar-units.json. She searches every unit of the year, the unit you are in first; a drop-down narrows it. Model answers aren't in jar.json, so she can't give them away. */
const JarFind = units => {
  const fold = s => s.toLowerCase().replace(/æ/g, 'ae').replace(/[‘’]/g, "'").normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const STOP = new Set(('a an the of to in on at by for from with and or but if so as is are was were be been being am do does did done doing has have had having it its this that these those there here he she they them his her their we us our you your i me my mine who whom whose what whats when where which why how can could would should will shall may might must not no any some about into onto than then too very just also up down out off over all each every both many much more most tell explain describe give show find say said list please mean means meaning meant definition define word called know get got go went going between during after before because while other another really actually exactly anything something someone one ones name s t re ve ll d dont doesnt didnt wat wot wut whos whats wheres hows pls plz idk come came comes become became becomes rid look looked').split(' '));
  const WEAK = new Set('roman romans rome greek greeks greece important importance use used happen happened happens think thought believe believed belief people person make made making thing things kind kinds type types role purpose reason example examples way ways different life ancient time times day days work worked take part involve involved look like main good inside special big hold held wrote write writing written start started end began begin'.split(' ').map(w => stem(w)));
  // Greek names are spelt two ways in the booklets (Kleon and Cleon, Hektor and Hector, Aigeus and Aegeus, Kronos and Cronus): both become the same word.
  function stem(w) { return end(w).replace(/kh/g, 'ch').replace(/k/g, 'c').replace(/ai/g, 'ae').replace(/os$/, 'us'); }
  function end(w) {
    w = w.replace(/'s$|'$/, ''); if (w.length < 4) return w;
    if (/ies$|ied$/.test(w) && w.length > 4) w = w.slice(0, -3) + 'y'; else if (/(ss|x|ch|sh|z)es$/.test(w)) w = w.slice(0, -2); else if (/[^suio]s$/.test(w)) w = w.slice(0, -1);
    if (/[aeiouy].*ing$/.test(w) && w.length > 5) w = w.slice(0, -3); else if (/[aeiouy].*[^e]ed$/.test(w) && w.length > 4) w = w.slice(0, -2);
    if (w.length > 4 && /([bdgmnprt])\1$/.test(w)) w = w.slice(0, -1);
    return w.length > 4 ? w.replace(/e$/, '') : w;
  }
  const words = s => (fold(s).match(/[a-z0-9]+(?:'[a-z]+)*/g) || []);
  const seq = s => words(s.replace(/\bthe die (?:is|was) cast\b/gi, '')).map(stem);
  // Every paragraph, with its words ready to look through.
  const docs = [], vocab = new Set(), keys = [], groups = [], oneWay = [], had = new Set();
  units.forEach(u => {
    u.parts.forEach(p => { const title = ' ' + seq(p.t).join(' ') + ' ', sec = ' ' + seq(p.s).join(' ') + ' ';
      p.p.forEach(([kind, x, head, cite, by], i) => { const q = seq((head ? head + ' ' + cite + ' ' : '') + x); q.forEach(w => vocab.add(w)); docs.push({ u, p, i, kind, x, head, cite, by, t: ' ' + q.join(' ') + ' ', n: q.length, title, sec }); }); });
    u.keys.forEach(k => { const f = k.w.map(w => seq(w)); f.forEach(s => s.forEach(w => vocab.add(w))); keys.push({ u, w: k.w, m: k.m, who: k.who, f }); if (f.length > 1) groups.push(f); });
    u.same.forEach(g => had.has('' + g + g[0].length) || !had.add('' + g + g[0].length) ? 0 : Array.isArray(g[0]) ? oneWay.push(g.map(x => x.map(seq))) : groups.push(g.map(seq)));
  });
  const N = docs.length || 1, avg = docs.reduce((a, d) => a + d.n, 0) / N;
  const same = {}; groups.forEach(g => g.forEach(f => { const k = f.join(' '); (same[k] = same[k] || []).push(...g); }));
  oneWay.forEach(([a, b]) => a.forEach(f => { const k = f.join(' '); (same[k] = same[k] || []).push(...b); }));   // a word that also finds others, but not the other way round
  const known = new Set(Object.keys(same).join(' ').split(' '));
  const longest = [...new Set([...Object.keys(same), ...keys.flatMap(k => k.f.map(f => f.join(' ')))])].filter(k => k.includes(' ')).sort((a, b) => b.split(' ').length - a.split(' ').length);
  const count = (t, s) => { let n = 0, i = -1; while ((i = t.indexOf(' ' + s + ' ', i + 1)) >= 0) n++; return n; };
  const ASKING = 'who what why when where how which was were did does the and about with that'.split(' ');   // “whi”, “waht”, “dose”: a question word gone wrong, not something to look for
  const slip = w => w.length > 2 && w.length < 7 && ASKING.some(a => a[0] === w[0] && a.length > 2 && apart(a, w) === 1);
  // How many letters apart two words are, for spelling mistakes.
  function apart(a, b) { let r = Array.from({ length: b.length + 1 }, (_, i) => i), was = null;
    for (let i = 1; i <= a.length; i++) { const x = [i]; for (let j = 1; j <= b.length; j++) { x[j] = Math.min(r[j] + 1, x[j - 1] + 1, r[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (was && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) x[j] = Math.min(x[j], was[j - 2] + 1); } was = r; r = x; }
    return r[b.length]; }
  function near(w, before, after) { if (w.length < 5) return ''; let best = [], d = w.length > 7 ? 2 : 1;
    vocab.forEach(v => { if (v[0] !== w[0] || Math.abs(v.length - w.length) > 1 || v.length < 4) return; const k = apart(w, v); if (k < d || (k === d && !best.length)) { d = k; best = [v]; } else if (k === d) best.push(v); });
    // “vestel virgins”: vestal and vessel are both one letter away, so the word beside it decides
    return best.find(v => docs.some(x => (after && x.t.includes(` ${v} ${after} `)) || (before && x.t.includes(` ${before} ${v} `)))) || best[0] || ''; }

  // A question as ideas: each one is a word (or a phrase such as "toga virilis") with the other ways of saying it.
  function ideas(q) {
    const raw = words(q), st = raw.map(stem), out = [], fixed = [];
    for (let i = 0; i < st.length;) {
      const here = longest.find(k => { const s = k.split(' '); return s.every((w, j) => st[i + j] === w); });
      if (here) { const n = here.split(' ').length; out.push(idea(here, 1)); i += n; continue; }
      if (!STOP.has(raw[i].replace(/'/g, '')) && (st[i].length > 1)) {
        let w = st[i]; if (!vocab.has(w) && !known.has(w)) { const v = near(w, st[i - 1], st[i + 1]); if (v) { fixed.push([raw[i], v]); w = v; } else if (slip(raw[i])) { i++; continue; } }
        if (!out.some(o => o.k === w)) out.push(idea(w, WEAK.has(w) ? .3 : 1));
      }
      i++;
    }
    return { out, fixed };
  }
  function idea(k, weight) {
    const alts = [[k, 1]], add = (s, w) => { if (s && !alts.some(a => a[0] === s)) alts.push([s, w]); };
    (same[k] || []).forEach(f => add(f.join(' '), .7));
    if (k.includes(' ')) k.split(' ').filter(w => !STOP.has(w) && !WEAK.has(w)).forEach(w => add(w, .3));
    // Found in how many paragraphs? A rare word says more about what the student wants than a common one.
    const df = docs.filter(d => alts.some(a => a[1] > .5 && d.t.includes(' ' + a[0] + ' '))).length, own = docs.filter(d => d.t.includes(' ' + k + ' ')).length;
    return { k, alts, idf: weight * Math.log(1 + (N - (own || df) + .5) / ((own || df) + .5)), df };
  }
  const sentences = x => x.match(/.+?(?:[.!?…]+[’”"')\]]*(?=\s|$)|$)\s*/g) || [x];
  const hit = (t, c) => Math.max(0, ...c.alts.map(([s, w]) => t.includes(' ' + s + ' ') ? w : 0));

  // What a question is after. “When” wants a date, “who” a person, “why” a reason: a paragraph with one beside the words asked about comes first.
  const DATE = /\b(?:c\. ?)?\d{1,4}(?:\/\d+)?(?: ?[–-] ?\d{1,4})? ?(?:BCE|BC|CE|AD|b\.c\.|a\.d\.)(?![a-z])|\b(?:AD|A\.D\.) ?\d{1,4}\b|\b(?:\d{1,2}(?:st|nd|rd|th)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth)[- ]century(?: BCE| CE| BC| AD)?|\b(?:\d{1,2} )?(?:January|February|March|April|May|June|July|August|September|October|November|December)(?: \d{1,4}\b)?(?! \w*ed\b)|(?<=\b(?:[Ii]n|[Bb]y|[Ff]rom|[Ss]ince|[Aa]bout|[Aa]round|[Uu]ntil|[Bb]etween|c\.) )\d{3,4}(?:[\/–-]\d+)?\b(?! (?:men|ships|people|soldiers|talents|years|days|miles|km|metres|drachm|cavalry|infantry|sesterces))|(?<=[a-z] in )[1-9]\d\b(?= [A-Z]|[,.;)])|\b(?:Ides|Kalends|Nones) of \w+|^(?:c\. )?\d{2,4}(?:\/\d+)?(?:[–-]\d+)?(?= ·)/g;
  const WHY = /\b(?:because|since|therefore|thus|reasons?|due to|so that|in order to|in case|as a result|resulted? in|led to|caused?s?|to (?:ensure|avoid|prevent|show|gain|win|get|keep|make|stop|protect|please|avenge|punish)|for fear|wanted|feared|afraid|motives?|blamed?)\b/i;
  const after = q => { const f = fold(q).trim(), w = (/^[a-z']+/.exec(f) || [''])[0], is = x => w === x || (w.length > 2 && w.length < 7 && apart(w, x) === 1 && !ASKING.includes(w));
    if (is('when') || /\b(what|which) (year|date|century|month|day)\b|\bhow long ago\b/.test(f)) return 'when';
    if (is('why') || /\b(how come|reasons? (for|why)|what (caused|causes|made)|cause of|causes of)\b/.test(f)) return 'why';
    return is('who') && !/^\S+ (is|was|are|were) (?!the .*\b(of|in|to|that|who)\b)/.test(f) ? 'who' : ''; };
  const someone = (z, C) => [...z.matchAll(/(?<=[a-z,;] )(?:the )?\p{Lu}\p{Ll}{2,}/gu)].some(m => !/^(the )?(Rom|Gree|Ath|Spart|Troj|Troy|Pers|Ital|Egypt|Book|Primary|Source|January|February|March|April|May|June|July|August|September|October|November|December)/.test(m[0]) && !C.some(c => c.alts.some(a => a[0].split(' ').includes(stem(fold(m[0]).replace(/^the /, ''))))));
  const answers = (z, type, C) => type === 'when' ? dates(z, C).length > 0 : type === 'why' ? WHY.test(z) : type === 'who' ? someone(z, C) : false;
  // “Who killed Cleitus?” is answered by “Alexander killed Cleitus” or “Cleitus was killed by Alexander”, not by “Cleitus killed him”.
  const at = (t, c) => t.map((w, i) => c.alts.some(a => a[1] > .5 && (' ' + t.slice(i).join(' ') + ' ').startsWith(' ' + a[0] + ' ')) ? i : -1).filter(i => i >= 0);
  const order = (z, C) => { const D = C.filter(c => !WEAK.has(c.k)); if (D.length < 2) return 1; const t = seq(z), A = at(t, D[0]), B = at(t, D[1]);
    return A.some(a => B.some(b => (b > a && b - a < 6) || (a > b && a - b < 6 && / (by|of) /.test(' ' + t.slice(a, a + 4).join(' ') + ' ')))) ? 1 : .3; };
  // The dates in a piece of text. With C: not “the earthquake of AD 62” when the question is about the eruption.
  const dates = (x, C) => [...x.matchAll(DATE)].filter(m => { const o = C && /(\p{L}+) (?:of|in) (?:about |c\. )?$/u.exec(x.slice(0, m.index)); return !(o && / of /.test(o[0]) && !hit(' ' + seq(o[1]).join(' ') + ' ', { alts: C.flatMap(c => c.alts) })); }).map(m => [m.index, m.index + m[0].length]);

  // “What’s the difference between X and Y?”, “compare X with Y”, “X vs Y”, “how are X and Y different?”: the two things, or nothing.
  function pair(q) {
    const f = q.replace(/[’‘]/g, "'").replace(/[?!.\s]+$/, '').trim(), D = '(?:differ\\w*|similar\\w*|alike|the same)';
    const m = /\b(?:diff?er[ae]nces?|similarit(?:y|ies)|distinction|comparison)\b.*?\bbetween\s+(.+?)\s+(?:and|&|to|vs\.?)\s+(.+)$/i.exec(f) || /\b(?:compare|contrast)\s+(?:and contrast\s+)?(.+?)\s+(?:and|&|with|to|vs\.?|versus|against)\s+(.+)$/i.exec(f)
      || new RegExp('^how\\s+(?:is|are|was|were|do|does|did)\\s+(.+?)\\s+' + D + '\\s+(?:from|to|than|with)\\s+(.+)$', 'i').exec(f) || new RegExp('^(?:how\\s+)?(?:is|are|was|were|do|does|did)\\s+(.+?)\\s+(?:and|&)\\s+(.+?)\\s+' + D + '$', 'i').exec(f) || /^(?:what about\s+)?(.+?)\s+(?:vs\.?|versus)\s+(.+)$/i.exec(f);
    if (!m) return null;
    const tidy = s => s.replace(/^(?:a|an|the|being|what|how)\s+/i, '').replace(/,?\s*(?:please|pls)$/i, '').trim(); let a = tidy(m[1]), b = tidy(m[2]);
    const place = /\s(?:in|at|according to)\s.+$/i.exec(b), tail = b.split(/\s+/).slice(1).join(' ');   // “boys and girls in Sparta”; “black and red figure”
    if (place && !/\s(?:in|at)\s/i.test(a)) a += place[0]; else if (tail && !/\s/.test(a) && docs.some(d => d.t.includes(' ' + seq(a + ' ' + tail).join(' ') + ' '))) a += ' ' + tail;
    return a && b ? [a, b] : null;
  }
  function compare([a, b], only, home) {
    const own = s => seq(s).filter(w => !STOP.has(w)).join(' '), A = ask(a, only, home, { bar: own(b) }), B = ask(b, only, home, { bar: own(a) }), main = r => r.ideas.filter(c => !WEAK.has(c.k));
    // a paragraph about both of them, if there is one
    const all = ask(a + ' ' + b, only, home, { all: 1 }).list || [], has = (t, r) => main(r).length && main(r).every(c => t.includes(' ' + c.k + ' ') || hit(t, c) >= .7);
    const both = all.find(x => x.d.n > 14 && has(x.d.t, A) && has(x.d.t, B)), used = both ? [both.d] : [];
    const C = [...A.ideas, ...B.ideas], side = (r, name) => { const f = r.found.find(x => !used.includes(x.d)); if (f) used.push(f.d); return { name, ideas: r.ideas, keys: r.keys.slice(0, 1), found: f ? [{ d: f.d, x: cut(f.d.x, r.ideas, 320) }] : [], close: r.close }; };
    return { kind: 'compare', ideas: C, fixed: [...A.fixed, ...B.fixed], both: both ? { d: both.d, x: cut(both.d.x, C, 420) } : null, sides: [side(A, a), side(B, b)] };
  }
  // “Give me a quote about sacrifice”, “a quote from Livy”, “ancient sources on helots”: only the ancient sources.
  const QUOTE = /\b(?:quot(?:e|es|ation|ations)|kwote|qoute|qoutes)\b|\b(?:ancient|primary) (?:sources?|evidence|writers?|authors?)\b|\bsources? (?:about|on|for|from|by)\b|\bancient .*\b(?:said|say|wrote|write)\b/i;
  const authors = [...new Set(docs.map(d => d.by).filter(b => b && b !== '?'))].map(b => ({ b, w: seq(b).filter(w => !/^(the|of|elder|younger|law)$/.test(w)) }));
  function quotes(q, only, home) {
    let rest = q.replace(/\b(?:quot(?:e|es|ation|ations)|kwote|qoutes?|ancient|primary|sources?|evidence|writers?|authors?|good|useful|short|some|need|want|use|essay|said|say|wrote|write)\b/gi, ' '), by = [];
    const from = /\b(?:from|by|of)\s+(?:the\s+)?(.+?)(?=\s+(?:about|on|for|where|when|saying|in)\b|[?.!]|$)/i.exec(rest);
    if (from) { const w = seq(from[1]); by = authors.filter(a => a.w.some(x => w.includes(x))).map(a => a.b); if (by.length) rest = rest.replace(from[0], ' '); }
    const mine = d => by.length ? by.includes(d.by) : d.by && d.by !== 'Dante'   /* not ancient: only when asked for by name */, topic = ideas(rest).out.some(c => !WEAK.has(c.k)), r = topic ? ask(rest, only, home, { keep: mine }) : { ideas: ideas(rest).out, fixed: [], found: [], keys: [], close: null, sure: 0 };
    if (!topic && by.length) { r.sure = 1; r.found = docs.filter(d => mine(d) && (!only || d.u.id === only) && d.n > 12).sort((a, b) => (b.u.id === home) - (a.u.id === home) || Math.abs(a.n - 60) - Math.abs(b.n - 60)).slice(0, 4).map(d => ({ d, x: cut(d.x, [], 360) })); }
    if (topic && by.length && !r.found.length) { const all = quotes('quotes by ' + by[0], only, home); return { ...all, missed: 1 }; }
    return { ...r, keys: [], kind: 'quotes', by, topic };
  }
  // The whole answer, whichever kind of question it is.
  function answer(q, only, home) {
    const two = pair(q); if (two) { const r = compare(two, only, home); if (r.sides.every(s => s.ideas.some(c => !WEAK.has(c.k))) && r.sides.some(s => s.keys.length || s.found.length)) return r; }
    if (QUOTE.test(q)) return quotes(q, only, home);
    const r = ask(q, only, home); return { ...r, kind: 'plain', undated: r.type === 'when' && r.found.length > 0 && !r.dated };
  }

  function ask(q, only, home, { keep, bar, all: every } = {}) {   // keep = which paragraphs to look at; bar = a word not to take as meaning the same (the other half of a comparison);  only = look in this unit; home = the unit whose page the student is on: its paragraphs come first when it's close
    const { out: C, fixed } = ideas(q), type = after(q); if (bar) C.forEach(c => { c.alts = c.alts.filter((a, i) => !i || !(' ' + bar + ' ').includes(' ' + a[0] + ' ')); });
    const all = C.reduce((a, c) => a + c.idf, 0), res = { ideas: C, fixed, type, keys: [], found: [], close: null, sure: 0 };
    if (!C.some(c => !WEAK.has(c.k))) return res;   // nothing to go on, such as “what did the Romans do”
    const top = Math.max(...C.map(c => c.idf)), lost = fixed.length || C.some(c => !docs.some(d => c.alts.some(a => a[1] > .5 && d.t.includes(' ' + a[0] + ' '))));   // a word the notes don't have, or a guess at one: be fussier
    // Key words the question names: their meanings come first.
    const seen = new Set();
    const mine = keys.filter(k => !only || k.u.id === only).sort((a, b) => (b.u.id === home) - (a.u.id === home)), alone = C.filter(c => !WEAK.has(c.k)).length === 1;   // alone: the question is only about that name
    C.filter(c => c.idf >= top * .45).forEach(c => { let l = mine.filter(k => (!k.who || alone) && k.f.some(f => f.join(' ') === c.k)).slice(0, 1);
      if (!l.length && alone) l = mine.filter(k => k.who && k.f.some(f => f.includes(c.k)));   // “Who is Pliny?”: there are two
      l.forEach(k => { if (!seen.has(k.m)) { seen.add(k.m); res.keys.push(k); } }); });
    res.keys = res.keys.slice(0, 2);
    const list = docs.filter(d => (!only || d.u.id === only) && (!keep || keep(d))).map(d => {
      let s = 0, got = 0, named = 0;
      C.forEach(c => {
        const each = c.alts.map(([a, w]) => { const n = count(d.t, a); return n ? w * n * 2.2 / (n + 1.2 * (.4 + .6 * d.n / avg)) : 0; }), m = Math.max(...each), tf = m + .25 * Math.min(2 * m, each.reduce((a, b) => a + b, 0) - m), inT = hit(d.title, c), inS = hit(d.sec, c);
        s += c.idf * (tf + inT * .8 + inS * .3); got += c.idf * Math.max(hit(d.t, c), inT * .9, inS * .6); named += c.idf * inT / all;
      });
      const cover = got / all; return s ? { d, cover, s: s * (.3 + .7 * cover) * (1 + .4 * named * named) * (d.u.id === home ? 1.5 : 1) * (d.kind === 's' ? .8 : 1) * Math.min(1, .5 + d.n / 50) } : null;
    }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 80).map(({ d, cover, s }) => {
      // Words close together, in a sentence or two, beat the same words scattered about.
      const S = sentences(d.x), tight = Math.max(...S.map((z, i) => z + (S[i + 1] || '')).concat(d.cite || []).map(z => { const t = ' ' + seq(z).join(' ') + ' '; return C.reduce((a, c) => a + c.idf * hit(t, c), 0) / all; }));
      const lead = ' ' + seq(S[0]).slice(0, 7).join(' ') + ' ', first = C.reduce((a, c) => a + c.idf * hit(lead, c), 0) / all;   // a paragraph that opens with it is probably about it
      // The date, the person or the reason, beside the words asked about
      const near = type ? Math.max(0, ...S.map((z, i) => { const t = ' ' + seq(z).join(' ') + ' ', named = type === 'who' ? C.map(c => hit(d.title, c)) : [], h = C.reduce((a, c, j) => a + c.idf * Math.max(hit(t, c), named[j] || 0), 0) / all; return h * (type === 'why' || named.filter(x => x > .5).length > 1 ? 1 : order(z, C)) * (answers(z, type, C) ? 1 : type === 'why' && S[i + 1] && answers(S[i + 1], type, C) ? .6 : 0); })) : 0;
      return { d, cover, s: s * (.7 + .6 * tight) * (1 + .25 * first) * (1 + (type === 'why' ? .3 : 1.2) * near * near), tight, near };
    }).sort((a, b) => b.s - a.s);
    if (every) res.list = list;
    if (!list.length) return res;
    const best = list[0]; res.sure = best.cover;
    if (best.cover + best.tight < (lost ? 1.1 : .95)) { res.close = best.d; return res; }
    const shown = list.filter((x, i) => i < 8 && x.s >= best.s * .5 && x.cover >= Math.max(.4, best.cover * .6)).slice(0, keep ? 4 : 3); res.dated = type === 'when' && shown.some(x => x.near >= .6);
    res.found = shown.map((x, i) => ({ d: x.d, x: cut(x.d.x, C, keep ? 360 : i ? 260 : 480, type) }));
    return res;
  }
  // “Who was X?” when the notes only mention X in passing: true if nothing in them says who X is, such as “the poet X” or “X was a …”.
  const WHAT = 'god|goddess|king|emperor|poet|writer|historian|author|sociologist|theorist|general|priest|priestess|hero|prophetess|character|consul|magistrate|philosopher|gladiator|tyrant|lawgiver|nymph|monster|giant|titan|warrior|witch|sophist|swineherd|queen|princess|wife|daughter|sister|brother|named|mother|father|son|successor'.split('|');
  function passing(q, r, only) {
    const m = /\b(?:is|was|were|are)\s+(.+?)\s*\??\s*$/i.exec(fold(q)), C = r.ideas.filter(c => !WEAK.has(c.k)); if (!m || !/^\s*w[a-z]{1,3}\b/.test(fold(q)) || /^\s*(what|when|where|why|wat)/.test(fold(q)) || r.keys.length || !r.found.length || !C.length || /\b(the|a|an|of|in)\b/.test(m[1])) return '';
    const name = C.map(c => c.k).join(' '), last = C[C.length - 1].k;
    if (docs.some(d => (!only || d.u.id === only) && d.title.includes(' ' + last + ' ')) || docs.filter(d => d.t.includes(' ' + last + ' ')).length > 8) return '';   // whole parts about them
    const told = docs.some(d => (!only || d.u.id === only) && d.kind === 'p' && sentences(d.x).some(z => { const w = words(z), t = w.map(stem), i = t.indexOf(last); if (i < 0) return false;
      const before = w.slice(Math.max(0, i - 3), i), after = w.slice(i + 1, i + 3); return before.some(b => WHAT.includes(b)) || (/^(is|was|were)$/.test(after[0]) && /^(a|an|the|one)$/.test(after[1])) || (i < C.length && !w.slice(i + 1, i + 6).some(a => /^(tells?|says?|describes?|supports?|mentions?|gives|shows)$/.test(a))); }));
    return told ? '' : name && m[1].replace(/\b[a-z]/g, c => c.toUpperCase());
  }
  // The part of a long paragraph that answers best: whole sentences, in the booklet's words, with … where some are left out.
  function cut(x, C, max, type) {
    if (x.length <= max * 1.25) return x;
    const S = sentences(x), v = S.map(z => { const t = ' ' + seq(z).join(' ') + ' '; return C.reduce((a, c) => a + c.idf * hit(t, c), 0) * (type && answers(z, type, C) ? 1.7 : 1); });
    let best = [0, 1, -1];
    for (let a = 0; a < S.length; a++) { let len = 0, sum = 0; for (let b = a; b < S.length; b++) { len += S[b].length; if (len > max && b > a) break; sum += v[b] + (b === a ? v[b] * .3 : 0); if (sum > best[2] + 1e-9) best = [a, b + 1, sum]; } }
    let [a, b] = best; const len = () => S.slice(a, b).join('').length;
    while (b < S.length && len() + S[b].length <= max) b++; while (a > 0 && len() + S[a - 1].length <= max) a--;
    let t = S.slice(a, b).join('').trim(); if (t.length > max * 1.6) { const at = t.lastIndexOf(' ', max * 1.4); t = t.slice(0, at) + '…'; }
    return (a ? '… ' : '') + t + (b < S.length && !/…$/.test(t) ? ' …' : '');
  }
  // Where the words are in a piece of text, to light them up: [[start, end]]
  function marks(x, C) {
    const f = fold(x); if (f.length !== x.length) return [];
    const W = [...f.matchAll(/[a-z0-9]+(?:'[a-z]+)*/g)].map(m => ({ a: m.index, b: m.index + m[0].length, s: stem(m[0]) })), out = [];
    const forms = C.filter(c => !WEAK.has(c.k)).flatMap(c => c.alts.filter(a => a[1] > .5).map(a => a[0].split(' '))).sort((a, b) => b.length - a.length);
    for (let i = 0; i < W.length; i++) { const s = forms.find(s => s.every((w, j) => W[i + j] && W[i + j].s === w)); if (s) { out.push([W[i].a, W[i + s.length - 1].b]); i += s.length - 1; } }
    return out;
  }
  return { ask, answer, marks, passing, dates };
};
if (typeof module !== 'undefined') module.exports = JarFind;

else window.Jar = (() => {
  const ROOT = new URL('../', document.currentScript.src).href, LOG = 'jar_log', LIT = 'jar_open', SP = window.SP;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const inLms = window.parent !== window, day = '?v=' + new Date().toISOString().slice(0, 10), get = u => fetch(ROOT + u + day).then(r => { if (!r.ok) throw 0; return r.json(); });
  // The jar, with the lid pushed up and somebody looking out.
  const ART = `<svg class="jar-art" viewBox="0 0 64 76" aria-hidden="true"><path d="M14 26C3 27 3 45 15 46M50 26C61 27 61 45 49 46" fill="none" stroke="#140e0b" stroke-width="4.5"/><path d="M17 20H47C47 27 54 32 54 44C54 58 43 64 41 69H23C21 64 10 58 10 44C10 32 17 27 17 20Z" fill="#cf7a3c" stroke="#140e0b" stroke-width="2.5"/><path d="M10.5 40H53.5C54 43 54 46 53.4 49H10.6C10 46 10 43 10.5 40Z" fill="#140e0b"/><path d="M13 46.500V43H17.500V45.500H21.500V43H26V45.500H30V43H34.500V45.500H38.500V43H43V45.500H47V43H51" fill="none" stroke="#e9a56f" stroke-width="1.3"/><path d="M22 69H42V73H22Z" fill="#140e0b"/><path d="M15 12H49V22H15Z" fill="#140e0b"/><g class="jar-eyes"><ellipse cx="26" cy="16.5" rx="4.2" ry="3.6" fill="#f7e9a8"/><ellipse cx="38" cy="16.5" rx="4.2" ry="3.6" fill="#f7e9a8"/><circle cx="27" cy="17" r="1.6" fill="#140e0b"/><circle cx="39" cy="17" r="1.6" fill="#140e0b"/></g><path d="M12 11L51 5L52 9.500L13 15.500Z" fill="#a8501c" stroke="#140e0b" stroke-width="2"/><path d="M28.5 7L30 2.500L34 2L35.5 6Z" fill="#a8501c" stroke="#140e0b" stroke-width="1.8"/><path d="M17.5 21.500V27M20.7 21.500V28.500M23.9 21.500V27.500M40.5 21.500V27.500M43.7 21.500V28.500M46.9 21.500V27" stroke="#140e0b" stroke-width="4" stroke-linecap="round"/><path d="M17.5 21.500V27M20.7 21.500V28.500M23.9 21.500V27.500M40.5 21.500V27.500M43.7 21.500V28.500M46.9 21.500V27" stroke="#d9d3b4" stroke-width="2.2" stroke-linecap="round"/></svg>`;
  const LINES = {
    yes: ['Fine. Here.', 'I was napping. This is what it says.', 'Seven hundred years old, and still doing homework.', 'You lifted the lid for this? Look here.', 'Yes, yes. Found it.', 'Hold the lid still. I’m reading.', 'I used to do emperors. Now I do this.', 'There. Shut the lid on your way out.'],
    maybe: ['Hmm. This is as close as I can get.', 'It’s dark in here, but I think you want this.', 'Not sure that’s what you meant. Try this.'],
    no: ['It isn’t in the notes. Put the lid back on.', 'I’ve looked. It isn’t in the notes. It’s a small jar, so it didn’t take long.', 'Not in the notes. Ask your teacher. They have legs.', 'Nothing. And now there’s a draught.'],
    two: ['You want the two of them side by side. Fine. Hold the lid.', 'Two questions for the price of one. Typical.', 'This one. And that one. I have small arms, you know.'],
    quote: ['Their words, not mine.', 'I knew some of these people. They talked too much.', 'Copy it out properly, and say who said it.'],
    noquote: ['Nobody ancient said that. Not to me, anyway.', 'No quote. I’ve been through the whole jar.'],
    vague: ['That could mean anything. Give me a name, or a word from the booklet.', 'I need more than that. A name? A festival? A chicken?']
  };
  const pick = (a, q) => a[[...q].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7) % a.length];
  // Somebody who may be talking about themselves gets a straight answer, with no jokes and no search.
  const WORRY = /\b(kill|hurt|harm|cut|hate)(ing)? ?my ?self\b|\b(want|wanna|going|need) (to )?die\b|\bsuicidal\b|\bend (my|it) (life|all)\b|\b(don'?t|do not) (want to|wanna) (live|be alive|be here|exist)\b|\bself[- ]harm\b/;
  const CARE = '<p>This one matters more than the notes. If you’re having a hard time, or you’re worried about someone, please talk to a person you trust, such as a parent, a teacher or the school counsellor.</p><p>You can also free call or text <b>1737</b>, any time, to talk with a trained counsellor. If someone is in danger now, call <b>111</b>.</p>';

  // The unit whose page this is, if it is one. Stupid Pots and Crusty Old Buildings have no window.UP.
  const site = /\/(stupid-pots|crusty-old-buildings)\//.exec(location.pathname), HOME = window.UP ? window.UP.unit : site ? (site[1] === 'stupid-pots' ? 'y13-id-pots' : 'y13-id-pompeii') : '';

  // What she looks through, read the first time someone opens her: every unit of the year that has a jar.json.
  const years = {};
  const load = year => years[year] = years[year] || list(year).then(l => Promise.all(l.map(u => get('units/' + u.id + '/jar.json').then(j => ({ ...j, id: u.id })))))
    .then(U => ({ units: U, find: JarFind(U) })).catch(e => { delete years[year]; throw e; });
  let all = null;   // the list of units, with the questions she suggests: small, so it is there before anyone asks
  const list = year => (all = all || get('units/jar-units.json').catch(e => { all = null; throw e; })).then(l => l.filter(u => u.id.split('-')[0] === year));

  // Going to the page a paragraph came from, with the paragraph lit up when it opens.
  const bare = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  function light(id, text) {
    const art = document.getElementById(id); if (!art) return; const want = bare(text).slice(0, 50);
    const p = [...art.querySelectorAll('p,blockquote,td,li,.card')].filter(e => !e.closest('.qa,.act,.tmap') && bare(e.textContent).includes(want)).pop();
    document.querySelectorAll('.jar-lit').forEach(e => e.classList.remove('jar-lit'));
    if (p) p.classList.add('jar-lit'); (p || art).scrollIntoView({ block: p ? 'center' : 'start' });
  }
  function go(e, a) {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    const id = a.dataset.u, to = new URL(a.href), T = window.COURSES ? window : inLms ? window.parent : null, here = to.pathname === location.pathname.replace(/index\.html$/, '');
    if (here) { e.preventDefault(); light(to.hash.slice(1), a.dataset.x); return; }
    try { sessionStorage.setItem(LIT, JSON.stringify([to.pathname, to.hash.slice(1), a.dataset.x])); } catch (x) { /* it opens at the right part, not lit up */ }
    if (id === HOME) return;
    // Another unit, or the Gadgets tab: open that unit's own tab at the page (as the course menu does in unit-pages.js).
    try {
      if (!T || !T.COURSES) return;
      const m = /^(y\d+-[a-z]+)-(.+)$/.exec(id), tab = m ? m[1] : id, u = T.COURSES[id.split('-')[0]].units.find(x => x.id === tab); if (!u) return;
      localStorage.setItem((SP && SP.view ? 'sv_emb:' : 'emb:') + (m ? tab + '/' + m[2] : id), a.href); e.preventDefault();
      T.location.hash = 't' + (u.terms || [1])[0] + '/' + tab + '/coursework'; T.scrollTo(0, 0);
    } catch (x) { /* the link opens by itself */ }
  }

  // Her box: in the Gadgets tab, and at the side of a unit's pages. The questions stay for this visit, on this computer only.
  function box(el, year, home) {   // home = the unit whose page this is, or nothing in the Gadgets tab
    const who = () => (SP && SP.who && SP.who()) || '';
    const kept = () => { try { const o = JSON.parse(sessionStorage.getItem(LOG)); return o && o.who === who() && o.year === year ? o.list : []; } catch (e) { return []; } };
    const keep = l => { try { sessionStorage.setItem(LOG, JSON.stringify({ who: who(), year, list: l.slice(0, 8) })); } catch (e) { /* they last until the page changes */ } };
    let asked = kept(), me = who(), J = null;
    el.innerHTML = `<form class="jar-form"><label>Ask her something<input type="text" class="jar-q" maxlength="200" autocomplete="off" placeholder="Type a question"></label><button class="btn alt">Ask</button></form>
      <div class="jar-unit"></div><div class="jar-try"></div><div class="jar-log" role="log" aria-live="polite"></div>`;
    const $ = s => el.querySelector(s), inp = $('.jar-q');
    const text = (x, C, when) => { let o = '', at = 0; [...J.find.marks(x, C), ...(when ? J.find.dates(x, C) : [])].sort((a, b) => a[0] - b[0]).filter((m, i, l) => !l.slice(0, i).some(n => n[1] > m[0])).forEach(([a, b]) => { o += esc(x.slice(at, a)) + '<mark>' + esc(x.slice(a, b)) + '</mark>'; at = b; }); return o + esc(x.slice(at)); };
    const link = (d, x, t) => `<a href="${esc(ROOT + 'units/' + d.u.id + '/' + d.p.u)}" data-u="${esc(d.u.id)}" data-x="${esc(x.replace(/^… /, '').slice(0, 90))}">${t}</a>`;
    const where = d => (J.units.length > 1 ? esc(d.u.name) + ', ' : '') + esc(d.p.n + (/\./.test(d.p.n) ? ' ' : '. ') + d.p.s) + ': ' + esc(d.p.t);
    function answer({ q, only }) {
      const say = (t, h) => `<div class="jar-a"><p class="jar-says">${esc(t)}</p>${h || ''}</div>`;
      if (WORRY.test(q.toLowerCase().replace(/’/g, "'"))) return `<div class="jar-a">${CARE}</div>`;
      const know = `<p class="jar-note">${only ? 'I was only looking in ' + esc(J.units.find(u => u.id === only).name) : 'I looked in every Year ' + year.slice(1) + ' unit'}.</p>`;
      const r = J.find.answer(q, only, home), C = r.ideas, key = k => `<div class="jar-key"><b>${esc(k.w[0])}</b>${esc(k.m)}</div>`;
      const hit = ({ d, x }) => `<div class="jar-hit">${d.kind === 's' && d.head ? `<b class="jar-src">${d.head === 'Scholar' ? '' : 'Source: '}${esc(d.head === 'Scholar' || d.head === 'Source' ? d.cite : d.head + (d.cite ? ' (' + d.cite + ')' : ''))}</b>` : ''}<p>${text(x, C, r.dated)}</p>${link(d, x, 'Read it in ' + where(d))}</div>`;
      const guess = r.fixed.length ? `<p class="jar-note">Some of that wasn’t a word I know, so I guessed the spelling.</p>` : '';
      if (r.kind === 'compare') return say(pick(LINES.two, q), guess + `<div class="jar-two">${r.sides.map(s => `<div><h3>${esc(s.name[0].toUpperCase() + s.name.slice(1))}</h3>${s.keys.map(key).join('') + s.found.map(hit).join('') || '<p class="jar-note">I can’t find anything more on this one.</p>'}</div>`).join('')}</div>` + (r.both ? '<h3>Both together</h3>' + hit(r.both) : '<p class="jar-note">Nothing in the notes puts the two together, so the comparing is up to you.</p>'));
      if (r.kind === 'quotes') { const about = r.by.length ? ' by ' + r.by.join(' or ') : '';
        if (!r.found.length) return say(r.topic || r.by.length ? pick(LINES.noquote, q) : 'A quote about what?', (r.topic || r.by.length ? `<p class="jar-note">I looked only at the ancient sources${esc(about)}. Try one word, such as a name or a place, or ask me without the word “quote”.</p>` : '') + know);
        return say(pick(LINES.quote, q), guess + (r.missed ? `<p class="jar-note">I can’t find that${esc(about)}, but this is what I do have${esc(about)}.</p>` : '') + r.found.map(({ d, x }) => `<div class="jar-hit jar-quote"><blockquote>${text(x, C)}</blockquote><p class="jar-by">${d.by === '?' ? '' : `<b>${esc(d.by)}</b>`}<span>${esc(d.cite || d.head)}</span></p>${link(d, x, 'Read it in ' + where(d))}</div>`).join('')); }
      const keys = r.keys.map(key).join('');
      if (!C.length || (!keys && !r.found.length && !r.sure && !r.close && C.every(c => c.idf < 1.5))) return say(pick(LINES.vague, q), know);
      if (!r.found.length) return say(keys ? pick(LINES.maybe, q) : pick(LINES.no, q), keys + (r.close ? `<p class="jar-note">The closest part is ${link(r.close, r.close.x, where(r.close))}.</p>` : '') + know);
      const some = J.find.passing(q, r, only);   // named in the notes, but never explained
      return say(some ? 'Somebody mentions that name, but nobody says who it is.' : pick(r.sure < .7 ? LINES.maybe : LINES.yes, q), (some ? '<p class="jar-note">Your notes don’t explain this person. Here is where the name comes up.</p>' : '') + guess + (r.undated ? '<p class="jar-note">I can’t see a date for that one. A date below may belong to something else.</p>' : '') + keys + r.found.map(hit).join(''));
    }
    const draw = () => { $('.jar-log').innerHTML = asked.map(x => `<div class="jar-turn"><p class="jar-you"><span>You asked</span>${esc(x.q)}</p>${answer(x)}</div>`).join('') + (asked.length ? '<button type="button" class="jar-clear">Clear my questions</button>' : ''); $('.jar-try').hidden = !!asked.length; };
    const stuck = () => { $('.jar-log').innerHTML = '<p class="jar-note">The lid is stuck: the notes didn’t load. Check the internet and ask again.</p>'; };
    const read = () => load(year).then(j => { if (!J) { J = j; draw(); } });
    // What to try, and the drop-down: this unit's own questions, or some from every unit in the Gadgets tab. The notes themselves come when they are needed.
    let units = null;
    const ready = () => list(year).then(l => { if (units) return; units = l;
      const mine = l.filter(u => u.id === home), some = (mine.length ? mine : l).flatMap(u => u.ask).map(a => [Math.random(), a]).sort((a, b) => a[0] - b[0]).slice(0, 3);
      $('.jar-try').innerHTML = '<span>Try:</span>' + some.map(([, a]) => `<button type="button">${esc(a)}</button>`).join(''); $('.jar-try').hidden = !!asked.length;
      if (l.length > 1) $('.jar-unit').innerHTML = `<label>Look in <select><option value="">every unit</option>${l.map(u => `<option value="${esc(u.id)}">${esc(u.name)}</option>`).join('')}</select></label>`;
      if (asked.length) return read(); }).catch(stuck);
    const ask = q => { q = q.trim(); if (!q) { inp.focus(); return; } if (!J) { $('.jar-try').hidden = true; $('.jar-log').innerHTML = '<p class="jar-note">Lifting the lid…</p>'; }
      ready().then(read).then(() => { const s = $('.jar-unit select'), only = s ? s.value : '';
        asked = [{ q, only }, ...asked.filter(x => x.q !== q || x.only !== only)].slice(0, 8); keep(asked); inp.value = ''; draw(); if (el.scrollTop) el.scrollTop = 0; }).catch(stuck); };
    inp.addEventListener('focus', () => { read().catch(() => {}); }, { once: true });
    $('form').addEventListener('submit', e => { e.preventDefault(); ask(inp.value); });
    el.addEventListener('click', e => { const b = e.target.closest('.jar-try button'), a = e.target.closest('a[data-u]');
      if (b) ask(b.textContent); if (a) { go(e, a); el.dispatchEvent(new CustomEvent('jar-go', { bubbles: true })); } if (e.target.closest('.jar-clear')) { asked = []; keep(asked); draw(); inp.focus({ preventScroll: true }); } });
    // Somebody else has signed in on this computer: their own questions, not the last student's.
    if (SP && SP.ready) SP.ready.push(() => { if (who() !== me) { me = who(); asked = kept(); inp.value = ''; if (J) draw(); } });
    return { ready, focus: () => inp.focus({ preventScroll: true }) };
  }

  const WHO = 'She is the Sibyl of Cumae, the prophetess who led Aeneas through the underworld. Apollo gave her as many years as the grains of sand in her hand, but she forgot to ask to stay young. She shrank and shrank, until she fitted in a jar.';
  const HOW = 'Ask her about anything in your units and she’ll find the best bits in your notes, word for word. She’s a look-up, not an AI: if it isn’t in the notes, she’ll say so. She can also compare two things, or find you a quote.';
  function mount(el, { year }) {
    list(year).catch(() => []).then(l => { if (!l.length || !el.isConnected || el.firstChild) return;
      el.innerHTML = `<section class="card jar"><div class="jar-top">${ART}<div><h2>Ask the Thing in the Jar</h2><p>${WHO}</p><p>${HOW}</p></div></div><div class="jar-box"></div></section>`;
      box(el.querySelector('.jar-box'), year).ready(); });
  }

  // On a unit's pages: a small jar under the My notes button. It opens her in the same column, so nothing covers the reading or the course menu.
  // My notes (units/my-notes.js) looks after opening, closing and staying on screen; the class "ask" says which of the two is showing.
  // On Stupid Pots and Crusty Old Buildings the two are tabs at the right edge (class "float"), and there is no window.UP.
  const notes = document.getElementById('cnotes');
  if (notes && HOME) {
    const tab = notes.querySelector('.nt-toggle'), row = notes.parentNode, KEY = 'jar_side', open = () => notes.classList.contains('open'), asking = () => notes.classList.contains('ask');
    notes.classList.add('with-jar');
    tab.insertAdjacentHTML('afterend', `<button type="button" class="jar-tab" aria-expanded="false" aria-controls="jar-body" aria-label="Ask the Thing in the Jar" title="Ask the Thing in the Jar">${ART}</button>`);
    notes.insertAdjacentHTML('beforeend', `<div class="jar-body jar" id="jar-body"><h2>Ask the Thing in the Jar</h2><details><summary>Who is she?</summary><p>${WHO}</p></details><p class="jar-how">${HOW}</p><div class="jar-box"></div></div>`);
    const jt = notes.querySelector('.jar-tab'), body = document.getElementById('jar-body'), b = box(body.querySelector('.jar-box'), HOME.split('-')[0], HOME);
    const show = ask => { notes.classList.toggle('ask', ask); if (window.UP) row.classList.toggle('jar-on', ask && open()); jt.setAttribute('aria-expanded', ask && open()); tab.setAttribute('aria-expanded', !ask && open());
      try { sessionStorage.setItem(KEY, ask && open() ? '1' : ''); } catch (e) { /* closed on the next page */ } if (ask && open()) b.ready(); fit(); window.dispatchEvent(new Event('resize')); };
    jt.addEventListener('click', () => { if (open() && asking()) { tab.dataset.jar = 1; tab.click(); return; } if (!open()) { tab.dataset.jar = 1; tab.click(); } show(true); b.focus(); });
    // The My notes tab itself: when she is showing it swaps to the notes instead of closing the column.
    notes.addEventListener('click', e => { if (!e.target.closest('.nt-toggle')) return;
      if (tab.dataset.jar) { delete tab.dataset.jar; return; }
      if (open() && asking()) { e.stopPropagation(); show(false); notes.querySelector('textarea').focus({ preventScroll: true }); } }, true);
    tab.addEventListener('click', () => { if (!open()) show(false); });
    notes.addEventListener('keydown', e => { if (e.key === 'Escape') setTimeout(() => show(false)); });
    body.addEventListener('jar-go', () => { if (window.innerWidth < 900 && open()) { tab.dataset.jar = 1; tab.click(); } });
    // As tall as there is room for on the screen; long answers scroll inside.
    function fit() { if (!open() || !asking()) return; let top = 0, vh = window.innerHeight;
      if (inLms) try { if (!window.parent.document.fullscreenElement) { top = window.frameElement.getBoundingClientRect().top; vh = window.parent.innerHeight; } } catch (e) { /* on its own */ }
      body.style.maxHeight = Math.max(260, vh - Math.max(0, top + notes.getBoundingClientRect().top) - 16 - tab.offsetHeight - 16) + 'px'; }
    let tick = 0; const later = () => { if (!tick) tick = requestAnimationFrame(() => requestAnimationFrame(() => { tick = 0; fit(); }));};
    window.addEventListener('scroll', later, { passive: true }); window.addEventListener('resize', later);
    if (inLms) try { const T = window.parent; T.addEventListener('scroll', later, { passive: true }); T.addEventListener('resize', later);
      window.addEventListener('pagehide', () => { T.removeEventListener('scroll', later); T.removeEventListener('resize', later); }); } catch (e) { /* on its own */ }
    let was = ''; try { was = sessionStorage.getItem(KEY); } catch (e) { /* closed */ }
    if (was && open()) show(true);
  }
  // Arriving from one of her links. The page goes to the part first (unit-pages.js), and the pictures need a moment to load.
  let lit = null; try { lit = JSON.parse(sessionStorage.getItem(LIT)); } catch (e) { /* nothing to light up */ }
  if (HOME && lit && lit[0] === location.pathname.replace(/index\.html$/, '')) { try { sessionStorage.removeItem(LIT); } catch (e) { /* it lights up again next time */ }
    const f = () => setTimeout(() => light(lit[1], lit[2]), 600); if (document.readyState === 'complete') f(); else window.addEventListener('load', f); }
  return { mount };
})();
