/* GGHS Classics: school accounts only. Hides the page until someone has signed in with an @gghs.school.nz Google account.
   Load it first in <head> (not async), so nothing shows before the check. A sign-in is remembered on this device for 30 days.
   When the teacher has switched on "class list only", the server also says whether this student is on a list; if not, the page is
   hidden with a message. If the server can't be reached, nobody new is shut out. */
(() => {
  const CLIENT = '769994313570-m1hrs55qfpdh6ukbcm2v7kf3absuae1j.apps.googleusercontent.com';
  const DOMAIN = 'gghs.school.nz', PASS = 'gghs_pass', TOK = 'sp_tok', DAYS = 30;
  const ENDPOINT = 'https://script.google.com/macros/s/AKfycbxvFWvk37ncjn5yfaa1DAlvtQFsPRPq6ZZ7YbkqsYRWJ_d1_2ZO91kotr9gP2qMyNlV/exec';
  const BLOCK = 'gghs_block', LISTED = 'gghs_listed';
  const now = () => Date.now();
  const get = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const isSchool = e => typeof e === 'string' && e.toLowerCase().endsWith('@' + DOMAIN);
  function ok() {
    if (get(BLOCK)) return false;
    const p = get(PASS);
    if (p && isSchool(p.email) && p.until > now()) return true;
    const t = get(TOK);   // a sign-in made by the answer box script also counts
    if (t && isSchool(t.email) && t.exp > now()) { localStorage.setItem(PASS, JSON.stringify({ email: t.email, until: now() + DAYS * 864e5 })); return true; }
    return false;
  }
  // Ask the server if this student may come in. Calls back true or false, or null when there is no clear answer.
  function ask(tok, cb) {
    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'access', token: tok }) })
      .then(r => r.json()).then(j => cb(j.ok && typeof j.allowed === 'boolean' ? j.allowed : null, j.error === 'Unknown action.')).catch(() => cb(null));
  }
  function check() {   // at most once an hour, in the background
    const t = get(TOK), l = get(LISTED);
    if (!t || !t.tok || t.exp <= now() || (l && l.email === t.email && l.until > now())) return;
    ask(t.tok, (a, old) => {   // old: the server has no class lists yet, so there is no need to ask again on every page
      if (a === true || old) localStorage.setItem(LISTED, JSON.stringify({ email: t.email, until: now() + 36e5 }));
      if (a === false) { localStorage.setItem(BLOCK, JSON.stringify({ email: t.email })); localStorage.removeItem(PASS); localStorage.removeItem(LISTED); location.reload(); }
    });
  }
  // "See it as a student" (student-view.js): lms.js puts the bar at the bottom; pages without lms.js get it from here.
  let view = false; try { view = sessionStorage.getItem('gghs_student_view') === '1'; } catch (e) {}
  const ROOT = document.currentScript.src.replace(/gate\.js.*$/, '');
  if (view) document.addEventListener('DOMContentLoaded', () => { if (window.SP) return; const v = document.createElement('script'); v.src = ROOT + 'student-view.js?v=1'; document.head.appendChild(v); });

  if (ok()) { check(); return; }

  const root = document.documentElement;
  root.classList.add('spgate');
  const st = document.createElement('style');
  st.textContent = `html.spgate body>*:not(#spgate){display:none!important}
  #spgate{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#140e0b;padding:20px}
  #spgate .gc{max-width:460px;width:100%;background:#f3ecdc;color:#140e0b;border-radius:18px;padding:32px 30px;text-align:center;font:18px/1.5 Arial,sans-serif;box-shadow:0 0 0 3px #cf7a3c}
  #spgate h1{margin:0 0 8px;font:400 30px Georgia,serif}#spgate h1 b{color:#cf7a3c;font-weight:400}
  #spgate p{margin:0 0 18px}#spgate .gb{display:flex;justify-content:center;min-height:44px}
  #spgate .gm{margin-top:16px;color:#8a3d18;font-weight:700}`;
  document.head.appendChild(st);

  function open() {
    root.classList.remove('spgate');
    const g = document.getElementById('spgate'); if (g) g.remove();
    st.remove();
  }
  function pass(email) { localStorage.setItem(PASS, JSON.stringify({ email, until: now() + DAYS * 864e5 })); }
  function got(resp) {
    let p = {};
    try { p = JSON.parse(decodeURIComponent(escape(atob(resp.credential.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))))); } catch (e) {}
    if (!isSchool(p.email) || p.hd !== DOMAIN) {
      msg('School accounts only. Please sign in with your @' + DOMAIN + ' account.');
      try { google.accounts.id.disableAutoSelect(); } catch (e) {}
      return;
    }
    localStorage.setItem(TOK, JSON.stringify({ tok: resp.credential, exp: p.exp * 1000, name: p.given_name || p.name || p.email, full: p.name, email: p.email, hd: p.hd }));
    if (get(BLOCK)) return recheck();
    pass(p.email);
    location.reload();   // reload so the page's own sign-in box picks up the account
  }
  // Someone was turned away on this device: let them in only once the server says yes (they were added, or a different person signed in).
  function recheck() {
    const t = get(TOK);
    if (!t || !t.tok || t.exp <= now()) { msg('You weren’t on a class list last time. Sign in to check again.'); return; }
    msg('Checking the class list…');
    ask(t.tok, a => {
      if (a === true) { localStorage.removeItem(BLOCK); pass(t.email); location.reload(); }
      else if (a === false) { localStorage.setItem(BLOCK, JSON.stringify({ email: t.email })); msg('You’re signed in as ' + t.email + ', but you’re not on a class list yet. Ask your teacher to add you, then refresh this page.'); }
      else msg('Couldn’t check the class list. Refresh to try again.');
    });
  }
  function msg(t) { const m = document.querySelector('#spgate .gm'); if (m) m.textContent = t; }

  function show() {
    if (document.getElementById('spgate')) return;
    const d = document.createElement('div'); d.id = 'spgate';
    d.innerHTML = `<div class="gc"><h1>GGHS <b>Classics</b></h1><p>This page is for GGHS students and staff. Sign in with your school Google account to see it.</p><div class="gb"></div><div class="gm"></div></div>`;
    document.body.appendChild(d);
    if (get(BLOCK)) recheck();
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
    s.onload = () => {
      google.accounts.id.initialize({ client_id: CLIENT, callback: got, hd: DOMAIN, context: 'signin', auto_select: true, use_fedcm_for_prompt: true });
      google.accounts.id.renderButton(d.querySelector('.gb'), { theme: 'filled_black', size: 'large', text: 'signin_with', shape: 'pill' });
      google.accounts.id.prompt();
    };
    s.onerror = () => msg('The Google sign-in could not load. Check your connection and refresh.');
    document.head.appendChild(s);
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
  // a sign-in through the page's own script (it may load Google too) also opens the gate
  const iv = setInterval(() => { if (ok()) { clearInterval(iv); open(); } }, 700);
})();
