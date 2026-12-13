import re, os, html, sys, json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MD = [os.path.join(os.path.dirname(__file__), 'stupid-pots-91397-lens-drafts.md'), os.path.join(os.path.dirname(__file__), 'stupid-pots-91397-lens-notes-3-6.md')]
LENSES = ['Aesthetic', 'Socio-cultural', 'Religious', 'Political', 'Philosophical']
SLUG = {'Aesthetic': 'ae', 'Socio-cultural': 'so', 'Religious': 're', 'Political': 'po', 'Philosophical': 'ph'}

# fixes to the LMS-project drafts (ambiguous Path references)
FIX = {
    'eye-cups that turn into masks (4.3, 2.4)': 'eye-cups that turn into masks (4.3, Path 2.4)',
    '(See 2.7.)': '(See Path 2.7.)',
}

def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    t = re.sub(r'\*(.+?)\*', r'<i>\1</i>', t)
    return t

def parse():
    pages = {}
    for f in MD:
        txt = open(f, encoding='utf-8').read()
        for a, b in FIX.items():
            txt = txt.replace(a, b)
        for blk in re.split(r'^## Page ', txt, flags=re.M)[1:]:
            pid, body = blk.split('\n', 1)
            pid = pid.strip()
            p = {'cards': [], 'links': []}
            p['q'] = re.search(r'\*\*Essay-style question:\*\* (.+)', body).group(1).strip()
            p['tags'] = [x.strip() for x in re.search(r'\*\*Ideas and values:\*\* (.+)', body).group(1).split(',')]
            for m in re.finditer(r'^- \*\*([A-Za-z-]+): (.+?)\*\* (.+)$', body, flags=re.M):
                lens, title, text = m.groups()
                assert lens in LENSES, (pid, lens)
                title = title.rstrip('.').replace('?.', '?')
                p['cards'].append((lens, title, text.strip()))
            p['move'] = re.search(r'\*\*Perceptive move:\*\* (.+)', body).group(1).strip()
            for m in re.finditer(r'([^,`]+?) \(`([^`]+)/`\)', re.search(r'\*\*Connect to:\*\* (.+)', body).group(1)):
                label, lid = m.group(1).strip(), m.group(2)
                if lid.startswith('path') and not label.startswith('Path'):
                    label = 'Path ' + label
                p['links'].append((label, lid))
            pages[pid] = p
    return pages

CSS = """<style id="l9css">
.l9{margin:56px 0 8px;padding:30px 28px 26px;border:2px solid var(--ink);border-radius:16px;background:var(--panel)}
.l9 h2{margin:4px 0 10px}
.l9 .l9q{font-size:1.15em;line-height:1.45;margin:0 0 14px;font-weight:bold}
.l9 .l9tags{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px;padding:0;list-style:none}
.l9 .l9tags li{border:1px solid var(--line);background:var(--tint);border-radius:999px;padding:4px 12px;font-size:.92em}
.l9 .l9cards{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(290px,1fr))}
.l9 .l9c{border:1px solid var(--line);border-left:8px solid var(--lc);border-radius:12px;padding:16px 18px;background:var(--bg)}
.l9 .l9c h3{margin:8px 0 6px;font-size:1.1em}
.l9 .l9c p{margin:0;line-height:1.55}
.l9 .chip{display:inline-block;background:var(--lc);color:#fff;border-radius:999px;padding:3px 12px;font:bold 14px/1.4 Arial,sans-serif;letter-spacing:.03em}
.l9 .ae{--lc:#a8501c}.l9 .so{--lc:#1f6b63}.l9 .re{--lc:#5d4290}.l9 .po{--lc:#9b2d2d}.l9 .ph{--lc:#2a5687}
.l9 .l9move{margin:22px 0 0;padding:16px 18px;border-radius:12px;background:var(--tint);border:1px dashed var(--clay)}
.l9 .l9move b.k{color:var(--clay)}
.l9 .l9links{margin:18px 0 0;display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.l9 .l9links a{border:2px solid var(--ink);border-radius:999px;padding:6px 14px;text-decoration:none;color:var(--ink);font-size:.95em}
.l9 .l9links a:hover,.l9 .l9links a:focus{background:var(--clay);color:#fff;border-color:var(--clay)}
.l9 .l9note{margin:16px 0 0;font-size:.9em;color:var(--mute)}
</style>"""

