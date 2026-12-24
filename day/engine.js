/* A Day in Rome / A Day in Athens: the working parts, shared by both. Dec 2026.
   Words: <city>/story.js (window.DAY). Pictures: art.js (figures) and <city>/scenes.js (window.SCENES). This file holds no story.
   The player is one of four people for one day: five stops. At each stop: look (click 3 of the glowing things), do (a choice, or a mini-game), ask (a source and one question).
   All four people are in every picture, always in the same place; only the YOU arrow moves. That's the point of the game: where you stand is who you are.
   A choice moves the person's own score (0 to 5), which picks one of three endings: 0-1, 2-3, 4-5. A stop can have low: {...}, used instead when the score is 0 or 1 on arrival (the client who isn't asked to dinner).
   echo: [person, stop, choice, words] = shown if the player made that choice when they played that person. For a mini-game, choice 0 = won, 1 = lost.
   The city comes from data-city on the script tag, or from ?city= in its address (the Games page, which loads it once for each city).
   Saved on this device only (localStorage day_<city>_<email>). No server, no marking. */
(() => {
  const me = document.currentScript, CITY = me.getAttribute('data-city') || new URL(me.src).searchParams.get('city'), $ = id => document.getElementById(id);
  const KEY = () => 'day_' + CITY + '_' + ((window.SP && SP.who && SP.who()) || 'guest');
  const load = () => { try { const o = JSON.parse(localStorage.getItem(KEY())) || {}; o.runs = o.runs || {}; return o; } catch (e) { return { runs: {} }; } };
  (window.GAMES = window.GAMES || {})['day-' + CITY] = { live: () => { const n = Object.keys(load().runs).length; return n ? [{ k: 'People you have been', v: n + ' of 4' }] : []; } };
  if (me.hasAttribute('data-live')) return;   // on the Games page: only the line on the game button

  const D = window.DAY, P = window.SCENES, A = window.ART, WHO = Object.keys(D.people), MAX = 5, LOOK = 3, UP = '../../';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const paras = (s, c = '') => String(s).split('\n').filter(Boolean).map(p => `<p class="dy-tell ${c}">${esc(p)}</p>`).join('');
  const shuffle = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = $('dy-game'); let saved, R, owner = null, focus = false, timer = 0;

  const save = () => { saved.now = R; try { localStorage.setItem(KEY(), JSON.stringify(saved)); } catch (e) { } };
  const T = () => D.stops[R.at], X = () => { const x = D.day[R.who][R.at]; return R.q.low ? Object.assign({}, x, { mini: null }, x.low) : x; };
  const enter = n => { R.at = n; R.q = { ph: 'look', seen: [] }; if (D.day[R.who][n].low && R.score < 2) R.q.low = 1; };
  const start = who => { R = { who, score: D.people[who].start, picks: [], first: 0 }; enter(0); };
  const pts = n => { const was = R.score; R.score = Math.max(0, Math.min(MAX, R.score + n)); R.q.d = R.score - was; };
  const level = s => s < 2 ? 0 : s < 4 ? 1 : 2;
  const link = l => `<a href="${UP + esc(l[1])}" target="_blank">${esc(l[0])}</a>`;
  const next = t => `<button class="dy-go" data-do="next">${esc(t)}</button>`;
  const face = (who, mouth) => `<svg viewBox="-46 -140 92 144" aria-hidden="true">${P.who(who, 0, 0, 1, mouth && { mouth })}</svg>`;

  // ---------- the picture, with the YOU arrow and the glowing things
  const arrow = (x, y) => `<g class="dy-you" stroke="${A.INK}" stroke-width="3" stroke-linejoin="round"><path d="M${x - 37} ${y - 60}h74v32h-24l-13 18-13-18h-24z" fill="#ffd84a"/><text x="${x}" y="${y - 36}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="21" stroke="none" fill="${A.INK}">YOU</text></g>`;
  const at = (s, who, low) => (low && s.low) || s.at[who];
  const picture = (id, who, o = {}) => { const s = P[id]; return `<svg viewBox="0 0 960 540" role="img" aria-label="${esc(o.alt || '')}">${s.draw({ low: o.low })}${who ? arrow(...at(s, who, o.low)) : ''}</svg>`; };
  const scene = () => { const t = T(), s = P[t.id], q = R.q; return `<div class="dy-scene">${picture(t.id, R.who, { low: q.low, alt: t.name })}${q.ph === 'look' ? Object.keys(t.hot).map(k => `<button class="dy-hot${q.seen.includes(k) ? ' seen' : ''}${q.on === k ? ' on' : ''}" data-hot="${k}" style="left:${s.hot[k][0] / 9.6}%;top:${s.hot[k][1] / 5.4}%" aria-label="${esc(t.hot[k].t)}${q.seen.includes(k) ? ' (seen)' : ''}"><i></i></button>`).join('') : ''}</div>`; };
  const bar = () => { const p = D.people[R.who]; return `<div class="dy-bar"><span class="dy-me">${esc(p.name)}</span><ol class="dy-steps" aria-label="Your day">${D.stops.map((s, i) => `<li class="${i < R.at || R.end ? 'done' : i === R.at ? 'now' : ''}"${i === R.at && !R.end ? ' aria-current="step"' : ''}>${esc(s.time)}</li>`).join('')}</ol><span class="dy-score" role="img" aria-label="${esc(p.meter)}: ${R.score} out of ${MAX}">${esc(p.meter)} ${[...Array(MAX)].map((_, i) => `<i class="${i < R.score ? 'on' : ''}"></i>`).join('')}</span></div>`; };
  const moved = () => { const d = R.q.d, p = D.people[R.who]; return d ? `<p class="dy-moved ${d > 0 ? 'up' : 'down'}">${esc(p.meter)} ${d > 0 ? 'up' : 'down'} ${Math.abs(d)}</p>` : ''; };

  // ---------- the two mini-games. aim: stop the marker in the gold. spot: find the odd one out.
  const MINI = {
    aim: { html: m => `<div class="dy-aim" aria-hidden="true"><span class="gold" style="left:${m.z}%;width:20%"></span><span class="hand" id="dy-hand"></span></div><p><button class="dy-go" data-do="stop">${esc(m.b)}</button></p><p class="dy-small">Press the button (or the space bar) when the marker is in the gold. You get three goes.${still ? ' It moves slowly because your computer asks for less movement.' : ''}</p>`,
      run: () => { const h = $('dy-hand'); if (!h) return; const t0 = performance.now(), len = still ? 5200 : 2300; const f = t => { if (!document.contains(h)) return; const k = ((t - t0) % len) / len, p = k < .5 ? k * 2 : 2 - k * 2; h.style.left = p * 100 + '%'; h.dataset.p = p * 100; timer = requestAnimationFrame(f); }; cancelAnimationFrame(timer); timer = requestAnimationFrame(f); } },
    spot: { html: (m, q) => { const g = P.spots[m.g]; if (q.odd == null) q.odd = Math.floor(Math.random() * g.n); return `<div class="dy-spot" style="grid-template-columns:repeat(${g.cols},1fr);${g.wide ? 'max-width:' + g.wide + 'px' : ''}">${[...Array(g.n)].map((_, i) => `<button data-spot="${i}" ${(q.wrong || []).includes(i) ? 'disabled' : ''} aria-label="${esc(m.each)} ${i + 1}${i === q.odd ? ', ' + esc(m.odd) : ''}"><svg viewBox="0 0 60 60" aria-hidden="true">${g.item(i, i === q.odd)}</svg></button>`).join('')}</div><p class="dy-small">You get three goes.</p>`; } }
  };
  const finish = won => { const q = R.q; q.done = 1; R.picks[R.at] = won ? 0 : 1; q.said = X().mini[won ? 'win' : 'lose'] + (X().mini.then ? '\n' + X().mini.then : ''); pts(won ? 1 : 0); };

  // ---------- the three parts of a stop
  const heard = x => (x.echo || []).filter(e => { const r = saved.runs[e[0]]; return r && r.picks && r.picks[e[1]] === e[2]; }).map(e => `<p class="dy-echo">${esc(e[3])}</p>`).join('');
  const PH = {
    look: () => { const t = T(), x = X(), q = R.q, n = q.seen.length, h = q.on && t.hot[q.on]; const enough = n >= LOOK;
      return `<p class="dy-time">${esc(t.time)}</p><h2 tabindex="-1">${esc(h ? h.t : t.name)}</h2>` + (h ? paras((h.per && h.per[R.who]) || h.d) : paras(x.say) + heard(x)) +
        `<p class="dy-small dy-count">${enough ? n < Object.keys(t.hot).length ? 'You can go on now, or keep looking.' : 'You’ve seen everything.' : `Click the glowing things in the picture. ${n ? `${LOOK - n} more to go.` : `Find ${LOOK}.`}`}</p>` + (enough ? `<p>${next('Go on')}</p>` : ''); },
    do: () => { const x = X(), q = R.q, m = x.mini; if (q.done) return `<h2 tabindex="-1">${esc(m ? T().name : x.do[R.picks[R.at]][0])}</h2><div aria-live="polite">${paras(q.said)}${moved()}</div><p>${next('Go on')}</p>`;
      if (m) return `<h2 tabindex="-1">${esc(m.h)}</h2>${paras(m.ask)}${q.say ? `<p class="dy-hint" aria-live="polite">${esc(q.say)}</p>` : ''}${MINI[m.k].html(m, q)}`;
      return `<h2 tabindex="-1">${esc(x.h || 'What do you do?')}</h2>${paras(x.ask)}<div class="dy-btns">${x.do.map((c, i) => `<button data-pick="${i}">${esc(c[0])}</button>`).join('')}</div>`; },
    ask: () => { const x = X(), q = R.q, last = R.at === D.stops.length - 1; q.o = q.o || shuffle(x.o.map((_, i) => i));
      return `<h2 tabindex="-1">Somebody wrote it down</h2><blockquote class="dy-quote">“${esc(x.src[0]).split(' / ').join('<br>')}”<small>${esc(x.src[1])}. Read more: ${link(x.src[2])}.</small></blockquote>` +
        (q.right ? `<p class="dy-yes" aria-live="polite"><b>${esc(x.o[0])}.</b> ${esc(x.yes)}</p><p>${next(last ? 'How did your day go?' : 'Next: ' + D.stops[R.at + 1].name)}</p>`
          : `<p><b>${esc(x.q)}</b></p>${q.no ? `<p class="dy-hint" aria-live="polite">${esc(x.hint)}</p>` : ''}<div class="dy-btns">${q.o.map(i => `<button data-ans="${i}" ${(q.no || []).includes(i) ? 'disabled' : ''}>${esc(x.o[i])}</button>`).join('')}</div>`); }
  };

  // ---------- the front page and the end of a day
  const table = () => `<div class="dy-tablebox"><table class="dy-table"><thead><tr><th scope="col">The same day</th>${WHO.map(w => `<th scope="col">${face(w)}${esc(D.people[w].name)}</th>`).join('')}</tr></thead><tbody>${D.stops.map((s, i) => `<tr><th scope="row">${esc(s.name)}<small>${esc(s.time)}</small></th>${WHO.map(w => { const r = saved.runs[w], x = D.day[w][i]; return `<td${r ? '' : ' class="no"'}>${r ? esc(r.low && r.low[i] ? x.low.where : x.where) : '?'}</td>`; }).join('')}</tr>`).join('')}<tr class="last"><th scope="row">In the end</th>${WHO.map(w => { const r = saved.runs[w]; return `<td${r ? '' : ' class="no"'}>${r ? esc(D.ends[w][level(r.score)][0]) : '?'}</td>`; }).join('')}</tr></tbody></table></div>`;
  const cards = () => `<div class="dy-cards">${WHO.map(w => { const p = D.people[w], r = saved.runs[w]; return `<button class="dy-card${r ? ' done' : ''}" data-who="${w}">${face(w)}<span><b>${esc(p.name)}</b><em>${esc(p.who)}</em><span>${esc(p.want)}</span>${r ? `<i>✓ ${esc(D.ends[w][level(r.score)][0])}</i>` : ''}</span></button>`; }).join('')}</div>`;
  const extra = () => { const n = Object.keys(saved.runs).length; if (!n) return ''; return `<section class="dy-box"><h2>Four people, one day</h2><p>${n < 4 ? `You’ve been ${n} of the four. Play the others to fill in the rest.` : 'You’ve been all four of them. Read across a row: they’re all in the same place, and it isn’t the same place at all.'}</p>${table()}</section>` + (n === 4 ? `<section class="dy-box"><h2>Things to argue about</h2><ul class="dy-the">${D.argue.map(a => `<li>${esc(a[0])} <span class="dy-small">(${link(a[1])})</span></li>`).join('')}</ul></section>` : ''); };
  const made = () => `<details class="dy-box dy-made"><summary>What’s real, and what’s made up?</summary>${D.made.map(m => `<p>${esc(m)}</p>`).join('')}</details>`;
  function front() {
    const go = saved.now && !saved.now.end;
    return `<section class="dy-front"><div class="dy-scene dy-title">${picture(D.stops[1].id, null, { alt: '' })}</div><div><h2 tabindex="-1">${esc(D.open[0])}</h2>${paras(D.open[1])}${go ? `<p><button class="dy-go" data-do="resume">Carry on as ${esc(D.people[saved.now.who].name)}</button></p>` : ''}</div></section><h2 class="dy-pickh">${go ? 'Or start again as somebody' : 'Who do you want to be?'}</h2>${cards()}${extra()}${made()}`;
  }
  function ending() {
    const e = D.ends[R.who][level(R.score)], left = WHO.filter(w => !saved.runs[w]);
    return bar() + `<section class="dy-panel wide"><div class="dy-endgrid"><div class="dy-endface">${face(R.who, ['sad', 'flat', 'smile'][level(R.score)])}</div><div><p class="dy-time">The end of the day</p><h2 tabindex="-1">${esc(e[0])}</h2>${paras(e[1])}<p class="dy-small">${R.first} of 5 questions right the first time.</p>
      <p>${left.length ? `<button class="dy-go" data-who="${left[0]}">Now be ${esc(D.people[left[0]].name)}</button> ` : ''}<button class="dy-alt" data-do="home">Everybody else</button> <button class="dy-alt" data-who="${R.who}">Have the same day again</button></p></div></div></section>${extra()}`;
  }

  function paint() {
    cancelAnimationFrame(timer);
    if (!R || R.home) root.innerHTML = front(); else if (R.end) root.innerHTML = ending();
    else root.innerHTML = bar() + `<div class="dy-grid">${scene()}<section class="dy-panel">${PH[R.q.ph]()}</section></div>`;
    if (focus) { const on = R && !R.home && !R.end && R.q.ph === 'look' && R.q.on && root.querySelector(`[data-hot="${R.q.on}"]`), h = root.querySelector('h2'); (on || h).focus({ preventScroll: true }); if (!on && root.getBoundingClientRect().top < 0) root.scrollIntoView(); }
    if (R && !R.home && !R.end && R.q.ph === 'do' && !R.q.done && X().mini && X().mini.k === 'aim') MINI.aim.run();
  }
  const act = fn => { fn(); save(); focus = true; paint(); };
  function on() {
    const q = R.q;
    if (q.ph === 'look') { if (q.seen.length < LOOK) return; q.ph = 'do'; } else if (q.ph === 'do') { if (!q.done) return; q.ph = 'ask'; }
    else if (q.right) { if (q.low) (R.low = R.low || {})[R.at] = 1; if (R.at < D.stops.length - 1) return enter(R.at + 1); R.end = 1; saved.runs[R.who] = { score: R.score, picks: R.picks, first: R.first, low: R.low }; }
  }
  const stopHand = () => { const h = $('dy-hand'), q = R.q, m = X().mini; if (!h || q.done) return; const p = +h.dataset.p; q.go = (q.go || 0) + 1; if (p >= m.z - 1 && p <= m.z + 21) return finish(true); if (q.go >= 3) return finish(false); q.say = `${m.miss} ${3 - q.go === 1 ? 'One more go.' : 'Two more goes.'}`; };
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
    if (d.who) return act(() => start(d.who)); if (!R) return;
    if (d.do === 'home') return act(() => { R.home = 1; }); if (d.do === 'resume') return act(() => { R.home = 0; });
    if (R.home || R.end) return; const q = R.q, x = X();
    if (d.do === 'next') return act(on); if (d.do === 'stop') return act(stopHand);
    if (d.hot && q.ph === 'look') return act(() => { q.on = d.hot; if (!q.seen.includes(d.hot)) q.seen.push(d.hot); });
    if (d.pick && q.ph === 'do' && !q.done && !x.mini) return act(() => { const c = x.do[+d.pick]; R.picks[R.at] = +d.pick; q.done = 1; q.said = c[1]; pts(c[2]); });
    if (d.spot && q.ph === 'do' && !q.done) return act(() => { const i = +d.spot; if (i === q.odd) return finish(true); (q.wrong = q.wrong || []).push(i); if (q.wrong.length >= 3) return finish(false); q.say = `${x.mini.miss} ${q.wrong.length === 2 ? 'One more go.' : 'Two more goes.'}`; });
    if (d.ans && q.ph === 'ask' && !q.right) return act(() => { const i = +d.ans; if (i) { (q.no = q.no || []).push(i); return; } q.right = 1; if (!q.no) R.first++; });
  });
  document.addEventListener('keydown', e => { if (e.key !== ' ' || e.repeat || !$('dy-hand') || (e.target.closest && e.target.closest('button,a,input,summary'))) return; e.preventDefault(); act(stopHand); });

  function open() { owner = KEY(); saved = load(); R = saved.now && D.people[saved.now.who] ? saved.now : null; if (R && (R.end || !R.q)) R.home = 1; focus = false; paint(); }
  open();
  if (window.SP && SP.ready) SP.ready.push(() => { if (KEY() !== owner) open(); });   // signed in as someone else
  window.DAYGAME = { state: () => R, saved: () => saved, level };   // for the test
})();
