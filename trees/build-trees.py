#!/usr/bin/env python3
"""Turns trees/trees.txt into trees/data.js, and checks that every name and every page link is real.
Run from anywhere:  python3 trees/build-trees.py      Then bump data.js?v= in trees/index.html."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SHORT = {'pots': 'y13-id-pots', 'pompeii': 'y13-id-pompeii'}
SITE = {'y13-id-pots': '../../stupid-pots/', 'y13-id-pompeii': '../../crusty-old-buildings/'}
bad, UNITS, used = [], {}, {}
for u in json.load(open(f'{ROOT}/units/jar-units.json', encoding='utf-8')):
    parts = json.load(open(f'{ROOT}/units/{u["id"]}/jar.json', encoding='utf-8'))['parts']
    UNITS[u['id']] = dict(name=u['name'], year=u['year'], parts={p['u']: p for p in parts})


def link(line, where):
    unit, ref = line.split(' ', 1); unit = SHORT.get(unit, unit)
    if unit not in UNITS: bad.append(f'{where}: no unit "{unit}"'); return None
    u = SITE[unit] + ref if unit in SITE else re.sub(r'^(.+)\.(\d+)$', r'\1/#s\2', ref)
    p = UNITS[unit]['parts'].get(u)
    if not p: bad.append(f'{where}: no page {line}'); return None
    used[unit] = [UNITS[unit]['name'], UNITS[unit]['year']]
    a, h = u.split('#')
    return [unit, os.path.normpath(f'../units/{unit}/{a}') + '/#' + h, p['n'], p['s'], p['t']]


trees, T, P = [], None, None
for no, line in enumerate(open(f'{HERE}/trees.txt', encoding='utf-8'), 1):
    line, where = line.strip(), f'line {no}'
    if not line or line[0] == '#': continue
    f = [x.strip() for x in line[1:].split('|')]
    if line[0] == '@': T = dict(id=f[0], n=f[1], about=f[2], p=[], f=[]); trees.append(T)
    elif line[0] == '=':
        xy = [float(v) for v in f[2].split()]
        if f[4] not in ('god', 'mortal', 'hero', 'group'): bad.append(f'{where}: kind {f[4]}')
        P = dict(id=f[0], n=f[1].replace('- ', '\u00ad'), x=xy[0], y=xy[1], w=xy[2] if len(xy) > 2 else .92, c=f[3], k=f[4], i=[]); T['p'].append(P)
        if f[0] == 'hands': P['n'] = 'Hundred-Handers'
    elif line[0] == ':': P['t'] = line[1:].strip()
    elif line[0] == '!': P['v'] = line[1:].strip()
    elif line[0] == '~': P['a'] = line[1:].strip()
    elif line[0] == '+':
        who, _, kids = f[0].partition('>')
        F = dict(a=[x.strip() for x in who.split('&')], c=[x.strip() for x in kids.split(',') if x.strip()])
        opts = f[1] if len(f) > 1 else ''
        opts, _, note = opts.partition('note=')
        if note: F['note'] = note.strip()
        o = opts.split()
        for k in ('dash', 'blue', 'green', 'low', 'high', 'quiet'):
            if k in o: F[k] = 1
        if 'via' in o: F['via'] = float(o[o.index('via') + 1])
        ids = {p['id'] for p in T['p']}
        bad += [f'{where}: nobody called {x} above this line' for x in F['a'] + F['c'] if x not in ids]
        T['f'].append(F)
    else:
        l = link(line, where)
        if l: P['i'].append(l)
for t in trees:
    ids = [p['id'] for p in t['p']]
    bad += [f'{t["id"]}: {i} is there twice' for i in set(ids) if ids.count(i) > 1]
    joined = {x for f in t['f'] for x in f['a'] + f['c']}
    bad += [f'{t["id"]}: {p["n"]} has nothing written' for p in t['p'] if 't' not in p]
    for a in t['p']:
        if a['id'] not in joined: print(f'{t["id"]}: {a["n"]} is joined to nobody')
        bad += [f'{t["id"]}: {a["n"]} and {b["n"]} overlap' for b in t['p'] if b['id'] > a['id'] and a['y'] == b['y'] and a['x'] < b['x'] + b['w'] and b['x'] < a['x'] + a['w']]
if bad: sys.exit('Not written:\n' + '\n'.join(bad))
js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
with open(f'{HERE}/data.js', 'w', encoding='utf-8') as o:
    o.write('/* Made by trees/build-trees.py from trees.txt. Do not edit. */\nwindow.TREE_DATA = {\nunits: ' + js(used) + ',\ntrees: [\n' + ',\n'.join(map(js, trees)) + '\n]};\n')
for t in trees: print(t['n'], len(t['p']), 'people,', sum(len(p['i']) for p in t['p']), 'page links; no page:', ', '.join(p['n'].replace('\u00ad', '') for p in t['p'] if not p['i']) or 'nobody')
