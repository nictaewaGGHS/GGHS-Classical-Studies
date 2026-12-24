#!/usr/bin/env python3
"""The pop-ups on a unit's map pictures: click a place, and see what happened there.

    python3 tools/unit-pages/map-pops.py units/y13-al

Reads <unit>/map-pops.txt (the words) and <unit>/map-spots.json (where each place is on each picture, in per cent:
[name, x, y, then the left, top, right and bottom of its name]) and writes <unit>/map-pops.js.
units/map-pops.js shows them. build.py puts both scripts on the pages that have one of these pictures.
The spots of the drawn maps come from /mnt/project-files/tools/alexander_maps.py. Then bump MV in build.py and rebuild."""
import json, sys
from pathlib import Path
unit = Path(sys.argv[1])
parts = {p['u'] for p in json.loads((unit / 'jar.json').read_text(encoding='utf-8'))['parts']}
spots = json.loads((unit / 'map-spots.json').read_text(encoding='utf-8'))
words, bad = {}, []
for no, line in enumerate((unit / 'map-pops.txt').read_text(encoding='utf-8').splitlines(), 1):
    if not line.strip() or line[0] == '#': continue
    f = [x.strip() for x in line.split(' | ')]
    if len(f) != 3: bad.append(f'line {no}: needs 3 parts'); continue
    u = '' if f[1] == '-' else f[1].replace('.', '/#s')
    if u and u not in parts: bad.append(f'line {no}: no page {f[1]}')
    words[f[0]] = [u, f[2]]
on = {s[0] for l in spots.values() for s in l}
bad += [f'no words for {n}' for n in sorted(on - set(words))] + [f'{n} is on no picture' for n in sorted(set(words) - on)]
if bad: sys.exit('Not written:\n' + '\n'.join(bad))
# the unit's map memory task (made by maps/build-map.py): link to it if it has the places on these pictures
mem = (Path(__file__).resolve().parents[2] / 'maps/memory/data.js').read_text(encoding='utf-8').split('maps: ')[1].rsplit('};', 1)[0]
same = len({s['n'] for m in json.loads(mem) if m['unit'] == unit.name for s in m['s']} & set(words))
js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
(unit / 'map-pops.js').write_text('/* Made by tools/unit-pages/map-pops.py from map-pops.txt and map-spots.json. Do not edit. */\nwindow.MAP_POPS = {\nwords: '
    + js(words) + (',\nmemory: 1' if same > 2 else '') + ',\nspots: ' + js(spots) + '\n};\n', encoding='utf-8')
print(len(words), 'places on', len(spots), 'pictures')
