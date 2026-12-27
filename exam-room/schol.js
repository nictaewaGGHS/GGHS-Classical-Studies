/* The Scholarship part of the exam room: sources to practise on, sources sorted by theme, essay questions, and what a top answer does.
   The sources and questions are in schol-data.js. Everything a student writes stays on their own computer (SP.draft), like the rest of the exam room.
   Address: #schol/<sources | themes | essays | top>/<set, theme or topic>, e.g. #schol/sources/26a. exam.js calls this file. */
window.SCHOL_ROOM = ({ room, esc, $, $$, load, save, words, copy, redraw }) => {
  const D = window.SCHOL, NZQA = 'https://www2.nzqa.govt.nz/ncea/subjects/scholarship-subjects/classical-studies/';
  const TABS = [['sources', 'Practise with sources'], ['themes', 'Sources by theme'], ['essays', 'Essay questions'], ['top', 'What a top answer does']];
  const byId = Object.fromEntries(D.sources.map(s => [s.id, s])), setOf = id => D.sets.find(s => s.l.includes(id));
  const paper = y => y === 'NZACT' ? 'NZACT 2025' : y, go = h => { location.hash = 'schol/' + h; };
  const ASK = ['Who made it, and when?', 'Why was it made?', 'How far can you trust it?', 'What does it show?'];
  const CHECKS = ['My answer takes a clear side on this question in the first few lines.', 'Every paragraph comes back to the exact words of the question.', 'I used details from the evidence, and I didn’t just describe it or retell the story.', 'I dealt with evidence that goes against my argument.', 'My conclusion pulls the argument together and doesn’t only repeat it.'];
  const SRC = ['I used at least three sources.', 'I linked the sources to each other: where they agree and where they don’t.', 'I said who made each source and why that matters.', 'I added something I know that isn’t in the sources.'], ESSAY = ['I used the quote above the question, or argued with it.', 'My examples come from right across the topic, not only the famous ones.', 'I brought in a scholar to back up my point or to disagree with.'];
  let tick = 0;

  /* ---------- pieces ---------- */
  const pic = p => `<figure><a href="${esc(p[1])}" target="_blank" rel="noopener"><img src="${esc(p[0])}" alt="${esc(p[2] || 'Picture of this source')}" loading="lazy" referrerpolicy="no-referrer"></a><figcaption>${p[2] ? `<b>${esc(p[2])}.</b> ` : ''}Photo: ${esc(p[3])}, Wikimedia Commons</figcaption></figure>`;
  const gone = s => { const y = setOf(s.id).y; return `<p class="gone">We can’t show this one here. ${s.l ? `<a href="${esc(s.l[1])}" target="_blank" rel="noopener">${esc(s.l[0])}</a>.` : +y >= 2023 ? `Look for it in the <a href="${NZQA}" target="_blank" rel="noopener">${y} paper on NZQA’s site</a>. NZQA leaves some sources out too, so you may need to ask your teacher.` : `It’s in the ${y} paper. Ask your teacher to show you.`}</p>`; };
  const body = s => `<p class="ab">${esc(s.a)}</p>${s.x ? `<blockquote class="ex">${esc(s.x)}</blockquote>` : ''}${s.g ? `<p class="gl">${s.g.map(g => `<b>${esc(g[0])}</b>: ${esc(g[1])}`).join('<br>')}</p>` : ''}${s.p ? `<div class="pics${s.p.length > 1 ? ' many' : ''}">${s.p.map(pic).join('')}</div>` : ''}${s.po ? gone(s) : ''}<p class="cr">${esc(s.c)}</p>`;
  const read = s => `<details class="ev"><summary>One way to read it</summary><p>${s.ok ? '' : '<span class="ph">Draft: your teacher hasn’t checked this yet</span><br>'}${esc(s.n)}</p></details>`;
  const checks = l => l.map(c => `<label class="ck"><input type="checkbox"> ${esc(c)}</label>`).join('');
  const count = (el, s) => { const w = words(s); el.textContent = w + (w === 1 ? ' word.' : ' words.'); };
  const secs = r => r.at ? r.left - (Date.now() - r.at) / 1000 : r.left;
  // The clock across the top. r: mins, left (seconds left when it last started or stopped), at (when it started, 0 when stopped), on (1 once started).
  function clock(r, keep, start, fin) {
    clearInterval(tick);
    $('#ck').innerHTML = `<b id="tm" role="timer"></b><span class="ph2" id="ph"></span><button class="btn ghost" id="less" aria-label="Take off 5 minutes">− 5 min</button><button class="btn ghost" id="more" aria-label="Add 5 minutes">+ 5 min</button><button class="btn${r.on ? ' ghost' : ''}" id="pause"></button>${fin ? '<button class="btn alt" id="fin">I’ve finished</button>' : ''}<div class="bar"><i></i></div>`;
    const show = () => {
      if (!$('#tm')) return clearInterval(tick);
      const s = secs(r), a = Math.abs(Math.round(s));
      $('#tm').textContent = (s < 0 ? '+' : '') + Math.floor(a / 60) + ':' + String(a % 60).padStart(2, '0');
      $('#ph').textContent = !r.on ? start : !r.at ? 'Paused' : s < 0 ? 'Time’s up. Finish your sentence.' : s > r.mins * 50 ? 'Reading and planning time' : s > 300 ? 'Writing time' : 'Last few minutes: read it through and fix it';
      $('.bar i').style.width = Math.min(100, Math.max(0, 100 - s / r.mins / .6)) + '%'; $('#pause').textContent = r.at ? 'Pause' : r.on ? 'Carry on' : 'Start the clock';
      $('#less').disabled = s <= 300 || r.mins <= 5; $('#more').disabled = r.mins >= 240;
    };
    const shift = m => { r.left += m * 60; r.mins += m; keep(); if (!r.on) save('smins', r.mins); show(); };
    $('#less').onclick = () => shift(-5); $('#more').onclick = () => shift(5);
    $('#pause').onclick = e => { r.left = secs(r); r.at = r.at ? 0 : Date.now(); r.on = 1; e.target.classList.add('ghost'); keep(); show(); };
    if (fin) $('#fin').onclick = () => { r.left = secs(r); r.at = 0; keep(); clearInterval(tick); fin(); };
    show(); tick = setInterval(show, 1000);
  }
  const fresh = () => { const m = load('smins', 60); return { mins: m, left: m * 60, at: 0 }; };

  /* ---------- Practise with sources ---------- */
  function sources(sub) {
    const s = D.sets.find(x => x.id === sub); if (s) return sitSources(s);
    const rows = []; D.sets.forEach(x => { const r = rows.find(z => z.y === x.y && z.n === x.n); r ? r.s.push(x) : rows.push({ y: x.y, n: x.n, s: [x] }); });
    const begun = x => { const d = load('src_' + x.id, null); return d && (d.a || Object.values(d.n || {}).some(n => n.some(Boolean))); };
    $('#in').innerHTML = `<section class="card"><h2>Sources from real papers</h2>
        <p>Part of the Scholarship exam gives you sources you haven’t seen before, and one question about them. You choose Greece or Rome and write about at least three of the sources.</p>
        <p><b>The 2027 theme is Sport and entertainment.</b> No past paper has that theme yet, so practise the skill here, then look at the <a href="#schol/themes/sport">sources that fit it</a>.</p></section>
      ${rows.map(r => `<div class="setrow"><div><small>${esc(paper(r.y))}</small>${esc(r.n.replace(/ \(NZACT.*/, ''))}</div>${r.s.map(x => `<a class="btn${begun(x) ? '' : ' ghost'}" href="#schol/sources/${x.id}">${x.s}${begun(x) ? ': carry on' : ''}</a>`).join('')}</div>`).join('')}
      <p class="msg">There are no papers here for 2015, 2021 or 2022, because we don’t have their sources. Questions © New Zealand Qualifications Authority and NZACT.</p>`;
  }
  function sitSources(s) {
    const k = 'src_' + s.id, d = Object.assign({ n: {}, a: '', t: fresh() }, load(k, {})), keep = () => save(k, d);
    $('#in').innerHTML = `<p><a href="#schol/sources">← All the papers</a></p><div class="clock flat" id="ck"></div>
      <p class="msg">${esc(paper(s.y))} · ${esc(s.n)} · Ancient ${s.s}</p><p class="theq">${esc(s.q)}</p>
      ${s.own ? '<p class="msg">We couldn’t find the exact question for this paper, so this one is written in the same style.</p>' : ''}
      ${s.l.map(id => { const x = byId[id], n = d.n[id] || ['', '', '', '']; return `<section class="card src" id="s${id}"><div><h3>Resource ${id.slice(-1)}: ${esc(x.t)}</h3>${body(x)}</div><div class="nt">${ASK.map((q, i) => `<label class="f" for="n${id}${i}">${q}</label><textarea id="n${id}${i}" data-s="${id}" data-i="${i}">${esc(n[i])}</textarea>`).join('')}${read(x)}</div></section>`; }).join('')}
      <section class="card"><h2><label for="ans">Your answer</label></h2><textarea id="ans" class="big"></textarea><p class="msg"><span id="wc"></span> It saves as you type.</p>
        <div class="row"><button class="btn" id="chk">Check my answer</button><button class="btn ghost" id="cp">Copy it</button><button class="btn ghost" id="new">Clear this and start again</button><span class="msg" role="status"></span></div><div id="cks"></div></section>`;
    clock(d.t, keep, 'Press start when you are ready.');
    $$('.nt textarea').forEach(t => t.oninput = () => { (d.n[t.dataset.s] = d.n[t.dataset.s] || ['', '', '', ''])[t.dataset.i] = t.value; keep(); });
    const a = $('#ans'); a.value = d.a; a.oninput = () => { d.a = a.value; keep(); count($('#wc'), d.a); }; count($('#wc'), d.a);
    $('#cp').onclick = e => copy(`${s.q}\n\n${d.a}`, e.target);
    $('#chk').onclick = () => { $('#cks').innerHTML = `<h3>Mark it like an examiner</h3>${checks([...SRC, ...CHECKS])}<p>Anything you couldn’t tick is what to work on next time.</p>`; };
    $('#new').onclick = e => { if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Press again to clear your notes and answer'; return; } SP.draft('exam_' + k, ''); redraw(); };
  }

  /* ---------- Sources by theme ---------- */
  let side = '';
  function themes(sub) {
    const th = D.themes[sub] ? sub : 'sport', k = 'link_' + th, d = Object.assign({ ids: [], a: '' }, load(k, {}));
    d.ids = d.ids.filter(i => byId[i]);
    const all = D.sources.filter(s => s.th.includes(th)), list = all.filter(s => !side || setOf(s.id).s === side);
    $('#in').innerHTML = `<section class="card"><h2>Link sources together</h2><p>Pick a theme, then tick two or three sources. They will show side by side at the bottom so you can write about them as a set.</p>
        <div class="pills">${Object.entries(D.themes).map(([t, n]) => `<button data-t="${t}" aria-pressed="${t === th}">${esc(n)} <small>${D.sources.filter(s => s.th.includes(t)).length}</small></button>`).join('')}</div>
        ${th === 'sport' ? '<p><b>This is the 2027 exam theme.</b></p>' : ''}
        <div class="row"><label class="f" for="sd">Show</label><select id="sd">${[['', 'Greece and Rome'], ['Greece', 'Greece'], ['Rome', 'Rome']].map(([v, n]) => `<option value="${v}"${v === side ? ' selected' : ''}>${n}</option>`).join('')}</select><span class="msg" id="tm3" role="status"></span></div></section>
      <div class="tgrid">${list.map(s => `<label class="tk"><input type="checkbox" value="${s.id}"${d.ids.includes(s.id) ? ' checked' : ''}><span><small>${esc(paper(setOf(s.id).y))} · ${setOf(s.id).s}</small><b>${esc(s.t)}</b></span></label>`).join('')}</div><div id="cmp"></div>`;
    const show = () => {
      $('#tm3').textContent = d.ids.length ? `${d.ids.length} picked${d.ids.length === 3 ? '. Untick one to swap it.' : ''}` : '';
      $$('.tk input').forEach(i => { i.disabled = !i.checked && d.ids.length >= 3; });
      $('#cmp').innerHTML = d.ids.length < 2 ? `<p class="lead">${d.ids.length ? 'Pick one or two more.' : 'Tick two or three sources to see them together.'}</p>` : `<section class="card"><h2>${esc(D.themes[th])}: your sources together</h2><div class="cmp">${d.ids.map(i => { const s = byId[i]; return `<div><h3>${esc(s.t)}</h3>${body(s)}${read(s)}</div>`; }).join('')}</div>
        <h3><label for="lk">What do these sources show together about ${esc(D.themes[th].toLowerCase())}?</label></h3><p class="msg">Say where they agree, where they don’t, and why that might be.</p><textarea id="lk" class="mid"></textarea><p class="msg"><span id="wc"></span> It saves as you type.</p></section>`;
      const a = $('#lk'); if (a) { a.value = d.a; a.oninput = () => { d.a = a.value; save(k, d); count($('#wc'), d.a); }; count($('#wc'), d.a); }
    };
    $$('.pills button').forEach(b => b.onclick = () => go('themes/' + b.dataset.t)); $('#sd').onchange = e => { side = e.target.value; themes(th); };
    $$('.tk input').forEach(i => i.onchange = () => { d.ids = i.checked ? [...d.ids, i.value] : d.ids.filter(x => x !== i.value); save(k, d); show(); });
    show();
  }

  /* ---------- Essay questions ---------- */
  const KIND = { N: 'NZQA', Z: 'NZACT', '?': 'NZQA or NZACT, we’re not sure which' };
  const qhtml = e => `${e.c ? `<span class="qc">${esc(e.c)}</span>` : ''}<span class="qq">${esc(e.q)}</span>${e.f ? `<span class="qf">${esc(e.f)}</span>` : ''}`;
  let kind = '', pick = -1;
  function essays(sub) {
    const run = load('run_schol', null); if (run && !run.done) return write(run);
    const tp = D.topics[sub] ? sub : load('stopic', 'alex'), past = load('past_schol', []); save('stopic', tp);
    const list = D.essays.filter(e => e.t === tp && (!kind || e.k === kind || e.k === '?')); if (!list.includes(D.essays[pick])) pick = -1;
    $('#in').innerHTML = `<section class="card"><h2>Essay questions, 2004 to 2026</h2><p>In the exam you write two essays, from two different topics. Three answers in three hours gives you about an hour for each.</p>
        <div class="pills">${Object.entries(D.topics).map(([t, n]) => `<button data-t="${t}" aria-pressed="${t === tp}">${esc(n)} <small>${D.essays.filter(e => e.t === t).length}</small></button>`).join('')}</div>
        <div class="row"><label class="f" for="kd">Questions from</label><select id="kd">${[['', 'NZQA and NZACT'], ['N', 'NZQA'], ['Z', 'NZACT']].map(([v, n]) => `<option value="${v}"${v === kind ? ' selected' : ''}>${n}</option>`).join('')}</select><button class="btn ghost" id="any">Pick one for me</button></div></section>
      ${past.length ? `<section class="card"><h2>Your practice essays</h2>${past.map((p, i) => `<details class="tkfold"><summary>${esc(new Date(p.t).toLocaleDateString('en-NZ', { day: 'numeric', month: 'short' }))} · ${esc(p.e.t in D.topics ? D.topics[p.e.t] : '')} · ${words(p.essay)} words in ${p.used} minutes</summary><div class="qbox">${qhtml(p.e)}</div><div class="essay">${esc(p.essay)}</div><div class="row"><button class="btn ghost" data-copy="${i}">Copy</button><button class="btn ghost" data-del="${i}">Delete</button><span class="msg"></span></div></details>`).join('')}</section>` : ''}
      <div id="ql">${list.map((e, i) => { const n = D.essays.indexOf(e); return `${!i || list[i - 1].y !== e.y ? `<h3 class="yr">${e.y}</h3>` : ''}<article class="qbox" data-n="${n}"><small>${KIND[e.k]}</small>${qhtml(e)}<button class="btn ghost wr">Write this one</button></article>`; }).join('')}</div>
      <p class="msg">Questions © New Zealand Qualifications Authority and NZACT.</p>`;
    $$('.pills button').forEach(b => b.onclick = () => go('essays/' + b.dataset.t)); $('#kd').onchange = e => { kind = e.target.value; essays(tp); };
    $('#any').onclick = () => { const a = $$('#ql .qbox'); $$('.pickd').forEach(x => x.classList.remove('pickd')); const x = a[Math.floor(Math.random() * a.length)]; x.classList.add('pickd'); x.scrollIntoView({ block: 'center' }); $('.wr', x).focus({ preventScroll: true }); };
    $$('.wr').forEach(b => b.onclick = () => { save('run_schol', Object.assign(fresh(), { e: D.essays[b.parentNode.dataset.n], plan: '', essay: '' })); redraw(); scrollTo(0, 0); });
    $$('[data-copy]').forEach(b => b.onclick = () => copy(past[b.dataset.copy].essay, b));
    $$('[data-del]').forEach(b => b.onclick = () => { if (b.dataset.sure) { past.splice(+b.dataset.del, 1); save('past_schol', past); essays(tp); } else { b.dataset.sure = 1; b.textContent = 'Press again to delete it'; } });
  }
  function write(r) {
    const keep = () => save('run_schol', r);
    $('#in').innerHTML = `<div class="clock flat" id="ck"></div><p class="msg">${esc(D.topics[r.e.t])} · ${r.e.y} · ${KIND[r.e.k]}</p><div class="qbox now">${qhtml(r.e)}</div>
      <h3><label for="plan">Plan</label></h3><textarea id="plan" placeholder="Your answer in one sentence, then your points, with the evidence for each and one thing that goes against you."></textarea>
      <h3><label for="essay">Essay</label></h3><textarea id="essay"></textarea><p class="msg"><span id="wc"></span> It saves as you type.</p>
      <div class="row"><button class="btn ghost" id="quit">Stop and throw this away</button></div>`;
    clock(r, keep, 'Press start when you are ready.', () => { r.done = 1; keep(); done(r); });
    for (const k of ['plan', 'essay']) { const el = $('#' + k); el.value = r[k]; el.oninput = () => { r[k] = el.value; keep(); if (k === 'essay') count($('#wc'), r.essay); }; } count($('#wc'), r.essay);
    $('#quit').onclick = e => { if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Press again to throw it away'; return; } SP.draft('exam_run_schol', ''); redraw(); };
  }
  function done(r) {
    const used = Math.max(1, Math.round((r.mins * 60 - r.left) / 60)), w = words(r.essay);
    if (r.essay.trim()) { const past = load('past_schol', []); past.unshift({ t: Date.now(), e: r.e, used, essay: r.essay }); save('past_schol', past.slice(0, 10)); }
    $('#in').innerHTML = `<section class="card"><h2>Pens down</h2><p>You wrote <b>${w} ${w === 1 ? 'word' : 'words'}</b> in <b>${used} ${used === 1 ? 'minute' : 'minutes'}</b>.</p><div class="qbox now">${qhtml(r.e)}</div>
        <h3>Now mark it like an examiner</h3>${checks([...ESSAY, ...CHECKS])}<p>Anything you couldn’t tick is what to work on next time.</p>
        <div class="row noprint"><button class="btn" id="cp">Copy my essay</button><button class="btn ghost" id="pr">Print it</button><button class="btn ghost" id="bk">Back to the questions</button><span class="msg"></span></div></section>${r.essay.trim() ? `<div class="essay">${esc(r.essay)}</div>` : ''}`;
    $('#cp').onclick = e => copy(r.essay, e.target); $('#pr').onclick = () => print(); $('#bk').onclick = redraw; scrollTo(0, 0);
  }

  /* ---------- What a top answer does ---------- */
  const TOP = [
    ['The exam', ['You get three hours for three answers. Each one is marked out of 8, so the whole paper is out of 24.', 'Section A: you pick two of the six topics and write one essay for each.', 'Section B: you answer one question about sources that you haven’t seen before. You choose Greece or Rome. The 2027 theme is Sport and entertainment.', 'A 5 or 6 is Scholarship work. A 7 or 8 is Outstanding. In 2025 you needed 14 in total for Scholarship and 19 for Outstanding. It changes a little each year.']],
    ['What they are looking for', ['Analysis. Don’t just use the evidence, know its limits as well. Who made it, why, & what can’t it tell you?', 'Synthesis. That means putting things together. Find the themes & patterns that run across your evidence, & give a reason for what is the same & what is different.', 'Perception. That is a subtle understanding, an ear for the subtext & some historical empathy. So, what did this mean to people with their beliefs & their codes of behaviour, & not yours?', 'Independent thinking. Challenge the assumptions. That includes the one in the question.', 'Communication. It has to be clear & it has to flow. A bit of literary flair is allowed. In fact they are hoping for it.']],
    ['In every answer', ['Look hard at each word of the question. “To what extent” is asking how far. So tell us how far, & where you stop.', 'Tell us what you are going to argue at the start. Then every paragraph has to move that argument on.', 'Say what you mean by the big words. What counts as “propaganda”? What is a “hero”? Homer & Virgil would not give you the same answer.', 'Don’t hide the evidence that doesn’t suit you. The examiner knows that it is there. Deal with it, & your argument gets stronger.', 'Pull it all together at the end. A good last paragraph says something that the first one couldn’t.']],
    ['In the essays', ['Start from the ancient evidence. Then bring in a scholar to help you argue. They are not there to do it for you.', 'You don’t need to quote historians. Know the substance of what they argue, & find where they differ. Take the end of the Republic. For our friend Syme it is all about power, & the ideals are for show. Gruen says that the Republic was still working until the civil war killed it. Now you have an argument.', 'Use the quote above the question. You are allowed to disagree with it, you know.', 'Go past the famous bits. The Aeneid doesn’t stop at Book 6, & our friend Turnus is waiting. And there is more to Augustus than the Prima Porta statue & the Ara Pacis.', 'For art, say what you can see. Then say what it does to the person who is looking at it.']],
    ['With the sources', ['Read all the small writing next to the source: who, when, where & what for.', 'You are writing an answer to a question, using the sources & what you already know. You are not writing a report on source A, then source B, then source C.', 'The sources are a set, so let them talk to each other. Where do they agree? Where do they argue? And why would that be?', 'Read between the lines. What does this source want you to think? And what is it leaving out?', 'Say what the source can’t tell you. Everything has its limits.', 'Ask what it meant in its own world. One gravestone or one cup can tell you about a whole culture, if you ask it nicely.', 'Bring in what you already know, but the sources stay in the middle.']],
    ['What pulls marks down', ['Telling us the story, or telling us what the source says. We have read it.', 'Writing down everything you know about Greek religion because the question has a god in it.', 'Learning one essay by heart & writing it no matter what the question is. They can tell.', 'Long quotes & big words that aren’t doing any work.', 'Comparing everything with today. It is fun in class, but it doesn’t get you marks.', 'Running out of time. Three good answers beat two brilliant ones. Do the maths.']]];
  function top() {
    $('#in').innerHTML = `${TOP.map(([h, l], i) => `<section class="card"><h2>${h}</h2>${i ? '' : '<p><span class="ph">Draft: your teacher hasn’t checked this page yet</span></p>'}<ul class="tops">${l.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}
      <section class="card"><h2>Read the real ones</h2><p>These notes come from your teacher’s own Scholarship notes, and from what NZQA’s examiners said in their 2023, 2024 and 2025 reports. NZQA also puts whole top answers online, and they are worth reading slowly.</p><p><a class="btn" href="${NZQA}" target="_blank" rel="noopener">Papers, reports and top answers at NZQA</a></p></section>`;
  }
  return { TABS, stop: () => clearInterval(tick), show: (tab, sub) => ({ sources, themes, essays, top })[tab](sub) };
};
