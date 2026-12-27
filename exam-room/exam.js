/* The exam room: a timed past paper, essay plans and a quote bank for each externally assessed text. The words are in data.js.
   Everything a student does here stays on their own computer, kept under their name (SP.draft). Nothing is sent to the teacher or the server.
   Address: #<text id>/<papers | plans | quotes>, e.g. #y11-ar/quotes. #schol opens the Scholarship part (schol.js). */
(() => {
  const R = window.EXAM_ROOM, room = document.getElementById('room');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, r) => (r || room).querySelector(s), $$ = (s, r) => [...(r || room).querySelectorAll(s)];
  const load = (k, d) => { try { return JSON.parse(SP.draft('exam_' + k)) || d; } catch (e) { return d; } };
  const save = (k, v) => SP.draft('exam_' + k, JSON.stringify(v));
  const words = s => (String(s).match(/[^\s–—]+/g) || []).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  const TABS = [['papers', 'Timed past papers'], ['plans', 'Essay plans'], ['quotes', 'Quote bank']];
  let T, X, tab, tick = 0, S = null;   // S: [tab, set, theme or topic] while the Scholarship part (schol.js) is open
  const bare = q => q.replace(/[{}]/g, ''), quote = id => T.quotes.find(q => q[0] === id);
  const pageLink = pg => `<a href="../${T.unit}${pg}/">page ${pg.replace(/^(\d+)-/, '$1.')}</a>`;
  const SCHOL = window.SCHOL_ROOM({ room, esc, $, $$, load, save, words, copy, redraw: () => draw() });
  const src = q => `${esc(q[4])} · ${pageLink(q[1])}`;
  const years = () => Object.keys(X.papers).sort((a, b) => b - a);
  const nz = y => `https://www.nzqa.govt.nz/nqfdocs/ncea-resource/exams/${y}/${T.exam}-exm-${y}.pdf`;

  function route() {
    const [t, k, sub] = location.hash.slice(1).split('/');
    if (t === 'schol' || (!t && load('last', '') === 'schol')) { S = [SCHOL.TABS.some(x => x[0] === k) ? k : 'sources', sub]; T = null; save('last', 'schol'); return draw(); }
    S = null;
    T = R.texts.find(x => x.id === t) || R.texts.find(x => x.id === load('last', '')) || null;
    tab = TABS.some(x => x[0] === k) ? k : 'papers';
    if (T) { X = R.exams[T.exam]; save('last', T.id); }
    draw();
  }
  function draw() {
    clearInterval(tick); SCHOL.stop();
    const run = T && load('run_' + T.id, null);
    if (T && tab === 'papers' && run && !run.done) return sit(run);
    room.innerHTML = `<p class="lead">${T || S ? 'Practise for the exam at the end of the year. ' + (SP.who() ? 'Your work here is kept on the computer you are using. It isn’t sent to your teacher.' : 'Sign in first (top right) if you want your work here to be kept.') : 'Which exam are you getting ready for?'}</p>
      <div class="texts">${R.texts.map(x => `<button data-t="${x.id}" aria-pressed="${x === T}"><small>${esc(x.year)} · AS ${x.exam}</small>${esc(x.name)}</button>`).join('')}<button data-t="schol" aria-pressed="${!!S}"><small>Year 13 · 93404</small>Scholarship</button></div>
      ${S ? `<p class="std msg">NZQA Scholarship Classical Studies (external exam)</p>
      <div class="tabs" role="tablist">${SCHOL.TABS.map(([k, n]) => `<button role="tab" data-k="${k}" aria-selected="${k === S[0]}">${n}</button>`).join('')}</div><div id="in"></div>` : ''}
      ${T ? `<p class="std msg">${esc(X.name)} (external exam, ${esc(X.level)})${T.note ? '<br>' + esc(T.note) : ''}</p>
      <div class="tabs" role="tablist">${TABS.map(([k, n]) => `<button role="tab" data-k="${k}" aria-selected="${k === tab}">${n}</button>`).join('')}</div><div id="in"></div>` : ''}`;
    $$('.texts button').forEach(b => b.onclick = () => { location.hash = b.dataset.t + (b.dataset.t === 'schol' ? '' : '/' + (tab || 'papers')); });
    $$('.tabs button').forEach(b => b.onclick = () => { location.hash = (S ? 'schol' : T.id) + '/' + b.dataset.k; });
    if (S) SCHOL.show(...S);
    if (T) ({ papers, plans, quotes })[tab]();
  }

  /* ---------- Timed past papers ---------- */
  function papers() {
    const last = load('run_' + T.id, null), past = load('past_' + T.id, []);
    let y = last && X.papers[last.y] ? String(last.y) : years()[0], n = 0;
    $('#in').innerHTML = `<section class="card"><h2>Sit a past paper</h2>
        <p>In the exam you choose <b>one</b> question and write one essay about ${esc(X.about)}. NZQA suggests about ${X.words[0]} to ${X.words[1]} words (${X.pages} pages).</p>
        <div class="row"><label class="f" for="yr">Paper</label><select id="yr">${years().map(v => `<option${v === y ? ' selected' : ''}>${v}</option>`).join('')}</select><a id="nz" target="_blank" rel="noopener">See the real paper at NZQA</a></div>
        <div id="qs"></div>
        <div class="row"><label class="f" for="mins">Time</label><input class="t" id="mins" type="number" min="5" max="240" step="5" value="${load('mins', 60)}"><span>minutes</span><button class="btn" id="go" disabled>Start the clock</button><span class="msg" id="pm">Choose a question first.</span></div>
        <p class="msg">Type any time you like, from 5 to 240 minutes. You can also add or take off 5 minutes while the clock is running.</p></section>
      ${past.length ? `<section class="card"><h2>Your practice essays</h2>${past.map((p, i) => `<details class="tkfold"><summary>${esc(new Date(p.t).toLocaleDateString('en-NZ', { day: 'numeric', month: 'short' }))} · ${p.y}, question ${p.n} · ${words(p.essay)} words in ${p.used} minutes</summary><p><b>${esc(X.papers[p.y][p.n - 1])}</b></p><div class="essay">${esc(p.essay)}</div><div class="row"><button class="btn ghost" data-copy="${i}">Copy</button><button class="btn ghost" data-del="${i}">Delete</button><span class="msg"></span></div></details>`).join('')}</section>` : ''}
      <p class="msg">Questions © New Zealand Qualifications Authority, from its past papers.</p>`;
    const list = () => {
      n = 0; $('#go').disabled = true; $('#nz').href = nz(y);
      $('#qs').innerHTML = X.papers[y].map((q, i) => `<button class="pickq" data-n="${i + 1}" aria-pressed="false"><b>${i + 1}.</b> ${esc(q)}</button>`).join('');
      $$('.pickq').forEach(b => b.onclick = () => { n = +b.dataset.n; $$('.pickq').forEach(c => c.setAttribute('aria-pressed', c === b)); $('#go').disabled = false; $('#pm').textContent = ''; });
    };
    $('#yr').onchange = e => { y = e.target.value; $('#pm').textContent = 'Choose a question first.'; list(); }; list();
    $('#go').onclick = () => { const m = Math.min(240, Math.max(5, Math.round(+$('#mins').value) || 60)); save('mins', m); save('run_' + T.id, { y: +y, n, mins: m, left: m * 60, at: Date.now(), plan: '', essay: '' }); draw(); scrollTo(0, 0); };
    $$('[data-copy]').forEach(b => b.onclick = () => copy(past[b.dataset.copy].essay, b));
    $$('[data-del]').forEach(b => b.onclick = () => { if (b.dataset.sure) { past.splice(+b.dataset.del, 1); save('past_' + T.id, past); draw(); } else { b.dataset.sure = 1; b.textContent = 'Press again to delete it'; } });
  }
  function copy(text, b) {
    const say = m => { const s = b.parentNode.querySelector('.msg'); if (s) s.textContent = m; };
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => say('Copied. You can paste it into a Doc.'), () => say('Couldn’t copy. Select the words, then press Ctrl+C.'));
  }
  // run: left = seconds left when the clock last started or stopped; at = when it started, 0 while paused.
  const left = r => r.at ? r.left - (Date.now() - r.at) / 1000 : r.left;
  function sit(r) {
    const id = T.id, keep = () => save('run_' + id, r);
    room.innerHTML = `<div class="clock"><b id="tm" role="timer"></b><span class="ph2" id="ph"></span><button class="btn ghost" id="less" aria-label="Take off 5 minutes">− 5 min</button><button class="btn ghost" id="more" aria-label="Add 5 minutes">+ 5 min</button><button class="btn ghost" id="pause"></button><button class="btn alt" id="fin">I’ve finished</button><div class="bar"><i></i></div></div>
      <p class="msg">${esc(T.name)} · AS ${T.exam} · ${r.y} paper, question ${r.n}</p><p class="theq">${esc(X.papers[r.y][r.n - 1])}</p>
      <h3><label for="plan">Plan</label></h3><textarea id="plan" placeholder="Your answer in one sentence, then three points with a quote for each."></textarea>
      <h3><label for="essay">Essay</label></h3><textarea id="essay" spellcheck="false"></textarea>
      <p class="msg"><span id="wc"></span> Aim for ${X.words[0]} to ${X.words[1]}. It saves as you type.</p>
      <div class="row"><button class="btn ghost" id="quit">Stop and throw this away</button></div>`;
    const show = () => {
      const all = r.mins * 60, t1 = Math.round(r.mins / 6), t3 = Math.max(3, Math.round(r.mins / 12));
      const s = left(r), a = Math.abs(Math.round(s)), used = (all - s) / 60;
      $('#tm').textContent = (s < 0 ? '+' : '') + Math.floor(a / 60) + ':' + String(a % 60).padStart(2, '0');
      $('#ph').textContent = !r.at ? 'Paused' : s < 0 ? 'Time’s up. Finish your sentence, then press I’ve finished.' : used < t1 ? `Planning time: about ${t1} minutes` : s > t3 * 60 ? 'Writing time' : 'Last few minutes: read it through and fix it';
      $('.bar i').style.width = Math.min(100, Math.max(0, used / r.mins * 100)) + '%'; $('#pause').textContent = r.at ? 'Pause' : 'Carry on';
      $('#less').disabled = s <= 300; $('#more').disabled = r.mins >= 240;
    };
    const count = () => { const w = words(r.essay); $('#wc').textContent = w + (w === 1 ? ' word.' : ' words.'); };
    for (const k of ['plan', 'essay']) { const el = $('#' + k); el.value = r[k]; el.oninput = () => { r[k] = el.value; keep(); if (k === 'essay') count(); }; }
    const shift = m => { r.left += m * 60; r.mins += m; keep(); show(); };
    $('#less').onclick = () => { if (left(r) > 300) shift(-5); }; $('#more').onclick = () => shift(5);
    $('#pause').onclick = () => { r.left = left(r); r.at = r.at ? 0 : Date.now(); keep(); show(); };
    $('#fin').onclick = () => { r.left = left(r); r.at = 0; r.done = 1; keep(); review(r); };
    $('#quit').onclick = e => { if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Press again to throw it away'; return; } SP.draft('exam_run_' + id, ''); draw(); };
    count(); show(); tick = setInterval(show, 1000);
  }
  function review(r) {
    clearInterval(tick);
    const used = Math.max(1, Math.round((r.mins * 60 - r.left) / 60)), w = words(r.essay);
    if (r.essay.trim()) { const past = load('past_' + T.id, []); past.unshift({ t: Date.now(), y: r.y, n: r.n, used, essay: r.essay }); save('past_' + T.id, past.slice(0, 10)); }
    const plan = T.plans.find(p => p.y === r.y && p.n === r.n);
    room.innerHTML = `<section class="card"><h2>Pens down</h2><p>You wrote <b>${w} ${w === 1 ? 'word' : 'words'}</b> in <b>${used} ${used === 1 ? 'minute' : 'minutes'}</b>.</p>
        <p class="theq">${esc(X.papers[r.y][r.n - 1])}</p>
        <h3>Now mark it like an examiner</h3><p class="msg">These come from what NZQA’s examiners say about good and weak answers.</p>
        ${(T.checks || X.checks).map(c => `<label class="ck"><input type="checkbox"> ${esc(c)}</label>`).join('')}
        <p>Anything you couldn’t tick is what to work on next time.</p>
        <div class="row noprint"><button class="btn" id="cp">Copy my essay</button><button class="btn ghost" id="pr">Print it</button><button class="btn ghost" id="bk">Back to the exam room</button><span class="msg"></span></div>
        ${plan ? `<p class="noprint"><a href="#${T.id}/plans">There is an essay plan for this question. Compare it with yours.</a></p>` : ''}</section>
      ${r.essay.trim() ? `<div class="essay">${esc(r.essay)}</div>` : ''}`;
    $('#cp').onclick = e => copy(r.essay, e.target); $('#pr').onclick = () => print(); $('#bk').onclick = draw; scrollTo(0, 0);
  }

  /* ---------- Essay plans ---------- */
  const evidence = id => { const q = quote(id); return `<details class="ev"><summary>${esc(q[2])}</summary><q>${esc(bare(q[3]))}</q><small>${src(q)}</small></details>`; };
  function plans() {
    const mine = load('plans_' + T.id, {}), key = p => p.y + '.' + p.n, opts = sel => `<option value="">Choose a quote</option>` + T.quotes.map(q => `<option value="${q[0]}"${q[0] === sel ? ' selected' : ''}>${esc(q[2])}: “${esc(bare(q[3]).slice(0, 70))}${bare(q[3]).length > 70 ? '…' : ''}”</option>`).join('');
    const cur = load('planq_' + T.id, years()[0] + '.1');
    $('#in').innerHTML = `<section class="card"><h2>Plans to learn from</h2><p>Each quote is hidden under its clue. Try to say it from memory, then press the clue to check.</p><p>Want a scholar in your essay? <a href="../scholars/#debates/${T.unit.split('/')[1]}">Open the scholar bank</a>.</p></section>
      ${T.plans.map(p => `<details class="card pl"><summary><small>${p.y} paper, question ${p.n}${p.ok ? '' : ' <span class="ph">Draft: your teacher hasn’t checked this yet</span>'}</small>${esc(X.papers[p.y][p.n - 1])}</summary><div>
        <h3>The argument</h3><p>${esc(p.line)}</p><h3>Three paragraphs</h3><ol>${p.paras.map(([a, ev, so]) => `<li><b>${esc(a)}</b>${ev.map(evidence).join('')}<p style="margin:0">${esc(so)}</p></li>`).join('')}</ol>
        <h3>Wider context</h3><p>${esc(p.wide)}</p><h3>Watch out</h3><p>${esc(p.watch)}</p></div></details>`).join('')}
      <section class="card"><h2>Make your own plan</h2>
        <p><label class="f" for="mq">Question</label></p><select id="mq" style="width:100%">${years().map(y => `<optgroup label="${y}">${X.papers[y].map((q, i) => `<option value="${y}.${i + 1}"${cur === y + '.' + (i + 1) ? ' selected' : ''}>${mine[y + '.' + (i + 1)] ? '✓ ' : ''}${esc(q)}</option>`).join('')}</optgroup>`).join('')}</select><div id="mp"></div></section>`;
    const form = () => {
      const k = $('#mq').value, m = mine[k] || { line: '', p: [0, 1, 2].map(() => ({ a: '', q: '', q2: '', so: '' })), wide: '' };
      save('planq_' + T.id, k);
      $('#mp').innerHTML = `<div class="mine"><label class="f" for="mline">My answer in one sentence</label><textarea id="mline" data-f="line">${esc(m.line)}</textarea></div>
        ${m.p.map((p, i) => `<div class="mine"><label class="f" for="ma${i}">Paragraph ${i + 1}: my point</label><textarea id="ma${i}" data-i="${i}" data-f="a">${esc(p.a)}</textarea><select aria-label="First quote" data-i="${i}" data-f="q">${opts(p.q)}</select><select aria-label="Second quote" data-i="${i}" data-f="q2">${opts(p.q2)}</select><label class="f" for="ms${i}">How this answers the question</label><textarea id="ms${i}" data-i="${i}" data-f="so">${esc(p.so)}</textarea></div>`).join('')}
        <div class="mine"><label class="f" for="mw">Wider context, or a scholar</label><textarea id="mw" data-f="wide">${esc(m.wide)}</textarea></div><p class="msg">Your plan saves as you type.</p>`;
      $$('#mp [data-f]').forEach(el => el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', () => {
        if ('i' in el.dataset) m.p[el.dataset.i][el.dataset.f] = el.value; else m[el.dataset.f] = el.value;
        mine[k] = m; save('plans_' + T.id, mine);
      }));
    };
    $('#mq').onchange = form; form();
  }

  /* ---------- Quote bank ---------- */
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
  let mode = 'read', theme = '', todo = false, order = null;
  function quotes() {
    const known = load('known_' + T.id, {}), all = T.quotes.filter(q => !theme || q[5].includes(theme));
    if (theme && !X.themes[theme]) { theme = ''; return quotes(); }
    $('#in').innerHTML = `<section class="card"><h2>Quote bank</h2><p>Learn short quotes. You only need a few words of each one in an essay. ${X.themeNote || 'The themes are the ones NZQA has set for the 2027 exams.'}</p>
        <div class="tabs sm" id="md">${[['read', 'Read them'], ['hide', 'Hide the key words'], ['type', 'Type the key words']].map(([k, n]) => `<button data-m="${k}" aria-selected="${k === mode}">${n}</button>`).join('')}</div>
        <div class="qbar"><span><label class="f" for="th">Theme</label> <select id="th"><option value="">All themes</option>${Object.entries(X.themes).map(([k, n]) => `<option value="${k}"${k === theme ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></span>
        <label><input type="checkbox" id="td"${todo ? ' checked' : ''}> Only the ones I don’t know yet</label><button class="btn ghost" id="mix">Mix them up</button></div>
        <p class="msg" id="score" style="margin-bottom:0"></p></section><div id="ql"></div>`;
    const score = () => { $('#score').textContent = `You know ${T.quotes.filter(q => known[q[0]]).length} of ${T.quotes.length}.`; };
    const gaps = (q, f) => q[3].split(/(\{[^}]+\})/).map(s => s[0] === '{' ? f(s.slice(1, -1)) : esc(s)).join('');
    const body = q => mode === 'read' ? gaps(q, w => `<b>${esc(w)}</b>`) : mode === 'hide' ? gaps(q, w => `<button class="gap" data-w="${esc(w)}">show</button>`) : gaps(q, w => `<input class="gapin" size="${Math.max(4, w.length)}" data-w="${esc(w)}" aria-label="Missing words" autocomplete="off" autocapitalize="off" spellcheck="false">`);
    const list = () => {
      let L = all.filter(q => !todo || !known[q[0]]); if (order) L = L.slice().sort((a, b) => order[a[0]] - order[b[0]]);
      $('#ql').innerHTML = L.map(q => `<article class="qt${known[q[0]] ? ' known' : ''}" data-id="${q[0]}"><h3>${esc(q[2])}${q[6] ? ' <span class="ph">Modern scholar</span>' : ''}</h3><blockquote>“${body(q)}”</blockquote>
        <div class="foot"><small>${src(q)}<br>${[...q[5]].map(k => `<span class="tag">${esc(X.themes[k])}</span>`).join('')}</small><span class="row" style="margin:0">${mode === 'type' ? '<button class="know chk">Check</button><button class="know ans">Show me</button>' : ''}<button class="know kn" aria-pressed="${!!known[q[0]]}">${known[q[0]] ? '✓ I know this' : 'I know this'}</button></span></div></article>`).join('') || '<p class="lead">You know all of these. Untick the box to see them again.</p>';
      score();
    };
    const mark = (a, on) => { const id = a.dataset.id, b = $('.kn', a); if (on) known[id] = 1; else delete known[id]; save('known_' + T.id, known); a.classList.toggle('known', !!on); b.setAttribute('aria-pressed', !!on); b.textContent = on ? '✓ I know this' : 'I know this'; score(); };
    const check = a => { const ins = $$('.gapin', a); ins.forEach(i => { const ok = plain(i.value) === plain(i.dataset.w); i.classList.toggle('right', ok); i.classList.toggle('wrong', !ok); }); if (ins.every(i => i.classList.contains('right')) && !a.dataset.told) mark(a, true); };
    $('#ql').onclick = e => {
      const b = e.target.closest('button'), a = e.target.closest('.qt'); if (!b || !a) return;
      if (b.classList.contains('gap')) { const s = document.createElement('b'); s.className = 'shown'; s.textContent = b.dataset.w; b.replaceWith(s); const nx = $('.gap', a); (nx || $('.kn', a)).focus(); }
      else if (b.classList.contains('chk')) check(a);
      else if (b.classList.contains('ans')) { a.dataset.told = 1; $$('.gapin', a).forEach(i => { i.value = i.dataset.w; i.classList.remove('wrong', 'right'); }); }
      else mark(a, !known[a.dataset.id]);
    };
    $('#ql').onkeydown = e => { if (e.key === 'Enter' && e.target.classList.contains('gapin')) { const a = e.target.closest('.qt'), ins = $$('.gapin', a), nx = ins[ins.indexOf(e.target) + 1]; if (nx && !nx.value) nx.focus(); else check(a); } };
    $$('#md button').forEach(b => b.onclick = () => { mode = b.dataset.m; quotes(); });
    $('#th').onchange = e => { theme = e.target.value; quotes(); }; $('#td').onchange = e => { todo = e.target.checked; list(); };
    $('#mix').onclick = () => { order = {}; T.quotes.forEach(q => { order[q[0]] = Math.random(); }); list(); };
    list();
  }

  addEventListener('hashchange', () => { theme = ''; order = null; route(); });
  // A different student signing in gets their own work, not the last one's.
  // Work done before signing in (kept only for this tab) moves across to them, unless they already have some of their own.
  let owner = SP.who(); SP.ready.push(() => {
    const me = SP.who(); if (me === owner) return;
    if (!owner) try { Object.keys(sessionStorage).filter(k => k.startsWith('exam_')).forEach(k => { if (!SP.draft(k)) SP.draft(k, sessionStorage.getItem(k)); sessionStorage.removeItem(k); }); } catch (e) {}
    owner = me; route();
  });
  route();
})();
