/* Teacher page: the feedback bank. Comments Nic uses again and again, kept once and added to any comment box with one click.
   - Under every mark and comment box (.mk): the saved comments, and a button to save what is in the box. Opening it on one student opens it on all.
   - The Feedback bank tab: write, change and delete them. One bank for all three years.
   Saved in the 'Feedback bank' tab of the Sheet (server actions: bank, banksave, bankremove; teacher only). Students only see a comment once Save is clicked on their work. */
window.FeedbackTools = ({ out, esc, here }) => {
  const LONGEST = 1000, SEARCH_FROM = 9, OPEN = 'gghs_bank_open';
  let list = null, err = '', note = '', editing = '', removing = '', find = '', draft = '', asked = false;
  let open = false; try { open = localStorage.getItem(OPEN) === '1'; } catch (e) {}
  const why = e => /Unknown action/.test(e.message) ? 'the answers server needs its update first.' : e.message;
  const same = (a, b) => a.trim() === b.trim();

  async function fetchList() {
    asked = true;
    try { list = (await SP.call('bank')).bank; err = ''; } catch (e) { asked = false; err = 'Couldn’t load your feedback bank: ' + why(e); }
    refresh();
  }
  async function save(action, d) {   // returns '' when saved, or what went wrong
    try { list = (await SP.call(action, d)).bank; err = ''; return ''; } catch (e) { return 'Not saved: ' + why(e); }
  }
  function refresh() { if (here()) draw(); else panels().forEach(fill); }

  // ---- under each comment box ----
  const panels = () => [...out.querySelectorAll('.fbank')];
  const boxOf = p => p.previousElementSibling.querySelector('textarea');
  // The part of the comment that is this saved comment, if it is there
  const put = (box, text) => {
    const v = box.value, at = v.indexOf(text);
    if (at < 0) box.value = v.trim() ? v.replace(/\s+$/, '') + (/\n/.test(text) ? '\n' : ' ') + text : text;
    else { const a = v.slice(0, at).replace(/[ \n]$/, ''), b = v.slice(at + text.length).replace(/^[ \n]/, ''); box.value = a + (a && b ? ' ' : '') + b; }
    grow(box);
  };
  const grow = box => { box.style.height = 'auto'; box.style.height = Math.min(box.scrollHeight + 4, 320) + 'px'; };
  const picked = box => box.value.slice(box.selectionStart, box.selectionEnd).trim();
  function marks(p) {   // which saved comments are in the box now, and what the save button would save
    const box = boxOf(p);
    p.querySelectorAll('[data-c]').forEach(b => { const x = (list || []).find(y => y.id === b.dataset.c); b.setAttribute('aria-pressed', !!x && box.value.indexOf(x.text) >= 0); });
    p.querySelector('.fbsave').textContent = picked(box) ? 'Save the highlighted words to the bank' : 'Save this comment to the bank';
  }
  function sift(p) {
    const f = p.querySelector('.fbfind'), w = f ? f.value.trim().toLowerCase() : '';
    p.querySelectorAll('[data-c]').forEach(b => { b.hidden = !!w && b.textContent.toLowerCase().indexOf(w) < 0; });
  }
  function fill(p) {
    const L = list || [], was = p.querySelector('.fbfind'), w = was ? was.value : '';
    p.querySelector('.fbopen').setAttribute('aria-expanded', open);
    const body = p.querySelector('.fbbody'); body.hidden = !open;
    body.innerHTML = err ? `<p class="msg">${esc(err)}</p>` : !list ? '<p class="msg">Loading…</p>' : !L.length ? '<p class="msg">Nothing saved yet. Write a comment above, then click “Save this comment to the bank”.</p>'
      : (L.length >= SEARCH_FROM ? '<input class="fbfind" type="search" placeholder="Find a comment" aria-label="Find a comment in the bank">' : '') +
        `<div class="fbl">${L.map(x => `<button type="button" data-c="${esc(x.id)}">${esc(x.text)}</button>`).join('')}</div>`;
    const f = p.querySelector('.fbfind'); if (f) { f.value = w; f.oninput = () => sift(p); sift(p); }
    marks(p);
  }
  function attach(mk) {
    const box = mk.querySelector('textarea'), p = document.createElement('div');
    p.className = 'fbank';
    p.innerHTML = '<div class="row"><button type="button" class="btn ghost s fbopen">Feedback bank</button><button type="button" class="btn ghost s fbsave"></button><span class="msg fbmsg" role="status"></span></div><div class="fbbody"></div>';
    mk.insertAdjacentElement('afterend', p);
    const say = t => { p.querySelector('.fbmsg').textContent = t; };
    p.querySelector('.fbopen').onclick = () => {
      const top = p.getBoundingClientRect().top;
      open = !open; try { localStorage.setItem(OPEN, open ? '1' : '0'); } catch (e) {}
      if (open && !asked) fetchList();
      panels().forEach(fill);
      window.scrollBy(0, p.getBoundingClientRect().top - top);   // the ones above opened too: stay on this student
    };
    p.querySelector('.fbbody').onclick = e => {
      const b = e.target.closest('[data-c]'), x = b && list.find(y => y.id === b.dataset.c); if (!x) return;
      put(box, x.text); marks(p); say('Click Save to send it to the student.');
    };
    const sv = p.querySelector('.fbsave');
    sv.onclick = async () => {
      const text = picked(box) || box.value.trim();
      if (!text) { say('Write a comment first.'); return; }
      if (text.length > LONGEST) { say(`Too long for the bank (${LONGEST} characters at most). Highlight the part you want to keep.`); return; }
      if ((list || []).some(x => same(x.text, text))) { say('Already in the bank.'); return; }
      sv.disabled = true; say('Saving…');
      const bad = await save('banksave', { text });
      sv.disabled = false; if (!bad) asked = true;
      say(bad || 'Saved to the bank.'); panels().forEach(fill);
    };
    ['input', 'select', 'keyup', 'mouseup', 'focus'].forEach(k => box.addEventListener(k, () => marks(p)));
    fill(p);
  }
  // The teacher page redraws its cards often, so watch for new comment boxes instead of asking every view to call this.
  new MutationObserver(() => {
    const fresh = [...out.querySelectorAll('.mk')].filter(m => !(m.nextElementSibling && m.nextElementSibling.classList.contains('fbank')));
    if (!fresh.length) return;
    fresh.forEach(attach);
    if (open && !asked && SP.user) fetchList();
  }).observe(out, { childList: true, subtree: true });

  // ---- the Feedback bank tab ----
  function draw() {
    const $ = s => out.querySelector(s), f = document.activeElement, caret = f && f.id === 'fbtext' ? [f.selectionStart, f.selectionEnd] : null;
    const L = list || [], ed = L.find(x => x.id === editing); if (!ed) editing = '';
    out.innerHTML = `<section class="card"><h2>${ed ? 'Change this comment' : 'Add a comment'}</h2>
        <p>Save the comments you write over and over. They show under every comment box when you’re marking, for all three years: click one to add it. Students can’t see the bank.</p>
        <textarea id="fbtext" maxlength="${LONGEST}" aria-label="Comment for the bank" placeholder="Write a comment you use a lot">${esc(draft)}</textarea>
        <div class="row"><button class="btn alt" id="fbadd">${ed ? 'Save the change' : 'Add to the bank'}</button>${ed ? '<button class="btn ghost" id="fbcancel">Cancel</button>' : ''}<span class="msg" id="fbnote" role="status">${esc(note)}</span></div></section>
      <section class="card"><h2>Your comments${L.length ? ` (${L.length})` : ''}</h2>
        ${L.length >= SEARCH_FROM ? `<input class="fbfind" id="fbfind" type="search" placeholder="Find a comment" aria-label="Find a comment" value="${esc(find)}">` : ''}
        ${err ? `<p class="msg">${esc(err)}</p>` : !list ? '<p class="empty">Loading…</p>' : L.length ? L.map(x => `<div class="fbi" data-id="${esc(x.id)}"><div class="ans">${esc(x.text)}</div>
          <div class="row">${removing === x.id ? '<span>Delete this from the bank? Comments already on students’ work stay.</span><button class="btn bad s" data-yes>Yes, delete it</button><button class="btn ghost s" data-no>Keep it</button>'
            : '<button class="btn ghost s" data-edit>Change</button><button class="btn ghost s" data-off>Delete</button>'}</div></div>`).join('') : '<p class="empty">Nothing saved yet.</p>'}</section>`;
    const t = $('#fbtext'); if (caret) { t.focus({ preventScroll: true }); t.setSelectionRange(...caret); }
    t.oninput = () => { draft = t.value; };
    const only = () => out.querySelectorAll('.fbi').forEach(n => { n.hidden = !!find.trim() && n.querySelector('.ans').textContent.toLowerCase().indexOf(find.trim().toLowerCase()) < 0; });
    if ($('#fbfind')) { $('#fbfind').oninput = e => { find = e.target.value; only(); }; only(); } else find = '';
    const send = async (action, d, done, after) => {
      $('#fbnote').textContent = 'Saving…'; out.querySelectorAll('button').forEach(b => { b.disabled = true; });
      const bad = await save(action, d); note = bad || done; if (!bad) after();
      if (here()) draw();
    };
    $('#fbadd').onclick = () => {
      const text = t.value.trim();
      if (!text) { $('#fbnote').textContent = 'Write something first.'; return; }
      if (L.some(x => x.id !== editing && same(x.text, text))) { $('#fbnote').textContent = 'Already in the bank.'; return; }
      send('banksave', { id: editing, text }, ed ? 'Changed.' : 'Added.', () => { editing = ''; if (same(draft, text)) draft = ''; });
    };
    if (ed) $('#fbcancel').onclick = () => { editing = ''; draft = ''; note = ''; draw(); };
    out.querySelectorAll('.fbi').forEach(n => { const id = n.dataset.id, on = (s, fn) => { const b = n.querySelector(s); if (b) b.onclick = fn; };
      on('[data-edit]', () => { editing = id; draft = L.find(x => x.id === id).text; removing = ''; note = ''; draw(); out.querySelector('#fbtext').focus(); window.scrollTo(0, 0); });
      on('[data-off]', () => { removing = id; note = ''; draw(); });
      on('[data-no]', () => { removing = ''; draw(); });
      on('[data-yes]', () => send('bankremove', { id }, 'Deleted.', () => { removing = ''; if (editing === id) { editing = ''; draft = ''; } }));
    });
  }
  return {
    reset() { list = null; asked = false; err = ''; note = ''; editing = ''; removing = ''; find = ''; draft = ''; },
    show() { note = ''; removing = ''; find = ''; draw(); if (SP.user) fetchList(); }
  };
};
