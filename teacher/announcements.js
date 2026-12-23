/* Teacher page: the Announcements tab. What Nic writes here shows at the top of that year's page once a student signs in.
   Saved in the 'Announcements' tab of the Sheet (server actions: announcements, announce, unannounce). No emails are sent. */
window.AnnouncementTools = ({ out, esc, when, course, here }) => {
  const LONGEST = 2000;
  let list = null, err = '', note = '', editing = '', removing = '';
  const drafts = {};   // unsent words, one per year, plus the announcement being edited
  const $ = s => out.querySelector(s), $$ = s => out.querySelectorAll(s);
  const why = e => /Unknown action/.test(e.message) ? 'the answers server needs its update first.' : e.message;
  const key = () => editing || course().id;

  async function fetchList() {
    try { list = (await SP.call('announcements')).announcements; err = ''; } catch (e) { err = 'Couldn’t load the announcements: ' + why(e); }
    if (here()) draw();
  }
  async function save(action, d, done) {
    note = 'Saving…'; $('#anmsg').textContent = note; $$('button').forEach(b => { b.disabled = true; });
    let ok = false;
    try { list = (await SP.call(action, d)).announcements; note = done; err = ''; ok = true; } catch (e) { note = 'Not saved: ' + why(e); }
    return ok;
  }
  function draw() {
    const f = document.activeElement, caret = f && f.id === 'antext' ? [f.selectionStart, f.selectionEnd] : null;
    const C = course(), mine = (list || []).filter(x => x.year === C.id), ed = mine.find(x => x.id === editing);
    if (!ed) editing = '';
    const text = drafts[key()] != null ? drafts[key()] : ed ? ed.text : '';
    out.innerHTML = `<section class="card"><h2>${ed ? 'Change this announcement' : 'Write to ' + esc(C.year)}</h2>
        <p>${esc(C.year)} students see this at the top of their year page when they sign in. It stays there until you take it down. No email is sent.</p>
        <textarea id="antext" maxlength="${LONGEST}" aria-label="Announcement for ${esc(C.year)}" placeholder="Write your announcement">${esc(text)}</textarea>
        <div class="row"><button class="btn alt" id="anpost">${ed ? 'Save the change' : 'Post to ' + esc(C.year)}</button>${ed ? '<button class="btn ghost" id="ancancel">Cancel</button>' : ''}<span class="msg" id="anmsg" role="status">${esc(note)}</span></div></section>
      <section class="card"><h2>On the ${esc(C.year)} page now</h2>
        ${err ? `<p class="msg">${esc(err)}</p>` : !list ? '<p class="empty">Loading…</p>' : mine.length ? mine.map(x => `<div class="notice" data-id="${esc(x.id)}">${noticeText(x.text)}
          <p class="msg">Posted ${esc(when(x.posted))}${x.changed ? ' · changed ' + esc(when(x.changed)) : ''}</p>
          <div class="row">${removing === x.id ? '<span>Take this down? Students won’t see it any more.</span><button class="btn bad s" data-yes>Yes, take it down</button><button class="btn ghost s" data-no>Keep it</button>'
            : '<button class="btn ghost s" data-edit>Change</button><button class="btn ghost s" data-off>Take down</button>'}</div></div>`).join('') : '<p class="empty">Nothing posted.</p>'}</section>`;
    const t = $('#antext'); if (caret) { t.focus({ preventScroll: true }); t.setSelectionRange(...caret); }   // fresh data arriving mid-typing
    t.oninput = () => { drafts[key()] = t.value; };
    $('#anpost').onclick = async () => {
      if (!t.value.trim()) { $('#anmsg').textContent = 'Write something first.'; return; }
      const k = key(), was = t.value, y = C.id;
      const ok = await save('announce', { year: y, id: ed ? ed.id : '', text: was }, ed ? 'Changed.' : 'Posted. ' + C.year + ' students can see it now.');
      if (ok) { delete drafts[k]; if (editing === k) editing = ''; } else drafts[k] = was;
      if (here()) draw();
    };
    if (ed) $('#ancancel').onclick = () => { delete drafts[editing]; editing = ''; note = ''; draw(); };
    $$('.notice').forEach(n => { const id = n.dataset.id, on = (s, f) => { const b = n.querySelector(s); if (b) b.onclick = f; };
      on('[data-edit]', () => { editing = id; removing = ''; note = ''; draw(); $('#antext').focus(); window.scrollTo(0, 0); });
      on('[data-off]', () => { removing = id; note = ''; draw(); });
      on('[data-no]', () => { removing = ''; draw(); });
      on('[data-yes]', async () => { if (await save('unannounce', { id }, 'Taken down.')) { removing = ''; delete drafts[id]; } if (here()) draw(); });
    });
  }
  return {
    reset() { list = null; err = ''; note = ''; editing = ''; removing = ''; Object.keys(drafts).forEach(k => delete drafts[k]); },
    show() { note = ''; editing = ''; removing = ''; draw(); if (SP.user) fetchList(); }
  };
};
