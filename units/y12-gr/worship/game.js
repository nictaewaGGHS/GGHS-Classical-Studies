/* Greek Religion (Year 12): "Worship Me", the working parts. All the words are in story.js. Dec 2026.
   STEPS = every screen, in order. r = booklet section (2 to 10). K[kind] = { html(step), on(what was clicked) }.
   Three numbers: S.n cultists, S.c coins, S.s suspicion (0 to 100; at 100 the mob comes). S.f = everything that she has chosen.
   S.f.dead = the graveyard, [name, epitaph]. Every dead cultist joins Philon's rival cult, which decides the Underworld ending.
   S.q = where we are inside this screen; it is emptied at every new screen.
   Dragging: anything with data-item can be dropped on anything with data-spot. Clicking one and then the other does the same.
   worship/#2 to #10 opens one step (from the section pages); earlier choices that are missing are filled in at random.
   Nothing marks the right answer before a click. Saved on this device only. No server, no marking. */
(() => {
  const me = document.currentScript, $ = id => document.getElementById(id);
  const KEY = () => 'wm_' + ((window.SP && SP.who && SP.who()) || 'guest');
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY())) || {}; } catch (e) { return {}; } };
  (window.GAMES = window.GAMES || {})['y12-gr'] = { live: () => { const b = load().best; return b ? [{ k: 'Your biggest cult', v: b.toLocaleString('en-NZ') }] : []; } };
  if (me && me.hasAttribute('data-live')) return;   // on the year page: only the line on the game button

  const W = window.WMS, esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const any = l => l[Math.floor(Math.random() * l.length)], num = n => Math.round(n).toLocaleString('en-NZ');
  const shuffle = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const mixed = l => { let a; do a = shuffle(l); while (a.every((x, i) => x === l[i])); return a; };
  const BEAST = { goose: ['the goose', 'Honk'], owl: ['the owl', 'Hoot'], hog: ['the hedgehog', 'Snuffle'], snake: ['the snake', 'Hiss'] };

  const STEPS = [
    { r: 2, k: 'ask', key: 'spot', a: W.SPOT }, { r: 2, k: 'build' }, { r: 2, k: 'philon' }, { r: 2, k: 'facts' },
    { r: 3, k: 'name' }, { r: 3, k: 'title' }, { r: 3, k: 'look' }, { r: 3, k: 'ask', key: 'runs', a: W.RUNS }, { r: 3, k: 'facts' },
    { r: 4, k: 'share' }, { r: 4, k: 'facts' },
    { r: 5, k: 'ask', key: 'what', a: W.WHAT }, { r: 5, k: 'trick', i: 0 }, { r: 5, k: 'trick', i: 1 }, { r: 5, k: 'trick', i: 2 }, { r: 5, k: 'facts' },
    { r: 6, k: 'reels' }, { r: 6, k: 'claims' }, { r: 6, k: 'facts' },
    { r: 7, k: 'line' }, { r: 7, k: 'ask', key: 'robe3', a: W.ROBE }, { r: 7, k: 'facts' },
    { r: 8, k: 'door' }, { r: 8, k: 'ask', key: 'secret', a: W.REVEAL, dark: 1 }, { r: 8, k: 'facts' },
    { r: 9, k: 'house' }, { r: 9, k: 'tidy' }, { r: 9, k: 'facts' },
    { r: 10, k: 'trial' }, { r: 10, k: 'throw' }, { r: 10, k: 'fate' }, { r: 10, k: 'under' }, { r: 10, k: 'last' }
  ].flatMap(s => s.k === 'facts' ? [s, { r: s.r, k: 'event' }, { r: s.r, k: 'join' }, { r: s.r, k: 'power' }] : [s]);
  const GAIN = { 2: 6, 3: 20, 4: 40, 5: 250, 6: 350, 7: 600, 8: 900, 9: 1200 };   // cultists for each thing done well

  let S, saved, sel = null, raf = 0, owner = null, moveFocus = false;
  const fresh = () => ({ open: true, at: 0, n: 3, c: 0, s: 0, q: {}, d: null, f: { pl: {}, dead: [], done: {} } });
  const save = () => { if (S.n > (saved.best || 0)) saved.best = Math.round(S.n); saved.run = S; try { localStorage.setItem(KEY(), JSON.stringify(saved)); } catch (e) { } };
  const step = () => STEPS[S.at];

  // ---------- words
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const T = s => { const f = S.f, b = BEAST[(f.look || {}).beast] || BEAST.goose, t = W.TITLE[2].find(x => x[1] === f.title);
    return String(s).replace(/\{n\}/g, f.name || 'the goddess').replace(/\{t\}/g, (f.name || 'The goddess') + (t ? ' ' + t[0].replace('Of', 'of') : '')).replace(/\{o\}/g, t ? t[0].replace('Of', 'of') : '').replace(/\{a\}/g, b[0]).replace(/\{A\}/g, cap(b[0])).replace(/\{s\}/gi, b[1]); };
  const paras = s => T(s).split('\n').map(p => `<p class="wm-tell">${esc(p)}</p>`).join('');
  const h2 = t => `<h2 tabindex="-1">${esc(T(t))}</h2>`;
  const next = t => `<p><button class="wm-go" data-do="next">${esc(t || 'Next')}</button></p>`;
  const more = t => `<p><button class="wm-go" data-more="1">${esc(t || 'Next')}</button></p>`;
  const sec = n => `<a href="../${n}/" target="_blank">section ${n}</a>`;

  // ---------- the three numbers
  function change(n, c, s) {
    const was = [S.n, S.c, S.s];
    S.n = Math.max(2, Math.round(S.n + n)); S.c = Math.max(0, S.c + c); S.s = Math.max(0, Math.min(100, S.s + s));
    const d = S.d || [0, 0, 0]; S.d = [d[0] + S.n - was[0], d[1] + S.c - was[1], d[2] + S.s - was[2]];
  }
  const good = r => change(GAIN[r] || 0, 5, 0), bad = () => change(-Math.ceil(S.n * .05), 0, 5);
  const die = d => { if (d && !S.f.dead.some(x => x[0] === d[0])) { S.f.dead.push(d); change(-1, 0, 0); } };

  // ---------- pictures
  const INK = '#140e0b', CLOTH = ['#cf7a3c', '#3f7d78', '#6b3f73', '#d9a93a', '#8a3d18', '#5d7a3a', '#a8566a', '#f3ecdc'];
  const beast = (k, x, y, z = 1, open) => { const b = {
    goose: `<ellipse cx="0" cy="-16" rx="19" ry="12" fill="#fff"/><path d="M-17-20l-11-7 4 14z" fill="#fff"/><path d="M11-20q9-8 6-24" fill="none" stroke="${INK}" stroke-width="10"/><path d="M11-20q9-8 6-24" fill="none" stroke="#fff" stroke-width="6"/><circle cx="17" cy="-46" r="7" fill="#fff"/>${open ? '<path d="M23-50l15-6-13 9zM23-45l14 7-15-1z" fill="#e08a4c"/>' : '<path d="M23-49l14 3-14 4z" fill="#e08a4c"/>'}<circle cx="19" cy="-48" r="1.6" fill="${INK}"/><path d="M-4-5v5h6M6-5v5h6" fill="none"/>`,
    owl: `<ellipse cx="0" cy="-24" rx="17" ry="23" fill="#b98a55"/><path d="M-14-42l-2-12 12 7zM14-42l2-12-12 7z" fill="#b98a55"/><circle cx="-7" cy="-34" r="7" fill="#fff"/><circle cx="7" cy="-34" r="7" fill="#fff"/><circle cx="-6" cy="-34" r="2.6" fill="${INK}"/><circle cx="6" cy="-34" r="2.6" fill="${INK}"/>${open ? '<path d="M-5-28l5-3 5 3zM-5-22l5 6 5-6z" fill="#d9a93a"/>' : '<path d="M-4-29h8l-4 7z" fill="#d9a93a"/>'}<path d="M-6-2v4M6-2v4"/>`,
    hog: `<path d="M-26 0q-2-30 24-30 14 0 18 14l12 12-4 4z" fill="#d9b48a"/><path d="M-26 0l-6-8 6-2-5-9 8 0-2-10 9 3 1-10 8 6 5-9 5 9 7-5 0 10 6 2-4 10z" fill="#6b4a35"/><circle cx="17" cy="-12" r="2" fill="${INK}"/><circle cx="28" cy="-5" r="3" fill="${INK}"/>${open ? `<ellipse cx="20" cy="-3" rx="5" ry="4" fill="#8a2c2c"/>` : ''}`,
    snake: `<path d="M-24-4q24 8 24-8t18-8q8-4 2-24" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M-24-4q24 8 24-8t18-8q8-4 2-24" fill="none" stroke="#5d9a55" stroke-width="9" stroke-linecap="round"/><ellipse cx="21" cy="-46" rx="10" ry="8" fill="#5d9a55"/><path d="M8-44q-4-18 13-17 16 0 13 14-6-7-13-6-8 0-13 9z" fill="#c9a13a"/><circle cx="25" cy="-46" r="1.8" fill="${INK}"/>${open ? '<path d="M27-42q8 0 7 7-7 1-9-4z" fill="#8a2c2c"/><path d="M33-38l9 2" stroke="#c03030"/>' : '<path d="M29-41h7l3-2" stroke="#c03030" fill="none"/>'}` }[k] || '';
    return `<g transform="translate(${x} ${y}) scale(${z})" stroke="${INK}" stroke-width="2" stroke-linejoin="round">${b}</g>`; };
  // the goddess (or her statue: stone = 1), feet at 0,0, about 170 tall
  function goddess(look, x, y, z = 1, stone) {
    const l = look || {}, robe = { saffron: '#e0a52e', purple: '#7a4684', sea: '#3f8d84', cow: '#fff' }[l.robe] || '#e8dcc4', skin = stone ? '#efe4cd' : '#e8b98e';
    const crown = { leaf: '<path d="M-17-148q17-14 34 0l-4-14-7 5-6-11-6 11-7-5z" fill="#e0b13a"/>', nest: '<path d="M-23-152h46l-9 13h-28z" fill="#8a6238"/><ellipse cx="0" cy="-154" rx="8" ry="6" fill="#f3ecdc"/>', sun: '<g stroke="#e08a1c" stroke-width="4"><path d="M0-172v-16M-22-164l-10-12M22-164l10-12M-28-146l-15-5M28-146l15-5"/></g><circle cx="0" cy="-152" r="20" fill="#f6c63c"/>', cake: '<path d="M-22-152h44v13h-44zM-15-166h30v14h-30zM-8-179h16v13h-16z" fill="#fbeef0"/><path d="M-22-147h44M-15-160h30" stroke="#cf6a8a" stroke-width="4"/>' };
    const hand = { spear: `<path d="M42-150v152" stroke="${INK}" stroke-width="5"/><path d="M42-176l8 26h-16z" fill="#b9c2c6"/>`, cake: '<path d="M26-96h36l-4 20h-28z" fill="#8a5a34"/><path d="M24-96q20-22 40 0z" fill="#fbeef0"/><circle cx="44" cy="-110" r="5" fill="#c03030"/>', torch: '<path d="M38-104h10l-3 50h-4z" fill="#8a6238"/><path d="M43-142q17 24 0 40-17-14-6-24 4-4 6-16z" fill="#f08a1c"/>', ladle: `<path d="M42-124v70" stroke="${INK}" stroke-width="5"/><path d="M28-138h28q-2 18-14 18t-14-18z" fill="#9aa3a6"/>` };
    return `<g transform="translate(${x} ${y}) scale(${z})" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round">
      ${l.crown === 'sun' ? crown.sun : ''}<path d="M-14-128q-14 26-6 44M14-128q14 26 6 44" fill="none" stroke="#5a3420" stroke-width="9"/>
      <path d="M-18-100h36l16 100h-68z" fill="${robe}"/>${l.robe === 'cow' ? `<g fill="${INK}" stroke="none"><ellipse cx="-10" cy="-30" rx="9" ry="13"/><ellipse cx="13" cy="-62" rx="8" ry="11"/><ellipse cx="14" cy="-14" rx="10" ry="8"/><ellipse cx="-8" cy="-80" rx="6" ry="5"/></g>` : '<path d="M-8-60l-8 58M8-60l8 58" fill="none" stroke-width="1.5"/>'}
      <path d="M-19-74h38" stroke="#e0b13a" stroke-width="5"/>
      <path d="M-18-98l-22 32 20 10" fill="none" stroke="${INK}" stroke-width="12"/><path d="M-18-98l-22 32 20 10" fill="none" stroke="${skin}" stroke-width="8"/>
      ${hand[l.hand] || ''}<path d="M18-98l24 20" fill="none" stroke="${INK}" stroke-width="12"/><path d="M18-98l24 20" fill="none" stroke="${skin}" stroke-width="8"/>
      <path d="M-5-112h10v14h-10z" fill="${skin}"/><ellipse cx="0" cy="-126" rx="16" ry="18" fill="${skin}"/><path d="M-17-128q2-20 17-20t17 20q-8-10-17-10t-17 10z" fill="#5a3420"/>
      <path d="M-9-127h5M4-127h5" stroke-width="3"/><path d="M-6-116q7 5 12-1" fill="none"/>${l.crown && l.crown !== 'sun' ? crown[l.crown] : ''}</g>`; }
  const person = (x, y, i, z = 1, extra = '') => `<g transform="translate(${x} ${y}) scale(${z})" stroke="${INK}" stroke-width="2"><path d="M-7-26h14l5 26h-24z" fill="${CLOTH[i % 8]}"/><circle cx="0" cy="-34" r="8" fill="${['#e8b98e', '#b87a4c', '#d9a070', '#8a5a3a'][(i * 7) % 4]}"/><path d="M-8-36q8-12 16 0" fill="${['#3a2418', '#8a6238', '#cfc4b0'][(i * 5) % 3]}"/>${z > 1.2 ? '<path d="M-3.4-34h.1M3.4-34h.1" stroke-linecap="round" stroke-width="2.4"/><path d="M-3-29.6q3 2 6 0" fill="none" stroke-width="1.2"/>' : ''}${extra}</g>`;
  const ghost = (x, y, z = 1, chain) => `<g transform="translate(${x} ${y}) scale(${z})" stroke="${INK}" stroke-width="1.6"><path d="M-10 0v-22q0-13 10-13t10 13v22l-5-5-5 5-5-5z" fill="#eaf3f4" opacity=".92"/><circle cx="-4" cy="-23" r="2" fill="${INK}"/><circle cx="4" cy="-23" r="2" fill="${INK}"/><ellipse cx="0" cy="-16" rx="2" ry="3" fill="${INK}"/>${chain ? '<path d="M-7-10q7 5 14 0" stroke="#e0b13a" stroke-width="3" fill="none"/>' : ''}</g>`;
  const stoneG = (x, y) => `<path d="M${x} ${y}v-16q0-8 8-8t8 8v16z" fill="#b9b2a4" stroke="${INK}" stroke-width="2"/>`;
  const svg = (w, h, inner, cls = '') => `<svg viewBox="0 0 ${w} ${h}" class="${cls}" aria-hidden="true">${inner}</svg>`;

  const TEMPLE = (look, big) => `<g stroke="${INK}" stroke-width="2.5"><path d="M112 196h176v10h-176z" fill="#d8ccb4"/><path d="M124 104h152v92h-152z" fill="#4a352a"/>${look ? goddess(look, 200, 194, big ? .5 : .46, 1) : ''}${[122, 160, 226, 264].map(x => `<path d="M${x} 104h14v92h-14z" fill="#f3ecdc"/>`).join('')}<path d="M112 92h176v12h-176z" fill="#e8dcc4"/><path d="M106 92l94-42 94 42z" fill="#cf7a3c"/></g>`;
  const ALTAR = `<path d="M424 204v-32h-6v-9h70v9h-6v32z" fill="#e8dcc4" stroke="${INK}" stroke-width="2.5"/>`;
  const FIRE = `<g class="wm-smoke"><path d="M452 150q-16-24 4-44t-2-48" fill="none" stroke="#fff" stroke-width="12" opacity=".6" stroke-linecap="round"/></g><path d="M453 132q18 20 6 31h-14q-14-12 8-31z" fill="#f08a1c" stroke="${INK}" stroke-width="2"/>`;
  const BASIN = `<path d="M628 206l6-28h-14v-8h44v8h-14l6 28z" fill="#d8ccb4" stroke="${INK}" stroke-width="2.5"/><ellipse cx="642" cy="170" rx="19" ry="4" fill="#7fb8c4" stroke="${INK}"/>`;
  const STONES = Array.from({ length: 17 }, (_, i) => i > 14 ? '' : `<path d="M${22 + i * 46} 232v-14q0-6 7-6t7 6v14z" fill="#a89c88" stroke="${INK}" stroke-width="2"/>`).join('');
  function scene(o = {}) {   // the sanctuary, with whatever has been built so far
    const f = S.f, pl = o.pl || f.pl, night = o.night, big = f.statues || 0, L = f.look;
    const back = { cliff: '<path d="M0 150h860v60H0z" fill="#5b93ad"/><path d="M690 150l24-9 24 9z" fill="#fff" stroke="#140e0b" stroke-width="2"/>', spring: [40, 95, 330, 380, 540, 720, 790, 836].map(x => `<path d="M${x} 188v-34M${x - 26} 160l26-64 26 64z" fill="#4f7a4a" stroke="${INK}" stroke-width="2"/>`).join('') + '<path d="M700 200q60-20 160 0v14H700z" fill="#7fb8c4"/>', market: `<path d="M560 190v-60h90v60zM670 190v-46h80v46z" fill="#d9b48a" stroke="${INK}" stroke-width="2"/><path d="M552 130h106l-12-20h-82zM662 144h96l-12-18h-72z" fill="#a8566a" stroke="${INK}" stroke-width="2"/><g fill="#9ab4bc" stroke="${INK}" stroke-width="1.5">${[580, 604, 628, 690, 716].map(x => `<path d="M${x} 158q8-9 16 0l6-5v10l-6-5q-8 9-16 0z"/>`).join('')}</g>` }[f.spot] || '';
    const graves = o.nograves ? '' : f.dead.slice(0, 11).map((d, i) => stoneG(8 + (i % 4) * 24, 188 - Math.floor(i / 4) * 0 + (i > 3 ? (i > 7 ? 26 : 13) : 0))).join('');
    return svg(860, 250, `<path d="M0 0h860v250H0z" fill="${night ? '#2b2440' : '#bfdde4'}"/>${night ? '<circle cx="770" cy="46" r="24" fill="#f3ecdc"/>' : '<circle cx="786" cy="48" r="28" fill="#f6c63c"/>'}${back}<path d="M0 186q430-18 860 6v58H0z" fill="${night ? '#4d4a3a' : '#c9b06f'}"/>
      ${big ? goddess(L, 356, 206, [0, .8, .98, 1.12][big], 1) : ''}${graves}${pl.temple ? TEMPLE(L) : ''}${pl.altar ? ALTAR + (o.fire ? FIRE : '') : ''}${pl.basin ? BASIN : ''}${pl.stones ? STONES : ''}${o.top || ''}`, 'wm-scene'); }

  function crowd() {   // the followers along the bottom of every screen: question marks = suspicion, ghosts float above them
    const n = S.n <= 12 ? S.n : Math.min(44, Math.round(12 + Math.log10(S.n / 12) * 10)), g = Math.min(14, S.f.dead.length), w = 860 / (n + 1), q = Math.round(n * S.s / 100), d = S.d && S.d[0];
    const folk = Array.from({ length: n }, (_, i) => `<g class="${S.anim === 'bow' ? 'bow' : d > 0 && i > n - 7 ? 'in' : ''}" style="animation-delay:${(i % 7) * 60}ms">${person(w * (i + 1), 96 - (i % 3) * 4, i * 3 + 1, .92)}${(i * 5) % n < q ? `<text x="${w * (i + 1) - 6}" y="${46 - (i % 3) * 4}" font="" class="wm-q">?</text>` : ''}</g>`).join('');
    const run = d < 0 ? Array.from({ length: Math.min(6, -d) }, (_, i) => `<g class="run" style="animation-delay:${i * 130}ms">${person(640 + i * 26, 98, i + 3, .92)}</g>`).join('') : '';
    return svg(860, 100, `${Array.from({ length: g }, (_, i) => `<g class="float" style="animation-delay:-${i * 700}ms">${ghost(40 + i * 59, 42, .85, !i)}</g>`).join('')}${folk}${run}`, 'wm-crowd'); }

  const ICON = { aunt: () => person(40, 66, 2, 1.4, '<path d="M-9-40q9-12 18 0" fill="none" stroke="#5d7a3a" stroke-width="4"/>'), keeper: () => person(36, 66, 1, 1.4) + `<path d="M62 14v44M54 66l8-12 8 12z" stroke="${INK}" stroke-width="3" fill="#d9a93a"/>`, officials: () => person(24, 66, 7, 1.3) + person(56, 66, 7, 1.3, '<path d="M-8-22h16" stroke="#8a3d18" stroke-width="4"/>'), crowd: () => [14, 34, 54, 70].map((x, i) => person(x, 60 + (i % 2) * 7, i * 3 + 1, 1.05)).join(''),
    bulls: () => `<g stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"><path d="M10 62v-30q0-8 10-8h34l6-10 14 6 2 12-10 6-4 24h-7v-14H24v14z" fill="#fff"/><path d="M60 14l-5-9M70 15l8-7" fill="none"/><path d="M50 24q8 18 16 12" fill="none" stroke="#a8566a" stroke-width="4"/></g><circle cx="68" cy="21" r="2"/>` };
  const icon = k => svg(80, 70, ICON[k](), 'wm-icon');
  const GUEST = { pig: (c) => person(110, 176, 1, 3, '<path d="M-14-6v8M-8-2v8M10-4v9" stroke="#3f8fb0"/>') + `<g transform="translate(178 172)" stroke="${INK}" stroke-width="3"><path d="M-22 0v-14q0-16 20-16h14q18 0 18 16V0h-8v-8h-34v8z" fill="#f0a9b4"/><circle cx="28" cy="-20" r="6" fill="#e58a9a"/><circle cx="16" cy="-24" r="2" fill="${INK}"/></g>`,
    axe: () => person(120, 176, 0, 3) + `<path d="M168 174V84" stroke="#8a6238" stroke-width="8"/><path d="M166 86q34-12 32 26-20-6-32-2z" fill="#b9c2c6" stroke="${INK}" stroke-width="3"/>`, pen: () => person(120, 176, 5, 3) + `<path d="M146 118h42v32h-42z" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M152 127h28M152 136h20M186 108l10-20" stroke="${INK}" stroke-width="3"/>`,
    cam: () => person(120, 176, 6, 3, `<path d="M-12-42h24l4 4h-32z" fill="#f3ecdc"/>`) + `<path d="M100 104h40v26h-40z" fill="#333"/><circle cx="120" cy="117" r="9" fill="#9ac" stroke="#fff" stroke-width="2"/>`, old: () => person(120, 176, 4, 3, '<path d="M-6-28q6 16 12 0z" fill="#fff"/><path d="M-5-10l5 3-5 3zM4-6l5 2-3 3z" fill="#140e0b"/>'), cheese: () => person(120, 176, 3, 3) + '<g fill="none" stroke="#8a9a3a" stroke-width="5"><path d="M60 120q-14-16 0-32t0-32M180 120q14-16 0-32t0-32M206 140q14-16 0-32"/></g>' };

  // ---------- screens
  // a choice of three: [button, id, 1 = good, what happens, death]
  function askHtml(title, text, opts, picked, extra = '') {
    const o = opts.find(x => x[1] === picked);
    return h2(title) + (o ? `<p class="wm-said">${esc(T(o[0]))}</p>${paras(o[3])}${next()}` : paras(text) + `<div class="wm-btns">${opts.map(x => `<button data-pick="${x[1]}">${esc(T(x[0]))}</button>`).join('')}</div>`) + extra; }
  function askOn(opts, id, r, key) { const o = opts.find(x => x[1] === id); if (!o || S.q.id) return; S.q.id = id; S.f[key] = id; o[2] ? good(r) : bad(); if (o[4]) die(o[4]); }
  // one thing at a time, sent to one of a few places
  const tray = (id, label) => `<button class="wm-item" data-item="${id}">${esc(label)}</button>`;
  const bins = (list, cls = '') => `<div class="wm-bins ${cls}">${list.map(([id, l, small]) => `<button data-spot="${id}"><b>${esc(l)}</b>${small ? `<span>${esc(small)}</span>` : ''}</button>`).join('')}</div>`;
  const count = (i, n) => `<p class="wm-small">${i + 1} of ${n}</p>`;

  const SPOTXY = { west: [12, 28, 24, 52], middle: [43, 50, 18, 34], gate: [68, 50, 18, 34], edge: [1, 84, 84, 15] };
  const ROOMXY = { store: [3, 12, 28, 38], hearth: [35, 12, 30, 38], yard: [15, 54, 55, 42], door: [74, 40, 24, 56] };
  const HG = { apollo: (x, y) => `<path d="M${x - 11} ${y}v-46q11-14 22 0v46z" fill="#e8dcc4"/><path d="M${x - 5} ${y - 38}h3M${x + 3} ${y - 38}h3M${x - 4} ${y - 28}h9" stroke-width="3"/>`, fence: (x, y) => `<path d="M${x - 26} ${y}v-28h-5v-8h62v8h-5v28z" fill="#e8dcc4"/><path d="M${x - 9} ${y - 20}h5M${x + 5} ${y - 20}h5M${x - 6} ${y - 9}q6-5 13 0" stroke-width="3" fill="none"/>`, jar: (x, y) => `<path d="M${x - 10} ${y}q-20-22-4-44v-7h28v7q16 22-4 44z" fill="#cf7a3c"/><path d="M${x - 17} ${y - 38}h34" stroke="#fff" stroke-width="9"/><path d="M${x - 6} ${y - 22}h4M${x + 5} ${y - 22}h4" stroke-width="3"/>`, hestia: (x, y) => `<path d="M${x - 26} ${y}v-10h52v10z" fill="#a89c88"/><path d="M${x} ${y - 58}q28 32 12 48h-24q-18-18 12-48z" fill="#f08a1c"/><path d="M${x - 7} ${y - 24}h4M${x + 4} ${y - 24}h4" stroke-width="3"/>` };
  const HGXY = { door: [735, 236], yard: [370, 236], store: [146, 118], hearth: [430, 118] };
  const house = here => svg(860, 250, `<path d="M0 0h860v250H0z" fill="#2b2440"/><circle cx="800" cy="38" r="20" fill="#f3ecdc"/><g stroke="${INK}" stroke-width="3"><path d="M20 20h610v106H20z" fill="#8a6a50"/><path d="M285 20v106"/><path d="M20 126h610v112H20z" fill="#b99a70"/><path d="M630 90v148" stroke-width="12"/><path d="M610 96h40v142h-40z" fill="#6b4a35"/><path d="M0 238h860v12H0z" fill="#4d4a3a"/><path d="M14 20l300-18 322 18z" fill="#cf7a3c"/><path d="M40 60h54M40 60v-14h12v14M58 60v-20h12v20M200 118v-20h40v20z" fill="#d9a93a"/></g><g stroke="${INK}" stroke-width="2.5">${Object.keys(here).map(g => HG[g](...HGXY[here[g]])).join('')}</g>`);
  const overlay = (xy, names, seen) => Object.keys(xy).map(k => `<button class="wm-spot" data-spot="${k}" style="left:${xy[k][0]}%;top:${xy[k][1]}%;width:${xy[k][2]}%;height:${xy[k][3]}%"><span>${esc(names[k])}</span></button>`).join('');

  const K = {
    ask: { html: s => askHtml(s.a[0], s.a[1], s.a[2], S.q.id) + (s.key === 'spot' ? scene() : s.dark ? scene({ night: 1, top: S.q.id === 'wheat' ? '<path d="M560 170v-90M560 90q-14-8-10-24 14 6 10 24 14-8 10-24-14 6-10 24M560 116q-14-6-12-20 14 4 12 20 14-6 12-20-14 4-12 20" stroke="#e0b13a" stroke-width="5" fill="#f6c63c"/>' : S.q.id === 'beast' ? beast((S.f.look || {}).beast, 560, 180, 2, 1) : '' }) : scene({ fire: 1, top: s.key === 'robe3' ? goddess(S.f.look, 740, 226, .9) : '' })), on: e => e.pick && askOn(step().a[2], e.pick, step().r, step().key) },

    build: { html: () => { const q = S.q, left = q.left = q.left || shuffle(Object.keys(W.PIECES)); return h2(W.BUILD[0]) + (q.say ? `<p class="wm-tell" aria-live="polite">${esc(q.say)}</p>` : `<p>${esc(W.BUILD[1])}</p>`)
        + (left.length ? `<div class="wm-tray">${left.map(i => tray(i, W.PIECES[i])).join('')}</div>` : next()) + `<div class="wm-stage">${scene()}${left.length ? overlay(SPOTXY, W.PLACES) : ''}</div>`; },
      drop: (i, spot) => { const q = S.q, ok = W.BUILDRIGHT[i] === spot; if (!q.left.includes(i)) return; q.say = W.BUILDSAY[i + ':' + spot]; q.miss = q.miss || {};
        if (ok) { S.f.pl[i] = 1; q.left = q.left.filter(x => x !== i); good(2); } else if (!q.miss[i]) { q.miss[i] = 1; bad(); } } },
    philon: { enter: () => die(W.PHILONEPITAPH), html: () => h2(W.PHILON[0]) + paras(W.PHILON[1]) + next() + scene() + graves(1) },

    name: { html: () => S.q.say ? h2(S.f.name) + paras(S.q.say) + next() : h2(W.NAME[0]) + paras(W.NAME[1]) + `<div class="wm-btns">${W.NAME[2].map((n, i) => `<button data-pick="${i}">${n[0]}</button>`).join('')}</div><form class="wm-own"><label>Or type your own: <input maxlength="16" autocomplete="off" spellcheck="false"></label><button>That’s me</button></form>`,
      on: e => { const n = W.NAME[2][e.pick]; if (n && !S.q.say) { S.f.name = n[0]; S.q.say = n[1]; } } },
    title: { html: () => { const o = W.TITLE[2].find(x => x[1] === S.f.title && S.q.id); return o ? h2('{t}') + paras(o[2]) + next() : h2(W.TITLE[0]) + paras(W.TITLE[1]) + `<div class="wm-btns">${W.TITLE[2].map(x => `<button data-pick="${x[1]}">${x[0]}</button>`).join('')}</div>`; }, on: e => { if (e.pick) { S.f.title = S.q.id = e.pick; } } },
    look: { html: () => { const l = S.f.look || {}, q = S.q; if (q.done) return h2('{t}') + `<div class="wm-two"><div>${paras(q.say)}${next()}</div>${statue()}</div>`;
        return h2(W.STATUE[0]) + `<p class="wm-tell" aria-live="polite">${esc(T(q.say || W.STATUE[1]))}</p><div class="wm-two"><div>${Object.keys(W.LOOK).map(k => `<div class="wm-row"><b>${W.LOOK[k][0]}</b>${W.LOOK[k][1].map(o => `<button data-look="${k}:${o[0]}" aria-pressed="${l[k] === o[0]}">${o[1]}</button>`).join('')}</div>`).join('')}${Object.keys(W.LOOK).every(k => l[k]) ? '<p><button class="wm-go" data-more="1">That’s me</button></p>' : ''}</div>${statue()}</div>`; },
      on: e => { const f = S.f, l = f.look = f.look || {}; if (e.look) { const [k, v] = e.look.split(':'); l[k] = v; S.q.say = W.LOOK[k][1].find(o => o[0] === v)[2]; }
        else if (e.more && !S.q.done) { S.q.done = 1; if (l.beast === 'owl' && l.hand === 'spear') { S.q.say = W.ATHENA; bad(); } else { S.q.say = W.STATUEOK; good(3); } } } },

    share: { html: () => { const q = S.q, i = q.i = q.i || 0, t = W.THINGS[i]; return h2(W.SHARE[0]) + (q.say ? `<p class="wm-said">${esc(t[1])}</p>${paras(q.say)}` + (i < W.THINGS.length - 1 ? more() : next()) : (i ? '' : `<p>${esc(W.SHARE[1])}</p>`) + `<div class="wm-tray">${tray(t[0], t[1])}</div>` + bins(Object.entries(W.BINS))) + count(i, W.THINGS.length) + scene({ fire: 1 }); },
      drop: (x, spot) => { const q = S.q, t = W.THINGS[q.i]; if (q.say) return; const ok = t[2] === spot; q.say = ok ? t[3] : t[4][spot]; ok ? good(4) : bad(); }, on: e => { if (e.more && S.q.say) { S.q.i++; S.q.say = ''; } } },

    trick: { html: s => { const t = W.TRICKS[s.i], q = S.q; return h2(t[1]) + (q.say ? paras(q.say) + next() : `<p class="wm-tell">${esc(T(t[2]))}</p><p><button class="wm-go" data-more="1">${esc(t[3])}</button></p>`) + `<div class="wm-stage">${trickPic(t[0], q)}</div>`; },
      on: e => { const s = step(), t = W.TRICKS[s.i], q = S.q; if (!e.more || q.say) return; const ok = hit(t[0]); q.ok = ok; q.at = clock(); q.say = ok ? t[4] : t[5]; ok ? good(5) : bad(); if (!ok) die(t[6]); }, live: () => { if (!S.q.say) animate(W.TRICKS[step().i][0]); } },

    reels: { html: () => { const q = S.q, v = q.v, f = S.f; if (f.myth && q.done) return h2('It’s carved in stone') + `<p class="wm-myth">${esc(f.myth)}</p>${paras(W.DADSAY[v[0]])}${next()}`;
        const L = [W.DAD, W.BORN, W.WHY], H = ['Your father', 'You were born', 'So people have to']; q.hold = q.hold || [0, 0, 0];
        return h2(W.REELS[0]) + `<p>${esc(W.REELS[1])}</p><div class="wm-reels">${L.map((l, i) => `<button data-reel="${i}" aria-pressed="${!!q.hold[i]}" ${v ? '' : 'disabled'}><b>${H[i]}</b><span class="${q.spun && !q.held[i] ? 'spin' : ''}">${esc(v ? v[i] : '?')}</span><em>${q.hold[i] ? 'Held' : v ? 'Click to hold' : ''}</em></button>`).join('')}</div>
          <p><button class="wm-go" data-reel="go">${v ? 'Pull it again' : 'Pull the lever'}</button>${v ? '<button class="wm-go dark" data-more="1">Carve it in stone</button>' : ''}</p>${v ? `<p class="wm-myth">${esc(W.LINE(f.name || 'She', ...v))}</p>` : ''}`; },
      on: e => { const q = S.q, L = [W.DAD, W.BORN, W.WHY]; q.spun = 0; if (q.done) return; if (e.reel === 'go') { q.held = q.hold.slice(); q.v = L.map((l, i) => q.v && q.hold[i] ? q.v[i] : any(l.filter(x => !q.v || x !== q.v[i]))); q.spun = 1; } else if (e.reel) q.hold[e.reel] = q.hold[e.reel] ? 0 : 1; else if (e.more && q.v) { q.done = 1; S.f.myth = W.LINE(S.f.name, ...q.v); } } },
    claims: { html: () => { const q = S.q, i = q.i = q.i || 0, c = W.CLAIMS[i]; return h2(W.TRUTH[0]) + (i || q.say ? '' : `<p>${esc(W.TRUTH[1])}</p>`) + `<p class="wm-myth">${esc(c[0])}</p>` + (q.say ? paras(q.say) + (i < W.CLAIMS.length - 1 ? more() : next()) : `<div class="wm-btns two"><button data-pick="1">The Greeks really said it</button><button data-pick="0">You made that up</button></div>`) + count(i, W.CLAIMS.length); },
      on: e => { const q = S.q, c = W.CLAIMS[q.i]; if (e.more && q.say) { q.i++; q.say = ''; } else if (e.pick && !q.say) { const ok = +e.pick === c[1]; q.say = ok ? c[2] : c[3]; ok ? good(6) : bad(); } } },

    line: { html: () => { const q = S.q, o = q.o = q.o || mixed(W.ORDER); return h2(W.LINEUP[0]) + (q.say ? paras(q.say) + next() : `<p>${esc(W.LINEUP[1])}</p>`) + `<div class="wm-line${q.say ? ' off' : ''}">${o.slice().reverse().map(k => q.say ? `<div>${icon(k)}<b>${esc(W.WHO[k])}</b></div>` : `<button data-item="${k}" data-spot="${k}">${icon(k)}<b>${esc(W.WHO[k])}</b></button>`).join('')}<span aria-hidden="true">➜ altar</span></div>${q.say ? '' : '<p><button class="wm-go" data-more="1">Off you go!</button></p>'}`; },
      drop: (a, b) => { const o = S.q.o, i = o.indexOf(a), j = o.indexOf(b); if (S.q.say || i < 0 || j < 0) return; [o[i], o[j]] = [o[j], o[i]]; },
      on: e => { const q = S.q, o = q.o; if (!e.more || q.say) return; const n = o.filter((x, i) => x === W.ORDER[i]).length; for (let i = 0; i < 5; i++) if (o[i] === W.ORDER[i]) good(7); if (n < 5) bad();
        const muck = o.indexOf('officials') > o.indexOf('bulls'); q.say = n === 5 ? W.MARCHOK : [W.MARCH[o[0]], muck && o[0] !== 'bulls' ? W.MARCH.behind : ''].filter(Boolean).join('\n') || 'It isn’t quite right, but they all get there in the end. The temple keeper arrives last, very quietly, with a bucket.'; if (muck && o[0] !== 'bulls') die(W.MARCHDEAD); } },

    door: { html: () => { const q = S.q, i = q.i = q.i || 0, g = W.GUESTS[i]; return h2(W.DOOR[0]) + (i || q.say ? '' : `<p>${esc(W.DOOR[1])}</p>`) + `<div class="wm-two guest"><div><h3>${esc(g[0])}</h3><p class="wm-tell">${esc(g[1])}</p>${q.say ? `<p class="wm-tell">${esc(T(q.say))}</p>` + (i < W.GUESTS.length - 1 ? more() : next()) : `<div class="wm-btns two"><button data-pick="1">${W.INOUT[0]}</button><button data-pick="0">${W.INOUT[1]}</button></div>`}${count(i, W.GUESTS.length)}</div>${svg(260, 190, `<path d="M0 0h260v190H0z" fill="#2b2440"/><path d="M0 172h260v18H0z" fill="#4d4a3a"/><path d="M236 172V96" stroke="#8a6238" stroke-width="6"/><path d="M236 62q18 22 0 36-18-14 0-36z" fill="#f08a1c"/>` + GUEST[g[5]](), 'wm-guest')}</div>`; },
      on: e => { const q = S.q, g = W.GUESTS[q.i]; if (e.more && q.say) { q.i++; q.say = ''; } else if (e.pick && !q.say) { const ok = +e.pick === g[2]; q.say = ok ? g[3] : g[4]; ok ? good(8) : bad(); if (!ok) die(g[6]); } } },

    house: { html: () => { const q = S.q, seen = q.seen = q.seen || []; return h2(W.HOUSE[0]) + `<p class="wm-tell" aria-live="polite">${esc(q.say || W.HOUSE[1])}</p>${seen.length === 4 ? next('Get out of here') : `<p class="wm-small">Places looked at: ${seen.length} of 4</p>`}<div class="wm-stage home">${house(Object.fromEntries(Object.entries(W.HOMEGODS).filter(g => seen.includes(g[1][1])).map(g => [g[0], g[1][1]])))}${overlay(ROOMXY, W.ROOMS)}</div>`; },
      drop: (i, spot) => { const q = S.q; if (!W.MEET[spot]) return; q.say = W.MEET[spot]; if (!q.seen.includes(spot)) q.seen.push(spot); } },
    tidy: { html: () => { const q = S.q, left = q.left = q.left || shuffle(Object.keys(W.HOMEGODS)); q.here = q.here || {}; return h2(W.TIDY[0]) + `<p class="wm-tell" aria-live="polite">${esc(q.say || W.TIDY[1])}</p>` + (left.length ? `<div class="wm-tray">${left.map(g => tray(g, W.HOMEGODS[g][0])).join('')}</div>` : next()) + `<div class="wm-stage home">${house(q.here)}${left.length ? overlay(ROOMXY, W.ROOMS) : ''}</div>`; },
      drop: (g, spot) => { const q = S.q; if (!q.left.includes(g)) return; const ok = W.HOMEGODS[g][1] === spot; q.say = W.TIDYSAY[g][ok ? 0 : 1]; q.miss = q.miss || {}; if (ok) { q.here[g] = spot; q.left = q.left.filter(x => x !== g); good(9); } else if (!q.miss[g]) { q.miss[g] = 1; bad(); } } },

    facts: { html: s => { const b = W.BOX[s.r], p = b[4] || s.r; return h2('What the Greeks really did') + `<div class="wm-real"><p>${esc(b[0])}</p><p><b>Theory.</b> ${esc(b[1])}</p><p class="wm-small">Read more in ${sec(s.r)}</p></div><blockquote class="wm-quote">“${esc(b[2])}”<small>${esc(b[3])} (from ${sec(p)})</small></blockquote>${next()}${scene({ fire: s.r > 3 })}`; } },

    event: { enter: s => { const f = S.f, d = f.done, q = S.q, g = { 4: 0, 6: 1, 8: 2 }[s.r];
        if (g !== undefined) { q.g = g; return; }
        if (s.r < 5) { q.skip = 1; return; }
        if (f.sold && !d.pirates) { d.pirates = 1; q.t = W.PIRATES; change(0, -Math.ceil(S.c / 2), 0); } else if ((f.chores || 0) > 1 && !d.strike) { d.strike = 1; q.t = W.STRIKE; change(-Math.ceil(S.n * .1), 0, 0); } else if ((f.bows || 0) > 1 && !d.stuck) { d.stuck = 1; q.t = W.STUCK; change(0, 0, 8); } else q.skip = 1; },
      html: () => { const q = S.q, f = S.f; if (q.t) return h2(q.t[0]) + paras(q.t[1].replace(/\{who\}/g, f.sold)) + next() + (q.t === W.PIRATES ? svg(860, 200, `<path d="M0 0h860v200H0z" fill="#bfdde4"/><path d="M0 140h860v60H0z" fill="#5b93ad"/><g stroke="${INK}" stroke-width="4"><path d="M270 130h330l-46 46H320z" fill="#2a1f1a"/><path d="M430 130V20" stroke-width="7"/><path d="M344 30h172v72H344z" fill="#3a2c2c"/></g>${ghostSkull(430, 66)}${[330, 370, 480, 520].map((x, i) => person(x, 132, i + 2, .9)).join('')}${person(560, 132, 0, 1.3, '<path d="M-12-41h24l-12-10z" fill="#140e0b"/>')}`) : crowdBig(q.t === W.STUCK));
        const G = W.GHOSTS[q.g], who = f.dead.slice(-3).reverse(), c = G && `<ul class="wm-moans">${who.map((d, i) => `<li><b>${esc(d[0])}</b> ${esc(W.COMPLAINTS[(q.g * 3 + i) % W.COMPLAINTS.length])}</li>`).join('')}</ul>`;
        return h2(G[0]) + (q.id ? paras(W.GHOSTDO[q.id][1]) + `<p class="wm-real">${esc(W.GHOSTFACT)}</p>` + next() : paras(G[1]) + `<p><b>Complaints from the members:</b></p>${c}<p><b>${W.GHOSTASK}</b></p><div class="wm-btns">${Object.keys(W.GHOSTDO).map(k => `<button data-pick="${k}" ${k === 'pour' && S.c < 40 ? 'disabled' : ''}>${W.GHOSTDO[k][0]}<small>${{ pour: 'Coins −40', ignore: 'Cultists −' + num(Math.ceil(S.n * .1)), shout: 'Suspicion +8' }[k]}</small></button>`).join('')}</div>`) + scene({ night: 1, nograves: 1, top: f.dead.slice(0, 13).map((d, i) => stoneG(300 + i * 40, 240) + `<g class="float" style="animation-delay:-${i * 600}ms">${ghost(320 + i * 40, 205 - (i % 3) * 16, 1.15, !i)}</g>`).join('') }); },
      on: e => { const q = S.q; if (!e.pick || q.id || !W.GHOSTDO[e.pick] || (e.pick === 'pour' && S.c < 40)) return; q.id = e.pick; e.pick === 'pour' ? change(0, -40, 0) : e.pick === 'ignore' ? change(-Math.ceil(S.n * .1), 0, 0) : change(0, 0, 8); } },

    join: { html: s => { const p = W.RECRUITS[s.r - 2], q = S.q, o = q.id && p[2][q.id - 1]; return h2(p[0] + (o ? '' : ' is at the gate')) + (o ? `<p class="wm-said">${esc(T(o[0]))}</p>${paras(o[2])}${next()}` : `<p class="wm-tell">${esc(p[1])}</p><p>How will you talk ${/lady|woman/.test(p[0]) ? 'her' : 'him'} into it?</p><div class="wm-btns">${p[2].map((x, i) => `<button data-pick="${i + 1}">${esc(T(x[0]))}</button>`).join('')}</div>`) + scene({ fire: 1, top: person(740, 226, s.r * 3, 2.2) + goddess(S.f.look, 560, 226, .75) }); },
      on: e => { const p = W.RECRUITS[step().r - 2], q = S.q; if (!e.pick || q.id) return; q.id = +e.pick; p[2][q.id - 1][1] ? change(Math.max(2, S.n * .08), 10, 0) : change(0, 0, 4); } },

    power: { html: s => { const f = S.f, q = S.q, left = 2 - (q.used || 0); return h2(q.say ? W.POWERS[q.id] : W.POWERHEAD[0]) + (q.say ? paras(q.say) : `<p class="wm-tell">${esc(W.POWERHEAD[1])}</p>`)
        + (left ? `<div class="wm-pow">${Object.keys(W.POWERS).map(k => { const [n, c, su, why] = fx(k); return `<button data-pick="${k}" ${why ? 'disabled' : ''}><b>${W.POWERS[k]}</b><small>${why || [n && `Cultists ${sign(n)}`, c && `Coins ${sign(c)}`, su && `Suspicion ${sign(su)}`].filter(Boolean).join('<br>')}</small></button>`; }).join('')}</div>` : '')
        + `<p><button class="wm-go" data-do="next">On to step ${s.r}: ${esc(W.ROUNDS[s.r + 1])}</button>${left ? `<span class="wm-small">You can do ${left === 2 ? 'two things' : 'one more thing'} first.</span>` : ''}</p>${q.fact ? `<p class="wm-real">${esc(q.fact)}</p>` : ''}${scene({ fire: 1 })}`; },
      on: e => { const k = e.pick, q = S.q, f = S.f; if (!k || !W.POWERS[k] || (q.used || 0) > 1) return; const [n, c, su, why] = fx(k); if (why) return; q.used = (q.used || 0) + 1; q.id = k; q.fact = ''; const nth = (key, l) => { const i = f[key] || 0; f[key] = i + 1; return l[i % l.length]; };
        if (k === 'bow') { q.say = nth('bows', W.BOW); S.anim = 'bow'; } else if (k === 'chores') q.say = nth('chores', W.CHORES); else if (k === 'statue') q.say = nth('statues', W.STATUES); else if (k === 'bribe') q.say = nth('bribes', W.BRIBES);
        else if (k === 'sell') { const x = nth('sales', W.SELL); q.say = x[1]; if (!f.sold) { f.sold = x[0]; q.fact = W.FACTSELL; } } else { const x = nth('kills', W.KILL); q.say = x[1]; f.dead.push([x[0], x[2]]); if (f.kills === 1) q.fact = W.FACTKILL; }
        change(n, c, su); } },

    trial: { html: () => { const q = S.q, i = q.i = q.i || 0, w = W.WITNESS[i]; q.bolts = q.bolts == null ? 6 : q.bolts; return h2(W.TRIAL[0]) + (i || q.say ? '' : paras(W.TRIAL[1])) + `<p class="wm-bolts" aria-label="Thunderbolts that Zeus is holding: ${q.bolts}">Zeus is holding: ${'⚡'.repeat(q.bolts) || 'nothing'}</p>` + (q.say ? `<p class="wm-myth">${esc(w[0])}</p>${paras(q.say)}<p class="wm-real"><b>${W.LAWYERS[w[1]][0]}.</b> ${esc(w[2])}</p>` + (i < 5 ? more('Next witness') : next('What does Zeus think?')) : `<div class="wm-tray">${`<button class="wm-item big" data-item="w">${esc(w[0])}</button>`}</div>` + bins(Object.keys(W.LAWYERS).map(k => [k, ...W.LAWYERS[k]]), 'two')) + count(i, 6); },
      drop: (x, spot) => { const q = S.q, w = W.WITNESS[q.i]; if (q.say || !W.LAWYERS[spot]) return; if (w[1] === spot) { q.bolts--; q.say = '“Exactly!” says the expert. Zeus puts down a thunderbolt.'; change(S.n * .02, 0, -5); } else { q.say = W.WRONGLAWYER[(6 - q.bolts + q.i) % 3]; change(-S.n * .05, 0, 5); } S.f.bolts = q.bolts; }, on: e => { if (e.more && S.q.say) { S.q.i++; S.q.say = ''; } } },
    throw: { enter: () => { const f = S.f; f.last = Math.round(S.n); f.end = S.s >= 55 ? 'fraud' : S.n >= 15000 ? 'big' : S.n >= 6000 ? 'aunt' : 'small'; f.epit = f.dead.length; },
      html: () => { const l = S.f.bolts == null ? 3 : S.f.bolts, k = 6 - l, th = n => n === 1 ? 'one thunderbolt' : ['no', 'one', 'two', 'three', 'four', 'five', 'six'][n] + ' thunderbolts'; return h2(W.THROW[0]) + (l ? paras(W.THROW[1].replace('{k}', k ? th(k) : 'his drink').replace('{l}', l === 1 ? 'one' : th(l).replace(' thunderbolts', ''))) + paras(W.THROW[2]) + paras(W.THROW[3]) : paras(W.THROWALL)) + next('Look up') + `<div class="wm-flash">${scene({ fire: 1, top: `${goddess(S.f.look, 700, 226, .95)}<path d="M740 0l-34 44h22l-30 48 54-58h-22l34-34z" fill="#f6c63c" stroke="${INK}" stroke-width="3"/>` })}</div>`; } },
    fate: { html: () => { const e = W.ENDS[S.f.end]; return h2(e[0]) + `<p class="wm-said">Your cult, just before the lightning: ${num(S.f.last)} cultists.</p>` + paras(e[1]) + next('Where am I?') + scene({ top: { fraud: beast((S.f.look || {}).beast, 560, 215, 2.6), big: '<ellipse cx="730" cy="218" rx="60" ry="12" fill="#140e0b"/><path d="M730 200q-14-20 4-36t-4-36" stroke="#777" stroke-width="9" fill="none" opacity=".6"/>', aunt: person(700, 226, 2, 2.2) + `<g stroke="${INK}" stroke-width="3">${HG.jar(770, 226)}</g>`, small: `<path d="M700 222q30-14 62 0v8h-62zM708 220q22-26 42-2" fill="none" stroke="#8a3d18" stroke-width="6"/>` }[S.f.end] }); } },
    under: { html: () => h2(W.UNDER[0]) + W.UNDER.slice(1).map(p => paras(p.replace('{n}', num(S.f.last)).replace('{d}', S.f.dead.length))).join('') + next('Start polishing') + svg(860, 210, `<path d="M0 0h860v210H0z" fill="#1d1830"/>${S.f.dead.map((d, i) => `<g class="float" style="animation-delay:-${i * 500}ms">${ghost(60 + (i % 9) * 38, 110 + Math.floor(i / 9) * 60, 1.4)}</g>`).join('')}<path d="M430 200v-60h130v60z" fill="#6b4a35" stroke="${INK}" stroke-width="3"/>${ghost(495, 142, 2, 1)}<g class="wm-dead">${goddess(S.f.look, 700, 200, .95)}</g>`) },
    last: { html: () => { const f = S.f; return h2('The graveyard') + graves() + `<p><button class="wm-go" data-do="restart">Start another cult</button></p>` + (f.myth ? `<p class="wm-myth">${esc(f.myth)}</p>` : '')
        + `<h3>The theory was there all along</h3><ul class="wm-the">${W.THEORY.map(t => `<li><b>${t[0]}:</b> ${esc(t[1])} <span class="wm-small">(${sec(t[2])})</span></li>`).join('')}</ul><h3>${W.GLYKON[0]}</h3><div class="wm-real">${W.GLYKON[1].split('\n').map(p => `<p>${esc(p)}</p>`).join('')}<p class="wm-small">${esc(W.GLYKON[2])}</p></div>`; } }
  };
  const sign = n => (n > 0 ? '+' : '−') + num(Math.abs(n));
  const fx = k => ({ bow: [Math.max(1, Math.round(S.n * .05)), 0, 4], chores: [0, 30, 4], sell: [-1, 60, 8, S.n < 4 && 'You need them all'], kill: [-1, 0, -15, S.n < 4 ? 'You need them all' : (S.f.kills || 0) >= W.KILL.length && W.NOKILL], statue: [Math.max(2, Math.round(S.n * .2)), -100, 0, (S.f.statues || 0) > 2 ? W.NOSTATUE : S.c < 100 && 'You need 100 coins'], bribe: [0, -50, -12, S.c < 50 && 'You need 50 coins'] }[k]);
  const statue = () => svg(220, 250, `<path d="M0 0h220v250H0z" fill="#bfdde4"/><path d="M34 214h152v36H34z" fill="#d8ccb4" stroke="${INK}" stroke-width="3"/>${goddess(S.f.look, 98, 214, 1.08, 1)}${S.f.look && S.f.look.beast ? beast(S.f.look.beast, 166, 212, .95) : ''}`, 'wm-statue');
  const ghostSkull = (x, y) => `<g transform="translate(${x} ${y})" fill="#f3ecdc"><circle cy="-6" r="20"/><path d="M-11 8h22v12h-22z"/><g fill="${INK}"><circle cx="-8" cy="-6" r="5"/><circle cx="8" cy="-6" r="5"/></g></g>`;
  const crowdBig = bow => svg(860, 180, `<path d="M0 0h860v180H0z" fill="#bfdde4"/><path d="M0 130h860v50H0z" fill="#c9b06f"/>${Array.from({ length: 11 }, (_, i) => bow ? `<g transform="translate(${70 + i * 72} 150) rotate(62)">${person(0, 0, i, 1.9)}</g>` : person(70 + i * 72, 170, i, 2.1)).join('')}${bow ? '' : `<path d="M250 30h360v46H250z" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M290 76v70M570 76v70" stroke="#8a6238" stroke-width="6"/><text x="430" y="61" text-anchor="middle" font-family="Arial" font-weight="700" font-size="24">WHAT WAS IN THE HOLE?</text>`}`);
  function graves(small) { const f = S.f, l = f.dead.concat(step().k === 'last' ? [[f.name, T(W.YOURGRAVE)]] : []); return `<ul class="wm-graves">${l.map(d => `<li><b>${esc(d[0])}</b><span>${esc(d[1])}</span></li>`).join('')}</ul>`; }

  // ---------- the three miracles: everything moves with one clock, so that the test can read it
  let stopAt = null; const slow = () => matchMedia('(prefers-reduced-motion:reduce)').matches ? 1.8 : 1;
  const clock = () => stopAt == null ? performance.now() / slow() : stopAt;
  const cloudX = t => 430 + 330 * Math.sin(t / 1500), puff = t => (Math.sin(t / 900) + 1) / 2, mouth = t => Math.sin(t / 700) > .5;
  const hit = k => { const t = clock(); return k === 'smoke' ? puff(t) > .6 : k === 'ladder' ? Math.abs(cloudX(t) - 430) < 85 : mouth(t); };
  function trickPic(k, q) {
    const t = q.say ? q.at : clock(), L = S.f.look, sky = `<path d="M0 0h860v250H0z" fill="#bfdde4"/><path d="M0 206h860v44H0z" fill="#c9b06f"/>`, folk = [40, 90, 140, 190, 690, 740, 790, 830].map((x, i) => person(x, 240 - (i % 2) * 8, i + 1, 1.2)).join('');
    if (k === 'smoke') { const r = puff(t); return svg(860, 250, `${sky}${goddess(L, 430, 226, .95)}<path d="M396 206h20v22h-20z" fill="#9aa3a6" stroke="${INK}" stroke-width="2"/><g id="wm-puff" transform="translate(430 150) scale(${q.ok ? .2 : r})"><g fill="#e9e6e0" stroke="#8d877c" stroke-width="3"><circle cx="-60" cy="34" r="62"/><circle cx="60" cy="34" r="62"/><circle cx="-34" cy="-40" r="62"/><circle cx="38" cy="-44" r="60"/><circle cx="0" cy="0" r="80" stroke="none"/></g></g>${folk}`); }
    if (k === 'ladder') { const x = q.say ? (q.ok ? 430 : cloudX(t)) : cloudX(t); return svg(860, 250, `${sky}<g stroke="#8a6238" stroke-width="6"><path d="M408 226V20M452 226V20"/>${[40, 70, 100, 130, 160, 190].map(y => `<path d="M408 ${y}h44"/>`).join('')}</g>${q.say && !q.ok ? '' : person(384, 228, 3, 1.3)}${goddess(L, 430, q.say ? (q.ok ? 150 : 214) : 112, .55)}<g id="wm-cloud" transform="translate(${x} 100)"><g fill="#fff" stroke="#8fa9b4" stroke-width="3"><circle cx="-50" cy="24" r="52"/><circle cx="52" cy="22" r="52"/><circle cx="-6" cy="-34" r="60"/><circle cx="0" cy="44" r="50"/></g><circle cy="6" r="58" fill="#fff"/></g>${folk}`); }
    const o = q.say ? q.ok : mouth(t), b = (L || {}).beast || 'goose'; return svg(860, 250, `${sky}<g fill="#5d7a3a" stroke="${INK}" stroke-width="3"><circle cx="560" cy="190" r="36"/><circle cx="610" cy="178" r="44"/><circle cx="650" cy="198" r="32"/></g><circle cx="598" cy="180" r="4"/><circle cx="614" cy="180" r="4"/><path d="M350 206h130v26H350z" fill="#e8dcc4" stroke="${INK}" stroke-width="3"/><g id="wm-shut" ${o ? 'display="none"' : ''}>${beast(b, 405, 206, 2.7)}</g><g id="wm-wide" ${o ? '' : 'display="none"'}>${beast(b, 405, 206, 2.7, 1)}</g>${q.say ? `<text x="${q.ok ? 520 : 650}" y="70" font-family="Georgia" font-weight="700" font-size="38">KNEEL!</text>` : ''}${folk.replace(/<g transform="translate\(690.*$/, '')}`); }
  function animate(k) { cancelAnimationFrame(raf); const go = () => { const t = clock(), p = $('wm-puff'), c = $('wm-cloud'), a = $('wm-shut'); if (p) p.setAttribute('transform', `translate(430 150) scale(${puff(t)})`); if (c) c.setAttribute('transform', `translate(${cloudX(t)} 100)`); if (a) { const o = mouth(t); a.style.display = o ? 'none' : 'inline'; $('wm-wide').style.display = o ? 'inline' : 'none'; } if (p || c || a) raf = requestAnimationFrame(go); }; go(); }

  // ---------- drawing the page
  const css = document.createElement('style'); css.textContent = `
  .wm-wrap{max-width:940px;margin:0 auto;padding:10px max(3vw,14px) 50px}.wm-wrap h1{font-size:clamp(26px,3vw,34px);margin:0 0 8px}.wm-wrap h1 small{font:17px Arial,sans-serif;color:#5a4636;margin-left:8px}
  .wm-bar{display:flex;flex-wrap:wrap;gap:4px 15px;background:#140e0b;color:#f3ecdc;border-radius:14px 14px 0 0;padding:9px 20px;font-size:16px;align-items:center}.wm-bar b{color:#e08a4c}.wm-bar i{font-style:normal;font-weight:700;color:#fff}.wm-bar .st{margin-right:auto}
  .wm-meter{display:inline-block;width:76px;height:12px;border:1px solid #f3ecdc;border-radius:6px;overflow:hidden;vertical-align:-1px;margin:0 4px}.wm-meter span{display:block;height:100%;background:#e0503a}
  .wm-card{background:#fffaf2;border:2px solid #d9c9b0;border-radius:14px;padding:16px 20px;margin:0 0 14px}.wm-bar+.wm-card{border-radius:0 0 14px 14px;border-top:0}
  .wm-card h2{font:29px/1.15 Georgia,serif;margin:0 0 8px;outline:0}.wm-card h3{font:23px/1.2 Georgia,serif;margin:0 0 6px}.wm-card p{margin:0 0 11px}.wm-card svg{display:block;width:100%;height:auto}
  .wm-tell{font:20px/1.4 Georgia,serif}.wm-said{font:italic 18px/1.4 Georgia,serif;color:#5a4636}.wm-myth{font:italic 22px/1.4 Georgia,serif;background:#fff;border:2px solid #140e0b;border-radius:12px;padding:12px 18px}
  .wm-scene,.wm-stage>svg{border:3px solid #140e0b;border-radius:12px}.wm-stage{position:relative}.wm-crowd{margin-top:8px;overflow:hidden}
  .wm-btns{display:grid;gap:9px;margin:4px 0 12px}.wm-btns.two{grid-template-columns:1fr 1fr}.wm-pow{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin:4px 0 12px}
  .wm-btns button,.wm-pow button,.wm-bins button,.wm-item,.wm-row button,.wm-own button,.wm-reels button,.wm-line button{font:700 18px/1.3 Arial,sans-serif;text-align:left;padding:11px 16px;min-height:48px;border-radius:12px;border:2px solid #140e0b;background:#fff;color:#140e0b;cursor:pointer}
  .wm-btns small,.wm-pow small{display:block;font:15px/1.35 Arial,sans-serif;color:#5a4636}.wm-pow button:disabled,.wm-btns button:disabled{opacity:.5;cursor:default;border-style:dashed}
  .wm-moved .wm-btns button:hover:enabled,.wm-moved .wm-pow button:hover:enabled,.wm-moved .wm-bins button:hover,.wm-moved .wm-row button:hover{background:#f3ecdc;border-color:#cf7a3c}
  .wm-go{display:inline-block;font:700 20px Arial,sans-serif;background:#cf7a3c;color:#140e0b;border:0;border-radius:999px;padding:12px 28px;cursor:pointer;margin:2px 10px 2px 0}.wm-go:hover{background:#e08a4c}.wm-go.dark{background:#140e0b;color:#f3ecdc}
  .wm-wrap button:focus-visible{outline:3px solid #cf7a3c;outline-offset:2px}
  .wm-tray{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 12px}.wm-item{background:#f3ecdc!important;cursor:grab!important;touch-action:none}.wm-item.big{font:italic 20px/1.4 Georgia,serif}.wm-sel{background:#cf7a3c!important}
  .wm-ghostitem{position:fixed;z-index:99;pointer-events:none;opacity:.9;transform:rotate(-3deg);margin:0}
  .wm-spot{position:absolute;border:3px dashed #140e0b;border-radius:12px;background:rgba(255,250,242,.6);cursor:pointer;font:700 15px/1.2 Arial,sans-serif;color:#140e0b;padding:2px 6px}.wm-spot:hover,.wm-spot.over,.wm-bins .over,.wm-line .over{background:#fff!important;border-color:#cf7a3c!important}.home .wm-spot{background:rgba(255,250,242,.12);display:flex;align-items:flex-start;justify-content:flex-start;padding:5px}.wm-spot span{background:#fffaf2;border-radius:6px;padding:2px 6px}
  .wm-bins{display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin:0 0 10px}.wm-bins.two{grid-template-columns:1fr 1fr}.wm-bins button{min-height:74px;border-style:dashed;text-align:center}.wm-bins span{display:block;font:italic 17px Georgia,serif}
  .wm-two{display:flex;gap:18px;align-items:flex-start}.wm-two>div{flex:1;min-width:0}.wm-two>svg{flex:none;width:260px;border:3px solid #140e0b;border-radius:12px}.wm-two>.wm-guest{width:330px}
  .wm-row{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 9px;align-items:center}.wm-row b{width:100%;font-size:15px}.wm-row button{font-size:16px;padding:7px 12px;min-height:40px}.wm-row [aria-pressed=true]{background:#140e0b!important;color:#f3ecdc}
  .wm-own{display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:17px}.wm-own input{font:18px Arial,sans-serif;padding:9px 12px;border:2px solid #140e0b;border-radius:10px;width:190px}
  .wm-reels{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0 0 12px}.wm-reels button{text-align:center;min-height:150px;border-width:4px;overflow:hidden;background:#fff}.wm-reels b,.wm-reels em{display:block;font:15px Arial,sans-serif;color:#5a4636}.wm-reels span{display:block;font:700 23px/1.2 Georgia,serif;margin:16px 0;color:#140e0b}.wm-reels [aria-pressed=true]{border-color:#cf7a3c;background:#f3ecdc}.wm-reels .spin{animation:wm-spin .5s ease-out}
  .wm-line{display:flex;gap:8px;align-items:stretch;margin:0 0 12px}.wm-line>span{align-self:center;font-weight:700;white-space:nowrap}.wm-line button,.wm-line>div{flex:1;min-width:0;text-align:center;padding:8px 6px;cursor:grab;touch-action:none}.wm-line b{font:700 15px/1.2 Arial,sans-serif;display:block}.wm-line.off>div{animation:wm-march .5s ease-in-out infinite alternate}.wm-line.off>div:nth-child(even){animation-delay:-.25s}.wm-line svg{pointer-events:none}
  .wm-real{background:#f3ecdc;border-left:5px solid #cf7a3c;border-radius:10px;padding:12px 16px;font-size:17px;margin:0 0 12px}.wm-real p{margin:0 0 8px}.wm-real p:last-child{margin:0}
  .wm-quote{border-left:5px solid #140e0b;padding:2px 0 2px 16px;margin:0 0 12px;font:italic 19px/1.4 Georgia,serif}.wm-quote small{display:block;font:14px Arial,sans-serif;color:#5a4636;margin-top:4px}
  .wm-graves{list-style:none;margin:0 0 14px;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}.wm-graves li{background:#c4bdae;border:3px solid #140e0b;border-radius:75px 75px 6px 6px;padding:30px 14px 14px;text-align:center;min-height:150px}.wm-graves b{display:block;font:700 17px/1.2 Georgia,serif;margin-bottom:6px;overflow-wrap:anywhere}.wm-graves span{font:italic 16px/1.3 Georgia,serif}
  .wm-moans{margin:0 0 10px;padding-left:20px;font:18px/1.45 Georgia,serif}.wm-the{margin:0 0 14px;padding:0;list-style:none}.wm-the li{padding:8px 0;border-top:1px solid #d9c9b0;font-size:17px}
  .wm-bolts{font-size:20px;font-weight:700}.wm-small{font-size:15px;color:#5a4636}.wm-link{background:none;border:0;padding:0;font:15px Arial,sans-serif;color:#8a3d18;text-decoration:underline;cursor:pointer}
  .wm-q{font:700 20px Georgia,serif;fill:#b03020}.wm-crowd g{transform-box:fill-box}.wm-crowd .in{animation:wm-in .5s ease-out backwards}.wm-crowd .bow{transform-origin:50% 100%;animation:wm-bow 1.1s ease-in-out 2 alternate}.wm-crowd .run{animation:wm-run 1.5s ease-in forwards}.float{animation:wm-float 4s ease-in-out infinite alternate}.wm-smoke{animation:wm-float 3s ease-in-out infinite alternate}.wm-flash{animation:wm-flash .9s 1}
  @keyframes wm-in{from{transform:translateX(300px)}}@keyframes wm-bow{50%,to{transform:scaleY(.45)}}@keyframes wm-run{to{transform:translateX(500px);opacity:0}}@keyframes wm-float{to{transform:translateY(-7px)}}@keyframes wm-march{to{transform:translateY(-8px)}}@keyframes wm-spin{from{transform:translateY(-140px)}}@keyframes wm-flash{0%,40%{filter:invert(1)}20%,60%{filter:none}}
  @media(prefers-reduced-motion:reduce){.wm-crowd *,.float,.wm-smoke,.wm-flash,.wm-line.off>div,.wm-reels .spin{animation:none!important}.wm-crowd .run{display:none}}
  @media(max-width:700px){.wm-two{flex-direction:column}.wm-two>svg,.wm-two>.wm-guest{width:min(260px,80%)}.wm-bins,.wm-pow{grid-template-columns:1fr 1fr}.wm-line{flex-wrap:wrap}.wm-line button,.wm-line>div{flex:1 0 28%}.wm-spot{font-size:11px}.wm-reels{grid-template-columns:1fr}.wm-reels button{min-height:0}}`; document.head.appendChild(css);

  function bar() { const s = step(), d = S.d || [0, 0, 0], x = v => v ? ` <i>(${sign(v)})</i>` : ''; return `<div class="wm-bar"><span class="st">Step <b>${s.r - 1}</b> of 9: ${W.ROUNDS[s.r]}</span><span>Cultists: <b>${num(S.n)}</b>${x(d[0])}</span><span>Coins: <b>${S.c}</b>${x(d[1])}</span><span>Suspicion: <span class="wm-meter"><span style="width:${S.s}%"></span></span><b>${S.s}%</b>${x(d[2])}</span></div>`; }
  function paint() {
    cancelAnimationFrame(raf); sel = null; const el = $('wm-game'), s = step(), after = ['fate', 'under', 'last'].includes(s.k); let h;
    if (S.open) h = `<section class="wm-card">${h2(W.OPEN[0])}<div class="wm-two"><div>${paras(W.OPEN[1])}${paras(W.OPEN[2])}<p><button class="wm-go" data-do="open">Start my cult</button></p>${saved.best ? `<p class="wm-small">Your biggest cult so far: ${num(saved.best)}</p>` : ''}</div>${svg(220, 230, `<path d="M0 0h220v230H0z" fill="#bfdde4"/><path d="M0 200h220v30H0z" fill="#c9b06f"/>${goddess({ crown: 'nest', robe: 'saffron', hand: 'ladle' }, 96, 214, 1.05)}${beast('goose', 172, 214, 1)}`)}</div></section>`;
    else if (S.mob) h = bar() + `<section class="wm-card">${h2('The mob is here')}${paras(W.MOB)}${next()}${crowd()}</section>`;
    else h = bar() + `<section class="wm-card">${K[s.k].html(s)}${after ? '' : crowd()}</section>`;
    el.innerHTML = h + (S.open ? '' : '<p><button class="wm-link" data-do="restart">Start again</button></p>');
    if (moveFocus) { const t = el.querySelector('h2'); if (t) t.focus({ preventScroll: true }); if (el.getBoundingClientRect().top < 0) window.scrollTo(0, 0); }
    if (!S.open && !S.mob && K[s.k].live) K[s.k].live();
    S.anim = ''; el.classList.remove('wm-moved');   // hover colours wait until the mouse moves, so nothing looks chosen
  }
  function go() {   // to the next screen
    if (S.s >= 100 && !S.mob && S.at < STEPS.length - 6) { S.mob = 1; S.d = null; change(-Math.floor(S.n / 2), 0, -40); return; }
    S.mob = 0; do { S.at++; S.q = {}; S.d = null; const s = step(); if (K[s.k].enter) K[s.k].enter(s); } while (S.q.skip);
  }
  function act(fn) { S.d = null; fn(); save(); moveFocus = true; paint(); }
  function drop(i, spot) { const k = K[step().k]; if (k.drop) act(() => k.drop(i, spot)); }

  const root = $('wm-game'); let dragged = false, drag = null;
  root.addEventListener('mousemove', () => root.classList.add('wm-moved'));
  root.addEventListener('submit', e => { e.preventDefault(); const box = e.target.querySelector('input'), n = box.value.trim(); if (!n) box.focus(); else act(() => { S.f.name = cap(n); S.q.say = 'You made it up yourself. That’s how all the best gods got started.'; }); });
  root.addEventListener('click', e => {
    if (dragged) { dragged = false; return; }
    const b = e.target.closest('button'); if (!b || b.disabled || b.closest('form')) return; const d = b.dataset, k = K[step().k];
    if (d.do === 'open') return act(() => { S.open = false; });
    if (d.do === 'restart') return act(() => { S = fresh(); S.open = false; });
    if (d.do === 'next') return act(go);
    if (d.item && !(sel && d.spot)) { const same = sel === d.item; root.querySelectorAll('.wm-sel').forEach(x => x.classList.remove('wm-sel')); sel = same ? null : d.item; if (sel) b.classList.add('wm-sel'); return; }
    if (d.spot) { const one = root.querySelectorAll('[data-item]'); const i = sel || (one.length === 1 && one[0].dataset.item) || (step().k === 'house' && 'x'); if (i && i !== d.spot) drop(i, d.spot); else if (i) { sel = null; b.classList.remove('wm-sel'); } return; }
    if (k.on) act(() => k.on(d));
  });
  root.addEventListener('pointerdown', e => { const b = e.target.closest('[data-item]'); dragged = false; if (b && b.tagName === 'BUTTON' && e.button === 0) drag = { b, x: e.clientX, y: e.clientY }; });
  const under = e => { const t = document.elementFromPoint(e.clientX, e.clientY); return t && t.closest('#wm-game [data-spot]'); };
  window.addEventListener('pointermove', e => { if (!drag) return; if (!drag.g) { if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return; const r = drag.b.getBoundingClientRect(), g = drag.g = drag.b.cloneNode(true); g.removeAttribute('data-item'); g.removeAttribute('data-spot'); g.classList.add('wm-item', 'wm-ghostitem'); g.style.width = r.width + 'px'; drag.dx = drag.x - r.left; drag.dy = drag.y - r.top; root.appendChild(g); }
    drag.g.style.left = e.clientX - drag.dx + 'px'; drag.g.style.top = e.clientY - drag.dy + 'px'; root.querySelectorAll('.over').forEach(x => x.classList.remove('over')); const t = under(e); if (t) t.classList.add('over'); });
  const end = e => { if (!drag) return; const g = drag; drag = null; if (!g.g) return; g.g.remove(); dragged = true; setTimeout(() => { dragged = false; }, 0); root.querySelectorAll('.over').forEach(x => x.classList.remove('over')); const t = e.type === 'pointerup' && under(e); if (t && t.dataset.spot !== g.b.dataset.item) drop(g.b.dataset.item, t.dataset.spot); };
  window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);

  function startAt(r) {   // from a section page: a goddess who has already done the steps before
    S = fresh(); S.open = false; const f = S.f; if (r === 2) return;
    f.spot = any(W.SPOT[2])[1]; Object.keys(W.PIECES).forEach(p => { f.pl[p] = 1; }); f.dead = [W.PHILONEPITAPH];
    if (r > 3) { f.name = any(W.NAME[2])[0]; f.title = any(W.TITLE[2])[1]; f.look = Object.fromEntries(Object.keys(W.LOOK).map(k => [k, any(W.LOOK[k][1])[0]])); }
    S.n = { 3: 25, 4: 60, 5: 250, 6: 1100, 7: 2800, 8: 5500, 9: 10000, 10: 13000 }[r]; S.c = r * 15; S.s = 15; S.at = STEPS.findIndex(s => s.r === r); const s = step(); if (K[s.k].enter) K[s.k].enter(s);
  }
  function open() {
    owner = KEY(); saved = load(); S = saved.run && STEPS[saved.run.at] && saved.run.f ? saved.run : fresh();
    const r = +location.hash.slice(1); if (W.ROUNDS[r] && (S.open || step().r !== r)) { startAt(r); save(); }
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);   // used once: otherwise a reload would jump back and lose the game
    moveFocus = false; paint();
  }
  open(); window.addEventListener('hashchange', open);
  if (window.SP && SP.ready) SP.ready.push(() => { if (KEY() !== owner) open(); });   // signed in as someone else
  window.WM = { STEPS, state: () => S, freeze: t => { stopAt = t; }, hit };   // for the test
})();
