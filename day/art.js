/* A Day in the City: the drawing kit shared by Rome and Athens. Everything is drawn here in code: no picture files. Dec 2026.
   ART.fig(p, x, y, z) = somebody standing, feet at x,y, about 125 tall at z = 1. ART.lie = somebody lying on a couch. The scenes are in rome/scenes.js and athens/scenes.js (960 by 540). */
(() => {
  const INK = '#140e0b';
  const G = (x, y, z, inner, r = 0) => `<g transform="translate(${x} ${y}) scale(${z})${r ? ` rotate(${r})` : ''}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke-width="${w + 4.5}"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const HAIR = {
    short: c => `<path d="M-18-98q-3-24 18-25t18 25q-6-12-18-13t-18 13z" fill="${c}"/>`,
    long: c => `<path d="M-18-96q-14 30-7 50l12-4-2-40zM18-96q14 30 7 50l-12-4 2-40z" fill="${c}"/><path d="M-18-94q-4-28 18-29t18 29q-6-15-18-15t-18 15z" fill="${c}"/>`,
    bun: c => `<circle cx="0" cy="-126" r="9" fill="${c}"/><path d="M-19-92q-4-30 19-31t19 31q-5-16-19-17t-19 17z" fill="${c}"/>`,
    curls: c => `<g fill="${c}"><circle cx="-15" cy="-112" r="7"/><circle cx="-6" cy="-120" r="8"/><circle cx="7" cy="-120" r="8"/><circle cx="16" cy="-112" r="7"/><circle cx="0" cy="-129" r="8"/><circle cx="-18" cy="-101" r="5"/><circle cx="18" cy="-101" r="5"/></g>`,
    bald: c => `<path d="M-18-98q-5 6-2 14l4-3zM18-98q5 6 2 14l-4-3z" fill="${c}"/>`
  };
  const MOUTH = { smile: '<path d="M-6-85q6 6 12 0" fill="none"/>', flat: '<path d="M-5-83h10" fill="none"/>', sad: '<path d="M-6-81q6-6 12 0" fill="none"/>', oh: `<ellipse cy="-82" rx="4" ry="5" fill="${INK}"/>`, grin: '<path d="M-7-86q7 10 14 0z" fill="#fff"/>' };
  const TOOL = {
    lamp: '<path d="M30-44q4-12 14-8l8-6-3 11q-6 8-19 3z" fill="#cf7a3c"/><path d="M52-60q-5-10 1-16 5 9-1 16z" fill="#ffd84a"/>',
    tray: '<path d="M18-58h52v6h-52z" fill="#c9ccd0"/><path d="M28-58v-14h9v14M48-58l3-18h7l3 18z" fill="#cf7a3c"/>',
    jug: '<path d="M30-44q-7-16 3-24v-8h11v8q10 8 3 24z" fill="#cf7a3c"/><path d="M46-66q12 2 3 16" fill="none"/>',
    towels: '<path d="M8-62h40v9h-40zM10-71h36v9h-36z" fill="#f3ecdc"/><path d="M8-53h40v9h-40z" fill="#7fb8c4"/>',
    hammer: '<path d="M32-30v-84" stroke-width="7"/><path d="M32-30v-84" stroke="#8a5a34" stroke-width="3.5"/><path d="M16-126h34v18h-34z" fill="#7c8288"/>',
    flutes: '<path d="M4-82l30 22M4-82l14 32" stroke-width="7"/><path d="M4-82l30 22M4-82l14 32" stroke="#e0b13a" stroke-width="3.5"/>',
    basket: '<path d="M-22-126h44l6-16h-56z" fill="#d9a93a"/><path d="M-26-136h52M-10-126l-2-15M10-126l2-15" fill="none" stroke-width="1.6"/>',
    stick: '<path d="M32 0v-74q0-10-10-9" fill="none" stroke-width="7"/><path d="M32 0v-74q0-10-10-9" fill="none" stroke="#8a5a34" stroke-width="3.5"/>',
    cup: '<path d="M28-52h26q-3 11-13 11t-13-11zM41-41v8M34-33h14" fill="#cf7a3c"/>',
    scroll: '<path d="M26-60h30v20h-30z" fill="#f3ecdc"/><path d="M26-62v24M56-62v24" stroke-width="5"/><path d="M32-54h18M32-48h14" stroke-width="1.5"/>',
    liver: '<path d="M22-52q-4-20 18-20 26-2 24 14-4 14-22 10-16 6-20-4z" fill="#8a2c3a"/><path d="M42-70q-3 12 2 20" fill="none" stroke-width="1.6"/>',
    knife: '<path d="M30-46l26-24 4 5-24 24z" fill="#c9ccd0"/><path d="M26-44l8 8" stroke-width="6"/>',
    meat: '<path d="M26-46q-2-18 18-18t16 14q-6 14-22 12-10 0-12-8z" fill="#b5503f"/><circle cx="48" cy="-52" r="4.5" fill="#f3ecdc"/>',
    purse: '<path d="M26-36q-6 20 8 20t8-20z" fill="#8a5a34"/><path d="M26-37h16" stroke-width="4"/>',
    branch: `<path d="M30-30q6-40 0-86" fill="none" stroke="#6b4a35" stroke-width="4"/><g fill="#6f8f4a">${[[22, -58], [40, -66], [21, -80], [40, -88], [24, -102], [36, -110]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5"/>`).join('')}</g>`
  };
  // p: robe, skin, hair + hc (colour), beard (colour), toga, stripe, veil, short (tunic and legs), wreath, tool, mouth, sh (eyes shut), arms: down | up | out | tool, sit
  const fig = (p, x, y, z = 1, r = 0) => {
    const robe = p.robe || '#3f7d78', skin = p.skin || '#d9a070', hc = p.hc || '#2b1c14', dress = p.dress;
    const legs = p.short ? line('M-9-34v32M9-34v32', skin, 8) + '<path d="M-17 0h15v-5h-13zM2 0h15l-2-5h-13z" fill="#6b4a35"/>' : `<path d="M-15 0q6-7 14 0zM3 0q6-7 14 0z" fill="#6b4a35"/>`;
    const trunk = p.sit ? `<path d="M-17-76h34l5 40 22 6v30h-17v-20h-46z" fill="${robe}"/>` : p.short ? `<path d="M-15-76h30l9 48h-48z" fill="${robe}"/><path d="M-18-52h36" stroke="#6b4a35" stroke-width="4"/>` : `<path d="M-16-76h32l10 73q-26 7-52 0z" fill="${robe}"/>${dress ? '<path d="M-9-48l-5 42M0-48v45M9-48l5 42" fill="none" stroke-width="1.6"/><path d="M-17-54h34" stroke-width="3"/>' : ''}`;
    const drape = p.toga ? `<path d="M15-77q-34 12-36 46l-3 27q14 6 26 4 8-34 24-40 4-20-11-37z" fill="${p.toga}"/><path d="M8-70q-24 18-24 44M14-62q-20 14-23 48" fill="none" stroke-width="1.6"/>${p.stripe ? `<path d="M15-77q-34 12-36 46l-3 27" fill="none" stroke="${p.stripe}" stroke-width="5"/>` : ''}` : '';
    const cloak = p.cloak ? `<path d="M16-76q-32 8-38 40l2 16q24-4 32-22 10-10 4-34z" fill="${p.cloak}"/>` : '';
    const sl = p.sleeve || (p.toga || robe);
    const A = { down: line('M-15-70l-10 32M15-70l10 32', skin, 6), up: line('M-15-70l-15-26M15-70l15-26', skin, 6), out: line('M-15-70l-10 32M15-70l24 2', skin, 6), tool: line('M-15-70l-10 32M15-70l14 22', skin, 6), hold: line('M-15-70l-14-26 10-30M15-70l14-26-10-30', skin, 6), pray: line('M-15-70l-20-16-2-14M15-70l20-16 2-14', skin, 6) }[p.arms || (p.tool === 'basket' ? 'hold' : p.tool ? 'tool' : 'down')];
    const top = `<circle cx="-15" cy="-70" r="5.5" fill="${sl}"/><circle cx="15" cy="-70" r="5.5" fill="${sl}"/>`;
    const eyes = p.sh ? '<path d="M-10-95q3 3 6 0M4-95q3 3 6 0" fill="none"/>' : `<circle cx="-7" cy="-95" r="2" fill="${INK}" stroke="none"/><circle cx="7" cy="-95" r="2" fill="${INK}" stroke="none"/>`;
    const mouth = p.mouth === "none" ? "" : MOUTH[p.mouth || "flat"], head = `<path d="M-6-80h12v8h-12z" fill="${skin}"/><ellipse cx="0" cy="-94" rx="17" ry="19" fill="${skin}"/>${p.beard ? `<path d="M-16-93q0 34 16 36 16-2 16-36-6 10-16 10t-16-10z" fill="${p.beard}"/>` : ''}${eyes}${mouth}`;
    const hair = p.veil ? `<path d="M-20-72q-8-50 20-52t20 52l-6 2q4-38-14-40-18 2-14 40z" fill="${p.veil}"/>` : (HAIR[p.hair || 'short'] || HAIR.short)(hc);
    const wreath = p.wreath ? `<g fill="#6f8f4a" stroke-width="1.4">${[-16, -9, 0, 9, 16].map((a, i) => `<ellipse cx="${a}" cy="${[-108, -114, -116, -114, -108][i]}" rx="6" ry="3.6" transform="rotate(${a * 2} ${a} -112)"/>`).join('')}</g>` : '';
    return G(x, y, z, `${p.hair === 'long' && !p.veil ? '' : ''}${legs}${trunk}${cloak}${drape}${A}${top}${head}${hair}${wreath}${p.tool ? TOOL[p.tool] : ''}${p.extra || ''}`, r);
  };
  // lying on the left elbow, facing right. f = -1 turns them round
  const lie = (p, x, y, z = 1, f = 1) => G(x, y, z, `<g transform="scale(${f} 1)"><path d="M-6-6q50-26 104-10l22 4v12h-126z" fill="${p.robe}"/>${p.toga ? `<path d="M10-8q40-20 84-8l6 14h-92z" fill="${p.toga}"/>` : ''}<path d="M-24-2q-4-44 20-46 26 0 34 34l-2 12z" fill="${p.robe}"/>${line('M20-34l24 12', p.skin || '#d9a070', 6)}<g transform="translate(-2 40)"><ellipse cx="0" cy="-104" rx="17" ry="19" fill="${p.skin || '#d9a070'}"/>${p.beard ? `<path d="M-16-103q0 34 16 36 16-2 16-36-6 10-16 10t-16-10z" fill="${p.beard}"/>` : ''}<circle cx="-5" cy="-105" r="2" fill="${INK}" stroke="none"/><circle cx="8" cy="-105" r="2" fill="${INK}" stroke="none"/><g transform="translate(0 -10)">${MOUTH[p.mouth || 'smile']}${(HAIR[p.hair || 'short'])(p.hc || '#2b1c14')}${p.wreath ? '<path d="M-17-108q17-14 34 0" fill="none" stroke="#6f8f4a" stroke-width="7"/>' : ''}</g></g>${p.cup === 0 ? '' : '<path d="M40-32h22q-3 11-11 11t-11-11z" fill="#cf7a3c"/>'}</g>`);
  const couch = (x, y, w, c) => G(x, y, 1, `<path d="M0 0h${w}v-22h-${w}z" fill="${c}"/><path d="M-4-22h${w + 8}v-10h-${w + 8}z" fill="#f3ecdc"/><path d="M8 0v18M${w - 8} 0v18" stroke-width="8"/><path d="M8 0v18M${w - 8} 0v18" stroke="#8a5a34" stroke-width="4"/>`);
  const column = (x, y, h, w = 30, c = '#f3ecdc') => `<g stroke="${INK}" stroke-width="2.4"><path d="M${x - w / 2} ${y}v${-h}h${w}v${h}z" fill="${c}"/><path d="M${x - w / 6} ${y}v${-h}M${x + w / 6} ${y}v${-h}" stroke-width="1.3"/><path d="M${x - w / 2 - 5} ${y - h}h${w + 10}v-9h-${w + 10}zM${x - w / 2 - 4} ${y}h${w + 8}v-7h-${w + 8}z" fill="${c}"/></g>`;
  // a temple front: x = middle, y = the ground, w = width, n = columns
  const temple = (x, y, w, h, n, c = '#f3ecdc', roof = '#cf7a3c') => { const s = 5, st = 9; let o = `<g stroke="${INK}" stroke-width="2.4">`; for (let i = 0; i < s; i++) o += `<path d="M${x - w / 2 - 34 + i * 7} ${y - i * st}h${w + 68 - i * 14}v-${st}h-${w + 68 - i * 14}z" fill="${c}"/>`; const b = y - s * st; o += `<path d="M${x - w / 2 + 14} ${b}v${-h}h${w - 28}v${h}z" fill="#6b3f2c"/><path d="M${x - 24} ${b}v${-h * .72}h48v${h * .72}z" fill="${INK}"/></g>`; for (let i = 0; i < n; i++) o += column(x - w / 2 + 14 + i * (w - 28) / (n - 1), b, h, Math.min(26, w / n / 1.7), c); return o + `<g stroke="${INK}" stroke-width="2.4"><path d="M${x - w / 2 - 14} ${b - h - 9}h${w + 28}v-20h-${w + 28}z" fill="${c}"/><path d="M${x - w / 2 - 22} ${b - h - 29}L${x} ${b - h - 29 - w * .2}L${x + w / 2 + 22} ${b - h - 29}z" fill="${roof}"/><path d="M${x - w / 2 + 12} ${b - h - 35}L${x} ${b - h - 35 - w * .145}L${x + w / 2 - 12} ${b - h - 35}z" fill="${c}"/></g>`; };
  const ox = (x, y, z = 1, f = 1, c = '#f3ecdc', rib = '#a8354a') => G(x, y, z, `<g transform="scale(${f} 1)"><path d="M-58-22v22h12v-20M-34-22v22h12v-20M22-22v22h12v-20M42-24v24h12v-26" fill="${c}"/><path d="M-66-60q0-14 24-14h84q28 0 26 28t-22 28h-94q-22-2-18-42z" fill="${c}"/><path d="M-66-60q-16 12-10 40" fill="none"/><path d="M48-80q20-20 42-10l16 18q2 14-14 16l-24 2q-20-8-20-26z" fill="${c}"/><path d="M62-88q-10-18 4-28 0 14 12 22M82-92q8-16 22-12-10 6-8 18" fill="#e0c88a"/><circle cx="82" cy="-76" r="2.6" fill="${INK}"/><circle cx="100" cy="-66" r="1.8" fill="${INK}"/><path d="M60-90l-8-20M88-96l12-20" stroke="${rib}" stroke-width="4"/><path d="M44-74q12 20 4 40" fill="none" stroke="${rib}" stroke-width="7"/></g>`);
  const altar = (x, y, z = 1, fire = 1) => G(x, y, z, `<path d="M-44 0h88v-10h-88zM-36-10h72v-44h-72zM-44-54h88v-12h-88z" fill="#e8dcc4"/>${fire ? '<path d="M-24-66q-10-24 8-40 0 14 10 16-2-24 12-36 0 18 10 26 10 14-2 34z" fill="#e8792e"/><path d="M-10-66q-4-14 6-24 2 8 8 10 6 6 0 14z" fill="#ffd84a"/>' : ''}<path d="M-26-22q26-20 52 0" fill="none" stroke="#6f8f4a" stroke-width="5"/>`);
  const smoke = (x, y, z = 1) => `<g class="dy-smoke" transform="translate(${x} ${y}) scale(${z})" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".55"><path d="M0 0q-26-30 0-60t0-60 6-54"/><path d="M20-10q-20-28 4-56t0-56"/></g>`;
  const sky = (a, b, id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><path d="M0 0h960v540H0z" fill="url(#${id})"/>`;
  const box = (x, y, w, h, c, s = 2.4) => `<path d="M${x} ${y}h${w}v${h}h-${w}z" fill="${c}" stroke="${INK}" stroke-width="${s}" stroke-linejoin="round"/>`;
  const tree = (x, y, z = 1, c = '#6f8f4a') => G(x, y, z, `<path d="M-5 0q2-30 0-50h10q-2 24 0 50z" fill="#6b4a35"/><g fill="${c}"><circle cx="-22" cy="-62" r="22"/><circle cx="22" cy="-62" r="22"/><circle cx="0" cy="-84" r="26"/></g>`);
  const pine = (x, y, z = 1) => G(x, y, z, '<path d="M-4 0v-90h8v90z" fill="#6b4a35"/><path d="M-62-86q0-34 62-36t62 36q-62 16-124 0z" fill="#4f7048"/>');
  const jar = (x, y, z = 1, c = '#cf7a3c', band = INK) => G(x, y, z, `<path d="M-10-62h20l-3 10q20 8 16 30-4 16-16 22h-14q-12-6-16-22-4-22 16-30z" fill="${c}"/><path d="M-20-30h40" stroke="${band}" stroke-width="5"/><path d="M-9-56q-16 2-12 18M9-56q16 2 12 18" fill="none"/>`);
  window.ART = { INK, G, line, fig, lie, couch, column, temple, ox, altar, smoke, sky, box, tree, pine, jar };
})();
