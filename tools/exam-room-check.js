// Checks exam-room/data.js: every quote must be word for word on the booklet page it links to, and every plan must point at a real question and real quotes.
// Run from the repo root:  node tools/exam-room-check.js
const fs = require('fs'); global.window = {}; require(process.cwd() + '/exam-room/data.js');
const R = window.EXAM_ROOM, norm = s => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' '); let bad = 0, n = 0;
const say = m => { bad++; console.log('PROBLEM ' + m); };
for (const t of R.texts) {
  const x = R.exams[t.exam], src = fs.readFileSync(t.unit + 'pages.txt', 'utf8'), ids = new Set();
  const page = {}, all = {};   // page: the quoted sources; all: every line, for a scholar quoted in the commentary
   src.split(/^=== /m).slice(1).forEach(s => { page[s.split(' | ')[0].trim().toLowerCase().replace('.', '-')] = norm(s.split('\n').filter(l => l.startsWith('> ')).join('\n')); all[s.split(' | ')[0].trim().toLowerCase().replace('.', '-')] = norm(s); });
  for (const [id, pg, about, text, from, th, kind] of t.quotes) {
    n++; if (ids.has(id)) say(id + ' used twice'); ids.add(id);
    if (!/\{.+\}/.test(text)) say(id + ' has no {words}');
    if (!page[pg]) say(id + ' has no page ' + pg); else if (!(kind ? all : page)[pg].includes(norm(text.replace(/[{}]/g, '')).replace(/\.$/, ''))) say(`${t.id} ${id} is not on page ${pg}: ${text}`);
    if (!fs.existsSync(t.unit + pg + '/index.html')) say(id + ' links to a missing page');
    if (![...th].every(k => x.themes[k])) say(id + ' has an unknown theme');
  }
  for (const p of t.plans) { if (!(x.papers[p.y] || [])[p.n - 1]) say(`${t.id} plan ${p.y} ${p.n} has no question`); p.paras.forEach(a => a[1].forEach(i => ids.has(i) || say(`${t.id} plan ${p.y}.${p.n} uses missing quote ${i}`))); }
}
for (const [k, x] of Object.entries(R.exams)) for (const [y, qs] of Object.entries(x.papers)) if (qs.length !== 4) say(`${k} ${y} has ${qs.length} questions`);
console.log(bad ? bad + ' problems' : `ok: ${n} quotes, all on their pages`); process.exit(bad ? 1 : 0);
