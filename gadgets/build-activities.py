#!/usr/bin/env python3
"""Makes gadgets/activities.json, the ready-made activities that the Recall gadget lists, from the booklets' own sort, order and match
lines (units/<id>/pages.txt) and the extra ones in activities.txt. tools/unit-pages/build.py runs it after building a unit.
  python3 gadgets/build-activities.py
Each activity: k = sort, order or match; t = title; how = what to do; b = where from (booklet, or new = Claude's, for Nic to check)
  sort   boxes = [name], items = [[text, box number]]
  order  items = [text], in the right order
  match  items = [[word, meaning]]
A booklet activity with only two things in it is left out: there is nothing to work out.
"""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent


def activity(line, frm):
    kind, _, rest = line.partition(' ')
    f = [x.strip() for x in rest.split('|')]
    a = {'k': kind, 't': f[0], 'how': f[1], 'b': frm}
    if kind == 'sort':
        boxes = [p.partition(':') for p in f[2:]]
        a['boxes'] = [n.strip() for n, _, _ in boxes]
        a['items'] = [[x.strip(), i] for i, (_, _, items) in enumerate(boxes) for x in items.split(';') if x.strip()]
        ok = len(boxes) > 1 and all(i[2].strip() for i in boxes)
    else:
        a['items'] = [x.strip() for x in f[2].split(';;') if x.strip()]
        if kind == 'match':
            a['items'] = [[y.strip() for y in x.split(' = ', 1)] for x in a['items']]
        ok = all(len(x) == 2 for x in a['items'] if kind == 'match')
    words = [json.dumps(x) for x in a['items']] if kind != 'match' else [w for x in a['items'] for w in x]
    if not ok or len(words) != len(set(words)):
        raise SystemExit('This activity has something missing or listed twice: ' + line)
    return a


def lines(text):
    return [x for x in text.splitlines() if x.startswith(('sort ', 'order ', 'match '))]


out = {p.parent.name: [a for a in (activity(x, 'booklet') for x in lines(p.read_text(encoding='utf-8'))) if len(a['items']) > 2] for p in sorted((HERE.parent / 'units').glob('*/pages.txt'))}
for part in ('\n' + (HERE / 'activities.txt').read_text(encoding='utf-8')).split('\n@unit ')[1:]:
    out[part.split('\n', 1)[0].strip()] += [activity(x, 'new') for x in lines(part)]
(HERE / 'activities.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print('Recall activities:', ', '.join(f'{u} {len(a)}' for u, a in out.items()))
