#!/usr/bin/env python3
"""Turns maps/places.txt, maps/journeys.txt and maps/unit-maps.txt into maps/data.js, and maps/memory.txt into maps/memory/data.js, and checks that every page link is real.
Run from anywhere:  python3 maps/build-map.py      Then bump data.js?v= in maps/index.html and maps/memory/index.html."""
import json, os, re, sys, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SHORT = {'pots': 'y13-id-pots', 'pompeii': 'y13-id-pompeii'}
SITE = {'y13-id-pots': '../../stupid-pots/', 'y13-id-pompeii': '../../crusty-old-buildings/'}
KINDS = {'town', 'battle', 'holy', 'land'}
bad, UNITS = [], {}
for u in json.load(open(f'{ROOT}/units/jar-units.json', encoding='utf-8')):
    parts = json.load(open(f'{ROOT}/units/{u["id"]}/jar.json', encoding='utf-8'))['parts']
    UNITS[u['id']] = dict(name=u['name'], year=u['year'], parts={p['u']: p for p in parts})
used = set()

def slug(s):
    s = unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')

def link(line, where):
    """'y12-gr 8.1 | words' -> [unit, address from maps/, page title, words]"""
    m = re.match(r'(\S+) (\S+) \| (.+)$', line)
    if not m: bad.append(f'{where}: cannot read "{line}"'); return None
    unit, ref, words = m.groups(); unit = SHORT.get(unit, unit)
    if unit not in UNITS: bad.append(f'{where}: no unit "{unit}"'); return None
    if unit in SITE: u = SITE[unit] + ref
    else: u = re.sub(r'^(.+)\.(\d+)$', r'\1/#s\2', ref)
    p = UNITS[unit]['parts'].get(u)
    if not p: bad.append(f'{where}: no page {unit} {ref}'); return None
    used.add(unit)
    return [unit, os.path.normpath(f'../units/{unit}/' + u.split('#')[0]) + '/#' + u.split('#')[1], f'{p["n"]} {p["t"]}', words]

def spot(name, pos, kind, where):
    la, lo = (float(x) for x in pos.split(','))
    if not (18 < la < 67 and -25 < lo < 81): bad.append(f'{where}: {name} is off the map')
    q = kind.endswith('?'); kind = kind.rstrip('?')
    if kind not in KINDS: bad.append(f'{where}: kind "{kind}"')
    return dict(n=name, la=la, lo=lo, k=kind, **({'q': 1} if q else {}))

places, cur = [], None
for no, line in enumerate(open(f'{HERE}/places.txt', encoding='utf-8'), 1):
    line, where = line.strip(), f'places.txt line {no}'
    if not line or line[0] == '#': continue
    if line[0] == '=':
        f = [x.strip() for x in line[1:].split('|')]
        if len(f) != 5: bad.append(f'{where}: needs 5 parts'); continue
        cur = dict(id=slug(f[0]), **spot(f[0], f[1], f[3], where), at=f[2], z=int(f[4]), i=[]); places.append(cur)
    elif line[0] == '~': cur['a'] = line[1:].strip()
    else:
        l = link(line, where)
        if l: cur['i'].append(l)
byname = {p['n']: p for p in places}
for p in places:
    if not p['i']: bad.append(f'{p["n"]} has no page')
if len({p['id'] for p in places}) != len(places): bad.append('two places have the same name')

journeys, J = [], None
for name, no, line in ((n, no, l) for n in ('journeys', 'unit-maps') for no, l in enumerate(open(f'{HERE}/{n}.txt', encoding='utf-8'), 1)):
    line, where = line.strip(), f'{name}.txt line {no}'
    if not line or line[0] == '#': continue
    f = [x.strip() for x in line[1:].split('|')]
    if line[0] == '@':
        J = dict(id=f[0], n=f[1], unit=f[2], about=[], s=[]); journeys.append(J)
        if f[3:] == ['places']: J['x'] = 1        # no line between the stops
        if f[2] not in UNITS: bad.append(f'{where}: no unit')
    elif line[0] == ':': J['about'].append(line[1:].strip())
    elif line[0] == '+':
        if f[1].startswith('at '):
            b = byname.get(f[1][3:])
            if not b: bad.append(f'{where}: no place {f[1][3:]}'); continue
            s = {k: b[k] for k in ('la', 'lo', 'k', 'q') if k in b}; s['n'] = f[0]; s['p'] = b['id']
        else: s = spot(f[0], f[1], f[2], where)
        s['i'] = []; J['s'].append(s)
    elif line[0] == '>':
        q = line[1:2] == '?'
        pts = [[float(x) for x in p.split(',')] for p in line[2 if q else 1:].split(';')]
        J['s'][-1].setdefault('w', []).append([1 if q else 0, pts])
    else:
        l = link(line, where)
        if l: J['s'][-1]['i'].append(l)
