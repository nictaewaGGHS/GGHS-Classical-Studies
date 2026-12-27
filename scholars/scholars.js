/* The scholar bank. The words are in scholars.txt, which build-scholars.py turns into data.js.
   Address: #debates/<unit, year or all>, #scholars/<unit, year or all>, #debate/<id>, #who/<id>, #how. #y12 and #y12-il open the debates. */
(() => {
  const X = window.SCHOLARS, $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const VIEWS = [['debates', 'Who disagrees'], ['scholars', 'The scholars'], ['how', 'How to use a scholar']];
  const by = Object.fromEntries(X.scholars.map(s => [s.id, s])), units = Object.keys(X.units);
  const flat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'").toLowerCase();
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const inUnit = (us, u) => u === 'all' || us.some(x => x === u || x.startsWith(u + '-'));
  const uname = u => X.units[u][0], whoLink = id => `<a href="#who/${id}">${esc(by[id].n)}</a>`;
  let view = 'debates', unit = 'all', open = '', words = '';
  try { unit = localStorage.getItem('scholar_unit') || 'all'; } catch (e) { /* private window */ }

  const known = u => u === 'all' || units.some(x => x === u || x.startsWith(u + '-'));
  if (!known(unit)) unit = 'all';
  const has = units.filter(u => X.scholars.some(s => s.u.some(p => p.u === u)));
  $('#unit').innerHTML = '<option value="all">Every unit</option>' + ['Year 11', 'Year 12', 'Year 13'].map(y => `<optgroup label="${y}"><option value="y${y.slice(-2)}">All of ${y}</option>${has.filter(u => X.units[u][1] === y).map(u => `<option value="${u}">${esc(uname(u))}</option>`).join('')}</optgroup>`).join('');
  $('#draft').hidden = X.checked;

  const text = d => flat([d.q, d.h, ...d.s.map(s => s.t + ' ' + s.w.map(w => by[w].n).join(' '))].join(' '));
  const stext = s => flat([s.n, ...s.u.map(p => [p.w, p.a, p.h, ...p.q.map(q => q.q)].join(' '))].join(' '));
  X.debates.forEach(d => { d.f = text(d); }); X.scholars.forEach(s => { s.f = stext(s); });
  const hit = f => flat(words).split(/\s+/).every(w => f.includes(w));

  const debate = d => `<details class="it" id="d-${d.id}" data-go="debate/${d.id}"${open === 'debate/' + d.id ? ' open' : ''}><summary><h3>${esc(d.q)}</h3><span class="cap">${esc(d.s.map(s => list(s.w.map(w => by[w].s))).join(' · '))}</span></summary><div class="body">
    ${d.s.map(s => `<div class="side"><b>${list(s.w.map(whoLink))}</b>${esc(s.t)}</div>`).join('')}
    <div class="use"><h4>In your essay</h4><p>${esc(d.h)}</p></div></div></details>`;

  const others = (s, u) => X.debates.filter(d => d.u.includes(u) && d.s.some(x => x.w.includes(s.id))).map(d => {
    const rest = d.s.filter(x => !x.w.includes(s.id));
    return `<p><a href="#debate/${d.id}">${esc(d.q)}</a></p>` + (rest.length ? rest.map(x => `<div class="side"><b>${list(x.w.map(whoLink))}</b>${esc(x.t)}</div>`).join('') : '');
  }).join('');

  const li = l => `<li><a href="${esc(l[0])}">${esc(l[1])} ${esc(l[2])}</a></li>`;
  const part = (s, p, title) => `<div class="part">${title ? `<h4 class="unit">${esc(uname(p.u))}</h4>` : ''}
    ${p.w ? `<p class="cap">${esc(p.w[0].toUpperCase() + p.w.slice(1))}</p>` : ''}
    <h4>What they argue</h4><p>${esc(p.a)}</p>
    ${p.q.length ? `<h4>In their own words</h4>` + p.q.map(q => { const ref = q.r || p.w; return `<blockquote>“${esc(q.q)}”<cite>${esc(ref ? ref + (q.pg ? '' : '. ') : '')}${q.pg ? '' : 'No page number in your unit’s notes.'} <a href="${esc(q.l[0])}">See it in ${esc(q.l[1])}</a></cite><button type="button" data-copy="${esc(`“${q.q}” (${ref.includes(s.s) ? '' : s.n + (ref ? ', ' : '')}${ref})`)}">Copy with its reference</button></blockquote>`; }).join('') : ''}
    <div class="use"><h4>How to use it</h4><p>${esc(p.h)}</p></div>
    ${(o => o ? `<h4>Who sees it differently</h4>${o}` : '')(others(s, p.u))}
    <h4>Read more in your unit</h4><ul class="pgs">${p.l.slice(0, 5).map(li).join('')}</ul>${p.l.length > 5 ? `<details><summary>${p.l.length - 5} more pages</summary><ul class="pgs">${p.l.slice(5).map(li).join('')}</ul></details>` : ''}</div>`;
  const scholar = s => {
    const ps = s.u.filter(p => open === 'who/' + s.id || inUnit([p.u], unit));
    return `<details class="it" id="s-${s.id}" data-go="who/${s.id}"${open === 'who/' + s.id ? ' open' : ''}><summary><h3>${esc(s.n)}</h3><span class="cap">${esc(s.u.map(p => uname(p.u)).join(' · '))}</span></summary><div class="body">${ps.map(p => part(s, p, s.u.length > 1)).join('')}</div></details>`;
  };

  const groups = (items, draw) => (unit === 'all' ? has : has.filter(u => inUnit([u], unit))).map(u => {
    const mine = items.filter(d => d.u[0] === u || (d.u.includes(u) && !inUnit([d.u[0]], unit)));
    return mine.length ? `<h2 class="g">${esc(uname(u))}</h2>${mine.map(draw).join('')}` : '';
  }).join('');
  const none = '<p class="none">Nothing here matches. Try one word, or choose “Every unit”.</p>';

  function draw() {
    $('#views').innerHTML = VIEWS.map(([id, n]) => `<button role="tab" aria-selected="${id === view}" data-v="${id}">${n}</button>`).join('');
    $('#tools').hidden = view === 'how'; $('#unit').value = unit;
    if (view === 'how') { $('#in').innerHTML = how; return; }
    if (view === 'debates') {
      const ds = X.debates.filter(d => inUnit(d.u, unit) && (!words || hit(d.f)));
      $('#in').innerHTML = `<p class="lead">Open a question to see who is on each side and how to use the argument in an essay.</p>` + (groups(ds, debate) || (words ? none : `<p class="none">There are no debates for this unit. <a href="#scholars/${unit}">See its scholars</a>.</p>`));
      return;
    }
    const ss = X.scholars.filter(s => inUnit(s.u.map(p => p.u), unit) && (!words || hit(s.f))).sort((a, b) => flat(a.s).localeCompare(flat(b.s)) || a.n.localeCompare(b.n));
    const short = unit === 'all' && !words && !open;
    $('#in').innerHTML = !ss.length ? none : short
      ? `<p class="lead">${ss.length} scholars, A to Z by last name. Choose a name, or choose your unit above.</p>` + [...new Set(ss.map(s => flat(s.s)[0].toUpperCase()))].map(l => `<h2 class="g">${l}</h2><div class="az">${ss.filter(s => flat(s.s)[0].toUpperCase() === l).map(s => whoLink(s.id)).join('')}</div>`).join('')
      : `<p class="lead">${ss.length === 1 ? '1 scholar' : ss.length + ' scholars'}, A to Z by last name.</p>` + ss.map(scholar).join('');
  }

  const how = `<section class="card"><h2>How to use a scholar</h2>
    <p>Don’t drop a name into your essay as decoration. Do three things.</p>
    <ol class="steps"><li><b>Say what they argue.</b> Use your own words, or a short quote.</li><li><b>Test it.</b> Put it beside a passage, a source or an object. Does it fit?</li><li><b>Say how far you agree.</b> Give a reason. A scholar on the other side can help you here.</li></ol></section>
    <section class="card"><h2>What it looks like</h2>
    <p>This one is about Aeneas killing Turnus, from <a href="../units/y13-vi/4-7/">page 4.7 of the Virgil unit</a>.</p>
    <div class="side"><b>Say what they argue</b>King calls the final killing a “sanctimonious Roman fury”.</div>
    <div class="side"><b>Test it</b>The word <i>immolat</i> supports this, as Aeneas makes revenge sound like religion.</div>
    <div class="side"><b>Say how far you agree</b>But she also admits that for some readers he is doing his duty to Evander, and Virgil has made sure that we remember that debt (11.177–81).</div>
    <p>That is argument. “King says it is bad” is not. And yes, you are allowed to disagree with a professor. They do it to each other all the time.</p></section>
    <section class="card"><h2>Be fair to them</h2><ul class="steps">
    <li>Only use quotation marks for words that the scholar really wrote. The notes under “What they argue” are not quotes.</li>
    <li>If you found one scholar inside another scholar’s book, say so: “Otis, quoted by Fuhrer”.</li>
    <li>Some quotes have no page number in your notes. Give the name of the book, and don’t make up a page.</li>
    <li>One scholar who is used well is better than four who are only named.</li>
    <li>You don’t have to quote them at all. Know the substance of the argument, and find the places where two of them differ. That is where your essay is.</li></ul></section>`;

  function read() {
    const [a, b] = decodeURIComponent(location.hash.slice(1)).split('/');
    open = '';
    if (a === 'how') view = 'how';
    else if (a === 'debate' || a === 'who') {
      const it = a === 'debate' ? X.debates.find(d => d.id === b) : by[b];
      if (it) {
        view = a === 'debate' ? 'debates' : 'scholars'; open = a + '/' + b;
        const us = a === 'debate' ? it.u : it.u.map(p => p.u);
        if (words && !hit(it.f)) { words = ''; $('#find').value = ''; }
        if (unit === 'all' || !inUnit(us, unit)) unit = us[0];
      }
    } else if (a === 'debates' || a === 'scholars') { view = a; if (b && known(b)) unit = b; }
    else if (a && known(a)) { view = 'debates'; unit = a; }
    draw();
    if (open) { const el = $(open[0] === 'd' ? '#d-' + b : '#s-' + b); if (el) el.scrollIntoView({ block: 'start' }); } else scrollTo(0, 0);
  }
  const go = h => { if (location.hash === '#' + h) read(); else location.hash = h; };
  $('#views').onclick = e => { const b = e.target.closest('button'); if (b) go(b.dataset.v === 'how' ? 'how' : b.dataset.v + '/' + unit); };
  $('#unit').onchange = e => { unit = e.target.value; try { localStorage.setItem('scholar_unit', unit); } catch (x) { /* private window */ } go(view + '/' + unit); };
  $('#find').oninput = e => { words = e.target.value.trim(); open = ''; draw(); };
  $('#in').onclick = e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    const say = t => { b.textContent = t; setTimeout(() => { b.textContent = 'Copy with its reference'; }, 1800); };
    navigator.clipboard ? navigator.clipboard.writeText(b.dataset.copy).then(() => say('Copied'), () => say('Your browser stopped the copy')) : say('Your browser can’t copy');
  };
  addEventListener('hashchange', read);
  read();
})();
