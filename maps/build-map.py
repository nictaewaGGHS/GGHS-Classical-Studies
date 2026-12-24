#!/usr/bin/env python3
"""Turns maps/places.txt, maps/journeys.txt and maps/unit-maps.txt into maps/data.js, and checks that every page link is real.
Run from anywhere:  python3 maps/build-map.py      Then bump data.js?v= in maps/index.html."""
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
journeys.sort(key=lambda j: list(UNITS).index(j['unit']))
if len({j['id'] for j in journeys}) != len(journeys): bad.append('two maps have the same id')
if bad: sys.exit('Not written:\n' + '\n'.join(bad))
units = {k: [v['name'], v['year']] for k, v in UNITS.items() if k in used}
js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
with open(f'{HERE}/data.js', 'w', encoding='utf-8') as o:
    o.write('/* Made by maps/build-map.py from places.txt, journeys.txt and unit-maps.txt. Do not edit. */\nwindow.MAP_DATA = {\nunits: ' + js(units)
            + ',\nplaces: [\n' + ',\n'.join(map(js, places)) + '\n],\njourneys: [\n' + ',\n'.join(map(js, journeys)) + '\n]};\n')
print(len(places), 'places,', sum(len(p['i']) for p in places), 'links;', ', '.join(f'{j["n"]} {len(j["s"])} stops' for j in journeys))
print('Units with no map of their own:', ', '.join(v['name'] for k, v in UNITS.items() if k not in {j['unit'] for j in journeys}) or 'none')
print('Units with nothing on the map:', ', '.join(v['name'] for k, v in UNITS.items() if k not in used) or 'none')
