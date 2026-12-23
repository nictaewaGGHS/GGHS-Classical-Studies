/* Death of the Roman Republic (Year 12): "Tortoise of Vengeance", the working parts. All the words are in story.js. Dec 2026.
   Chapters: 1 Nasica, 2 Marius, 3 Sulla, 4 Pompey, 5 Caesar, 6 the Ides, 7 Octavian. S.k = the screen: pick, raise, fight, won, true, ides, day, give, knows, shell, credits.
   S.app = what the monster has eaten { P pride, G grudge, M greed, F fear }. His size is all of it added up. S.soup 0 to 6: at 6 the tortoise is soup.
   FEEDING: the food the sources say he was hungry for = +4 and no soup. Any other = +2 and 2 soup. The same food twice running = 1 less. A leaf = -2 soup.
   FIGHTING: each food is one attack, 2 + what he's eaten of it, half as much again if the enemy is weak to it, half if he's strong, half if it was also the last attack.
   His health is 5 + his size. The enemy's health = hp + 60% of the size of the monster he's left over from ("from"), so a big monster is hard to get rid of later.
   Tricks (once a fight, 1 soup each, free): trip from chapter 1, eat from chapter 3, omen from chapter 5.
   Octavian takes everything (+3), and he never gets any bigger. Look at his shadow. Chapter 7 has no soup, on purpose.
   S.snap = how things stood when the chapter began (for trying again). saved.book = the monsters raised, kept between games.
   tortoise/#1 to #7 opens one chapter (from the section pages). Saved on this device only. No server, no marking. */
