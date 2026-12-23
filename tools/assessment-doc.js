// Makes the template for a unit's assessment Doc from taskInfo in its tasks.js. The Doc has a Task tab (the task, with every question prompt in a
// table, on one page) and then a tab to work in for each part: Introduction, Characteristic 1, 2 and 3 (Nic's layout, 23 Dec 2026).
// 1. From the repo root: node tools/assessment-doc.js units/y11-rr "Roman Religion assessment" > task.html
//    Import that into Drive (GGHS Classics > Templates) as a Google Doc: it is the Task tab.
// 2. node tools/assessment-doc.js units/y11-rr tabs   prints the Google Docs requests that name the Task tab, set the margins and add the work tabs.
// 3. With the new tabs' ids: node tools/assessment-doc.js units/y11-rr fill id1 id2 ...   prints the requests that put the headings in.
// Put the Doc's id in tpl: for that assessment in ASSESS (server/Code.gs). After that the Doc can be edited by hand: students' copies are made from it.
const fs = require('fs'), vm = require('vm');
const [folder, what, ...ids] = process.argv.slice(2);
let x; vm.runInNewContext(fs.readFileSync(folder + '/tasks.js', 'utf8'), { courseUnit: (id, u) => { x = u.taskInfo; } });
const cap = x.part[0].toUpperCase() + x.part.slice(1), work = ['Introduction'];
for (let i = 1; i <= x.choose; i++) work.push(`${cap} ${i}`);
const pt = magnitude => ({ magnitude, unit: 'PT' });

if (what === 'tabs') {
  console.log(JSON.stringify([
    { updateDocumentTabProperties: { tabProperties: { tabId: 't.0', title: 'Task' }, fields: 'title' } },
    { updateDocumentStyle: { documentStyle: { marginTop: pt(40), marginBottom: pt(36), marginLeft: pt(48), marginRight: pt(48) }, fields: 'marginTop,marginBottom,marginLeft,marginRight', tabId: 't.0' } },
    ...work.map((title, i) => ({ addDocumentTab: { tabProperties: { title, index: i + 1 } } }))
  ]));
} else if (what === 'fill') {
  const color = (red, green, blue) => ({ color: { rgbColor: { red, green, blue } } }), reqs = [];
  work.forEach((title, i) => {
    const tabId = ids[i], h = title + (i ? ': [write its name here]' : '') + '\n', note = 'Copy the prompts you need from the Task tab and paste them here. Then write your answer.\n';
    const a = { startIndex: 1, endIndex: 1 + h.length, tabId }, b = { startIndex: a.endIndex, endIndex: a.endIndex + note.length, tabId };
    reqs.push({ insertText: { text: h + note + '\n', location: { index: 1, tabId } } },
      { updateParagraphStyle: { range: a, paragraphStyle: { namedStyleType: 'HEADING_1' }, fields: 'namedStyleType' } },
      { updateTextStyle: { range: a, textStyle: { foregroundColor: color(0.54, 0.29, 0.1) }, fields: 'foregroundColor' } },
      { updateTextStyle: { range: b, textStyle: { italic: true, foregroundColor: color(0.35, 0.27, 0.21) }, fields: 'italic,foregroundColor' } });
  });
  console.log(JSON.stringify(reqs));
} else {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'), F = 'font-family:Arial;';
  const p = (s, st) => `<p style="${F}font-size:9.5pt;line-height:1.1;margin:0 0 4pt;${st || ''}">${s}</p>`;
  const cells = [[x.intro.name, x.intro.prompts, true]].concat(...x.parts.map(c => c.groups.map(([t, qs]) => [c.name + (t && t !== c.name ? ': ' + t[0].toLowerCase() + t.slice(1) : ''), qs])));
  const cell = c => !c ? '<td></td>' : `<td style="width:50%;vertical-align:top;border:1pt solid #b8a68c;padding:4pt 6pt${c[2] ? ';background-color:#f3ecdc' : ''}">${p('<b>' + esc(c[0]) + '</b>', 'color:#8a4a1a;margin:0 0 2pt;')}${c[2] ? p(esc(c[1][0]), 'margin:0;') : ''}<ul style="margin:0">${c[1].slice(c[2] ? 1 : 0).map(q => `<li style="${F}font-size:9.5pt;line-height:1.1;margin:0">${esc(q)}</li>`).join('')}</ul></td>`;
  let rows = ''; for (let i = 0; i < cells.length; i += 2) rows += `<tr>${cell(cells[i])}${cell(cells[i + 1])}</tr>`;
  console.log(`<html><head><meta charset="utf-8"></head><body>`
    + `<h1 style="${F}font-size:17pt;font-weight:bold;color:#8a4a1a;margin:0 0 2pt">${esc(what)}</h1>` + p(esc(x.standard), 'color:#5a4636;') + p('<b>Name:</b> ')
    + p('<b>' + esc(x.lead) + '</b>') + x.task.map(t => p(esc(t))).join('')
    + `<h2 style="${F}font-size:12pt;font-weight:bold;margin:6pt 0 2pt">Question prompts</h2>`
    + p(`<b>Copy the prompts you need into your work tabs:</b> the introduction prompts into Introduction, and the prompts for each ${x.part} you choose into ${cap} 1, 2 and 3.`)
    + `<table style="width:100%;border-collapse:collapse">${rows}</table></body></html>`);
}
