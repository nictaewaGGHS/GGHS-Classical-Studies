// Makes the template for a unit's assessment Doc from taskInfo in its tasks.js, as HTML that Google Docs can import.
// Run from the repo root: node tools/assessment-doc.js units/y11-rr "Roman Religion" > template.html
// Then import it into Drive (GGHS Classics > Templates) and put the new Doc's id in tpl: for that assessment in ASSESS (server/Code.gs).
// Once it is imported, the Doc in the Templates folder can be edited by hand: students' copies are made from it.
const fs = require('fs'), vm = require('vm');
const [folder, name] = process.argv.slice(2);
let x; vm.runInNewContext(fs.readFileSync(folder + '/tasks.js', 'utf8'), { courseUnit: (id, u) => { x = u.taskInfo; } });
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const A = 'font-family:Arial;', p = (s, st) => `<p style="${A}font-size:11pt;margin:0 0 8pt;${st || ''}">${s}</p>`, grey = s => p(esc(s), 'color:#5a4636;font-style:italic;');
const h = (n, s, st) => `<h${n} style="${A}font-size:${n === 1 ? 18 : 13}pt;font-weight:bold;margin:${n === 1 ? 20 : 12}pt 0 6pt;color:${n === 1 ? '#8a4a1a' : '#140e0b'};${st || ''}">${s}</h${n}>`;
const ul = a => `<ul>${a.map(q => `<li style="${A}font-size:11pt">${esc(q)}</li>`).join('')}</ul>`, gap = p('&nbsp;') + p('&nbsp;');
const cap = x.part[0].toUpperCase() + x.part.slice(1);
let o = `<p style="${A}font-size:24pt;margin:0 0 4pt">${esc(name)}</p>` + p(esc(x.standard), 'color:#5a4636;') + p('<b>Name:</b> ')
  + h(1, 'The task') + p('<b>' + esc(x.lead) + '</b>') + x.task.map(t => p(esc(t))).join('')
  + h(1, 'Introduction') + p(esc(x.intro.prompts[0])) + ul(x.intro.prompts.slice(1)) + grey('Write your introduction here.') + gap;
for (let i = 1; i <= x.choose; i++) o += h(1, `${cap} ${i}: [write the name here]`)
  + grey(`Use the question prompts for this ${x.part}, at the end of this Doc. Write here.`) + gap;
o += h(1, 'Question prompts', 'page-break-before:always;') + p(`Choose ${x.choose} of these ${x.parts.length}. You can delete this page before you submit.`)
  + x.parts.map(c => h(2, esc(c.name)) + c.groups.map(([t, qs]) => (t ? p('<b>' + esc(t) + '</b>') : '') + ul(qs)).join('')).join('');
console.log(`<html><head><meta charset="utf-8"></head><body>${o}</body></html>`);
