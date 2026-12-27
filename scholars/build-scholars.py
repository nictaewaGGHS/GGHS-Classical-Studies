#!/usr/bin/env python3
"""Turns scholars/scholars.txt into scholars/data.js. Finds each quote on its unit page, and stops if it isn't there
word for word, isn't by that scholar, or is really a paraphrase.
Run from anywhere:  python3 scholars/build-scholars.py      Then bump data.js?v= in scholars/index.html."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SITE = {'y13-id-pots', 'y13-id-pompeii'}
EXTRACTS = {'y13-al', 'y11-ar'}  # the boxes in these units are the scholar's own words, printed without quote marks
plain = lambda s: s.replace('’', "'").replace('‘', "'").replace('_', '')
# Two-word last names, for the A to Z
f_sort = dict(lanefox='Lane Fox', cluniesross='Clunies Ross', wilsonjones='Wilson Jones', stecroix='Ste. Croix', dillongarland='Dillon')
bad, UNITS = [], {}
for u in json.load(open(f'{ROOT}/units/jar-units.json', encoding='utf-8')):
    parts = json.load(open(f'{ROOT}/units/{u["id"]}/jar.json', encoding='utf-8'))['parts']
    UNITS[u['id']] = dict(name=u['name'], year=u['year'], parts=parts)


def link(unit, p):
    a, h = p['u'].split('#')
    return [os.path.normpath(f'../units/{unit}/{a}') + '/#' + h, str(p['n']), p['s']]


def names(who, text):
    return any(re.search(r'(?<!\w)' + re.escape(plain(k)) + r'(?!\w)', plain(text)) for k in who['k'])


def quoted(text, at):
    """Is this place inside “ ”, or straight after another quote mark or "describes it thus:"?"""
    if text[:at].endswith(('"', "'", '‘', 'thus: ')): return True
    return text.count('“', 0, at) > text.count('”', 0, at)


def find(who, unit, q, where):
    """The page a quote is on and where the scholar said it."""
    near, hits = '', []
    for p in UNITS[unit]['parts']:
        for e in p['p']:
            text, about = e[1] or '', ' '.join(x or '' for x in e[2:4])
            at = plain(text).find(plain(q))
            if at < 0: continue
            if not (names(who, about) or names(who, p['t']) or names(who, text)): near = 'it is on the page, but not by this scholar'; continue
            if re.search(r'summary|paraphrase', about, re.I) and not quoted(text, at): near = 'that is a summary, not a quote'; continue
            if unit not in EXTRACTS and not quoted(text, at): near = 'it isn’t inside “ ” on the page'; continue
            ref = (e[3] if len(e) > 3 else '') or ''
            if re.fullmatch(r'[Ss]cholar', (e[2] if len(e) > 2 else '') or '') or not ref:
                if not ref and names(who, p['t']): ref = p['p'][0][1] if p['p'][0][1] != text else ''
            hits.append((0 if re.search(r'\bpp?\.? ?\d', ref) else 1, len(hits), ref, p))
    if not hits: bad.append(f'{where}: {near or "not on any page of " + unit}: {q[:70]}'); return None
    _, _, ref, p = min(hits)
    ref = re.sub(r'\s*//.*', '', ref).strip()
    m = re.search(r'\bpp?\.? ?(\d[\d–-]*|[ivxl]+\b)', ref)
    page = ('pp. ' if m and re.search('[–-]', m[1]) else 'p. ') + m[1] if m else ''
    return dict(q=q, pg=page, r=ref, l=link(unit, p))


def pages(who, unit):
    """Every page of the unit that names the scholar, with the best place on it."""
    out = {}
    for p in UNITS[unit]['parts']:
        rank = 3 if names(who, p['t']) else max([2 if names(who, ' '.join(x or '' for x in e[2:4])) else 1 if names(who, e[1] or '') else 0 for e in p['p']] or [0])
        page = p['u'].split('#')[0]
        if rank and rank > out.get(page, (0,))[0]: out[page] = (rank, link(unit, p))
    return [l for _, l in out.values()]


scholars, debates, S, U, D, checked = [], [], None, None, None, False
for no, line in enumerate(open(f'{HERE}/scholars.txt', encoding='utf-8'), 1):
    line, where = line.strip(), f'line {no}'
    if not line or line[0] == '#': continue
    if line.startswith('checked'): checked = line.split()[1] == 'yes'; continue
    f = [x.strip() for x in line[1:].split('|')]; rest = line[1:].strip()
    if line[0] == '=':
        S = dict(id=f[0], n=f[1], k=(f[2] if len(f) > 2 else f[1].split()[-1]).split('/'), u=[]); scholars.append(S); D = None
    elif line[0] == '/':
        if f[0] not in UNITS: sys.exit(f'{where}: no unit "{f[0]}"')
        U = dict(u=f[0], w=f[1] if len(f) > 1 else '', q=[], l=pages(S, f[0])); S['u'].append(U)
        if not U['l']: bad.append(f'{where}: {S["n"]} is not named on any page of {f[0]}')
    elif line[0] == ':': U['a'] = rest
    elif line[0] == '+': U['h'] = rest
    elif line[0] == '"':
        q = find(S, U['u'], rest, where)
        if q: U['q'].append(q)
    elif line[0] == '?':
        D = dict(id=f[0], q=f[1], u=[x.strip() for x in f[2].split(',')], s=[]); debates.append(D)
        bad += [f'{where}: no unit {u}' for u in D['u'] if u not in UNITS]
    elif line[0] == '-': D['s'].append(dict(w=[x.strip() for x in f[0].split(',')], t=f[1], no=no))
    elif line[0] == '!': D['h'] = rest
    else: bad.append(f'{where}: starts with "{line[0]}"')
by = {s['id']: s for s in scholars}
for x in (scholars, debates):
    ids = [s['id'] for s in x]; bad += [f'{i} is there twice' for i in set(ids) if ids.count(i) > 1]
for s in scholars:
    bad += [f'{s["n"]}, {u["u"]}: something is missing' for u in s['u'] if not (u.get('a') and u.get('h'))]
for d in debates:
    if not d.get('h'): bad.append(f'{d["id"]}: no advice')
    for side in d['s']:
        for w in side['w']:
            if w not in by: bad.append(f'line {side["no"]}: no scholar called {w}')
            elif not {u['u'] for u in by[w]['u']} & set(d['u']): bad.append(f'line {side["no"]}: {w} has nothing written for {d["u"]}')
        del side['no']
if bad: sys.exit('Not written:\n' + '\n'.join(bad))
for s in scholars:
    s['s'] = f_sort.get(s['id']) or re.sub(r'.* ', '', re.sub(r',? (and|with) .*|, [A-Z].*| Jr\.', '', s['n'])); s.pop('k')
used = {u['id']: [u['name'].replace('Ideologies: ', ''), u['year']] for u in json.load(open(f'{ROOT}/units/jar-units.json', encoding='utf-8'))}
js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
with open(f'{HERE}/data.js', 'w', encoding='utf-8') as o:
    o.write('/* Made by scholars/build-scholars.py from scholars.txt. Do not edit. */\nwindow.SCHOLARS = {\nchecked: ' + js(checked) + ',\nunits: ' + js(used)
            + ',\nscholars: [\n' + ',\n'.join(map(js, scholars)) + '\n],\ndebates: [\n' + ',\n'.join(map(js, debates)) + '\n]};\n')
quotes = [q for s in scholars for u in s['u'] for q in u['q']]
print(len(scholars), 'scholars,', len(debates), 'debates,', len(quotes), 'quotes checked word for word,', sum(1 for q in quotes if not q['pg']), 'of them with no page number')
for u in used:
    n = sum(1 for s in scholars for x in s['u'] if x['u'] == u)
    if not n: print('No scholars yet:', used[u][0])
