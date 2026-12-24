/* Home page: "Pick up where you left off" and new feedback.
   Loads after courses.js and stupid-pots/lms.js.
   - Where they left off is the newest of: the last page opened on this device (SP.lastPage, kept by lms.js) and the last page
     they sent answers from (the 'portal' call, so it follows them to other computers).
   - If that page's answers have been sent, or it has no questions (read: 1), the button goes to the next page not sent yet; at the end of a unit, to their next unit.
   - Feedback is new until they have looked at it on this device (SP.isNew / SP.sawFeedback in lms.js), for up to 30 days. */
(() => {
  const go = document.getElementById('lo-go'), fb = document.getElementById('lo-fb'), ROOT = window.SITE_ROOT, MW = 'my-work/', DAYS = 30;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const day = t => new Date(t).toLocaleDateString('en-NZ', { weekday: 'long', day: 'numeric', month: 'long' });
  const path = u => new URL(u, location.href).pathname;
  const courses = Object.values(window.COURSES);

  // Every page a student can work on, in order: R = { c: course, u: unit, o: topic or null, p: page, i: place in its list, list }
  const all = [];
  courses.forEach(c => c.units.forEach(u => (u.options || [null]).forEach(o => {
    const src = o || u; if (!src.site || !src.pages) return;
    src.pages.forEach((p, i) => all.push({ c, u, o, p, i, list: src.pages, url: ROOT + src.site + p.url }));
  })));
  const name = r => r.o ? r.u.name + ': ' + r.o.name : r.u.name;
  // Leaves out a unit or topic the student has since swapped for another.
  const theirs = (r, ch) => { const k = pickOf(r.c, r.u); return !(k && ch[k.id] && ch[k.id] !== r.u.id) && !(r.o && ch[r.u.id] && ch[r.u.id] !== r.o.id); };

  function find(portal) {
    const ch = (portal && portal.choices) || {}, subs = (portal && portal.subs) || [], spots = [];
    const sent = new Set(subs.map(x => String(x.page)));
    const L = SP.lastPage(), l = L && all.find(r => path(r.url) === L.path && theirs(r, ch));
    if (l) spots.push({ r: l, t: L.t });
    subs.forEach(x => { const r = all.find(a => a.p.id === String(x.page) && theirs(a, ch)); if (r) spots.push({ r, t: new Date(x.time).getTime() || 0 }); });
    if (!spots.length) return null;
    const { r, t } = spots.reduce((a, b) => b.t >= a.t ? b : a);
    if (!sent.has(r.p.id) && !r.p.read) return { url: r.url, big: r.p.name, small: name(r) + ' · ' + r.c.year, why: 'You had this page open on ' + day(t) + '.' };
    const next = all.find(a => a.u === r.u && a.o === r.o && a.i > r.i && !sent.has(a.p.id));
    if (next) return { url: next.url, big: next.p.name, small: name(next) + ' · ' + next.c.year, why: r.p.read ? 'This comes next. Last time you were reading ' + r.p.name + '.' : 'This comes next. You’ve sent your answers for ' + r.p.name + '.' };
    // The end of this unit: on to the next one, with its End of unit page beside it.
    const done = 'You’ve reached the end of ' + name(r) + '.', e = endUrl(r.o || r.u), end = e && ROOT + e;
    const mine = myUnits(r.c, ch), after = mine.slice(mine.indexOf(r.u) + 1);
    for (const u of after) {
      if (u.optional) continue;
      if (u.options && !ch[u.id]) return { url: ROOT + r.c.folder + '/#hub', big: 'Choose your topic', small: u.name + ' · ' + r.c.year, why: done, end };
      const n = all.find(a => a.u === u && (!a.o || a.o.id === ch[u.id]) && !sent.has(a.p.id));
      if (n) return { url: n.url, big: n.p.name, small: name(n) + ' · ' + n.c.year, why: done + ' This is your next unit.', end };
    }
    return end ? { url: end, big: 'Look back at the unit', small: name(r) + ' · ' + r.c.year, why: done }
      : { url: MW, big: 'My work', small: r.c.year, why: done };
  }
  function drawGo(portal) {
    const f = find(portal);
    go.innerHTML = !f ? '<p>Choose your year below and open any page. Next time you come back, that page will be waiting for you here.</p>'
      : `<a class="lo-btn" href="${esc(f.url)}"><span>${esc(f.small)}</span><b>${esc(f.big)} <i aria-hidden="true">→</i></b></a><p>${esc(f.why)}${f.end ? ` <a href="${esc(f.end)}">Look back at the unit you finished</a>` : ''}</p>`;
  }

  // One line for each piece of work with feedback they haven't looked at yet, newest first.
  function news(portal) {
    const out = [], ch = portal.choices || {}, by = {};
    (portal.subs || []).forEach(x => { const k = SP.fbKey(x); (by[k] = by[k] || []).push(x); });
    Object.values(by).forEach(it => {
      const x = it.filter(y => y.mark || y.comment).pop(); if (!x || !SP.isNew(x)) return;
      if (it.some(y => new Date(y.time) > new Date(x.marked))) return;   // sent again since, so they have read it
      const id = String(x.page), r = all.find(a => a.p.id === id), u = r ? r.u : courses.flatMap(c => c.units).find(y => y.id === id);
      const url = !u ? 'stupid-pots/my-work/#' + encodeURIComponent(id) : r && r.o && ch[u.id] !== r.o.id ? (r.p.id.startsWith('y13-') ? r.url : 'stupid-pots/my-work/#' + encodeURIComponent(id)) : MW + '#' + u.id + '/work/' + id;
      out.push({ t: new Date(x.marked), url, big: r ? r.p.name : x.title || x.task, small: r ? name(r) : u ? u.name : x.task });
    });
    Object.entries(portal.docs || {}).forEach(([aid, d]) => {
      if (!(d.mark || d.comment) || !SP.isNew(d)) return;
      const u = courses.flatMap(c => c.units).find(y => unitAssess(y).indexOf(aid) >= 0), a = (portal.assess || {})[aid];
      out.push({ t: new Date(d.marked), url: MW + (u ? '#' + u.id + '/assess' : ''), big: a ? a.title : 'Your assessment', small: 'Assessment' });
    });
    return out.filter(x => Date.now() - x.t < DAYS * 864e5).sort((a, b) => b.t - a.t);
  }
  function drawFb(portal, err) {
    if (!SP.user) { fb.innerHTML = '<p>Sign in at the top of the page to see if you have any.</p>'; return; }
    if (err) { fb.innerHTML = '<p>Couldn’t check just now. <a href="' + MW + '">Look on My work</a></p>'; return; }
    if (!portal) { fb.innerHTML = '<p>Checking…</p>'; return; }
    const n = news(portal);
    fb.innerHTML = !n.length ? `<p>Nothing new. <a href="${MW}">See all your work</a></p>`
      : '<ul>' + n.slice(0, 3).map(x => `<li><a href="${esc(x.url)}"><b>${esc(x.big)}</b><span>${esc(x.small)} · ${esc(day(x.t))}</span></a></li>`).join('') + '</ul>' + (n.length > 3 ? `<p>and ${n.length - 3} more on <a href="${MW}">My work</a></p>` : '');
  }

  let got = null, who = '';   // the last answer from the server, and whose it is
  async function load() {
    const me = SP.user ? SP.user.email : ''; if (me !== who) { who = me; got = null; }
    drawGo(got); drawFb(got);
    if (!me) return;
    try { const j = await SP.portal(); if (who !== me) return; got = j; drawGo(j); drawFb(j); } catch (e) { if (who === me && !got) drawFb(null, e); }
  }
  SP.ready.push(load); load();
  // Back button: the browser may show the page as it was, so work it out again.
  window.addEventListener('pageshow', e => { if (e.persisted) load(); });
})();
