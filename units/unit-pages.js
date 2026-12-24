/* Booklet pages for unit folders (built by tools/unit-pages/build.py from the unit's pages.txt).
   Loads after stupid-pots/lms.js (Google sign-in, SP.call). window.UP = { unit, year, page, n, title, nodes, back }.
   - Answer boxes save on the device as you type; "Send my answers" sends all of them as one submission
     (page = UP.page, task 'Page answers') that the teacher marks on the teacher page; feedback shows here and on My work.
   - After an answer has been sent, its model answer and tick-list open under it (practice.json, from the unit's practice.txt).
     Ticks are saved with that submission ('selfcheck'), so the teacher sees them. The practice quiz is never sent.
   - Practice activities (sort, order, match) and recall cards are just for practice: nothing is sent.
   - The node path shows where the class is up to (the public tracker: GET /exec?track=1). */
(() => {
  const UP = window.UP || {}, $ = id => document.getElementById(id);
  const SERVER = 'https://script.google.com/macros/s/AKfycbxvFWvk37ncjn5yfaa1DAlvtQFsPRPq6ZZ7YbkqsYRWJ_d1_2ZO91kotr9gP2qMyNlV/exec';
  const TASK = 'Page answers';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const when = t => { const d = new Date(t); return isNaN(d) ? '' : d.toLocaleString('en-NZ', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }); };
  if (window.parent !== window) document.documentElement.classList.add('in-lms');

  // ---- where the class is up to (node path on every page, cards on the unit home)
  fetch(SERVER + '?track=1').then(r => r.json()).then(j => {
    const t = j && j.track && j.track[UP.year]; if (!t || t.unit !== UP.unit) return;
    const s = Number(t.step) || 0, nodes = document.querySelectorAll('.node[data-i], .ncard[data-i], .cm-sec[data-i]');
    nodes.forEach(n => { const i = +n.dataset.i; n.classList.add(i < s ? 'done' : i === s ? 'now' : 'next'); if (i === s) n.title = 'Your class is here';
      const em = i === s && n.querySelector('.cm-nm em'); if (em) em.textContent = 'Your class is here'; });
    const hl = $('hereline'); if (hl) hl.textContent = s >= UP.nodes.length ? 'Your class has finished this unit.' : 'Your class is up to: ' + UP.nodes[s].n + '. ' + UP.nodes[s].title;
  }).catch(() => {});

  // ---- checklist: every section, ✓ when this student has sent its answers (one 'portal' call: all their submissions)
  async function checklist() {
    const box = $('checklist'); if (!box || !window.SP || !SP.user) return;
    try {
      const j = await SP.portal(), subs = (j.subs || []).filter(x => x.task === 'Page answers');
      if (window.UPmenu) window.UPmenu(j.choices || {});
      const own = subs.filter(x => String(x.page) === UP.page).pop(); window.UPselfText = (own && own.self) || ''; if (window.UPself) window.UPself(window.UPselfText);
      let n = 0;
      box.querySelectorAll('li[data-p]').forEach(li => {
        const it = subs.filter(x => String(x.page) === li.dataset.p), l = it[it.length - 1], fb = it.filter(x => x.mark || x.comment).pop();
        li.classList.toggle('done', !!l); if (l) n++;
        li.querySelector('.ck').textContent = l ? '✓' : '✗'; li.querySelector('.ck').setAttribute('aria-label', l ? 'Sent' : 'Not sent');
        li.querySelector('.cks').textContent = !l ? 'Not sent yet' : 'Sent ' + when(l.time) + (fb ? ' · feedback: ' + (fb.mark || 'comment') : '');
      });
      document.querySelectorAll('.cm-sec[data-p]').forEach(li => { const on = subs.some(x => String(x.page) === li.dataset.p), c = li.querySelector('.cm-n');
        li.classList.toggle('sent', on); if (on) c.title = 'Answers sent'; else c.removeAttribute('title'); });
      $('ckmsg').textContent = n + ' of ' + box.querySelectorAll('li[data-p]').length + ' sections sent.';
    } catch (e) { $('ckmsg').textContent = 'Couldn’t load your checklist: ' + e.message; }
  }
  if (window.SP) { SP.ready.push(() => checklist()); if (SP.user) checklist(); }
  window.UPchecklist = checklist;

  if (UP.page) (() => {  // the unit home has no answers (but it can have activities and pictures: see below)

  // ---- answer boxes
  const DK = 'up_draft_' + UP.page;
  const boxes = [...document.querySelectorAll('.qa textarea')];
  // Drafts belong to the student who typed them (SP.draft), so on a shared computer the next student starts with their own.
  const stored = () => { try { return JSON.parse(SP.draft(DK) || '{}') || {}; } catch (e) { return {}; } };
  let draft = stored(), owner = SP.who();
  const grow = ta => { ta.style.height = 'auto'; ta.style.height = Math.max(64, ta.scrollHeight + 4) + 'px'; };
  const prog = () => { const n = boxes.filter(t => t.value.trim()).length; const p = $('prog'); if (p) p.textContent = n + ' of ' + boxes.length + ' answered · ' + (n < boxes.length ? 'next question ↓' : 'send my answers ↓');
    boxes.forEach(t => t.parentNode.classList.toggle('has', !!t.value.trim())); status(); };
  // Each answer box says whether that answer has reached the teacher, and has its own Send button (it sends the whole page).
  let lastSent = {}, checks = () => {};
  const status = () => { boxes.forEach(t => { const q = t.parentNode, v = t.value.trim(), st = q.querySelector('.qst'); if (!st) return;
    const ok = v && lastSent[t.dataset.q] === v;
    q.classList.toggle('sent', !!ok); q.classList.toggle('unsent', !!v && !ok);
    st.textContent = !v ? 'Not answered yet' : ok ? 'Sent to your teacher ✓' : 'Saved on this device only: not sent yet'; }); checks(); };
  let dirty = false;
  boxes.forEach(ta => {
    const k = ta.parentNode.dataset.k; if (draft[k]) ta.value = draft[k];
    ta.addEventListener('input', () => { draft[k] = ta.value; dirty = true; SP.draft(DK, JSON.stringify(draft)); grow(ta); prog(); if (sent) msg('You have changes you haven’t sent yet.'); });
    grow(ta);
  });
  prog();
  dirty = Object.keys(draft).some(k => draft[k]);
  // The progress button jumps to the next unanswered question (or to Send when all are answered).
  const pb = $('prog');
  if (pb) pb.onclick = () => { const t = boxes.find(x => !x.value.trim()), to = t ? t.parentNode : $('send');
    to.scrollIntoView({ behavior: 'smooth', block: 'center' }); if (t) setTimeout(() => t.focus({ preventScroll: true }), 400); };

  // One submission: the section's questions in order, as "Q: question / A: answer" blocks (blank answers left out).
  const pack = () => boxes.filter(t => t.value.trim()).map(t => 'Q: ' + t.dataset.q + '\nA: ' + t.value.trim()).join('\n\n');
  const unpack = text => { const m = {}; String(text || '').split(/\n\n(?=Q: )/).forEach(b => { const x = /^Q: ([^\n]*)\nA: ([\s\S]*)$/.exec(b.trim()); if (x) m[x[1]] = x[2]; }); return m; };
  const msg = t => { const m = $('gmsg'); if (m) m.textContent = t; };
  let sent = false;
  const go = $('go');
  go.onclick = async () => {
    const text = pack();
    if (!text) { msg('Answer at least one question first.'); return; }
    if (!window.SP || !SP.user) { msg('Please sign in first. What you typed is still here.'); signin(); try { SP.signinPrompt(); } catch (e) {} return; }
    go.disabled = true; msg('Sending…');
    try {
      await SP.call('submit', { page: UP.page, title: (UP.name ? UP.name + ' ' : '') + UP.title, task: TASK, text });
      SP.draft(DK, ''); draft = {};
      dirty = false; sent = true; go.textContent = 'Send again';
      lastSent = {}; boxes.forEach(t => { if (t.value.trim()) lastSent[t.dataset.q] = t.value.trim(); }); status();
      resaveTicks();
      checklist();
      msg('Sent ' + when(new Date()) + '. You can change your answers and send again.');
      load(true);
    } catch (e) { msg(e.message); if (e.signin) signin(); }
    go.disabled = false;
  };
  // Not signed in, or the hour has run out: a Google button right here (the page's own is hidden inside the year page).
  function signin() { if ($('again')) return; const a = document.createElement('div'); a.id = 'again'; a.style.margin = '12px 0'; go.parentNode.insertAdjacentElement('afterend', a); SP.button(a); }
  // Called on every sign-in and sign-out. A different student gets a clean page with their own draft; words typed before signing in are kept.
  function swap() {
    const a = $('again'); if (a && SP.token()) { a.remove(); msg('You’re signed in. Now press Send.'); }
    const me = SP.who(); if (me === owner) return;
    const typed = owner ? {} : draft; owner = me; draft = Object.assign(stored(), typed);
    if (Object.keys(typed).length) { SP.draft(DK, JSON.stringify(draft)); try { sessionStorage.removeItem(DK); } catch (e) {} }
    dirty = Object.keys(draft).some(k => draft[k]); sent = false; lastSent = {}; go.textContent = 'Send my answers'; $('fb').innerHTML = ''; if (!a) msg('');
    boxes.forEach(t => { t.value = draft[t.parentNode.dataset.k] || ''; grow(t); }); prog();
  }
  // Send buttons under each answer send the whole page, then show the result next to that answer.
  document.querySelectorAll('.qsend').forEach(b => b.onclick = async () => {
    const st = b.parentNode.querySelector('.qst'), ta = b.closest('.qa').querySelector('textarea');
    if (!ta.value.trim()) { st.textContent = 'Write your answer first.'; return; }
    b.disabled = true; st.textContent = 'Sending…'; await go.onclick(); b.disabled = false;
    const box = b.closest('.qa').querySelector('.selfchk'); if (box && b.closest('.qa').classList.contains('sent')) box.open = true;
    if (!b.closest('.qa').classList.contains('sent')) st.textContent = $('gmsg').textContent;
  });
  // ---- self-check: once an answer has been sent, its model answer and a tick-list appear under it. The ticks are kept on the
  // device and saved on this page's latest submission (column K, one line per question: ✓✗✓ and the start of the question).
  const TK = 'up_ticks_' + UP.page;
  let models = null, ticks = {}, unsaved = false, tickTimer = 0, who = '';
  // Ticks belong to the student who made them: on a shared computer the next student starts with none.
  const mine = () => { const me = (window.SP && SP.user && SP.user.email) || ''; if (!me || me === who) return; who = me; ticks = {}; unsaved = false;
    try { const t = JSON.parse(localStorage.getItem(TK) || '{}') || {}; if (t.who === me) { ticks = t.ticks || {}; unsaved = !!t.unsaved; } } catch (e) {} };
  const keep = () => { try { localStorage.setItem(TK, JSON.stringify({ who, ticks, unsaved })); } catch (e) {} };
  // Each question is saved by its first 60 letters, or fewer on a page with many questions, so that the text always fits
  // (the server keeps 2000 characters). Longer again if two questions on the page start the same way.
  const tickKey = (x, rows) => { let n = Math.min(60, Math.floor(1880 / rows) - 7); while (n < x.q.length && models.some(y => y !== x && y.q.startsWith(x.q.slice(0, n)))) n++; return x.q.slice(0, n) + (x.q.length > n ? '…' : ''); };
  const tickText = () => { const rows = (models || []).filter(x => ticks[x.q] && lastSent[x.q]), all = rows.flatMap(x => x.c.map((c, i) => !!ticks[x.q][i]));
    return rows.length ? 'Self-check: ' + all.filter(Boolean).length + ' of ' + all.length + ' points ticked\n' + rows.map(x => x.c.map((c, i) => ticks[x.q][i] ? '✓' : '✗').join('') + ' ' + tickKey(x, rows.length)).join('\n') : ''; };
  const tickMsg = t => document.querySelectorAll('.selfchk .tmsg').forEach(m => { m.textContent = ticks[m.closest('.qa').querySelector('textarea').dataset.q] ? t : ''; });
  async function saveTicks() {
    clearTimeout(tickTimer); const self = tickText(); if (!self || !window.SP || !SP.user) return;
    try { await SP.call('selfcheck', { page: UP.page, task: TASK, self }); if (tickText() === self) { unsaved = false; keep(); tickMsg('Saved. Your teacher can see your ticks.'); } }
    catch (e) { tickMsg('Your ticks are only on this device for now: ' + e.message); }
  }
  // A new submission starts without ticks, so put them on it straight away.
  const resaveTicks = () => { mine(); if (Object.keys(ticks).length) { unsaved = true; keep(); saveTicks(); } };
  // Ticks made on another device come back with the checklist's 'portal' call.
  window.UPself = text => { mine(); if (!models || unsaved || !text) return;
    String(text).split('\n').slice(1).forEach(l => { const m = /^([✓✗]+) (.*?)…?$/.exec(l), x = m && (models.find(y => y.q === m[2]) || models.find(y => y.q.startsWith(m[2]))); if (x) ticks[x.q] = [...m[1]].map(c => c === '✓'); });
    keep(); checks(); };
  checks = () => { if (!models) return; mine(); boxes.forEach(ta => {
    const q = ta.dataset.q, qa = ta.parentNode, x = models.find(y => y.q === q); if (!x) return;
    let d = qa.querySelector('.selfchk');
    if (!lastSent[q]) { if (d) d.remove(); return; }
    if (!d) {
      d = document.createElement('details'); d.className = 'selfchk';
      d.innerHTML = `<summary>Check your answer</summary><p class="ak">Model answer</p><p class="mod">${x.m}</p><p class="ak">Tick what your answer covered</p>`
        + x.c.map((c, i) => `<label><input type="checkbox" data-i="${i}"><span>${c}</span></label>`).join('') + '<p class="tn"></p><p class="tmsg" role="status"></p>';
      d.addEventListener('change', () => { ticks[q] = [...d.querySelectorAll('input')].map(c => c.checked); unsaved = true; keep(); show(); tickMsg('Saving…'); clearTimeout(tickTimer); tickTimer = setTimeout(saveTicks, 1200); });
      qa.appendChild(d);
    }
    const show = () => { const t = ticks[q] || [], n = x.c.filter((c, i) => t[i]).length;
      d.querySelectorAll('input').forEach((c, i) => { c.checked = !!t[i]; });
      d.querySelector('summary').textContent = 'Check your answer' + (ticks[q] ? ' · ' + n + ' of ' + x.c.length : '');
      d.querySelector('.tn').textContent = !ticks[q] ? 'Your words can be different from the model: it is the ideas that count.' : n === x.c.length ? 'You covered everything. Ka pai!' : 'Something missing? Add it to your answer above, then send it again.'; };
    show();
  }); };
  if (UP.practice) fetch('practice.json?v=' + UP.practice).then(r => { if (!r.ok) throw 0; return r.json(); }).then(j => {
    models = j.models; checks(); mine(); if (unsaved) saveTicks(); if (window.UPselfText) window.UPself(window.UPselfText); quiz(j.quiz);
  }).catch(() => { const b = $('quizbox'); if (b) b.innerHTML = '<p>Couldn’t load the quiz. Refresh the page to try again.</p>'; });

  // ---- practice quiz: one question at a time, marked at once, with the reason and a link back to the part it came from.
  // The best score is kept on this device only.
  function quiz(all) {
    const box = $('quizbox'), QK = 'up_quiz_' + UP.page + '_' + (() => { if (window.SP && SP.view) return SP.who(); for (const k of ['sp_tok', 'gghs_pass']) try { const e = JSON.parse(localStorage.getItem(k)).email; if (e) return e; } catch (e) {} return ''; })(); if (!box || !all.length) return;
    const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    let best = -1; try { const v = localStorage.getItem(QK); if (v !== null) best = Number(v); } catch (e) {}
    const start = () => { box.innerHTML = `<div class="arow"><button type="button" class="btn alt" id="quizgo">${best < 0 ? 'Start the quiz' : 'Try the quiz again'}</button>${best < 0 ? '' : `<span class="amsg">Your best score: ${best} of ${all.length}</span>`}</div>`; $('quizgo').onclick = () => run(all); };
    function run(list) {
      let i = 0; const missed = [];
      const ask = () => {
        const x = list[i];
        box.innerHTML = `<p class="qzn">Question ${i + 1} of ${list.length}</p><div class="qzbar"><i style="width:${i / list.length * 100}%"></i></div><h4 class="qzq" tabindex="-1">${x.q}</h4><div class="qzo">`
          + mix(x.a.map((t, k) => ({ t, k }))).map(o => `<button type="button" data-k="${o.k}">${o.t}</button>`).join('') + '</div><div class="qzf" role="status"></div>';
        box.querySelector('.qzq').focus({ preventScroll: true });
        const bs = [...box.querySelectorAll('.qzo button')];
        bs.forEach(b => b.onclick = () => {
          const right = b.dataset.k === '0'; if (!right) missed.push(x);
          bs.forEach(c => { c.disabled = true; if (c.dataset.k === '0') c.classList.add('ok'); }); if (!right) b.classList.add('no');
          box.querySelector('.qzf').innerHTML = `<p><b>${right ? 'Correct.' : 'Not quite. The answer is “' + x.a[0] + '”.'}</b> ${x.w}</p>${right ? '' : `<p><a href="#${esc(x.s)}">Read this part again: ${esc(x.t)}</a></p>`}<button type="button" class="btn" id="quiznext">${i + 1 < list.length ? 'Next question' : 'See my score'}</button>`;
          $('quiznext').onclick = () => { i++; if (i < list.length) ask(); else end(); }; $('quiznext').focus({ preventScroll: true });
        });
      };
      const end = () => {
        const n = list.length - missed.length, whole = list.length === all.length;
        if (whole && n > best) { best = n; try { localStorage.setItem(QK, n); } catch (e) {} }
        box.innerHTML = `<p class="qzs" tabindex="-1">${n} of ${list.length}</p><p>${!missed.length ? (whole ? 'All correct. Ka pai!' : 'You got them all this time. Ka pai!') : 'Look back at the parts you missed, then practise those questions again.'}</p>`
          + (missed.length ? '<ul>' + [...new Map(missed.map(x => [x.s, x])).values()].map(x => `<li><a href="#${esc(x.s)}">${esc(x.t)}</a></li>`).join('') + '</ul>' : '')
          + `<div class="arow">${missed.length ? '<button type="button" class="btn alt" id="quizmiss">Practise the ones I missed</button>' : ''}<button type="button" class="btn ghost" id="quizall">Start again</button></div>`;
        if (missed.length) $('quizmiss').onclick = () => run(missed); $('quizall').onclick = () => run(all);
        box.querySelector('.qzs').focus({ preventScroll: true });
      };
      ask();
    }
    start();
  }
  async function load(justSent) {
    if (!window.SP || !SP.user) return;
    try {
      const j = await SP.portal();
      const it = (j.subs || []).filter(x => String(x.page) === UP.page && x.task === TASK); if (!it.length) return;
      const last = it[it.length - 1]; sent = true; go.textContent = 'Send again';
      lastSent = {}; const ls = unpack(last.answer); Object.keys(ls).forEach(q => lastSent[q] = String(ls[q]).trim());
      if (!dirty && !justSent) { const m = unpack(last.answer); boxes.forEach(t => { if (m[t.dataset.q] != null) { t.value = m[t.dataset.q]; grow(t); } }); prog(); }
      if (!justSent) msg(dirty ? 'You have changes you haven’t sent yet. Press Send again to send them.' : 'Sent ' + when(last.time) + (it.length > 1 ? ' (version ' + it.length + ')' : '') + '. Change your answers and send again any time.');
      const fb = it.filter(x => x.mark || x.comment).pop();
      if (fb && SP.sawFeedback) SP.sawFeedback([fb]);   // no longer new on the home page
      const mw = window.SP_MYWORK || '';
      $('fb').innerHTML = fb ? `<div class="fb"><b>Feedback from your teacher</b><br>${fb.mark ? '<b>Mark:</b> ' + esc(fb.mark) + '<br>' : ''}${esc(fb.comment)}</div>` : (mw ? `<p class="ah" style="margin-top:10px"><a href="${esc(mw)}" target="_top">See all your work on My work →</a></p>` : '');
    } catch (e) {}
  }
  if (window.SP) { SP.ready.push(() => { swap(); load(); }); if (SP.user) load(); }

  })();

  // ---- practice activities
  document.querySelectorAll('.act').forEach(A => {
    const kind = A.dataset.kind, m = A.querySelector('.amsg'), say = t => { m.textContent = t; };
    const clear = () => A.querySelectorAll('.ok,.no').forEach(e => e.classList.remove('ok', 'no'));
    if (kind === 'sort') {
      const pool = A.querySelector('.pool'); let sel = null;
      const pick = c => { if (sel === c) { c.setAttribute('aria-pressed', 'false'); sel = null; return; } if (sel) sel.setAttribute('aria-pressed', 'false'); sel = c; c.setAttribute('aria-pressed', 'true'); say('Now tap the box it belongs in.'); };
      A.querySelectorAll('.chip').forEach(c => c.addEventListener('click', e => { e.stopPropagation(); clear(); const b = c.closest('.bin'); if (sel && sel !== c && b) { b.click(); return; } pick(c); }));
      A.querySelectorAll('.bin').forEach(b => {
        b.addEventListener('click', () => { if (!sel) { say('Tap a card first.'); return; } b.querySelector('.in').appendChild(sel); sel.setAttribute('aria-pressed', 'false'); sel = null; say(''); });
        b.addEventListener('keydown', e => { if (e.target === b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); b.click(); } });
      });
      pool.addEventListener('click', () => { if (sel) { pool.appendChild(sel); sel.setAttribute('aria-pressed', 'false'); sel = null; } });
      A.querySelector('.rs').onclick = () => { clear(); sel = null; A.querySelectorAll('.chip').forEach(c => { c.setAttribute('aria-pressed', 'false'); pool.appendChild(c); }); say(''); };
      A.querySelector('.ck').onclick = () => { clear(); let ok = 0, n = 0, left = 0;
        A.querySelectorAll('.chip').forEach(c => { n++; const b = c.closest('.bin'); if (!b) { left++; return; } const g = b.dataset.b === c.dataset.b; c.classList.add(g ? 'ok' : 'no'); if (g) ok++; });
        say(ok === n ? 'All correct. Ka pai!' : ok + ' of ' + n + ' correct.' + (left ? ' Some cards are still to place.' : ' Move the red ones.')); };
    }
    if (kind === 'order') {
      const ol = A.querySelector('ol');
      ol.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; clear(); const li = b.closest('li');
        if (b.dataset.d === 'u' && li.previousElementSibling) ol.insertBefore(li, li.previousElementSibling);
        if (b.dataset.d === 'd' && li.nextElementSibling) ol.insertBefore(li.nextElementSibling, li);
        b.focus(); });
      A.querySelector('.rs').onclick = () => { clear(); [...ol.children].sort((a, b) => a.dataset.s - b.dataset.s).forEach(li => ol.appendChild(li)); say(''); };
      A.querySelector('.ck').onclick = () => { clear(); let ok = 0; const lis = [...ol.children];
        lis.forEach((li, i) => { const g = +li.dataset.i === i; li.classList.add(g ? 'ok' : 'no'); if (g) ok++; });
        say(ok === lis.length ? 'All in order. Ka pai!' : ok + ' of ' + lis.length + ' in the right place. Move the red ones.'); };
    }
    if (kind === 'match') {
      const rows = [...A.querySelectorAll('.mrow')];
      rows.forEach(r => r.querySelector('select').addEventListener('change', () => { r.classList.remove('ok', 'no'); say(''); }));
      A.querySelector('.rs').onclick = () => { clear(); rows.forEach(r => { r.querySelector('select').value = ''; }); say(''); };
      A.querySelector('.ck').onclick = () => { clear(); let ok = 0, left = 0;
        rows.forEach(r => { const v = r.querySelector('select').value; if (v === '') { left++; return; } const g = v === r.dataset.i; r.classList.add(g ? 'ok' : 'no'); if (g) ok++; });
        say(ok === rows.length ? 'All correct. Ka pai!' : ok + ' of ' + rows.length + ' correct.' + (left ? ' Some are still to choose.' : ' Change the red ones.')); };
    }
  });
  // ---- recall cards
  document.querySelectorAll('.rc .flip').forEach(b => b.addEventListener('click', () => {
    const a = b.nextElementSibling, open = a.hidden; a.hidden = !open; b.setAttribute('aria-expanded', open); b.textContent = open ? 'Hide answer' : 'Show answer';
  }));
  // Keep the class tracker node for this page in view on narrow screens.
  const on = document.querySelector('.node.on'); if (on && on.scrollIntoView) { const nin = on.parentNode; nin.scrollLeft = on.offsetLeft - nin.clientWidth / 2 + on.clientWidth / 2; }
  // ---- course menu at the side (units/menus.json): click a unit to open its sections, click a section to open its parts
  const CM = $('cmenu');
  if (CM) (() => {
    const body = $('cm-body'), tog = CM.querySelector('.cm-toggle'), row = CM.parentNode, inLms = window.parent !== window;
    const root = new URL(UP.page || UP.deep ? '../../../' : '../../', location.href).href, OFF = 'up_menu_off';
    const narrow = () => window.innerWidth < 900;
    let off = false; try { off = localStorage.getItem(OFF) === '1'; } catch (e) {}
    const show = open => { row.classList.toggle('menu-off', !open); tog.setAttribute('aria-expanded', open); place(); };
    tog.addEventListener('click', () => { const open = row.classList.contains('menu-off'); show(open);
      if (!narrow()) { off = !open; try { localStorage.setItem(OFF, off ? '1' : '0'); } catch (e) {} } });
    CM.addEventListener('keydown', e => { if (e.key === 'Escape' && narrow()) { show(false); tog.focus(); } });
    CM.addEventListener('click', e => {
      const t = e.target.closest('.cm-t');
      if (t) { const box = $(t.getAttribute('aria-controls')), open = !box.classList.contains('open');
        box.classList.toggle('open', open); t.setAttribute('aria-expanded', open);
        const li = t.parentNode; if (open && li.dataset.u && !li.classList.contains('mine')) fill(li.dataset.u, box);
        return; }
      const a = e.target.closest('a'); if (!a) return;
      if (narrow()) show(false);
      // Another unit's page, from inside the year page: open that unit's tab at that page.
      if (a.dataset.u && inLms && !e.ctrlKey && !e.metaKey && !e.shiftKey) try {
        const T = window.parent; if (!T.COURSES) return;
        const u = (T.COURSES[UP.year].units || []).find(x => x.id === a.dataset.u);
        e.preventDefault(); e.stopPropagation(); localStorage.setItem((window.SP && SP.view ? 'sv_emb:' : 'emb:') + (a.dataset.k || a.dataset.u), a.href);
        T.location.hash = 't' + ((u && u.terms) || [1])[0] + '/' + a.dataset.u + '/coursework'; T.scrollTo(0, 0);
      } catch (x) { location.href = a.href; }
    });
    // Another unit's sections come from its own task list, read the first time it is opened. A unit with topics (Ideologies)
    // shows the student's own topic, or every topic when they haven't chosen one.
    const got = {}; let choices = {};
    window.courseUnit = (id, f) => { got[id] = f; };
    const links = (id, o, key) => { let path = '';
      return o.pages.map(p => { const lab = p.path && p.path !== path ? `<span class="cm-lab">${esc(p.path)}${(o.paths || {})[p.path] ? ': ' + esc(o.paths[p.path]) : ''}</span>` : ''; path = p.path;
        return lab + `<a data-u="${esc(id)}" data-k="${esc(key)}" href="${esc(root + o.site + p.url)}">${esc(p.name)}</a>`; }).join(''); };
    function draw(id, inn) {
      const f = got[id], my = f.options && f.options.find(o => o.id === choices[id]);
      inn.innerHTML = '<div class="cm-parts">' + (my ? `<span class="cm-lab">My topic: ${esc(my.name)}</span>` + links(id, my, id + '/' + my.id)
        : f.options ? `<a href="${esc(root + UP.year + '/#hub')}" target="_top"><b>Choose my topic</b></a><span class="cm-lab">Look at a topic</span>` + f.options.map(o => `<a href="${esc(root + o.site)}" target="_top">${esc(o.name)}</a>`).join('')
        : links(id, f, id)) + '</div>';
    }
    function fill(id, box) {
      const inn = box.firstElementChild;
      if (got[id]) { draw(id, inn); return; }
      const sc = document.createElement('script');
      const fail = () => { sc.remove(); inn.innerHTML = '<p class="cm-wait">Couldn’t load this unit. Close it and try again.</p>'; };
      sc.src = root + 'units/' + id + '/tasks.js?v=' + new Date().toISOString().slice(0, 10); sc.onerror = fail;
      sc.onload = () => { const f = got[id]; if (f && (f.pages || f.options)) draw(id, inn); else fail(); };
      document.head.appendChild(sc);
    }
    // The student's unit choices arrive with the checklist: hide the units they didn't pick (never the one that is open).
    window.UPmenu = ch => { choices = ch;
      CM.querySelectorAll('.cm-unit[data-pick]').forEach(li => { const c = ch[li.dataset.pick]; li.hidden = !!c && c !== li.dataset.u && !li.classList.contains('mine'); });
      CM.querySelectorAll('.cm-unit:not(.mine)').forEach(li => { if (got[li.dataset.u]) draw(li.dataset.u, li.querySelector('.cm-in')); });
    };
    // Keep the menu on screen while the page scrolls. On its own the page uses position: sticky. Inside the year page the
    // frame is as tall as its page and the year page does the scrolling, so the menu is moved to match.
    const full = () => { try { return !!window.parent.document.fullscreenElement; } catch (e) { return false; } };
    const parts = [...document.querySelectorAll('article.sec[id], #topicquiz, .send[id]')];
    function place() {
      let top = 0, vh = window.innerHeight; const own = !inLms || full();
      if (!own) try { const r = window.frameElement.getBoundingClientRect(); top = Math.max(0, -r.top); vh = Math.min(window.parent.innerHeight, r.bottom) - Math.max(0, r.top); } catch (e) {}
      const rr = row.getBoundingClientRect();
      // Standalone: the header above takes room until it has scrolled away.
      const seen = own ? Math.max(0, rr.top) : Math.max(0, rr.top - top);
      const gap = narrow() ? 8 : 16;
      body.style.maxHeight = Math.max(180, vh - seen - tog.offsetHeight - gap * 2 - 8) + 'px';
      const y = own ? 0 : Math.max(0, Math.min(top - rr.top, rr.height - CM.offsetHeight));
      CM.style.transform = y ? 'translateY(' + y + 'px)' : '';
      // Mark the part being read.
      let cur = ''; parts.forEach(p => { if (p.getBoundingClientRect().top - (own ? 0 : top) < 160) cur = p.id; });
      CM.querySelectorAll('.cm-sec.here a').forEach(a => a.classList.toggle('on', (a.dataset.s || '') === cur));
    }
    let tick = 0; const later = () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; place(); }); };
    window.addEventListener('scroll', later, { passive: true }); window.addEventListener('resize', later);
    if (inLms) try { const T = window.parent, w = () => later();
      T.addEventListener('scroll', w, { passive: true }); T.addEventListener('resize', w);
      window.addEventListener('pagehide', () => { T.removeEventListener('scroll', w); T.removeEventListener('resize', w); });
    } catch (e) {}
    if (window.ResizeObserver) new ResizeObserver(later).observe(row);
    let wasNarrow = narrow();
    window.addEventListener('resize', () => { if (narrow() !== wasNarrow) { wasNarrow = narrow(); show(!wasNarrow && !off); } });
    show(!wasNarrow && !off);
    // Open with this unit's name at the top, or this section when it is too far down to see both.
    const mine = CM.querySelector('.cm-unit.mine'), here = CM.querySelector('.cm-sec.here'), y = e => e.getBoundingClientRect().top, fh = (CM.querySelector('.cm-find') || {}).offsetHeight || 0;
    if (mine) body.scrollTop = here && y(here) - y(mine) > body.clientHeight / 2 ? y(here) - y(body) - (fh || 70) : y(mine) - y(body) - fh;
    // Pictures push the page down as they load, and inside the year page the frame only gets its full height after loading,
    // so go to the chosen part again once everything is in.
    const to = location.hash && document.getElementById(location.hash.slice(1));
    if (to) {
      if (inLms) history.replaceState(null, '', location.pathname + location.search);
      if (!inLms || /\/units\//.test(document.referrer)) window.addEventListener('load', () => setTimeout(() => to.scrollIntoView({ block: 'start' }), inLms ? 450 : 50));
    }
  })();
  // ---- key words (@key lines in pages.txt): point at a highlighted word and its meaning floats above it (below when there
  // is no room above). A click does the same; Esc or pointing away closes it.
  if (document.querySelector('.kw')) (() => {
    const tip = document.createElement('div'); tip.className = 'kwtip'; tip.id = 'kwtip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true;
    document.body.appendChild(tip);
    let on = null, timer = 0;
    const hide = () => { clearTimeout(timer); if (on) { on.classList.remove('on'); on.removeAttribute('aria-describedby'); } on = null; tip.hidden = true; };
    const later = () => { clearTimeout(timer); timer = setTimeout(hide, 180); };
    // The top edge of what the reader can see: under this page's own sticky bar, or the top of the year page's window.
    const seenTop = () => { let t = 0; try { if (window.frameElement && !window.parent.document.fullscreenElement) t = Math.max(0, -window.frameElement.getBoundingClientRect().top); } catch (e) {}
      const bar = document.querySelector('.nodes'), b = bar && bar.getBoundingClientRect(); return b && b.top <= t + 1 && b.bottom > t ? b.bottom : t; };
    const show = k => {
      clearTimeout(timer); if (on === k) return; hide(); on = k; k.classList.add('on'); k.setAttribute('aria-describedby', 'kwtip');
      tip.innerHTML = '<b>' + esc(k.dataset.w) + '</b>' + esc(k.dataset.m); tip.style.left = tip.style.top = '0'; tip.hidden = false;
      const r = k.getClientRects()[0], w = tip.offsetWidth, h = tip.offsetHeight, W = document.documentElement.clientWidth;
      tip.style.left = Math.max(12, Math.min(W - w - 12, r.left + r.width / 2 - w / 2)) + window.scrollX + 'px';
      tip.style.top = (r.top - h - 8 < seenTop() ? k.getBoundingClientRect().bottom + 8 : r.top - h - 8) + window.scrollY + 'px';
    };
    document.querySelectorAll('.kw').forEach(k => { k.addEventListener('mouseenter', () => show(k)); k.addEventListener('mouseleave', later); k.addEventListener('click', e => { e.stopPropagation(); show(k); }); });
    tip.addEventListener('mouseenter', () => clearTimeout(timer)); tip.addEventListener('mouseleave', later);
    document.addEventListener('click', e => { if (!tip.contains(e.target)) hide(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
  })();
  // ---- search box at the top of the course menu: looks through every unit's search.json (made by build.py; the units are
  // listed in units/search-units.json). Key words and their meanings come first, then every part of a booklet that has all the
  // words typed: this unit, then the rest of the year, then the other years. Accents don't matter.
  if ($('cm-q')) (() => {
    const CM = $('cmenu'), inLms = window.parent !== window, box = $('cm-q'), res = $('cm-res'), body = $('cm-body'), root = new URL(UP.page || UP.deep ? '../../' : '../', location.href).href, FK = 'up_find';
    // One letter in, one letter out, so places in the folded text are places in the real text.
    const fold = s => s.toLowerCase().replace(/[^\x00-\x7f]/g, c => c === '‘' || c === '’' ? "'" : c === '“' || c === '”' ? '"' : c.normalize('NFD')[0]);
    const words = q => [...new Set(fold(q).match(/[\p{L}\p{N}]+(?:'[\p{L}]+)*/gu) || [])].filter((w, i, a) => w.length > 1 || a.length === 1);
    const rx = ws => new RegExp('(?<![\\p{L}\\p{N}])(?:' + [...ws].sort((a, b) => b.length - a.length).join('|') + ')', 'gu');
    const hits = (f, ws) => [...f.matchAll(rx(ws))];
    const has = (f, ws) => ws.every(w => rx([w]).test(f));
    const marked = (s, ws) => { let o = '', at = 0; hits(fold(s), ws).forEach(m => { o += esc(s.slice(at, m.index)) + '<mark>' + esc(s.slice(m.index, m.index + m[0].length)) + '</mark>'; at = m.index + m[0].length; }); return o + esc(s.slice(at)); };
    const snip = (p, ws) => { if (!p.x) return ''; const m = hits(p.f, ws)[0]; if (!m) return esc(p.x.slice(0, 110)) + '…';
      let a = Math.max(0, m.index - 50), b = Math.min(p.x.length, m.index + 90);
      if (a) a = p.x.indexOf(' ', a) + 1; if (b < p.x.length) b = Math.max(p.x.lastIndexOf(' ', b), m.index + m[0].length);
      return (a ? '…' : '') + marked(p.x.slice(a, b), ws) + (b < p.x.length ? '…' : ''); };
    const day = '?v=' + new Date().toISOString().slice(0, 10), get = u => fetch(root + u + day).then(r => { if (!r.ok) throw 0; return r.json(); });
    let units = null, loading = null, choices = {}, timer = 0; const all = new Set();
    // This unit first, then the same year, then the others. Each unit's text is read once, the first time the box is used.
    const load = () => loading || (loading = get('search-units.json').then(l => {
      const near = u => u.id === UP.unit ? 0 : u.id.split('-')[0] === UP.year ? 1 : 2;
      units = l.map((u, i) => ({ ...u, near: near(u), i })).sort((a, b) => a.near - b.near || a.i - b.i);
      units.forEach(u => get(u.id + '/search.json').then(j => { j.parts.forEach(p => { p.f = fold(p.x); p.ft = fold(p.t + ' ' + p.s); }); u.keys = j.keys; u.parts = j.parts; }).catch(() => { u.failed = true; }).then(later));
    }).catch(() => { loading = null; units = null; if (box.value.trim()) res.innerHTML = '<p>Couldn’t load the search. Type again to retry.</p>'; }));
    const later = () => { clearTimeout(timer); timer = setTimeout(run, 120); };
    // Where a result opens. Inside the year page, a unit of the same year opens in its own tab (data-u and data-k are read by the
    // course menu's click handler); a unit this student doesn't have as a tab, or another year's, opens as a page of its own.
    const link = (u, p) => { let at = '';
      if (u.near && inLms) { const m = /^(y\d+-[a-z]+)-(.+)$/.exec(u.id), id = m ? m[1] : u.id, li = CM.querySelector('.cm-unit[data-u="' + id + '"]');
        at = u.near === 1 && li && !li.hidden && (m ? choices[id] === m[2] : !li.dataset.pick || choices[li.dataset.pick] === id) ? ` data-u="${esc(id)}" data-k="${esc(m ? id + '/' + m[2] : id)}"` : ' target="_top"'; }
      return `<a href="${esc(root + u.id + '/' + p.u)}"${at}>`; };
    function run() {
      const q = box.value.trim(), ws = words(q);
      if (!ws.length) { body.classList.remove('finding'); res.hidden = true; res.innerHTML = ''; all.clear(); return; }
      body.classList.add('finding'); res.hidden = false; load();
      if (!units) { res.innerHTML = '<p>Searching…</p>'; return; }
      const ready = units.filter(u => u.parts), keys = [], seen = new Set();
      ready.forEach(u => u.keys.forEach(k => { const f = k.w.map(fold); if (f.some(w => seen.has(w)) || !f.some(w => has(w, ws))) return; f.forEach(w => seen.add(w));
        keys.push({ k, u, n: f.some(w => w === fold(q)) ? 0 : 1 }); }));
      keys.sort((a, b) => a.n - b.n);
      let total = 0;
      const out = ready.map(u => {
        const parts = u.parts.filter(p => has(p.f + ' ' + p.ft, ws)).map((p, i) => ({ p, i, n: hits(p.f, ws).length + (has(fold(p.t), ws) ? 100 : 0) })).sort((a, b) => b.n - a.n || a.i - b.i);
        if (!parts.length) return ''; total += parts.length;
        const max = all.has(u.id) ? parts.length : u.near ? 3 : 8;
        return `<h4>${esc(u.name)}<small>${u.near ? esc(u.year) + ' · ' : 'This unit · '}${parts.length} ${parts.length === 1 ? 'part' : 'parts'}</small></h4>`
          + parts.slice(0, max).map(({ p }) => `${link(u, p)}<small>${esc(p.n)}${/\./.test(p.n) ? '' : '.'} ${esc(p.s)}</small><b>${marked(p.t, ws)}</b><span>${snip(p, ws)}</span></a>`).join('')
          + (parts.length > max ? `<button type="button" class="cm-more" data-all="${esc(u.id)}">Show all ${parts.length} in ${esc(u.name)}</button>` : ''); }).join('');
      const wait = units.some(u => !u.parts && !u.failed), lost = units.filter(u => u.failed);
      res.innerHTML = keys.slice(0, 4).map(({ k, u }) => `<div class="kr"><b>${marked(k.w[0], ws)}</b>${esc(k.m)}${u.near ? `<small>From ${esc(u.name)}</small>` : ''}</div>`).join('')
        + (wait ? '<p>Searching the other booklets…</p>' : !total ? `<p>${keys.length ? 'Not in the reading.' : 'Nothing found for “' + esc(q) + '”. Check the spelling, or try one word.'}</p>` : '')
        + (lost.length ? `<p>Couldn’t search: ${esc(lost.map(u => u.name).join(', '))}.</p>` : '') + out;
    }
    const oldMenu = window.UPmenu; window.UPmenu = ch => { choices = ch; if (oldMenu) oldMenu(ch); if (box.value) run(); };
    box.addEventListener('focus', () => load()); box.addEventListener('input', () => { all.clear(); body.scrollTop = 0; later(); });
    box.addEventListener('keydown', e => { if (e.key === 'Escape' && box.value) { e.stopPropagation(); box.value = ''; run(); }
      if (e.key === 'Enter') { run(); const a = res.querySelector('a'); if (a) a.click(); } });
    // Opening a result: keep the search in the box, and light up the words in that part of the page.
    const light = (id, q) => {
      const art = $(id), ws = words(q); if (!art || !ws.length) return;
      const rs = [], tw = document.createTreeWalker(art, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentNode.closest('p,blockquote,figcaption,h3,td,th') && !n.parentNode.closest('.act,.qa,.tmap') ? 1 : 2 });
      while (tw.nextNode()) { const n = tw.currentNode; hits(fold(n.data), ws).forEach(m => { const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); rs.push(r); }); }
      if (window.Highlight && window.CSS && CSS.highlights) CSS.highlights.set('found', new Highlight(...rs));
      const first = rs.find(r => !r.startContainer.parentNode.closest('h3')) || rs[0];
      if (first) first.startContainer.parentNode.scrollIntoView({ block: 'center' });
    };
    res.addEventListener('click', e => { const more = e.target.closest('.cm-more'); if (more) { all.add(more.dataset.all); run(); return; }
      const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const to = new URL(a.href), id = to.hash.slice(1), here = to.pathname === location.pathname.replace(/index\.html$/, '');
      if (here) { e.preventDefault(); light(id, box.value); }
      else try { sessionStorage.setItem(FK, JSON.stringify([to.pathname, id, box.value])); } catch (x) {} });
    let was = null; try { was = JSON.parse(sessionStorage.getItem(FK)); sessionStorage.removeItem(FK); } catch (e) {}
    if (was && was[0] === location.pathname.replace(/index\.html$/, '')) { box.value = was[2]; run();
      const go = () => setTimeout(() => light(was[1], was[2]), 550); if (document.readyState === 'complete') go(); else window.addEventListener('load', go); }
  })();
  // ---- click any picture or thinking map to zoom. Opens over the whole screen, also when the page sits inside
  // the year page's frame (the overlay is drawn in the top window when it is the same site).
  const zoomImgs = document.querySelectorAll('main img, .pic img, .tmap img, .hero img, article img');
  const zoom = (src, alt) => {
    let W = window; try { if (window.top !== window && window.top.document.body) W = window.top; } catch (e) { W = window; }
    const D = W.document, old = D.getElementById('up-zoom'); if (old) old.remove();
    const o = D.createElement('div'); o.id = 'up-zoom'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Picture, zoomed');
    o.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(20,14,8,.92);overflow:auto;display:flex;align-items:center;justify-content:center;cursor:zoom-out';
    const im = D.createElement('img'); im.src = src; im.alt = alt || '';
    const fit = 'max-width:96vw;max-height:92vh;width:auto;height:auto;background:#fff;border-radius:8px;cursor:zoom-in;margin:auto';
    im.style.cssText = fit; let big = false;
    im.addEventListener('click', e => { e.stopPropagation(); big = !big;
      if (big) { const w = Math.max(im.naturalWidth, W.innerWidth * 1.6); im.style.cssText = 'width:' + w + 'px;max-width:none;max-height:none;height:auto;background:#fff;border-radius:8px;cursor:zoom-out;margin:auto'; o.style.alignItems = 'flex-start'; o.style.justifyContent = 'flex-start'; }
      else { im.style.cssText = fit; o.style.alignItems = 'center'; o.style.justifyContent = 'center'; } });
    const x = D.createElement('button'); x.type = 'button'; x.textContent = '✕ Close'; x.setAttribute('aria-label', 'Close');
    x.style.cssText = 'position:fixed;top:14px;right:14px;font:600 18px system-ui,sans-serif;padding:10px 16px;border:0;border-radius:999px;background:#f3ecdc;color:#222;cursor:pointer;z-index:1';
    const tip = D.createElement('div'); tip.textContent = 'Click the picture to zoom in more. Click outside or press Esc to close.';
    tip.style.cssText = 'position:fixed;bottom:12px;left:50%;transform:translateX(-50%);font:15px system-ui,sans-serif;color:#f3ecdc;background:rgba(0,0,0,.5);padding:6px 12px;border-radius:999px';
    const close = () => { o.remove(); D.removeEventListener('keydown', key); };
    const key = e => { if (e.key === 'Escape') close(); };
    o.addEventListener('click', close); x.addEventListener('click', close); D.addEventListener('keydown', key);
    o.append(im, x, tip); D.body.appendChild(o); x.focus();
  };
  zoomImgs.forEach(img => {
    if (img.closest('a') || img.dataset.nozoom !== undefined) return;
    img.classList.add('zoomable'); img.tabIndex = 0; img.setAttribute('role', 'button');
    img.title = 'Click to zoom';
    img.addEventListener('click', () => zoom(img.currentSrc || img.src, img.alt));
    img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); zoom(img.currentSrc || img.src, img.alt); } });
  });
})();
