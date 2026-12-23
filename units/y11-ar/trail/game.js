/* Argonautika (Year 11): "The Argonaut Trail", a click-only game in group chats, one stop per booklet section. Dec 2026.
   All the words are in story.js (read its first lines before changing them). This file draws the trail, the phone and the bars, and saves.
   Each stop: its steps (read the chat, pick a reply), then rate the host if there is one, then what really happens in the poem.
   Medea's Heart (h) takes over from the three bars at the stops marked heart: 1. It is a tug of war, -6 family to 6 Jason.
   Address: trail/ carries on where the student was; trail/#2.3 opens the stop for section 2.3 (the buttons on the booklet pages).
   Playing a finished stop again doesn't change the bars. Saved on this device only. No server, no marking. */
(() => {
  const $ = id => document.getElementById(id), me = document.currentScript;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KEY = () => 'at_' + ((window.SP && SP.who && SP.who()) || 'guest');
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY())) || {}; } catch (e) { return {}; } };

  (window.GAMES = window.GAMES || {})['y11-ar'] = { live: () => { const s = load(); return [
    { k: 'Stops finished', v: (s.done || []).length + ' of 21' }, { k: 'Times the Muse said no', v: s.no || 0 }]; } };
  if (me && me.hasAttribute('data-live')) return;   // on the year page: only the lines on the game button

  const { CREW, STOPS, WHO } = window.TRAIL, SEATS = 4, PART2 = STOPS.findIndex(s => s.b === 3), PAGE = s => '../' + s.n.replace('.', '-') + '/';
  const LOST = { Herakles: '1.6', Idmon: '2.3', Tiphys: '2.3', Mopsos: '4.5' };   // when the poem loses them
  const START = { c: 7, g: 5, k: 3, h: 0 }, MAX = 10, HEART = 6;
  const WHY = { good: 'Good xenia', bad: 'Bad xenia', ours: 'Our fault' };

  document.head.insertAdjacentHTML('beforeend', `<style>
  .at-wrap{max-width:1060px;margin:0 auto;padding:10px max(3vw,14px) 50px}.at-wrap h1{font-size:clamp(24px,3vw,32px);margin:0 0 8px}
  .at-card{background:#fffaf2;border:2px solid #d9c9b0;border-radius:14px;padding:16px 20px;margin:0 0 16px}.at-card h2{font:28px/1.15 Georgia,serif;margin:0 0 8px;outline:0}.at-card p{margin:0 0 12px}
  .at-map{display:block;width:100%;height:auto;border-radius:14px 14px 0 0;background:#27515f}.at-map a{cursor:pointer}
  .at-bars{display:flex;flex-wrap:wrap;align-items:center;gap:6px 26px;background:#140e0b;color:#f3ecdc;padding:9px 18px;font-size:16px}
  .at-bars .b{display:flex;align-items:center;gap:8px}.at-bars i{display:inline-block;width:13px;height:15px;border-radius:3px;background:#4a3a30;margin-right:2px}.at-bars i.on{background:#e08a4c}
  .at-heart{flex:1;display:flex;align-items:center;gap:12px;min-width:260px}.at-heart>span{flex:1;height:14px;border-radius:9px;background:linear-gradient(90deg,#6f9db0,#4a3a30 50%,#c8553d);position:relative}.at-heart em{position:absolute;top:-8px;margin-left:-15px;font:26px/30px Arial;transition:left .5s}
  .at-map~.at-card.main{border-radius:0 0 14px 14px;border-top:0;padding:16px}
  .at-two{display:grid;grid-template-columns:minmax(300px,380px) 1fr;gap:24px;align-items:start}
  .at-phone{background:#140e0b;border-radius:28px;padding:10px 9px 14px}.at-phone>header{color:#f3ecdc;display:flex;justify-content:space-between;gap:8px;padding:3px 13px 8px;font-size:14px}.at-phone>header b{font-size:16px}
  .at-chat{background:#f3ecdc;border-radius:16px;height:424px;overflow-y:auto;padding:12px 10px;display:flex;flex-direction:column;gap:7px;font-size:16px;line-height:1.3}.at-chat>:first-child{margin-top:auto}
  .at-m{max-width:84%;align-self:flex-start;background:#fff;border-radius:15px 15px 15px 4px;padding:7px 12px;overflow-wrap:anywhere}.at-m small{display:block;font-weight:700;font-size:13px}.at-m.me{align-self:flex-end;background:#cf7a3c;color:#140e0b;border-radius:15px 15px 4px 15px}
  .at-sys{align-self:center;text-align:center;color:#5a4636;font-size:14px;max-width:92%}.at-sys.do{font-style:italic;color:#140e0b}
  .at-new{animation:at-in .3s both}@keyframes at-in{from{opacity:0;transform:translateY(8px)}}@media(prefers-reduced-motion:reduce){.at-new{animation:none}}
  .at-tell{font:20px/1.45 Georgia,serif}
  .at-btns{display:grid;gap:10px}.at-btns button,.at-crew button,.at-why button{font:700 18px/1.3 Arial,sans-serif;text-align:left;padding:13px 16px;min-height:52px;border-radius:12px;border:2px solid #140e0b;background:#fff;color:#140e0b;cursor:pointer}
  .at-moved .at-btns button:hover,.at-crew button:hover,.at-moved .at-why button:hover{background:#f3ecdc;border-color:#cf7a3c}.at-btns button.no{opacity:.55;text-decoration:line-through}
  .at-crew{display:grid;grid-template-columns:repeat(auto-fill,minmax(225px,1fr));gap:10px;margin-bottom:12px}.at-crew button span{display:block;font-weight:400;font-size:15px;color:#5a4636}.at-crew button[aria-pressed=true]{background:#f7dcc3;border-color:#cf7a3c;box-shadow:inset 0 0 0 2px #cf7a3c}
  .at-go{display:inline-block;font:700 20px Arial,sans-serif;background:#cf7a3c;color:#140e0b;border:0;border-radius:999px;padding:13px 30px;cursor:pointer;margin:4px 8px 4px 0}.at-go:hover{background:#e08a4c}.at-go[disabled]{opacity:.45;cursor:default}.at-go.alt{background:#fff;border:2px solid #140e0b;font-size:17px;padding:12px 22px}.at-go.alt:hover{background:#f3ecdc}
  .at-wrap button:focus-visible{outline:3px solid #140e0b;outline-offset:2px}
  .at-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.at-chips span{background:#f3ecdc;border-radius:999px;padding:5px 13px;font-size:16px;font-weight:700}
  .at-stars{display:flex;gap:4px;margin:0 0 12px}.at-stars button{font:44px/1 Arial;background:none;border:0;color:#cbb99c;cursor:pointer;padding:0 3px}.at-stars button.on{color:#cf7a3c}
  .at-why{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:12px}
  .at-review{background:#fff;border:2px solid #d9c9b0;border-radius:12px;padding:12px 16px;margin:0 0 12px}.at-review b.s{color:#cf7a3c;font-size:22px;letter-spacing:2px}.at-review p{margin:4px 0 0;font:18px/1.4 Georgia,serif}
  .at-real{background:#f3ecdc;border-left:5px solid #cf7a3c;border-radius:10px;padding:14px 18px;font-size:18px;line-height:1.45;margin:0 0 12px}.at-real h3{margin:0 0 6px;font-size:17px}.at-real blockquote{margin:10px 0;padding:0;font:19px/1.4 Georgia,serif;font-style:italic}.at-real small{color:#5a4636;font-size:15px}.at-val{font-weight:700;color:#8a3d18}
  .at-small{font-size:15px;color:#5a4636}.at-link{background:none;border:0;padding:0;font:15px Arial,sans-serif;text-align:left;color:#8a3d18;text-decoration:underline;cursor:pointer}
  .at-tab{width:100%;border-collapse:collapse;font-size:16px;margin:0 0 12px}.at-tab th,.at-tab td{text-align:left;vertical-align:top;padding:8px 10px;border-bottom:1px solid #d9c9b0}.at-tab td:last-child i{font-family:Georgia,serif}
  @media(max-width:760px){.at-two{grid-template-columns:1fr;gap:14px}.at-chat{height:auto;max-height:340px}}
  @media print{header.top,.at-back,.at-wrap>h1,.at-map,.at-bars,.at-card:not(.at-log),.noprint{display:none!important}body,.at-log{background:#fff!important;border:0}.at-tab{font-size:13px}.at-tab tr{break-inside:avoid}}
  </style>`);

  // ---------- S: at = stop, step, now = {i: reply chosen, r: the result} , tried = replies the Muse refused, rate = {s, w}, scr = which screen
  // scr: open, crew, step, rate, real, end1, end2. bars: c g k h. done = finished stops. stars = {stop: [stars, reason]}
  let S, fresh = false, owner = null;
  const blank = () => ({ at: 0, scr: 'open', step: 0, now: null, tried: [], crew: [], bars: Object.assign({}, START), done: [], stars: {}, no: 0 });
  const save = () => { try { localStorage.setItem(KEY(), JSON.stringify(S)); } catch (e) {} };
  const stop = () => STOPS[S.at], step = () => stop().steps[S.step];
  const lost = n => LOST[n] && S.at > STOPS.findIndex(s => s.n === LOST[n]);
  const near = n => S.crew.includes(n) && !lost(n);
  const val = x => typeof x === 'function' ? x(near) : x;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  function goStop(i) { S.at = i; S.step = 0; S.now = null; S.tried = []; S.rate = null; S.scr = S.crew.length ? 'step' : 'crew'; }

  function reply(i) {
    const r = val(step().o[i][1]);
    S.now = { i, r };
    if (r.dead) { S.no++; S.tried.push(i); return; }
    if (S.done.includes(stop().n)) return;
    const d = r.d || {}, was = Object.assign({}, S.bars);
    for (const k in d) S.bars[k] = k === 'h' ? clamp(S.bars.h + d.h, -HEART, HEART) : clamp(S.bars[k] + d[k], 1, MAX);
    S.now.d = {}; for (const k in d) if (S.bars[k] !== was[k]) S.now.d[k] = S.bars[k] - was[k];
  }

  function next() {
    if (S.scr === 'step') {
      if (S.now.r.dead) { S.now = null; return; }
      S.now = null; S.tried = [];
      if (S.step < stop().steps.length - 1) { S.step++; return; }
      if (stop().host) { S.scr = 'rate'; S.rate = { s: 0, w: null }; } else S.scr = 'real';
    } else if (S.scr === 'rate') { S.stars[stop().n] = [S.rate.s, S.rate.w]; S.scr = 'real'; }
    else if (S.scr === 'real') {
      if (!S.done.includes(stop().n)) S.done.push(stop().n);
      if (S.at === PART2 - 1) S.scr = 'end1'; else if (S.at === STOPS.length - 1) S.scr = 'end2'; else goStop(S.at + 1);
    } else if (S.scr === 'end1') goStop(PART2);
  }

  // ---------- drawing
  const W = 1000, px = i => 34 + i * (W - 68) / (STOPS.length - 1), py = i => 58 + 11 * Math.sin(i * 1.15);
  function map() {
    const path = STOPS.map((_, i) => (i ? 'L' : 'M') + px(i).toFixed(0) + ' ' + py(i).toFixed(0)).join(''), x = px(S.at), y = py(S.at) - 13;
    return `<svg class="at-map" viewBox="0 0 ${W} 92" role="img" aria-label="The trail. You are at stop ${S.at + 1} of ${STOPS.length}: ${esc(stop().t)}">
      <g fill="none" stroke="#3a6b7a" stroke-width="2">${[16, 40, 84].map((h, r) => `<path d="M0 ${h}${Array.from({ length: 26 }, (_, i) => `q10 ${i % 2 ? 5 : -5} 20 0t20 0`).join('')}"/>`).join('')}</g>
      <path d="${path}" fill="none" stroke="#f3ecdc" stroke-width="2.5" stroke-dasharray="5 6"/>
      ${STOPS.map((s, i) => `<circle cx="${px(i)}" cy="${py(i)}" r="7" fill="${S.done.includes(s.n) ? '#cf7a3c' : '#f3ecdc'}" stroke="#140e0b" stroke-width="2"/><text x="${px(i)}" y="${py(i) + 21}" text-anchor="middle" font-family="Arial" font-size="12" font-weight="700" fill="#f3ecdc">${s.n}</text>`).join('')}
      <g transform="translate(${x} ${y})" stroke="#140e0b" stroke-width="1.8" stroke-linejoin="round"><path fill="#fffaf2" d="M-13 -9Q0 -4 13 -9V-27Q0 -23 -13 -27Z"/><path d="M0 -30V2" fill="none"/><path fill="#cf7a3c" d="M-23 -5Q-19 10 0 10T24 -10Q17 -3 11 -2H-15Q-20 -2 -23 -5Z"/><circle cx="17" cy="1" r="2" fill="#140e0b"/></g></svg>`;
  }
  const bar = (k, name) => `<span class="b" role="img" aria-label="${name}: ${S.bars[k]} out of ${MAX}">${name} <span>${Array.from({ length: MAX }, (_, i) => `<i class="${i < S.bars[k] ? 'on' : ''}"></i>`).join('')}</span></span>`;
  const bars = () => `<div class="at-bars">${stop().heart ? `<span class="at-heart" role="img" aria-label="Medea’s heart, between her family and Jason"><b>Family</b><span><em style="left:${50 + S.bars.h * 48 / HEART}%">❤️</em></span><b>Jason</b></span>` : bar('c', 'Crew') + bar('g', 'Gods') + bar('k', 'Glory')}</div>`;

  const COL = ['#8a3d18', '#2f5f8a', '#3f6b2a', '#6b3f7a', '#8a5a00', '#1f6b66', '#a3324a'];
  const col = n => COL[[...n].reduce((a, c) => a + c.charCodeAt(0), 0) % COL.length];
  const msg = ([w, t], isNew) => { const n = isNew ? ' at-new' : ''; return w === 'sys' || w === 'do' ? `<div class="at-sys ${w}${n}">${esc(t)}</div>` : `<div class="at-m ${w === 'me' ? 'me' : ''}${n}">${w === 'me' ? '' : `<small style="color:${col(w)}">${esc(w)}</small>`}${esc(t)}</div>`; };
  function phone() {
    const p = step(), w = S.now; let h = val(p.ms).map(m => msg(m)).join('');
    if (w) { const l = p.o[w.i][0], said = /^“(.*)”$/.exec(l); h += msg(said ? ['me', said[1]] : ['do', 'You: ' + l.charAt(0).toLowerCase() + l.slice(1)], 1) + (w.r.ms || []).map(m => msg(m, 1)).join(''); }
    return `<div class="at-phone"><header><b>${esc(p.chat)}</b><span>${esc(p.on)}’s phone</span></header><div class="at-chat" tabindex="0" aria-label="Messages">${h}</div></div>`;
  }
  const NAMES = { c: 'Crew', g: 'Gods', k: 'Glory' };
  const chips = d => { const l = Object.keys(d || {}).filter(k => d[k]).map(k => k === 'h' ? (d.h > 0 ? 'Your heart: towards Jason' : 'Your heart: towards your family') : `${NAMES[k]} ${d[k] > 0 ? '+' : '−'}${Math.abs(d[k])}`); return l.length ? `<div class="at-chips">${l.map(x => `<span>${x}</span>`).join('')}</div>` : ''; };
  const starRow = n => '★'.repeat(n) + '☆'.repeat(5 - n);
  const count = () => `Stop ${stop().n}: ${stop().t}`;

  const real = s => `<div class="at-real"><h3>What really happens in the poem</h3>${esc(s.real.x)}${s.real.q.map(q => `<blockquote>“${esc(q)}”</blockquote>`).join('')}<p class="at-val">${esc(s.real.v)}</p>${s.real.more ? `<small>Also in the poem, but not in your booklet: ${esc(s.real.more)}</small><br>` : ''}<small>Apollonius, <i>Argonautika</i>, Book ${s.b} · <a href="${PAGE(s)}" target="_blank">Read section ${s.n}</a></small></div>`;

  function log() {
    const l = STOPS.filter(s => S.done.includes(s.n)); if (!l.length) return '';
    return `<section class="at-card at-log"><h2>Your ship’s log</h2><p class="noprint">Every stop you have finished, for revision. <button class="at-go alt" data-do="print">Print it</button></p>
      <table class="at-tab"><tr><th>Stop</th><th>Values</th><th>A quote to learn</th></tr>${l.map(s => `<tr><td><button class="at-link" data-stop="${STOPS.indexOf(s)}">${s.n} ${esc(s.t)}</button></td><td>${esc(s.real.v)}</td><td><i>“${esc(s.real.q[0])}”</i></td></tr>`).join('')}</table>
      ${Object.keys(S.stars).length ? `<h2>Your reviews</h2><table class="at-tab"><tr><th>Host</th><th>Your stars</th><th>You said</th><th>Your booklet says</th></tr>${STOPS.filter(s => S.stars[s.n] && s.host).map(s => `<tr><td>${esc(s.host.name)} (${s.n})</td><td>${starRow(S.stars[s.n][0])}</td><td>${WHY[S.stars[s.n][1]]}</td><td>${s.host.says}</td></tr>`).join('')}</table>` : ''}
      <p class="noprint"><button class="at-link" data-do="wipe">Start again from the beginning</button></p></section>`;
  }

  // How the voyage went. Only a joke about the three bars: the story ends the way the poem does.
  const verdict = () => { const b = S.bars, l = [];
    l.push(b.c >= 8 ? 'Nearly all of the seats are full, and everybody is still talking to each other.' : b.c >= 5 ? 'There are some empty seats on the ship. You know the name of everyone who sat in them.' : 'There is a lot of leg room on this ship now.');
    l.push(b.g >= 7 ? 'The gods like you. Apollo has saved your number.' : b.g >= 4 ? 'The gods don’t mind you. That is the most you can hope for.' : 'The gods have asked you not to contact them for a while.');
    l.push(b.k >= 8 ? 'People will be singing about you for thousands of years.' : b.k >= 5 ? 'People will sing about you. They will leave out some bits.' : 'People will sing about you, but mostly they will sing about Medea.');
    return l; };
  const said = () => S.no ? `The Muse said no to you <b>${S.no}</b> ${S.no === 1 ? 'time' : 'times'}.` : 'The Muse never once had to say no to you.';

  function screen() {
    const s = stop(), w = S.now;
    if (S.scr === 'open') return `<section class="at-card"><h2 tabindex="-1">You are Jason. This is your phone.</h2><p class="at-tell">Sail the whole poem, one stop for each section of your booklet. Read the chat, pick a reply, and rate your hosts. Try to get home with your crew, the gods and your glory.</p><p class="at-tell">Halfway through, somebody else picks up the phone.</p><p>If you try something that can’t happen, the Muse says no and you have another go. It saves as you play.</p><button class="at-go" data-do="part1">Part 1: Books 1 and 2</button><button class="at-go alt" data-do="part2">Part 2: Books 3 and 4</button></section>`;
    if (S.scr === 'crew') return `<section class="at-card"><h2 tabindex="-1">Who sits next to you?</h2><p>About fifty heroes are coming, and ${S.at < PART2 ? 'they are all on the ship' : 'these are some of the ones who are left'}. Pick <b>four</b> to sit near you. When you need somebody in a hurry, it helps if they aren’t at the back.</p><div class="at-crew">${CREW.filter(c => !lost(c[0])).map(c => `<button data-crew="${esc(c[0])}" aria-pressed="${S.crew0.includes(c[0])}">${esc(c[0])}<span>${esc(c[1])}</span></button>`).join('')}</div><button class="at-go" data-do="sail"${S.crew0.length === SEATS ? '' : ' disabled'}>${S.crew0.length === SEATS ? 'Sail' : 'Pick ' + (SEATS - S.crew0.length) + ' more'}</button></section>`;
    if (S.scr === 'end1') return `${map()}${bars()}<section class="at-card main"><h2 tabindex="-1">You have reached Colchis</h2><p class="at-tell">That is the end of Books 1 and 2. ${said()}</p>${verdict().slice(0, 2).map(x => `<p class="at-tell">${x}</p>`).join('')}<p class="at-tell">The fleece is here. So is King Aietes. Jason has no idea what to do next. Somebody else is going to have to help.</p><button class="at-go" data-do="next">Part 2: Books 3 and 4</button></section>${log()}`;
    if (S.scr === 'end2') return `${map()}${bars()}<section class="at-card main"><h2 tabindex="-1">You are home</h2>${verdict().map(x => `<p class="at-tell">${x}</p>`).join('')}<p>${said()}</p><h2>So who did all that?</h2><table class="at-tab"><tr><th>The problem</th><th>Who dealt with it</th></tr>${WHO.map(r => `<tr><td>${esc(r[0])}</td><td><b>${esc(r[1])}</b></td></tr>`).join('')}</table><p class="at-tell">Is Jason a bad hero, or a new kind of hero? You can argue it either way in the exam.</p></section>${log()}`;
    let body;
    if (S.scr === 'real') body = `<p class="at-small"><b>${esc(count())}</b></p>${real(s)}<button class="at-go" data-do="next">${S.at === STOPS.length - 1 || S.at === PART2 - 1 ? 'Finish' : 'Sail on'}</button>`;
    else if (S.scr === 'rate') { const r = S.rate, h = s.host;
      body = `<p class="at-small"><b>${esc(count())}</b></p><h2 tabindex="-1">Rate your host: ${esc(h.name)}</h2>${h.ask ? `<p>${esc(h.ask)}</p>` : ''}` + (r.w
        ? `<div class="at-review"><b class="s">${starRow(r.s)}</b> <b>${WHY[r.w]}</b></div>${h.review ? `<div class="at-review"><b>${h.ask ? 'Argos’ review' : 'Jason’s review'}</b><p>${esc(h.review)}</p></div>` : ''}<p class="at-tell">${esc(h[r.w])}</p><button class="at-go" data-do="next">Next</button>`
        : `<div class="at-stars" role="group" aria-label="Stars">${[1, 2, 3, 4, 5].map(i => `<button data-star="${i}" class="${i <= r.s ? 'on' : ''}" aria-label="${i} ${i === 1 ? 'star' : 'stars'}">★</button>`).join('')}</div>${r.s ? `<p><b>Why?</b></p><div class="at-why">${Object.keys(WHY).map(k => `<button data-why="${k}">${WHY[k]}</button>`).join('')}</div>` : '<p>Pick your stars.</p>'}`); }
    else body = `<div class="at-two">${phone()}<div><p class="at-small"><b>${esc(count())}</b> · ${S.step + 1} of ${s.steps.length}</p>` + (w
        ? `<h2 tabindex="-1">${esc(w.r.t)}</h2><p class="at-tell">${esc(w.r.x)}</p>${w.r.dead ? '<p><b>The Muse says no. That isn’t how the poem goes.</b></p>' : chips(w.d)}<button class="at-go" data-do="next">${w.r.dead ? 'Try again' : 'Next'}</button>`
        : `<p class="at-tell" tabindex="-1" id="at-ask">${esc(step().ask)}</p><div class="at-btns">${step().o.map((o, i) => `<button data-a="${i}"${S.tried.includes(i) ? ' class="no" disabled' : ''}>${esc(o[0])}</button>`).join('')}</div>`) + '</div></div>';
    return map() + bars() + `<section class="at-card main">${body}</section>` + (S.done.length && S.scr !== 'step' ? log() : '');
  }
  function paint() {
    if (!S.crew0) S.crew0 = S.crew.slice();
    const el = $('at-game'); el.classList.remove('at-moved'); el.innerHTML = screen();
    const c = el.querySelector('.at-chat'); if (c) c.scrollTop = c.scrollHeight;
    if (fresh) { const f = el.querySelector('h2,#at-ask'); if (f) f.focus({ preventScroll: true }); if (el.getBoundingClientRect().top < 0) el.scrollIntoView(); }
  }

  // No reply may look different before a click, so the hover colour only comes on once the mouse has really moved.
  let mx = null, my = null;
  document.addEventListener('mousemove', e => { if (mx !== null && (e.clientX !== mx || e.clientY !== my)) $('at-game').classList.add('at-moved'); mx = e.clientX; my = e.clientY; });

  $('at-game').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const d = b.dataset; let keep = false;
    if (d.a != null) { if (S.scr !== 'step' || S.now) return; reply(+d.a); }
    else if (d.crew) { const i = S.crew0.indexOf(d.crew); if (i >= 0) S.crew0.splice(i, 1); else if (S.crew0.length < SEATS) S.crew0.push(d.crew); keep = d.crew; }
    else if (d.star) { S.rate.s = +d.star; keep = true; }
    else if (d.why) S.rate.w = d.why;
    else if (d.stop) goStop(+d.stop);
    else if (d.do === 'next') next();
    else if (d.do === 'sail') { S.crew = S.crew0.slice(); S.scr = 'step'; }
    else if (d.do === 'part1') goStop(0);
    else if (d.do === 'part2') goStop(PART2);
    else if (d.do === 'print') { window.print(); return; }
    else if (d.do === 'wipe') { if (b.dataset.sure) S = blank(); else { b.dataset.sure = 1; b.textContent = 'This clears your stops, your reviews and your log. Click again to start again'; return; } }
    else return;
    save(); fresh = !keep; paint();
    if (keep) { const f = [...$('at-game').querySelectorAll('button')].find(x => d.crew ? x.dataset.crew === d.crew : x.dataset.star === d.star); if (f) f.focus(); }
  });

  function open() {
    owner = KEY(); const s = load(); S = s.scr && STOPS[s.at] && (s.scr !== 'step' || STOPS[s.at].steps[s.step]) ? Object.assign(blank(), s) : blank();
    const h = decodeURIComponent(location.hash.slice(1)), i = STOPS.findIndex(x => x.n === h);
    if (i >= 0 && (i !== S.at || S.scr === 'open' || /^end/.test(S.scr))) goStop(i);   // from a booklet page; already at that stop: carry on
    fresh = false; paint();
  }
  open();
  addEventListener('hashchange', open);
  if (window.SP && SP.ready) SP.ready.push(() => { if (KEY() !== owner) open(); });   // signed in as someone else
  window.AT = { state: () => S, near, LOST };   // for the test
})();
