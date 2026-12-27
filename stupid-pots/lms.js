/* Stupid Pots: Google sign-in and answer submission (GitHub site only) */
(() => {
  const CLIENT = '769994313570-m1hrs55qfpdh6ukbcm2v7kf3absuae1j.apps.googleusercontent.com';
  const ENDPOINT = 'https://script.google.com/macros/s/AKfycbxvFWvk37ncjn5yfaa1DAlvtQFsPRPq6ZZ7YbkqsYRWJ_d1_2ZO91kotr9gP2qMyNlV/exec';  // Apps Script web app URL, filled in after deployment
  const K = 'sp_tok';
  const SP = window.SP = { user: null, ready: [] };
  // Other sites can use this file too: data-prefix keeps their page names apart in the Sheet (e.g. cob-2-4),
  // data-intro replaces the vase wording above the answer box. data-only="notes" = only My notes and the jar, with no sign-in box and no
  // answer box (the depth studies of Crusty Old Buildings).
  const ME = document.currentScript, PREFIX = (ME && ME.dataset.prefix) || '', INTRO = ME && ME.dataset.intro, ONLY = ME && ME.dataset.only === 'notes';
  const page = PREFIX + location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '').split('/').pop();
  const title = (document.title || '').split(' · ')[0];
  const ROOT = (document.currentScript && document.currentScript.src || '').replace(/lms\.js.*$/, '');
  // "See it as a student" (../student-view.js, switched on from the teacher page for this tab only): a pretend student is signed in,
  // and SP.call never reaches the server, so nothing they do is saved with real students' work.
  let VIEW = false; try { VIEW = sessionStorage.getItem('gghs_student_view') === '1'; } catch (e) {}
  SP.view = VIEW;
  const PRETEND = { name: 'Student', full: 'Sample Student', email: 'student.view@sample.example' };   // the email is in student-view.js too
  const viewer = !VIEW ? null : new Promise((yes, no) => { const v = document.createElement('script'); v.src = ROOT + '../student-view.js?v=2';
    v.onload = () => yes(window.StudentView); v.onerror = () => no(new Error('Student view couldn’t load. Refresh the page to try again.')); document.head.appendChild(v); });
  if (viewer) viewer.catch(() => {});
  // Inside the LMS (embedded in a unit tab), My work links go to the LMS My work page.
  try { if (!window.SP_MYWORK && window.parent !== window && parent.SP_MYWORK) window.SP_MYWORK = new URL(parent.SP_MYWORK, parent.location.href).href; } catch (e) {}

  const css = `
  .spauth{margin-top:10px;font:15px/1.4 Arial,sans-serif;color:#efe7dc;white-space:normal}
  .spauth .who{display:flex;flex-direction:column;gap:8px;align-items:flex-start}.spauth .acts{display:flex;gap:14px;align-items:center}
  .spauth a.mw{display:inline-block;background:#cf7a3c;color:#140e0b;font-weight:700;text-decoration:none;padding:8px 18px;border-radius:999px}.spauth a.mw:hover{background:#e08a4c}
  .spauth .homeb{margin-top:8px}.spauth .btn+.homeb{margin-top:10px}
  .spauth button.out{background:none;border:0;color:#cf7a3c;font:inherit;text-decoration:underline;cursor:pointer;padding:0}
  .spsub{margin-top:18px;padding:18px 20px;border:2px solid #cf7a3c;border-radius:14px;background:#fffaf2;color:#140e0b;font:18px/1.5 Arial,sans-serif}
  .spsub h3{margin:0 0 6px;font-size:22px}
  .spsub p{margin:0 0 10px}
  .spsub textarea{width:100%;box-sizing:border-box;min-height:220px;font:18px/1.55 Georgia,serif;padding:12px;border:2px solid #7a6a5a;border-radius:10px;background:#fff;color:#140e0b}
  .spsub .row{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:10px}
  .spsub button.go{background:#140e0b;color:#fffaf2;border:0;border-radius:999px;padding:12px 22px;font:700 17px Arial,sans-serif;cursor:pointer}
  .spsub button.go:disabled{opacity:.5;cursor:default}
  .spsub .msg{font-size:16px}
  .spsub .past{margin-top:12px;font-size:17px}.spsub .past a{color:#8a3d18;font-weight:700}
  .spsub .past details{margin:8px 0;padding:10px 12px;background:#f3ecdc;border-radius:10px}
  .spsub .past summary{cursor:pointer;font-weight:700}
  .spsub .past .ans{white-space:pre-wrap;font-family:Georgia,serif;margin:8px 0}
  .spsub .fb{background:#e6f0e0;border-left:5px solid #5f8a3a;padding:8px 12px;border-radius:6px;margin-top:6px}
  @media(max-width:1100px){.spauth{margin:8px 0}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const when = t => { const d = new Date(t); return isNaN(d) ? '' : d.toLocaleString('en-NZ', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }); };

  function saved() {
    try { const o = JSON.parse(localStorage.getItem(K) || 'null'); if (o && o.exp > Date.now() + 60000) return o; } catch (e) {}
    return null;
  }
  function parse(tok) {
    const p = JSON.parse(decodeURIComponent(escape(atob(tok.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))));
    return { tok, exp: p.exp * 1000, name: p.given_name || p.name || p.email, full: p.name, email: p.email, hd: p.hd };
  }
  SP.token = () => { if (VIEW) return SP.user ? 'student-view' : null; const o = saved(); return o && o.tok; };
  // Whose work this is: the signed-in student, or the last one to sign in if their hour has run out ('' after signing out).
  // Drafts are kept under this name, so on a shared computer the next student never sees them. With no name they last only as long as the tab.
  SP.who = () => { if (SP.user && SP.user.email) return SP.user.email; if (VIEW) return ''; try { return JSON.parse(localStorage.getItem(K)).email || ''; } catch (e) { return ''; } };
  SP.draft = (key, val) => { const w = SP.who(), st = w ? localStorage : sessionStorage, k = key + (w ? '_' + w : '');
    try { if (val === undefined) return st.getItem(k); if (val) st.setItem(k, val); else st.removeItem(k); } catch (e) {} return null; };
  // The Sheet turns short typed text such as 8/10, 3-4 or 75% into dates and numbers. A leading ' keeps it exactly as typed (the Sheet doesn't show it).
  const asTyped = v => typeof v === 'string' && v.length <= 60 && /\d/.test(v) && !/^\d+(\.\d+)?$/.test(v) && v[0] !== "'" ? "'" + v : v;
  const LONGEST = 20000;   // the server keeps this many characters of one answer (server/Code.gs, 'submit')
  const READS = ['portal', 'mine', 'myall', 'track', 'course', 'list', 'classes', 'gradebook', 'talk', 'peer'];   // safe to ask again if the server is busy
  SP.call = async (action, data) => {
    if (!ENDPOINT) throw new Error('The answers server is not connected yet.');
    const tok = SP.token();
    if (!tok) {   // a Google sign-in lasts about an hour
      const e = new Error(SP.user ? 'Your sign-in has run out (it lasts about an hour). Sign in again, then try again. What you typed is still here.' : 'Please sign in first.');
      e.signin = true; renew(); SP.signinPrompt(); throw e;
    }
    const d = Object.assign({}, data || {});
    if (action === 'submit' && String(d.text || '').trim().length > LONGEST) throw new Error('Not sent: this is ' + (String(d.text).trim().length - LONGEST) + ' characters too long to send in one go. Shorten some answers, then send again.');
    if (VIEW) return (await viewer).call(action, d, readReal);
    ['mark', 'comment', 'text'].forEach(k => { if (k in d) d[k] = asTyped(d[k]); });
    return ask(action, tok, d);
  };
  async function ask(action, tok, d) {
    const body = JSON.stringify(Object.assign({ action, token: tok }, d));
    let j = null;
    for (let go = READS.indexOf(action) >= 0 ? 3 : 1; go > 0 && !j; go--) {
      try { j = await (await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body })).json(); }
      catch (e) { if (go > 1) await new Promise(r => setTimeout(r, 700 + Math.random() * 1500)); }
    }
    if (!j) throw new Error('Couldn’t reach the answers server. Check your connection, then try again.');
    if (!j.ok) throw new Error(j.error || 'Something went wrong.');
    return j;
  }
  // Student view may ask the real server only for things that change nothing, with the teacher's own sign-in.
  async function readReal(action, d) {
    if (['portal', 'sparta', 'cardart', 'track', 'talk', 'peer'].indexOf(action) < 0) throw new Error('Not in student view.');
    const o = saved(); if (!o) throw new Error('Your teacher sign-in has run out.');
    return ask(action, o.tok, d || {});
  }
  // Everything of this student's in one go. Parts of a page that ask at the same moment share one request.
  let asking = null, askedFor = '';
  SP.portal = () => { const t = SP.token(); if (asking && askedFor === t) return asking;
    const p = SP.call('portal'); asking = p; askedFor = t; const done = () => { if (asking === p) asking = null; }; p.then(done, done); return p; };
  SP.button = el => { if (el && window.google && google.accounts) google.accounts.id.renderButton(el, { theme: 'filled_black', size: 'large', text: 'signin_with', shape: 'pill' }); };
  // The sign-in ran out while the page was open: bring the Google button back.
  function renew() { if (!box || !SP.user || box.querySelector('.again')) return;
    const a = document.createElement('div'); a.className = 'again'; a.innerHTML = '<p style="margin:0 0 6px">Your sign-in has run out.</p><div></div>'; box.prepend(a); SP.button(a.lastChild); }

  // The last course page this student opened on this device, for "Pick up where you left off" on the home page (home.js).
  // Booklet pages (window.UP.page) and the pages of Stupid Pots and Crusty Old Buildings count; games, unit homes and My work don't.
  if ((window.UP && window.UP.page) || /\/(stupid-pots|crusty-old-buildings)\/(?!my-work\/|mark\/|tools\/|briefs\/)[^/]+\/(index\.html)?$/.test(location.pathname))
    SP.draft('last_page', JSON.stringify({ path: location.pathname.replace(/index\.html$/, ''), t: Date.now() }));
  SP.lastPage = () => { try { return JSON.parse(SP.draft('last_page')); } catch (e) { return null; } };
  // Feedback this student has looked at on this device: { which work: when it was marked }. x = an answer or a Doc from 'portal'.
  SP.fbKey = x => x.aid ? 'doc|' + x.aid : x.page + '|' + x.task;
  const looked = () => { try { return JSON.parse(SP.draft('fb_seen')) || {}; } catch (e) { return {}; } };
  SP.isNew = x => { const t = new Date(x.marked).getTime(); return !!x.marked && t > (looked()[SP.fbKey(x)] || 0); };
  SP.sawFeedback = list => { const m = looked(); list.forEach(x => { const t = x && (x.mark || x.comment) && new Date(x.marked).getTime(); if (t) m[SP.fbKey(x)] = Math.max(t, m[SP.fbKey(x)] || 0); }); SP.draft('fb_seen', JSON.stringify(m)); };

  // where the sign-in sits: under the site title, or in a #spauth box on special pages
  let box = document.getElementById('spauth');
  if (!box && !ONLY) {
    const bt = document.querySelector('.brand .bt') || document.querySelector('.brand');
    if (bt) { box = document.createElement('div'); box.dataset.home = '1'; bt.insertAdjacentElement('afterend', box); }
  }
  if (box) box.classList.add('spauth');

  const HOME = box && box.dataset.home ? `<div class="homeb"><a class="mw" href="${ROOT}../" target="_top">Home</a></div>` : '';
  function draw() {
    if (!box) return;
    const u = SP.user;
    if (u) {
      box.innerHTML = `<div class="who"><span>Signed in as <b>${esc(u.name)}</b></span><span class="acts"><a class="mw" href="${window.SP_MYWORK || ROOT + 'my-work/'}">My work</a><button class="out" type="button">Sign out</button></span></div>${HOME}`;
      box.querySelector('.out').onclick = () => {
        if (VIEW) { SP.user = null; draw(); fire(); return; }   // the teacher stays signed in underneath
        localStorage.removeItem(K); SP.user = null;
        try { google.accounts.id.disableAutoSelect(); } catch (e) {}
        draw(); fire();
      };
    } else {
      box.innerHTML = '<div class="btn"></div>' + HOME;
      if (window.google && google.accounts) google.accounts.id.renderButton(box.firstChild, { theme: 'filled_black', size: 'large', text: 'signin_with', shape: 'pill' });
    }
  }
  function fire() { SP.ready.forEach(f => { try { f(SP.user); } catch (e) { console.error(e); } }); }

  function got(resp) {
    const o = parse(resp.credential);
    if (o.hd !== 'gghs.school.nz') { alert('Please sign in with your GGHS school account.'); return; }
    localStorage.setItem(K, JSON.stringify(o));
    if (VIEW) { SP.user = PRETEND; draw(); fire(); return; }
    SP.user = o; draw(); fire();
    // Signed in from inside the year page's frame as someone the year page doesn't know yet: refresh the year page to match.
    try { if (window.parent !== window && parent.SP && (!parent.SP.user || parent.SP.user.email !== o.email)) setTimeout(() => parent.location.reload(), 300); } catch (e) {}
    if (ENDPOINT) SP.call('hello', { page }).then(j => { SP.user.teacher = j.teacher; fire(); }).catch(() => {});
  }
  SP.signinPrompt = () => { try { google.accounts.id.prompt(); } catch (e) {} };

  const s0 = VIEW ? PRETEND : saved();
  if (s0) SP.user = s0;
  const g = document.createElement('script');
  g.src = 'https://accounts.google.com/gsi/client'; g.async = true;
  g.onload = () => {
    google.accounts.id.initialize({ client_id: CLIENT, callback: got, auto_select: true, cancel_on_tap_outside: true, hd: 'gghs.school.nz', context: 'signin', use_fedcm_for_prompt: true });
    draw();
    if (!SP.user) google.accounts.id.prompt();
  };
  document.head.appendChild(g);
  draw();

  // My notes, the box at the right edge of every Stupid Pots and Crusty Old Buildings page (units/my-notes.js; the booklet units load it themselves)
  if (/\/(stupid-pots|crusty-old-buildings)\/(?!my-work|mark|briefs)[^/]+\//.test(location.pathname)) {
    // and, under it, the small jar (jar/jar.js), which needs the notes to be there first
    for (const f of ['../units/my-notes', '../jar/jar']) document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: ROOT + f + '.css?v=5' }), Object.assign(document.createElement('script'), { src: ROOT + f + '.js?v=5', async: false }));
  }

  // thick description box after the page's writing options
  const opts = [...document.querySelectorAll('ol.opts')].pop();
  let anchor = opts && (opts.closest('.card') || opts), before = false, intro = 'Write your thick description here, then press Submit.';
  if (!anchor && !ONLY && page !== 'mark' && document.querySelector('.brand')) {
    anchor = document.querySelector('.foot') || document.querySelector('main') ; before = !!document.querySelector('.foot');
    intro = INTRO || 'Choose one vase from this page and write a thick description of it. Then press Submit.';
  }
  if (anchor && !document.getElementById('spsub')) {
    const d = document.createElement('div');
    d.className = 'spsub'; d.id = 'spsub';
    d.innerHTML = `<h3>Your thick description</h3>
      <p>${intro} Your teacher will read it, and any mark or comment appears on your My work page.</p>
      <textarea aria-label="Your thick description"></textarea>
      <div class="row"><button class="go" type="button">Submit to my teacher</button><span class="msg" role="status"></span></div>
      <div class="past"></div>`;
    if (before) anchor.insertAdjacentElement('beforebegin', d); else if (anchor.tagName === 'MAIN') anchor.appendChild(d); else anchor.insertAdjacentElement('afterend', d);
    const ta = d.querySelector('textarea'), go = d.querySelector('.go'), msg = d.querySelector('.msg'), past = d.querySelector('.past');
    const dk = 'sp_draft_' + page;
    let owner = SP.who();
    ta.value = SP.draft(dk) || '';
    ta.addEventListener('input', () => SP.draft(dk, ta.value));
    // Someone else has signed in (or this student has signed out): put their own draft in the box. Words typed before signing in are kept.
    const swap = () => { const me = SP.who(); if (me === owner) return; const typed = owner ? '' : ta.value;
      owner = me; if (typed.trim()) { SP.draft(dk, typed); try { sessionStorage.removeItem(dk); } catch (e) {} } else ta.value = SP.draft(dk) || ''; msg.textContent = ''; };
    const setBtn = n => { go.textContent = n ? 'Resubmit' : 'Submit to my teacher'; };
    go.onclick = async () => {
      if (!ta.value.trim()) { msg.textContent = 'Write something first.'; return; }
      if (!SP.user) { msg.textContent = 'Please sign in first (button under the title).'; SP.signinPrompt(); return; }
      go.disabled = true; msg.textContent = 'Sending…';
      try {
        await SP.call('submit', { page, title, task: 'Thick description', text: ta.value });
        SP.draft(dk, '');
        msg.textContent = 'Submitted ' + when(new Date()) + '. You can keep editing and resubmit.';
        load(true);
      } catch (e) { msg.textContent = e.message; }
      go.disabled = false;
    };
    async function load(justSent) {
      if (!SP.user || !ENDPOINT) { past.innerHTML = ''; setBtn(0); return; }
      try {
        const j = await SP.call('mine', { page });
        const it = j.items, n = it.length;
        setBtn(n);
        if (!n) { past.innerHTML = ''; return; }
        const last = it[n - 1];
        const draft = SP.draft(dk);
        if (!draft && !justSent) ta.value = last.answer;
        if (!justSent && !draft) msg.textContent = 'Submitted ' + when(last.time) + (n > 1 ? ' (version ' + n + ')' : '') + '. Edit and resubmit any time.';
        if (draft && !justSent) msg.textContent = 'You have unsent changes. Press Resubmit to send them.';
        const nf = it.filter(x => x.mark || x.comment).length;
        past.innerHTML = `<a href="${window.SP_MYWORK ? window.SP_MYWORK.split('#')[0] + '#' + (window.parent !== window ? (() => { try { return parent.location.hash.split('/').pop().replace('#', ''); } catch (e) { return ''; } })() : encodeURIComponent(page)) : ROOT + 'my-work/#' + encodeURIComponent(page)}">${nf ? 'You have feedback: see it on My work →' : 'See all your work on My work →'}</a>`;
      } catch (e) { past.innerHTML = ''; }
    }
    SP.ready.push(() => { swap(); load(); });
    if (SP.user) load();
  }
})();
