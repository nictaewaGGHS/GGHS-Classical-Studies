/* Iliad (Year 12): "The Real Heroes of Troy", the working parts. All the words are in story.js. Dec 2026.
   STEPS = every screen, in order. e = episode. K[kind] = { html(step), on(what was clicked) }.
   S.r ratings (0 to 100), S.an anger on the couch (0 to 5: at 5 that god climbs into the telly), S.in who is in the telly, S.dead the number in the corner,
   S.dad Dad Voice used in this episode, S.f = what has happened (real[scene] = found Homer's button, cut[woman], son = 'let' | 'back' | 'keep'),
   S.snap = how things stood when the episode began (for "try again"). S.q is emptied at every new screen, S.msg shows at the top of the next one.
   While anybody's in the telly, everybody still on the couch gets 1 angrier every scene.
   LOSING: ratings at 0, or under the episode's target at the end of it, or all four gods in the telly.
   Episode 6 can't be lost, and the ratings go up by themselves. That's on purpose: the worst things get the best ratings.
   The clock (30 seconds a scene) presses "Just watch" when it runs out. The player can turn it off. It stops while the page is hidden.
   telly/#1 to #6 opens one episode (from the section pages). Saved on this device only. No server, no marking. */
(() => {
  const me = document.currentScript, $ = id => document.getElementById(id);
  const KEY = () => 'tv_' + ((window.SP && SP.who && SP.who()) || 'guest');
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY())) || {}; } catch (e) { return {}; } };
  (window.GAMES = window.GAMES || {})['y12-il'] = { live: () => { const n = Object.keys(load().real || {}).length; return n ? [{ k: 'Things that really happen, found', v: n + ' of 16' }] : []; } };
  if (me && me.hasAttribute('data-live')) return;   // on the year page: only the line on the game button

  const W = window.TRY, GODS = ['H', 'A', 'R', 'P'], BTNS = ['fog', 'dream', 'bolt', 'swap', 'watch'], MAX = 5, SECS = 30;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'), any = l => l[Math.floor(Math.random() * l.length)];
  const shuffle = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const num = n => String(n).replace(/\B(?=(\d{3})+$)/g, ',');

  const STEPS = [];
  for (let e = 1; e <= 6; e++) { STEPS.push({ e, k: 't' }); W.SEG[e].forEach(x => { const [k, id] = x.split(':'); STEPS.push({ e, k, id }); }); }
  const TOTAL = Object.keys(W.SCENES).length;

  let S, saved, owner = null, moveFocus = false, left = SECS;
  const fresh = () => ({ open: true, at: 0, r: 50, an: { H: 1, A: 1, R: 1, P: 1 }, in: {}, dead: 0, dad: 0, q: {}, f: { real: {}, cut: {} } });
  const save = () => { saved.run = S; try { localStorage.setItem(KEY(), JSON.stringify(saved)); } catch (e) { } };
  const step = () => STEPS[S.at], clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const rate = n => { S.r = clamp(S.r + n, 0, 100); S.dr = (S.dr || 0) + n; };
  const anger = s => { const out = []; for (const m of String(s || '').matchAll(/([HARP])(-?\d)/g)) { const g = m[1], n = +m[2]; if (S.in[g]) continue; S.an[g] = clamp(S.an[g] + n, 0, MAX); out.push([g, n]); if (S.an[g] >= MAX) { S.in[g] = 1; (S.q.climb = S.q.climb || []).push(g); } } return out; };
  const inside = () => GODS.filter(g => S.in[g]).length;

  const paras = s => String(s).split('\n').filter(Boolean).map(p => `<p class="tv-tell">${rich(p)}</p>`).join('');
  const h2 = t => `<h2 tabindex="-1">${esc(t)}</h2>`, next = t => `<p><button class="tv-go" data-do="next">${esc(t || 'Keep watching')}</button></p>`;
  const sec = n => `<a href="../${String(n).toLowerCase().replace('.', '-')}/" target="_blank">section ${n}</a>`;
  const btns = (l, cls = '') => `<div class="tv-btns ${cls}">${l.map(([id, t, s]) => `<button data-pick="${esc(id)}">${esc(t)}${s ? `<small>${esc(s)}</small>` : ''}</button>`).join('')}</div>`;

  // ---------- pictures: the telly is 640 by 360
  const INK = '#140e0b';
  const G = (x, y, z, inner, r = 0) => `<g transform="translate(${x} ${y}) scale(${z})${r ? ` rotate(${r})` : ''}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
  const eyes = (x, y, g = 6) => `<circle cx="${x - g}" cy="${y}" r="1.9" fill="${INK}" stroke="none"/><circle cx="${x + g}" cy="${y}" r="1.9" fill="${INK}" stroke="none"/>`;
  const HELM = c => `<path d="M-18-84q-2-26 18-26t18 26h-8v-9h-20v9z" fill="${c}"/><path d="M-3-110q-22-8-26 20 8-10 14-12 6-6 12-4zM-3-110q12-10 20 2" fill="#8a2c2c"/>`;
  const SPEAR = '<path d="M31 6v-138" stroke="#6b4a35" stroke-width="4"/><path d="M31-150l6 20h-12z" fill="#c9ccd0"/>', SHIELD = c => `<circle cx="-24" cy="-40" r="22" fill="${c}"/><circle cx="-24" cy="-40" r="7" fill="#e0b13a"/>`;
  // somebody standing, feet at 0,0, about 120 tall. p.h helmet colour, p.sp spear, p.sh shield colour, p.top anything on top
  const body = (p = {}) => `<path d="M-15-72h30l15 72h-60z" fill="${p.robe || '#3f7d78'}"/>${p.arms || `<path d="M-15-68l-17 34M15-68l17 34" fill="none" stroke-width="10"/><path d="M-15-68l-17 34M15-68l17 34" fill="none" stroke="${p.robe || '#3f7d78'}" stroke-width="5.5"/>`}${p.back || ''}<ellipse cx="0" cy="-88" rx="17" ry="19" fill="${p.skin || '#d9a070'}"/>${p.hair ? `<path d="M-18-88q0-23 18-23t18 23q-8-12-18-12t-18 12z" fill="${p.hair}"/>` : ''}${p.beard ? `<path d="M-15-84q2 34 15 36 13-2 15-36-7 9-15 9t-15-9z" fill="${p.beard}"/>` : ''}${eyes(0, -89)}${p.mouth || '<path d="M-5-78q5 3 10 0" fill="none"/>'}${p.h ? HELM(p.h) : ''}${p.sh ? SHIELD(p.sh) : ''}${p.sp ? SPEAR : ''}${p.top || ''}`;
  const LONG = c => `<path d="M-17-94q-12 28-6 50M17-94q12 28 6 50" fill="none" stroke-width="11"/><path d="M-17-94q-12 28-6 50M17-94q12 28 6 50" fill="none" stroke="${c}" stroke-width="7"/>`;
  const CROWN = '<path d="M-15-104l-3-17 10 8 8-11 8 11 10-8-3 17z" fill="#e0b13a"/>', CROSS = '<path d="M-7-77q7-5 14 0" fill="none"/><path d="M-11-97l8 4M11-97l-8 4"/>', OH = `<ellipse cy="-77" rx="4" ry="5" fill="${INK}"/>`;
  const WHO = {
    achilles: { robe: '#cf7a3c', hair: '#d9a93a', back: LONG('#d9a93a'), mouth: CROSS }, agamemnon: { robe: '#6b3f73', beard: '#4a3324', hair: '#4a3324', top: CROWN }, menelaus: { robe: '#8a3d18', beard: '#b5552a', hair: '#b5552a', mouth: CROSS }, paris: { robe: '#d98aa0', hair: '#2b1c14', back: LONG('#2b1c14'), skin: '#ecc6a4' },
    hector: { robe: '#35518a', beard: '#2b1c14', hair: '#2b1c14', skin: '#b98055' }, priam: { robe: '#8a8272', beard: '#efe9dc', hair: '#efe9dc', skin: '#b98055' }, diomedes: { robe: '#3f8d84', hair: '#5a3420', beard: '#5a3420' }, glaucus: { robe: '#d9a93a', hair: '#2b1c14', skin: '#a8714a' }, sarpedon: { robe: '#4f7fb0', hair: '#2b1c14', beard: '#2b1c14', skin: '#a8714a' }, patroclus: { robe: '#5d7a3a', hair: '#8a5a34' }, ajax: { robe: '#5a5048', beard: '#2b1c14', hair: '#2b1c14' },
    briseis: { robe: '#e8dcc4', hair: '#3a2418', back: LONG('#3a2418') }, helen: { robe: '#b8c9d9', hair: '#c98f3a', back: LONG('#c98f3a'), skin: '#ecc6a4' }, andromache: { robe: '#7a93a8', hair: '#2b1c14', back: LONG('#2b1c14'), skin: '#b98055' }, hecuba: { robe: '#4a4654', hair: '#cfc8ba', back: LONG('#cfc8ba'), skin: '#b98055' }, greek: { robe: '#8a5a34', h: '#c9954a' }, trojan: { robe: '#4a5f8a', h: '#8f9aa6' }, lycaon: { robe: '#7a93a8', hair: '#2b1c14', skin: '#b98055' }
  };
  const man = (who, x, y = 330, z = 1.3, p = {}, r = 0) => G(x, y, z, body(Object.assign({}, WHO[who], p)), r);
  const FACE = {   // the four on the couch
    Z: { robe: '#f3ecdc', beard: '#efe9dc', hair: '#efe9dc', top: CROWN }, H: { robe: '#7a4684', hair: '#3a2418', back: LONG('#3a2418'), top: '<path d="M-14-106q14-14 28 0l-3 7h-22z" fill="#e0b13a"/>' }, A: { robe: '#8f9aa6', hair: '#5a3420', back: LONG('#5a3420'), h: '#c9ccd0' }, R: { robe: '#8a2c2c', hair: INK, beard: INK, h: '#b0563a' }, P: { robe: '#e59ab0', hair: '#d9a93a', back: LONG('#d9a93a'), skin: '#ecc6a4', top: '<path d="M12-104q6-10 10 0 10 1 3 8 2 10-7 5-9 4-8-5-7-6 2-8z" fill="#cf3f5a"/>' }
  };
  const god = (g, x, y, z, mad, r = 0) => G(x, y, z, body(Object.assign({}, FACE[g], mad > 3 ? { mouth: CROSS, skin: '#e0705a' } : mad > 1 ? { mouth: CROSS } : {})) + (mad > 3 ? '<g class="tv-steam" fill="#fff" stroke-width="1.5"><circle cx="-30" cy="-108" r="7"/><circle cx="-40" cy="-120" r="5"/><circle cx="30" cy="-108" r="7"/><circle cx="40" cy="-120" r="5"/></g>' : ''), r);
  const ship = (x, y, z = 1) => G(x, y, z, `<path d="M-46-14q46 18 92 0l10-26-14 10h-76l-16-12z" fill="${INK}"/><path d="M0-24v-60" stroke="#6b4a35" stroke-width="4"/><path d="M-26-80h52v34q-26 10-52 0z" fill="#f3ecdc"/>`);
  const tent = (x, y, z = 1, c = '#d8ccb4') => G(x, y, z, `<path d="M-52 0l52-78 52 78z" fill="${c}"/><path d="M-14 0l14-52 14 52z" fill="${INK}"/>`);
  const TROY = (x = 0, y = 210, z = 1) => G(x, y, z, `<path d="M0 0v-52h12v-10h12v10h14v-10h12v10h14v-34h12v-10h12v10h14v-10h12v10h12v34h14v-10h12v10h14v-10h12v10h12V0z" fill="#d9b98a"/><path d="M78 0v-24q14-14 28 0V0z" fill="#6b4a35"/>`);
  const BG = {
    beach: () => `<path d="M0 0h640v360H0z" fill="#bfdde4"/><path d="M0 170h640v70H0z" fill="#4f93b0"/><path d="M0 226h640v134H0z" fill="#e6cf9a"/>${ship(90, 216, .9)}${ship(230, 210, .75)}${ship(560, 214, .85)}`,
    night: () => `<path d="M0 0h640v360H0z" fill="#262040"/><circle cx="540" cy="60" r="26" fill="#f3ecdc"/><path d="M0 230h640v130H0z" fill="#5a5048"/>${ship(110, 224, .7)}${ship(500, 226, .7)}`,
    plain: () => `<path d="M0 0h640v360H0z" fill="#cfe3e0"/>${TROY(410, 216, 1.1)}<path d="M0 210q320-26 640 0v150H0z" fill="#b9b06a"/>`,
    wall: () => `<path d="M0 0h640v360H0z" fill="#cfe3e0"/><path d="M0 250V90h50V60h50v30h60V60h50v30h60V60h50v30h60V60h50v30h60V60h50v30h60V60h50v30h50v160z" fill="#d9b98a" stroke="${INK}" stroke-width="3"/><path d="M0 130h640M0 170h640M0 210h640" stroke="#b5925f" stroke-width="2"/><path d="M0 250h640v110H0z" fill="#c9a56e"/>`,
    room: () => `<path d="M0 0h640v360H0z" fill="#8a4a3a"/><path d="M0 270h640v90H0z" fill="#d9b98a"/><path d="M60 0h30v270H60zM550 0h30v270h-30z" fill="#e8dcc4" stroke="${INK}" stroke-width="3"/>`,
    cam: () => `<path d="M0 0h640v360H0z" fill="#3a2f44"/>${[...Array(11)].map((_, i) => `<path d="M${i * 64} 0q22 180 0 360" fill="none" stroke="#51425e" stroke-width="16"/>`).join('')}`,
    oly: () => `<path d="M0 0h640v360H0z" fill="#e9c98f"/><path d="M0 280h640v80H0z" fill="#8a5a34"/><path d="M210 40h220v130H210z" fill="#bfdde4" stroke="${INK}" stroke-width="5"/><path d="M250 170q60-90 120 0z" fill="#fff"/>`
  };
  const helmetAt = (x, y, z = 1) => G(x, y, z, `<g transform="translate(0 84)">${HELM('#c9954a')}</g>`);
  const row = (who, n, x0, dx, y, z, p = { sp: 1, sh: '#8a5a34' }) => [...Array(n)].map((_, i) => man(who, x0 + i * dx, y + (i % 2) * 10, z, p)).join('');
  const babe = (x, y, z = 1) => G(x, y, z, `<path d="M-14 0q-4-30 14-30t14 30z" fill="#f3ecdc"/><circle cy="-36" r="13" fill="#d9a070"/>${eyes(0, -38, 5)}<ellipse cy="-30" rx="5" ry="4" fill="${INK}"/><path d="M-12-26l-10-10M12-26l10-10" stroke="#d9a070" stroke-width="5"/>`);
  const duck = (x, y, z = 1) => G(x, y, z, `<path d="M-30-8q-4-22 18-20 20 4 26-14 2-18 18-16 14 2 12 18-2 40-40 40-28 0-34-8z" fill="#f2c94c"/><path d="M42-44l16 5-14 6z" fill="#cf7a3c"/><circle cx="34" cy="-46" r="2.4" fill="${INK}"/>`);
  const vulture = (x, y, f = 1) => G(x, y, 1, `<g transform="scale(${f} 1)"><path d="M-16 0q-14-46 12-50 26 2 18 50z" fill="#4a3f3a"/><path d="M2-46q14-4 16-20" fill="none" stroke="#e58a9a" stroke-width="8"/><circle cx="18" cy="-68" r="8" fill="#e58a9a"/><path d="M24-70l14 5-14 4z" fill="#e0b13a"/><circle cx="19" cy="-70" r="1.8" fill="${INK}"/></g>`);
  const cloud = (x, y, z, c = '#fff', o = .93) => `<g class="tv-drift" transform="translate(${x} ${y}) scale(${z})"><path d="M-70 20q-26-6-18-28 4-20 28-16 8-30 40-26 26-20 46 6 32-6 34 20 24 16-2 40-20 12-128 4z" fill="${c}" opacity="${o}"/></g>`;
  const PIC = {   // b = the button that was pressed, if any
    sword: b => BG.beach() + tent(330, 270, 1.3) + man('agamemnon', 210, 330, 1.5, { mouth: OH }) + man('achilles', 420, 330, 1.5, { top: b === 'swap' || b === 'watch' ? '' : '<path d="M30-36l44-34" stroke="#c9ccd0" stroke-width="6"/><path d="M26-42l12 14" stroke="#e0b13a" stroke-width="5"/>' }) + (b === 'swap' ? god('A', 492, 334, 1.5, 0) : ''),
    tent: b => BG.night() + (b === 'bolt' ? '' : tent(320, 330, 3, '#a8566a')) + G(320, 326, 1.4, `<path d="M-90 0h180v-20h-180z" fill="#6b3f73"/><ellipse cx="-66" cy="-32" rx="20" ry="16" fill="#d9a070"/><path d="M-72-20q-20 14-26-6z" fill="#4a3324"/><path d="M-72-34h8M-58-34h8"/><path d="M-46-20q60-44 130 0z" fill="#8a5a9a"/>`) + (b ? '' : '<text x="180" y="170" font-family="Georgia,serif" font-size="50" fill="#fff">Z z z</text>'),
    beach: b => BG.beach() + row('trojan', 4, 400, 62, 326, 1.05) + row('greek', 3, 150, 60, 330, 1.05, { sp: 1, mouth: OH, skin: b === 'bolt' ? '#a8c48a' : '' }) + man('achilles', 50, 350, 1.1, { mouth: '<path d="M-6-76q6-5 12 0" fill="none"/><path d="M-7-84v8M7-84v8" stroke="#4f93b0"/>' }),
    strap: b => BG.plain() + man('menelaus', 250, 332, 1.5, { h: '#c9954a', mouth: b === 'fog' ? OH : CROSS }) + (b === 'fog' ? helmetAt(322, 250, 1.4) : man(b === 'swap' ? 'menelaus' : 'paris', 390, 318, 1.4, { h: '#c9954a', mouth: OH }, b === 'swap' ? 0 : -52)),
    truce: b => BG.plain() + row('greek', 3, 90, 78, 336, 1.15, b === 'fog' || b === 'watch' || !b ? { mouth: '<path d="M-6-80q6 9 12 0z" fill="#fff"/>' } : { sp: 1, mouth: CROSS }) + row('trojan', 3, 400, 78, 336, 1.15, b === 'fog' || b === 'watch' || !b ? { mouth: '<path d="M-6-80q6 9 12 0z" fill="#fff"/>' } : { sp: 1, mouth: CROSS }) + G(325, 344, 1, '<path d="M-20 0v-24h14v14h18v10zM16 0v-24h14v14h16v10z" fill="#8a5a34"/>'),
    swapshop: b => BG.plain() + man('glaucus', 230, 332, 1.5, { robe: b === 'dream' ? '#a8733a' : '#e0b13a', mouth: '<path d="M-7-80q7 9 14 0z" fill="#fff"/>' }) + man('diomedes', 400, 332, 1.5, { robe: b === 'dream' ? '#e0b13a' : '#a8733a', mouth: '<path d="M-7-80q7 9 14 0z" fill="#fff"/>' }) + '<path d="M80 344l110-26M450 318l110 26" stroke="#6b4a35" stroke-width="5"/>',
    vultures: b => BG.plain() + `<path d="M306 300V150M306 200l-60-50M306 180l64-46" stroke="#6b4a35" stroke-width="16" fill="none" stroke-linecap="round"/><g fill="#6f8f4a"><circle cx="240" cy="140" r="34"/><circle cx="374" cy="122" r="36"/><circle cx="306" cy="110" r="50"/></g>` + (b === 'fog' || b === 'dream' ? '' : vulture(258, 112) + vulture(356, 104, -1)) + man('hector', 120, 336, 1.45, { h: '#c9954a', sp: 1 }) + man('ajax', 510, 342, 1.95, { h: '#8f9aa6', sh: '#a8733a' }),
    baby: b => BG.wall() + man('hector', 250, 340, 1.55, b === 'swap' || b === 'watch' || b === 'fog' ? {} : { h: '#c9954a' }) + (b === 'swap' ? duck(248, 180, 1.2) : b === 'watch' ? helmetAt(180, 332, 1.2) : '') + man('andromache', 410, 340, 1.45, { mouth: '<path d="M-6-79q6 6 12 0" fill="none"/>' }) + babe(338, 270, 1.3),
    wall: b => `${BG.plain()}<path d="M330 330V130h36v-24h36v24h40v-24h36v24h40v-24h36v24h86v200z" fill="#a8895a" stroke="${INK}" stroke-width="3"/><path d="M400 330v-110h90v110z" fill="${b === 'fog' || b === 'watch' ? INK : '#6b4a35'}" stroke="${INK}" stroke-width="3"/>` + man('hector', 210, 336, 1.5, { h: '#c9954a', arms: '<path d="M-15-68l-14-46M15-68l14-46" fill="none" stroke-width="9"/>', top: '<path d="M-44-124l10-30 34-14 40 10 8 28-30 16h-40z" fill="#8d877c"/>' }) + man('trojan', 90, 332, 1.2) + (b === 'bolt' ? '' : G(290, 80, 1.1, `<path d="M0 0q-50-40-90-14 40 6 60 30zM0 0q50-40 90-14-40 6-60 30z" fill="#6b4a35"/><ellipse cy="6" rx="14" ry="22" fill="#8a5a34"/><path d="M-6-14l6-12 6 12z" fill="#e0b13a"/>`) + `<path d="M284 116q-26 20 0 34t-8 40" fill="none" stroke="#a83a2a" stroke-width="9" stroke-linecap="round"/>`),
    wrist: b => BG.plain() + man('diomedes', 190, 332, 1.5, { h: '#c9954a', sp: 1 }) + (b === 'swap' ? man('ajax', 430, 342, 2, { h: '#8f9aa6', mouth: OH }) : god('P', 430, 332, 1.5, 0)) + (b === 'fog' ? cloud(430, 230, 1.5, '#f2a6bc', .9) : '') + G(530, 336, 1, `<path d="M-60 0h100v-16h-100z" fill="#4a5f8a"/><circle cx="54" cy="-10" r="14" fill="#d9a070"/>`),
    ares: b => BG.plain() + god('R', 420, 344, 2.1, b ? 3 : 0) + man('diomedes', 170, 334, 1.4, { h: '#c9954a', sp: 1 }) + (b === 'swap' ? `<g opacity=".35">${god('A', 236, 334, 1.4, 0)}</g>` : ''),
    sorry: b => BG.beach() + tent(520, 300, 1.7) + man('achilles', 440, 336, 1.5, { top: '<path d="M-38-20q-10-36 4-40M-10-20q10-36-4-40M-36-46h28M-32-20h20" fill="none" stroke="#8a5a34" stroke-width="5"/>' }) + man('greek', 90, 332, 1.2, { h: '' , beard: '#8a5a34', hair: '#8a5a34' }) + (b === 'fog' ? '' : G(230, 340, 1.2, `<path d="M-50 0v-36h70V0z" fill="#8a5a34"/><path d="M-54-36q40-44 78 0z" fill="#e0b13a"/><circle cx="44" cy="-10" r="10" fill="#e0b13a"/><circle cx="60" cy="-8" r="8" fill="#e0b13a"/>`)),
    hera: b => BG.oly() + `<g transform="translate(520 170)"><path d="M0 110V20" stroke="#6b4a35" stroke-width="10"/><path d="M0-70l46 100h-92z" fill="#5d7a3a" stroke="${INK}" stroke-width="2.5"/></g>` + G(520, 116, .8, `<ellipse rx="16" ry="20" cy="-10" fill="#a8733a"/><path d="M-9-18h6M3-18h6"/><path d="M-4-10l4 7 4-7z" fill="#e0b13a"/>`) + god('Z', 230, 338, 1.5, 0) + god('H', 370, 338, 1.5, 0) + '<path d="M344 270h52" stroke="#e0b13a" stroke-width="8"/>' + (b === 'dream' ? '<path d="M206 214q24-16 24 0 0-16 24 0" fill="none" stroke="#140e0b" stroke-width="7"/>' : ''),
    armour: b => BG.beach() + (b === 'fog' ? G(210, 334, 1.5, `<path d="M-18-72h36l6 44h-48z" fill="#e0b13a"/>${HELM('#e0b13a')}<path d="M-14-24v24h10v-24zM4-24v24h10v-24z" fill="#e0b13a"/>`) : man('patroclus', 210, 334, 1.5, { robe: '#e0b13a', h: '#e0b13a', sp: 1 })) + row('trojan', 4, 370, 66, 330, 1.05, { mouth: OH }),
    slap: b => BG.wall() + man('patroclus', 300, 340, 1.5, b === 'fog' ? { robe: '#e0b13a', mouth: OH } : { robe: '#e0b13a', h: '#e0b13a', sp: 1 }) + (b === 'fog' ? helmetAt(400, 300, 1.2) : '') + G(420, 118, .95, body({ robe: '#f3d27a', hair: '#d9a93a', mouth: CROSS, top: '<path d="M-22-92a24 24 0 0 1 44 0" fill="none" stroke="#e0b13a" stroke-width="5"/>' })),
    brawl: () => BG.plain() + god('R', 190, 330, 1.7, 5, -62) + god('A', 280, 334, 1.7, 0) + G(330, 210, 1, '<path d="M-26 0l8-26 28-8 24 16-4 26-32 8z" fill="#5a5048"/>') + god('H', 430, 334, 1.7, 3) + G(530, 338, 1.4, body({ robe: '#5d7a3a', hair: '#5a3420', back: LONG('#5a3420'), mouth: OH })) + `<path d="M470 226q46-40 60 10" fill="none" stroke="#8a5a34" stroke-width="6"/>` + god('P', 40, 262, .95, 1)
  };
  const FX = {
    fog: () => cloud(150, 270, 1.5, '#fff', .82) + cloud(500, 290, 1.6, '#fff', .82) + cloud(330, 330, 1.9, '#fff', .82),
    dream: () => `<g stroke="${INK}" stroke-width="2.5" fill="#fff"><circle cx="300" cy="176" r="7"/><circle cx="322" cy="152" r="11"/><path d="M330 116q-36-6-26-40 6-30 44-22 20-32 58-14 44-20 58 16 40 6 26 40-10 26-44 20-60 18-116 0z"/></g><text x="396" y="92" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="25" fill="${INK}">a brilliant idea</text>`,
    bolt: () => `<path class="tv-flash" d="M0 0h640v360H0z" fill="#fff"/><path d="M350 0l-70 150h44l-50 130 120-160h-50l54-120z" fill="#ffd84a" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="280" cy="330" rx="110" ry="18" fill="${INK}" opacity=".6"/>${cloud(200, 320, .8, '#5a5048', .8)}${cloud(380, 326, .9, '#5a5048', .8)}`,
    swap: () => `<g fill="#ffd84a" stroke="${INK}" stroke-width="2">${[[120, 90], [250, 60], [390, 84], [540, 70], [560, 210], [70, 220]].map(([x, y]) => `<path d="M${x} ${y - 17}l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/>`).join('')}</g>`, watch: () => ''
  };
  // the set itself. o.strip = the words along the bottom, o.real = Homer's sticker, o.gods = draw whoever has climbed in
  const telly = (inner, o = {}) => `<div class="tv-set"><svg viewBox="0 0 640 360" aria-hidden="true">${inner}${o.gods ? GODS.filter(g => S.in[g]).map((g, i) => god(g, [596, 44, 556, 86][i], 352, .92, 5, [-14, 14, 10, -10][i])).join('') : ''}</svg>${o.live ? '<span class="tv-live">LIVE</span>' : ''}${o.dead === false ? '' : `<span class="tv-dead">Dead: <b>${num(S.dead)}</b></span>`}${o.real ? `<span class="tv-real-s">★ This really happens<small>Iliad, ${esc(o.real)}</small></span>` : ''}${o.strip ? `<span class="tv-strip">${o.strip}</span>` : ''}</div>`;
  const AD = { L: '#e0b13a', S: '#7fb8c4' };
  const ADPIC = {
    '1L': () => G(320, 290, 1.7, `<path d="M-34-120h68l14 90q-48 24-96 0z" fill="#c9954a"/><path d="M-20-96q20 16 40 0M0-90v60" fill="none"/>`), '1S': () => man('priam', 320, 340, 1.9, { mouth: OH }), '2L': () => man('paris', 230, 344, 1.9) + G(430, 300, 1.8, '<path d="M-16 0q-14-40 6-56v-18h20v18q20 16 6 56z" fill="#cf7a3c"/><path d="M-12-26h24" stroke="#f3ecdc" stroke-width="6"/>'), '2S': () => cloud(330, 180, 2) + man('greek', 330, 350, 1.5),
    '3L': () => TROY(180, 300, 1.4) + G(490, 336, 1.2, '<path d="M0 0v-90" stroke="#6b4a35" stroke-width="7"/><path d="M-50-100h100v46h-100z" fill="#fff"/><text y="-68" text-anchor="middle" font-family="Arial" font-weight="700" font-size="24" stroke="none">SOON</text>'), '3S': () => man('ajax', 230, 344, 1.9, { sh: '#a8733a' }) + G(450, 330, 1.2, `<path d="M-50 0v-60h84V0h-12v-26h-60V0z" fill="#fff"/><path d="M30-80h32v36h-32z" fill="#fff"/><path d="M-36-58h26v20h-26z" fill="${INK}"/>${eyes(46, -66, 6)}`),
    '4L': () => man('trojan', 320, 344, 1.9, { mouth: '', top: '<path d="M-20-84h40v14h-40z" fill="#fff"/><path d="M-20-100q20-10 40 0v7h-40z" fill="#fff"/>' }), '4S': () => G(320, 300, 2, '<path d="M-44-30h88q-6 34-44 34t-44-34z" fill="#f3ecdc"/><path d="M-40-32q40-36 80 0z" fill="#ffd84a"/>'), '5L': () => `<path d="M0 260h640v100H0z" fill="#3a5a5a"/>` + ship(320, 280, 2) , '5S': () => man('patroclus', 320, 344, 1.9, { robe: '#35518a', back: '<path d="M-20-60q-60-30-50-70 30 6 56 50zM20-60q60-30 50-70-30 6-56 50z" fill="#fff"/>', mouth: '<path d="M-6-79q6 6 12 0" fill="none"/>' })
  };

  // ---------- the couch and the remote
  const couch = (only) => `<div class="tv-couch" role="group" aria-label="The couch">${['H', 'A', 'Z', 'R', 'P'].map(g => { if (g === 'Z') return `<div class="tv-seat you"><svg viewBox="-44 -128 88 92" aria-hidden="true">${god('Z', 0, 0, 1, 0)}</svg><b>You</b><small>Got the remote</small></div>`; const n = S.an[g], w = S.in[g];
    return `<div class="tv-seat${w ? ' gone' : n > 3 ? ' hot' : ''}">${w ? '<div class="tv-dent"></div>' : `<svg viewBox="-44 -128 88 92" aria-hidden="true">${god(g, 0, 0, 1, n)}</svg>`}<b>${W.GODS[g][0]}</b>${w ? '<small>In the telly</small>' : `<span class="tv-pips" role="img" aria-label="Anger: ${n} out of ${MAX}">${[...Array(MAX)].map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span><small>${W.GODS[g][1]}</small>`}</div>`; }).join('')}</div>`;
  const remote = (s, off) => `<div class="tv-remote" role="group" aria-label="The remote"><b class="tv-brand">OLYMPUS</b>${BTNS.map(b => { const g = GODS.find(x => W.TAKES[x] === b), no = s.e < 6 && g && S.in[g]; return `<button class="${b}" data-pick="${b}" ${no || off ? 'disabled' : ''}><b>${W.BTN[b][0]}</b><small>${no ? W.GODS[g][0] + '’s got it' : W.BTN[b][1]}</small></button>`; }).join('')}${s.e < 6 ? `<button class="dad" data-pick="dad" ${S.dad || off ? 'disabled' : ''}><b>Dad Voice</b><small>${S.dad ? 'Used it this week' : 'Calms them all down, once an episode'}</small></button>` : ''}</div>`;
  const change = (dr, l) => `<p class="tv-change">${dr ? `<span class="${dr > 0 ? 'up' : 'down'}">Ratings ${dr > 0 ? 'up' : 'down'} ${Math.abs(dr)}</span>` : ''}${(l || []).map(([g, n]) => `<span>${W.GODS[g][0]} is ${n > 2 ? 'furious' : n > 0 ? 'crosser' : 'calmer'}</span>`).join('')}</p>`;
  const lower = (name, t) => `<b>${esc(name)}</b>${t ? ` ${esc(t)}` : ''}`;

  const K = {
    t: { html: s => { const e = W.EPS[s.e]; return `<p class="tv-ep">Episode ${s.e} of 6</p>` + h2(e.name) + paras(e.say) + (e.target ? `<p class="tv-small">${s.e > 1 && S.week ? `A week’s gone by, and the ratings have dropped ${S.week}. ` : ''}You need <b>${e.target}</b> by the end of this one.</p>` : '') + next(s.e < 6 ? 'Roll the titles' : 'Go on'); } },

    s: { html: s => { const c = W.SCENES[s.id], q = S.q, pic = PIC[s.id];
        if (q.b) { const real = q.b === c.real; return h2(q.late ? 'Too slow. You just watched' : W.BTN[q.b][0]) + `<div class="tv-grid"><div>${telly(pic(q.b) + FX[q.b](), { gods: s.e < 6, real: real && c.ref })}</div><div class="tv-side" aria-live="polite">${paras(c[q.b][0])}${change(q.dr, q.who)}${q.says ? `<p class="tv-says">${rich(q.says)}</p>` : ''}${q.wound && inside() < 4 ? `<p class="tv-small">${esc(W.WOUND)}</p>` : ''}${(q.climb || []).map(g => `<p class="tv-climb">${rich(W.CLIMB[g])}</p>`).join('')}${real ? `<p class="tv-small">★ You found one that’s in Homer. That’s ${Object.keys(S.f.real).length} in this game.</p>` : ''}${next()}</div></div>`; }
        const clock = s.e < 6 ? `<div class="tv-clock"${saved.slow ? ' hidden' : ''}><span id="tv-hand" style="width:${left / SECS * 100}%"></span></div><p class="tv-small"><button class="tv-link" data-do="clock">${saved.slow ? 'Turn the clock on' : 'Turn the clock off'}</button> ${saved.slow ? 'Take as long as you like.' : 'Press something before the scene runs out.'}</p>` : '';
        return `<h2 tabindex="-1" class="tv-q">${rich(c.say)}</h2>${q.dad ? `<p class="tv-says">${rich(q.dad)} <span class="tv-small">${W.DADREF}</span></p>` : ''}<div class="tv-grid"><div>${telly(pic(), { live: 1, gods: s.e < 6 })}${clock}</div>${remote(s)}</div>`; },
      on: p => { const s = step(), q = S.q, c = W.SCENES[s.id]; if (q.b) return;
        if (p === 'dad') { if (S.dad || s.e === 6) return; S.dad = 1; left = SECS; q.dad = W.DAD[s.e - 1]; GODS.forEach(g => { S.in[g] = 0; S.an[g] = Math.min(S.an[g], 2); }); S.in = {}; rate(-8); return; }
        if (!c[p] || !BTNS.includes(p)) return; const g = GODS.find(x => W.TAKES[x] === p); if (s.e < 6 && g && S.in[g]) return;
        q.b = p; const extra = s.e < 6 ? inside() : 0, wound = extra ? GODS.filter(x => !S.in[x]) : []; q.dr = c[p][1] + extra; rate(q.dr); S.dead += c[p][3]; q.who = anger(c[p][2]); if (wound.length) { q.wound = 1; anger(wound.map(x => x + 1).join('')); }
        const top = q.who.slice().sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))[0]; if (top && !(q.climb || []).includes(top[0])) q.says = any(W.SAYS[top[0]][top[1] > 0 ? 0 : 1]);
        if (p === c.real) { S.f.real[s.id] = 1; (saved.real = saved.real || {})[s.id] = 1; } } },

    c: { html: s => { const c = W.CAPS[s.id], q = S.q; q.o = q.o || shuffle(Object.keys(c.o)); return h2('Confession cam: ' + c.who) + `<div class="tv-grid"><div>${telly(BG.cam() + man(s.id, 320, 470, 3), { strip: lower(c.who), dead: false })}</div><div class="tv-side"><p class="tv-tell">“${esc(c.say)}”</p></div></div><p aria-live="polite"><b>${esc(q.say || 'Which caption goes under him?')}</b></p>` + btns(q.o.filter(k => !(q.no || []).includes(k)).map(k => [k, c.o[k][0] + ': ' + c.o[k][1]])); },
      on: p => { const c = W.CAPS[step().id], q = S.q; if (!c.o[p]) return; if (p === c.ok) { rate((q.no || []).length ? 2 : 6); return go(c.yes); } if ((q.no || []).includes(p)) return; (q.no = q.no || []).push(p); q.say = c.no[p] + ' Try another one.'; rate(-3); } },

    w: { html: s => { const w = W.WOMEN[s.id]; return h2('Confession cam: ' + w[0]) + `<div class="tv-grid"><div>${telly((s.id === 'andromache' || s.id === 'hecuba' ? BG.wall() : BG.cam()) + man(s.id, 320, 470, 3, { mouth: '<path d="M-5-77h10" fill="none"/>' }), { strip: lower(w[0]), dead: false })}</div><div class="tv-side"><p class="tv-tell">${esc(w[1])}</p></div></div><p${S.q.all ? ' hidden' : ''}><b>${esc(s.e === 6 ? 'She hasn’t finished.' : W.WASK[0].replace('{n}', w[0]))}</b></p>` + (S.q.all ? `<p class="tv-tell">${esc(w[2])}</p><p>${esc(s.e < 6 ? W.WDONE[0] : '')}</p>` + next('Go on') : btns([['let', W.WASK[1]], ['cut', W.WASK[2]]], 'two')); },
      on: p => { const s = step(); if (S.q.all) return; if (p === 'let') { S.q.all = 1; S.f.cut[s.id] = 0; if (s.e < 6) { rate(-7); } } else if (p === 'cut') { S.f.cut[s.id] = 1; if (s.e < 6) rate(4); go(W.WDONE[1]); } } },

    ad: { html: s => { const q = S.q, A = W.ADS[s.e]; if (q.ad) { const a = A[q.ad]; return h2('Ad break') + telly(`<path d="M0 0h640v360H0z" fill="${AD[q.ad]}"/><g class="tv-spin">${[...Array(12)].map((_, i) => `<path d="M320 180L${320 + 520 * Math.cos(i * Math.PI / 6)} ${180 + 520 * Math.sin(i * Math.PI / 6)}L${320 + 520 * Math.cos((i + .5) * Math.PI / 6)} ${180 + 520 * Math.sin((i + .5) * Math.PI / 6)}z" fill="#fff" opacity=".35"/>`).join('')}</g>${ADPIC[s.e + q.ad]()}`, { dead: false }) + `<div class="tv-ad" aria-live="polite">${paras(a[1])}</div><p>${esc(W.ADDONE[q.ad])}</p>${change(q.dr, q.who)}` + next('Back to the war'); }
        return h2(W.ADASK[0]) + `<p class="tv-tell">${W.ADASK[1]}</p>` + btns([['L', A.L[0], W.ADASK[2]], ['S', A.S[0], W.ADASK[3]]], 'two'); },
      on: p => { const q = S.q; if (q.ad || !W.ADS[step().e][p]) return; q.ad = p; q.dr = p === 'L' ? 8 : -3; rate(q.dr); q.who = p === 'S' ? anger('H-2A-2R-2P-2') : anger('H1A1R1P1'); } },

    son: { html: () => { const q = S.q, N = W.SON, pic = telly(BG.plain() + man('sarpedon', 230, 336, 1.6, { h: '#8f9aa6', sp: 1 }) + (q.st === 'save' ? '' : man('patroclus', 440, 336, 1.5, { robe: '#e0b13a', h: '#e0b13a', sp: 1 })), { dead: false });
        if (!q.st) return h2(N.h) + `<div class="tv-grid"><div>${pic}</div><div class="tv-side">${paras(N.say)}</div></div>` + btns([['save', N.b[0]], ['let', N.b[1]]], 'two');
        if (q.st === 'save') return h2('Saved') + paras(N.save) + btns([['back', N.b2[0]], ['keep', N.b2[1]]], 'two');
        return h2(q.st === 'keep' ? 'He’s at home' : 'It’s raining') + paras(N[q.st]) + change(q.dr, q.who) + next('Go on'); },
      on: p => { const q = S.q; if (!q.st && p === 'save') { q.st = 'save'; return; } if ((!q.st && p === 'let') || (q.st === 'save' && (p === 'back' || p === 'keep'))) { q.st = p; S.f.son = p; if (p === 'keep') { q.dr = -6; rate(-6); q.who = anger('H2A1R1'); } else { q.dr = 12; rate(12); S.dead += 1; } } } },

    true: { html: s => { const x = W.TRUE[s.e]; return h2(x[0]) + `<p class="tv-tell">${rich(x[1])}</p><blockquote class="tv-quote">“${esc(x[2].replace(/“/g, '‘').replace(/”/g, '’'))}”<small>${esc(x[3])}</small></blockquote><p class="tv-small">Read more in ${x[4].map(sec).join(', ')}.</p>` + next('Next episode'); } },

    river: { html: () => { const q = S.q, R = W.RIVER, on = q.on || []; return h2(R.h) + `<div class="tv-grid"><div class="tv-side">${paras(R.say)}<p aria-live="polite" class="tv-tell"><b>${esc(q.say || '')}</b></p>${on.length ? next(R.next) : ''}</div><div class="tv-remote dim" role="group" aria-label="The remote"><b class="tv-brand">OLYMPUS</b>${BTNS.slice(0, 4).map(b => `<button class="${b}" data-pick="${b}" ${on.includes(b) ? 'disabled' : ''}><b>${W.BTN[b][0]}</b></button>`).join('')}</div></div>`; },
      on: p => { const q = S.q; q.on = q.on || []; if (!BTNS.slice(0, 4).includes(p) || q.on.includes(p)) return; q.on.push(p); q.say = W.RIVER.after[q.on.length === 4 ? 4 : q.on.length - 1]; } },
    scales: { html: () => { const q = S.q, C = W.SCALES; return h2(C.h) + (q.st ? (q.st === 'save' ? paras(C.saveSay) : '') + paras(C.done) + next('Go on') : paras(C.say) + btns([['save', C.b[0]], ['scales', C.b[1]]], 'two')); }, on: p => { if (!S.q.st && (p === 'save' || p === 'scales')) { S.q.st = p; S.r = 100; } } },
    quiet: { html: () => h2(W.QUIET.h) + `<div class="tv-grid"><div>${telly(`<path d="M0 0h640v360H0z" fill="#1a1730"/><circle cx="520" cy="66" r="20" fill="#f3ecdc"/><path d="M0 280q320-20 640 0v80H0z" fill="#2f2b3c"/>` + G(300, 296, 1.1, `<path d="M-60-14h90v-24h-90z" fill="#6b4a35"/><circle cx="-36" r="16" fill="#4a3324"/><circle cx="10" r="16" fill="#4a3324"/><path d="M30-20h40" stroke-width="4"/><path d="M70 14v-34q0-14 20-14h26l12-18 10 14-8 16v36h-8v-24h-40v24z" fill="#8a8272"/>`) + man('priam', 290, 268, .8), { dead: false })}</div><div class="tv-side">${paras(W.QUIET.say)}</div></div>` + next(W.QUIET.b) },
    tent: { html: () => { const T = W.TENT; return h2(T.h) + `<div class="tv-plain">${paras(T.say)}</div><blockquote class="tv-quote">“${esc(T.q[0])}”<small>${esc(T.q[1])}</small></blockquote><p class="tv-tell">${esc(T.after)}</p><p class="tv-small">Read it in ${sec('9.1')}, and in Book 24.</p>` + next('Go on'); } },
    credits: { html: () => { const C = W.CRED, f = S.f, keep = f.son === 'keep', cut = Object.keys(W.WOMEN).filter(k => f.cut[k] !== 0), head = !cut.length ? C.uncut : cut.some(k => f.cut[k]) ? C.cut : C.missed, n = Object.keys(f.real).length;
        return h2(C.h) + `<p class="tv-tell">${rich(C.num.replace('{d}', num(S.dead)))}</p><ul class="tv-names">${C.names.filter(x => !(keep && x === 'Sarpedon')).map(x => `<li>${x}</li>`).join('')}</ul>${keep ? `<p>${C.alive}</p>` : ''}
          <h3>${head[0]}</h3><p>${head[1]}</p>${cut.map(k => `<blockquote class="tv-quote">${esc(W.WOMEN[k][2])}<small>${esc(W.WOMEN[k][0])}, from the Iliad, ${esc(W.WOMEN[k][3])}</small></blockquote>`).join('')}
          <p class="tv-tell">${rich(C.homer.replace('{n}', n).replace('{t}', TOTAL))}</p><p><button class="tv-go" data-do="restart">${C.none}</button></p>
          <h3>Things to argue about</h3><ul class="tv-the">${C.the.map(t => `<li><b>${esc(t[0])}:</b> ${esc(t[1])} <span class="tv-small">(${sec(t[2])})</span></li>`).join('')}</ul><blockquote class="tv-quote">“${esc(C.q[0])}”<small>${esc(C.q[1])}</small></blockquote><h3>${C.made[0]}</h3><div class="tv-box">${C.made[1].split('\n').map(p => `<p>${rich(p)}</p>`).join('')}</div>`; } }
  };
  const QUIETK = ['river', 'scales', 'quiet', 'tent', 'credits'];

  // ---------- drawing the page
  const css = document.createElement('style'); css.textContent = `
  .tv-wrap{max-width:1020px;margin:0 auto;padding:10px max(3vw,14px) 50px}.tv-wrap h1{font-size:clamp(26px,3vw,34px);margin:0 0 8px}.tv-wrap h1 small{font:17px Arial,sans-serif;color:#5a4636;margin-left:8px}
  .tv-bar{display:flex;flex-wrap:wrap;gap:6px 18px;background:#140e0b;color:#f3ecdc;border-radius:14px 14px 0 0;padding:9px 20px;font-size:16px;align-items:center}.tv-bar b{color:#e08a4c}.tv-bar .st{margin-right:auto}
  .tv-meter{position:relative;display:inline-block;width:210px;height:16px;border:1px solid #f3ecdc;border-radius:8px;vertical-align:-3px;margin:0 7px;background:#3a2f28}.tv-meter span{display:block;height:100%;border-radius:7px;background:#cf7a3c;transition:width .6s}.tv-meter i{position:absolute;top:-4px;bottom:-4px;width:3px;background:#fff}
  .tv-card{background:#fffaf2;border:2px solid #d9c9b0;border-radius:14px;padding:16px 20px;margin:0 0 14px}.tv-bar+.tv-card{border-radius:0 0 14px 14px;border-top:0}.tv-card.dark{background:#f3ecdc}.tv-card h2{font:29px/1.15 Georgia,serif;margin:0 0 10px;outline:0}.tv-card h2.tv-q{font:20px/1.4 Georgia,serif}.tv-card h3{font:23px/1.2 Georgia,serif;margin:16px 0 6px}.tv-card p{margin:0 0 11px}
  .tv-ep{font-weight:700;color:#8a3d18}.tv-tell{font:20px/1.4 Georgia,serif}.tv-small{font-size:15px;color:#5a4636}.tv-says{font:italic 18px/1.4 Georgia,serif;color:#5a4636}.tv-msg{background:#f3ecdc;border-left:5px solid #cf7a3c;border-radius:10px;padding:10px 16px;font:18px/1.4 Georgia,serif}
  .tv-grid{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(250px,1fr);gap:16px;align-items:start;margin:0 0 12px}
  .tv-set{position:relative;background:#140e0b;border:14px solid #3a2418;border-bottom-width:24px;border-radius:20px;overflow:hidden}.tv-set svg{display:block;width:100%;height:auto;border-radius:6px}
  .tv-live,.tv-dead,.tv-real-s,.tv-strip{position:absolute;font:700 15px Arial,sans-serif;border-radius:6px;padding:4px 9px}.tv-live{left:10px;top:10px;background:#8a2c2c;color:#fff}.tv-dead{right:10px;top:10px;background:#140e0b;color:#f3ecdc}.tv-strip{left:0;bottom:16px;background:#cf7a3c;color:#140e0b;border-radius:0 8px 8px 0;font-size:20px;padding:7px 20px}.tv-real-s{left:10px;top:10px;background:#ffd84a;color:#140e0b;transform:rotate(-3deg);font-size:17px;padding:8px 14px;border:2px solid #140e0b}.tv-real-s small{display:block;font-weight:400;font-size:14px}
  .tv-remote{background:#2b211c;border-radius:26px;padding:14px;display:grid;gap:8px}.tv-brand{color:#d9c9b0;font:700 13px Arial,sans-serif;letter-spacing:3px;text-align:center}
  .tv-remote button{font:17px/1.25 Arial,sans-serif;text-align:left;border:2px solid #f3ecdc;border-radius:14px;padding:8px 14px;min-height:50px;cursor:pointer;background:#f3ecdc;color:#140e0b}.tv-remote button b,.tv-remote button small{display:block}.tv-remote button small{font-size:14px}.tv-remote .fog{background:#d5e3e8}.tv-remote .dream{background:#d9c8e4}.tv-remote .bolt{background:#ffd84a}.tv-remote .swap{background:#c9dcae}.tv-remote .dad{background:#cf7a3c}.tv-remote button:disabled{background:#4a3d35;color:#d9c9b0;border-color:#4a3d35;cursor:default}
  .tv-moved .tv-remote button:hover:enabled{border-color:#cf7a3c;transform:translateY(-1px)}.tv-remote button:active:enabled{transform:translateY(2px)}
  .tv-clock{height:9px;background:#d9c9b0;border-radius:5px;margin:9px 0 5px;overflow:hidden}.tv-clock[hidden]{display:none}.tv-clock span{display:block;height:100%;background:#cf7a3c;transition:width 1s linear}
  .tv-couch{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;background:#8a4a3a;border:3px solid #140e0b;border-radius:30px 30px 14px 14px;padding:12px 16px 14px;margin:0 0 14px;text-align:center}.tv-seat{background:#a85f4a;border-radius:16px 16px 8px 8px;padding:6px 4px 8px;color:#fff;font-size:15px}.tv-seat svg{display:block;height:84px;margin:0 auto 4px}.tv-seat b,.tv-seat small{display:block}.tv-seat small{font-size:13px;line-height:1.25}.tv-seat.hot{background:#8a2c2c}.tv-seat.gone{background:#6e3a2d}.tv-dent{height:30px;margin:44px auto 14px;width:70%;border-radius:50%;background:#4f281f}
  .tv-pips{display:flex;gap:3px;justify-content:center;margin:4px 0}.tv-pips i{width:11px;height:11px;border-radius:50%;border:1px solid #fff}.tv-pips i.on{background:#ffd84a}
  .tv-change{display:flex;flex-wrap:wrap;gap:6px}.tv-change span{font:700 15px Arial,sans-serif;background:#f3ecdc;border:1px solid #140e0b;border-radius:99px;padding:3px 11px}.tv-change .up{background:#cf7a3c}.tv-change .down{background:#140e0b;color:#f3ecdc}.tv-climb{background:#ffd84a;border:2px solid #140e0b;border-radius:10px;padding:10px 14px;font:18px/1.4 Georgia,serif}
  .tv-btns{display:grid;gap:9px;margin:4px 0 12px}.tv-btns.two{grid-template-columns:1fr 1fr}.tv-btns button{font:700 18px/1.3 Arial,sans-serif;text-align:left;padding:11px 16px;min-height:48px;border-radius:12px;border:2px solid #140e0b;background:#fff;color:#140e0b;cursor:pointer}.tv-btns small{display:block;font:15px Arial,sans-serif;color:#5a4636;margin-top:3px}.tv-moved .tv-btns button:hover{background:#f3ecdc;border-color:#cf7a3c}
  .tv-go{font:700 20px Arial,sans-serif;background:#cf7a3c;color:#140e0b;border:0;border-radius:999px;padding:12px 28px;cursor:pointer;margin:2px 10px 2px 0}.tv-go:hover{background:#e08a4c}.tv-wrap button:focus-visible{outline:3px solid #cf7a3c;outline-offset:2px}.tv-link{background:none;border:0;padding:4px;font:15px Arial,sans-serif;color:#8a3d18;text-decoration:underline;cursor:pointer}
  .tv-ad{text-align:center;margin:14px 0}.tv-ad .tv-tell{font-size:23px}.tv-quote{border-left:5px solid #140e0b;padding:2px 0 2px 16px;margin:0 0 12px;font:italic 19px/1.4 Georgia,serif}.tv-quote small{display:block;font:14px Arial,sans-serif;color:#5a4636;margin-top:4px}.tv-plain .tv-tell{font-size:21px;line-height:1.55}.tv-box{background:#f3ecdc;border-left:5px solid #cf7a3c;border-radius:10px;padding:12px 16px;font-size:17px}.tv-box p:last-child{margin:0}
  .tv-names{list-style:none;padding:0;margin:0 0 14px;columns:2;font:24px/1.6 Georgia,serif}.tv-the{margin:0 0 14px;padding:0;list-style:none}.tv-the li{padding:8px 0;border-top:1px solid #d9c9b0;font-size:17px}.tv-goal{margin:0 0 14px;padding-left:22px;font-size:18px;line-height:1.45}
  .tv-flash{animation:tv-flash .9s ease-out forwards}.tv-steam{animation:tv-steam 1s ease-in-out infinite alternate}.tv-set svg .tv-spin{transform-origin:320px 180px;animation:tv-spin 40s linear infinite}
  @keyframes tv-flash{from{opacity:1}to{opacity:0}}@keyframes tv-steam{to{opacity:.4}}@keyframes tv-spin{to{transform:rotate(360deg)}}
  @media(prefers-reduced-motion:reduce){.tv-flash{animation:none;opacity:0}.tv-steam,.tv-set svg .tv-spin{animation:none}.tv-clock span{transition:none}}
  @media(max-width:760px){.tv-grid,.tv-btns.two{grid-template-columns:1fr}.tv-remote{grid-template-columns:1fr 1fr}.tv-brand{grid-column:1/-1}.tv-couch{padding:8px;gap:3px}.tv-seat small{display:none}.tv-seat svg{height:56px}.tv-pips i{width:7px;height:7px}.tv-seat{font-size:12px}}`; document.head.appendChild(css);

  const bar = s => { const t = W.EPS[s.e].target; return `<div class="tv-bar"><span class="st">Episode <b>${s.e}</b> of 6</span><span>Ratings<span class="tv-meter" role="img" aria-label="Ratings ${S.r} out of 100${t ? ', you need ' + t : ''}"><span style="width:${S.r}%"></span>${t ? `<i style="left:${t}%"></i>` : ''}</span><b>${S.r}</b></span>${t ? `<span>You need <b>${t}</b></span>` : ''}</div>`; };
  function paint() {
    const el = $('tv-game'), s = step(), grave = QUIETK.includes(s.k) || s.id === 'hecuba';
    const over = S.fail && W[S.fail];
    el.innerHTML = S.open ? `<section class="tv-card">${h2(W.OPEN[0])}${paras(W.OPEN[1])}<ul class="tv-goal">${W.OPEN.slice(2).map(t => `<li>${rich(t)}</li>`).join('')}</ul><p><button class="tv-go" data-do="open">Pick up the remote</button></p>${telly(PIC.brawl(), { dead: false })}</section>`
      : over ? bar(s) + `<section class="tv-card">${h2(over[0])}${paras(over[1].replace('{t}', W.EPS[s.e].target).replace('{r}', S.r))}<p><button class="tv-go" data-do="retry">${esc(over[2])}</button></p></section>`
        : (s.k === 'credits' || s.k === 'quiet' || s.k === 'tent' ? '' : bar(s)) + `<section class="tv-card${grave ? ' dark' : ''}">${S.msg ? `<p class="tv-msg">${rich(S.msg)}</p>` : ''}${K[s.k].html(s)}</section>${s.e < 6 && ['s', 'ad', 'c'].includes(s.k) ? couch() : ''}<p><button class="tv-link" data-do="restart">Start again</button></p>`;
    if (moveFocus) { const t = el.querySelector('h2'); if (t) t.focus({ preventScroll: true }); if (el.getBoundingClientRect().top < 0) window.scrollTo(0, 0); }
    el.classList.remove('tv-moved');   // hover colours wait until the mouse moves, so nothing looks chosen
  }
  function go(msg) {
    const was = step(); if (S.at >= STEPS.length - 1) return;
    if (was.e < 6) { const nx = STEPS[S.at + 1]; if (S.r <= 0) { S.fail = 'DROP'; return; } if (inside() === 4) { S.fail = 'EMPTY'; return; } if (nx.k === 'true' && S.r < W.EPS[was.e].target) { S.fail = 'LOW'; return; } }
    S.at++; S.q = {}; S.msg = msg || ''; left = SECS; const s = step();
    if (s.k === 't') begin(s.e);
    if (s.e === 6) { S.in = {}; S.r = s.k === 't' ? 82 : s.k === 's' ? 85 : s.k === 'river' ? 96 : s.k === 'scales' ? 98 : 100; }
  }
  const WEEK = { 2: 14, 3: 17, 4: 22, 5: 24 };
  function begin(e) { S.dad = 0; if (WEEK[e]) { S.week = Math.min(WEEK[e], Math.max(0, S.r - 30)); S.r -= S.week; } if (e < 6) S.snap = JSON.stringify({ at: S.at, r: S.r, an: S.an, in: S.in, dead: S.dead, f: S.f, week: S.week }); }
  function retry() { const o = JSON.parse(S.snap); Object.assign(S, o, { fail: '', q: {}, msg: '', dad: 0, in: {} }); S.r = Math.max(S.r, 45); GODS.forEach(g => { S.an[g] = Math.min(o.in[g] ? 2 : o.an[g], 2); }); left = SECS; }
  function act(fn) { fn(); save(); moveFocus = true; paint(); }

  const root = $('tv-game');
  root.addEventListener('mousemove', () => root.classList.add('tv-moved'));
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, k = K[step().k];
    if (d.do === 'open') return act(() => { S.open = false; left = SECS; });
    if (d.do === 'restart') return act(() => { S = fresh(); begin(1); });
    if (d.do === 'retry') return act(retry);
    if (d.do === 'clock') return act(() => { saved.slow = saved.slow ? 0 : 1; left = SECS; });
    if (d.do === 'next') return act(() => go());
    if (d.pick && k.on && !S.fail && !S.open) act(() => { if (step().k !== 'w') S.msg = ''; k.on(d.pick); });
  });
  setInterval(() => {
    const s = step(); if (saved.slow || document.hidden || S.open || S.fail || s.k !== 's' || s.e === 6 || S.q.b) return;
    left--; const h = $('tv-hand'); if (h) h.style.width = Math.max(0, left / SECS * 100) + '%';
    if (left < 0) act(() => { S.msg = ''; K.s.on('watch'); S.q.late = 1; });
  }, 1000);

  function startAt(e) {   // from a section page: a show that's been running until this episode
    S = fresh(); S.open = e === 1; S.at = STEPS.findIndex(s => s.e === e && s.k === 't');
    if (e > 1) { S.r = 56; S.dead = e * 210; S.an = { H: 2, A: 2, R: 1, P: 2 }; }
    S.dad = 0; if (e === 6) { S.r = 82; S.f.son = 'let'; } else S.snap = JSON.stringify({ at: S.at, r: S.r, an: S.an, in: S.in, dead: S.dead, f: S.f, week: 0 });
  }
  function open() {
    owner = KEY(); saved = load(); S = saved.run && STEPS[saved.run.at] && saved.run.f ? saved.run : (S = fresh(), begin(1), S);
    const d = +location.hash.slice(1); if (d >= 1 && d <= 6 && (S.open || step().e !== d)) { startAt(d); save(); }
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);   // used once: otherwise a reload would jump back and lose the game
    left = SECS; moveFocus = false; paint();
  }
  open(); window.addEventListener('hashchange', open);
  if (window.SP && SP.ready) SP.ready.push(() => { if (KEY() !== owner) open(); });   // signed in as someone else
  window.TV = { STEPS, state: () => S, saved: () => saved, tick: n => { left = n; } };   // for the test
})();
