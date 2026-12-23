/* Teacher page: the Analytics tab. So far it holds one thing, the class's End of unit answers (units/end-of-unit.js);
   anything added later goes in its own section under show().
   Students' answers live only on the server ('Reflections' and 'Unit reviews' in the Sheet). When a student hides their name on the
   unit review, the server sends no name and no email. The made-up class is written here and is never saved. */
window.AnalyticsTools = ({ out, esc, when, course, subs, here }) => {
  const RATE = ['Not yet', 'A bit', 'Mostly', 'Very sure'];
  const HELPED = { booklet: 'The booklet', talk: 'Talking in class', quiz: 'Practice quizzes', games: 'The games', videos: 'Videos' };
  const CSS = `.an-lg{display:flex;gap:6px 18px;flex-wrap:wrap;font-size:16px;margin:10px 0}.an-lg i{display:inline-block;width:16px;height:16px;border-radius:4px;margin-right:7px;vertical-align:-2px}
    .an-r{display:grid;grid-template-columns:210px 1fr;gap:12px;align-items:center;margin:8px 0;font-size:17px}.an-b{display:flex;gap:2px;height:30px}
    .an-b span{display:grid;place-items:center;min-width:24px;font:700 15px Arial;border-radius:4px}.an-l1{background:#dba672;color:#140e0b}.an-l2{background:#bd6f35;color:#140e0b}.an-l3{background:#8c451b;color:#fff}.an-l4{background:#4a220d;color:#fff}
    .an-h{display:flex;align-items:center;gap:10px}.an-h i{display:block;height:20px;border-radius:0 4px 4px 0;background:#a8521f}
    .an-q{margin:8px 0;padding:10px 14px;background:#fff;border:1px solid #e3d6c2;border-radius:10px;white-space:pre-line}.an-q small{display:block;color:#5a4636;font-size:15px;margin-top:2px}
    .an-st{border-top:1px solid #d9c9b0}.an-st summary{cursor:pointer;padding:12px 0;font-size:18px}.an-st summary span{color:#5a4636;font-size:16px}.an-st dl{margin:0 0 16px}.an-st dt{font-weight:700;font-size:16px;margin-top:10px}.an-st dd{margin:2px 0 0;white-space:pre-line}
    @media(max-width:700px){.an-r{grid-template-columns:1fr;gap:3px}}`;
  let unitId = '', got = {}, err = {}, sample = null, seq = 0;   // sample: null = until real answers arrive, then true or false once chosen

  // ---- Made-up class, written for the look of the page. Section ratings run in booklet order.
  function made(u) {
    const S = [
      ['Ariadne', '44334343', 'My answers on the last part. I used three sources and explained each one.', 'You said to add evidence. I went back and added a source.', 'Send each section the week we do it, not all at the end.'],
      ['Atalanta', '43323221', 'Learning all the names.', 'I was told to explain more. I tried, but I still run out of time.', 'Ask for help sooner when I’m lost.'],
      ['Cassandra', '44444344', 'Spotting what the source left out.', 'You said to say why the source matters, so I now end each answer with that.', 'Read the whole question before I start.'],
      ['Daphne', '33212121', 'I finished it.', 'I didn’t look at my feedback until today.', 'Check My work every Monday.'],
      ['Electra', '43433232', 'My assessment paragraph on my best source.', 'You said my quote was too long, so I cut it to the important words.', 'Practise with the quizzes before we write.'],
      ['Hermione', '44444444', 'Everything, but mostly my sources.', 'You said to write less. I am working on it.', 'Write shorter answers.'],
      ['Ismene', '32222121', 'Asking a question in class.', '', 'Do the reading before class.'],
      ['Phaedra', '43333222', 'Getting full marks on a quiz.', 'You told me to name the source. I do that every time now.', 'Use the key words in my answers.']];
    const V = [
      ['', ['talk', 'games'], 'There were so many people and I lost track of who was who.', 'A one-page chart of the people.'],
      ['Hermione Sample', ['booklet', 'quiz'], 'Nothing really.', 'More sources to read.'],
      ['', ['videos', 'quiz', 'talk'], 'The last two weeks felt rushed.', 'Start the assessment earlier.'],
      ['Ariadne Sample', ['booklet', 'talk'], 'The middle has a lot of new words at once.', 'Do the key words first.'],
      ['Phaedra Sample', ['games'], 'Long readings on a Friday.', 'Quizzes on Fridays.'],
      ['', ['talk', 'videos'], 'I got lost halfway and was too shy to ask.', 'A way to ask questions without putting my hand up.'],
      ['Electra Sample', ['quiz', 'talk'], '', 'More time on the sources.']];
    return { reflections: S.map((x, i) => ({ name: x[0] + ' Sample', sent: Math.max(3, u.pages.length - i % 5), sure: Object.fromEntries(secs[u.id].map((p, k) => [p.id, Number(x[1][k % 8])])), proud: x[2], feedback: x[3], goal: x[4] })),
      reviews: V.map(x => ({ name: x[0], helped: x[1], dragged: x[2], change: x[3], hide: !x[0] })) };
  }
  // Every unit with an End of unit page, and every Ideologies topic with one. secs = what students rate on that page (end/secs.json).
  const units = () => [].concat(...course().units.map(u => (u.endpage ? [u] : []).concat((u.options || []).filter(o => o.endpage).map(o => Object.assign({}, o, { id: u.id + '-' + o.id, name: u.name + ': ' + o.name })))));
  const secs = {};
  async function fetchIt(u) {
    const n = ++seq;
    if (!secs[u.id]) try { secs[u.id] = await fetch('../' + endUrl(u) + 'secs.json?v=' + Date.now()).then(r => { if (!r.ok) throw 0; return r.json(); }); } catch (e) { err[u.id] = 'Couldn’t load this unit’s sections. Refresh the page to try again.'; }
    if (n === seq && here()) draw();
    try { const j = await SP.call('endclass', { unit: u.id }); got[u.id] = j; if (secs[u.id]) err[u.id] = ''; }
    catch (e) { err[u.id] = e.message === 'Unknown action.' ? 'The answers server needs its update before the class’s answers can show.' : e.message; }
    if (n === seq && here()) draw();
  }
  function draw() {
    const us = units(), C = course(), top = `<style>${CSS}</style><section class="card"><h2>${esc(C.year)} analytics</h2>`;
    if (!us.length) { out.innerHTML = top + `<p>No ${esc(C.year)} unit has an End of unit page yet. The first one is on Roman Religion, in Year 11.</p></section>`; return; }
    const u = us.find(x => x.id === unitId) || us[0], real = got[u.id], any = !!real && real.reflections.length + real.reviews.length > 0;
    const demo = sample === null ? !any : sample, P = secs[u.id], d = !P ? null : demo ? made(u) : real;
    const R = d ? d.reflections.filter(x => !x.test) : [], V = d ? d.reviews.filter(x => !x.test) : [], tests = d ? d.reflections.concat(d.reviews).filter(x => x.test).length : 0;
    const sentN = x => demo ? x.sent : u.pages.filter(p => subs().some(s => String(s.email).toLowerCase() === x.email && s.page === p.id)).length;
    let h = top + `<h3>End of unit: ${esc(u.name)}</h3>
      ${us.length > 1 ? `<div class="row">${us.map(x => `<button class="btn ${x === u ? 'alt' : 'ghost'} s" data-unit="${x.id}">${esc(x.name)}</button>`).join('')}</div>` : ''}
      <p>${d ? `<b>${R.length}</b> reflection${R.length === 1 ? '' : 's'} and <b>${V.length}</b> unit review${V.length === 1 ? '' : 's'} sent.` : esc(err[u.id] || 'Loading…')} <a href="../${esc(endUrl(u))}" target="_blank">Open the students’ page</a></p>
      ${tests ? '<p class="msg">Answers you sent yourself are shown below as a test and aren’t counted.</p>' : ''}
      ${demo ? `<div class="card sample" style="margin-bottom:0"><b>Made-up class.</b> These students and answers are invented so you can see how the page looks. Nothing here is saved.${err[u.id] ? '<br>' + esc(err[u.id]) : real && !any ? '<br>No real answers have been sent yet.' : ''}</div>` : ''}
      <div class="row"><button class="btn ghost s" id="an-sw">${demo ? 'Show my real class' : 'Show the made-up class'}</button></div></section>`;
    if (d) {
      const quote = (x, t) => `<div class="an-q">${esc(t)}<small>${x.test ? 'You (test)' : x.hide ? 'Name hidden by the student' : esc(x.name)}</small></div>`;
      const said = f => d.reviews.filter(x => x[f]).map(x => quote(x, x[f])).join('') || '<p class="msg">Nothing written yet.</p>';
      h += `<section class="card"><h2>How sure the class feels</h2><p class="msg">Each bar is one ${P[0].part ? 'part of the unit' : 'section'}. The numbers are how many students tapped each answer.</p>
        <div class="an-lg">${RATE.map((t, i) => `<span><i class="an-l${i + 1}"></i>${t}</span>`).join('')}</div>
        ${P.map(p => { const c = [1, 2, 3, 4].map(n => R.filter(x => x.sure[p.id] === n).length), all = c.reduce((a, b) => a + b, 0);
          return `<div class="an-r"><span>${esc(p.name)}${p.part ? `<br><small>${esc(p.short)}</small>` : ''}</span>${all ? `<div class="an-b">${c.map((n, i) => n ? `<span class="an-l${i + 1}" style="flex:${n} 1 0" title="${RATE[i]}: ${n} of ${all}">${n}</span>` : '').join('')}</div>` : '<span class="msg">No taps yet</span>'}</div>`; }).join('')}</section>
      <section class="card"><h2>What they thought of the unit</h2><h3>What helped most</h3>
        ${Object.keys(HELPED).filter(k => k !== 'games' || C.games).map(k => ({ k, n: V.filter(x => x.helped.indexOf(k) >= 0).length })).sort((a, b) => b.n - a.n).map(x => `<div class="an-r"><span>${HELPED[x.k]}</span><div class="an-h"><i style="width:${V.length ? x.n / V.length * 85 : 0}%"></i><b>${x.n}</b></div></div>`).join('')}
        <h3>What dragged, or lost them</h3>${said('dragged')}<h3>One thing to change for next year</h3>${said('change')}</section>
      <section class="card"><h2>Each student’s reflection</h2><p class="msg">Click a name to read it. Students know you can see their name here.</p>
        ${d.reflections.slice().sort((a, b) => a.name.localeCompare(b.name)).map(x => { const low = P.filter(p => x.sure[p.id] && x.sure[p.id] < 3);
          return `<details class="an-st"><summary><b>${esc(x.name)}</b>${x.test ? ' (you, test)' : ''} <span>· ${sentN(x)} of ${u.pages.length} sections sent${low.length ? ' · less sure about ' + low.map(p => esc(p.part ? p.name : p.short)).join(', ') : ''}</span></summary><dl>
            <dt>How sure they feel</dt><dd>${P.map(p => esc(p.name) + ': ' + (RATE[x.sure[p.id] - 1] || 'no answer')).join('\n')}</dd>
            ${[['Proudest of', x.proud], ['Feedback they got, and what they did with it', x.feedback], ['One thing they’ll do differently next', x.goal]].map(([t, v]) => `<dt>${t}</dt><dd>${v ? esc(v) : '<span class="msg">Left blank</span>'}</dd>`).join('')}
            ${x.updated ? `<dt>Sent</dt><dd>${esc(when(x.updated))}</dd>` : ''}</dl></details>`; }).join('') || '<p class="empty">No reflections yet.</p>'}</section>`;
    }
    out.innerHTML = h;
    out.querySelector('#an-sw').onclick = () => { sample = !demo; draw(); };
    out.querySelectorAll('[data-unit]').forEach(b => b.onclick = () => { unitId = b.dataset.unit; sample = null; show(); });
  }
  function show() { draw(); const us = units(), u = us.find(x => x.id === unitId) || us[0]; if (u && SP.user) fetchIt(u); }
  return { show };
};
