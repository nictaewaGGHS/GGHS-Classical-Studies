/* "See it as a student": the teacher sees the site as a pretend student. Switched on by the button on the teacher page (teacher/index.html),
   which sets sessionStorage gghs_student_view, so it covers one browser tab; opening the teacher page switches it off again.
   stupid-pots/lms.js loads this file only in that view, signs the pretend student in (SP.user) and sends every SP.call here instead of to the server.
   NOTHING THE PRETEND STUDENT DOES IS SENT TO THE SERVER. Their work is kept in this browser (localStorage sv_work) in the same shape the
   server gives back. Only these are asked for with the teacher's own sign-in, and all of them only read: portal (announcements,
   assessments, closed choices), the Sparta class page, the card pictures, and the discussion and peer marking tasks as a student sees them. An action that is not in the list below is refused, so a new
   server action needs a line in ACTIONS before it works in this view.
   On the few pages without lms.js (nothing can be sent from those), gate.js loads this file for the bar at the bottom. */
(() => {
  if (window.StudentView) return;
  const FLAG = 'gghs_student_view', KEY = 'sv_work', ME = 'student.view@sample.example';
  const ROOT = document.currentScript.src.replace(/student-view\.js.*$/, '');
  const now = () => new Date().toISOString(), same = (a, b) => String(a) === String(b);
  const EMPTY = { subs: [], mcq: [], docs: {}, choices: {}, notes: {}, reflect: {}, review: {}, sparta: {}, talk: [], peer: {}, server: null };
  const work = () => { try { return Object.assign({}, JSON.parse(JSON.stringify(EMPTY)), JSON.parse(localStorage.getItem(KEY))); } catch (e) { return JSON.parse(JSON.stringify(EMPTY)); } };
  const change = f => { const w = work(), r = f(w); localStorage.setItem(KEY, JSON.stringify(w)); return r; };
  const text = (s, n) => String(s || '').trim().slice(0, n);

  // What every student gets from the server, read with the teacher's own sign-in. If that has run out, the last answer is used.
  let read = null, asked = null;
  async function shared() {
    try {
      const j = await (asked = asked || read('portal'));
      const s = { assess: j.assess, closed: j.closed, announcements: j.announcements, together: j.together };
      change(w => { w.server = s; }); return s;
    } catch (e) { asked = null; return work().server || { assess: {}, closed: [], announcements: [] }; }
  }
  // The Sparta class page: the real families, with the pretend student's own added, for this browser only.
  async function sparta(year) {
    let j;
    try { j = await read('sparta', year ? { year } : {}); }
    catch (e) { const d = new Date(), y = d.getFullYear() + (d.getMonth() === 11 ? 1 : 0); j = { year: Number(year) || y, years: [y], sons: [] }; }
    const top = Math.max(...j.years), mine = work().sparta[top] || null;
    const sons = j.sons.map(x => ({ mother: x.mother, son: x.son, picks: x.picks }));
    if (mine && same(j.year, top)) sons.push(Object.assign({ me: true }, mine));
    return { teacher: false, year: j.year, years: j.years, mine, sons, top };
  }

  // Class discussion and Peer marking: the real questions and tasks, with what the pretend student wrote added in this browser only.
  async function talk(year) {
    const j = await read('talk', { year, student: true }), mine = work().talk;
    j.questions.forEach(q => mine.filter(p => p.question === q.id).forEach(p => q.posts.push({ id: p.id, to: p.to, name: 'Student', words: p.words, time: p.time, changed: p.changed || '', hidden: false, me: true, teacher: false })));
    return { questions: j.questions };
  }
  const PARA = 'The Romans kept their gods happy with sacrifice. If one thing went wrong, they had to start the whole thing again. This shows that doing the ritual properly mattered more to them than how anyone felt.';
  async function peer(year) {
    const j = await read('peer', { year, student: true }), w = work().peer;
    j.tasks.forEach(t => { const m = w[t.id]; if (!m) return; const late = t.step === 'mark';
      if (m.words) t.mine = { words: m.words, sent: m.sent, taken: late, held: false, back: null };
      if (m.words && late) t.jobs = [Object.assign({ id: 'sv-' + t.id, words: PARA, ticks: [], good: '', next: '', done: false, back: false }, m.job)]; });
    return { tasks: j.tasks };
  }

  const ACTIONS = {
    talk: q => talk(q.year), peer: q => peer(q.year),
    talkpost: q => { const t = text(q.words, 4000); if (!t) throw new Error('Write something first.');
      change(w => { const p = q.id && w.talk.find(x => x.id === q.id); if (p) { p.words = t; p.changed = now(); } else w.talk.push({ id: 'sv' + Date.now(), question: q.question, to: q.to || '', words: t, time: now() }); }); return talk(q.year); },
    peersend: q => { const t = text(q.words, 4000); if (!t) throw new Error('Write something first.');
      change(w => { w.peer[q.id] = Object.assign({}, w.peer[q.id], { words: t, sent: now() }); }); return peer(q.year); },
    peermark: q => { const id = String(q.id).slice(3); change(w => { w.peer[id].job = { ticks: q.ticks, good: text(q.good, 4000), next: text(q.next, 4000), done: true }; }); return peer(q.year); },
    hello: () => ({ name: 'Student', email: ME, teacher: false }),
    access: () => ({ allowed: true }),
    submit: q => { const t = text(q.text, 20000); if (!t) throw new Error('Nothing to submit.');
      change(w => w.subs.push({ time: now(), page: String(q.page), title: q.title || '', task: q.task || 'Thick description', answer: t, mark: '', comment: '', marked: '', self: '' })); },
    mine: q => ({ items: work().subs.filter(x => same(x.page, q.page)) }),
    myall: () => ({ items: work().subs }),
    selfcheck: q => change(w => { const x = w.subs.filter(y => same(y.page, q.page) && same(y.task, q.task)).pop(); if (!x) throw new Error('Submit your answer first.'); x.self = text(q.self, 2000); }),
    mcq: q => { change(w => w.mcq.push({ time: now(), page: String(q.page), set: q.set || '', score: Number(q.score) || 0, total: Number(q.total) || 0 })); },
    portal: async () => { const s = await shared(), w = work(), goals = {};
      Object.keys(w.reflect).forEach(u => { if (w.reflect[u].goal) goals[u] = w.reflect[u].goal; });
      return { subs: w.subs, mcq: w.mcq, docs: w.docs, choices: w.choices, notes: w.notes && Object.keys(w.notes).reduce((r, u) => (r[u] = ROOT + 'student-view/#' + u, r), {}), goals, assess: s.assess, closed: s.closed, announcements: s.announcements, together: s.together }; },
    addnote: q => { const t = text(q.note, 5000); if (!t) throw new Error('Write something first.');
      change(w => { const n = w.notes[q.unit] = w.notes[q.unit] || { sections: [], list: [] }; n.sections = q.sections || n.sections; n.list.push({ section: q.section || 'General notes', note: t }); });
      return { url: ROOT + 'student-view/#' + q.unit }; },
    choose: async q => { const s = await shared(); if ((s.closed || []).indexOf(q.unit) >= 0) throw new Error('Your teacher has closed this choice. Ask them if you need to change it.');
      change(w => { w.choices[q.unit] = q.option; }); return { choices: work().choices, closed: s.closed }; },
    // The student's "own copy" is the template itself, opened to look at only, so no Doc is made in Drive and the template can't be changed by accident.
    opendoc: async q => { const a = ((await shared()).assess || {})[q.aid]; if (!a) throw new Error('Unknown assessment.');
      if (!a.tpl) throw new Error('This assessment has no task Doc to show in student view yet.');
      const url = 'https://docs.google.com/document/d/' + a.tpl + '/preview';
      change(w => { w.docs[q.aid] = w.docs[q.aid] || { aid: q.aid, url, id: a.tpl, created: now(), submitted: '', mark: '', comment: '', marked: '' }; }); return { url }; },
    submitdoc: q => change(w => { if (!w.docs[q.aid]) throw new Error('Create your Doc first.'); w.docs[q.aid].submitted = now(); }),
    track: async () => read('track'),
    endunit: q => { const w = work(); return { reflect: w.reflect[q.unit] || null, review: w.review[q.unit] || null }; },
    endreflect: q => { change(w => { w.reflect[q.unit] = { sure: q.sure || {}, proud: text(q.proud, 2000), feedback: text(q.feedback, 2000), goal: text(q.goal, 2000), updated: now() }; }); },
    endreview: q => { change(w => { w.review[q.unit] = { helped: q.helped || [], dragged: text(q.dragged, 2000), change: text(q.change, 2000), hide: !!q.hide }; }); },
    sparta: async q => { const s = await sparta(q.year); delete s.top; return s; },
    spartasave: async q => { const s = await sparta(), had = s.mine, others = s.sons.filter(x => !x.me);
      if (!had && others.some(x => x.son === q.son)) throw new Error('That son’s name is already taken in your class. Please pick another.');
      if (!had && others.some(x => x.mother === q.mother)) throw new Error('That mother’s name is already taken in your class. Please pick another.');
      const m = { mother: had ? had.mother : q.mother, son: had ? had.son : q.son, picks: Object.assign({}, had && had.picks) };
      Object.keys(q.picks || {}).forEach(k => { const a = m.picks[k], b = String(q.picks[k] || ''); if (!a || (a.length === 1 && b[0] === a)) m.picks[k] = b; });
      change(w => { w.sparta[s.top] = m; }); return { mine: m }; },
    cardart: async q => { const j = await read('cardart', { have: q.have }); return { teacher: false, art: j.art }; }
  };

  window.StudentView = {
    work,
    // reader(action, data): asks the real server with the teacher's own sign-in (from lms.js). Used only for the reads above.
    call: async (action, data, reader) => {
      read = reader;
      if (!Object.prototype.hasOwnProperty.call(ACTIONS, action)) throw new Error('This doesn’t work in student view. Nothing was sent.');
      return JSON.parse(JSON.stringify(Object.assign({ ok: true }, await ACTIONS[action](data || {}))));
    }
  };

  // A link that opens a new tab stays in student view there: the new tab gets a copy of this tab's sessionStorage only if this tab is its opener.
  const inside = a => a && a.origin === location.origin && !a.hasAttribute('download');
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]'); if (!inside(a)) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey) { e.preventDefault(); window.open(a.href, '_blank'); }
    else if (a.target === '_blank') a.rel = 'opener';
  }, true);
  document.addEventListener('auxclick', e => { const a = e.button === 1 && e.target.closest && e.target.closest('a[href]'); if (inside(a)) { e.preventDefault(); window.open(a.href, '_blank'); } }, true);
  // The Back button can bring this page back after the teacher page switched the view off: it still shows the bar, so it is still student view.
  window.addEventListener('pageshow', e => { if (e.persisted) try { sessionStorage.setItem(FLAG, '1'); } catch (x) {} });

  // The bar along the bottom. Pages inside the year page's frame don't need their own.
  if (window.top !== window) return;
  function bar() {
    const st = document.createElement('style');
    st.textContent = `#svbar{position:fixed;left:0;right:0;bottom:0;z-index:99998;display:flex;gap:8px 14px;align-items:center;justify-content:center;flex-wrap:wrap;padding:10px 16px;background:#cf7a3c;color:#140e0b;font:17px/1.35 Arial,sans-serif;box-shadow:0 -3px 12px rgba(0,0,0,.3);box-sizing:border-box}
    #svbar button{font:700 16px Arial,sans-serif;padding:8px 18px;border-radius:999px;border:2px solid #140e0b;background:transparent;color:#140e0b;cursor:pointer}#svbar button.sv-out{background:#140e0b;color:#f3ecdc}
    #svbar button:focus-visible{outline:3px solid #fff;outline-offset:2px}@media print{#svbar{display:none}}`;
    document.head.appendChild(st);
    const b = document.createElement('div'); b.id = 'svbar'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Student view');
    b.innerHTML = '<span><b>Student view.</b> Try anything: nothing you do here is sent or marked.</span><button type="button" class="sv-new">Start again as a new student</button><button type="button" class="sv-out">Back to teacher page</button>';
    document.body.appendChild(b);
    const fit = () => { document.body.style.paddingBottom = b.offsetHeight + 'px'; }; fit(); window.addEventListener('resize', fit);
    b.querySelector('.sv-new').onclick = e => {
      const n = e.currentTarget; if (!n.dataset.sure) { n.dataset.sure = 1; n.textContent = 'Clear everything this student did?'; fit(); return; }
      // Everything the pages keep for one student has their email in its name.
      Object.keys(localStorage).filter(k => k === KEY || k.indexOf(ME) >= 0 || String(localStorage.getItem(k)).indexOf(ME) >= 0 || k.indexOf('sv_emb:') === 0).forEach(k => localStorage.removeItem(k));
      location.href = ROOT;
    };
    b.querySelector('.sv-out').onclick = () => { sessionStorage.removeItem(FLAG); location.href = ROOT + 'teacher/'; };
  }
  if (document.body) bar(); else document.addEventListener('DOMContentLoaded', bar);
})();
