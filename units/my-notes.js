/* My notes: a box at the side of a unit's pages (units with @notes in pages.txt). A student types a note and presses Add, and the
   server puts it in their own Google Doc for this unit, under the name of the section they are on ('addnote' in server/Code.gs).
   The Doc is made with their first note; its link comes back with the 'portal' call every page already makes.
   Loads after stupid-pots/lms.js and unit-pages.js.
   Stupid Pots and Crusty Old Buildings (Ideologies topics with their own sites and no course menu) get it from lms.js: there it is a tab at
   the right edge that opens over the page, and the section names come from units/y13-id/tasks.js. */
(() => {
  const SP = window.SP, menu = document.getElementById('cmenu'), site = /\/(stupid-pots|crusty-old-buildings)\/([^/]+)\//.exec(location.pathname);
  if (!SP || (!menu && !site) || document.getElementById('cnotes')) return;
  const UP = menu ? window.UP : { unit: site[1] === 'stupid-pots' ? 'y13-id-pots' : 'y13-id-pompeii', nodes: [] };
  if (!menu) UP.page = UP.unit + '-' + site[2];
  const row = menu && menu.parentNode, inLms = window.parent !== window, narrow = () => window.innerWidth < 900;
  let names = ['General notes', ...UP.nodes.map(n => (n.n + (n.n.includes('.') ? '' : '.') + ' ' + n.title).replace(/(^|[^\w])_([^_]+)_(?!\w)/g, '$1$2'))];
  const at = UP.page ? UP.nodes.findIndex(n => n.n === UP.n) + 1 : 0;
  let section = menu ? names[at] : document.title.split(' · ')[0];
  const DK = 'up_note_' + (UP.page || UP.unit), OPEN = 'up_notes_open', LK = 'up_notes_doc_' + UP.unit;

  // Closed, the button is a small picture of a pencil and paper, the same size as the jar under it (jar/jar.js); open, it is the box's heading.
  const PEN = '<svg class="nt-art" viewBox="0 0 64 76" aria-hidden="true"><path d="M8 8H40L52 20V70H8Z" fill="#fff" stroke="#140e0b" stroke-width="3" stroke-linejoin="round"/><path d="M40 8V20H52" fill="#f3ecdc" stroke="#140e0b" stroke-width="3" stroke-linejoin="round"/><path d="M16 30H40M16 40H34M16 50H27M16 60H24" stroke="#8a6f55" stroke-width="3" stroke-linecap="round"/><path d="M53 27L62 34L39 63L28 68L30 56Z" fill="#cf7a3c" stroke="#140e0b" stroke-width="3" stroke-linejoin="round"/><path d="M30 56L39 63L28 68Z" fill="#f7e2c0" stroke="#140e0b" stroke-width="2.5" stroke-linejoin="round"/><path d="M48.500 32.500L57.500 39.500" stroke="#140e0b" stroke-width="2.5"/></svg>';

  const box = document.createElement('aside'); box.className = menu ? 'cnotes' : 'cnotes float'; box.id = 'cnotes';
  box.innerHTML = `<button type="button" class="nt-toggle" aria-expanded="false" aria-controls="nt-body" aria-label="My notes" title="My notes">${PEN}<span class="nt-name">My notes</span><span class="x" aria-hidden="true">✕</span></button>
    <div class="nt-body" id="nt-body"><label for="nt-text">Add a note to <b></b></label><textarea id="nt-text" maxlength="5000"></textarea>
    <div class="nt-row"><button type="button" class="btn" id="nt-add">Add</button></div>
    <p class="nt-msg" role="status"></p><div class="nt-in"></div><a class="nt-open" id="nt-open" target="_blank" rel="noopener" hidden>Open my notes Doc</a>
    <p class="nt-tell">Your notes are kept in a Google Doc for this unit. Your teacher can open it too.</p></div>`;
  if (menu) menu.insertAdjacentElement('afterend', box); else document.body.appendChild(box);
  const $ = s => box.querySelector(s), tog = $('.nt-toggle'), ta = $('textarea'), add = $('#nt-add'), link = $('#nt-open');
  $('label b').textContent = section;
  const known = menu ? null : new Promise(done => {   // the site's pages, in order
    const had = window.courseUnit, sc = document.createElement('script'), end = () => { window.courseUnit = had; done(); };
    window.courseUnit = (id, f) => { const o = (f.options || []).find(x => 'y13-id-' + x.id === UP.unit), p = o && o.pages.find(x => x.url === site[2] + '/');
      if (o) names = ['General notes', ...o.pages.map(x => x.name)]; if (p) { section = p.name; $('label b').textContent = section; } };
    sc.onload = sc.onerror = end; sc.src = new URL('y13-id/tasks.js?v=' + new Date().toISOString().slice(0, 10), document.currentScript.src).href; document.head.appendChild(sc);
  });
  const msg = t => { $('.nt-msg').textContent = t; };

  // ---- open and close. When there isn't room for both, the course menu folds away while the notes are open, then comes back.
  let folded = false;
  const menuShow = on => { row.classList.toggle('menu-off', !on); menu.querySelector('.cm-toggle').setAttribute('aria-expanded', on); };
  function show(open) {
    box.classList.toggle('open', open); tog.setAttribute('aria-expanded', open);
    if (menu) row.classList.toggle('notes-on', open);
    if (menu && open && window.innerWidth < 1360 && !row.classList.contains('menu-off')) { menuShow(false); folded = !narrow(); }
    else if (menu && !open && folded) { menuShow(true); folded = false; }
    try { sessionStorage.setItem(OPEN, open ? '1' : ''); } catch (e) {}
    window.dispatchEvent(new Event('resize'));   // the course menu fits itself to the page again
  }
  tog.addEventListener('click', () => { const open = !box.classList.contains('open'); show(open); if (open) ta.focus({ preventScroll: true }); });
  box.addEventListener('keydown', e => { if (e.key === 'Escape') { show(false); tog.focus({ preventScroll: true }); } });
  // The course menu was opened by hand: on a small screen the notes make room for it.
  if (menu) menu.querySelector('.cm-toggle').addEventListener('click', () => { folded = false; if (window.innerWidth < 1360 && !row.classList.contains('menu-off') && box.classList.contains('open')) show(false); });

  // ---- stay on screen inside the year page, where the frame is as tall as its page and the year page scrolls (as the course menu does)
  if (inLms || !menu) {
    const place = () => { let top = 0; if (inLms) try { if (!window.parent.document.fullscreenElement) top = Math.max(0, -window.frameElement.getBoundingClientRect().top); } catch (e) {}
      if (!menu) {   // just under the site's header, then down the side with the reader
        const nav = document.querySelector('.secnav') || document.querySelector('.top'), under = nav ? nav.getBoundingClientRect().bottom : 0;
        box.style.position = inLms ? 'absolute' : 'fixed'; const y = Math.max(under, top) + 12;
        box.style.top = (inLms ? Math.min(y + window.scrollY, document.documentElement.scrollHeight - box.offsetHeight - 12) : Math.max(12, Math.min(y, window.innerHeight - box.offsetHeight - 12))) + 'px'; return; }
      const r = row.getBoundingClientRect(), y = top ? Math.max(0, Math.min(top - r.top, r.height - box.offsetHeight)) : 0; box.style.transform = y ? 'translateY(' + y + 'px)' : ''; };
    let tick = 0; const later = () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; place(); }); };
    if (!menu) window.addEventListener('scroll', later, { passive: true });
    if (inLms) try { const T = window.parent; T.addEventListener('scroll', later, { passive: true }); T.addEventListener('resize', later);
      window.addEventListener('pagehide', () => { T.removeEventListener('scroll', later); T.removeEventListener('resize', later); }); } catch (e) {}
    window.addEventListener('resize', later); later();
  }

  // ---- the note: kept on this device, under the student's name, until it has been added
  let owner = SP.who(), asked = '';
  ta.value = SP.draft(DK) || '';
  ta.addEventListener('input', () => { SP.draft(DK, ta.value); msg(''); });
  // The Doc's address is remembered on this device under the student's name, so the button is there at once, even when the sign-in has run out.
  const setLink = url => { link.hidden = !url; if (url) link.href = url; if (SP.who()) SP.draft(LK, url); };
  setLink((SP.who() && SP.draft(LK)) || '');
  add.addEventListener('click', async () => {
    const note = ta.value.trim(); if (!note) { msg('Write a note first.'); ta.focus({ preventScroll: true }); return; }
    const me = SP.who(); add.disabled = ta.readOnly = true; msg(link.hidden ? 'Making your notes Doc. This takes a few seconds the first time…' : 'Adding…');
    try {
      await known;
      const j = await SP.call('addnote', { unit: UP.unit, section, sections: names, note });
      if (SP.who() === me) { ta.value = ''; SP.draft(DK, ''); setLink(j.url); msg('Added to your notes ✓'); }
    } catch (e) { msg(e.message); if (e.signin) { const s = $('.nt-in'); s.innerHTML = '<div style="margin-top:10px"></div>'; SP.button(s.firstChild); } }
    add.disabled = ta.readOnly = false;
  });
  // On every sign-in and sign-out: a different student gets their own draft and their own Doc. Words typed before signing in are kept.
  function swap() {
    if (SP.token()) $('.nt-in').innerHTML = '';
    const me = SP.who();
    if (me !== owner) { const typed = owner ? '' : ta.value; owner = me; setLink((me && SP.draft(LK)) || '');
      if (typed.trim()) { SP.draft(DK, typed); try { sessionStorage.removeItem(DK); } catch (e) {} } else ta.value = SP.draft(DK) || '';
      msg(''); }
    if (SP.user && SP.token() && asked !== me) { asked = me; SP.portal().then(j => { if (SP.who() === me) setLink((j.notes || {})[UP.unit] || ''); }).catch(() => { asked = ''; }); }
    if (!SP.user) asked = '';
  }
  SP.ready.push(swap); swap();
  let was = ''; try { was = sessionStorage.getItem(OPEN); } catch (e) {}
  if (was && !narrow()) show(true);
})();
