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
# The sections students work through (tasks.js), so that "up to 2.1" means the same as in the class tracker. [page, name, short name]
secs = {}
def sections(u):
    if u in secs: return secs[u]
    t = open(f'{ROOT}/units/{"y13-id" if u.startswith("y13-id-") else u}/tasks.js', encoding='utf-8').read()
    if u in SITE:                                  # Stupid Pots and Crusty Old Buildings: their pages are in the topic's block, by path
        t = t[t.index(f"{{ id: '{u[7:]}'"):]; t = t[:t.index('\n      ] }')]
        rows = [(p, f'{path}: {n}', f'{path}, {n.split()[0]}') for p, n, path in re.findall(r'url: "([^"/]+)/", name: "([^"]*)", path: "([^"]*)"', t)]
    else: rows = [(p, (a or b).replace("'", '’'), (a or b).split()[0]) for p, a, b in re.findall(r'''id: ['"]''' + u + r'''-[^'"/]+['"], url: ['"]([^'"/]+)/['"], name: (?:"([^"]*)"|'([^']*)')''', t)]
    if not rows: bad.append(f'{u}: no sections found in tasks.js')
    secs[u] = [list(x) for x in rows]; return secs[u]
def section(u, l):
    s = l[1].split('/')[-2]; L = [x[0] for x in sections(u)]
    if s in L: return s
    s = l[2].split()[0].replace('.', '-')          # a depth study belongs to the page with its number
    return s if s in L else None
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
    elif line[0] == '=':
        line, _, own = line.partition(' :: ')
        want = re.match(r'([^>|]+?)\s*(?:> *(\S+))?\s*(?:\| *(.+))?$', line[1:].strip()); u = M['unit']
        stops = [t for j in journeys if j['unit'] == u for t in j['s'] if t['n'] == want[1]] + [p for p in places if p['n'] == want[1]]
        got = next(((t, l, c) for t in stops for l in t['i'] if l[0] == u for c in [section(u, l)] if c and (not want[2] or c == want[2])), None)
        if not got: bad.append(f'{where}: nothing in {u} for {line[1:].strip()}'); continue
        M['s'].append(dict({k: got[0][k] for k in ('la', 'lo', 'q') if k in got[0]}, n=want[3] or want[1], i=got[1][1:3] + [own or got[1][3]], sec=got[2], **({} if M['trip'] else {'off': 1})))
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
        if l: s = M['s'][-1]; s['i'] = l[1:]; s['sec'] = section(M['unit'], l)
for m in memory:
    if len({s['n'] for s in m['s']}) != len(m['s']): bad.append(f'{m["n"]}: a place is there twice')
    if len(m['s']) < 3: bad.append(f'{m["n"]}: needs at least three places')
    # would the places be too close together to click? Measured on a map 900 by 480 pixels, as memory.js draws it
    xy = [(s['lo'] * .788, s['la']) for s in m['s']]; gap, a, b = min((((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2) ** .5, i, k) for i, p in enumerate(xy) for k, q in enumerate(xy) if i < k)
    wide, high = (max(p[k] for p in xy) - min(p[k] for p in xy) for k in (0, 1)); z = min(max(200, min(1200, 60 / gap)), 370 / high, 710 / wide)
    if gap * z < 14: bad.append(f'{m["n"]}: {m["s"][a]["n"]} and {m["s"][b]["n"]} are too close together ({gap * z:.0f} pixels)')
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
with open(f'{HERE}/memory/data.js', 'w', encoding='utf-8') as o:
    o.write('/* Made by maps/build-map.py from memory.txt. Do not edit. */\nwindow.MEMORY = {\nunits: ' + js({u: [v['name'], v['year'], *([SITE[u].replace('../..', '')] if u in SITE else [])] for u, v in UNITS.items() if u in secs}) + ',\nsections: ' + js(secs) + ',\nmaps: [\n' + ',\n'.join(map(js, memory)) + '\n]};\n')
print('Memory task:', ', '.join(f'{m["n"]} {len(m["s"])}' for m in memory))
print('Units with no memory task:', ', '.join(v['name'] for k, v in UNITS.items() if k not in secs) or 'none')
print(len(places), 'places,', sum(len(p['i']) for p in places), 'links;', ', '.join(f'{j["n"]} {len(j["s"])} stops' for j in journeys))
print('Units with no map of their own:', ', '.join(v['name'] for k, v in UNITS.items() if k not in {j['unit'] for j in journeys}) or 'none')
print('Units with nothing on the map:', ', '.join(v['name'] for k, v in UNITS.items() if k not in used) or 'none')