# the memory task: memory.txt -> memory/data.js
memory, M = [], None
for no, line in enumerate(open(f'{HERE}/memory.txt', encoding='utf-8'), 1):
    line, where = line.strip(), f'memory.txt line {no}'
    if not line or line[0] == '#': continue
    f = [x.strip() for x in line[1:].split('|')]
    if line[0] == '@':
        M = dict(id=f[0], n=f[1], unit=f[2], about='', s=[]); memory.append(M)
        trip = next((j for j in journeys if f[3:] and j['id'] == f[3]), None); M['r'] = 1 if trip else 0; M['trip'] = trip
        if f[3:] and not trip: bad.append(f'{where}: no journey {f[3]}')
    elif line[0] == ':': M['about'] = line[1:].strip()
    elif line[0] == '+':
        off = f[-1] == 'off'
        if f[1].startswith('at '):
            b = byname.get(f[1][3:])
            if not b: bad.append(f'{where}: no place {f[1][3:]}'); continue
            s = {k: b[k] for k in ('la', 'lo', 'q') if k in b}
        else: s = spot(f[0], f[1].rstrip('?'), 'town' + ('?' if f[1].endswith('?') else ''), where); s.pop('k')
        s['n'] = f[0]; M['s'].append(s)
        if off or not trip: s['off'] = 1
    else:
        l = link(line, where)
        if l: s = M['s'][-1]; s['i'] = l[1:]; s['sec'] = l[1].split('/')[-2]
for m in memory:
    if len({s['n'] for s in m['s']}) != len(m['s']): bad.append(f'{m["n"]}: a place is there twice')
    bad += [f'{m["n"]}: {s["n"]} has no page' for s in m['s'] if 'i' not in s]
    # the way from one place to the next takes the bends of the journey, where the journey stops at both for the same section; else a straight line
    trip, last = m.pop('trip'), None
    for s in [s for s in m['s'] if trip and 'off' not in s and 'sec' in s]:
        T = trip['s']
        at = next((i for i, t in enumerate(T) if abs(t['la'] - s['la']) < .02 and abs(t['lo'] - s['lo']) < .02 and any(f'/{s["sec"]}/' in l[1] for l in t['i'])), None)
        if last is not None and at is not None:
            w = []
            for i in range(last, at): w += [p for _, pts in T[i].get('w', []) for p in pts] + ([[T[i + 1]['la'], T[i + 1]['lo']]] if i + 1 < at else [])
            if w: s['w'] = w
        last = at
journeys.sort(key=lambda j: list(UNITS).index(j['unit']))
if len({j['id'] for j in journeys}) != len(journeys): bad.append('two maps have the same id')
for j in journeys:
    if j['unit'] in {m['unit'] for m in memory}: j['m'] = 1        # the map page links to the memory task
if bad: sys.exit('Not written:\n' + '\n'.join(bad))
units = {k: [v['name'], v['year']] for k, v in UNITS.items() if k in used}
js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
with open(f'{HERE}/data.js', 'w', encoding='utf-8') as o:
    o.write('/* Made by maps/build-map.py from places.txt, journeys.txt and unit-maps.txt. Do not edit. */\nwindow.MAP_DATA = {\nunits: ' + js(units)
            + ',\nplaces: [\n' + ',\n'.join(map(js, places)) + '\n],\njourneys: [\n' + ',\n'.join(map(js, journeys)) + '\n]};\n')
secs = {}
for m in memory:
    L = secs.setdefault(m['unit'], [])
    if not L:
        for p in UNITS[m['unit']]['parts'].values():
            if p['u'].split('/')[0] not in [x[0] for x in L]: L.append([p['u'].split('/')[0], f'{p["n"]} {p["s"]}'])
with open(f'{HERE}/memory/data.js', 'w', encoding='utf-8') as o:
    o.write('/* Made by maps/build-map.py from memory.txt. Do not edit. */\nwindow.MEMORY = {\nunits: ' + js({u: UNITS[u]['name'] for u in secs}) + ',\nsections: ' + js(secs) + ',\nmaps: [\n' + ',\n'.join(map(js, memory)) + '\n]};\n')
print('Memory task:', ', '.join(f'{m["n"]} {len(m["s"])}' for m in memory))
print(len(places), 'places,', sum(len(p['i']) for p in places), 'links;', ', '.join(f'{j["n"]} {len(j["s"])} stops' for j in journeys))
print('Units with no map of their own:', ', '.join(v['name'] for k, v in UNITS.items() if k not in {j['unit'] for j in journeys}) or 'none')
print('Units with nothing on the map:', ', '.join(v['name'] for k, v in UNITS.items() if k not in used) or 'none')
