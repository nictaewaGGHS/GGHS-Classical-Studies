"""What the Thing in the Jar (jar/jar.js) knows about the two Ideologies topics with their own sites, Stupid Pots and Crusty Old Buildings:
reads their pages and writes units/y13-id-pots/jar.json and units/y13-id-pompeii/jar.json, in the shape build.py makes for the booklets.
Run it after changing those pages, or units/same-words.txt or units/who-is-who.txt:  python3 tools/unit-pages/site-jar.py   (needs beautifulsoup4)
Her suggested questions and the same-meaning words for the two sites are in SITES below. Tasks, recall questions and answers are left out."""
import json
import re
import sys
import unicodedata
from pathlib import Path

from bs4 import BeautifulSoup

sys.dont_write_bytecode = True
import build as B  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
SITES = [
    {'id': 'y13-id-pots', 'name': 'Greek vase painting', 'dir': 'stupid-pots',
     'jar': ['What is black-figure?', 'Who was Exekias?', 'What was a krater used for?', 'What is the difference between black-figure and red-figure?', 'What is white-ground?', 'Who was the Berlin Painter?'],
     'same': ['pot / pots / vase / vases / pottery', 'painter / artist', 'wine cup / kylix / cup', 'wine-mixing bowl / krater', 'water jar / hydria', 'oil flask / lekythos / lekythoi',
              'black figure / black-figure', 'red figure / red-figure', 'white ground / white-ground', 'firing / fired / kiln', 'drinking party / symposium', 'colour / colours / color']},
    {'id': 'y13-id-pompeii', 'name': 'Pompeii', 'dir': 'crusty-old-buildings',
     'jar': ['What happened when Vesuvius erupted?', 'What was the Forum used for?', 'Who was Eumachia?', 'How did the baths work?', 'What was a thermopolium?', 'Who lived in the House of the Vettii?'],
     'same': ['eruption / erupted / erupt / Vesuvius', 'house / houses / domus', 'garden / gardens / peristyle', 'bath / baths / bathing', 'takeaway / fast food / thermopolium', 'bakery / bakeries / bread / pistrinum',
              'gladiators / gladiator / amphitheatre', 'brothel / lupanar / prostitute / prostitutes', 'dining room / triclinium', 'mosaic / mosaics', 'wall painting / wall paintings / fresco / frescoes',
              'election / elections / candidate / programmata', 'freedman / freedmen', 'theatre / theatres', 'temple / temples']},
]
SKIP = ('script,style,svg,nav,header,footer,button,details,form,input,select,textarea,.recall,.ans,.tk,.act,.conn,.l9links,.l9note,.flip,.qa,.eyebrow,[hidden]')

TASK = re.compile(r'(Click|Tap|For each|Outline|Unpack|Explain|Describe|Discuss|Evaluate|Read the|All images|Images?:|Photos?:|Step \d|Drag|Choose|Use the|Write|Look at each|Check your|Scholars disagree about|What is a thin)\b')


def text(e):
    return unicodedata.normalize('NFC', re.sub(r'\s+([,.;:!?)])|(?<=[(])\s+', lambda m: m[1] or '', re.sub(r'\s+', ' ', e.get_text(' '))).strip())


def read(path, who):
    """The parts of one page: [(section id, its title, paragraphs)] and the page's name."""
    soup = BeautifulSoup(path.read_text(encoding='utf-8'), 'html.parser')
    name, out = text(soup.title).split(' · ')[0], []
    for sec in soup.select('section[id]'):
        for e in sec.select(SKIP):
            e.decompose()
        head = sec.find(['h1', 'h2'])
        title, ps, seen = text(head) if head else name, [], set()
        for e in sec.find_all(['p', 'blockquote', 'li', 'figure', 'tr', 'div']):
            if e.name == 'figure':
                info = text(BeautifulSoup(e.get('data-info', ''), 'html.parser'))
                t = (text(e.figcaption) + ': ' if e.figcaption else '') + info if info else ''
            elif e.name == 'div':  # a small card: its heading and its words together
                if 'card' not in e.get('class', []) or e.find('div', class_='card') or not e.find(['h3', 'h4', 'b']) or len(text(e)) > 700:
                    continue
                h = e.find(['h3', 'h4', 'b'])
                body = text(e)[len(text(h)):].strip() if text(e).startswith(text(h)) else text(e)
                t = text(h).rstrip(':') + ': ' + body if body else ''
                seen |= {text(p) for p in e.find_all(['p', 'li'])}
            else:
                # A quotation: who said it is in its <cite>, inside or just after. class "src" = an ancient source; the others are modern scholars.
                c = e.name == 'blockquote' and (e.find('cite') or e.find_next_sibling('cite'))
                cite = text(c).split(' Our own translation')[0].rstrip('.') if c else ''
                if c and c.parent is e:
                    c.extract()
                t = text(e)
            if len(t) < 40 or TASK.match(t) or t in seen or t.endswith('?') and '. ' not in t:
                continue
            seen.add(t)
            by = e.name == 'blockquote' and 'src' in e.get('class', []) and B.ancient('Source', cite, who)
            ps.append((['s', t, 'Source' if by else 'Scholar', cite] + ([by] if by else [])) if e.name == 'blockquote' and cite else ['s' if e.name == 'blockquote' else 'p', t])
        if ps:
            out.append((sec['id'], title, [x for i, x in enumerate(ps) if not any(j != i and x[1] in u[1] for j, u in enumerate(ps))]))
    return name, out


def main():
    lines = [x for x in (ROOT / 'units/same-words.txt').read_text(encoding='utf-8').splitlines() if x.strip() and not x.startswith('#')]
    split = lambda g: [x.strip() for x in g.split(' / ')]
    same = [[split(x) for x in g.split(' > ')] if ' > ' in g else split(g) for g in lines]
    names = B.key_words({})
    who = {f: k[0][0] for k in names[0] if k[2] == 'who' for f in k[0]}
    for S in SITES:
        parts, home = [], ROOT / S['dir']
        for p in sorted(home.rglob('index.html'), key=lambda p: [int(x) if x.isdigit() else x for x in re.findall(r'\d+|[a-z]+', str(p.relative_to(home)))] and str(p)):
            rel = p.parent.relative_to(home).as_posix()
            if rel == '.' or rel.split('/')[0] in ('my-work', 'mark', 'briefs'):
                continue
            name, secs = read(p, who)
            m = re.match(r'(?:Path \d )?(\d+\.\d+)\s+(.*)', name)
            n, s = (m[1], m[2]) if m else (rel.split('/')[0].replace('path', '').replace('-', '.'), name)
            parts += [{'u': f'../../{S["dir"]}/{rel}/#{i}', 'n': n, 's': s, 't': t, 'p': ps} for i, t, ps in secs]
        words = ' '.join(x[1] for p in parts for x in p['p'])
        keys = B.Keys(*names)
        keys.mark(B.esc(words))
        used = [k for i, k in enumerate(keys.keys) if i in keys.used and k[2] == 'who']
        out = {'name': S['name'], 'year': 'Year 13', 'ask': S['jar'], 'keys': [{'w': f, 'm': m, 'who': 1} for f, m, _ in used], 'same': same + [split(g) for g in S['same']], 'parts': parts}
        (ROOT / 'units' / S['id'] / 'jar.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        print(S['name'], len(parts), 'parts', sum(len(p['p']) for p in parts), 'paragraphs; writers:', ', '.join(k[0][0] for k in used))
    B.jar_units()


if __name__ == '__main__':
    main()
