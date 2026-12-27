/* Class discussion and Peer marking on the year pages (two tabs, shown only while the teacher has something there for that year).
   year.js calls Together.mount(box, 'talk' or 'peer', year). The teacher's side is teacher/together.js; the server's is talk_ and peer_ in Code.gs.
   Students see classmates' first names and last initials in a discussion, and no names at all in peer marking. */
window.Together = (() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const when = t => { const d = new Date(t); return isNaN(d) || !t ? '' : d.toLocaleString('en-NZ', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }); };
  const LONGEST = 4000, plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  const why = e => /Unknown action/.test(e.message) ? 'The answers server needs its update first.' : e.message;
  const CSS = `.tg-said{white-space:pre-wrap;overflow-wrap:anywhere;font:19px/1.55 Georgia,serif;margin:4px 0}.tg-q{font:400 26px/1.3 Georgia,serif;overflow-wrap:anywhere;margin:0 0 6px}.tg-q .ntext{font:inherit}
    .tg-post{background:#fff;border:1px solid #e3d6c2;border-radius:10px;padding:12px 16px;margin-top:12px}.tg-post.boss{border-left:6px solid #cf7a3c}.tg-post.hid{background:#f0e6d4;border-style:dashed}
    .tg-replies{margin:0 0 0 28px}.tg-post .row{margin-top:6px}.tg-post textarea{min-height:90px}[data-q]>details{margin-top:12px}.tg-lk{border:0;background:none;padding:6px 0;font:700 16px Arial,sans-serif;color:#8a4a1a;text-decoration:underline;cursor:pointer}.tg-lk:hover{color:#140e0b}
    .tg-ticks{list-style:none;margin:8px 0;padding:0}.tg-ticks li{padding:5px 0}.tg-ticks li::before{content:"○ ";color:#7a6a5a;font-weight:700}.tg-ticks li.y::before{content:"✓ ";color:#2d6b30}
    .tg-ck{display:flex;gap:10px;align-items:flex-start;padding:7px 0;cursor:pointer}.tg-ck input{flex:none;width:22px;height:22px;margin:3px 0 0}
    .tg-lab{display:block;font-weight:700;margin-top:14px}.tg-lab textarea{min-height:80px;margin-top:4px;font-weight:400}@media(max-width:600px){.tg-replies{margin-left:12px}}`;
  function css() { if (document.getElementById('tgcss')) return; const s = document.createElement('style'); s.id = 'tgcss'; s.textContent = CSS; document.head.appendChild(s); }
  const ticked = (all, on) => `<ul class="tg-ticks">${all.map((t, i) => `<li class="${on[i] ? 'y' : ''}">${esc(t)}<span class="msg">${on[i] ? '' : ' (not ticked)'}</span></li>`).join('')}</ul>`;

  function mount(box, kind, year) {
    css();
    const key = () => [kind, year, SP.user ? SP.who() : ''].join();
    if (box.dataset.tg === key() && box.firstChild) return;   // already open: what is being typed stays
    box.dataset.tg = key();
    let list = null, err = '', reply = '', edit = '', note = {};   // note: { which box: its message }
    const here = () => box.isConnected && box.dataset.tg === key();
    const DK = k => 'tg_' + k, draft = (k, v) => SP.draft(DK(k), v);
    const area = (k, label, was) => `<textarea data-k="${esc(k)}" maxlength="${LONGEST}" aria-label="${esc(label)}">${esc(draft(k) || was || '')}</textarea>`;
    const val = k => (box.querySelector(`textarea[data-k="${k}"]`) || {}).value || '';
    const msg = k => `<span class="msg" role="status" data-m="${esc(k)}">${esc(note[k] || '')}</span>`;
    const say = (k, t) => { note[k] = t; const m = box.querySelector(`[data-m="${k}"]`); if (m) m.textContent = t; };
    // Ask the server. keys = the drafts to forget once it has worked.
    async function call(action, data, k, done, keys) {
      if (k) say(k, 'Sending…'); const bs = [...box.querySelectorAll('button')]; bs.forEach(b => { b.disabled = true; });
      try {
        const j = await SP.call(action, Object.assign({ year }, data)); list = j.questions || j.tasks; err = '';
        (keys || []).forEach(x => draft(x, '')); note = k ? { [k]: done } : {}; if (keys) { reply = ''; edit = ''; }
        if (here()) draw(); return true;
      } catch (e) { bs.forEach(b => { b.disabled = false; }); if (k) say(k, why(e)); else { err = why(e); if (here()) draw(); } return false; }
    }
    const top = (h, p) => `<section class="card"><h2>${h}</h2><p>${p}</p><div class="row"><button class="btn ghost" data-do="fresh">${kind === 'talk' ? 'Check for new posts' : 'Check again'}</button>${msg('top')}</div></section>`;

    function post(q, p) {
      const mine = p.me && q.state === 'open' && !p.hidden;
      return `<div class="tg-post${p.teacher ? ' boss' : ''}${p.hidden ? ' hid' : ''}"><div class="msg"><b>${esc(p.me ? 'You' : p.name)}</b> · ${esc(when(p.time))}${p.changed ? ' · changed' : ''}</div>
        ${p.hidden ? '<p class="msg"><b>Your teacher has hidden this post.</b> Only you and your teacher can see it.</p>' : ''}
        ${edit === p.id ? area('e' + p.id, 'Change your post', p.words) + `<div class="row"><button class="btn alt" data-do="saveedit:${p.id}">Save</button><button class="btn ghost" data-do="cancel">Cancel</button>${msg('e' + p.id)}</div>`
          : `<div class="tg-said">${esc(p.words)}</div><div class="row">${q.state === 'open' && !p.to && !p.hidden ? `<button class="tg-lk" data-do="reply:${p.id}">Reply</button>` : ''}${mine ? `<button class="tg-lk" data-do="edit:${p.id}">Change</button>` : ''}</div>`}
        ${reply === p.id ? area('r' + p.id, 'Your reply') + `<div class="row"><button class="btn alt" data-do="sendreply:${p.id}">Post my reply</button><button class="btn ghost" data-do="cancel">Cancel</button>${msg('r' + p.id)}</div>` : ''}</div>`;
    }
    const talk = () => top('Class discussion', 'Answer your teacher’s question, then read what your classmates said and reply to them. Your classmates can see your first name and what you write.') + (list.length ? list.map(q => `<section class="card" data-q="${esc(q.id)}">
        <div class="tg-q">${noticeText(q.words)}</div>
        ${q.state === 'open' ? area('q' + q.id, 'Your post') + `<div class="row"><button class="btn alt" data-do="post:${q.id}">Post</button>${msg('q' + q.id)}</div>` : '<p class="msg"><b>This discussion is closed.</b> You can still read it.</p>'}
        <h3>${q.posts.length ? plural(q.posts.length, 'post') : 'No posts yet'}</h3>
        ${q.posts.filter(p => !p.to).map(p => { const r = q.posts.filter(x => x.to === p.id); return post(q, p) + (r.length ? `<div class="tg-replies">${r.map(x => post(q, x)).join('')}</div>` : ''); }).join('')}</section>`).join('') : '<p class="empty">There is no discussion at the moment.</p>');

    const taskDraft = id => { try { return JSON.parse(draft('t' + id)) || []; } catch (e) { return []; } };
    function job(t, j, i, n) {
      const tk = draft('t' + j.id) ? taskDraft(j.id) : j.ticks;
      return `<div class="tg-post" data-job="${esc(j.id)}"><h3>${n > 1 ? `Paragraph ${i + 1} to mark` : 'Mark this paragraph'}</h3><p class="msg">Your classmate won’t see your name.</p><div class="tg-said">${esc(j.words)}</div>
        ${j.back ? '<p class="msg"><b>Your marks have gone back to your classmate.</b> Thank you.</p>' + ticked(t.ticks, j.ticks) + `<p><b>Done well</b></p><div class="tg-said">${esc(j.good)}</div><p><b>Next step</b></p><div class="tg-said">${esc(j.next)}</div>` : `<h3>Tick what this paragraph does</h3>
        ${t.ticks.map((c, k) => `<label class="tg-ck"><input type="checkbox" data-t="${k}"${tk[k] ? ' checked' : ''}><span>${esc(c)}</span></label>`).join('')}
        <label class="tg-lab">One thing this paragraph does well${area('g' + j.id, 'One thing this paragraph does well', j.good)}</label>
        <label class="tg-lab">One next step to make it better${area('n' + j.id, 'One next step to make it better', j.next)}</label>
        <div class="row"><button class="btn alt" data-do="mark:${j.id}">${j.done ? 'Send my marks again' : 'Send my marks'}</button>${msg('j' + j.id) }</div>${j.done && !note['j' + j.id] ? '<p class="msg">Your marks are in. You can change them until your teacher sends them back.</p>' : ''}`}</div>`;
    }
    function task(t) {
      const m = t.mine, k = 'p' + t.id;
      const write = `<p><b>Your marker will look for:</b></p><ul>${t.ticks.map(c => `<li>${esc(c)}</li>`).join('')}</ul>${area(k, 'Your paragraph', m && m.words)}<div class="row"><button class="btn alt" data-do="para:${t.id}">${m ? 'Send it again' : 'Send my paragraph'}</button>${msg(k)}</div>`;
      const mine = m ? `<details${m.back ? ' open' : ''}><summary>My paragraph</summary><div class="tg-said">${esc(m.words)}</div></details>` : '';
      return `<section class="card" data-q="${esc(t.id)}"><div class="tg-q">${noticeText(t.words)}</div>${m && m.back ? `<div class="fb"><h3>What your classmate said</h3>${ticked(t.ticks, m.back.ticks)}<p><b>Done well</b></p><div class="tg-said">${esc(m.back.good)}</div><p><b>Next step</b></p><div class="tg-said">${esc(m.back.next)}</div></div>` : ''}
        ${t.step === 'write' ? write + (m && !note[k] ? '<p class="msg">Your paragraph is in. You can change it until your teacher swaps them.</p>' : '')
          : !m ? '<p class="msg"><b>The paragraphs have been swapped.</b> You can still send yours, and your teacher can find someone to mark it.</p>' + write
          : (m.back ? '' : `<p class="msg">${m.taken ? 'A classmate has your paragraph. Their marks come back here once your teacher has checked them.' : 'Your paragraph is in. Your teacher still has to find someone to mark it.'}</p>`)}
        ${t.jobs.map((j, i) => job(t, j, i, t.jobs.length)).join('')}${t.step === 'write' ? '' : mine}</section>`;
    }
    const peer = () => top('Peer marking', 'Write a paragraph and send it. Your teacher swaps them, and you mark a classmate’s with a tick-list while someone marks yours. There are no names on them, but your teacher can see who wrote what.') + (list.length ? list.map(task).join('') : '<p class="empty">There is nothing to mark at the moment.</p>');

    function draw() {
      const f = document.activeElement, had = f && box.contains(f) && f.dataset && f.dataset.k, at = had && [f.selectionStart, f.selectionEnd];
      box.innerHTML = !SP.user ? `<section class="card"><h2>${kind === 'talk' ? 'Class discussion' : 'Peer marking'}</h2><p>Sign in at the top of the page to take part.</p></section>`
        : !list ? (err ? `<section class="card"><p>Couldn’t load this: ${esc(err)}</p><button class="btn" data-do="fresh">Try again</button></section>` : '<p class="empty">Loading…</p>') : kind === 'talk' ? talk() : peer();
      if (had) { const t = box.querySelector(`textarea[data-k="${had}"]`); if (t) { t.focus({ preventScroll: true }); t.setSelectionRange(...at); } }
    }
    box.oninput = e => { const k = e.target.dataset.k; if (k) draft(k, e.target.value); };
    box.onchange = e => { if (e.target.dataset.t == null) return; const j = e.target.closest('[data-job]'); draft('t' + j.dataset.job, JSON.stringify([...j.querySelectorAll('[data-t]')].map(x => x.checked ? 1 : 0))); };
    box.onclick = e => {
      const b = e.target.closest('[data-do]'); if (!b) return; const [a, id] = b.dataset.do.split(':');
      const need = (k, f) => { if (!val(k).trim()) say(k, 'Write something first.'); else f(val(k)); };
      const show = k => { draw(); const t = box.querySelector(`textarea[data-k="${k}"]`); if (t) t.focus(); };
      if (a === 'fresh') { note = {}; call(kind, {}, list ? 'top' : '', 'Up to date.'); }
      if (a === 'cancel') { if (edit) draft('e' + edit, ''); if (reply) draft('r' + reply, ''); reply = edit = ''; draw(); }
      if (a === 'reply') { reply = id; edit = ''; show('r' + id); }
      if (a === 'edit') { edit = id; reply = ''; show('e' + id); }
      if (a === 'post') need('q' + id, w => call('talkpost', { question: id, words: w }, 'q' + id, 'Posted. Your class can see it now.', ['q' + id]));
      if (a === 'sendreply') need('r' + id, w => call('talkpost', { question: b.closest('[data-q]').dataset.q, to: id, words: w }, 'r' + id, '', ['r' + id]));
      if (a === 'saveedit') need('e' + id, w => call('talkpost', { id, words: w }, 'e' + id, '', ['e' + id]));
      if (a === 'para') need('p' + id, w => call('peersend', { id, words: w }, 'p' + id, 'Sent.', ['p' + id]));
      if (a === 'mark') { const g = val('g' + id), n = val('n' + id); if (!g.trim() || !n.trim()) return say('j' + id, 'Write something in both boxes first.');
        call('peermark', { id, ticks: [...b.closest('[data-job]').querySelectorAll('[data-t]')].map(x => x.checked ? 1 : 0), good: g, next: n }, 'j' + id, 'Sent to your teacher to check.', ['g' + id, 'n' + id, 't' + id]); }
    };
    draw(); if (SP.user) call(kind, {});
  }
  return { mount, css, esc, when, plural, ticked, why };
})();
