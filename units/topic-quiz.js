/* Topic quizzes: the only way up a rank in every unit's badge system (Nic, 23 Dec 2026). Practice only, not a formal assessment.
   A unit's sections are grouped into topics (units/<id>/quizzes.txt; build.py writes quizzes.json). One quiz for each step up the
   ladder, taken in order: 10 questions drawn from the topic, 8 right to pass, as many tries as they like. The last quiz is on the
   whole unit (@final). 10 out of 10 opens the story's extra (black beans, new armour...). Passed is passed: nothing is ever lost.
   Every finished try goes to the server with the action 'mcq': page '<unit>-rankquiz', set 'q1', 'q2'..., score, total, and
   answers [[question id, option picked], ...] where option 0 is the right one. The teacher page's Analytics tab reads them.
   A try that couldn't be sent waits on this device (localStorage tq_wait_<email>) and goes next time.
   Loaded before units/badge-game.js or the unit's own game.js, which draw the ranks. The practice quiz on each booklet page is separate
   and still sends nothing.
     TQ.results(unit, portal) -> [{ best, tries, at }] by quiz (at = when it was first passed) · TQ.passed(results) -> how many, in order
     TQ.load(unit) -> [{ name, secs, qs, final }] · TQ.run(box, {...}) draws one try · TQ.list(...) the list of quizzes
     TQ.certificate({...}) shows one certificate, ready to print */
