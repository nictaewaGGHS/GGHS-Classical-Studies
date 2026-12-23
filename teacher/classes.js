/* Teacher page: the Class list and Gradebook tabs.
   Class lists and marks live only on the server (the 'Class list', 'Docs' and 'Submissions' tabs of the Sheet); nothing about real students is in this file.
   The sample class is made up here in the browser and is never saved. It shows until a real student is added, or until it is hidden. */
window.ClassTools = ({ out, esc, when, course, all, pages, tab, open }) => {
  const YEARS = Object.values(all), HIDE = 'gghs_sample_off2', DOMAIN = 'gghs.school.nz';
  let G = null, gYear = '', err = '', seq = 0;   // G: the server's answer for gYear
  let paste = {}, note = '', removing = '', confirmOnly = false, cell = null, S = null;
  const $ = s => out.querySelector(s), $$ = s => out.querySelectorAll(s);
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

  // ---- Sample class ----
  // 20 students in each year, Student 1 to Student 20. About half the year's units are finished and marked, the next is under way.
  function makeSample() {
    const SIZE = 20, scale = ['Not Achieved', 'Achieved', 'Merit', 'Excellence'];
    const s = { list: [], subs: [], docs: [], choices: [], seen: [] }, now = Date.now(), ago = d => new Date(now - d * 864e5).toISOString();
    const mix = (...n) => { let h = 7; n.forEach(x => { h = Math.imul(h ^ (x + 1), 2654435761); h ^= h >>> 15; }); return (h >>> 0) % 1000 / 1000; };   // the same made-up numbers every time
    // Each student has a usual level, and now and then does a bit better or worse.
    const grade = (y, i, a, b) => { const m = mix(y, i), usual = m < .1 ? 0 : m < .5 ? 1 : m < .82 ? 2 : 3, d = mix(y, i, a, b); return scale[Math.max(0, Math.min(3, usual + (d < .15 ? -1 : d > .82 ? 1 : 0)))]; };
    YEARS.forEach((c, y) => { for (let i = 0; i < SIZE; i++) {
      const name = 'Student ' + (i + 1), email = 'student' + (i + 1) + '.' + c.id + '@sample.example';
      s.list.push({ email, name, cls: c.id });
      if (i % 9 !== 8) s.seen.push({ email, name, last: ago(mix(y, i, 50) * 6) });
      const pick = {}; (c.picks || []).forEach(p => { pick[p.id] = p.units[i % p.units.length]; s.choices.push({ email, unit: p.id, option: pick[p.id] }); });
      const units = c.units.filter(u => { const p = pickOf(c, u); return !u.optional && (!p || pick[p.id] === u.id); }), done = Math.floor(units.length / 2);
      units.forEach((u, k) => {
        const opt = u.options && u.options[i % u.options.length];
        if (opt) s.choices.push({ email, unit: u.id, option: opt.id });
        if (k > done) return;
        const over = k < done, pg = (opt ? opt.pages : u.pages) || [], r = mix(y, i, k, 60);
        const n = over ? pg.length - (r < .6 ? 0 : Math.ceil(r * 4)) : Math.floor(pg.length * r);
        const when = over ? 30 * (done - k) : 0;   // days since the unit finished
        pg.slice(0, Math.max(0, n)).forEach((x, j) => { const m = over && j % 4 === 0; s.subs.push({ email, page: x.id, time: ago(when + 25 - j / 2), mark: m ? grade(y, i, k, j) : '', comment: m ? 'Sample comment.' : '', marked: m ? ago(when + 10) : '' }); });
        unitSetsAll(u, opt ? opt.id : '-').filter(x => x.assess && (!opt || x.option)).forEach((x, j) => {
          const late = over && k === done - 1 && i % 8 === 6;   // a few still to mark
          if (over) s.docs.push({ email, aid: x.assess, submitted: ago(when + 8), mark: late ? '' : grade(y, i, k, 70 + j), comment: late ? '' : 'Sample comment.', marked: late ? '' : ago(when + 3) });
          else if (r > .3) s.docs.push({ email, aid: x.assess, submitted: r > .85 ? ago(1) : '', mark: '', comment: '', marked: '' });
        });
      });
    } });
    return s;
  }
  const hidden = () => { try { return localStorage.getItem(HIDE) === '1'; } catch (e) { return false; } };
  const setHidden = v => { try { localStorage.setItem(HIDE, v ? '1' : '0'); } catch (e) {} };
  // The sample shows only while no real student is on any list.
  const sampleOn = () => !hidden() && !(G && G.list.length);
  const data = () => sampleOn() ? (S = S || makeSample()) : G;
  const banner = () => sampleOn() ? `<section class="card sample"><b>Sample class of 20.</b> These students and marks are made up so you can try things out. Nothing you change on them is saved, and they disappear when you add your first real student.
    <div class="row"><button class="btn ghost s" id="smoff">Remove the sample</button></div></section>` : '';

  // ---- Reading a pasted list ----
  // One student per line, in any order: email alone, "Name, email", "Name <email>", or columns copied from a spreadsheet.
  // Several emails on one line (copied from an email's To box) also work.
  function parseList(text) {
    const found = [], bad = [], seen = {}, re = /[^\s@,;<>"'()]+@[^\s@,;<>"'()]+\.[^\s@,;<>"'()]+/g;
    const clean = s => s.replace(/["<>()]/g, ' ').split(/[\t,;]+/).map(x => x.trim()).filter(x => /[^\s.]/.test(x) && !/\d/.test(x));
    const add = (email, name) => { email = email.toLowerCase().replace(/[.]+$/, '');
      if (!email.endsWith('@' + DOMAIN)) { bad.push(email); return; }
      if (seen[email]) return; seen[email] = 1; found.push({ email, name }); };
    String(text || '').split(/\r?\n/).forEach(line => {
      if (!line.trim()) return;
      const m = line.match(re) || [];
      if (!m.length) { bad.push(line.trim()); return; }
      // Two name columns: the one the email starts with is the first name; otherwise read them as Surname, First.
      const plain = t => t.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
      const named = (email, bit) => { const p = clean(bit), firstFirst = p.length > 1 && plain(p[0]) && plain(email).startsWith(plain(p[0]));
        add(email, p.length > 1 ? (firstFirst ? p[0] + ' ' + p[1] : p[1] + ' ' + p[0]) : p[0] || ''); };
      if (m.length === 1) { named(m[0], line.replace(m[0], ' ')); return; }
      let rest = line; m.forEach(e => { const k = rest.indexOf(e); named(e, rest.slice(0, k)); rest = rest.slice(k + e.length); });
    });
    return { found, bad };
  }

  // ---- Server ----
  async function fetchG() {
    const y = course().id, n = ++seq;
    try {
      const g = await SP.call('gradebook', { pages: pages() });
      if (n !== seq) return;
      G = g; gYear = y; err = '';
    } catch (e) { if (n !== seq) return; err = e.message === 'Unknown action.' ? 'The answers server needs its update before real class lists can be saved.' : e.message; }
    if (tab()) draw();
  }
  async function save(action, d, done) {
    note = 'Saving…'; const m = $('#clmsg'); if (m) m.textContent = note;
    try { const j = await SP.call(action, d); seq++; G = Object.assign({ subs: [], docs: [], choices: [] }, G, { list: j.list, seen: j.seen, only: j.only }); note = done; if (gYear !== course().id) fetchG(); }
    catch (e) { note = e.message === 'Unknown action.' ? 'Not saved: the answers server needs its update first.' : 'Not saved: ' + e.message; }
    draw(); return !note.startsWith('Not saved');
  }
  const nameOf = (d, x) => x.name || ((d.seen || []).find(s => s.email === x.email) || {}).name || x.email;
  const inClass = (d, y) => d.list.filter(x => x.cls === y).map(x => Object.assign({}, x, { name: nameOf(d, x) })).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

  // ---- Class list tab ----
  function classList() {
    const C = course(), d = data(), smp = sampleOn(), ps = d ? inClass(d, C.id) : [], text = paste[C.id] || '', r = parseList(text);
    const real = G ? G.list : [], at = {}; real.forEach(x => at[x.email] = x.cls);
    const movers = r.found.filter(x => at[x.email] && at[x.email] !== C.id), already = r.found.filter(x => at[x.email] === C.id);
    const yr = id => (all[id] || {}).year || id;
    const waiting = G ? G.seen.filter(s => !at[s.email]) : [];
    out.innerHTML = banner() + `<section class="card clist"><h2>${esc(C.year)} class list${smp ? ' <span class="ph">Sample</span>' : ''} <span class="sm" style="font-family:Arial">${plural(ps.length, 'student')}</span></h2>
      <p class="msg" id="clmsg" role="status">${esc(note || err)}</p>
      ${!d ? '<p class="empty">' + (err ? '' : 'Loading…') + '</p>' : ps.length ? `<div style="overflow-x:auto"><table><tr><th>Student</th><th>Email</th><th>Class</th><th>Last signed in</th><th></th></tr>${ps.map(x => { const s = d.seen.find(z => z.email === x.email);
        return `<tr><td><b>${esc(x.name)}</b></td><td>${esc(x.email)}</td><td><select data-mv="${esc(x.email)}" aria-label="Class for ${esc(x.name)}">${YEARS.map(c => `<option value="${c.id}"${c.id === x.cls ? ' selected' : ''}>${esc(c.year)}</option>`).join('')}</select></td>
          <td class="sm">${s ? esc(when(s.last)) : 'Not yet'}</td><td>${removing === x.email ? `<span class="sm">Take ${esc(x.name)} off the list? Their work is kept.</span><br><button class="btn bad s" data-rmy="${esc(x.email)}">Yes, remove</button> <button class="btn ghost s" data-rmn>Cancel</button>` : `<button class="btn ghost s" data-rm="${esc(x.email)}">Remove</button>`}</td></tr>`; }).join('')}</table></div>` : `<p class="empty">Nobody is on the ${esc(C.year)} list yet. Add your students below.</p>`}
    </section>
    <section class="card"><h2>Add students to ${esc(C.year)}</h2>
      <p>Paste your class, one student per line. An email on its own is fine, or a name and email, or columns copied from a spreadsheet.</p>
      <textarea id="paste" aria-label="Student emails" placeholder="first.last@${DOMAIN}">${esc(text)}</textarea>
      <div id="prev">${preview(r, movers, already, yr)}</div></section>
    ${waiting.length ? `<section class="card clist"><h2>Signed in, but not on a class list</h2><p class="msg">These people have signed in to the site. Choose a class to add them.</p><table>${waiting.map(x => `<tr><td><b>${esc(x.name || x.email)}</b><br><span class="sm">${esc(x.email)}</span></td><td class="sm">${esc(when(x.last))}</td><td><select data-add="${esc(x.email)}" data-n="${esc(x.name || '')}" aria-label="Add ${esc(x.name || x.email)} to a class"><option value="">Add to…</option>${YEARS.map(c => `<option value="${c.id}">${esc(c.year)}</option>`).join('')}</select></td></tr>`).join('')}</table></section>` : ''}
    <section class="card"><h2>Who can get in</h2>${!G ? '<p class="msg">' + esc(err || 'Loading…') + '</p>' : G.only ? `<p><b>Class list only is on.</b> Students need to be on a class list to get in. Your teacher account always gets in.</p><div class="row"><button class="btn ghost" id="onlyoff">Turn it off: let every GGHS account in</button></div>`
      : `<p><b>Class list only is off.</b> Anyone with a GGHS school account can get in.</p>` + (!real.length ? '<p class="msg">You can turn it on once you’ve added your real students.</p>' : !confirmOnly ? '<div class="row"><button class="btn" id="onlyask">Turn on class list only</button></div>'
        : `<p>${YEARS.map(c => esc(c.year) + ': ' + real.filter(x => x.cls === c.id).length).join(' · ')}. Everyone else will be shut out${waiting.length ? ', including ' + plural(waiting.length, 'person').replace('persons', 'people') + ' who ' + (waiting.length === 1 ? 'has' : 'have') + ' already signed in (listed above)' : ''}. You can turn it off again at any time.</p><div class="row"><button class="btn alt" id="onlyon">Yes, turn it on</button><button class="btn ghost" id="onlyno">Cancel</button></div>`)}</section>`;

    const t = $('#paste');
    t.oninput = () => { paste[C.id] = t.value; const q = parseList(t.value); $('#prev').innerHTML = preview(q, q.found.filter(x => at[x.email] && at[x.email] !== C.id), q.found.filter(x => at[x.email] === C.id), yr); wireAdd(); };
    function wireAdd() { const b = $('#addgo'); if (b) b.onclick = async () => { const q = parseList(t.value), had = paste[C.id]; b.disabled = true; paste[C.id] = '';
      if (!await save('addstudents', { cls: C.id, students: q.found }, plural(q.found.length, 'student') + ' saved to ' + C.year + '.')) { paste[C.id] = had; draw(); } }; }
    wireAdd();
    $$('[data-mv]').forEach(b => b.onchange = () => { const e = b.dataset.mv, x = d.list.find(z => z.email === e), to = b.value;
      if (smp) { x.cls = to; note = 'Moved to ' + yr(to) + ' (sample only).'; draw(); } else save('addstudents', { cls: to, students: [{ email: e }] }, nameOf(d, x) + ' moved to ' + yr(to) + '.'); });
    $$('[data-rm]').forEach(b => b.onclick = () => { removing = b.dataset.rm; draw(); });
    $$('[data-rmn]').forEach(b => b.onclick = () => { removing = ''; draw(); });
    $$('[data-rmy]').forEach(b => b.onclick = () => { const e = b.dataset.rmy, x = d.list.find(z => z.email === e); removing = '';
      if (smp) { S.list = S.list.filter(z => z.email !== e); note = 'Removed (sample only).'; draw(); } else save('removestudent', { email: e }, nameOf(d, x) + ' is off the list. Their work is kept: add them again and it comes back.'); });
    $$('[data-add]').forEach(b => b.onchange = () => b.value && save('addstudents', { cls: b.value, students: [{ email: b.dataset.add, name: b.dataset.n }] }, (b.dataset.n || b.dataset.add) + ' added to ' + yr(b.value) + '.'));
    const on = (id, f) => { const b = $('#' + id); if (b) b.onclick = f; };
    on('onlyask', () => { confirmOnly = true; draw(); }); on('onlyno', () => { confirmOnly = false; draw(); });
    on('onlyon', () => { confirmOnly = false; save('setlistonly', { on: true }, 'Class list only is on.'); });
    on('onlyoff', () => save('setlistonly', { on: false }, 'Class list only is off.'));
  }
  function preview(r, movers, already, yr) {
    if (!r.found.length && !r.bad.length) return '';
    return (movers.length ? `<p class="msg">${movers.map(x => esc(x.name || x.email)).join(', ')} will move here from another class.</p>` : '') +
      (already.length ? `<p class="msg">${plural(already.length, 'student')} already in this class.</p>` : '') +
      (r.bad.length ? `<p class="msg" style="color:#b5332a"><b>Not used</b> (no @${DOMAIN} email found): ${r.bad.slice(0, 8).map(esc).join(' · ')}${r.bad.length > 8 ? ' and ' + (r.bad.length - 8) + ' more' : ''}</p>` : '') +
      (r.found.length ? `<p class="msg"><b>Ready to add:</b> ${r.found.map(x => esc(x.name ? x.name + ' (' + x.email + ')' : x.email)).join(' · ')}</p><div class="row"><button class="btn alt" id="addgo">Add ${plural(r.found.length, 'student')} to ${esc(course().year)}</button></div>` : '');
  }

  // ---- Gradebook tab ----
  // What one student has for one unit: assessment Docs (with marks) and booklet sections or topic pages sent.
  function unitWork(d, C, u, email) {
    const ch = {}; d.choices.forEach(c => { if (c.email === email) ch[c.unit] = c.option; });
    const p = pickOf(C, u), opt = (u.options || []).find(o => o.id === ch[u.id]);
    const ids = unitAssess(u), docs = d.docs.filter(x => x.email === email && ids.indexOf(x.aid) >= 0);
    const sets = unitSetsAll(u), docName = aid => { const s = sets.find(x => x.assess === aid); return ids.length > 1 && s && s.name ? s.name : 'Assessment'; };
    const pg = [].concat(u.pages || [], ...(u.options || []).filter(o => !opt || o === opt).map(o => o.pages || []));
    const sent = pg.map(x => { const it = d.subs.filter(s => s.email === email && s.page === x.id), m = it.filter(s => s.mark || s.comment).pop(); return { pg: x, n: it.length, m }; }).filter(x => x.n);
    const extra = d.subs.filter(s => s.email === email && s.page === u.id && (s.mark || s.comment));
    // Which Docs this student should have: the topic they chose, or the unit's own.
    const due = u.options ? (opt ? unitSetsAll(u, opt.id).filter(s => s.option).map(s => s.assess).filter(Boolean) : []) : ids;
    return { off: !!(u.optional || p && ch[p.id] && ch[p.id] !== u.id) && !docs.length && !sent.length, noTopic: !!u.options && !opt, topic: opt, docs, docName, sent, extra, total: u.options && !opt ? 0 : pg.length, due };
  }
  const docState = x => !x ? 'Not started' : x.mark ? String(x.mark) : x.marked || x.comment ? 'Marked' : x.submitted ? 'Submitted' : 'In progress';
  function gradebook() {
    const C = course(), d = data();
    if (!d || (!sampleOn() && gYear !== C.id)) { out.innerHTML = banner() + `<p class="empty">${esc(err || 'Loading…')}</p>`; return; }
    const ps = inClass(d, C.id);
    const cellHtml = (x, u) => { const w = unitWork(d, C, u, x.email), on = cell && cell.e === x.email && cell.u === u.id;
      if (w.off) return `<td><span class="sm" style="padding:8px;display:block">${u.optional ? 'Optional, not started' : 'Not taking'}</span></td>`;
      const docs = w.due.concat(w.docs.map(z => z.aid).filter(a => w.due.indexOf(a) < 0)), many = docs.length > 1;
      return `<td><button class="gc${on ? ' on' : ''}" data-e="${esc(x.email)}" data-u="${u.id}">${w.topic ? `<span class="nm">${esc(w.topic.name)}</span>` : w.noTopic ? '<span class="nm">No topic chosen</span>' : ''}${docs.map(a => { const z = w.docs.find(y => y.aid === a), s = docState(z); return (many ? `<span class="nm">${esc(w.docName(a))}</span>` : '') + (z && z.mark ? `<b>${esc(s)}</b>` : `<span class="status ${!z ? 's0' : z.marked || z.comment ? 's3' : z.submitted ? 's2' : 's1'}">${s}</span>`); }).join('')}${u.exam ? '<span class="nm">Exam unit</span>' : ''}
        ${w.total ? `<span class="nm" style="margin-top:3px">${w.sent.length} / ${w.total} sections${w.sent.some(s => s.m) ? ' · ' + w.sent.filter(s => s.m).length + ' marked' : ''}</span>` : ''}</button></td>`; };
    out.innerHTML = banner() + `<section class="card"><h2>${esc(C.year)} gradebook${sampleOn() ? ' <span class="ph">Sample</span>' : ''}</h2>
      <p class="msg">Each box shows the assessment mark you gave, or how far the student has got, then how many coursework sections they’ve sent. Click a box for the details.</p>
      ${err && !sampleOn() ? `<p class="msg">${esc(err)}</p>` : ''}
      ${ps.length ? `<div style="overflow-x:auto"><table class="gb"><tr><th>Student</th>${C.units.map(u => `<th>${esc(u.name)}</th>`).join('')}</tr>${ps.map(x => `<tr><td><b>${esc(x.name)}</b></td>${C.units.map(u => cellHtml(x, u)).join('')}</tr>`).join('')}</table></div>` : `<p class="empty">Nobody is on the ${esc(C.year)} class list yet.</p><div class="row"><button class="btn alt" id="tolist">Add students</button></div>`}</section><div id="gdet">${detail(d, C)}</div>`;
    $$('.gc').forEach(b => b.onclick = () => { cell = { e: b.dataset.e, u: b.dataset.u }; draw(); $('#gdet').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); });
    $$('[data-go]').forEach(b => b.onclick = () => open(cell.u, b.dataset.go));
    const l = $('#tolist'); if (l) l.onclick = () => open('classlist', 'grid');
  }
  function detail(d, C) {
    const x = cell && d.list.find(z => z.email === cell.e && z.cls === C.id), u = cell && C.units.find(z => z.id === cell.u); if (!x || !u) return '';
    const w = unitWork(d, C, u, x.email), row = (a, m, c, t) => `<tr><td>${esc(a)}</td><td>${m === 'Sent, not marked' ? '<span class="sm">' + m + '</span>' : '<b>' + esc(m) + '</b>'}</td><td>${esc(c)}</td><td class="sm">${esc(t ? when(t) : '')}</td></tr>`;
    const rows = w.docs.map(z => row(w.docName(z.aid), docState(z), z.comment, z.marked || z.submitted)).concat(w.sent.map(s => row(s.pg.name, s.m ? s.m.mark || 'Commented' : 'Sent, not marked', s.m ? s.m.comment : '', s.m && s.m.marked)), w.extra.map(s => row(s.task, s.mark || 'Commented', s.comment, s.marked)));
    return `<section class="card"><h2>${esc(nameOf(d, x))}: ${esc(u.name)}</h2>${rows.length ? `<table><tr><th>Work</th><th>Mark</th><th>Comment</th><th>When</th></tr>${rows.join('')}</table>` : '<p class="empty">Nothing sent yet.</p>'}
      ${sampleOn() ? '' : `<div class="row">${unitAssess(u).length ? '<button class="btn alt s" data-go="assess">Mark assessments</button>' : ''}<button class="btn ghost s" data-go="work">Mark coursework</button></div>`}</section>`;
  }

  function draw() {
    if (!SP.user) return;
    const f = document.activeElement, typing = f && f.id === 'paste' ? [f.selectionStart, f.selectionEnd] : null;   // keep the cursor when fresh data arrives mid-typing
    tab() === 'gradebook' ? gradebook() : tab() === 'classlist' ? classList() : 0;
    if (typing && $('#paste')) { $('#paste').focus({ preventScroll: true }); $('#paste').setSelectionRange(...typing); }
    const b = $('#smoff'); if (b) b.onclick = () => { setHidden(true); note = ''; cell = null; draw(); };
    if (hidden() && G && !G.list.length) { out.insertAdjacentHTML('beforeend', '<div class="row"><button class="btn ghost s" id="smon">Show the sample class</button></div>'); $('#smon').onclick = () => { setHidden(false); S = null; draw(); }; }
  }
  let was = '';
  return {
    parseList, sample: makeSample,
    reset() { G = null; gYear = ''; S = null; cell = null; paste = {}; note = ''; was = ''; seq++; },
    show() { const k = course().id + tab(); if (k !== was) { note = ''; removing = ''; confirmOnly = false; cell = null; was = k; } draw(); if (SP.user) fetchG(); }
  };
};
