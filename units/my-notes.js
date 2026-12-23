/* My notes: a box at the side of a unit's pages (units with @notes in pages.txt). A student types a note and presses Add, and the
   server puts it in their own Google Doc for this unit, under the name of the section they are on ('addnote' in server/Code.gs).
   The Doc is made with their first note; its link comes back with the 'portal' call every page already makes.
   Loads after stupid-pots/lms.js and unit-pages.js. */
(() => {
  const UP = window.UP || {}, SP = window.SP, menu = document.getElementById('cmenu'); if (!menu || !SP) return;
  const row = menu.parentNode, inLms = window.parent !== window, narrow = () => window.innerWidth < 900;
  const names = ['General notes', ...UP.nodes.map(n => (n.n + (n.n.includes('.') ? '' : '.') + ' ' + n.title).replace(/(^|[^\w])_([^_]+)_(?!\w)/g, '$1$2'))];
  const at = UP.page ? UP.nodes.findIndex(n => n.n === UP.n) + 1 : 0, section = names[at];
  const DK = 'up_note_' + (UP.page || UP.unit), OPEN = 'up_notes_open';

  const box = document.createElement('aside'); box.className = 'cnotes'; box.id = 'cnotes';
  box.innerHTML = `<button type="button" class="nt-toggle" aria-expanded="false" aria-controls="nt-body"><span>My notes</span><span class="x" aria-hidden="true">✕</span></button>
    <div class="nt-body" id="nt-body"><label for="nt-text">Add a note to <b></b></label><textarea id="nt-text" maxlength="5000"></textarea>
    <div class="nt-row"><button type="button" class="btn" id="nt-add">Add</button><a id="nt-open" target="_blank" rel="noopener" hidden>Open my notes</a></div>
    <p class="nt-msg" role="status"></p><div class="nt-in"></div>
    <p class="nt-tell">Your notes are kept in a Google Doc for this unit. Your teacher can open it too.</p></div>`;
  menu.insertAdjacentElement('afterend', box);
  const $ = s => box.querySelector(s), tog = $('.nt-toggle'), ta = $('textarea'), add = $('#nt-add'), link = $('#nt-open');
  $('label b').textContent = section;
  const msg = t => { $('.nt-msg').textContent = t; };

  // ---- open and close. When there isn't room for both, the course menu folds away while the notes are open, then comes back.
  let folded = false;
  const menuShow = on => { row.classList.toggle('menu-off', !on); menu.querySelector('.cm-toggle').setAttribute('aria-expanded', on); };
  function show(open) {
    box.classList.toggle('open', open); row.classList.toggle('notes-on', open); tog.setAttribute('aria-expanded', open);
    if (open && window.innerWidth < 1360 && !row.classList.contains('menu-off')) { menuShow(false); folded = !narrow(); }
    else if (!open && folded) { menuShow(true); folded = false; }
    try { sessionStorage.setItem(OPEN, open ? '1' : ''); } catch (e) {}
    window.dispatchEvent(new Event('resize'));   // the course menu fits itself to the page again
  }
  tog.addEventListener('click', () => { const open = !box.classList.contains('open'); show(open); if (open) ta.focus({ preventScroll: true }); });
  box.addEventListener('keydown', e => { if (e.key === 'Escape') { show(false); tog.focus({ preventScroll: true }); } });
  // The course menu was opened by hand: on a small screen the notes make room for it.
  menu.querySelector('.cm-toggle').addEventListener('click', () => { folded = false; if (window.innerWidth < 1360 && !row.classList.contains('menu-off') && box.classList.contains('open')) show(false); });

  // ---- stay on screen inside the year page, where the frame is as tall as its page and the year page scrolls (as the course menu does)
  if (inLms) {
    const place = () => { let top = 0; try { if (!window.parent.document.fullscreenElement) top = Math.max(0, -window.frameElement.getBoundingClientRect().top); } catch (e) {}
      const r = row.getBoundingClientRect(), y = top ? Math.max(0, Math.min(top - r.top, r.height - box.offsetHeight)) : 0; box.style.transform = y ? 'translateY(' + y + 'px)' : ''; };
    let tick = 0; const later = () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; place(); }); };
    try { const T = window.parent; T.addEventListener('scroll', later, { passive: true }); T.addEventListener('resize', later);
      window.addEventListener('pagehide', () => { T.removeEventListener('scroll', later); T.removeEventListener('resize', later); }); } catch (e) {}
    window.addEventListener('resize', later); later();
  }

  // ---- the note: kept on this device, under the student's name, until it has been added
  let owner = SP.who(), asked = '';
  ta.value = SP.draft(DK) || '';
  ta.addEventListener('input', () => { SP.draft(DK, ta.value); msg(''); });
  const setLink = url => { link.hidden = !url; if (url) link.href = url; };
  add.addEventListener('click', async () => {
    const note = ta.value.trim(); if (!note) { msg('Write a note first.'); ta.focus({ preventScroll: true }); return; }
    const me = SP.who(); add.disabled = ta.readOnly = true; msg(link.hidden ? 'Making your notes Doc. This takes a few seconds the first time…' : 'Adding…');
    try {
      const j = await SP.call('addnote', { unit: UP.unit, section, sections: names, note });
      if (SP.who() === me) { ta.value = ''; SP.draft(DK, ''); setLink(j.url); msg('Added to your notes ✓'); }
    } catch (e) { msg(e.message); if (e.signin) { const s = $('.nt-in'); s.innerHTML = '<div style="margin-top:10px"></div>'; SP.button(s.firstChild); } }
    add.disabled = ta.readOnly = false;
  });
  // On every sign-in and sign-out: a different student gets their own draft and their own Doc. Words typed before signing in are kept.
  function swap() {
    if (SP.token()) $('.nt-in').innerHTML = '';
    const me = SP.who();
    if (me !== owner) { const typed = owner ? '' : ta.value; owner = me; setLink('');
      if (typed.trim()) { SP.draft(DK, typed); try { sessionStorage.removeItem(DK); } catch (e) {} } else ta.value = SP.draft(DK) || '';
      msg(''); }
    if (SP.user && SP.token() && asked !== me) { asked = me; SP.portal().then(j => { if (SP.who() === me) { const u = (j.notes || {})[UP.unit]; if (u) setLink(u); } }).catch(() => { asked = ''; }); }
    if (!SP.user) asked = '';
  }
  SP.ready.push(swap); swap();
  let was = ''; try { was = sessionStorage.getItem(OPEN); } catch (e) {}
  if (was && !narrow()) show(true);
})();