def box(pid, p):
    cards = ''.join(
        f'<div class="l9c {SLUG[l]}"><span class="chip">{l}</span><h3>{inline(t)}</h3><p>{inline(x)}</p></div>'
        for l, t, x in p['cards'])
    tags = ''.join(f'<li>{inline(t)}</li>' for t in p['tags'])
    links = ''.join(f'<a href="../{lid}/index.html">{inline(lab)}</a>' for lab, lid in p['links'])
    return (f'<!-- 91397 lens: start -->\n<section id="lens91397" class="l9" aria-labelledby="l9h">'
            f'<p class="eyebrow">AS 91397 · Ideologies lens</p>'
            f'<h2 id="l9h">Ideas and values on this page</h2>'
            f'<p class="l9q">{inline(p["q"])}</p>'
            f'<ul class="l9tags" aria-label="Ideas and values">{tags}</ul>'
            f'<div class="l9cards">{cards}</div>'
            f'<div class="l9move"><b class="k">Perceptive move:</b> {inline(p["move"])}</div>'
            f'<div class="l9links"><b>Connect to:</b>{links}</div>'
            f'<p class="l9note">Lenses and the standard are explained on the <a href="../index.html#ideologies">Stupid Pots home page</a>.</p>'
            f'</section>\n<!-- 91397 lens: end -->\n')

def insert_point(s):
    for k in ['id="work"', 'id="writing"', 'id="scholar"']:
        i = s.find(k)
        if i >= 0:
            return s.rfind('<', 0, i), k.split('"')[1]
    i = s.find('class="foot"')
    if i >= 0:
        return s.rfind('<', 0, i), None
    return s.find('</main>'), None

def build_page(pid, p):
    path = f'{ROOT}/{pid}/index.html'
    s = open(path, encoding='utf-8').read()
    # idempotent: remove any earlier insert
    s = re.sub(r'<!-- 91397 lens: start -->.*?<!-- 91397 lens: end -->\n', '', s, flags=re.S)
    s = s.replace(CSS, '')
    s = s.replace('<a href="#lens91397">91397 lens</a>', '')
    before = {k: s.count(k) for k in ['<ol class="opts"', 'lms.js?v=9', 'class="bt"', 'class="foot"']}
    at, anchor = insert_point(s)
    s = s[:at] + box(pid, p) + s[at:]
    # nav link: just before the writing / scholar link, else at the end
    nav = re.search(r'<nav class="secnav".*?</nav>', s, re.S)
    n = nav.group(0)
    link = '<a href="#lens91397">91397 lens</a>'
    if anchor and f'href="#{anchor}"' in n:
        j = n.find(f'<a href="#{anchor}"')
        n2 = n[:j] + link + n[j:]
    else:
        j = n.rfind('</div></nav>')
        n2 = n[:j] + link + n[j:]
    s = s[:nav.start()] + n2 + s[nav.end():]
    # css into head
    h = s.find('</head>')
    s = s[:h] + CSS + s[h:]
    after = {k: s.count(k) for k in before}
    assert before == after, (pid, before, after)
    open(path, 'w', encoding='utf-8').write(s)
    return anchor

if __name__ == '__main__':
    pages = parse()
    ids = [d for d in sorted(os.listdir(ROOT)) if re.match(r'^(\d-\d|path\d-\d)$', d)]
    missing = [d for d in ids if d not in pages]
    print('pages parsed', len(pages), 'missing', missing)
    bad = [(d, l) for d, p in pages.items() for _, l in p['links'] if l not in ids]
    print('bad links', bad)
    for d in ids:
        if d in pages:
            a = build_page(d, pages[d])
            print(d, len(pages[d]['cards']), 'cards, before', a or 'foot')
    json.dump({d: {'q': p['q'], 'lenses': sorted({c[0] for c in p['cards']})} for d, p in pages.items()},
              open(os.devnull, 'w'), indent=1)