(() => {
  const me = document.currentScript, $ = id => document.getElementById(id);
  const KEY = () => 'tt_' + ((window.SP && SP.who && SP.who()) || 'guest');
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY())) || {}; } catch (e) { return {}; } };
  (window.GAMES = window.GAMES || {})['y12-dr'] = { live: () => { const n = Object.keys(load().book || {}).length; return n ? [{ k: 'Monsters raised', v: n + ' of 24' }] : []; } };
  if (me && me.hasAttribute('data-live')) return;   // on the year page: only the line on the game button

  const W = window.TORT, WHO = [, 'N', 'M', 'S', 'P', 'C', '', 'O'], FOODS = ['P', 'G', 'M', 'F'], MOVES = ['omen', 'trip', 'gold', 'eat'], POT = 6, NEED = 60;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>'), any = l => l[Math.floor(Math.random() * l.length)];
  const shuffle = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const none = () => ({ P: 0, G: 0, M: 0, F: 0 }), sum = a => a.P + a.G + a.M + a.F, clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const man = () => W.MEN[WHO[S.ch]], foe = () => W.FOES[WHO[S.ch]];
  const top = (a, last) => FOODS.slice().sort((x, y) => a[y] - a[x] || (y === last) - (x === last))[0];   // a draw goes to the last thing he ate

  let S, saved, owner = null, moveFocus = false;
  const fresh = () => ({ open: true, ch: 1, k: 'raise', i: 0, soup: 0, app: none(), apps: {}, form: {}, hit: {}, q: {} });
  const save = () => { saved.run = S; try { localStorage.setItem(KEY(), JSON.stringify(saved)); } catch (e) { } };
  const to = (k, msg) => { S.k = k; S.q = {}; S.msg = msg || null; };

  // ---------- pictures
  const INK = '#140e0b';
  let SH = false;   // drawing a shadow: everything is one dark colour
  const c = x => SH ? '#24141c' : x, line = () => SH ? 'none' : INK;
  const G = (x, y, z, inner, r = 0, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -z : z} ${z})${r ? ` rotate(${r})` : ''}">${inner}</g>`;
  const P = (d, f, w = 3.5, x = '') => `<path d="${d}" fill="${f ? c(f) : 'none'}" stroke="${line()}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
  const O = (x, y, rx, ry, f, w = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c(f)}" stroke="${line()}" stroke-width="${w}"/>`;
  const eye = (x, y, r, red) => SH ? `<circle cx="${x}" cy="${y}" r="${r * .55}" fill="#ff9a4a"/>` : `<circle cx="${x}" cy="${y}" r="${r}" fill="${red ? '#ffe27a' : '#fff'}" stroke="${INK}" stroke-width="2.5"/><circle cx="${x + r * .12}" cy="${y + r * .1}" r="${r * .42}" fill="${red ? '#a8201a' : INK}"/>`;
  const lvl = n => n >= 7 ? 3 : n >= 4 ? 2 : n >= 2 ? 1 : 0;
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const LOOK = {
    N: { skin: '#e0ae84', hair: 'bald', col: '#b9b2a4', toga: '#f6f1e4', stripe: '#7a2c54' }, M: { skin: '#c98f63', hair: 'bush', col: '#8d8a86', beard: 1, toga: '#e9dcc0', stripe: '#a8432c' }, S: { skin: '#eebfa4', hair: 'curls', col: '#d9a93a', blotch: 1, toga: '#f1e8d6', stripe: '#8a2c2c' },
    P: { skin: '#e2b189', hair: 'quiff', col: '#7a4c2a', toga: '#f6f1e4', stripe: '#35518a' }, C: { skin: '#dba982', hair: 'comb', col: '#4a3324', toga: '#f6f1e4', stripe: '#7a2c54' }, O: { skin: '#f0cba8', hair: 'neat', col: '#d9b45a', toga: '#fffdf6', stripe: '#7a2c54' },
    T: { skin: '#cf9a70', hair: 'neat', col: '#3a2418', toga: '#efe3cb', stripe: '' }, A: { skin: '#c98f63', hair: 'bush', col: '#3a2418', toga: '#c8463a', stripe: '#e0b13a' }
  };
  const HAIR = {
    bald: k => P('M-50-228q-14-4-10-28 6-10 12-6zM50-228q14-4 10-28-6-10-12-6z', k), bush: k => P('M-54-232q-16-52 14-66 6-22 30-16 18-14 34 4 28 2 28 34 8 22-2 44-8-28-22-34-34 10-58 0-18 8-24 34z', k), curls: k => [[-46, -258], [-38, -282], [-16, -294], [8, -296], [30, -286], [45, -264], [-52, -236], [52, -238]].map(([x, y]) => O(x, y, 15, 14, k)).join(''),
    quiff: k => P('M-52-236q-10-44 16-58 10-36 52-26 34 8 20 34 22 12 16 48-10-22-22-28-30 6-52-6-22 8-30 36z', k), comb: k => P('M-52-232q-8-30 4-40 2 20 6 24zM52-232q8-30-4-40-2 20-6 24z', k) + P('M-46-270q30-34 88-8M-44-262q34-28 84-2', '', 4), neat: k => P('M-52-236q-6-60 52-60t52 60q-6-22-16-30-10 10-20 2-12 10-24 0-10 8-20-2-14 8-24 30z', k)
  };
  // a man, or what he's turning into. a = what he's eaten, feet at 0,0, about 300 tall
  function monster(id, a, o = {}) {
    const L = LOOK[id], p = lvl(a.P), g = lvl(a.G), m = lvl(a.M), f = lvl(a.F), skin = mix(L.skin, '#c23a22', g * .24), belly = 62 + m * 17, sh = 56 + g * 9 + p * 5; let s = '';
    if (p > 2) s += [...Array(13)].map((_, i) => { const t = Math.PI * (1.08 + i * .84 / 12) , x = Math.cos(t), y = Math.sin(t); return P(`M${x * 40} ${-190 + y * 40}L${x * 172} ${-190 + y * 172}`, '', 9) + O(x * 176, -190 + y * 176, 17, 17, i % 2 ? '#3f7d78' : '#7a4684') + O(x * 176, -190 + y * 176, 7, 7, '#e0b13a', 2); }).join('');
    if (f > 1) s += (f > 2 ? [-150, -122, 122, 150] : [-124, 124]).map((x, i) => P(`M${x} 0V-${250 + (i % 2) * 30}`, '', 7) + P(`M${x} -${290 + (i % 2) * 30}l12 44h-24z`, '#c9ccd0') + O(x, -210 - (i % 2) * 20, 19, 22, '#8f9aa6') + eye(x - 7, -212 - (i % 2) * 20, 5) + eye(x + 7, -212 - (i % 2) * 20, 5)).join('');
    if (p > 1) s += P(`M-${sh}-172q-70 90-56 172h${2 * sh + 112}q14-82-56-172z`, '#6b2f63');
    const arm = (x0, y0, x1, y1, x2, y2, col) => P(`M${x0} ${y0}Q${x1} ${y1} ${x2} ${y2}`, '', 23) + (SH ? `<path d="M${x0} ${y0}Q${x1} ${y1} ${x2} ${y2}" fill="none" stroke="#24141c" stroke-width="20" stroke-linecap="round"/>` : `<path d="M${x0} ${y0}Q${x1} ${y1} ${x2} ${y2}" fill="none" stroke="${col}" stroke-width="16" stroke-linecap="round"/>`) + O(x2, y2, 13, 13, skin);
    const coin = (x, y, r = 11) => O(x, y, r, r, '#f2c94c') + (SH ? '' : `<path d="M${x - 3} ${y - 4}v8M${x + 3} ${y - 4}v8" stroke="#8a6a1a" stroke-width="2"/>`);
    for (let i = 1; i < m; i++) [1, -1].forEach(d => { const y = -150 + i * 34, x = d * (128 + i * 8), Y = y - 60 + i * 34; s += arm(d * 50, y, d * 112, y + 20, x, Y, skin) + coin(x + d * 4, Y - 20, 13); });
    s += O(-24, -4, 22, 10, '#6b4a35') + O(24, -4, 22, 10, '#6b4a35');
    s += P(`M-${sh}-170C-${belly + 34}-110-${belly + 14}-30-${belly - 8}-6Q0 10 ${belly - 8}-6C${belly + 14}-30 ${belly + 34}-110 ${sh}-170Q0-196-${sh}-170z`, L.toga);
    if (!SH) { s += `<path d="M-${sh - 8}-166Q-6-110 ${belly - 4}-24M-${sh - 24}-172Q10-124 ${belly + 8}-60M-20-14q-6-50-26-84" fill="none" stroke="#c9b893" stroke-width="3"/>`; if (L.stripe) s += `<path d="M-${sh - 3}-164Q-14-100 ${belly - 14}-14" fill="none" stroke="${L.stripe}" stroke-width="11"/>`; }
    const ay = o.point ? -196 : -84; s += arm(-sh + 4, -156, -sh - 34, -120, -belly - 8 + (g > 1 ? -8 : 0), -82, L.toga) + arm(sh - 4, -156, sh + 36, o.point ? -170 : -120, o.point ? sh + 74 : belly + 8, ay, L.toga);
    if (m) s += coin(-belly - 8, -98) + (o.point ? '' : coin(belly + 8, -100)); if (m > 1) s += [[-86, -2], [-66, -4], [-76, -18], [78, -2], [98, -4], [88, -18]].map(q => coin(q[0], q[1])).join(''); if (m > 2) s += [[-112, -3], [-100, -19], [-90, -34], [118, -3], [106, -20], [96, -36], [108, -50]].map(q => coin(q[0], q[1])).join('');
    s += P('M-20-196h40v34q-20 14-40 0z', skin);
    if (g) { const h = [0, 30, 54, 80][g]; s += [1, -1].map(d => P(`M${d * 14}-290Q${d * (34 + h * .35)}-${294 + h * .15} ${d * (36 + h * .55)}-${288 + h}Q${d * (66 + h * .45)}-${276 + h * .4} ${d * 44}-268z`, '#5a4a40')).join(''); }
    s += O(-54, -236, 10, 14, skin) + O(54, -236, 10, 14, skin) + P('M-54-250Q-54-298 0-298T54-250Q56-182 0-180T-54-250z', skin);
    if (L.blotch && !SH) s += '<g fill="#c8483a" opacity=".5"><circle cx="-34" cy="-216" r="9"/><circle cx="-22" cy="-204" r="6"/><circle cx="34" cy="-222" r="8"/><circle cx="12" cy="-276" r="8"/><circle cx="36" cy="-206" r="5"/></g>';
    if (L.beard) s += P('M-53-236q2 60 53 62t53-62q-8 20-26 22-26-10-54 0-18-2-26-22z', L.col);
    s += HAIR[L.hair](L.col);
    const r = 9.5 + f * 2.2; s += eye(-20, -244, r, g > 2) + eye(20, -244, r, g > 2);
    if (f > 1) s += eye(-13, -273, 7.5) + eye(13, -273, 7.5); if (f > 2) s += eye(0, -288, 7) + eye(-40, -262, 6.5) + eye(40, -262, 6.5) + eye(-30, -140, 9) + eye(28, -118, 9) + eye(-6, -92, 8);
    if (!SH) { const b = 2 + g * 4; s += `<path d="M-34-${260 - b / 2 + f * 2}L-9-${258 - b + f * 2}M34-${260 - b / 2 + f * 2}L9-${258 - b + f * 2}" transform="translate(0 ${-3 - f})" stroke="${INK}" stroke-width="${5 + g}" stroke-linecap="round"/><path d="M-3-240q-7 16-6 22 6 5 13 1" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`; }
    if (g > 1 || m > 1) s += P('M-26-208Q0-200 26-208 22-184 0-184T-26-208z', '#4a1512') + (SH ? '' : [-18, -9, 0, 9, 18].map((x, i) => `<path d="M${x - 4.5}-205h9l-${g > 1 ? 4.5 : 1} ${g > 1 && i % 2 ? 15 : 8}h-${g > 1 ? 0 : 7}z" fill="${m > 1 && i % 2 ? '#f2c94c' : '#fff'}" stroke="${INK}" stroke-width="1.5"/>`).join(''));
    else if (!SH) s += `<path d="${g ? 'M-16-200q16-8 32 0' : p || m ? 'M-18-206q20 16 36-2' : f ? 'M-14-202q7-6 14 0t14 0' : 'M-13-203q13 7 26 0'}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
    if (p) s += [-1, 1].map(d => [0, 1, 2, 3].map(i => { const t = (.12 + i * .23) * 1.5, x = d * Math.sin(t) * 55, y = -246 - Math.cos(t) * 44; return `<ellipse cx="${x}" cy="${y}" rx="7" ry="13" transform="rotate(${d * (50 + i * 26)} ${x} ${y})" fill="${c('#6f8f3a')}" stroke="${line()}" stroke-width="2"/>`; }).join('')).join('');
    if (p > 1) { const k = p > 2 ? 1.35 : 1; s += G(0, -290, k, P('M-34 4l-7-34 18 16 11-26 12 24 12-24 11 26 18-16-7 34q-34 10-68 0z', '#f2c94c') + O(0, -8, 5, 6, '#a8201a', 2)); }
    return s;
  }
  const size = a => .6 + Math.min(sum(a), 20) * .02;
  const tort = (x, y, z, how, flip) => G(x, y, z, (how === 'leaf' ? P('M74-34q26-20 34 2-16 16-34-2z', '#6f8f3a', 2.5) : how === 'eat' ? P('M74-46l34-8 6 26-36 8z', '#fffdf6', 2.5) + '<path d="M82-40l20-5M84-32l20-5" stroke="#8a8272" stroke-width="2"/>' : how === 'gold' ? O(98, -12, 13, 13, '#f2c94c') : '')
    + P('M-34-6l-6 16h18l4-14zM26-6l4 16h18l-6-18z', '#8a9a5a', 3) + P('M-52-10l-16 2 14-10z', '#8a9a5a', 3) + P('M44-18q14 6 22-16 0-22 20-20 18 4 14 20-4 14-20 14-12 14-28 16z', '#8a9a5a', 3)
    + P('M-56-8Q-52-62 0-62T56-8Q0 6-56-8z', '#7a5230', 3.5) + '<path d="M-24-52l-8 24 14 20M24-52l8 24-14 20M-32-28h64M-32-28l-20 6M32-28l20 6M-10-60l-8 32M10-60l8 32" fill="none" stroke="#3a2418" stroke-width="3"/>'
    + '<circle cx="84" cy="-42" r="4.5" fill="#fff" stroke="#140e0b" stroke-width="1.5"/><circle cx="85.500" cy="-41.500" r="2" fill="#140e0b"/><path d="M75-51l14 5" stroke="#140e0b" stroke-width="3.5" stroke-linecap="round"/><path d="M84-29q9 2 14-5" fill="none" stroke="#140e0b" stroke-width="2.5" stroke-linecap="round"/>'
    + (how === 'omen' ? '<ellipse cx="86" cy="-68" rx="20" ry="6" fill="none" stroke="#f2c94c" stroke-width="4"/><path d="M-70-50l-16-8M-50-76l-8-16M0-80v-18M46-78l8-16" stroke="#f2c94c" stroke-width="5" stroke-linecap="round"/>' : ''), 0, flip);
  // the Republic: a temple that loses a column every chapter, until Octavian paints it
  const temple = (x, y, z, cols, prop) => G(x, y, z, (prop ? P('M-150-4l-60 8M-120-90l-80 92M150-90l80 92', '', 9) : '') + P('M-160 0h320v14h-320zM-146-14h292V0h-292z', '#e8dcc4') + [0, 1, 2, 3, 4, 5].map(i => { const X = -118 + i * 47; return cols.includes(i) ? P(`M${X - 13}-116h26v102h-26z`, '#f6f1e4') + `<path d="M${X - 4}-112v94M${X + 4}-112v94" stroke="#c9b893" stroke-width="3"/>` : P(`M${X - 13}-14v-${18 + i * 5 % 16}l9 8 8-12 9 9v${13 + i * 5 % 16}z`, '#d8ccb4'); }).join('') + (cols.length > 3 ? P('M-150-134h300v18h-300z', '#e8dcc4') + P('M-158-134L0-196l158 62z', '#f6f1e4') : P('M-150-134l200 30 6 18-206-32z', '#e8dcc4') + P('M70-14l80-40 14 30-20 24z', '#e8dcc4')));
  const SKY = [, ['#bfe0ea', '#dcebc8'], ['#cfe3e0', '#cfdca8'], ['#f0d9a8', '#c9c98a'], ['#f2c08a', '#b9ae72'], ['#e59a72', '#9a8a5a'], ['#a85a5a', '#6e5a48'], ['#4a4470', '#4a5a4a']], COLS = [, [0, 1, 2, 3, 4, 5], [0, 1, 2, 4, 5], [0, 1, 2, 4], [0, 1, 4, 5], [0, 4], [0], [0, 1, 2, 3, 4, 5]];
  const back = (n, w = 640, h = 400) => `<path d="M0 0h${w}v${h}H0z" fill="${SKY[n][0]}"/>${n > 5 ? '<circle cx="80" cy="60" r="24" fill="#f3ecdc"/>' : `<circle cx="${90 + n * 14}" cy="${40 + n * 16}" r="28" fill="#fff3c4"/>`}${temple(w * .76, h * .62, .72, COLS[n])}<path d="M0 ${h * .66}q${w / 2}-26 ${w} 0V${h}H0z" fill="${SKY[n][1]}"/>`;
  const svg = (inner, w, h, cls = '') => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${inner}</svg>`;
  const creature = (id, a, x, y, z, flip, o) => { if (id !== 'O') return G(x, y, z * size(a), `<g class="tt-breathe">${monster(id, a, o)}</g>`, 0, flip); SH = true; const s = monster('O', a, o); SH = false; return `<g opacity="${.35 + Math.min(sum(a), 12) * .04}">${G(x + 54, y - 4, z * (.6 + sum(a) * .032), s, 0, flip)}</g>` + G(x, y, z * .62, monster('O', none(), o), 0, flip); };
  const wax = () => P('M-90 0h180v-26h-180zM-70-26h140v-90h-140z', '#d8ccb4') + P('M-58-116q-14-40-30-40 20-26 60-26h56q40 0 60 26-16 0-30 40z', '#efe6d2') + P('M-56-236q0-66 56-66t56 66q2 74-56 76t-56-76z', '#efe6d2') + '<path d="M-38-262q18-12 32 0M38-262q-18-12-32 0M-30-240h20M10-240h20M0-244q-10 26-6 32 8 4 14 0M-22-190q22-14 44 0M-40-210q6 14 4 22M40-210q-6 14-4 22M-30-284q30-10 60 0M-24-274q24-8 48 0" fill="none" stroke="#6b5a45" stroke-width="5" stroke-linecap="round"/>' + '<g fill="#7f9a55"><circle cx="-60" cy="-290" r="12"/><circle cx="-48" cy="-300" r="9"/><circle cx="70" cy="-60" r="12"/></g>' + '<text x="0" y="-62" text-anchor="middle" font-family="Georgia,serif" font-size="25" fill="#4a3324">SINCE 509</text>';
  const rules = () => P('M-104 0v-250q0-60 104-60t104 60V0z', '#a9a294') + '<path d="M-60-232l34 10M60-232l-34 10" stroke="#140e0b" stroke-width="9" stroke-linecap="round"/><circle cx="-34" cy="-204" r="12" fill="#fff" stroke="#140e0b" stroke-width="3"/><circle cx="34" cy="-204" r="12" fill="#fff" stroke="#140e0b" stroke-width="3"/><circle cx="-34" cy="-202" r="5"/><circle cx="34" cy="-202" r="5"/><path d="M-30-164h60" stroke="#140e0b" stroke-width="7" stroke-linecap="round"/>' + ['I. NO.', 'II. ALSO NO.', 'III. TOO YOUNG.', 'IV. SEE RULE I.'].map((t, i) => `<text x="0" y="${-122 + i * 31}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="20" fill="#2a211c">${t}</text>`).join('') + '<path d="M104-250l-24 40 12 20-20 30" fill="none" stroke="#5a5048" stroke-width="4"/>';
  const enemy = (x, y, z) => { const id = WHO[S.ch]; return id === 'N' ? G(x, y, z * .74, monster('T', none(), {}), 0, 1) : id === 'M' ? G(x, y, z * .9, wax()) : id === 'P' ? G(x, y, z * .9, rules()) : id === 'O' ? G(x, y, z * .95, monster('A', { P: 4, G: 2, M: 4, F: 0 }), 0, 1) : creature(W.FOES[id].from, S.apps[W.FOES[id].from], x, y, z, 1); };
  const pot = n => svg(`<path d="M10 64l12-12M90 64L78 52" stroke="${INK}" stroke-width="5"/>${n > 2 ? `<g class="tt-steam" fill="#fff" stroke="${INK}" stroke-width="2"><circle cx="34" cy="16" r="7"/><circle cx="52" cy="8" r="6"/><circle cx="66" cy="18" r="7"/></g>` : ''}<ellipse cx="50" cy="38" rx="38" ry="10" fill="${['#d9c9b0', '#d9c9b0', '#e0b16a', '#d98f3f', '#cf6a2a', '#b8321e', '#b8321e'][n]}" stroke="${INK}" stroke-width="4"/><path d="M12 38q0 44 38 46 38-2 38-46-38 20-76 0z" fill="#4a3f3a" stroke="${INK}" stroke-width="4"/><path d="M28 94q8-14 6-${4 + n * 2} 10 6 10 14 4-10 ${n > 3 ? 4 : 2}-16 12 6 12 18 6-4 4-12 10 8 4 14z" fill="${n ? '#e8772a' : '#8a7a68'}"/>`, 100, 98);

  // ---------- bits of page
  const paras = s => String(s).split('\n').filter(Boolean).map(p => `<p class="tt-tell">${rich(p)}</p>`).join('');
  const h2 = t => `<h2 tabindex="-1">${rich(t)}</h2>`, next = t => `<p><button class="tt-go" data-do="next">${esc(t)}</button></p>`;
  const sec = n => `<a href="../${String(n).replace('.', '-')}/" target="_blank">section ${n}</a>`;
  const quote = (q, by) => `<blockquote class="tt-quote">“${esc(q.replace(/“/g, '‘').replace(/”/g, '’'))}”<small>${esc(by)}</small></blockquote>`;
  const note = m => !m ? '' : `<div class="tt-msg" aria-live="polite"><p>${rich(m.t)}</p>${m.tag ? `<p class="tt-tag ${m.best ? 'best' : ''}">${m.best ? '★ ' : ''}${rich(m.tag)}</p>` : ''}</div>`;
  const foods = a => `<ul class="tt-foods">${FOODS.map(f => `<li class="${f}"><span>${W.FOOD[f][0]}</span><i style="width:${Math.min(a[f], 10) * 10}%"></i><b>${a[f]}</b></li>`).join('')}</ul>`;
  const hp = (name, n, max, side) => `<div class="tt-hp ${side}"><b>${esc(name)}</b><span role="img" aria-label="${n} health left out of ${max}"><i class="${n / max < .3 ? 'low' : ''}" style="width:${Math.max(0, n / max * 100)}%"></i></span><small>${Math.max(0, n)} / ${max}</small></div>`;
  const form = (id, a) => W.MEN[id].form[S.form[id] || top(a)];

  const damage = f => { const w = foe(), k = w.weak === f ? 1.5 : w.strong === f ? .5 : 1; return Math.max(1, Math.round((2 + S.app[f]) * k * (S.q.last === f ? .5 : 1))); };
  const tricks = () => S.ch > 4 ? ['trip', 'eat', 'omen'] : S.ch > 2 ? ['trip', 'eat'] : ['trip'];

  const K = {
    pick: { html: () => { const m = man(), q = S.q; q.o = q.o || shuffle(m.pick.map(x => x[0])); return `<p class="tt-year">Chapter ${S.ch} of 7 · ${m.year}</p>` + note(S.msg) + (S.msg ? '' : paras(m.ask)) + `<div class="tt-cands">${q.o.map(n => { const x = m.pick.find(y => y[0] === n), no = (q.no || []).includes(n); return `<button data-pick="${esc(n)}" ${no ? 'disabled' : ''}><b>${esc(n)}</b><span>${rich(no ? x[2] : x[1])}</span></button>`; }).join('')}</div>`; },
      on: p => { const m = man(), x = m.pick.find(y => y[0] === p); if (!x) return; if (x === m.pick[0]) { to('raise'); S.i = 0; } else { (S.q.no = S.q.no || []).push(p); if (S.ch < 7) heat(1); S.msg = { t: 'Not that one. Look again.' }; } } },

    raise: { html: () => { const id = WHO[S.ch], m = man(), s = m.raise[S.i], n = sum(S.app), msg = S.msg;
        return `<p class="tt-year">Chapter ${S.ch} of 7: ${esc(m.title)} · ${m.year}</p>${note(msg)}${!msg && m.intro ? paras(m.intro) : ''}<div class="tt-grid"><div class="tt-pic">${svg(back(S.ch) + creature(id, S.app, 240, 380, 1.1) + tort(msg && msg.how === 'trip' ? 380 : 500, 384, msg && msg.how ? 1.1 : .9, msg && msg.how), 640, 400, msg && msg.up ? 'grew' : '')}
          <div class="tt-under"><b>${esc(m.name)}</b>${foods(S.app)}<p class="tt-small">${S.ch < 7 ? `Size <b>${n}</b>. ${n >= m.big ? 'He’s big enough to win a fight.' : `He needs to be about ${m.big} to win his fight.`}` : 'He hasn’t grown at all. Look at his shadow.'}</p></div></div>
          <div><h2 tabindex="-1" class="tt-q">${rich(s.say)}</h2><div class="tt-deeds">${MOVES.map(v => `<button class="${W.MOVE[v][1]}" data-pick="${v}"><b>${esc(s[v][0])}</b><small>Feeds his ${W.FOOD[W.MOVE[v][1]][1]}</small></button>`).join('')}<button class="leaf" data-pick="leaf"><b>${W.LEAF[0]}</b><small>${W.LEAF[1]}</small></button></div></div></div>`; },
      on: p => { const m = man(), s = m.raise[S.i], last = S.last; let msg;
        if (p === 'leaf') { if (S.ch < 7) { S.soup = Math.max(0, S.soup - 2); msg = { t: any(W.LEAVES.filter(x => x !== S.leaf)), how: 'leaf' }; S.leaf = msg.t; } else { S.app.P += 2; msg = { t: W.OLEAF, how: 'leaf', up: 1 }; } S.last = ''; }
        else { if (!MOVES.includes(p)) return; const f = W.MOVE[p][1];
          if (S.ch === 7) { S.app[f] += 3; msg = { t: s[p][1], how: p, up: 1, tag: S.i ? '' : W.OTASTE }; }
          else { const best = s.best === f, again = last === f; S.app[f] += (best ? 4 : 2) - (again ? 1 : 0); S.hit[WHO[S.ch] + S.i] = best ? 1 : 0; msg = { t: s[p][1], how: p, up: 1, best, tag: best ? W.TASTE.best[S.i % 2] : W.TASTE.ok + (again ? ' ' + W.TASTE.again : '') }; if (!best) heat(2); }
          S.last = S.fed = f; }
        if (S.soup >= POT) { S.lost = msg.t; return to('souped'); }
        if (++S.i < m.raise.length) { to('raise', msg); } else begin(msg); } },

    fight: { html: () => { const id = WHO[S.ch], m = man(), w = foe(), q = S.q, over = q.me <= 0 || q.it <= 0;
        return `<p class="tt-year">Chapter ${S.ch} of 7 · The fight</p>${note(S.msg)}${q.log ? '' : h2(`He’s turned into ${form(id, S.app)[0]}`) + `<p class="tt-tell">${rich(form(id, S.app)[1])}</p>`}<div class="tt-arena"><div class="tt-hps">${hp(m.name, q.me, q.meMax, 'me')}${hp(w.name, q.it, q.itMax, 'it')}</div>${svg(back(S.ch, 640, 330) + `<g class="${q.log && q.log.it ? 'tt-hurt' : ''}">${creature(id, S.app, 170, 316, .8, 0, { point: 1 })}</g><g class="${q.log && q.log.me ? 'tt-hurt' : ''}">${enemy(480, 316, .8)}</g>` + (q.log && q.log.me ? `<text class="tt-num" x="480" y="60" text-anchor="middle">-${q.log.me}</text>` : '') + (q.log && q.log.it ? `<text class="tt-num" x="150" y="60" text-anchor="middle">-${q.log.it}</text>` : '') + tort(330, 320, .62, q.log && q.log.trick), 640, 330)}</div>
          ${q.log ? `<div class="tt-log" aria-live="polite">${q.log.l.map(x => `<p>${rich(x)}</p>`).join('')}</div>` : `<p class="tt-says"><b>${W.FIGHT.word}:</b> ${rich(w.word)}</p>`}
          ${over ? next(q.it <= 0 ? 'He’s won' : 'Oh') : `<div class="tt-moves">${FOODS.map(f => `<button class="${f}" data-pick="${f}"><b>${esc(m.moves[f][0])}</b><small>${W.FOOD[f][0]}, power ${2 + S.app[f]}${q.last === f ? '. Tired: half' : ''}</small></button>`).join('')}</div><div class="tt-tricks"><b>Me:</b>${tricks().map(t => `<button data-pick="${t}" ${q.used[t] || S.soup + 1 >= POT && S.ch < 7 ? 'disabled' : ''}><b>${W.TRICK[t][0]}</b><small>${q.used[t] ? 'Done it' : W.TRICK[t][1] + (S.ch < 7 ? '. The cook might notice' : '')}</small></button>`).join('')}</div>`}`; },
      on: p => { const q = S.q, w = foe(), m = man(); if (q.me <= 0 || q.it <= 0) return; S.msg = null;
        if (W.TRICK[p]) { if (!tricks().includes(p) || q.used[p]) return; q.used[p] = 1; if (S.ch < 7) heat(1); q.log = { l: [W.TRICK[p][2]], trick: p }; if (p === 'trip') q.skip = 1; if (p === 'eat') q.half = 1; if (p === 'omen') { q.it -= 6; q.log.me = 6; } return; }
        if (!FOODS.includes(p)) return; const d = damage(p), l = [`**${m.name}: ${m.moves[p][0]}!** ${m.moves[p][1]} ${w.weak === p ? `**${W.FIGHT.weak}**` : w.strong === p ? W.FIGHT.strong : q.last === p ? W.FIGHT.tired : ''}`]; q.it -= d; q.last = p; q.log = { l, me: d };
        if (q.it <= 0) return;
        if (q.skip) { q.skip = 0; l.push(`**${w.name}** is lying on the floor. He misses his turn.`.replace(/(The Way We’ve Always Done It\*\*|Sulla’s Rules\*\*) (is|are) lying on the floor\. He misses his turn/, (x, a) => a + ' fell over. It misses its turn')); return; }
        const h = w.hits[q.turn++ % w.hits.length], e = Math.round(h[2] * (q.half ? .5 : 1)); q.me -= e; q.log.it = e; l.push(`**${w.name}: ${h[0]}!** ${h[1]}`); } },

    won: { html: () => { const id = WHO[S.ch], a = S.app, f = form(id, a); return `<div class="tt-grid"><div class="tt-pic">${svg(back(S.ch) + creature(id, a, 260, 380, 1.1) + tort(500, 384, 1.1), 640, 400)}</div><div>` + h2(f[0]) + paras(W.WON[id]) + `<p class="tt-small">★ He’s in your monster book. That’s ${Object.keys(saved.book).length} of 24.</p>` + next(S.ch < 7 ? 'What really happened?' : 'Go on') + '</div></div>'; } },

    true: { html: () => { const t = W.TRUE[S.ch], m = man(); return h2(t[0]) + `<p class="tt-tell">${rich(t[1])}</p>` + quote(t[2], t[3]) + (m ? `<h3>${W.HUNGRY[0]}</h3><ul class="tt-hungry">${m.raise.map((s, i) => `<li class="${S.hit[WHO[S.ch] + i] ? 'yes' : ''}"><b>${S.hit[WHO[S.ch] + i] ? '★' : '☆'} ${W.FOOD[s.best][0]}.</b> ${rich(s.sure)}</li>`).join('')}</ul><p class="tt-small">★ ${W.HUNGRY[1]} ☆ ${W.HUNGRY[2]}</p>` : '') + `<p class="tt-small">Read more in ${t[4].map(sec).join(', ')}.</p>` + next(S.ch === 5 ? 'He’s much too big' : 'Raise something worse'); } },

    ides: { html: () => { const I = W.IDES, q = S.q, on = q.on || [], n = count(on); q.o = q.o || shuffle(Object.keys(I.cards)); let y = 0; const base = 400 - 300 * .5 * 1.1 - 12;
        const pile = on.map((k, i) => { const w = 230 - (i % 3) * 22, x = 200 + ((i * 37) % 23) - 11, Y = base - 30 * ++y; return `<g transform="rotate(${((i * 53) % 9) - 4} ${x} ${Y})"><path d="M${x - w / 2} ${Y}h${w}v28h-${w}z" fill="${I.cards[k][1] === 'bad' ? '#f2c94c' : '#dfe8d0'}" stroke="${INK}" stroke-width="3"/><text x="${x}" y="${Y + 20}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="15" fill="${INK}">${esc(I.cards[k][3])}</text></g>`; }).join('');
        const men = [...Array(Math.min(60, n))].map((_, i) => `<path d="M${418 + (i % 12) * 18} ${306 + Math.floor(i / 12) * 19}l5-15 5 15zM${418 + (i % 12) * 18} ${306 + Math.floor(i / 12) * 19}h10" fill="#c9ccd0" stroke="${INK}" stroke-width="2"/>`).join('');
        return `<p class="tt-year">Chapter 6 of 7 · ${I.year}</p>` + (on.length ? '' : h2(I.h) + paras(I.say)) + note(S.msg) + `<div class="tt-grid"><div class="tt-pic">${svg(back(6) + G(200, 396, .55, monster('C', S.apps.C)) + pile + men, 640, 400)}<div class="tt-under"><b>${I.count}: ${n} of ${NEED}</b></div></div><div>` + (n >= NEED ? next(I.go) : `<p><b>${I.ask}</b></p><div class="tt-deeds">${q.o.filter(k => !on.includes(k)).map(k => `<button data-pick="${k}"><b>${esc(I.cards[k][0])}</b></button>`).join('')}</div>`) + '</div></div>'; },
      on: p => { const q = S.q, I = W.IDES; q.on = q.on || []; if (!I.cards[p] || q.on.includes(p) || count(q.on) >= NEED) return; q.on.push(p); const bad = I.cards[p][1] === 'bad'; S.msg = { t: I.cards[p][2], best: bad, tag: bad ? '12 more senators have bought a dagger.' : 'Nobody’s bought a dagger.' }; } },
    day: { html: () => h2(W.IDES.day[0]) + `<div class="tt-plain">${paras(W.IDES.day[1])}</div>` + next(W.IDES.day[2]) },

    give: { html: () => { const E = W.END.give; return `<div class="tt-grid"><div class="tt-pic">${svg(back(7) + creature('O', S.app, 230, 384, 1.1) + tort(520, 386, .8), 640, 400)}</div><div>` + h2(E[0]) + paras(E[1]) + next(E[2]) + '</div></div>'; } },
    knows: { html: () => { const E = W.END.knows; return `<div class="tt-grid"><div class="tt-pic">${svg(`<path d="M0 0h640v400H0z" fill="#2f2b4a"/><path d="M0 300q320-20 640 0v100H0z" fill="#3f5a44"/>` + G(210, 560, 1.5, monster('O', none())) + tort(480, 330, 1.6, '', 1), 640, 400)}</div><div>` + h2(E[0]) + paras(E[1]) + `<div class="tt-deeds">${E[2].map(x => `<button data-pick="${x[0]}"><b>${x[1]}</b></button>`).join('')}</div></div></div>`; }, on: p => { if (['bite', 'blink', 'ask'].includes(p)) to('shell', { t: W.END[p] }); } },
    shell: { html: () => note(S.msg) + `<div class="tt-grid"><div class="tt-pic">${svg('<path d="M0 0h640v400H0z" fill="#2f2b4a"/><circle cx="560" cy="60" r="22" fill="#f3ecdc"/><path d="M80 300L320 40l240 260z" fill="#ffd98a" opacity=".22"/><path d="M0 320q320-20 640 0v80H0z" fill="#3f5a44"/>' + temple(320, 330, 1.45, [0, 1, 2, 3, 4, 5], 1) + tort(560, 386, .7, '', 1), 640, 400)}</div><div>${paras(W.END.shell)}${next(W.END.shellNext)}</div></div>` },
    credits: { html: () => { const E = W.END, ids = ['N', 'M', 'S', 'P', 'C', 'O'].filter(k => S.apps[k]), keys = Object.keys(S.hit), n = keys.filter(k => S.hit[k]).length, bk = saved.book || {};
        return `<h2 tabindex="-1" class="big">${E.h}</h2><div class="tt-row">${ids.map(k => `<figure>${svg(creature(k, S.apps[k], 140, 290, .82), 280, 300)}<figcaption><b>${esc(form(k, S.apps[k])[0])}</b><small>${esc(W.MEN[k].name)}</small></figcaption></figure>`).join('')}</div>` + (keys.length ? `<p class="tt-tell">${rich(E.me.replace('{n}', n).replace('{t}', keys.length))}</p>` : '') + `<p class="tt-tell"><b>${E.none}</b></p><ul class="tt-hungry">${E.the.map(t => `<li><b>${esc(t[0])}.</b> ${esc(t[1])} <span class="tt-small">(${sec(t[2])})</span></li>`).join('')}</ul>` + quote(...E.q)
          + `<h3>${E.book}</h3><p>${E.bookSay.replace('{n}', Object.keys(bk).length)}</p><table class="tt-book"><tbody>${['N', 'M', 'S', 'P', 'C', 'O'].map(k => `<tr><th>${esc(W.MEN[k].name)}</th>${FOODS.map(f => `<td class="${bk[k + f] ? f : ''}">${bk[k + f] ? esc(W.MEN[k].form[f][0]) : '?'}</td>`).join('')}</tr>`).join('')}</tbody></table><p><button class="tt-go" data-do="restart">${E.again}</button></p><h3>${E.made[0]}</h3><div class="tt-box">${E.made[1].split('\n').map(p => `<p>${rich(p)}</p>`).join('')}</div>`; } },

    souped: { html: () => `<div class="tt-grid"><div class="tt-pic">${svg(`<path d="M0 0h640v400H0z" fill="#6e3a2d"/><path d="M0 330h640v70H0z" fill="#3a2418"/>` + G(320, 250, 1.6, tort(0, 0, 1)) + `<path d="M150 210q0 160 170 166 170-6 170-166-170 60-340 0z" fill="#4a3f3a" stroke="${INK}" stroke-width="6"/><path d="M150 210q170 60 340 0" fill="none" stroke="#e0b16a" stroke-width="14"/><g fill="#fff" class="tt-steam"><circle cx="200" cy="130" r="16"/><circle cx="440" cy="110" r="18"/><circle cx="400" cy="70" r="13"/></g>`, 640, 400)}</div><div>${h2(W.SOUPED[0])}${paras(S.lost ? S.lost : '')}${paras(W.SOUPED[1])}<p><button class="tt-go" data-do="retry">${W.SOUPED[2]}</button></p></div></div>` },
    beaten: { html: () => h2(W.BEATEN[0]) + paras(W.BEATEN[1]) + `<p><button class="tt-go" data-do="again">${W.BEATEN[2]}</button><button class="tt-go" data-do="retry">${W.BEATEN[3]}</button></p>` }
  };
  const count = on => on.filter(k => W.IDES.cards[k][1] === 'bad').length * 12;
  const heat = n => { S.soup = clamp(S.soup + n, 0, POT); };

  // ---------- drawing the page
  const css = document.createElement('style'); css.textContent = `
  .tt-wrap{max-width:1080px;margin:0 auto;padding:10px max(3vw,14px) 50px}.tt-wrap h1{font-size:clamp(26px,3vw,34px);margin:0 0 8px}.tt-wrap h1 small{font:17px Arial,sans-serif;color:#5a4636;margin-left:8px}
  .tt-card{background:#fffaf2;border:2px solid #d9c9b0;border-radius:14px;padding:16px 20px;margin:0 0 12px}.tt-card.dark{background:#efe6d4}.tt-card h2{font:29px/1.15 Georgia,serif;margin:0 0 10px;outline:0}.tt-card h2.big{font-size:38px}.tt-card h2.tt-q{font:19px/1.42 Georgia,serif;margin-bottom:12px}.tt-card h3{font:23px/1.2 Georgia,serif;margin:16px 0 6px}.tt-card p{margin:0 0 11px}
  .tt-year{font-weight:700;color:#8a3d18}.tt-tell{font:20px/1.42 Georgia,serif}.tt-small{font-size:15px;color:#5a4636}.tt-says{font:18px/1.42 Georgia,serif;background:#f3ecdc;border-radius:10px;padding:10px 16px}
  .tt-msg{background:#f3ecdc;border-left:6px solid #cf7a3c;border-radius:10px;padding:12px 16px 2px;margin:0 0 14px;font:20px/1.42 Georgia,serif}.tt-tag{font:700 16px Arial,sans-serif;color:#5a4636}.tt-tag.best{color:#8a3d18}
  .tt-pot{display:flex;align-items:center;gap:14px;background:#140e0b;color:#f3ecdc;border-radius:14px;padding:6px 18px;margin:0 0 12px;font-size:16px}.tt-pot svg{width:54px;height:54px;background:#f3ecdc;border-radius:10px;padding:3px;flex:none}.tt-pot b{color:#e08a4c}.tt-pips{display:inline-flex;gap:4px;margin:0 6px;vertical-align:-1px}.tt-pips i{width:16px;height:12px;border-radius:3px;border:1px solid #f3ecdc}.tt-pips i.on{background:#e8772a}
  .tt-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(300px,1fr);gap:18px;align-items:start}.tt-pic svg,.tt-arena svg{display:block;width:100%;height:auto;border:3px solid #140e0b;border-radius:12px}.tt-under{padding:8px 4px 0}.tt-under>b{font:700 20px Georgia,serif}
  .tt-foods{list-style:none;margin:6px 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:4px 18px}.tt-foods li{display:grid;grid-template-columns:62px 1fr 20px;gap:7px;align-items:center;font-size:15px}.tt-foods i{height:11px;border-radius:6px;border:1px solid #140e0b;background:#cf7a3c;min-width:2px;transition:width .5s}.tt-foods b{text-align:right}
  .tt-deeds,.tt-moves{display:grid;gap:8px}.tt-moves{grid-template-columns:1fr 1fr;margin:0 0 10px}.tt-wrap .tt-deeds button,.tt-moves button,.tt-tricks button,.tt-cands button{font:17px/1.25 Arial,sans-serif;text-align:left;padding:9px 14px;min-height:48px;border-radius:12px;border:2px solid #140e0b;background:#fff;color:#140e0b;cursor:pointer}.tt-wrap button small{display:block;font:14px Arial,sans-serif;color:#4a3a2e;margin-top:2px}
  .tt-wrap button.P{background:#e4d3ea}.tt-wrap button.G{background:#f3c9b8}.tt-wrap button.M{background:#f7e29b}.tt-wrap button.F{background:#cfe0e6}.tt-wrap button.leaf{background:#dbe6c4}.tt-foods .P i,.tt-book .P{background:#b98fc6}.tt-foods .G i,.tt-book .G{background:#e08a6a}.tt-foods .M i,.tt-book .M{background:#f2c94c}.tt-foods .F i,.tt-book .F{background:#8fb8c6}
  .tt-moved .tt-deeds button:hover,.tt-moved .tt-moves button:hover,.tt-moved .tt-cands button:hover:enabled,.tt-moved .tt-tricks button:hover:enabled{border-color:#cf7a3c;box-shadow:0 0 0 2px #cf7a3c}.tt-wrap button:active:enabled{transform:translateY(2px)}.tt-wrap button:focus-visible{outline:3px solid #cf7a3c;outline-offset:2px}
  .tt-cands{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.tt-cands b{display:block;font:700 22px Georgia,serif;margin-bottom:5px}.tt-cands button{padding:14px 16px;display:block}.tt-cands button:disabled{background:#e8dcc4;color:#4a3a2e;border-color:#b9a88c;cursor:default}
  .tt-arena{margin:0 auto 12px;max-width:620px}.tt-hps{display:flex;justify-content:space-between;gap:10px;margin:0 0 8px}.tt-hp{background:#fffaf2;border:2px solid #140e0b;border-radius:10px;padding:5px 11px;width:46%;font-size:16px}.tt-hp span{display:block;height:12px;background:#d9c9b0;border:1px solid #140e0b;border-radius:6px;overflow:hidden;margin:3px 0}.tt-hp i{display:block;height:100%;background:#6f8f3a;transition:width .5s}.tt-hp i.low{background:#b8321e}.tt-hp small{font-size:13px}
  .tt-log{background:#140e0b;color:#f3ecdc;border-radius:12px;padding:12px 18px 2px;font:18px/1.42 Georgia,serif;margin:0 0 12px}.tt-log b{color:#e8a06a}.tt-tricks{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.tt-tricks button{background:#dbe6c4}.tt-tricks button:disabled{background:#e8dcc4;border-color:#b9a88c;color:#5a4636;cursor:default}
  .tt-num{font:700 46px Georgia,serif;fill:#b8321e;stroke:#fff;stroke-width:7px;paint-order:stroke;animation:tt-num 1.3s ease-out forwards}
  .tt-go{font:700 20px Arial,sans-serif;background:#cf7a3c;color:#140e0b;border:0;border-radius:999px;padding:12px 28px;cursor:pointer;margin:2px 10px 8px 0}.tt-go:hover{background:#e08a4c}.tt-link{background:none;border:0;padding:4px;font:15px Arial,sans-serif;color:#8a3d18;text-decoration:underline;cursor:pointer}
  .tt-quote{border-left:5px solid #140e0b;padding:2px 0 2px 16px;margin:0 0 12px;font:italic 19px/1.4 Georgia,serif}.tt-quote small{display:block;font:14px Arial,sans-serif;color:#5a4636;margin-top:4px}.tt-hungry{list-style:none;margin:0 0 10px;padding:0}.tt-hungry li{padding:7px 0;border-top:1px solid #d9c9b0;font-size:17px;line-height:1.4}.tt-plain .tt-tell{font-size:21px;line-height:1.6;max-width:760px}.tt-goal{margin:0 0 14px;padding-left:22px;font-size:18px;line-height:1.45}
  .tt-row{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin:0 0 14px}.tt-row figure{margin:0;text-align:center;background:#f3ecdc;border-radius:10px;padding:6px}.tt-row svg{width:100%;height:auto}.tt-row b,.tt-row small{display:block;font-size:14px}.tt-box{background:#f3ecdc;border-left:5px solid #cf7a3c;border-radius:10px;padding:12px 16px;font-size:17px}.tt-box p:last-child{margin:0}
  .tt-book{border-collapse:collapse;width:100%;margin:0 0 14px;font-size:15px}.tt-book td,.tt-book th{border:1px solid #140e0b;padding:6px 8px;text-align:center}.tt-book th{text-align:left;background:#f3ecdc}
  .tt-breathe{animation:tt-breathe 2.6s ease-in-out infinite alternate}.grew .tt-breathe{animation:tt-grow .8s ease-out,tt-breathe 2.6s ease-in-out .8s infinite alternate}.tt-hurt{animation:tt-hurt .5s}.tt-steam{animation:tt-steam 1.2s ease-in-out infinite alternate}
  @keyframes tt-breathe{from{transform:scale(1,1)}to{transform:scale(1.012,1.025)}}@keyframes tt-grow{0%{transform:scale(.84)}45%{transform:scale(1.1)}70%{transform:scale(.97)}100%{transform:scale(1)}}@keyframes tt-hurt{20%,60%{transform:translateX(-9px)}40%,80%{transform:translateX(9px)}}@keyframes tt-steam{to{opacity:.35;transform:translateY(-4px)}}@keyframes tt-num{0%{opacity:0;transform:translateY(26px)}25%{opacity:1}80%{opacity:1}100%{opacity:0;transform:translateY(-14px)}}
  @media(prefers-reduced-motion:reduce){.tt-breathe,.grew .tt-breathe,.tt-hurt,.tt-steam{animation:none}.tt-num{animation:none}}
  @media(max-width:760px){.tt-grid,.tt-cands,.tt-moves{grid-template-columns:minmax(0,1fr)}.tt-row{grid-template-columns:repeat(2,1fr)}.tt-hp{font-size:13px;padding:3px 7px}.tt-foods{grid-template-columns:1fr}.tt-book{font-size:12px}.tt-book td,.tt-book th{padding:4px;overflow-wrap:anywhere}}`; document.head.appendChild(css);

  const bar = () => `<div class="tt-pot">${pot(S.ch === 7 ? 0 : S.soup)}<span><b>Soup</b><span class="tt-pips" role="img" aria-label="${S.ch === 7 ? 0 : S.soup} out of ${POT}">${[...Array(POT)].map((_, i) => `<i class="${S.ch < 7 && i < S.soup ? 'on' : ''}"></i>`).join('')}</span> ${esc(S.ch === 7 ? W.OCOOK : W.COOK[Math.min(S.soup, 5)])}</span></div>`;
  function paint() {
    const el = $('tt-game'), grave = S.k === 'day';
    el.innerHTML = S.open ? `<section class="tt-card"><div class="tt-grid"><div>${h2(W.OPEN[0])}${paras(W.OPEN[1])}</div><div class="tt-pic">${svg(back(1) + creature('N', { P: 2, G: 0, M: 2, F: 0 }, 190, 384, 1.05) + tort(440, 382, 1.7, '', 1), 640, 400)}</div></div><ul class="tt-goal">${W.OPEN.slice(2).map(t => `<li>${rich(t)}</li>`).join('')}</ul><p><button class="tt-go" data-do="open">${W.START}</button></p></section>`
      : (['pick', 'raise', 'fight'].includes(S.k) ? bar() : '') + `<section class="tt-card${grave ? ' dark' : ''}">${K[S.k].html()}</section><p><button class="tt-link" data-do="restart">Start again</button></p>`;
    if (moveFocus) { const t = el.querySelector('h2'); if (t) t.focus({ preventScroll: true }); if (el.getBoundingClientRect().top < 0) window.scrollTo(0, 0); }
    el.classList.remove('tt-moved');   // hover colours wait until the mouse moves, so nothing looks chosen
  }
  function snap() { S.snap = JSON.stringify({ ch: S.ch, k: S.k, i: S.i, soup: Math.min(S.soup, 2), apps: S.apps, form: S.form, hit: S.hit }); }
  function chapter(n) { S.ch = n; S.i = 0; S.app = none(); S.last = ''; S.soup = Math.floor(S.soup / 2); to(n === 6 ? 'ides' : n === 1 ? 'raise' : 'pick'); snap(); }
  function begin(msg) { const w = foe(); S.form[WHO[S.ch]] = top(S.app, S.fed); to('fight', msg); const itMax = w.hp + (w.from ? Math.round(sum(S.apps[w.from]) * .6) : 0), meMax = 5 + sum(S.app); S.q = { used: {}, turn: 0, me: meMax, meMax, it: itMax, itMax, last: '' }; }
  function next1() {
    if (S.k === 'fight') { if (S.q.it <= 0) { const id = WHO[S.ch]; S.apps[id] = S.app; (saved.book = saved.book || {})[id + S.form[id]] = 1; to('won'); } else to('beaten'); }
    else if (S.k === 'won') { if (S.ch < 7) to('true'); else to('give'); }
    else if (S.k === 'true') chapter(S.ch + 1);
    else if (S.k === 'ides') to('day'); else if (S.k === 'day') to('true');
    else if (S.k === 'give') to('knows'); else if (S.k === 'shell') to('credits');
  }
  function act(fn) { fn(); save(); moveFocus = true; paint(); }
  const root = $('tt-game');
  root.addEventListener('mousemove', () => root.classList.add('tt-moved'));
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
    if (d.do === 'open') return act(() => { S.open = false; });
    if (d.do === 'restart') return act(() => { S = fresh(); snap(); });
    if (d.do === 'retry') return act(() => { Object.assign(S, JSON.parse(S.snap), { app: none(), last: '', q: {}, msg: null, lost: '' }); if (S.k === 'pick') S.k = 'raise'; });
    if (d.do === 'again') return act(() => begin());
    if (d.do === 'next') return act(next1);
    if (d.pick && K[S.k].on && !S.open) act(() => K[S.k].on(d.pick));
  });
  function startAt(n) {   // from a section page: the earlier monsters are ready made
    S = fresh(); S.open = n === 1; ['N', 'M', 'S', 'P', 'C'].slice(0, n - 1).forEach((k, i) => { S.apps[k] = [{ P: 2, G: 4, M: 2, F: 2 }, { P: 4, G: 2, M: 2, F: 4 }, { P: 2, G: 7, M: 4, F: 0 }, { P: 7, G: 0, M: 4, F: 2 }, { P: 4, G: 4, M: 2, F: 2 }][i]; });
    if (n > 1) chapter(n); else snap();
  }
  function open() {
    owner = KEY(); saved = load(); S = saved.run && K[saved.run.k] && saved.run.apps ? saved.run : (S = fresh(), snap(), S);
    const d = +location.hash.slice(1); if (d >= 1 && d <= 7 && (S.open || S.ch !== d)) { startAt(d); save(); }
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);   // used once: otherwise a reload would jump back and lose the game
    moveFocus = false; paint();
  }
  open(); window.addEventListener('hashchange', open);
  if (window.SP && SP.ready) SP.ready.push(() => { if (KEY() !== owner) open(); });   // signed in as someone else
  window.TT = { state: () => S, saved: () => saved, monster, paint };   // for the test
})();
