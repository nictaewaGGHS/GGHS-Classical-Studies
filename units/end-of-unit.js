/* End of unit page (<unit>/end/, made by tools/unit-pages/build.py from an @endpage line in pages.txt).
   Part 1, Looking at me: always sent with the student's name. Part 2, Looking at the unit: the student can hide their name.
   Each part has its own Send button and can be changed and sent again. Until then it is saved on this device, for that student only.
   Server actions: endunit (read my own), endreflect, endreview. Quiz scores come from this device and are never sent. */
(() => {
  const UP = window.UP, box = document.getElementById('endunit'), DK = 'eu_draft_' + UP.unit;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const RATE = ['Not yet', 'A bit', 'Mostly', 'Very sure'];
  // The same ids are in server/Code.gs (END_HELPED) and teacher/analytics.js: change them together.
  const HELPED = { booklet: 'The booklet', talk: 'Talking in class', quiz: 'Practice quizzes', games: 'The games', videos: 'Videos' };
  const blank = () => ({ r: { sure: {}, proud: '', feedback: '', goal: '' }, v: { helped: [], dragged: '', change: '', hide: false } });
  const ACTION = { r: 'endreflect', v: 'endreview' };
  let S = blank(), dirty = {}, sent = {}, note = {}, owner = SP.who(), portal = null;
  const stored = () => { try { return JSON.parse(SP.draft(DK) || '{}') || {}; } catch (e) { return {}; } };
  const keep = () => SP.draft(DK, dirty.r || dirty.v ? JSON.stringify({ r: dirty.r ? S.r : undefined, v: dirty.v ? S.v : undefined }) : '');
  const useDraft = () => { const d = stored(); ['r', 'v'].forEach(k => { if (d[k]) { S[k] = Object.assign(blank()[k], d[k]); dirty[k] = true; } }); };

  const best = p => { try { const v = localStorage.getItem('up_quiz_' + p + '_' + SP.who()); return v === null ? null : Number(v); } catch (e) { return null; } };
  const mine = p => ((portal && portal.subs) || []).filter(x => String(x.page) === p && x.task === (UP.task || 'Page answers'));
  const said = x => (x.mark ? 'Mark: ' + x.mark : '') + (x.mark && x.comment ? '\n' : '') + (x.comment || '');
  function results(s) {
    const ask = s.pages.filter(p => !p.read), n = ask.filter(p => mine(p.id).length).length, all = ask.length,   // read: a page with no questions
      done = s.pages.filter(p => p.quiz && best(p.id) !== null);
    const out = [s.part ? s.short : '', !SP.user || !all ? '' : !portal ? 'Checking…' : portal.error ? '' : all === 1 ? (n ? '✓ Answers sent' : 'Answers not sent') : (n === all ? '✓ ' : '') + n + ' of ' + all + ' pages sent'];
    if (done.length) out.push((done.length > 1 ? 'Best quiz scores: ' : 'Best quiz score: ') + done.reduce((a, p) => a + best(p.id), 0) + ' of ' + done.reduce((a, p) => a + p.quiz, 0));
    return out.filter(Boolean).join(' · ');
  }
  function feedback() {
    if (!SP.user) return '';
    if (!portal) return '<p class="eu-hint">Looking for your feedback…</p>';
    if (portal.error) return '<p class="eu-hint">Couldn’t load your feedback just now. It is on My work.</p>';
    const list = [].concat(...UP.secs.map(s => s.pages)).map(s => ({ n: s.name, x: mine(s.id).filter(x => x.mark || x.comment).pop() })).filter(y => y.x);
    Object.keys(portal.docs || {}).forEach(a => { const d = portal.docs[a], t = (portal.assess || {})[a]; if ((a === UP.unit || a.replace(/\d+$/, '') === UP.unit) && (d.mark || d.comment)) list.push({ n: (t && (t.part || t.title)) || 'Assessment', x: d }); });
    return list.length ? '<p class="eu-hint">Feedback your teacher gave you in this unit:</p>' + list.map(y => `<div class="eu-fb"><b>${esc(y.n)}</b>\n${esc(said(y.x))}</div>`).join('')
      : '<p class="eu-hint">There is no written feedback on the site for this unit yet. You can write about feedback you were given in class.</p>';
  }
  const area = (k, f, q, hint) => `<label class="eu-q" for="eu-${f}">${q}</label>${hint ? `<p class="eu-hint">${hint}</p>` : ''}<textarea class="eu-box" id="eu-${f}" data-k="${k}" data-f="${f}" maxlength="1500" rows="2">${esc(S[k][f])}</textarea>`;
  const foot = (k, label) => `<div class="arow"><button type="button" class="btn alt" data-send="${k}">${sent[k] ? 'Send again' : label}</button><span class="amsg" role="status" data-msg="${k}"></span></div>`;
  function say(k, t) { if (t !== undefined) note[k] = t; const m = box.querySelector(`[data-msg="${k}"]`); if (m) m.textContent = note[k] || (dirty[k] ? 'Saved on this device only: not sent yet' : sent[k] ? 'Sent to your teacher ✓' : ''); }
  function draw() {
    box.innerHTML = `<article class="sec" id="me"><div class="sh"><h3>Part 1: Looking at me</h3></div>
        <p class="eu-who"><b>Who can read this:</b> you and your teacher. Your teacher sees your name with it. Nobody else in the class can see it.</p>
        <p><b>How sure do you feel about each ${UP.secs[0].part ? 'part' : 'section'}?</b> One tap each. Your own results are beside it.${UP.secs.some(s => s.pages.some(p => p.quiz)) ? ' Quiz scores are from this computer, and only you can see them.' : ''}</p>
        ${UP.secs.map(s => `<div class="eu-row"><div class="eu-s"><a href="${esc(s.url)}">${esc(s.name)}</a><span data-res="${esc(s.id)}">${esc(results(s))}</span></div>
          <div class="eu-taps" role="radiogroup" aria-label="${esc(s.name)}: how sure?">${RATE.map((t, i) => `<label><input type="radio" name="${esc(s.id)}" value="${i + 1}"${S.r.sure[s.id] === i + 1 ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></div>`).join('')}
        ${area('r', 'proud', 'What are you proudest of?')}
        <div id="eu-fbs" style="margin-top:22px">${feedback()}</div>
        ${area('r', 'feedback', 'What feedback did you get, and what did you do with it?')}
        ${UP.last ? area('r', 'goal', 'One thing you’ll do differently next time') : area('r', 'goal', 'One thing you’ll do differently next unit', 'This will pop up at the start of your next unit, to remind you.')}
        ${foot('r', 'Send part 1')}</article>
      <article class="sec" id="unit"><div class="sh"><h3>Part 2: Looking at the unit</h3></div>
        <p class="eu-who"><b>Who can read this:</b> your teacher. Nobody else in the class can see it. You choose whether your name is on it.</p>
        <p id="eu-hq"><b>What helped you learn most?</b> Tap as many as you like.</p>
        <div class="eu-taps" role="group" aria-labelledby="eu-hq">${Object.keys(HELPED).map(h => `<label><input type="checkbox" data-h="${h}"${S.v.helped.indexOf(h) >= 0 ? ' checked' : ''}><span>${HELPED[h]}</span></label>`).join('')}</div>
        ${area('v', 'dragged', 'What dragged, or lost you?')}
        ${area('v', 'change', 'One thing to change for next year')}
        <label class="eu-hide"><input type="checkbox" id="eu-hide"${S.v.hide ? ' checked' : ''}><span>Don’t show my name on part 2<small>Your teacher will see your answers without your name. In a small class they may still guess who wrote it, so only write what you are happy for them to read.</small></span></label>
        ${foot('v', 'Send part 2')}</article>`;
    say('r'); say('v');
  }
  const fill = () => { UP.secs.forEach(s => { const e = box.querySelector(`[data-res="${s.id}"]`); if (e) e.textContent = results(s); }); const f = document.getElementById('eu-fbs'); if (f) f.innerHTML = feedback(); };
  const changed = k => { dirty[k] = true; note[k] = ''; keep(); say(k); };
  box.addEventListener('input', e => { const t = e.target;
    if (t.dataset.f) { S[t.dataset.k][t.dataset.f] = t.value; changed(t.dataset.k); }
    else if (t.type === 'radio') { S.r.sure[t.name] = +t.value; changed('r'); }
    else if (t.dataset.h) { S.v.helped = [...box.querySelectorAll('[data-h]:checked')].map(x => x.dataset.h); changed('v'); }
    else if (t.id === 'eu-hide') { S.v.hide = t.checked; changed('v'); } });
  box.addEventListener('click', async e => {
    const b = e.target.closest('[data-send]'); if (!b) return;
    const k = b.dataset.send, was = JSON.stringify(S[k]), me = owner, d = S[k];
    if (![d.proud, d.feedback, d.goal, d.dragged, d.change].some(x => x && x.trim()) && !Object.keys(d.sure || {}).length && !(d.helped || []).length) { say(k, 'Fill in at least one thing first.'); return; }
    b.disabled = true; say(k, 'Sending…');
    try {
      await SP.call(ACTION[k], Object.assign({ unit: UP.unit }, JSON.parse(was)));
      if (owner !== me) return;
      sent[k] = true; if (JSON.stringify(S[k]) === was) dirty[k] = false; keep(); say(k, ''); b.textContent = 'Send again';
    } catch (x) { if (owner === me) { say(k, x.message === 'Unknown action.' ? 'Not sent: the answers server needs its update first. What you wrote is still here.' : 'Not sent. ' + x.message); if (x.signin) signin(b); } }
    b.disabled = false;
  });
  // The sign-in has run out: a Google button right here (the page's own is hidden inside the year page).
  function signin(b) { if (document.getElementById('again')) return; const a = document.createElement('div'); a.id = 'again'; a.style.margin = '12px 0'; b.parentNode.insertAdjacentElement('afterend', a); SP.button(a); }

  async function load() {
    if (!SP.user) return; const me = owner;
    SP.portal().catch(e => ({ error: e.message })).then(p => { if (owner === me) { portal = p; fill(); if (window.UPmenu && p.choices) window.UPmenu(p.choices); } });
    let j = null;
    for (let n = 0; n < 2 && !j; n++) try { j = await SP.call('endunit', { unit: UP.unit }); } catch (e) { if (n || e.signin || /Unknown action/.test(e.message)) return; }
    if (owner !== me) return;
    // What was sent before fills the page, unless this device has newer changes that were never sent.
    [['r', j.reflect], ['v', j.review]].forEach(([k, x]) => { if (!x) return; sent[k] = true; if (!dirty[k]) { const b = blank()[k]; Object.keys(b).forEach(f => { b[f] = x[f] == null ? b[f] : x[f]; }); S[k] = b; } });
    const f = document.activeElement, id = f && f.dataset && f.dataset.f && f.id, at = id && [f.selectionStart, f.selectionEnd];
    draw(); if (id) { const t = document.getElementById(id); t.focus({ preventScroll: true }); t.setSelectionRange(...at); }
  }
  // A different student signs in on this computer: their own page. Words typed before signing in are kept.
  let last = SP.user && SP.user.email;
  SP.ready.push(() => {
    const a = document.getElementById('again'); if (a && SP.token()) { a.remove(); say('r', ''); say('v', ''); }
    const me = SP.who();
    if (me !== owner) {
      const keepOld = !owner && (dirty.r || dirty.v); owner = me; portal = null; sent = {}; note = {};
      if (keepOld) { try { sessionStorage.removeItem(DK); } catch (e) {} keep(); } else { S = blank(); dirty = {}; useDraft(); }
      draw();
    }
    const now = SP.user && SP.user.email; if (now && now !== last) load(); last = now;
  });
  useDraft(); draw(); load();
})();
