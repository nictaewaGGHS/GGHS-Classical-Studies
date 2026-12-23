/* Deviance (Year 12): "Curses & Co.", the working parts. All the words are in story.js. Dec 2026.
   STEPS = every screen, in order. d = day. K[kind] = { enter(), html(step), on(what was clicked) }.
   S.c coins, S.k how big Kevin is (he only ever grows), S.f = everything that has happened: how[customer] = 'ok' | 'kevin' | 'no',
   bad[customer] = the mixture it was left with, dead = the cellar, jar = times the jar was used, helps = times Kevin helped, notes = the casebook.
   saved.mix = the Book of Regrets: it is kept when a new game starts. S.q is emptied at every new screen.
   MONEY: a potion that works first time pays 8, later 5; each failed try costs 1; Kevin's way pays 30. Somebody who gets every potion right
   first time can just pay the rent without Kevin (the test checks this). Kevin: 1 to 3 small, 4 to 7 middle, 8 or more a god.
   Dragging: an ingredient onto the cauldron, or just click it. shop/#1 to #6 opens one day (from the section pages).
   Nothing marks the right answer before a click. Saved on this device only. No server, no marking. */
(() => {
  const me = document.currentScript, $ = id => document.getElementById(id);
  const KEY = () => 'cc_' + ((window.SP && SP.who && SP.who()) || 'guest');
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY())) || {}; } catch (e) { return {}; } };
  (window.GAMES = window.GAMES || {})['y12-dv'] = { live: () => { const n = Object.keys(load().mix || {}).length; return n ? [{ k: 'Book of Regrets', v: n + ' of 45' }] : []; } };
  if (me && me.hasAttribute('data-live')) return;   // on the year page: only the line on the game button

  const W = window.CCS, C = W.CUST, esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1), shuffle = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const mixText = (k, c) => W.MIX[k].replace(/\{c\}/g, c).replace(/\{C\}/g, cap(c)), times = n => n === 1 ? 'one time' : n === 2 ? 'two times' : n + ' times';
  const day = d => Object.keys(C).filter(k => C[k].day === d);

  const STEPS = [{ d: 1, k: 'kevin' }];
  [1, 2, 3, 4, 5, 6].forEach(d => { if (d === 5) STEPS.push({ d, k: 'quiet' }); if (d > 1) STEPS.push({ d, k: 'news' }); day(d).forEach(c => STEPS.push({ d, k: 'cust', c }));
    if (d === 1) STEPS.push({ d, k: 'look' }); if (d === 5) STEPS.push({ d, k: 'pit' }); if (d === 6) STEPS.push({ d, k: 'tablet' }); STEPS.push({ d, k: 'clue' });
    if (d < 6) STEPS.push({ d, k: 'night' }); if (d === 4) STEPS.push({ d, k: 'canidia' }, { d, k: 'serious' }); else STEPS.push({ d, k: 'facts' }); });
  ['paper', 'accuse', 'confess', 'where', 'found', 'undo', 'saved', 'end', 'last'].forEach(k => STEPS.push({ d: 7, k }));

  let S, saved, sel = null, owner = null, moveFocus = false;
  const fresh = () => ({ open: true, at: 0, c: 10, k: 1, q: {}, f: { how: {}, bad: {}, dead: [], jar: 0, helps: 0, notes: [] } });
  const save = () => { saved.run = S; try { localStorage.setItem(KEY(), JSON.stringify(saved)); } catch (e) { } };
  const step = () => STEPS[S.at];
  const pay = n => { S.c = Math.max(0, S.c + n); S.dc = (S.dc || 0) + n; };
  const grow = n => { S.k += n; S.grew = 1; };

  const paras = s => String(s).split('\n').filter(Boolean).map(p => `<p class="cc-tell">${esc(p)}</p>`).join('');
  const h2 = t => `<h2 tabindex="-1">${esc(t)}</h2>`, next = t => `<p><button class="cc-go" data-do="next">${esc(t || 'Next')}</button></p>`;
  const sec = n => `<a href="../${n}/" target="_blank">section ${n}</a>`;
  const btns = (l, cls = '') => `<div class="cc-btns ${cls}">${l.map(([id, t]) => `<button data-pick="${esc(id)}">${esc(t)}</button>`).join('')}</div>`;

  // ---------- pictures
  const INK = '#140e0b';
  const svg = (w, h, inner, cls = '') => `<svg viewBox="0 0 ${w} ${h}" class="${cls}" aria-hidden="true">${inner}</svg>`;
  const G = (x, y, z, inner) => `<g transform="translate(${x} ${y}) scale(${z})" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
  const eyes = (x, y, g = 6) => `<circle cx="${x - g}" cy="${y}" r="1.9" fill="${INK}" stroke="none"/><circle cx="${x + g}" cy="${y}" r="1.9" fill="${INK}" stroke="none"/>`;
  // somebody standing, feet at 0,0, about 120 tall
  const body = (o = {}) => `<path d="M-15-72h30l15 72h-60z" fill="${o.robe || '#3f7d78'}"/>${o.sash ? `<path d="M-19-46h38" stroke="${o.sash}" stroke-width="6"/>` : ''}<path d="M-15-68l-17 34M15-68l17 34" fill="none" stroke-width="10"/><path d="M-15-68l-17 34M15-68l17 34" fill="none" stroke="${o.robe || '#3f7d78'}" stroke-width="5.5"/>${o.back || ''}<ellipse cx="0" cy="-88" rx="17" ry="19" fill="${o.skin || '#d9a070'}"/>${o.hair ? `<path d="M-18-88q0-23 18-23t18 23q-8-12-18-12t-18 12z" fill="${o.hair}"/>` : ''}${o.beard ? `<path d="M-15-84q2 34 15 36 13-2 15-36-7 9-15 9t-15-9z" fill="${o.beard}"/>` : ''}${eyes(0, -90)}${o.mouth || '<path d="M-5-79q5 3 10 0" fill="none"/>'}${o.top || ''}`;
  const kevinPic = (x, y, z) => G(x, y, z, `<path d="M-30-6q-16-60 4-78 26-20 52 0 20 18 4 78-8-8-15 0-8-9-15 0-8-9-15 0-7-8-15 0z" fill="#6f9a4a"/><path d="M-20-86q-16-6-16-26 14 4 26 18zM20-86q16-6 16-26-14 4-26 18z" fill="#d8ccb4"/><circle cx="-11" cy="-62" r="9" fill="#fff"/><circle cx="11" cy="-62" r="9" fill="#fff"/><circle cx="-10" cy="-60" r="3.4" fill="${INK}"/><circle cx="12" cy="-60" r="3.4" fill="${INK}"/><path d="M-14-42q14 12 28 0" fill="none"/><path d="M-9-39l3 6 3-4M4-37l3 5 3-6" fill="#fff"/>
    ${S.k >= 8 ? '<path d="M-20-94l-6-26 14 12 12-18 12 18 14-12-6 26z" fill="#e0b13a"/>' : S.k >= 4 ? `<path d="M-24-92h48M-14-92v-24h28v24z" fill="${INK}" stroke-width="5"/>` : `<path d="M30-44h16v13h-16zM46-42q9 4 0 9" fill="#fff"/><path d="M35-50q-4-6 0-11" fill="none" stroke="#8d877c"/>`}`);
  const kz = () => .42 + Math.min(S.k, 13) * .2;
  const jarPic = (x, y, z = 1, big) => G(x, y, z, `<path d="M-17 0q-5-30 0-40h34q5 10 0 40z" fill="#c8dcae"/><path d="M-19-48h38v9h-38z" fill="#8a6238"/>${big ? `<path d="M-8-3q-3-16 8-16t8 16z" fill="#6b3f73"/><circle cy="-24" r="8" fill="#efd2b4"/><path d="M-9-25q2-10 9-10t9 10q-9-5-18 0z" fill="#cfc4b0"/><circle cy="-36" r="3" fill="#cfc4b0"/><path d="M-5-27l4 2M5-27l-4 2M-3-19q3-2 6 0" fill="none" stroke-width="1.5"/>` : ''}${big ? '' : `<g class="cc-blink"><circle cx="-6" cy="-23" r="5" fill="#fff"/><circle cx="7" cy="-23" r="5" fill="#fff"/><circle cx="-5" cy="-23" r="2" fill="${INK}"/><circle cx="8" cy="-23" r="2" fill="${INK}"/></g>`}<path d="M-12-34v18" stroke="#fff" opacity=".7"/>`);
  const ghost = (x, y, z = 1) => `<g class="cc-float" style="animation-delay:-${Math.round(x * 37) % 4000}ms">${G(x, y, z, `<path d="M-13 0v-28q0-17 13-17t13 17v28l-6-6-7 6-7-6z" fill="#eaf3f4" opacity=".93"/>${eyes(0, -30, 5)}<ellipse cy="-20" rx="2.6" ry="4" fill="${INK}"/>`)}</g>`;
  const pigPic = `<path d="M-46 0v-22q-4-34 34-34h26q36 0 36 34V0h-14v-16h-54V0z" fill="#f0a9b4"/><circle cx="50" cy="-40" r="19" fill="#f0a9b4"/><ellipse cx="64" cy="-36" rx="8" ry="10" fill="#e58a9a"/><path d="M62-39v5M67-39v5"/><path d="M38-56l-4-13 15 6z" fill="#e58a9a"/>${eyes(50, -45, 5)}<path d="M-46-30q-14-4-9-13t10 2" fill="none" stroke="#e58a9a" stroke-width="4"/>`;
  const WHO = {
    cow: () => `<path d="M-58 0v-40q-2-30 28-30h52q24 0 24 30V0h-14v-28h-74V0z" fill="#fff"/><path d="M-40-68q22 2 16 22t-26 2zM10-68q20 4 14 26-16 4-20-10z" fill="${INK}"/><path d="M36-92h34q8 20-4 46h-26q-12-26-4-46z" fill="#fff"/><path d="M38-58h30q2 18-15 18t-15-18z" fill="#f0a9b4"/><path d="M36-92q-14-6-12-20 10 8 20 18M70-92q14-6 12-20-10 8-20 18" fill="#d8ccb4"/>${eyes(53, -76, 8)}<path d="M41-86l9 4M65-86l-9 4"/>`,
    scales: () => body({ robe: '#8a6a50', beard: '#f3ecdc', top: '<path d="M34-34v34" stroke="#6b4a35" stroke-width="5"/>' }),
    azi: () => { const n = (x, y, a, m) => `<path d="M0-40Q${x * .3} ${y + 20} ${x} ${y}" fill="none" stroke-width="24"/><path d="M0-40Q${x * .3} ${y + 20} ${x} ${y}" fill="none" stroke="#4f8a5a" stroke-width="18"/><ellipse cx="${x}" cy="${y}" rx="24" ry="17" fill="#4f8a5a"/>${eyes(x, y - 5, 8)}<path d="${m}" transform="translate(${x} ${y + 6})" fill="${a}"/>`; return `<path d="M-52 0q-12-54 52-54t52 54z" fill="#4f8a5a"/>${n(-62, -96, 'none', 'M-9 3q9-6 18 0')}${n(62, -96, 'none', 'M-9 3q9-6 18 0')}${n(0, -124, '#8a2c2c', 'M-8-2h16q-8 12-16 0z')}<g fill="#a8c83a"><path d="M-62-78v12M62-78v12" stroke="#a8c83a" stroke-width="5"/></g>`; },
    inspector: () => body({ robe: '#f3ecdc', sash: '#8a3d18', beard: '#3a2418', top: '<path d="M-17-98h34l-4-17h-26z" fill="#fff"/><path d="M12-60h38v34h-38z" fill="#8a3d18"/><path d="M20-50h22M20-42h22" stroke="#f3ecdc"/>' }),
    pythagoras: () => ['#d9a93a', '#a8566a'].map((r, i) => `<g transform="translate(${i ? 38 : -38} 0)">${body({ robe: r, beard: '#cfc4b0', hair: '#cfc4b0', mouth: '<path d="M-5-77q5-4 10 0" fill="none"/>' })}</g>`).join(''),
    pestle: () => body({ robe: '#7fb8c4', skin: '#8a5a3a', hair: INK, mouth: `<ellipse cy="-78" rx="4" ry="5" fill="${INK}"/>` }) + [-66, 62].map(x => `<g transform="translate(${x} 0)"><path d="M-8 0v-50h16V0z" fill="#b98a55"/><circle cy="-54" r="11" fill="#b98a55"/>${eyes(0, -54, 4)}<path d="M8-28h14v16h-14z" fill="#cf7a3c"/></g>`).join(''),
    pig: () => pigPic + '<path d="M32-66q18-12 36 0l-4-14h-28z" fill="#3f7d78"/>',
    medea: () => body({ robe: '#6b3f73', hair: INK, back: '<path d="M-18-92q-14 30-6 52M18-92q14 30 6 52" fill="none" stroke-width="10"/>', top: '<path d="M-14-108l4-12 10 8 10-8 4 12z" fill="#e0b13a"/><path d="M-12-98l9 4M12-98l-9 4"/>' }),
    ghost: () => `<g transform="scale(2.6)"><path d="M-13 0v-28q0-17 13-17t13 17v28l-6-6-7 6-7-6z" fill="#eaf3f4" stroke-width="1.2"/><circle cx="-5" cy="-30" r="2" fill="${INK}"/><circle cx="5" cy="-30" r="2" fill="${INK}"/><path d="M-3-21q3-2 6 0" fill="none" stroke-width="1.2"/></g>`,
    wolf: () => body({ robe: '#8a8272', skin: '#7a5a40', hair: '#4a3324', beard: '#4a3324', top: '<path d="M-17-98l-5-17 14 8zM17-98l5-17-14 8z" fill="#4a3324"/><path d="M24-40q22-10 26 8-10 12-26 4z" fill="#fff"/>' }),
    fan: () => body({ robe: '#2f6fb0', skin: '#5b93ad', hair: '#2f6fb0', mouth: `<ellipse cy="-78" rx="7" ry="6" fill="${INK}"/>`, top: '<path d="M32-34v-66" stroke="#8a6238" stroke-width="4"/><path d="M34-100h34l-8 11 8 11h-34z" fill="#2f6fb0"/>' }),
    simaetha: () => body({ robe: '#cf6a8a', hair: '#5a3420', back: '<path d="M-18-90q-10 20-4 34M18-90q10 20 4 34" fill="none" stroke="#5a3420" stroke-width="8"/>', mouth: '<path d="M-6-76q6-6 12 0" fill="none"/>' }),
    kevin: () => '', mage: () => body({ robe: '#35518a', sash: '#e0b13a', beard: INK, top: '<path d="M-17-100h34l-17-38z" fill="#35518a"/>' }),
    proper: () => body({ robe: '#d8ccb4', sash: '#8a8272', hair: '#8a6238', skin: '#ecc6a4', mouth: '<path d="M-8-80q8 9 16 0z" fill="#fff"/>' }),
    agatha: () => body({ robe: '#6b3f73', skin: '#efd2b4', hair: '#cfc4b0', mouth: '<path d="M-6-77q6-5 12 0" fill="none"/>', top: `<circle cy="-114" r="9" fill="#cfc4b0"/><path d="M-13-99l10 5M13-99l-10 5" stroke-width="3"/><path d="M-22 0h16v-6h-10z" fill="${INK}"/>` })
  };
  const OUT = { persia: ['#f0c68a', '<path d="M22 150l34-44 30 44zM66 150l26-30 26 30z" fill="#b5814a"/>'], athens: ['#bfdde4', '<path d="M34 110h72v8H34zM40 118h8v32h-8zM58 118h8v32h-8zM76 118h8v32h-8zM94 118h8v32h-8zM32 110l38-18 38 18z" fill="#fff"/>'], egypt: ['#9ad0dc', '<path d="M18 150l44-60 44 60z" fill="#e0b46a"/><path d="M14 162q14-12 28 0t28 0 28 0 28 0v40H14z" fill="#4f93b0"/>'], thessaly: ['#4a3f6a', '<circle cx="92" cy="78" r="15" fill="#f3ecdc"/><path d="M20 150l28-50 28 50zM60 150l24-36 24 36z" fill="#2b2440"/>'], under: ['#1d1830', '<path d="M14 150q30-14 60 0t54 0v46H14z" fill="#3a5a5a"/><path d="M50 140h44l-8 12H58z" fill="#6b4a35"/>'], rome: ['#f2d9b0', '<path d="M24 150v-44h92v44zM32 150v-18q8-12 16 0v18M60 150v-18q8-12 16 0v18M88 150v-18q8-12 16 0v18" fill="#cf9a6a"/>'], greece: ['#bfdde4', '<path d="M14 150q30-34 60-8t54-6v14z" fill="#7a9a5a"/>'], night: ['#1d1830', '<circle cx="92" cy="76" r="13" fill="#f3ecdc"/>'] };
  const PLACE = { 1: 'persia', 2: 'persia', 3: 'athens', 4: 'thessaly', 5: 'under', 6: 'rome', 7: 'night' };
  const POTS = ['#cf7a3c', '#7a4684', '#3f8d84', '#d9a93a', '#a8566a', '#5d7a3a'];
  // the shop: door on the left, somebody in the middle, cauldron, shelf with the jar, Kevin on the right (as big as he is)
  function shop(o = {}) {
    const [sky, view] = OUT[o.place || PLACE[step().d]], z = kz(), dead = S.f.dead.length;
    return svg(860, 300, `<path d="M0 0h860v300H0z" fill="#54382c"/><path d="M0 232h860v68H0z" fill="#7d5a40"/><path d="M0 232h860" stroke="${INK}" stroke-width="3"/><g stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"><path d="M14 56h114v176H14z" fill="${sky}"/><svg x="14" y="56" width="114" height="176" viewBox="14 56 114 176">${view}</svg><path d="M14 56h114v176H14z" fill="none" stroke="#8a6238" stroke-width="9"/><path d="M8 52h126M8 52v180M134 52v180" fill="none"/></g>
      <g stroke="${INK}" stroke-width="2.5"><path d="M330 84h330v9H330zM330 150h330v9H330z" fill="#8a6238"/>${[350, 384, 418, 452, 520, 554, 588, 622].map((x, i) => `<path d="M${x} 84v-20q-3-4 0-9h18q3 5 0 9v20z" fill="${POTS[i % 6]}"/>${i % 3 ? `<path d="M${x} 150v-26l5-8h9l5 8v26z" fill="${POTS[(i + 2) % 6]}"/>` : ''}`).join('')}</g>
      ${o.nojar ? '' : jarPic(495, 84, .82)}${o.scorch ? '<ellipse cx="430" cy="266" rx="74" ry="17" fill="#140e0b" opacity=".75"/>' : ''}
      ${o.who ? G(o.x || 225, 278, 1.45, o.who) : ''}
      ${o.pot === false ? '' : `<g stroke="${INK}" stroke-width="3"><path d="M404 286l-10 12M506 286l10 12" stroke-width="7"/><path d="M386 210q-14 82 69 82t69-82z" fill="#2e2a2c"/><ellipse cx="455" cy="210" rx="72" ry="13" fill="${o.brew || '#7fae4a'}"/><g class="cc-bub"><circle cx="430" cy="206" r="6" fill="#d8f0a8"/><circle cx="470" cy="204" r="8" fill="#d8f0a8"/><circle cx="452" cy="196" r="4" fill="#d8f0a8"/></g></g>`}
      ${o.boom ? '<g class="cc-boom" stroke="#8d877c" stroke-width="3" fill="#e9e6e0"><circle cx="410" cy="170" r="42"/><circle cx="480" cy="150" r="52"/><circle cx="440" cy="110" r="36"/><circle cx="520" cy="190" r="30"/></g>' : ''}
      ${Array.from({ length: Math.min(9, dead) }, (_, i) => ghost(545 + (i % 3) * 26 - Math.floor(i / 3) * 6, 292 - Math.floor(i / 3) * 30, .6)).join('')}
      ${o.nokevin ? '' : `<g class="${S.grew ? 'cc-grow' : ''}">${kevinPic(756, 292, z)}</g>`}${o.top || ''}`, 'cc-scene'); }

  // ---------- parts of screens
  const order = (list, no, q, title, text, hint, done) => h2(title) + (q.done ? paras(done) : (q.i ? '' : paras(text)) + (hint ? `<p class="cc-small">${esc(hint)}</p>` : '')) + `<p class="cc-tell" aria-live="polite"><b>${esc(q.say || '')}</b></p>`
    + (q.done ? '' : btns((q.o = q.o || shuffle(list.map(x => x[0]))).filter(k => list.findIndex(x => x[0] === k) >= (q.i || 0)).map(k => [k, list.find(x => x[0] === k)[1]]), 'two')) + (q.i ? `<ol class="cc-done">${list.slice(0, q.i).map(x => `<li>${esc(x[1])}</li>`).join('')}</ol>` : '');
  const orderOn = (list, no, pick) => { const q = S.q; q.i = q.i || 0; if (q.done || !list[q.i]) return; if (list[q.i][0] === pick) { q.say = list[q.i][2]; q.i++; if (q.i === list.length) q.done = 1; } else q.say = no[pick]; };
  const ROOM = { lock: [2, 18, 14, 60], shoe: [17, 66, 16, 32], scorch: [39, 74, 22, 24], jar: [53, 5, 9, 25], tea: [66, 32, 10, 24] };
  const room = names => `<div class="cc-stage">${shop({ pot: false, nokevin: 1, scorch: 1, place: 'night', top: G(218, 288, 1.9, `<path d="M-16 0q-4-18 8-18 2 8 24 10 8 2 6 8z" fill="#8a3d18"/><path d="M-4-14l7 4M0-16l6 3" stroke="#fff"/>`) + G(610, 150, 1.4, '<path d="M-13-20h26q0 20-8 20H-5q-8 0-8-20zM13-16q10 2 2 10" fill="#fff"/><path d="M-11-19h22" stroke="#8a5a34" stroke-width="4"/>') })}${Object.keys(ROOM).map(k => `<button class="cc-spot${k !== 'lock' && k !== 'tea' ? ' up' : ''}" data-pick="${k}" style="left:${ROOM[k][0]}%;top:${ROOM[k][1]}%;width:${ROOM[k][2]}%;height:${ROOM[k][3]}%"><span>${esc(names[k])}</span></button>`).join('')}</div>`;
  const LOOKN = Object.fromEntries(Object.entries(W.LOOK[2]).map(([k, v]) => [k, v[0]]));

  function newsHtml(d) {
    const f = S.f, l = day(d - 1).filter(k => f.how[k]);
    return `<div class="cc-paper"><h3>${W.PAPER}</h3>${l.map(k => { const c = C[k], h = f.how[k], t = h === 'ok' ? c.gnews : h === 'kevin' ? c.news : `${c.c.replace(/^the /, '').toUpperCase()}: ${W.STILL} ${f.bad[k] ? mixText(f.bad[k], c.c) : ''}`, n = t.split(/(?<=[.”]) /); return `<p><b>${esc(n[0])}</b> ${esc(n.slice(1).join(' '))}</p>`; }).join('') || '<p>Nothing happened. Everybody was disappointed.</p>'}
      ${W.POSTER[d - 1] ? `<p class="cc-poster">${esc(W.POSTER[d - 1])}<small>Paid for by a friend of the street</small></p>` : ''}${W.ADS[d] ? `<p class="cc-ad">${esc(W.ADS[d])}</p>` : ''}</div>`; }

  const K = {
    kevin: { html: () => h2(W.KEVIN[0]) + paras(W.KEVIN[1]) + next('Open the shop') + shop({ pot: true }) },
    quiet: { html: () => h2(W.QUIET[0]) + paras(W.QUIET[1]) + next('Open the door') + shop() },
    news: { html: s => h2('Day ' + s.d) + newsHtml(s.d) + next('Open the shop') },
    paper: { html: () => h2('The next morning') + newsHtml(7) + next('Get everybody together') },

    cust: { html: s => { const c = C[s.c], q = S.q, cust = WHO[s.c]();
        if (q.st === 'ok' || q.st === 'kevin') return h2(q.st === 'ok' ? W.WORKED : W.KHELP) + paras(q.st === 'ok' ? c.good : c.kdone) + `<p class="cc-pay">${q.st === 'ok' ? `You earn ${q.pay} coins.` : `You earn 30 coins. ${esc(W.GROW[Math.min(10, S.k - 1)])}`}</p><p class="cc-real">${esc(c.real)} <span class="cc-small">(${sec(c.sec)})</span></p>` + next() + shop({ place: c.place, who: q.st === 'ok' ? cust : '', brew: '#e0b13a' });
        if (q.st === 'bad') return h2(W.SORRY) + paras(mixText(q.mix, c.c)) + (q.jarsay ? paras(q.jarsay) : '') + `<p class="cc-small">${q.fresh ? 'That’s a new one for your Book of Regrets.' : 'You’ve done that before. It’s already in your Book of Regrets.'}</p><div class="cc-btns two"><button data-pick="again">Put ${esc(c.c)} back, and try again</button><button data-pick="give">Say sorry, and shut the door</button></div>` + shop({ place: c.place, who: cust, brew: '#a8566a', boom: 1 });
        const p = q.pot || [];
        return h2(c.head) + (q.tries ? '' : paras(c.say)) + `<div class="cc-two"><p class="cc-card2"><b>Agatha’s recipe book</b>${esc(c.card)}</p><div class="cc-kev"><p>${esc(c.kevin)}</p><button data-pick="kevin">Let Kevin help</button></div></div>
          <p class="cc-small">Put two things in the cauldron. Drag them in, or click them.</p><div class="cc-shelf">${Object.entries(W.ITEMS).map(([k, n]) => `<button data-item="${k}" ${p.includes(k) ? 'disabled' : ''}>${esc(n)}</button>`).join('')}</div>
          <p class="cc-pot" aria-live="polite">In the cauldron: <b>${p.map(k => esc(W.ITEMS[k])).join(' and ') || 'nothing yet'}</b>${p.length ? ' <button class="cc-link" data-pick="empty">Take it out</button>' : ''}</p><p><button class="cc-go" data-pick="stir" ${p.length === 2 ? '' : 'disabled'}>Stir it</button></p><div class="cc-stage" data-spot="pot">${shop({ place: c.place, who: cust })}</div>`; },
      drop: i => { const q = S.q; q.pot = q.pot || []; if (!q.st && W.ITEMS[i] && !q.pot.includes(i) && q.pot.length < 2) q.pot.push(i); },
      on: e => { const s = step(), c = C[s.c], q = S.q, f = S.f, p = e.pick; q.pot = q.pot || [];
        if (q.st === 'bad') { if (p === 'again') { q.st = ''; q.pot = []; } else if (p === 'give') { f.how[s.c] = 'no'; f.bad[s.c] = q.mix; go(); } return; }
        if (q.st) return;
        if (p === 'empty') q.pot = [];
        else if (p === 'kevin') { q.st = 'kevin'; f.how[s.c] = 'kevin'; f.helps++; pay(30); grow(1); if (c.dead) f.dead.push(c.dead); }
        else if (p === 'stir' && q.pot.length === 2) { const k = q.pot.slice().sort().join('+'); if (q.pot.includes('jar')) { q.jarsay = W.JARSAY[Math.min(f.jar, 4)]; f.jar++; } else q.jarsay = '';
          if (k === c.ok) { q.st = 'ok'; q.pay = q.tries ? 5 : 8; f.how[s.c] = 'ok'; pay(q.pay); } else { q.st = 'bad'; q.mix = k; q.tries = (q.tries || 0) + 1; pay(-1); saved.mix = saved.mix || {}; q.fresh = !saved.mix[k]; if (q.fresh) saved.mix[k] = c.c; } } } },

    look: { html: () => { const q = S.q, seen = q.seen || [], L = W.LOOK[2]; return h2(W.LOOK[0]) + (q.say ? `<div aria-live="polite">${paras(q.say)}</div>` : paras(W.LOOK[1])) + (seen.length === 5 ? next('What does it all mean?') : `<p class="cc-small">${seen.length} of 5 found</p>`) + room(LOOKN); },
      on: e => { const q = S.q; q.seen = q.seen || []; if (!W.LOOK[2][e.pick]) return; q.say = W.LOOK[2][e.pick][1]; if (!q.seen.includes(e.pick)) q.seen.push(e.pick); } },
    pit: { html: () => { const q = S.q; return order(W.PIT[3], W.PITNO, q, W.PIT[0], W.PIT[1], W.PIT[2], W.PIT[4]) + (q.done ? next() : '') + svg(860, 200, `<path d="M0 0h860v200H0z" fill="#1d1830"/><circle cx="760" cy="44" r="22" fill="#f3ecdc"/><path d="M0 150h860v50H0z" fill="#3a3326"/>${q.i ? `<ellipse cx="430" cy="172" rx="${60 + q.i * 8}" ry="17" fill="${q.i > 1 ? '#7a3f4a' : INK}" stroke="${INK}" stroke-width="4"/>` : ''}${q.i > 5 ? Array.from({ length: 16 }, (_, i) => ghost(60 + i * 50, 150 - (i % 3) * 20, 1.05)).join('') : ''}${kevinPic(800, 200, Math.min(1.6, kz()))}`, 'cc-scene'); }, on: e => orderOn(W.PIT[3], W.PITNO, e.pick) },
    tablet: { html: () => { const q = S.q, on = q.on || []; return h2(W.TABLET[0]) + paras(on.length === 5 ? W.TABLET[3] : W.TABLET[1]) + (on.length === 5 ? next() : '') + `<div class="cc-lead">${W.TABLET[2].map((l, i) => `<button data-pick="${i}" class="${on.includes(i) ? '' : 'back'}" aria-label="${on.includes(i) ? esc(l) : 'Line ' + (i + 1) + ', written backwards'}"><span>${esc(l)}</span></button>`).join('')}</div>`; }, on: e => { const q = S.q; q.on = q.on || []; if (W.TABLET[2][e.pick] && !q.on.includes(+e.pick)) q.on.push(+e.pick); } },
    clue: { html: s => { const c = W.CLUES[s.d], q = S.q, o = q.id && c.ask[1][q.id - 1]; q.o = q.o || shuffle([1, 2, 3]);
        return h2(q.ok || o ? c.ask[0] : c.head || c.ask[0]) + (o ? `<p class="cc-said">${esc(o[0])}</p>${paras(o[2])}` : c.text ? paras(c.text) + `<p><b>${esc(c.ask[0])}</b></p>` : '') + (q.ok ? `<p class="cc-note"><b>In your casebook:</b> ${esc(c.note)}</p>` + next() : btns(q.o.filter(i => !(q.no || []).includes(i)).map(i => [i, c.ask[1][i - 1][0]]))) + shop({ pot: false, scorch: 1, who: { 3: WHO.mage, 4: WHO.medea, 5: WHO.ghost }[s.d] ? { 3: WHO.mage, 4: WHO.medea, 5: WHO.ghost }[s.d]() : '' }); },
      on: e => { const c = W.CLUES[step().d], q = S.q, o = c.ask[1][e.pick - 1]; if (!o || q.ok) return; q.id = +e.pick; if (o[1]) { q.ok = 1; if (!S.f.notes.includes(step().d)) S.f.notes.push(step().d); } else (q.no = q.no || []).push(q.id); } },

    night: { html: s => { const n = W.NIGHT[s.d], q = S.q, r = W.RENT[s.d], can = S.c >= r;
        if (q.id === 'shut') return h2(W.SHUT[0]) + paras(W.SHUT[1]) + btns([['back', 'No, wait. Go back and think again']]) + shop({ nokevin: 1, pot: false, nojar: 1 });
        if (q.id) return h2(q.id === 'paid' ? 'The rent is paid' : 'Kevin pays the rent') + paras(q.id === 'paid' ? W.PAID[s.d - 1] : W.LOAN) + (q.id === 'loan' ? `<p class="cc-pay">${esc(W.GROW[Math.min(10, S.k - 1)])}</p>` : '') + (W.RENT[s.d + 1] ? `<p class="cc-small">Tomorrow the rent goes up to ${W.RENT[s.d + 1]} coins.</p>` : '') + next() + shop({ who: q.id === 'paid' ? WHO.proper() : '', pot: false, place: 'night' });
        return h2(n[0]) + paras(n[1]) + `<p class="cc-pay">The rent is ${r} coins. You have ${S.c}.</p>` + btns(can ? [['paid', `Pay him ${r} coins`]] : [['loan', 'Let Kevin pay it'], ['shut', 'Give up the shop']], 'two') + shop({ who: WHO.proper(), pot: false, place: 'night' }); },
      on: e => { const q = S.q, r = W.RENT[step().d], can = S.c >= r; if (q.id === 'shut') { if (e.pick === 'back') q.id = ''; return; } if (q.id) return; if (e.pick === 'paid' && can) { q.id = 'paid'; pay(-r); } else if (e.pick === 'loan' && !can) { q.id = 'loan'; pay(-S.c); grow(2); } else if (e.pick === 'shut' && !can) q.id = 'shut'; } },
    canidia: { html: () => { const c = W.CANIDIA, q = S.q; return h2(c[0]) + (q.id ? paras(c[3][q.id - 1]) + paras(c[4]) + next() : paras(c[1]) + btns(c[2].map((t, i) => [i + 1, t]))); }, on: e => { if (!S.q.id && e.pick) S.q.id = +e.pick; } },
    serious: { html: () => { const c = W.SERIOUS; return h2(c[0]) + `<div class="cc-plain">${paras(c[1])}</div><blockquote class="cc-quote">${esc(c[2])}<small>${esc(c[3])}</small></blockquote><div class="cc-plain">${paras(c[4])}</div><p class="cc-small">Read the poem in ${sec(13)}.</p>` + next(); } },
    facts: { html: s => { const x = W.FACTS[s.d]; return h2(x[0]) + `<p>${esc(x[1])}</p><blockquote class="cc-quote">“${esc(x[2].replace(/“/g, '‘').replace(/”/g, '’'))}”<small>${esc(x[3])}</small></blockquote><p class="cc-real"><b>${esc(x[4])}.</b> ${esc(x[5])}</p><p class="cc-small">Read more in ${x[6].map(sec).join(' and ')}.</p>` + next(s.d < 6 ? 'Go to bed' : 'Go to bed. Tomorrow, you’ll tell them who did it'); } },

    accuse: { html: () => { const q = S.q, no = q.no || []; return h2(W.ACCUSE[0]) + (q.id ? `<p class="cc-said">You point at ${esc(W.SUSPECTS[q.id][0])}.</p>${paras(W.SUSPECTS[q.id][2])}` : paras(W.ACCUSE[1])) + `<div class="cc-sus">${Object.keys(W.SUSPECTS).map(k => `<button data-pick="${k}" ${no.includes(k) ? 'disabled' : ''}>${svg(150, 150, `<path d="M0 0h150v150H0z" fill="#e8dcc4"/>${k === 'kevin' ? kevinPic(75, 148, 1.1) : G(75, 146, 1, WHO[k]())}`)}<b>${W.SUSPECTS[k][0]}</b><span>${W.SUSPECTS[k][1]}</span></button>`).join('')}</div>`; },
      on: e => { const q = S.q, p = e.pick; if (!W.SUSPECTS[p]) return; if (p === 'proper') { S.f.wrong = (q.no || []).length; return go(); } q.id = p; (q.no = q.no || []).push(p); } },
    confess: { html: () => h2(W.CONFESS[0]) + paras(W.CONFESS[1].replace('{help}', S.f.helps ? W.CONFESSHELP[1].replace('{n}', times(S.f.helps)) : W.CONFESSHELP[0])) + next('Where is she?') + shop({ who: WHO.proper(), pot: false }) },
    where: { html: () => h2(W.WHERE[0]) + `<div aria-live="polite">${paras(S.q.say || W.WHERE[1])}</div>` + room(LOOKN), on: e => { const a = W.WHERE[2][e.pick]; if (a === 1) go(); else if (a) S.q.say = a; } },
    found: { html: () => h2(W.FOUND[0]) + paras(W.FOUND[1].replace('{jar}', S.f.jar ? W.FOUNDJAR[1].replace('{n}', times(S.f.jar)) : '')) + next('Get her out') + svg(860, 260, `<path d="M0 0h860v260H0z" fill="#54382c"/><path d="M0 226h860v34H0z" fill="#8a6238"/><g class="cc-thin">${jarPic(330, 230, 4.2, 1)}</g>${kevinPic(690, 262, Math.min(2, kz() + .3))}`, 'cc-scene') },
    undo: { html: () => { const q = S.q; return order(W.UNDO[3], W.UNDONO, q, W.UNDO[0], W.UNDO[1], '', 'You did it!') + (q.done ? next('Look inside') : ''); }, on: e => orderOn(W.UNDO[3], W.UNDONO, e.pick) },
    saved: { html: () => h2(W.SAVED[0]) + paras(W.SAVED[1].replace('{jar}', W.SAVEDJAR[S.f.jar >= 4 ? 4 : S.f.jar ? 1 : 0])) + next() + shop({ who: WHO.agatha(), x: 300, pot: false, nojar: 1, top: G(170, 292, 1.35, WHO.proper()) }) },
    end: { enter: () => { S.f.end = S.k >= 8 ? 'big' : S.k >= 4 ? 'mid' : 'small'; }, html: () => { const e = W.ENDS[S.f.end]; return h2(e[0]) + paras(e[1]) + paras(W.PROPEREND) + next() + shop({ who: WHO.agatha(), pot: false, nojar: 1, top: G(495, 84, .82, `<path d="M-17 0q-5-30 0-40h34q5 10 0 40z" fill="#dfe8ee"/><path d="M-19-48h38v9h-38z" fill="#8a6238"/><circle cy="-26" r="8" fill="#ecc6a4"/>${eyes(0, -27, 3)}<path d="M-12-15h24v11h-24z" fill="#fff"/><path d="M-8-10h16" stroke-width="1.5"/>`) }); } },
    last: { html: () => { const f = S.f, n = Object.keys(saved.mix || {}).length; return h2(W.GRAVES[0]) + paras(f.dead.length ? W.GRAVES[1] : W.GRAVES[2]) + `<ul class="cc-graves">${f.dead.map(d => `<li><b>${esc(d[0])}</b><span>${esc(d[1])}</span></li>`).join('')}</ul><p class="cc-tell">Your Book of Regrets has ${n} of 45 disasters in it.</p><p><button class="cc-go" data-do="restart">Open the shop again</button></p>
        <h3>The theory was there all along</h3><ul class="cc-the">${W.THEORY.map(t => `<li><b>${esc(t[0])}${/\?$/.test(t[0]) ? '' : ':'}</b> ${esc(t[1])} <span class="cc-small">(${sec(t[2])})</span></li>`).join('')}</ul><blockquote class="cc-quote">“${esc(W.LASTQ[0])}”<small>${esc(W.LASTQ[1])}</small></blockquote><h3>${esc(W.MADEUP[0])}</h3><div class="cc-real">${W.MADEUP[1].split('\n').map(p => `<p>${esc(p)}</p>`).join('')}</div>`; } }
  };

  // ---------- drawing the page
  const css = document.createElement('style'); css.textContent = `
  .cc-wrap{max-width:940px;margin:0 auto;padding:10px max(3vw,14px) 50px}.cc-wrap h1{font-size:clamp(26px,3vw,34px);margin:0 0 8px}.cc-wrap h1 small{font:17px Arial,sans-serif;color:#5a4636;margin-left:8px}
  .cc-bar{display:flex;flex-wrap:wrap;gap:4px 18px;background:#140e0b;color:#f3ecdc;border-radius:14px 14px 0 0;padding:9px 20px;font-size:16px;align-items:center}.cc-bar b{color:#e08a4c}.cc-bar i{font-style:normal;font-weight:700;color:#fff}.cc-bar .st{margin-right:auto}
  .cc-meter{display:inline-block;width:120px;height:13px;border:1px solid #f3ecdc;border-radius:7px;overflow:hidden;vertical-align:-2px;margin-left:5px}.cc-meter span{display:block;height:100%;background:#8fbf5a;transition:width .6s}
  .cc-card{background:#fffaf2;border:2px solid #d9c9b0;border-radius:14px;padding:16px 20px;margin:0 0 14px}.cc-bar+.cc-card{border-radius:0 0 14px 14px;border-top:0}.cc-card h2{font:29px/1.15 Georgia,serif;margin:0 0 8px;outline:0}.cc-card h3{font:23px/1.2 Georgia,serif;margin:14px 0 6px}.cc-card p{margin:0 0 11px}.cc-card svg{display:block;width:100%;height:auto}
  .cc-tell{font:20px/1.4 Georgia,serif}.cc-said{font:italic 18px/1.4 Georgia,serif;color:#5a4636}.cc-small{font-size:15px;color:#5a4636}.cc-pay{font-weight:700;font-size:18px}
  .cc-scene{border:3px solid #140e0b;border-radius:12px;box-sizing:border-box}.cc-stage{position:relative}.cc-stage.over .cc-scene{border-color:#cf7a3c}
  .cc-btns{display:grid;gap:9px;margin:4px 0 12px}.cc-btns.two{grid-template-columns:1fr 1fr}
  .cc-btns button,.cc-shelf button,.cc-kev button,.cc-sus button{font:700 18px/1.3 Arial,sans-serif;text-align:left;padding:11px 16px;min-height:48px;border-radius:12px;border:2px solid #140e0b;background:#fff;color:#140e0b;cursor:pointer}
  .cc-moved .cc-btns button:hover:enabled,.cc-moved .cc-shelf button:hover:enabled,.cc-moved .cc-kev button:hover,.cc-moved .cc-sus button:hover:enabled{background:#f3ecdc;border-color:#cf7a3c}
  .cc-go{font:700 20px Arial,sans-serif;background:#cf7a3c;color:#140e0b;border:0;border-radius:999px;padding:12px 28px;cursor:pointer;margin:2px 10px 2px 0}.cc-go:hover:enabled{background:#e08a4c}.cc-go:disabled{background:#d9c9b0;color:#5a4636;cursor:default}.cc-wrap button:focus-visible,.cc-wrap summary:focus-visible{outline:3px solid #cf7a3c;outline-offset:2px}
  .cc-two{display:grid;grid-template-columns:1.6fr 1fr;gap:12px;margin:0 0 12px}.cc-card .cc-card2{margin:0;background:#f3ecdc;border:2px solid #8a6238;border-radius:4px 14px 14px 4px;border-left-width:12px;padding:11px 16px;font:italic 18px/1.4 Georgia,serif}.cc-card2 b{display:block;font:700 15px Arial,sans-serif;margin-bottom:4px}
  .cc-kev{background:#e6f0d8;border:2px solid #6f9a4a;border-radius:14px;padding:11px 16px}.cc-kev p{font:18px/1.35 Georgia,serif}
  .cc-shelf{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:0 0 10px}.cc-shelf button{font-size:16px;padding:8px;text-align:center;cursor:grab;touch-action:none;background:#f3ecdc}.cc-shelf button:disabled{opacity:.4;cursor:default}.cc-pot{font-size:18px}.cc-ghostitem{position:fixed;z-index:99;pointer-events:none;opacity:.9;transform:rotate(-4deg);font:700 16px Arial,sans-serif;padding:8px;border-radius:12px;border:2px solid #140e0b;background:#f3ecdc}
  .cc-spot{position:absolute;border:2px dashed transparent;border-radius:10px;background:none;cursor:pointer;padding:2px;display:flex;align-items:flex-end;justify-content:center;font:700 14px/1.2 Arial,sans-serif;color:#140e0b}.cc-spot span{white-space:nowrap;background:#fffaf2;border:1px solid #140e0b;border-radius:6px;padding:2px 6px}.cc-spot.up{align-items:flex-start}.cc-thin *{vector-effect:non-scaling-stroke}.cc-spot:hover{border-color:#e0b13a}
  .cc-real{background:#f3ecdc;border-left:5px solid #cf7a3c;border-radius:10px;padding:12px 16px;font-size:17px}.cc-real p:last-child{margin:0}.cc-note{background:#fff;border:2px solid #140e0b;border-radius:10px;padding:11px 16px;font-size:17px}.cc-quote{border-left:5px solid #140e0b;padding:2px 0 2px 16px;margin:0 0 12px;font:italic 19px/1.4 Georgia,serif}.cc-quote small{display:block;font:14px Arial,sans-serif;color:#5a4636;margin-top:4px}
  .cc-plain .cc-tell{font:18px/1.5 Arial,sans-serif}
  .cc-paper{background:#fff;border:2px solid #140e0b;padding:14px 22px;margin:0 0 14px;font:18px/1.4 Georgia,serif}.cc-paper h3{font:700 31px Georgia,serif;text-align:center;border-bottom:4px double #140e0b;margin:0 0 12px;padding-bottom:6px}.cc-paper p b{font-size:20px}.cc-paper .cc-poster{border:4px solid #140e0b;background:#f6dfa8;text-align:center;font:700 23px/1.2 Arial,sans-serif;padding:13px;margin:14px auto;max-width:520px}.cc-poster small{display:block;font:14px Arial,sans-serif;margin-top:5px}.cc-ad{font-size:16px;font-style:italic;border-top:1px solid #140e0b;padding-top:9px}
  .cc-done{margin:0 0 12px;padding-left:24px;font-size:17px;color:#5a4636}.cc-lead{background:#8d9296;border:3px solid #140e0b;border-radius:6px 16px 8px 14px;padding:14px;display:grid;gap:6px;margin:0 0 12px}.cc-lead button{background:none;border:1px dashed #4a4e52;border-radius:6px;padding:8px 14px;font:700 21px/1.3 Georgia,serif;color:#140e0b;cursor:pointer;min-height:46px}.cc-lead span{display:inline-block;transition:transform .6s}.cc-lead .back span{transform:scaleX(-1)}
  .cc-sus{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}.cc-sus button{text-align:center;padding:8px}.cc-sus button:disabled{opacity:.4;cursor:default}.cc-sus span{display:block;font:15px/1.3 Arial,sans-serif;color:#5a4636}.cc-sus svg{border-radius:8px;margin-bottom:6px}
  .cc-graves{list-style:none;margin:0 0 14px;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}.cc-graves li{background:#c4bdae;border:3px solid #140e0b;border-radius:75px 75px 6px 6px;padding:30px 14px 14px;text-align:center;min-height:140px}.cc-graves b{display:block;font:700 17px/1.2 Georgia,serif;margin-bottom:6px}.cc-graves span{font:italic 16px/1.3 Georgia,serif}
  .cc-the{margin:0 0 14px;padding:0;list-style:none}.cc-the li{padding:8px 0;border-top:1px solid #d9c9b0;font-size:17px}.cc-link{background:none;border:0;padding:4px;font:15px Arial,sans-serif;color:#8a3d18;text-decoration:underline;cursor:pointer}
  .cc-books{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start;margin:0 0 12px}.cc-books details{background:#fffaf2;border:2px solid #d9c9b0;border-radius:12px;padding:10px 16px}.cc-books summary{font-weight:700;font-size:17px;cursor:pointer}.cc-books ol,.cc-books ul{margin:8px 0 0;padding-left:20px;font-size:16px;line-height:1.4}.cc-books li{margin-bottom:6px}
  .cc-float{animation:cc-float 4s ease-in-out infinite alternate}.cc-bub{animation:cc-float 1.3s ease-in-out infinite alternate}.cc-blink{animation:cc-blink 5s infinite;transform-box:fill-box;transform-origin:50% 50%}.cc-boom{animation:cc-boom 1.6s ease-out forwards;transform-box:fill-box;transform-origin:50% 100%}.cc-grow{transform-box:fill-box;transform-origin:50% 100%;animation:cc-grow 1.1s ease-out}
  @keyframes cc-float{to{transform:translateY(-7px)}}@keyframes cc-blink{0%,93%,100%{transform:none}96%{transform:scaleY(.1)}}@keyframes cc-boom{from{transform:scale(.2)}50%{transform:scale(1.1);opacity:1}to{transform:scale(1.4);opacity:0}}@keyframes cc-grow{from{transform:scale(.78)}40%{transform:scale(1.12)}60%{transform:scale(.95)}}
  @media(prefers-reduced-motion:reduce){.cc-float,.cc-bub,.cc-blink,.cc-grow{animation:none}.cc-boom{display:none}.cc-lead span{transition:none}}
  @media(max-width:700px){.cc-two,.cc-books{grid-template-columns:1fr}.cc-shelf{grid-template-columns:1fr 1fr}.cc-sus{grid-template-columns:1fr 1fr}.cc-spot{font-size:11px}}`; document.head.appendChild(css);

  const bar = () => { const s = step(), d = S.dc; return `<div class="cc-bar"><span class="st">${s.d < 7 ? `Day <b>${s.d}</b> of 6: ${W.DAYS[s.d]}` : '<b>The answer</b>'}</span><span>Coins: <b>${S.c}</b>${d ? ` <i>(${d > 0 ? '+' : '−'}${Math.abs(d)})</i>` : ''}</span>${W.RENT[s.d] ? `<span>Rent tonight: <b>${W.RENT[s.d]}</b></span>` : ''}<span>Kevin: <span class="cc-meter" role="img" aria-label="Kevin is ${S.k >= 8 ? 'enormous' : S.k >= 4 ? 'big' : 'small'}"><span style="width:${Math.min(100, S.k * 10)}%"></span></span></span></div>`; };
  const books = () => { const m = saved.mix || {}, l = Object.keys(m); return `<div class="cc-books"><details data-book="case" ${S.bk === 'case' ? 'open' : ''}><summary>Your casebook (${S.f.notes.length} ${S.f.notes.length === 1 ? 'clue' : 'clues'})</summary>${S.f.notes.length ? `<ol>${S.f.notes.map(n => `<li>${esc(W.CLUES[n].note)}</li>`).join('')}</ol>` : '<p>It’s empty. So is the shoe.</p>'}</details><details data-book="regret" ${S.bk === 'regret' ? 'open' : ''}><summary>The Book of Regrets (${l.length} of 45)</summary>${l.length ? `<ul>${l.map(k => `<li><b>${k.split('+').map(i => W.ITEMS[i]).join(' + ')}:</b> ${esc(mixText(k, m[k]))}</li>`).join('')}</ul>` : '<p>You haven’t got any regrets yet.</p>'}</details></div>`; };
  function paint() {
    sel = null; const el = $('cc-game'), s = step(), grave = s.k === 'canidia' || s.k === 'serious';
    el.innerHTML = S.open ? `<section class="cc-card">${h2(W.OPEN[0])}${paras(W.OPEN[1])}<p class="cc-tell"><b>${esc(W.OPEN[2])}</b></p><p><button class="cc-go" data-do="open">Take the keys</button></p>${shop({ pot: false, nokevin: 1, scorch: 1, place: 'night' })}</section>`
      : bar() + `<section class="cc-card">${K[s.k].html(s)}</section>${grave || s.k === 'last' && !Object.keys(saved.mix || {}).length ? '' : books()}<p><button class="cc-link" data-do="restart">Start again</button></p>`;
    el.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => { if (d.open) S.bk = d.dataset.book; else if (S.bk === d.dataset.book) S.bk = ''; }));
    if (moveFocus) { const t = el.querySelector('h2'); if (t) t.focus({ preventScroll: true }); if (el.getBoundingClientRect().top < 0 && !S.stay) window.scrollTo(0, 0); }
    S.grew = 0; S.stay = 0; el.classList.remove('cc-moved');   // hover colours wait until the mouse moves, so nothing looks chosen
  }
  function go() { if (S.at >= STEPS.length - 1) return; S.at++; S.q = {}; const s = step(); if (K[s.k].enter) K[s.k].enter(s); }
  function act(fn, stay) { S.dc = 0; fn(); S.stay = stay; save(); moveFocus = !stay; paint(); }
  const drop = i => act(() => K.cust.drop(i), 1);

  const root = $('cc-game'); let dragged = false, drag = null;
  root.addEventListener('mousemove', () => root.classList.add('cc-moved'));
  root.addEventListener('click', e => {
    if (dragged) { dragged = false; return; }
    const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, k = K[step().k];
    if (d.do === 'open') return act(() => { S.open = false; });
    if (d.do === 'restart') return act(() => { S = fresh(); });
    if (d.do === 'next') return act(go);
    if (d.item) { drop(d.item); const n = root.querySelector(S.q.pot && S.q.pot.length === 2 ? '[data-pick=stir]' : '[data-item]:enabled'); if (n) n.focus({ preventScroll: true }); return; }
    if (d.pick && k.on) act(() => k.on(d), ['empty'].includes(d.pick) || step().k === 'tablet');
  });
  root.addEventListener('pointerdown', e => { const b = e.target.closest('[data-item]'); dragged = false; if (b && !b.disabled && e.button === 0) drag = { b, x: e.clientX, y: e.clientY }; });
  const under = e => { const t = document.elementFromPoint(e.clientX, e.clientY); return t && t.closest('#cc-game [data-spot]'); };
  window.addEventListener('pointermove', e => { if (!drag) return; if (!drag.g) { if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return; const g = drag.g = document.createElement('div'); g.className = 'cc-ghostitem'; g.textContent = drag.b.textContent; root.appendChild(g); }
    drag.g.style.left = e.clientX - 40 + 'px'; drag.g.style.top = e.clientY - 20 + 'px'; const t = under(e); root.querySelectorAll('[data-spot]').forEach(x => x.classList.toggle('over', x === t)); });
  const end = e => { if (!drag) return; const g = drag; drag = null; if (!g.g) return; g.g.remove(); dragged = true; setTimeout(() => { dragged = false; }, 0); if (e.type === 'pointerup' && under(e)) drop(g.b.dataset.item); };
  window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);

  function startAt(d) {   // from a section page: somebody who has already kept the shop until this day
    S = fresh(); S.open = d === 1; if (d === 1) return;
    S.c = 24; S.k = Math.min(7, d); for (let i = 1; i < d; i++) { S.f.notes.push(i); day(i).forEach((c, j) => { S.f.how[c] = j ? 'ok' : 'kevin'; if (!j) { S.f.helps++; if (C[c].dead) S.f.dead.push(C[c].dead); } }); } S.at = STEPS.findIndex(s => s.d === d);
  }
  function open() {
    owner = KEY(); saved = load(); S = saved.run && STEPS[saved.run.at] && saved.run.f ? saved.run : fresh();
    const d = +location.hash.slice(1); if (d >= 1 && d <= 6 && (S.open || step().d !== d)) { startAt(d); save(); }
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);   // used once: otherwise a reload would jump back and lose the game
    moveFocus = false; paint();
  }
  open(); window.addEventListener('hashchange', open);
  if (window.SP && SP.ready) SP.ready.push(() => { if (KEY() !== owner) open(); });   // signed in as someone else
  window.CC = { STEPS, state: () => S, saved: () => saved };   // for the test
})();
