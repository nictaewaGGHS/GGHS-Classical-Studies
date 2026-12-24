/* A Day in Athens: the pictures (960 by 540, drawn with ../art.js). at = where each of the four stands in every scene (the YOU arrow points at that spot, the top of the head); hot = the glowing things.
   The four main people are always in the same place in a scene, whoever is being played. */
(() => {
  const { INK, G, fig, lie, couch, column, temple, ox, altar, smoke, sky, box, tree, pine, jar } = window.ART;
  const W = '#f7f1e2';
  const LOOKS = {
    host: { robe: '#fff', cloak: '#6b2f6b', beard: '#3a2418', hc: '#3a2418', skin: '#cf9565', wreath: 1 },
    daughter: { robe: '#e0b13a', dress: 1, hair: 'long', hc: '#4a2c1c', skin: '#dba67a' },
    juror: { robe: '#b8a27c', cloak: '#8a7458', beard: '#ddd8cc', hair: 'bald', hc: '#ddd8cc', skin: '#c98f62', tool: 'stick' },
    slave: { robe: '#7d6a58', dress: 1, hair: 'bun', hc: '#b5482a', skin: '#ecc6a4' }
  };
  const who = (w, x, y, z = 1, o = {}) => fig(Object.assign({}, LOOKS[w], o), x, y, z);
  const CR = [{ robe: '#e6d9ba', cloak: '#3f7d78', beard: '#2b1c14', hc: '#2b1c14' }, { robe: '#d8c39a', cloak: '#a3542c', hc: '#6b4a35', skin: '#b98055' }, { robe: '#a8566a', dress: 1, hair: 'bun', hc: '#2b1c14' }, { robe: '#8f6a4a', short: 1, hc: '#1f1510', beard: '#1f1510', skin: '#a8714a' }, { robe: '#efe5cb', cloak: '#5d7a3a', beard: '#cfc8ba', hc: '#cfc8ba' }, { robe: '#7a93a8', dress: 1, veil: '#efe5cb', skin: '#dba67a' }, { robe: '#c9b48c', short: 1, hc: '#8a5a34' }];
  const crowd = (i, x, y, z = 1, o = {}) => fig(Object.assign({}, CR[i % CR.length], o), x, y, z);
  const girl = (x, y, z, c = '#efe5cb') => fig({ robe: c, dress: 1, hair: 'long', hc: '#2b1c14', tool: 'basket' }, x, y, z);
  const rock = (x, y, z = 1) => G(x, y, z, `<path d="M-250 0l26-70 40-22 22-34h330l26 40 34 18 22 68z" fill="#cbb089"/><path d="M-160-90l20 60M-60-120l-10 60M60-120l24 70M150-100l10 50" fill="none" stroke="#a88d66"/>`) + `<g transform="translate(${x} ${y - 126 * z}) scale(${z})" stroke="${INK}" stroke-width="2"><path d="M-70 0h190v-56h-190z" fill="#a05a3a"/>${[...Array(8)].map((_, i) => `<path d="M${-68 + i * 25} 0v-54h11v54z" fill="${W}"/>`).join('')}<path d="M-78-54h206v-9h-206z" fill="${W}"/><path d="M-82-63l107-34 107 34z" fill="#cf7a3c"/><path d="M-140 0v-34h50v34z" fill="${W}"/><path d="M-146-34l31-13 31 13z" fill="#cf7a3c"/></g>`;
  const cow = (x, y, z, c, r) => ox(x, y, z, 1, c || '#f3ecdc', r || '#a8354a');
  const lamp = (x, y) => `<circle cx="${x}" cy="${y}" r="46" fill="#ffd84a" opacity=".18"/><path d="M${x - 14} ${y + 4}h28l-7 9h-14z" fill="#cf7a3c" stroke="${INK}" stroke-width="2"/><path d="M${x} ${y + 4}q-7-10 0-18 7 8 0 18z" fill="#ffd84a" stroke="${INK}" stroke-width="1.4"/>`;

  // ---------- 1 the house, cut open before sunrise: street, yard, store room, and the women's room upstairs
  const house = () => sky('#1f2548', '#7a5a78', 'da1') + '<g fill="#f3ecdc"><circle cx="60" cy="50" r="2"/><circle cx="150" cy="90" r="1.6"/><circle cx="230" cy="40" r="2"/><circle cx="340" cy="70" r="1.6"/><circle cx="430" cy="30" r="2"/><circle cx="110" cy="150" r="1.4"/></g>' + rock(110, 380, .5) + box(0, 380, 270, 160, '#8a7a68') +
    box(270, 220, 300, 320, '#c9a982') + box(270, 430, 300, 110, '#a88c68') + `<path d="M270 220h300" stroke="#cf7a3c" stroke-width="14"/>` +
    box(570, 96, 390, 444, '#dcc09a') + `<path d="M556 100h404v-46H584z" fill="#cf7a3c" stroke="${INK}" stroke-width="2.4"/><path d="M620 98l12-42M680 98l8-42M740 98l4-42M800 98v-42M860 98v-42M920 98v-42" stroke="#a85a2a" stroke-width="2"/>` +
    box(586, 116, 374, 164, '#a86a4a') + box(586, 306, 374, 214, '#7a5a42') + box(570, 280, 390, 24, '#8a5a34') +
    // upstairs: the loom and Melitta at the window
    box(604, 140, 68, 72, '#3a4470') + '<path d="M638 140v72M604 176h68" stroke="#140e0b" stroke-width="4"/>' + G(870, 278, 1, '<path d="M-54 0l10-134M54 0l-10-134M-52-128h104" stroke-width="8"/><path d="M-54 0l10-134M54 0l-10-134M-52-128h104" stroke="#8a5a34" stroke-width="4"/><path d="M-40-124h80v56h-80z" fill="#e0b13a"/><path d="M-40-106h80M-40-90h80" stroke="#6b2f6b" stroke-width="5"/><path d="M-36-68v48M-24-68v48M-12-68v48M0-68v48M12-68v48M24-68v48M36-68v48" stroke-width="1.6"/><g fill="#cf7a3c"><circle cx="-36" cy="-18" r="5"/><circle cx="-24" cy="-18" r="5"/><circle cx="-12" cy="-18" r="5"/><circle cx="0" cy="-18" r="5"/><circle cx="12" cy="-18" r="5"/><circle cx="24" cy="-18" r="5"/><circle cx="36" cy="-18" r="5"/></g>') + who('daughter', 730, 278, 1, { mouth: 'smile' }) +
    // store room
    jar(800, 516, 1.3) + jar(856, 516, 1.1, '#a8623a') + jar(916, 516, 1.5) + box(790, 372, 170, 8, '#4a3020') + jar(820, 372, .7) + jar(866, 372, .7, '#f3ecdc') + jar(912, 372, .7, '#a8623a') + who('slave', 690, 512, 1.1, { tool: 'lamp' }) + lamp(746, 446) +
    // the yard: Zeus's altar, the hearth, Lysimachos
    altar(500, 500, .9, 0) + who('host', 410, 508, 1.14, { tool: 'cup' }) + G(312, 512, 1, '<ellipse cy="-8" rx="34" ry="12" fill="#6b5a50"/><path d="M-16-12q-8-22 8-36 0 12 8 12 0-14 8-20 0 14 6 20 6 12-2 24z" fill="#e8792e"/><path d="M-6-12q-2-12 6-18 2 8 6 10 2 4-2 8z" fill="#ffd84a"/>') +
    // the street
    G(240, 520, 1, '<path d="M-16 0v-14h32v14z" fill="#cbb994"/><path d="M-11-14l11-116 11 116z" fill="#f3ecdc"/><path d="M-9-34q9 8 18 0" fill="none" stroke="#6f8f4a" stroke-width="6"/>') + who('juror', 90, 516, 1.12) + fig({ robe: '#d8c39a', short: 1, hc: '#2b1c14', tool: 'lamp', mouth: 'smile' }, 168, 520, .74) + lamp(206, 462);

  // ---------- 2 the procession through the Agora
  const agora = () => sky('#8cc0d8', '#f0ead2', 'da2') + rock(660, 300, .95) + box(0, 170, 330, 150, '#e6d3a8') + [20, 76, 132, 188, 244, 300].map(x => column(x, 320, 118, 22)).join('') + `<path d="M-10 196h350v-18H-10zM-10 178h360l-30-34H-10z" fill="#cf7a3c" stroke="${INK}" stroke-width="2.4"/>` + tree(900, 320, 1) +
    '<path d="M0 316h960v224H0z" fill="#dccba6"/><path d="M0 420q480-60 960 0v80q-480-50-960 0z" fill="#cdb78c"/>' +
    // empty stalls and the rope
    [[84, 384], [196, 376]].map(([x, y]) => G(x, y, .8, '<path d="M-54 0v-74M54 0v-74" stroke="#6b4a35" stroke-width="6"/><path d="M-64-70h128l-12-26h-104z" fill="#a8566a"/><path d="M-58 0h116v-26h-116z" fill="#8a5a34"/>')).join('') +
    G(880, 384, 1, '<path d="M-22 0v-60h44v60z" fill="#e8dcc4"/><path d="M-26-46q26 16 52 0M-26-36q26 16 52 0M-26-26q26 16 52 0" fill="none" stroke-width="8"/><path d="M-26-46q26 16 52 0M-26-36q26 16 52 0M-26-26q26 16 52 0" fill="none" stroke="#c0392b" stroke-width="5"/>') +
    // the back of the procession: Thratta, the metics with trays
    who('slave', 300, 424, .92, { tool: 'branch' }) + fig({ robe: '#a3301f', cloak: '#c0563a', beard: '#2b1c14', hc: '#2b1c14', tool: 'tray', skin: '#a8714a' }, 380, 426, .92) +
    // the girls
    girl(462, 440, 1) + girl(610, 440, 1) + girl(684, 438, 1) + who('daughter', 536, 442, 1.04, { tool: 'basket', mouth: 'smile' }) + who('host', 790, 440, 1.1, { tool: 'branch' }) +
    cow(120, 474, .95) + cow(236, 484, .95, '#b98a5a', '#e0b13a') +
    // the crowd in front
    crowd(5, 40, 536, 1) + crowd(4, 330, 538, 1) + crowd(1, 400, 532, .98, { arms: 'up', mouth: 'smile' }) + who('juror', 480, 536, 1.02) + crowd(3, 556, 538, 1, { mouth: 'grin' }) + crowd(2, 626, 534, .98) + crowd(0, 700, 538, 1) + crowd(6, 860, 530, .8, { arms: 'up', mouth: 'grin' }) + crowd(5, 926, 538, 1);

  // ---------- 3 the Acropolis
  const acro = () => sky('#6fb2d2', '#f0ead2', 'da3') + '<path d="M0 250h960v60H0z" fill="#4f8fae"/><path d="M0 262q30-10 60 0t60 0 60 0" fill="none" stroke="#bfe0e0" stroke-width="2"/><path d="M0 310q120-60 260-24l100 30H0z" fill="#a8ad72"/>' + temple(650, 356, 440, 158, 8, '#f7f1e2', '#cf7a3c') +
    '<path d="M0 320q140-10 260 26h700v194H0z" fill="#dccba6"/><path d="M200 400h760M120 470h840" stroke="#c4b088" stroke-width="2"/>' +
    // the wooden statue in its little shrine, with the new dress
    G(842, 474, 1, '<path d="M-66 0h132v-14h-132z" fill="#e8dcc4"/><path d="M-58-14v-160h116v160z" fill="#a05a3a"/><path d="M-60-14v-160h14v160zM46-14v-160h14v160z" fill="#f7f1e2"/><path d="M-72-174h144v-12h-144z" fill="#f7f1e2"/><path d="M-76-186l76-34 76 34z" fill="#cf7a3c"/>') + fig({ robe: '#8a5a34', skin: '#8a5a34', hc: '#6b4a35', hair: 'none', arms: 'down', extra: '<path d="M-18-106q18-30 36 0z" fill="#e0b13a"/><path d="M0-118q-6-16 10-22" fill="none" stroke="#a3301f" stroke-width="6"/>' }, 842, 460, 1.02) +
    G(774, 460, 1, '<path d="M-26-84h50l6 70h-62z" fill="#e0b13a"/><path d="M-1-84v70" stroke="#6b2f6b" stroke-width="12"/><path d="M-7-72h12M-7-58h12M-7-44h12M-7-30h12" stroke="#f3ecdc" stroke-width="3"/>') + who('daughter', 716, 470, 1.08, { arms: 'out', mouth: 'smile' }) +
    // the presents
    G(940, 500, 1, '<path d="M-30 0v-20h50v20z" fill="#e8dcc4"/><path d="M-18-20q-6-30 6-36v-8h10v8q14 8 6 36z" fill="#e0b13a"/>') + G(906, 520, 1, '<circle cy="-18" r="17" fill="#c9ccd0"/><circle cy="-18" r="7" fill="#e0b13a"/>') +
    // altar, cows, the priestess, Lysimachos
    smoke(400, 370, 1.2) + altar(400, 486, 1.4) + who('host', 500, 490, 1.14, { arms: 'pray' }) + fig({ robe: '#f7f1e2', dress: 1, veil: '#6b2f6b', arms: 'up', skin: '#cf9565' }, 598, 492, 1.12) + cow(226, 486, 1.05) + cow(140, 506, 1.1, '#b98a5a', '#e0b13a') +
    // crowd in front, Thratta at the edge
    who('slave', 56, 474, 1.06) + crowd(4, 120, 542, 1) + who('juror', 330, 536, 1.02) + crowd(3, 262, 540, .98) + crowd(1, 196, 538, .98) + crowd(0, 410, 544, .98, { arms: 'up' }) + crowd(2, 484, 544, .94) + crowd(6, 690, 542, .92, { arms: 'up' }) + crowd(5, 756, 544, .94);

  // ---------- 4 the feast
  const pot = (x, y, z) => G(x, y, z, '<path d="M-46 0q-10-22 6-30 0 12 10 12 0-20 14-28 0 18 12 20 4-16 16-22 0 18 10 22 10-6 10-16 16 16 10 42z" fill="#e8792e"/><path d="M-52-34h104q0-48-22-58h-60q-22 10-22 58z" fill="#3a3230" transform="translate(0 18)"/><path d="M-46-78h92v12h-92z" fill="#5a4f4a"/>') + smoke(x, y - 76 * z, z * .75);
  const meat = () => sky('#e8a86a', '#f6e2b8', 'da4') + rock(300, 300, .7) + `<path d="M0 296h960v244H0z" fill="#d3bd8e"/><path d="M0 296q200-24 420 0t540-6v20H0z" fill="#a8ad72"/>` + pine(934, 320, 1.1) +
    `<path d="M640 296v-140h260v140z" fill="none" stroke="${INK}" stroke-width="7"/><path d="M620 160h300l-30-54H650z" fill="#6b2f6b" stroke="${INK}" stroke-width="2.4"/><path d="M620 160q15 18 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0" fill="#e0b13a" stroke="${INK}" stroke-width="2.4"/>` +
    // the officials' table
    crowd(0, 690, 372, 1, { wreath: 1, mouth: 'smile' }) + who('host', 776, 372, 1.1, { mouth: 'smile' }) + crowd(4, 860, 372, 1, { wreath: 1, mouth: 'grin' }) + box(640, 334, 270, 14, '#8a5a34') + box(652, 348, 246, 40, W) + '<g stroke="#140e0b" stroke-width="2"><path d="M690 334q-2-18 18-18t16 14l-6 4z" fill="#b5503f"/><path d="M800 334q-2-18 18-18t16 14l-6 4z" fill="#b5503f"/><path d="M744 322h18q-2 11-9 11t-9-11z" fill="#cf7a3c"/></g>' +
    // the pots, with Thratta behind them
    who('slave', 150, 396, 1.12, { arms: 'out', mouth: 'flat' }) + fig({ robe: '#8f6a4a', short: 1, skin: '#a8714a', hc: '#1f1510', arms: 'out' }, 262, 388, 1) + '<path d="M180 322l22 66" stroke="#140e0b" stroke-width="8"/><path d="M180 322l22 66" stroke="#8a5a34" stroke-width="4"/>' + pot(76, 440, 1.05) + pot(206, 446, 1.1) +
    // the man with the knife
    fig({ robe: '#c0563a', short: 1, hc: '#2b1c14', beard: '#2b1c14', tool: 'knife', mouth: 'smile' }, 404, 424, 1.1) + box(420, 392, 128, 12, '#8a5a34') + box(430, 404, 12, 40, '#8a5a34') + box(526, 404, 12, 40, '#8a5a34') + G(468, 392, 1, '<path d="M-30 0q-6-28 24-30t38 14q6 14-10 16z" fill="#b5503f"/><path d="M-18-12q14-10 34-4" fill="none" stroke="#f3ecdc" stroke-width="4"/>') +
    // the deme line
    crowd(1, 330, 530, 1.04) + crowd(4, 270, 536, 1.04) + who('juror', 208, 532, 1.08) + crowd(6, 140, 536, 1) + crowd(0, 82, 530, 1.04, { mouth: 'sad' }) + crowd(3, 26, 536, 1.02) +
    // the dog and the wine
    G(410, 520, 1, '<path d="M-34 0v-24q-10-8-12-24 10 4 14 12h40l10-20 10 6 16 8-2 8-18 2-4 32h-8l-2-20h-26l-6 20z" fill="#b98a5a"/><circle cx="24" cy="-46" r="2" fill="#140e0b"/>') + jar(520, 524, 1.5) + jar(574, 530, 1.2, '#a8623a') +
    // the basket girls on the grass
    fig({ robe: '#efe5cb', dress: 1, hair: 'long', hc: '#2b1c14', tool: 'meat', mouth: 'grin' }, 690, 526, 1.04) + who('daughter', 768, 530, 1.1, { tool: 'meat', mouth: 'grin' }) + fig({ robe: '#efe5cb', dress: 1, hair: 'long', hc: '#8a5a34', tool: 'meat', mouth: 'smile' }, 850, 526, 1.04) + G(924, 528, 1, '<path d="M-26 0h48l8-26h-64z" fill="#d9a93a"/><path d="M-30-14h56" fill="none" stroke-width="1.6"/>');

  // ---------- 5 the drinking party, cut open at night
  const party = () => sky('#12162e', '#2f2a52', 'da5') + '<circle cx="70" cy="70" r="24" fill="#f3ecdc"/><g fill="#f3ecdc"><circle cx="150" cy="40" r="2"/><circle cx="190" cy="110" r="1.6"/><circle cx="30" cy="140" r="1.6"/><circle cx="120" cy="150" r="1.4"/></g>' + box(0, 440, 220, 100, '#4a4048') +
    box(220, 60, 740, 480, '#8a5a3c') + `<path d="M204 66h756v-34H226z" fill="#cf7a3c" stroke="${INK}" stroke-width="2.4"/>` + box(236, 84, 500, 380, '#a8432f') + box(236, 440, 500, 100, '#d9c49a') + '<path d="M236 110h500M236 262h500" stroke="#e0b13a" stroke-width="5"/><g fill="none" stroke="#140e0b" stroke-width="3"><path d="M250 126h20v14h-12v-7M286 126h20v14h-12v-7M322 126h20v14h-12v-7M358 126h20v14h-12v-7M394 126h20v14h-12v-7M430 126h20v14h-12v-7M466 126h20v14h-12v-7M502 126h20v14h-12v-7M538 126h20v14h-12v-7M574 126h20v14h-12v-7M610 126h20v14h-12v-7M646 126h20v14h-12v-7M682 126h20v14h-12v-7"/></g>' +
    // the window on to the street
    box(204, 250, 34, 100, '#ffd84a') + '<path d="M204 300L60 440h150z" fill="#ffd84a" opacity=".13"/>' + '<path d="M196 330q-14-2-16 10 10 8 28 4z" fill="#cf9565" stroke="#140e0b" stroke-width="2"/>' +
    // the stairs and Melitta
    box(736, 60, 224, 480, '#2b2024') + `<path d="M960 236h-60v44h-34v44h-34v44h-34v44h-30v44h-32v84h224z" fill="#6b4a35" stroke="${INK}" stroke-width="2.4"/>` + who('daughter', 908, 280, 1, { sit: 1, mouth: 'smile' }) + box(736, 60, 12, 480, '#8a5a3c') +
    // couches
    couch(262, 346, 220, '#6b2f6b') + lie({ robe: '#fff', toga: '#6b2f6b', beard: '#3a2418', hc: '#3a2418', skin: '#cf9565', wreath: 1 }, 372, 312, .98) + lie({ robe: '#7a93a8', beard: '#2b1c14', hc: '#2b1c14', wreath: 1, mouth: 'oh', cup: 0 }, 290, 312, .86) +
    couch(506, 346, 206, '#2f5f66') + lie({ robe: '#cf7a3c', beard: '#cfc8ba', hc: '#cfc8ba', hair: 'bald', mouth: 'grin' }, 548, 312, .94) + lie({ robe: '#5d7a3a', hc: '#5a3420', wreath: 1, mouth: 'grin' }, 640, 312, .84) + lamp(498, 206) +
    // kottabos, the flute player, the big bowl and Thratta
    G(516, 520, 1, '<path d="M-20 0h40M0 0v-112" stroke-width="7"/><path d="M-20 0h40M0 0v-112" stroke="#e0b13a" stroke-width="3"/><path d="M-24-112h48q-24 12-48 0z" fill="#e0b13a"/><path d="M-14-62h28q-14 8-28 0z" fill="#e0b13a"/>') + fig({ robe: '#a8566a', dress: 1, hair: 'curls', hc: '#2b1c14', tool: 'flutes', mouth: 'none' }, 610, 512, 1.06) +
    who('slave', 312, 520, 1.12, { tool: 'jug' }) + G(420, 526, 1.1, `<path d="M-46-78h92v10h-6q2 34-26 44v12h14v12h-56v-12h14v-12q-28-10-26-44h-6z" fill="#cf7a3c"/><path d="M-37-52h74" stroke-width="13"/><path d="M-30-52l8-5 8 5 8-5 8 5 8-5 8 5 8-5" fill="none" stroke="#cf7a3c" stroke-width="2.4"/><path d="M-40-46q-20-4-14-20M40-46q20-4 14-20" fill="none" stroke-width="6"/>`) + '<path d="M556 526h22M668 520q12-8 22 0" fill="none" stroke="#6b2f6b" stroke-width="5"/>' +
    // Komias outside on a step
    box(34, 498, 120, 42, '#8a7a68') + who('juror', 92, 510, 1.12, { sit: 1, mouth: 'smile' });

  window.SCENES = {
    who: (w, x, y, z, o) => who(w, x, y, z, o),
    house: { draw: house, at: { host: [410, 356], daughter: [730, 158], juror: [90, 388], slave: [690, 374] }, hot: { apollo: [240, 450], zeus: [500, 462], jar: [860, 470], loom: [870, 190], hearth: [312, 482] } },
    agora: { draw: agora, at: { host: [790, 300], daughter: [536, 288], juror: [480, 416], slave: [300, 306] }, hot: { rope: [880, 346], baskets: [684, 330], cows: [120, 416], metics: [390, 344], stall: [150, 320] } },
    acropolis: { draw: acro, at: { host: [500, 344], daughter: [716, 338], juror: [330, 416], slave: [56, 338] }, hot: { peplos: [776, 420], altar: [400, 440], priestess: [598, 420], gifts: [918, 494], view: [150, 280] } },
    meat: { draw: meat, at: { host: [776, 230], daughter: [768, 396], juror: [208, 408], slave: [150, 260] }, hot: { pots: [76, 396], share: [476, 372], line: [330, 474], dog: [410, 490], wine: [530, 476] } },
    party: { draw: party, at: { host: [372, 220], daughter: [908, 160], juror: [92, 390], slave: [312, 378] }, hot: { bowl: [420, 476], kottabos: [516, 414], flute: [628, 450], stairs: [800, 440], street: [221, 280] } },
    spots: {
      jar: { n: 12, cols: 4, wide: 360, item: (i, odd) => `<path d="M0 0h60v60H0z" fill="#7a5a42"/><path d="M0 54h60" stroke="#4a3020" stroke-width="5"/>${jar(30, 53, .72 + (i * 5 % 3) * .04, ['#cf7a3c', '#a8623a', '#c98a4a'][i * 7 % 3])}${odd ? '<path d="M18 27q4-4 8 0t8 0 8 0M17 33q5-4 9 0t9 0 9 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' : i % 4 === 1 ? '<path d="M19 28h22" stroke="#d8c39a" stroke-width="3"/>' : ''}` }
    }
  };
})();
