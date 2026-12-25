// Makes the template for a unit's assessment Doc from taskInfo in its tasks.js. The Doc has a Task tab (the task, with every question prompt in a
// table, on one page) and then a tab to work in for each part: for Roman Religion, Introduction and Characteristic 1, 2 and 3 (Nic's layout, 23 Dec 2026).
// 1. From the repo root: node tools/assessment-doc.js units/y11-rr "Roman Religion assessment" > task.html
//    Import that into Drive (GGHS Classics > Templates) as a Google Doc: it is the Task tab.
//    For a unit with topics, name the topic too: 'units/y13-id#ovid'.
// 2. node tools/assessment-doc.js units/y11-rr tabs   prints the Google Docs requests that name the Task tab, set the margins and add the work tabs.
// 3. With the new tabs' ids: node tools/assessment-doc.js units/y11-rr fill id1 id2 ...   prints the requests that put the headings in.
// Export it as a PDF to check that the Task tab is one page. If it isn't (Creation Myths), widen the table's columns, make its text 9 pt and its bullets'
// indent 14 pt, set its line spacing to 100, and trim the margins, with the Google Docs connector.
// Put the Doc's id in tpl: for that assessment in ASSESS (server/Code.gs). After that the Doc can be edited by hand: students' copies are made from it.
const fs = require('fs'), vm = require('vm');
const [folder, what, ...ids] = process.argv.slice(2);
const [dir, topic] = folder.split('#');   // units/y13-id#ovid: a topic of a unit with options
let x; vm.runInNewContext(fs.readFileSync(dir + '/tasks.js', 'utf8'), { courseUnit: (id, u) => { x = (topic ? u.options.find(o => o.id === topic) : u).taskInfo; } });
const work = x.tabs, short = t => t.replace(/: \[.*$/, '');   // tabs: one line per work tab; a [part in brackets] is only in the heading
const pt = magnitude => ({ magnitude, unit: 'PT' }), A4 = { width: pt(595.3), height: pt(841.9) };

if (what === 'tabs') {
  console.log(JSON.stringify([
    { updateDocumentTabProperties: { tabProperties: { tabId: 't.0', title: 'Task' }, fields: 'title' } },
    { updateDocumentStyle: { documentStyle: { pageSize: A4, marginTop: pt(40), marginBottom: pt(36), marginLeft: pt(48), marginRight: pt(48) }, fields: 'pageSize,marginTop,marginBottom,marginLeft,marginRight', tabId: 't.0' } },
    ...work.map((title, i) => ({ addDocumentTab: { tabProperties: { title: short(title), index: i + 1 } } }))
  ]));
} else if (what === 'fill') {
  const color = (red, green, blue) => ({ color: { rgbColor: { red, green, blue } } }), reqs = [];
  work.forEach((title, i) => {
    const tabId = ids[i], h = title + '\n', note = ((x.tabNotes || {})[title] || 'Copy the prompts you need from the Task tab and paste them here. Then write your answer.') + '\n';
    const a = { startIndex: 1, endIndex: 1 + h.length, tabId }, b = { startIndex: a.endIndex, endIndex: a.endIndex + note.length, tabId };
    reqs.push({ updateDocumentStyle: { documentStyle: { pageSize: A4 }, fields: 'pageSize', tabId } }, { insertText: { text: h + note + '\n', location: { index: 1, tabId } } },
      { updateParagraphStyle: { range: a, paragraphStyle: { namedStyleType: 'HEADING_1' }, fields: 'namedStyleType' } },
      { updateTextStyle: { range: a, textStyle: { foregroundColor: color(0.54, 0.29, 0.1) }, fields: 'foregroundColor' } },
      { updateTextStyle: { range: b, textStyle: { italic: true, foregroundColor: color(0.35, 0.27, 0.21) }, fields: 'italic,foregroundColor' } });
  });
  console.log(JSON.stringify(reqs));
} else {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'), F = 'font-family:Arial;';
  const p = (s, st) => `<p style="${F}font-size:9.5pt;line-height:1.1;margin:0 0 4pt;${st || ''}">${s}</p>`;
  const cells = !x.intro ? [] : [[x.intro.name, x.intro.prompts, true]].concat(...x.steps.map(st => st.parts).flat().map(c => c.groups.map(([t, qs]) => [c.name + (t && t !== c.name ? ': ' + t[0].toLowerCase() + t.slice(1) : ''), qs])), x.sources ? [['Key sources', x.sources]] : []);
  const cell = c => !c ? '<td></td>' : `<td style="width:50%;vertical-align:top;border:1pt solid #b8a68c;padding:4pt 6pt${c[2] ? ';background-color:#f3ecdc' : ''}">${p('<b>' + esc(c[0]) + '</b>', 'color:#8a4a1a;margin:0 0 2pt;')}${c[2] ? p(esc(c[1][0]), 'margin:0;') : ''}<ul style="margin:0">${c[1].slice(c[2] ? 1 : 0).map(q => `<li style="${F}font-size:9.5pt;line-height:1.1;margin:0 0 0 -20pt">${esc(q)}</li>`).join('')}</ul></td>`;
  let rows = ''; for (let i = 0; i < cells.length; i += 2) rows += `<tr>${cell(cells[i])}${cell(cells[i + 1])}</tr>`;
  console.log(`<html><head><meta charset="utf-8"></head><body>`
    + `<h1 style="${F}font-size:17pt;font-weight:bold;color:#8a4a1a;margin:0 0 2pt">${esc(what)}</h1>` + p(esc(x.standard), 'color:#5a4636;') + p('<b>Name:</b> ')
    + p('<b>' + esc(x.lead) + '</b>') + x.task.map(t => p(esc(t))).join('')
    + (!x.intro ? '' : `<h2 style="${F}font-size:12pt;font-weight:bold;margin:6pt 0 2pt">Question prompts</h2>`
    + p(`<b>Copy the prompts you need into your work tabs:</b> ${esc(x.copyNote)}`)
    + `<table style="width:100%;border-collapse:collapse">${rows}</table>`) + '</body></html>');
}