(() => {
  const UNITS = (document.currentScript && document.currentScript.src || '').replace(/topic-quiz\.js.*$/, '');
  const ASK = 10, PASS = 8;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const who = () => (window.SP && SP.who && SP.who()) || '';
  const read = (k, or) => { try { return JSON.parse(localStorage.getItem(k)) || or; } catch (e) { return or; } };
  const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const pageOf = unit => unit + '-rankquiz';

  // ---- results: what the server has, plus any tries still waiting to be sent from this device
  const waiting = () => read('tq_wait_' + who(), []);
  function results(unit, portal) {
    const out = [];
    ((portal && portal.mcq) || []).concat(waiting()).forEach(x => {
      const m = x.page === pageOf(unit) && /^q(\d+)$/.exec(x.set); if (!m) return;
      const r = out[m[1] - 1] || (out[m[1] - 1] = { best: 0, tries: 0, at: '' }), s = Number(x.score) || 0;
      r.tries++; r.best = Math.max(r.best, s); if (s >= PASS && (!r.at || new Date(x.time) < new Date(r.at))) r.at = x.time;
    });
    return out;
  }
  const passed = R => { let n = 0; while (R[n] && R[n].best >= PASS) n++; return n; };
  // Send what is waiting, oldest first. True when nothing is left.
  let sending = null;
  function flush() {
    return sending = sending || (async () => {
      const me = who(), k = 'tq_wait_' + me;
      try {
        while (me && who() === me && read(k, []).length) {
          const x = read(k, [])[0];
          await SP.call('mcq', { page: x.page, set: x.set, score: x.score, total: x.total, answers: x.answers });
          keep(k, read(k, []).filter(y => y.time !== x.time));
        }
        return !read(k, []).length;
      } catch (e) { return false; }
    })().finally(() => { sending = null; });
  }

  const files = {};
  const load = unit => files[unit] = files[unit] || fetch(UNITS + unit + '/quizzes.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error('Couldn’t load the quizzes. Refresh the page to try again.'); return r.json(); })
    .then(T => { T.forEach(t => { if (t.final) t.qs = [].concat(...T.filter(x => !x.final).map(x => x.qs)); }); return T; }).catch(e => { delete files[unit]; throw e; });

  // Ten questions spread over the topic's sections, choosing ones this student hasn't just seen where there are enough.
  function draw(unit, k, t) {
    const key = 'tq_seen_' + unit + '_' + k + '_' + who(), seen = read(key, []), by = {};
    mix(t.qs).sort((a, b) => seen.includes(a.id) - seen.includes(b.id)).forEach(q => (by[q.p] = by[q.p] || []).push(q));
    const secs = mix(Object.values(by)), out = [];
    while (out.length < ASK && secs.some(s => s.length)) {
      const fresh = secs.filter(s => s.length && !seen.includes(s[0].id));
      (fresh.length ? fresh : secs).forEach(s => { if (s.length && out.length < ASK) out.push(s.shift()); });
    }
    keep(key, out.map(q => q.id));
    return mix(out);
  }

  const css = `
.tq-tag{display:inline-block;padding:2px 11px;border-radius:99px;border:2px solid #140e0b;background:#cf7a3c;color:#140e0b;font:700 14px/1.4 Arial,sans-serif;white-space:nowrap;margin-right:6px}
.tq{font:18px/1.5 Arial,sans-serif;color:#140e0b}.tq h2{font:400 27px Georgia,serif;margin:0 0 6px}.tq h2:focus,.tq .q:focus{outline:none}.tq .n{font-size:16px;color:#5a4636;margin:0 0 6px}
.tq .bar{height:10px;background:#e8dcc6;border-radius:99px;overflow:hidden;margin:0 0 14px}.tq .bar i{display:block;height:100%;background:#cf7a3c}
.tq .q{font:400 24px/1.35 Georgia,serif;margin:0 0 14px}.tq .o{display:grid;gap:10px}
.tq .o button{text-align:left;padding:14px 18px;border-radius:12px;border:2px solid #140e0b;background:#fff;font:18px/1.4 Arial,sans-serif;color:#140e0b;cursor:pointer}.tq .o button:hover,.tq .o button:focus-visible{background:#f0d9b5;outline:3px solid #cf7a3c}
.tq .s{font:400 52px Georgia,serif;margin:0;line-height:1.1}.tq ul{margin:6px 0 14px;padding-left:22px}.tq li{margin:8px 0}.tq li small{display:block;color:#5a4636;font-size:16px}
.tq-b{display:inline-block;width:auto;padding:12px 24px;border-radius:999px;border:0;background:#140e0b;color:#f3ecdc;font:700 18px Arial,sans-serif;cursor:pointer;text-decoration:none}.tq-b.x{background:#cf7a3c;color:#140e0b}.tq-b.g{background:#fff;color:#140e0b;border:2px solid #140e0b;padding:8px 16px;font-size:16px}
.tq-l{list-style:none;margin:10px 0 0;padding:0}.tq-l li{display:flex;gap:14px;align-items:center;flex-wrap:wrap;padding:10px 0;border-top:1px solid #e3d6c2}.tq-l .m{flex:1;min-width:200px}.tq-l .m small{display:block;color:#5a4636;font-size:16px}
.tq-l .d{width:52px;height:52px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 18px Arial,sans-serif;border:2px dashed #b9a88f;background:#efe6d6;color:#5a4636}
.tq-l .on .d{border:3px solid #140e0b;background:radial-gradient(circle at 35% 30%,#f2c48f,#cf7a3c 65%);color:#140e0b}.tq-l .gold .d{border:3px solid #a87a12;background:radial-gradient(circle at 35% 30%,#fff3bf,#e3b423 65%);color:#140e0b;box-shadow:0 0 0 3px #f6e2a0}
.tq-cert{box-sizing:border-box;width:100%;max-width:980px;aspect-ratio:297/210;margin:0 auto;background:#fffaf2;color:#140e0b;border:3px solid #140e0b;outline:10px solid #cf7a3c;outline-offset:-20px;padding:5.2% 7%;text-align:center;font:400 18px/1.4 Georgia,serif;display:flex;flex-direction:column;align-items:center;justify-content:space-between;container-type:inline-size;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.tq-cert p{margin:0;font-size:2.1cqw}.tq-cert .k{font:700 1.7cqw Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#8a4a1c}.tq-cert .who{font-size:5.2cqw;line-height:1.1;border-bottom:2px solid #cf7a3c;padding:0 4% 1%}.tq-cert .rk{font-size:4.3cqw;line-height:1.15;color:#8a4a1c}.tq-cert .ab{font-size:1.85cqw;max-width:80%;color:#3a2e26}
.tq-cert .pc{line-height:0;height:17cqw}.tq-cert .pc svg{height:100%;width:auto;max-width:40cqw}.tq-cert .ft{width:100%;display:flex;justify-content:space-between;align-items:end;gap:4%;font-size:1.8cqw}.tq-cert .ft span{flex:1;border-top:2px solid #140e0b;padding-top:1%}.tq-cert .ft b{flex:1.2;font-weight:400}
.tq-over{position:fixed;inset:0;z-index:9999;background:rgba(20,14,11,.88);overflow:auto;padding:20px}.tq-over .r{max-width:980px;margin:0 auto 16px;display:flex;gap:10px;flex-wrap:wrap}
@media print{@page{size:A4 landscape;margin:0}html,body{background:#fff!important}body.tq-print>*:not(.tq-over){display:none!important}.tq-over{position:static;background:#fff;padding:0;overflow:visible}.tq-over .r{display:none}.tq-cert{width:297mm;height:209mm;max-width:none;border:0}}`;
  function style() { if (document.getElementById('tq-css')) return; const s = document.createElement('style'); s.id = 'tq-css'; s.textContent = css; document.head.appendChild(s); }

  // On every quiz that counts for a rank. The booklet pages say "Practice" on the ones that don't (build.py).
  const TAG = '<span class="tq-tag">★ Rank quiz</span>';

  // ---- one try, drawn in box. o: { unit, k (quiz number from 0), topic, trial (teacher: nothing is saved), win(score, best) -> what passing gave them, done() }
  function run(box, o) {
    style();
    const list = draw(o.unit, o.k, o.topic), picks = []; let at = 0;
    const title = (o.topic.final ? 'Final quiz: ' : 'Topic quiz ' + (o.k + 1) + ': ') + o.topic.name;
    const ask = () => {
      const x = list[at];
      box.innerHTML = `<div class="tq"><p class="n">${TAG}${esc(title)} · question ${at + 1} of ${list.length}</p><div class="bar" aria-hidden="true"><i style="width:${at / list.length * 100}%"></i></div><p class="q" tabindex="-1">${x.q}</p><div class="o">${mix(x.a.map((t, i) => i)).map(i => `<button type="button" data-i="${i}">${x.a[i]}</button>`).join('')}</div></div>`;
      const shown = performance.now(); box.querySelector('.q').focus({ preventScroll: true });
      box.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => {
        if (performance.now() - shown < 250) return;   // a double click must not answer the next question too
        picks.push([x.id, +b.dataset.i]); at++; if (at < list.length) ask(); else end();
      }));
    };
    const end = () => {
      const score = picks.filter(p => p[1] === 0).length, ok = score >= PASS, wrong = list.filter((x, i) => picks[i][1] !== 0);
      if (!o.trial) { const k = 'tq_wait_' + who(); keep(k, read(k, []).concat({ page: pageOf(o.unit), set: 'q' + (o.k + 1), score, total: list.length, answers: picks, time: new Date().toISOString() })); }
      const won = o.win ? o.win(score) : '';
      box.innerHTML = `<div class="tq"><p class="n">${TAG}${esc(title)}</p><p class="s">${score} out of ${list.length}</p><h2 tabindex="-1">${score === list.length ? 'Every single one. Ka pai!' : ok ? 'You passed!' : 'Not this time. You need ' + PASS + '.'}</h2>${won ? `<p>${won}</p>` : ''}
        ${wrong.length ? `<p><b>${ok ? 'The ones you missed:' : 'Read these parts again, then have another go:'}</b></p><ul>${wrong.map(x => `<li>${x.q}<small>You said: ${x.a[picks[list.indexOf(x)][1]]} · <a href="${esc(UNITS + o.unit + '/' + x.p + '/#' + x.s)}" target="_blank">${esc(x.t)}</a></small></li>`).join('')}</ul>` : ''}
        <p class="n" role="status" id="tq-saved">${o.trial ? 'You are trying it out, so nothing is saved.' : 'Saving…'}</p><p style="margin:0"><button type="button" class="tq-b x" id="tq-go">${ok ? 'Carry on →' : 'Try again'}</button> ${ok ? '' : '<button type="button" class="tq-b g" id="tq-no">Not now</button>'}</p></div>`;
      box.querySelector('h2').focus({ preventScroll: true });
      if (!o.trial) flush().then(all => { const s = box.querySelector('#tq-saved'); if (s) s.textContent = all ? 'Saved. Your teacher can see your score.' : 'Saved on this computer for now. It will go to your teacher next time you open this page.'; });
      box.querySelector('#tq-go').addEventListener('click', () => ok ? o.done() : run(box, o));
      const no = box.querySelector('#tq-no'); if (no) no.addEventListener('click', () => o.done());
    };
    ask();
  }

  const about = t => t.final ? 'Everything in the unit' : t.secs.length > 1 ? `Sections ${esc(t.secs[0].n)} to ${esc(t.secs[t.secs.length - 1].n)}` : `Section ${esc(t.secs[0].n)}`;
  // The card for the quiz that comes next. Buttons with data-tq start that quiz: the page wires them.
  const next = (T, k, gives) => `<div class="tq"><p class="n">${TAG}${T[k].final ? 'Final quiz' : 'Topic quiz ' + (k + 1) + ' of ' + T.length}</p><h2>${esc(T[k].name)}</h2><p>${about(T[k])}. ${ASK} questions, and you need ${PASS} right${gives ? ' to ' + gives : ''}. You can try as many times as you like, and the questions change.</p><button type="button" class="tq-b x" data-tq="${k}">Take the rank quiz →</button></div>`;
  // Every quiz: passed ones can be taken again for 10 out of 10, later ones wait their turn (the teacher can open any).
  function list(T, R, n, o) {
    style();
    return `<ul class="tq-l">${T.map((t, k) => { const r = R[k], on = k < n, gold = on && r && r.best >= ASK;
      const say = on ? (r ? `Passed: ${r.best} out of ${ASK}` : 'Passed') : k === n ? (r ? `Best so far: ${r.best} out of ${ASK}` : 'Next') : 'Pass the one before it first';
      return `<li class="${gold ? 'on gold' : on ? 'on' : ''}"><span class="d" aria-hidden="true">${gold ? '★' : k + 1}</span><span class="m"><b>${esc(t.name)}</b><small>${about(t)} · ${say}</small></span>${o.trial || k <= n && !gold ? `<button type="button" class="tq-b g" data-tq="${k}">${o.trial ? 'Try it' : on ? 'Go for 10' : 'Take the rank quiz'}</button>` : ''}</li>`; }).join('')}</ul>`;
  }
  // Teacher only: every question with its answers, the right one first.
  const all = T => T.filter(t => !t.final).map((t, k) => `<section class="bg-card tq"><p class="n">Topic quiz ${k + 1} · ${about(t)} · ${t.qs.length} questions</p><h2>${esc(t.name)}</h2><ol>${t.qs.map(q => `<li>${q.q}${q.x ? ' <b>(new)</b>' : ''}<small>✓ ${q.a[0]} · ✗ ${q.a.slice(1).join(' · ✗ ')}</small></li>`).join('')}</ol></section>`).join('');

  // ---- certificates. c: { name, year, unit, game, rank, about, pic (svg), n, of, at }
  const day = t => { const d = t ? new Date(t) : new Date(); return isNaN(d) ? '' : d.toLocaleDateString('en-NZ', { day: 'numeric', month: 'long', year: 'numeric' }); };
  const certHtml = c => `<div class="tq-cert"><p class="k">GGHS Classics · ${esc(c.year)}</p><p>This is to certify that</p><p class="who">${esc(c.name)}</p><p>has reached the rank of</p><p class="rk">${esc(c.rank)}</p><p class="ab">${esc(c.about)}</p><div class="pc" aria-hidden="true">${c.pic || ''}</div><p>${esc(c.unit)} · <i>${esc(c.game)}</i><br>${c.n === c.of ? `All ${c.of} topic quizzes passed` : `${c.n} of ${c.of} topic quizzes passed`}</p><div class="ft"><span>${esc(day(c.at))}</span><b></b><span>Teacher</span></div></div>`;
  function certificate(c) {
    style(); const old = document.querySelector('.tq-over'); if (old) old.remove();
    const back = document.activeElement, d = document.createElement('div'); d.className = 'tq-over'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Certificate');
    d.innerHTML = `<div class="r"><button type="button" class="tq-b x">Print it, or save it as a PDF</button><button type="button" class="tq-b g">Close</button></div>${certHtml(c)}`;
    const shut = () => { d.remove(); document.body.classList.remove('tq-print'); document.removeEventListener('keydown', esc1); if (back && back.focus) back.focus(); }, esc1 = e => { if (e.key === 'Escape') shut(); };
    const [p, x] = d.querySelectorAll('button'); p.addEventListener('click', () => window.print()); x.addEventListener('click', shut); document.addEventListener('keydown', esc1);
    document.body.appendChild(d); document.body.classList.add('tq-print'); p.focus();
  }
  window.TQ = { ASK, PASS, results, passed, flush, waiting: () => waiting().length, load, run, next, list, all, certificate, certHtml, style, name: () => (window.SP && SP.user && SP.user.name) || '' };
})();
