/* Teacher page: the Class discussion and Peer marking tabs, one set for each year. Students take part on their year page (../together.js).
   Saved in the Sheet tabs 'Discussions', 'Discussion posts', 'Peer marking' and 'Peer paragraphs' (server: talk_ and peer_ in Code.gs).
   "Try it with a pretend class" runs in this browser only: nothing in it is saved, and students never see it. */
window.TogetherTools = ({ out, course, tab }) => {
  const { esc, when, plural, ticked, why } = Together, WORDS = 4000;
  const TICKS = ['Makes a clear point', 'Uses evidence from an ancient source', 'Explains what the evidence shows'];
  let D = {}, note = {}, sure = '', edit = '', reply = '', pretend = {}, drafts = {}, shown = '';
  const key = () => course().id + tab(), get = () => pretend[key()] || D[key()], dk = k => key() + (pretend[key()] ? '~' : '') + k;
  const $$ = s => [...out.querySelectorAll(s)], el = k => out.querySelector(`textarea[data-k="${k}"]`), val = k => (el(k) || {}).value || '';
  const area = (k, label, was, rows, max) => `<textarea data-k="${esc(k)}" rows="${rows || 3}" maxlength="${max || 2000}" style="min-height:0" aria-label="${esc(label)}">${esc(drafts[dk(k)] != null ? drafts[dk(k)] : was || '')}</textarea>`;
  const msg = k => `<span class="msg" role="status" data-m="${esc(k)}">${esc(note[k] || '')}</span>`;
  const say = (k, t) => { note = { [k]: t }; const m = out.querySelector(`[data-m="${k}"]`); if (m) m.textContent = t; };
  const btn = (d, t, c) => `<button class="btn ${c || 'ghost'} s" data-do="${d}">${t}</button>`;
  const forget = ks => ks.forEach(k => { delete drafts[dk(k)]; });

  async function call(action, data, k, done, keys) {
    const was = key(), y = course().id; if (k) say(k, 'Saving…');
    if (pretend[was]) { const e = act(pretend[was], action, data); if (e) return say(k, e); forget(keys || []); note = { [k]: done }; sure = edit = reply = ''; draw(); return; }
    const bs = $$('button'); bs.forEach(b => { b.disabled = true; });
    try {
      const j = await SP.call(action, Object.assign({ year: y }, data)); D[was] = { list: j.questions || j.tasks };
      if (keys) { keys.forEach(x => { delete drafts[was + x]; }); sure = edit = reply = ''; }
      if (key() === was) { note = k ? { [k]: done } : {}; draw(); }
    } catch (e) {
      if (key() !== was) return; bs.forEach(b => { b.disabled = false; });
      if (k) say(k, 'Not done: ' + why(e)); else { if (!D[was]) D[was] = { err: why(e) }; draw(); }
    }
  }

  /* ---- the pretend class: the same buttons, worked out here instead of on the server ---- */
  const ago = h => new Date(Date.now() - h * 36e5).toISOString(), uid = () => 'x' + Math.random().toString(36).slice(2, 9);
  const SAID = [
    ['Aroha Sample', 'I think the Romans cared more about doing the ritual right than about what they believed. If one word was wrong they had to start again.'],
    ['Beth Sample', 'I agree, but they must have believed something, or why would they be so scared of getting it wrong?'],
    ['Chloe Sample', 'It was also about showing off. A big sacrifice paid for by a rich man made him look important.'],
    ['Dana Sample', 'this is boring lol'],
    ['Ella Sample', 'The state needed everyone to join in, because if the gods were angry the whole city got punished.']
  ];
  const PARAS = SAID.filter((x, i) => i !== 3).concat([['Fia Sample', 'Roman families prayed to the household gods every day. This shows religion was not just for priests. It happened at home too.']]);
  const MARKS = [['You made your point in the first sentence.', 'Say which ancient writer told us this.'], ['You used a real detail to back up your idea.', 'Explain what the detail shows about the Romans.'], ['It is easy to follow.', 'Add a second piece of evidence.']];
  const mark = (p, i) => Object.assign(p, { ticks: [1, i % 2, (i + 1) % 2], good: MARKS[i % 3][0], next: MARKS[i % 3][1], done: true });
  function sample(kind) {
    if (kind === 'talk') { const ids = SAID.map(uid); return { list: [{ id: uid(), words: 'Did the Romans really believe in their gods, or was it all about the ritual?', posted: ago(30), state: 'open', posts: SAID.map(([name, words], i) => ({ id: ids[i], to: i === 1 ? ids[0] : '', name, words, time: ago(20 - i), changed: '', hidden: false })) }] }; }
    return { list: [{ id: uid(), words: 'Write one paragraph: why did the Romans sacrifice to their gods?', ticks: TICKS, posted: ago(30), step: 'write', off: false, paras: PARAS.map(([name, words], i) => ({ id: uid(), name, words, sent: ago(9 - i), marker: '', ticks: [], good: '', next: '', done: false, back: '', held: false })) }] };
  }
  function act(S, a, d) {
    const L = S.list, kind = a.slice(0, 4), q = L.find(x => x.id === d.id), sub = kind === 'talk' ? 'posts' : 'paras', T = L.find(x => x[sub].some(p => p.id === d.id)), p = T && T[sub].find(x => x.id === d.id);
    if (a === 'talkask') { if (q) q.words = d.words; else L.unshift({ id: uid(), words: d.words, posted: ago(0), state: 'open', posts: [] }); }
    if (a === 'peerset') { if (q) Object.assign(q, { words: d.words, ticks: d.ticks }); else { const n = sample('peer').list[0]; L.unshift(Object.assign(n, { words: d.words, ticks: d.ticks, posted: ago(0) })); } }
    if (a === 'talkstate' || a === 'peerstate') { if (d.state === 'delete') L.splice(L.indexOf(q), 1); else if (kind === 'talk') q.state = d.state; else q.off = d.state === 'off'; }
    if (a === 'talkhide') p.hidden = d.hide;
    if (a === 'talkpost') { const Q = L.find(x => x.id === d.question), on = Q.posts.find(x => x.id === d.to); Q.posts.push({ id: uid(), to: on ? on.to || on.id : '', name: 'Your teacher', teacher: true, words: d.words, time: ago(0), changed: '', hidden: false }); }
    if (a === 'peerswap') { const R = q.paras.filter(x => !x.held); if (R.length < 2) return 'You need at least two paragraphs to swap.'; R.sort(() => Math.random() - .5).forEach((x, i) => { x.marker = R[(i + 1) % R.length].name; if (i < R.length - 1) mark(x, i); }); q.step = 'mark'; }
    if (a === 'peerfind') { const f = T.paras.filter(x => x !== p && x.name !== p.marker && !x.held); if (!f.length) return 'There is nobody else to give it to.'; Object.assign(p, { marker: f[Math.floor(Math.random() * f.length)].name, held: false }); mark(p, Math.floor(Math.random() * 3)); }
    if (a === 'peerhold') { p.held = d.hold; if (d.hold) p.back = ''; }
    if (a === 'peerback') d.items.forEach(k => { const x = [].concat(...L.map(t => t.paras)).find(y => y.id === k.id); if (x.done) Object.assign(x, { good: k.good, next: k.next, back: ago(0), held: false }); });
  }

  /* ---- what the two tabs look like ---- */
  const foot = (x, off, kind) => sure === x.id ? `<span>Delete this and everything students wrote in it? This can’t be undone.</span><button class="btn bad s" data-do="delete:${x.id}">Yes, delete it</button>${btn('no', 'Keep it')}` : off ? btn('show:' + x.id, 'Put it back on the page') + btn('sure:' + x.id, 'Delete') : btn('off:' + x.id, 'Take it off the page');
  function talk(L) {
    const Y = course().year, ed = L.find(q => q.id === edit), post = (q, p, kid) => `<div class="tg-post${p.teacher ? ' boss' : ''}${p.hidden ? ' hid' : ''}"><div class="msg"><b>${p.teacher ? 'You' : esc(p.name)}</b> · ${esc(when(p.time))}${p.changed ? ' · changed ' + esc(when(p.changed)) : ''}${p.hidden ? ' · <b>Hidden from the class</b>' : ''}</div><div class="tg-said">${esc(p.words)}</div>
      <div class="row">${kid || p.hidden || q.state === 'off' ? '' : `<button class="tg-lk" data-do="reply:${p.id}">Reply</button>`}<button class="tg-lk" data-do="${p.hidden ? 'unhide' : 'hide'}:${p.id}">${p.hidden ? 'Show it again' : 'Hide this post'}</button>${msg('h' + p.id)}</div>
      ${reply === p.id ? area('r' + p.id, 'Your reply', '', 3) + `<div class="row">${btn('sendreply:' + p.id, 'Post my reply', 'alt')}${btn('no', 'Cancel')}${msg('r' + p.id)}</div>` : ''}</div>`;
    return `<section class="card"><h2>${ed ? 'Change the question' : 'Ask ' + esc(Y) + ' a question'}</h2>
      <p>It shows on a <b>Class discussion</b> tab on the ${esc(Y)} page. Students post an answer and can reply to each other. They see each other’s first names. If you hide a post, its replies are hidden too, and only the student who wrote it can still see it.</p>
      ${area(ed ? 'e' + ed.id : 'new', 'Your question', ed && ed.words, 3)}<div class="row">${btn(ed ? 'savechange:' + ed.id : 'ask', ed ? 'Save the change' : 'Post the question', 'alt')}${ed ? btn('no', 'Cancel') : ''}${msg('new')}</div></section>`
      + L.map(q => { const off = q.state === 'off', who = new Set(q.posts.filter(p => !p.teacher).map(p => p.email || p.name)).size;
        return `<section class="card" data-q="${esc(q.id)}"><div class="tg-q">${noticeText(q.words)}</div><p class="msg"><span class="status ${off ? 's0' : q.state === 'open' ? 's3' : 's1'}">${off ? 'Off the page' : q.state === 'open' ? 'Open' : 'Closed to new posts'}</span> Posted ${esc(when(q.posted))} · ${plural(q.posts.length, 'post')} from ${plural(who, 'student')}</p>
        <div class="row">${off ? '' : btn((q.state === 'open' ? 'close:' : 'open:') + q.id, q.state === 'open' ? 'Close to new posts' : 'Open it again') + btn('change:' + q.id, 'Change the question')}${foot(q, off)}${msg('s' + q.id)}</div>
        ${q.posts.filter(p => !p.to).map(p => { const r = q.posts.filter(x => x.to === p.id); return post(q, p) + (r.length ? `<div class="tg-replies">${r.map(x => post(q, x, 1)).join('')}</div>` : ''); }).join('')}
        ${off ? '' : `<label class="tg-lab">Post something yourself${area('q' + q.id, 'Post something yourself', '', 2)}</label><div class="row">${btn('post:' + q.id, 'Post')}${msg('q' + q.id)}</div>`}</section>`; }).join('');
  }
  function peer(L) {
    const Y = course().year, ed = L.find(t => t.id === edit && t.step === 'write'), k = ed ? 'e' + ed.id : 'new';
    const para = (t, p) => { const W = t.step === 'write';
      return `<div class="tg-post${p.held ? ' hid' : ''}" data-p="${esc(p.id)}"><div class="msg"><b>${esc(p.name)}</b> · sent ${esc(when(p.sent))}${W ? '' : p.marker ? ` · marked by <b>${esc(p.marker)}</b>` : ''}${p.held ? ` · <b>${W || !p.marker ? 'Left out of the swap' : 'Held back'}</b>` : ''}</div><div class="tg-said">${esc(p.words)}</div>
        ${W ? `<div class="row">${btn((p.held ? 'unhold:' : 'hold:') + p.id, p.held ? 'Put it back in' : 'Leave this one out')}${msg('p' + p.id)}</div>`
        : !p.marker ? `<div class="row">${btn('find:' + p.id, 'Find someone to mark it', 'alt')}${msg('p' + p.id)}</div>`
        : !p.done ? `<p class="msg">Waiting for ${esc(p.marker)}’s marks.</p><div class="row">${btn('find:' + p.id, 'Give it to someone else')}${msg('p' + p.id)}</div>`
        : ticked(t.ticks, p.ticks) + (p.back ? `<p><b>Done well</b></p><div class="tg-said">${esc(p.good)}</div><p><b>Next step</b></p><div class="tg-said">${esc(p.next)}</div><div class="row"><span class="msg"><b>✓ Sent back</b> ${esc(when(p.back))}</span>${btn('hold:' + p.id, 'Take it back')}${msg('p' + p.id)}</div>`
          : `<label class="tg-lab">Done well${area('g' + p.id, 'Done well', p.good, 2, WORDS)}</label><label class="tg-lab">Next step${area('n' + p.id, 'Next step', p.next, 2, WORDS)}</label><div class="row">${btn('back:' + p.id, 'Send back', 'alt')}${p.held ? btn('unhold:' + p.id, 'Stop holding it back') : btn('hold:' + p.id, 'Hold this one back')}${btn('find:' + p.id, 'Get someone else to mark it')}${msg('p' + p.id)}</div>`)}</div>`; };
    return `<section class="card"><h2>${ed ? 'Change the task' : 'Set a peer marking task for ' + esc(Y)}</h2>
      <p>It shows on a <b>Peer marking</b> tab on the ${esc(Y)} page. Students send a paragraph. When you swap them, each student marks a classmate’s with your tick-list. They never see whose it is. You read the marks before they go back.</p>
      <label class="tg-lab">What should they write?${area(k, 'What should they write?', ed && ed.words, 2)}</label>
      <label class="tg-lab">Tick-list, one on each line (eight at most)${area(k + 't', 'Tick-list, one on each line', (ed ? ed.ticks : TICKS).join('\n'), 4)}</label>
      <div class="row">${btn(ed ? 'savechange:' + ed.id : 'ask', ed ? 'Save the change' : 'Set the task', 'alt')}${ed ? btn('no', 'Cancel') : ''}${msg('new')}</div></section>`
      + L.map(t => { const W = t.step === 'write', P = t.paras, ready = P.filter(p => p.done && !p.back && !p.held).length;
        return `<section class="card" data-q="${esc(t.id)}"><div class="tg-q">${noticeText(t.words)}</div><p class="msg"><span class="status ${t.off ? 's0' : W ? 's1' : 's2'}">${t.off ? 'Off the page' : W ? 'Students are writing' : 'Students are marking'}</span> ${W ? plural(P.length, 'paragraph') + ' in' : `${P.filter(p => p.done).length} of ${P.filter(p => p.marker).length} marked · ${P.filter(p => p.back).length} sent back`}</p>
        <p class="msg"><b>Tick-list:</b> ${t.ticks.map(esc).join(' · ')}</p>
        <div class="row">${t.off ? '' : W ? btn('swap:' + t.id, 'Swap the paragraphs', 'alt') + btn('change:' + t.id, 'Change the task') : ready ? btn('backall:' + t.id, `Send back all that are ready (${ready})`, 'alt') : ''}${foot(t, t.off)}${msg('s' + t.id)}</div>
        ${P.map(p => para(t, p)).join('') || '<p class="empty">No paragraphs yet.</p>'}</section>`; }).join('');
  }
  function draw() {
    Together.css(); const S = get(), k = tab(), p = pretend[key()]; if (!k) return;
    const f = document.activeElement, had = f && out.contains(f) && f.dataset.k, at = had && [f.selectionStart, f.selectionEnd];
    const bar = p ? `<section class="card sample"><p style="margin:0"><b>Pretend class.</b> Press anything. Nothing here is saved and no student sees it.</p><div class="row">${btn('real', 'Back to my real class', '')}</div></section>`
      : `<div class="row">${btn('fresh', k === 'talk' ? 'Check for new posts' : 'Check for new work')}${btn('try', 'Try it with a pretend class')}${msg('top')}</div>`;
    out.innerHTML = bar + (!S ? `<p class="empty">${SP.user ? 'Loading…' : 'Sign in with your teacher account.'}</p>` : S.err ? `<p class="empty">Couldn’t load this: ${esc(S.err)}</p>` : k === 'talk' ? talk(S.list) : peer(S.list));
    if (had) { const t = el(had); if (t) { t.focus({ preventScroll: true }); t.setSelectionRange(...at); } }
  }
  function click(e) {
    const b = e.target.closest('[data-do]'), k = tab(); if (!b || !k) return; const [a, id] = b.dataset.do.split(':');
    const need = (x, m, f) => { if (!val(x).trim()) say(m, 'Write something first.'); else f(val(x)); };
    const show = x => { draw(); const t = el(x); if (t) { t.focus(); t.scrollIntoView({ block: 'center' }); } };
    const item = p => ({ id: p, good: val('g' + p), next: val('n' + p) }), full = L => L.every(x => x.good.trim() && x.next.trim());
    const back = (L, m, done) => full(L) ? call('peerback', { items: L }, m, done, [].concat(...L.map(x => ['g' + x.id, 'n' + x.id]))) : say(m, 'Both boxes need some words before you send it back.');
    if (a === 'fresh') call(k, {}, 'top', 'Up to date.');
    if (a === 'try') { Object.keys(drafts).forEach(x => { if (x.indexOf(key() + '~') === 0) delete drafts[x]; }); pretend[key()] = sample(k); note = {}; sure = edit = reply = ''; draw(); window.scrollTo(0, 0); }
    if (a === 'real') { delete pretend[key()]; note = {}; sure = edit = reply = ''; draw(); }
    if (a === 'no') { if (edit) forget(['e' + edit, 'e' + edit + 't']); if (reply) forget(['r' + reply]); sure = edit = reply = ''; draw(); }
    if (a === 'sure') { sure = id; draw(); }
    if (a === 'change') { edit = id; reply = ''; show('e' + id); }
    if (a === 'reply') { reply = id; edit = ''; show('r' + id); }
    const Y = course().year, st = { close: 'closed', open: 'open', off: 'off', show: 'open', delete: 'delete' }[a];
    if (st) call(k + 'state', { id, state: st }, a === 'delete' ? 'top' : 's' + id, { close: 'Closed. Students can still read it.', open: 'Open again.', off: 'Students can’t see it now.', show: 'Back on the page.', delete: 'Deleted.' }[a], []);
    if (a === 'ask' || a === 'savechange') { const x = a === 'ask' ? 'new' : 'e' + id; need(x, 'new', w => { const d = { words: w, id: a === 'ask' ? '' : id };
      if (k === 'peer') { d.ticks = val(x + 't').split('\n').map(s => s.trim()).filter(Boolean).slice(0, 8); if (!d.ticks.length) return say('new', 'Put at least one line in the tick-list.'); }
      call(k === 'talk' ? 'talkask' : 'peerset', d, 'new', a === 'ask' ? `It’s on the ${Y} page now.` : 'Changed.', [x, x + 't']); }); }
    if (a === 'hide' || a === 'unhide') call('talkhide', { id, hide: a === 'hide' }, 'h' + id, '');
    if (a === 'post') need('q' + id, 'q' + id, w => call('talkpost', { question: id, words: w }, 'q' + id, 'Posted.', ['q' + id]));
    if (a === 'sendreply') need('r' + id, 'r' + id, w => call('talkpost', { question: b.closest('[data-q]').dataset.q, to: id, words: w }, 'r' + id, '', ['r' + id]));
    if (a === 'swap') call('peerswap', { id }, 's' + id, 'Swapped. Each student has a paragraph to mark.');
    if (a === 'find') call('peerfind', { id }, 'p' + id, 'Given to someone.', ['g' + id, 'n' + id]);
    if (a === 'hold' || a === 'unhold') call('peerhold', { id, hold: a === 'hold' }, 'p' + id, '');
    if (a === 'back') back([item(id)], 'p' + id, '');
    if (a === 'backall') back(get().list.find(t => t.id === id).paras.filter(p => p.done && !p.back && !p.held).map(p => item(p.id)), 's' + id, 'Sent back.');
  }
  out.addEventListener('click', click);
  out.addEventListener('input', e => { if (tab() && e.target.dataset.k) drafts[dk(e.target.dataset.k)] = e.target.value; });
  return {
    reset() { D = {}; note = {}; drafts = {}; pretend = {}; sure = edit = reply = ''; },
    show() { if (shown !== key()) { shown = key(); note = {}; sure = edit = reply = ''; } draw(); if (SP.user && !pretend[key()]) call(tab(), {}); }
  };
};
