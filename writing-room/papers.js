/* Writing Room: past papers. The questions and sources are the exam room's own (../exam-room/data.js and schol-data.js), read when a room needs them,
   so a correction there shows here too. A room keeps only which paper it is:
     x:91200:2026   an external paper      s:26a   a set of Scholarship sources      e:alex:2026   Scholarship essay questions
   Nothing drawn for a student is a link: opening another page would lock them out. "One way to read it" notes are never shown. */
(() => {
  const P = window.WR_PAPERS = {}, { esc } = WR, KIND = { N: 'NZQA', Z: 'NZACT', '?': 'NZQA or NZACT' }, year = y => y === 'NZACT' ? 'NZACT 2025' : y;
  let asked = null;
  const file = f => new Promise((yes, no) => { const s = document.createElement('script'); s.src = '../exam-room/' + f; s.onload = yes; s.onerror = () => { s.remove(); no(new Error('no ' + f)); }; document.head.append(s); });
  P.load = () => asked = asked || Promise.all([window.EXAM_ROOM || file('data.js?v=6'), window.SCHOL || file('schol-data.js?v=3')]).catch(e => { asked = null; throw e; });

  // For the teacher's two lists: [heading, [[id, name], ...]] and then the papers of one of them, [[paper id, name], ...]
  P.kinds = () => { const E = EXAM_ROOM, names = x => [...new Set(E.texts.filter(t => t.exam === x).map(t => t.name))].join(', ');
    return [['External exams', Object.keys(E.exams).map(x => ['x:' + x, `${x}: ${names(x)}`])], ['Scholarship (93404)', [['s', 'Scholarship sources'], ...Object.keys(SCHOL.topics).map(t => ['e:' + t, 'Scholarship essays: ' + SCHOL.topics[t]])]]]; };
  P.of = k => { const [a, b] = k.split(':'), down = l => [...new Set(l)].sort((x, y) => y - x);
    return a === 's' ? SCHOL.sets.map(s => ['s:' + s.id, `${year(s.y)}, ${s.s}: ${s.n.replace(/ \(NZACT.*/, '')}`]) : down(a === 'x' ? Object.keys(EXAM_ROOM.exams[b].papers) : SCHOL.essays.filter(e => e.t === b).map(e => e.y)).map(y => [k + ':' + y, String(y)]); };

  // Everything about one paper: name, qs (n, q the question, c the quote above it, f a footnote, k whose it is), src (its sources), note (a line students see), warn (lines only the teacher sees)
  P.get = id => {
    const [a, b, y] = String(id).split(':');
    if (a === 'x') { const x = EXAM_ROOM.exams[b]; return x && x.papers[y] ? { name: `${y} past paper, ${x.name}`, title: `${b}, ${y} paper`, qs: x.papers[y].map((q, i) => ({ n: i + 1, q })), src: [], warn: [], cr: 'Questions © New Zealand Qualifications Authority.' } : null; }
    if (a === 'e') { const l = SCHOL.essays.filter(e => e.t === b && String(e.y) === y); return l.length ? { name: `${y} Scholarship essay questions, ${SCHOL.topics[b]}`, title: `Scholarship ${y}, ${SCHOL.topics[b]}`, qs: l.map((e, i) => ({ n: i + 1, q: e.q, c: e.c, f: e.f, k: KIND[e.k] })), src: [], warn: [], cr: 'Questions from NZQA and NZACT papers.' } : null; }
    const s = SCHOL.sets.find(v => v.id === b); if (a !== 's' || !s) return null;
    const src = s.l.map(i => SCHOL.sources.find(v => v.id === i)), miss = src.filter(v => v.po).map(v => v.id.slice(-1));
    return { name: `${year(s.y)} Scholarship sources, ${s.n.replace(/ \(NZACT.*/, '')}, ${s.s}`, title: `Scholarship ${year(s.y)} sources, ${s.s}`, qs: [{ n: 1, q: s.q }], src, note: s.own ? 'This question is written in the style of the paper. It isn’t the paper’s own.' : '', cr: 'Paper © New Zealand Qualifications Authority or NZACT.',
      warn: [...(s.own ? ['We couldn’t find NZQA’s exact question for this paper, so the question is one written in the same style.'] : []), ...(miss.length ? [`Resource${miss.length > 1 ? 's' : ''} ${miss.join(' and ')} can’t be shown on screen, so students would need ${miss.length > 1 ? 'them' : 'it'} on paper.`] : [])] };
  };

  const pic = p => `<figure><button type="button" class="pic" aria-label="Make this picture bigger"><img src="${esc(p[0])}" alt="${esc(p[2] || 'Picture of this source')}" draggable="false" referrerpolicy="no-referrer"></button><figcaption>${p[2] ? `<b>${esc(p[2])}.</b> ` : ''}Photo: ${esc(p[3])}, Wikimedia Commons</figcaption></figure>`;
  const source = s => `<section class="src"><h3>Resource ${s.id.slice(-1)}: ${esc(s.t)}</h3><p>${esc(s.a)}</p>${s.x ? `<blockquote>${esc(s.x)}</blockquote>` : ''}${s.g ? `<p class="note">${s.g.map(g => `<b>${esc(g[0])}</b>: ${esc(g[1])}`).join('<br>')}</p>` : ''}${(s.p || []).map(pic).join('')}${s.po ? '<p class="warn">This one can’t be shown on screen. Ask your teacher for it on paper.</p>' : ''}<p class="note">${esc(s.c)}</p></section>`;
  const words = q => `${q.c ? `<span class="qc">${esc(q.c)}</span>` : ''}<b>${esc(q.q)}</b>${q.f ? `<span class="note qf">${esc(q.f)}</span>` : ''}${q.k ? `<span class="note qf">${q.k}</span>` : ''}`;
  P.only = (p, n) => n ? p.qs.filter(q => q.n === n) : p.qs;
  // The paper as a student sees it. n: the one question the teacher set, or 0 for all of them, when students pick one.
  P.html = (p, n) => { const l = P.only(p, n), pick = l.length > 1;
    return `<p class="note">${esc(p.name)}</p>${p.note ? `<p class="note">${esc(p.note)}</p>` : ''}${pick ? `<fieldset class="qs"><legend>Choose one question. You can change your mind.</legend>${l.map(q => `<label class="q1"><input type="radio" name="wq" value="${q.n}"><span class="qn">${q.n}.</span><span>${words(q)}</span></label>`).join('')}</fieldset>` : `<div class="q1">${words(l[0])}</div>`}${p.src.map(source).join('')}<p class="note">${esc(p.cr)}</p>`; };
  // Makes pictures open bigger on the same page, and offers another go when one doesn't load
  P.wire = el => el.querySelectorAll('.pic').forEach(b => { const i = b.firstChild; b.onclick = () => P.zoom(i.src, i.alt);
    i.onerror = () => { if (b.nextSibling.className === 'retry') return; const r = Object.assign(document.createElement('p'), { className: 'retry', innerHTML: 'This picture didn’t load. <button type="button" class="btn ghost sm">Try again</button>' }); b.after(r); r.lastChild.onclick = () => { const s = i.src; r.remove(); i.src = ''; i.src = s; }; }; if (i.complete && !i.naturalWidth && i.src) i.onerror(); });
  P.zoom = (src, alt) => { const d = document.createElement('div'); d.className = 'zoom'; d.innerHTML = `<button class="btn alt" type="button">Close the picture</button><img src="${esc(src)}" alt="${esc(alt)}" draggable="false" referrerpolicy="no-referrer">`; const was = document.activeElement, off = () => { d.remove(); document.removeEventListener('keydown', k, true); if (was && was.focus) was.focus(); }, k = e => { if (e.key === 'Escape') { e.preventDefault(); off(); } }; d.onclick = off; document.addEventListener('keydown', k, true); document.body.append(d); d.firstChild.focus(); };
})();
