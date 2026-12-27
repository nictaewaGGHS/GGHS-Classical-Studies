/* Writing Room: what the student page (write.js) and the teacher page (teacher.js) both use.
   A piece of writing is kept as a list of changes, [time, place, how many characters went, what was added, kind], so it can be played back.
   kind: '' typed, 'p' a big chunk that arrived at once, 'm' the student's own words moved, 'q' copied from the room's past paper, 'r' brought back after the page was reopened. */
(() => {
  const WR = window.WR = {}, C = window.WR_CONFIG;
  WR.BIG = 30;   // this many characters arriving at once counts as a big chunk
  WR.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  WR.words = t => (String(t).trim().match(/\S+/g) || []).length;
  WR.many = (n, one) => n + ' ' + one + (n === 1 ? '' : 's');
  WR.lasted = ms => { const s = Math.max(1, Math.round(ms / 1000)), m = Math.floor(s / 60); return m >= 60 ? Math.floor(m / 60) + ' h ' + m % 60 + ' min' : m ? m + ' min' + (s % 60 ? ' ' + s % 60 + ' s' : '') : s + ' s'; };
  WR.clock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), p = n => String(n).padStart(2, '0'); return (h ? h + ':' + p(Math.floor(s % 3600 / 60)) : Math.floor(s / 60)) + ':' + p(s % 60); };
  WR.time = t => new Date(t).toLocaleTimeString('en-NZ', { hour: 'numeric', minute: '2-digit', second: '2-digit' });
  WR.day = t => new Date(t).toLocaleDateString('en-NZ', { weekday: 'short', day: 'numeric', month: 'short' });
  WR.json = (s, or) => { try { return JSON.parse(s) || or; } catch (e) { return or; } };

  // The one change that turns a into b: [place, how many characters go, what is added]
  WR.diff = (a, b) => {
    let i = 0, n = Math.min(a.length, b.length), j = 0;
    while (i < n && a[i] === b[i]) i++;
    while (j < n - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
    return [i, a.length - i - j, b.slice(i, b.length - j)];
  };
  // Plays changes onto a piece of writing. m has one character for each character of t, saying which kind of change it came from.
  // A pasted chunk keeps its mark when it is cut and pasted again, or brought back by undo.
  WR.apply = (s, op) => {
    const x = op[3], cut = v => v.slice(0, op[1]), rest = v => v.slice(op[1] + op[2]); let k = (op[4] || ' ').repeat(x.length), p = s.p || [];
    if (op[4] === 'p') p = p.concat(x.trim());
    else if (x.length >= WR.BIG) p.forEach(c => { if (c.includes(x.trim())) k = 'p'.repeat(x.length); else for (let i = x.indexOf(c); c && i >= 0; i = x.indexOf(c, i + c.length)) k = k.slice(0, i) + 'p'.repeat(c.length) + k.slice(i + c.length); });
    return { t: cut(s.t) + x + rest(s.t), m: cut(s.m) + k + rest(s.m), p };
  };
  WR.show = s => { let out = '', i = 0; while (i < s.t.length) { let j = i; while (j < s.t.length && s.m[j] === s.m[i]) j++; const x = WR.esc(s.t.slice(i, j)); out += s.m[i] === 'p' ? `<mark>${x}</mark>` : x; i = j; } return out; };
  WR.ops = log => Object.keys(log || {}).sort().flatMap(k => WR.json(log[k], []));

  // What an event says on the teacher's page
  const WHY = { tab: 'Left the page (another tab or window covered it)', win: 'Clicked away from the page', fs: 'Left full screen' };
  WR.says = e => e.k === 'away' ? `${WHY[e.why] || 'Left the page'} for ${WR.lasted(e.ms)}` : e.k === 'gone' ? `Closed or refreshed the page, back after ${WR.lasted(e.ms)}` : e.k === 'net' ? `Lost the internet for ${WR.lasted(e.ms)}` :
    e.k === 'paste' ? `${e.how === 'paste' ? 'Pasted' : 'Added all at once'} ${WR.many(e.n, 'character')}` : e.k === 'quote' ? `Copied ${WR.many(e.n, 'character')} from the past paper` : e.k === 'hand' ? 'Handed in' : e.k === 'in' ? 'Let back in' : e.k === 'start' ? 'Began' : e.k;

  WR.db = kind => OWFire.open(C.fire, 'writing-' + kind);
  // Draws Google's own sign-in button. This sign-in is only for the Writing Room: it never touches the LMS one.
  WR.google = (el, got) => {
    if (C.fire.emulator) { const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'Test sign-in'; b.onclick = () => got(localStorage.getItem('wr_fake')); el.replaceChildren(b); return; }
    const go = () => { google.accounts.id.initialize({ client_id: C.client, hd: C.domain, callback: r => got(r.credential), context: 'signin' }); google.accounts.id.renderButton(el, { theme: 'filled_black', size: 'large', text: 'signin_with', shape: 'pill' }); };
    if (window.google && google.accounts) return go();
    const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.onload = go; s.onerror = () => { el.textContent = 'Google sign-in could not load. Check the internet and refresh the page.'; }; document.head.append(s);
  };
  WR.who = tok => { try { return JSON.parse(tok[0] === '{' ? tok : decodeURIComponent(escape(atob(tok.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))))); } catch (e) { return {}; } };
})();
