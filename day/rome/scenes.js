/* A Day in Rome: the pictures (960 by 540, drawn with ../art.js). at = where each of the four stands in every scene (the YOU arrow points at that spot, the top of the head); hot = the glowing things.
   The four main people are always in the same place in a scene, whoever is being played. low = the client's place when nobody has asked him to dinner. */
(() => {
  const { INK, G, fig, lie, couch, column, temple, ox, altar, smoke, sky, box, tree, pine } = window.ART;
  const W = '#f7f1e2', PURPLE = '#6b2f6b';
  const LOOKS = {
    client: { robe: '#e2d3ae', toga: '#eadfc4', hc: '#6b4a35', skin: '#d9a070', mouth: 'smile', extra: '<path d="M-20-22q6 6 3 14M-8-12q5 3 2 9" fill="none" stroke="#8a6a45" stroke-width="5"/>' },
    senator: { robe: '#fff', toga: W, stripe: PURPLE, hair: 'bald', hc: '#8a8272', skin: '#e0b088' },
    wife: { robe: '#3f7d78', dress: 1, cloak: '#cf7a3c', hair: 'curls', hc: '#5a3420', skin: '#e0b088' },
    slave: { robe: '#a8804f', short: 1, hc: '#1f1510', skin: '#a8714a' }
  };
  const who = (w, x, y, z = 1, o = {}) => fig(Object.assign({}, LOOKS[w], o), x, y, z);
  const CR = [{ robe: '#d8c39a', toga: '#e6d9ba', hc: '#2b1c14', beard: '#2b1c14' }, { robe: '#c9b48c', toga: '#efe5cb', hc: '#8a5a34', skin: '#b98055' }, { robe: '#8f6a4a', short: 1, hc: '#1f1510', skin: '#8a5a3c' }, { robe: '#dccba6', toga: '#eadfc4', hair: 'bald', hc: '#a89f8c', beard: '#cfc8ba' }, { robe: '#7a93a8', dress: 1, veil: '#a8566a', skin: '#d9a070' }, { robe: '#5d7a3a', short: 1, hc: '#5a3420', beard: '#5a3420' }, { robe: '#a8566a', dress: 1, hair: 'bun', hc: '#1f1510', skin: '#a8714a' }];
  const crowd = (i, x, y, z = 1, o = {}) => fig(Object.assign({}, CR[i % CR.length], o), x, y, z);
  const hill = (c, y = 300) => `<path d="M0 ${y}q180-70 380-20t580-30v290H0z" fill="${c}"/>`;
  const city = (y, c = '#d9b98a') => `<g stroke="${INK}" stroke-width="1.8">${[[0, 120, 90], [96, 80, 130], [180, 100, 70], [286, 70, 110], [360, 130, 80], [496, 84, 140], [586, 110, 76], [700, 76, 118], [780, 120, 84], [904, 80, 120]].map(([x, w, h], i) => `<path d="M${x} ${y}v${-h}h${w}v${h}z" fill="${[c, '#c99a6a', '#e0c79c'][i % 3]}"/><path d="M${x - 5} ${y - h}l${w / 2 + 5}-20 ${w / 2 + 5} 20z" fill="#b5603a"/>${[...Array(3)].map((_, k) => `<path d="M${x + 14 + k * (w - 28) / 2.6} ${y - h + 18}h9v14h-9z" fill="#6b4a35" stroke-width="1"/>`).join('')}`).join('')}</g>`;

  // ---------- 1 the front door: the street on the left, the hall cut open on the right
  const door = () => sky('#3a4470', '#e8a070', 'dy1') + city(330, '#8a7a80').replace(/<g /, '<g opacity=".75" ') +
    box(0, 330, 440, 210, '#b8a58a') + '<path d="M0 372h440M0 430h440M110 330v42M250 372v58M60 430v110M330 430v110M200 430v110" stroke="#8d7b62" stroke-width="2.5"/>' +
    box(440, 86, 520, 454, '#a8432f') + box(440, 86, 520, 40, '#e0c79c') + `<path d="M430 90h540l-22-46H452z" fill="#cf7a3c" stroke="${INK}" stroke-width="2.4"/><path d="M470 88l12-42M520 88l8-42M570 88l5-42M620 88l3-42M670 88v-42M720 88v-42M770 88l-3-42M820 88l-5-42M870 88l-8-42M920 88l-12-42" stroke="#a85a2a" stroke-width="2"/>` +
    '<path d="M560 126v310h400v-310z" fill="#c4553a"/><path d="M560 300h400" stroke="#e0b13a" stroke-width="5"/>' + box(560, 436, 400, 104, '#e8dcc4') + `<path d="M560 470h400M560 505h400M640 436l-20 104M720 436l-10 104M800 436v104M880 436l10 104" stroke="#cbb994" stroke-width="2"/>` +
    // the doorway
    box(440, 180, 120, 360, '#e0c79c') + box(456, 210, 88, 330, INK) + `<path d="M544 210l34 18v296l-34 16z" fill="#8a5a34" stroke="${INK}" stroke-width="2.4"/><path d="M432 180h136v-20H432z" fill="${W}" stroke="${INK}" stroke-width="2.4"/>` +
    // masks and shrine
    box(716, 150, 214, 96, '#8a5a34') + [742, 794, 846, 898].map((x, i) => G(x + 4, 262, .78, `<path d="M-26-140h52v104h-52z" fill="#5a3a22"/><ellipse cy="-88" rx="18" ry="22" fill="#e6d3a8"/><path d="M-11-92h7M4-92h7M-7-74q7-${3 + i} 14 0M0-90l-3 10h5" fill="none"/><path d="M-17-98q17-22 34 0" fill="none" stroke="#c9b48c" stroke-width="6"/>`)).join('') +
    G(628, 268, 1, `<path d="M-34 0v-84h68v84z" fill="${W}"/><path d="M-42-84l42-30 42 30z" fill="#e0b13a"/><path d="M-24-6v-62h48v62z" fill="#3f7d78"/><path d="M-12-8v-26l-6-10M-12-34l5-10M12-8v-26l-5-10M12-34l6-10" stroke="#e0b13a" stroke-width="5"/><circle cx="-12" cy="-44" r="5" fill="#e0b13a"/><circle cx="12" cy="-44" r="5" fill="#e0b13a"/>`) +
    // curtain at the back, spoons table and Cornelia
    `<path d="M930 262h30v178h-30q8-90 0-178z" fill="#3f7d78" stroke="${INK}" stroke-width="2.4"/>` +
    who('wife', 880, 470, 1.12, { arms: 'out' }) + G(924, 500, 1, '<path d="M-52 0v-46h90v46" fill="none" stroke-width="7"/><path d="M-58-46h112v-9h-112z" fill="#8a5a34"/><path d="M-40-58v-18M-28-58v-18M-16-58v-18M-4-58v-18" stroke="#c9ccd0" stroke-width="4"/>') +
    // Calvinus in his chair
    G(746, 500, 1.1, '<path d="M-30 0l8-46h60l8 46M-26-46v-52h12v52" fill="#8a5a34"/>') + who('senator', 748, 498, 1.15, { sit: 1, mouth: 'smile' }) +
    // Felix at the door, the steward, the queue
    who('slave', 592, 508, 1.14) + fig({ robe: '#7a5a9a', short: 1, hair: 'bald', hc: '#5a3420', arms: 'out' }, 476, 520, 1.05) + '<g fill="#e0b13a" stroke="#140e0b" stroke-width="1.6"><circle cx="430" cy="470" r="6"/><circle cx="416" cy="492" r="6"/><circle cx="440" cy="500" r="6"/><circle cx="424" cy="516" r="6"/></g>' +
    who('client', 366, 520, 1.12, { arms: 'out' }) + [[296, 512, 0], [236, 522, 3], [176, 510, 1], [116, 520, 5], [58, 508, 0], [8, 522, 3]].map(([x, y, i], k) => crowd(i, x, y, 1.05, { mouth: ['flat', 'sad', 'oh', 'flat', 'flat', 'sad'][k] })).join('');

  // ---------- 2 the Forum
  const forum = () => sky('#8fc3d6', '#e6eedd', 'dy2') + city(270) + temple(210, 330, 250, 118, 6) + box(620, 118, 340, 212, '#e0c79c') + [650, 712, 774, 836, 898, 946].map(x => column(x, 330, 100, 20)).join('') + box(612, 206, 348, 16, W) + [650, 712, 774, 836, 898].map(x => `<path d="M${x - 16} 206v-40q16-24 32 0v40z" fill="#6b4a35" stroke="${INK}" stroke-width="2"/>`).join('') + `<path d="M600 118h360v-18H600z" fill="${W}" stroke="${INK}" stroke-width="2.4"/>` +
    '<path d="M0 326h960v214H0z" fill="#d8c8a6"/><path d="M0 372h960M0 430h960M0 494h960M120 326l-60 214M280 326l-34 214M440 326v214M600 326l24 214M760 326l70 214M900 326l90 214" stroke="#bda985" stroke-width="2"/>' +
    // statue
    box(66, 392, 64, 62, W) + fig({ robe: '#b9bdb4', toga: '#cdd1c8', skin: '#b9bdb4', hc: '#a4a89f', arms: 'up' }, 98, 392, 1.02) + G(98, 262, .8, '<path d="M-14 0q-4-14 10-16 2-8 9-8t8 8l6 3-7 2q0 11-10 11z" fill="#8a8f98"/>') +
    // platform and Calvinus
    box(396, 306, 210, 92, W) + '<path d="M414 328h174M414 350h174" stroke="#cbb994" stroke-width="2"/><g fill="#8a5a34" stroke="#140e0b" stroke-width="2"><path d="M430 398v-26l22-8v34zM486 398v-26l22-8v34zM542 398v-26l22-8v34z"/></g>' + who('senator', 500, 308, 1.12, { arms: 'up', mouth: 'grin' }) +
    // fish stall
    G(800, 420, 1, '<path d="M-70 0v-96M70 0v-96" stroke="#6b4a35" stroke-width="7"/><path d="M-84-92h168l-14-34h-140z" fill="#cf7a3c"/><path d="M-50-92l6-34M-16-92l2-34M18-92l-2-34M50-92l-6-34" stroke="#f3ecdc" stroke-width="8"/><path d="M-76 0h152v-34h-152z" fill="#8a5a34"/><g fill="#7fa8b4"><path d="M-60-38q18-14 36 0-18 12-36 0zM-60-38l-10-8v14zM-10-38q18-14 36 0-18 12-36 0zM-10-38l-10-8v14zM38-38q14-12 28 0-14 10-28 0z"/></g>') + fig({ robe: '#5d7a3a', short: 1, beard: '#5a3420', hc: '#5a3420', mouth: 'grin' }, 846, 384, .8) +
    // the man with the collar
    fig({ robe: '#9a8a72', short: 1, hc: '#2b1c14', skin: '#c08a5e', mouth: 'sad', extra: '<path d="M-10-76h20" stroke="#5a5f66" stroke-width="7"/>' }, 678, 432, .98) + column(632, 440, 196, 34) +
    // litter with Cornelia
    G(206, 486, 1, `<path d="M-128-52h256" stroke="#6b4a35" stroke-width="7"/><path d="M-64-22h128v-22h-128z" fill="#8a5a34"/><path d="M-64-44v-100h128v100z" fill="#6b2f6b"/><path d="M-72-144h144l-20-24h-104z" fill="#e0b13a"/>`) + `<svg x="150" y="352" width="112" height="90" viewBox="150 352 112 90">${who('wife', 206, 492, 1.08)}</svg>` + G(206, 486, 1, '<path d="M-64-44v-100h26q10 50-10 100zM64-44v-100h-26q-10 50 10 100z" fill="#a8566a"/>') + fig({ robe: '#8f6a4a', short: 1, skin: '#a8714a' }, 82, 520, .95) + fig({ robe: '#8f6a4a', short: 1, skin: '#8a5a3c' }, 326, 520, .95) +
    who('slave', 400, 526, 1.1) + who('client', 540, 526, 1.12, { arms: 'up', mouth: 'grin' }) + crowd(0, 470, 500, .94, { mouth: 'smile' }) + crowd(4, 612, 512, 1) + crowd(1, 676, 528, 1.02) + crowd(6, 742, 512, .98) + crowd(3, 806, 530, 1.02, { mouth: 'flat' }) + crowd(5, 872, 514, .98) + crowd(0, 932, 530, 1);

  // ---------- 3 the temple of Jupiter
  const tmpl = () => sky('#7fbad2', '#f0ead2', 'dy3') + hill('#b9b77a', 300) + pine(60, 330, 1.2) + pine(900, 326, 1.3) + temple(480, 372, 460, 160, 6, '#f7f1e2', '#c9623a') + '<path d="M0 366h960v174H0z" fill="#dccba6"/><path d="M0 410h960M0 470h960" stroke="#c4b088" stroke-width="2"/>' +
    [[70, 416, 0], [122, 406, 6], [176, 420, 3], [812, 408, 4], [866, 418, 1], [920, 408, 5]].map(([x, y, i]) => crowd(i, x, y, .86)).join('') +
    smoke(500, 366, 1.1) + altar(500, 468, 1.25) + who('senator', 598, 480, 1.14, { veil: W, arms: 'pray', hair: 'short' }) + fig({ robe: '#7a5a34', cloak: '#a3542c', beard: '#3a2418', hc: '#3a2418', tool: 'liver', veil: '#a3542c' }, 696, 496, 1.1) + who('wife', 800, 506, 1.12, { veil: '#cf7a3c' }) + fig({ robe: '#d9c08a', short: 1, tool: 'flutes', hc: '#5a3420', mouth: 'none' }, 262, 418, 1) +
    ox(286, 508, 1.32) + `<path d="M416 420q40 30 20 60" fill="none" stroke="${INK}" stroke-width="4"/>` + fig({ robe: '#a3301f', short: 1, tool: 'hammer', hair: 'bald', hc: '#3a2418', beard: '#3a2418', skin: '#c08a5e' }, 160, 512, 1.1) + who('slave', 442, 524, 1.08) + who('client', 890, 528, 1.08, { mouth: 'grin' });

  // ---------- 4 the baths, cut open: the women's rooms, the hot room and the yard, with the fire underneath
  const inwater = (p, x, y, z = 1) => `<svg x="${x - 60}" y="${y - 150}" width="120" height="${150 - 46 * z}" viewBox="${x - 60} ${y - 150} 120 ${150 - 46 * z}">${fig(p, x, y, z)}</svg>`;
  const bare = o => Object.assign({ robe: o.skin, toga: 0 }, o);
  const baths = () => box(0, 0, 960, 540, '#e9c98f', 0) + box(0, 430, 960, 110, '#5a3f33') +
    // women's rooms
    box(0, 120, 220, 310, '#c9a0a0') + `<path d="M0 120q110-70 220 0z" fill="#a8767a" stroke="${INK}" stroke-width="2.4"/>` + box(0, 392, 220, 38, '#e0c79c') +
    // hot room
    box(236, 90, 464, 340, '#3f7d78') + `<path d="M236 90q232-140 464 0z" fill="#2f5f66" stroke="${INK}" stroke-width="2.4"/><g fill="#ffd84a"><circle cx="350" cy="60" r="3"/><circle cx="420" cy="42" r="3"/><circle cx="500" cy="36" r="3"/><circle cx="560" cy="58" r="3"/><circle cx="600" cy="50" r="3"/><circle cx="460" cy="68" r="3"/></g>` + box(330, 150, 60, 86, '#bfe0e0') + box(438, 134, 60, 102, '#bfe0e0') + box(546, 150, 60, 86, '#bfe0e0') +
    `<path d="M236 262h464" stroke="#e0b13a" stroke-width="6"/>` +
    // yard
    box(716, 150, 244, 280, '#9cc9d6') + tree(930, 380, .9) + box(716, 372, 244, 58, '#d8c39a') + column(744, 376, 170, 24) + column(868, 376, 170, 24) + box(716, 178, 244, 22, W) +
    // fire and tiles below
    [...Array(16)].map((_, i) => box(250 + i * 28, 446, 12, 60, '#c9623a', 1.6)).join('') + box(0, 424, 960, 18, W) + G(116, 536, 1, '<path d="M-60 0v-60q60-40 120 0v60z" fill="#2b1c14"/><path d="M-36-4q-14-34 12-50 0 20 14 20-2-30 18-40 0 22 14 34 12 18-2 36z" fill="#e8792e"/><path d="M-14-4q-4-20 10-28 2 10 10 12 6 8 0 16z" fill="#ffd84a"/>') + fig({ robe: '#8f6a4a', short: 1, skin: '#8a5a3c', arms: 'out', mouth: 'sad' }, 214, 536, .72) + fig({ robe: '#7a5a42', short: 1, skin: '#b98055', arms: 'out', mouth: 'sad' }, 744, 536, .72) +
    // the pool and the bathers
    inwater(bare({ skin: '#e0b088', hair: 'bald', hc: '#8a8272', mouth: 'smile' }), 420, 442, 1.12) + inwater(bare({ skin: '#d9a070', hc: '#6b4a35', mouth: 'grin' }), 560, 446, 1.08) + inwater(bare({ skin: '#8a5a3c', hc: '#1f1510', beard: '#1f1510', mouth: 'oh' }), 640, 436, .96) + inwater(bare({ skin: '#ecc6a4', hair: 'bald', hc: '#cfc8ba', beard: '#cfc8ba' }), 488, 430, .9) +
    `<path d="M352 386h346v44H352z" fill="#7fc4cc" stroke="${INK}" stroke-width="2.4"/><path d="M366 398q16-8 32 0t32 0 32 0 32 0 32 0 32 0 32 0 32 0 32 0 32 0" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>` + smoke(390, 330, .7) + smoke(650, 320, .7) +
    who('slave', 290, 424, 1.08, { tool: 'towels' }) + G(338, 380, .8, '<path d="M-6 40q16-30 0-60 18-4 26 14 6 26-14 48z" fill="#c9ccd0"/>') +
    // women's side
    who('wife', 96, 424, 1.1, { cloak: 0, robe: '#f3ecdc', sit: 1 }) + G(96, 424, 1, '<path d="M-44 0v-26h70v26z" fill="#8a5a34"/>') + who('wife', 96, 424, 1.1, { cloak: 0, robe: '#f3ecdc', sit: 1 }) + fig({ robe: '#a8804f', dress: 1, hair: 'bun', hc: '#1f1510', skin: '#a8714a', arms: 'out', mouth: 'flat' }, 44, 422, 1.06) + G(190, 400, .8, `<circle cy="-40" r="22" fill="#c9ccd0"/><path d="M0-18v26" stroke-width="7"/>`) +
    // the weightlifter
    fig({ robe: '#c98a5a', short: 1, skin: '#c98a5a', hair: 'bald', hc: '#3a2418', arms: 'up', mouth: 'oh', extra: '<path d="M-42-104h84" stroke-width="6"/><circle cx="-44" cy="-104" r="12" fill="#5a5f66"/><circle cx="44" cy="-104" r="12" fill="#5a5f66"/>' }, 808, 420, 1.1) + fig({ robe: '#efe5cb', short: 1, hc: '#8a5a34' }, 912, 422, 1);

  // ---------- 5 dinner. The three couches from above are hard to read, so they stand in a row: best in the middle
  const dinner = o => box(0, 0, 960, 540, '#7a2f2a', 0) + box(0, 380, 960, 160, '#e0cfa8') + '<path d="M0 420h960M0 470h960M120 380l-40 160M300 380l-20 160M480 380v160M660 380l20 160M840 380l40 160" stroke="#c4b088" stroke-width="2"/>' +
    box(150, 40, 810, 250, '#a8432f') + `<path d="M150 60h810M150 270h810" stroke="#e0b13a" stroke-width="6"/>` + [360, 640, 880].map(x => box(x - 60, 90, 120, 130, '#2b1c14') + `<path d="M${x - 50} 210v-60q20-34 44-10t56-20v90z" fill="#5d7a3a"/><circle cx="${x + 26}" cy="118" r="13" fill="#e0b13a"/>`).join('') +
    // the street door
    box(0, 0, 150, 540, '#e0c79c') + box(18, 110, 114, 430, '#262040') + '<circle cx="98" cy="150" r="13" fill="#f3ecdc"/><path d="M18 470h114v70H18z" fill="#6b5a50"/>' + (o.low ? who('client', 74, 520, 1.12, { mouth: 'sad' }) : '') +
    // lamps
    [250, 500, 770].map(x => `<path d="M${x} 0v56" stroke="${INK}" stroke-width="3"/><path d="M${x - 24} 56h48l-10 14h-28z" fill="#e0b13a" stroke="${INK}" stroke-width="2.4"/><path d="M${x - 14} 56q-7-12 0-20 7 8 0 20zM${x + 14} 56q-7-12 0-20 7 8 0 20z" fill="#ffd84a"/>`).join('') +
    // middle couch: the consul in the best place; left: Calvinus and Cornelia; right: the far end
    couch(400, 372, 250, '#6b2f6b') + lie({ robe: '#fff', toga: W, hair: 'bald', hc: '#cfc8ba', skin: '#ecc6a4' }, 446, 338, .98) + lie({ robe: '#7fa8b4', hc: '#5a3420', beard: '#5a3420' }, 564, 338, .9) +
    couch(168, 436, 236, '#2f5f66') + lie(Object.assign({}, LOOKS.senator, { extra: '' }), 300, 402, 1.02) + lie({ robe: '#3f7d78', toga: '#cf7a3c', hair: 'curls', hc: '#5a3420', skin: '#e0b088' }, 208, 402, .98) +
    couch(668, 436, 268, '#8a5a34') + lie({ robe: '#d8c39a', toga: '#efe5cb', hc: '#8a5a34', skin: '#b98055' }, 714, 402, .96) + (o.low ? lie({ robe: '#5d7a3a', hair: 'bald', hc: '#6b4a35', mouth: 'grin' }, 852, 402, .96) : lie(Object.assign({}, LOOKS.client, { extra: '' }), 852, 402, .98)) +
    // the table and the food, the wine jugs, the floor
    G(536, 500, 1, '<path d="M-90-54h180v-10h-180z" fill="#8a5a34"/><path d="M-70-54l-10 54M70-54l10 54" stroke-width="8"/><path d="M-70-64q0-34 60-34 44 0 60 20l16-6-6 14q0 6-8 6z" fill="#a8623a"/><circle cx="36" cy="-80" r="2" fill="#140e0b"/><path d="M-64-86l-10-8M-56-92l-6-10" /><g fill="#6b2f6b"><circle cx="70" cy="-70" r="6"/><circle cx="78" cy="-70" r="6"/><circle cx="74" cy="-78" r="6"/></g>') +
    G(390, 518, 1, '<path d="M-16 0q-14-30 6-46v-12h20v12q20 16 6 46z" fill="#e0b13a"/>') + G(700, 520, 1, '<path d="M-16 0q-14-30 6-46v-12h20v12q20 16 6 46z" fill="#7d6a58"/><path d="M-6-30l4 8 4-6 4 12" fill="none"/>') +
    who('slave', 452, 520, 1.12, { tool: 'jug' }) + '<g fill="#f3ecdc" stroke="#140e0b" stroke-width="1.6"><path d="M792 510q14-10 24 0-12 8-24 0zM842 526h22M250 512q10-8 20 0-10 7-20 0zM600 528h20"/><circle cx="842" cy="526" r="3.5"/><circle cx="864" cy="526" r="3.5"/></g>';

  window.SCENES = {
    who: (w, x, y, z, o) => who(w, x, y, z, o),
    door: { draw: door, at: { client: [366, 360], senator: [748, 330], wife: [882, 312], slave: [592, 350] }, hot: { queue: [176, 440], stripe: [730, 440], masks: [822, 200], shrine: [628, 206], dole: [428, 498] } },
    forum: { draw: forum, at: { client: [540, 352], senator: [500, 158], wife: [206, 312], slave: [400, 382] }, hot: { speaker: [548, 236], statue: [98, 330], litter: [270, 400], collar: [700, 392], shop: [800, 372] } },
    temple: { draw: tmpl, at: { client: [890, 374], senator: [598, 330], wife: [800, 354], slave: [442, 384] }, hot: { ox: [280, 440], altar: [500, 430], flute: [286, 336], liver: [738, 438], popa: [160, 440] } },
    baths: { draw: baths, at: { client: [560, 288], senator: [420, 280], wife: [98, 268], slave: [290, 280] }, hot: { pool: [500, 408], fire: [116, 500], strigil: [346, 392], women: [178, 330], yard: [808, 330] } },
    dinner: { draw: dinner, at: { client: [852, 316], senator: [300, 312], wife: [206, 316], slave: [454, 372] }, low: [74, 368], hot: { best: [470, 300], worst: [908, 408], wine: [702, 484], floor: [804, 512], door: [74, 250] } },
    spots: {
      liver: { n: 16, cols: 4, wide: 310, item: (i, odd) => { const c = ['#a8404f', '#b04a58', '#9c3a48', '#a84656'][(i * 7) % 4]; return `<path d="M0 0h60v60H0z" fill="${c}"/><path d="M${8 + i % 5 * 3} 60q${10 + i % 3 * 6}-30 ${30 - i % 4 * 4}-60" fill="none" stroke="#7c2a38" stroke-width="2.5"/><circle cx="${14 + i * 13 % 34}" cy="${16 + i * 7 % 30}" r="3" fill="#7c2a38"/>${odd ? '<path d="M22 24q10-8 18 0 8 10-2 16-12 6-18-4-3-7 2-12z" fill="#5a1f2c"/><circle cx="30" cy="31" r="2.4" fill="#8a9a4a"/>' : ''}`; } },
      spoon: { n: 12, cols: 4, wide: 360, item: (i, odd) => `<path d="M0 0h60v60H0z" fill="#f7f1e2"/><g transform="rotate(${[-18, 12, -6, 20, 4, -24][i % 6]} 30 30)"><ellipse cx="30" cy="16" rx="9" ry="12" fill="#c9ccd0" stroke="${INK}" stroke-width="2"/><path d="M30 28v24" stroke="${INK}" stroke-width="5"/><path d="M30 28v24" stroke="#c9ccd0" stroke-width="2.4"/>${odd ? `<path d="M25 47h10v8h-10z" fill="#c9ccd0" stroke="${INK}" stroke-width="1.6"/>` : `<circle cx="30" cy="52" r="4" fill="#c9ccd0" stroke="${INK}" stroke-width="1.6"/>`}</g>` }
    }
  };
})();
