#!/usr/bin/env python3
"""Turns timeline/events.txt into timeline/data.js, and checks that every page link is real.
Run from anywhere:  python3 timeline/build-timeline.py      Then bump data.js?v= in timeline/index.html.
It also lists the dates that are nowhere in the linked units, so that they can be checked."""
import json, os, re, sys, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SHORT = {'pots': 'y13-id-pots', 'pompeii': 'y13-id-pompeii'}
SITE = {'y13-id-pots': '../../stupid-pots/', 'y13-id-pompeii': '../../crusty-old-buildings/'}
KINDS = {'event', 'battle', 'book', 'art', 'story'}
bad, UNITS = [], {}
for u in json.load(open(f'{ROOT}/units/jar-units.json', encoding='utf-8')):
    parts = json.load(open(f'{ROOT}/units/{u["id"]}/jar.json', encoding='utf-8'))['parts']
    UNITS[u['id']] = dict(name=u['name'], year=u['year'], parts={p['u']: p for p in parts})
used = set()

def slug(s):
    s = unicodedata.normalize('NFD', s.replace('’', '')).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')

def year(s, where):
    """'c. 750–700 BCE' -> (-750, -700); '500s BCE' -> (-550, None): the middle of a century"""
    m = re.search(r'(\d+)(s?)(?:[–/](\d+))? (BCE|CE)$', s)
    if not m: bad.append(f'{where}: cannot read the date "{s}"'); return 0, None
    a, sign = int(m[1]), -1 if m[4] == 'BCE' else 1
    if m[2] and a % 100 == 0: a += 50
    b = m[3] and '–' in s and int(m[3])
    if b and b < a and sign > 0: b += a - a % 100          # 2007–11
    return sign * a, sign * b if b else None

def link(line, where):
    """'y12-gr 8.1 | words' -> [unit, address from timeline/, page title, words]"""
    m = re.match(r'(\S+) (\S+) \| (.+)$', line)
    if not m: bad.append(f'{where}: cannot read "{line}"'); return None
    unit, ref, words = m.groups(); unit = SHORT.get(unit, unit)
    if unit not in UNITS: bad.append(f'{where}: no unit "{unit}"'); return None
    u = SITE[unit] + ref if unit in SITE else re.sub(r'^(.+)\.(\d+)$', r'\1/#s\2', ref)
    p = UNITS[unit]['parts'].get(u)
    if not p: bad.append(f'{where}: no page {unit} {ref}'); return None
    used.add(unit)
    return [unit, os.path.normpath(f'../units/{unit}/' + u.split('#')[0]) + '/#' + u.split('#')[1], f'{p["n"]} {p["t"]}', words]

def gives(unit_ids, date):
    """is this year anywhere in one of the linked units?"""
    y = re.search(r'\d+', date)[0]
    return any(re.search(rf'(?<!\d){y}(?!\d)', json.dumps(list(UNITS[u]['parts'].values()), ensure_ascii=False)) for u in unit_ids)

events, periods, cur = [], [], None
for no, line in enumerate(open(f'{HERE}/events.txt', encoding='utf-8'), 1):
    line, where = line.strip(), f'events.txt line {no}'
    if not line or line[0] == '#': continue
    f = [x.strip() for x in line[1:].split('|')]
    if line[0] == '%':
        periods.append(dict(n=f[0], a=year(f[1], where)[0], b=year(f[2], where)[0], s=f[3])); continue
    if line[0] == '=':
        if len(f) != 5: bad.append(f'{where}: needs 5 parts'); continue
        a, b = year(f[0], where)
        if f[2] not in ('G', 'R') or f[3] not in KINDS: bad.append(f'{where}: side or kind')
        cur = dict(id=slug(f[1]), d=f[0].replace(' CE', '') if a >= 1000 else f[0], y=a, n=f[1], s=f[2], k=f[3], z=int(f[4]), i=[])
        if b: cur['e'] = b
        events.append(cur)
    elif line[0] == '~': cur['a'] = line[1:].strip()
    else:
        l = link(line, where)
        if l: cur['i'].append(l)
bad += [f'{e["n"]} has no page' for e in events if not e['i']]
if len({e['id'] for e in events}) != len(events): bad.append('two events have the same name')
if bad: sys.exit('Not written:\n' + '\n'.join(bad))
loose = [f'{e["d"]} {e["n"]}  ({e["i"][0][0]} {e["i"][0][2]})' for e in events if not gives({i[0] for i in e['i']}, e['d'])]
events.sort(key=lambda e: e['y'])
js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
units = {k: [v['name'], v['year']] for k, v in UNITS.items() if k in used}
with open(f'{HERE}/data.js', 'w', encoding='utf-8') as o:
    o.write('/* Made by timeline/build-timeline.py from events.txt. Do not edit. */\nwindow.TIME_DATA = {\nunits: ' + js(units)
            + ',\nperiods: ' + js(periods) + ',\nevents: [\n' + ',\n'.join(map(js, events)) + '\n]};\n')
print(len(events), 'events,', sum(len(e['i']) for e in events), 'links')
print('Units with nothing on the line:', ', '.join(v['name'] for k, v in UNITS.items() if k not in used) or 'none')
print(len(loose), 'dates that are nowhere in the linked units:\n  ' + '\n  '.join(loose))
