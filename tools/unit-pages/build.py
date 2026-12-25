#!/usr/bin/env python3
"""Build a unit's booklet pages from its pages.txt.

    python3 tools/unit-pages/build.py units/y11-rr

Writes <unit>/index.html (the unit home: every section as a node) and <unit>/<n>/index.html (one page per booklet
section). The look and the behaviour (answer boxes, activities, sending answers, the class tracker) live in
units/unit-pages.css and units/unit-pages.js, shared by every unit. See units/y11-rr/pages.txt for the format.
A unit with a practice.txt (see units/y11-rr/practice.txt) also gets a practice quiz on each page, and a model answer and
tick-list for its short questions: both go into <unit>/<n>/practice.json, which unit-pages.js reads.
A unit with a quizzes.txt (see units/y11-rr/quizzes.txt) gets topic quizzes, the way up its badge ladder: <unit>/quizzes.json.
"""
import hashlib, html, json, random, re, subprocess, sys, unicodedata
from pathlib import Path
from urllib.parse import quote

V = 18  # bump to refresh unit-pages.css / unit-pages.js in browsers
EV = 4   # bump to refresh units/end-of-unit.js and .css (the End of unit page)
JV = 5   # bump to refresh jar/jar.js and .css (Ask the Thing in the Jar; also in year.js)
MINIGAMES = False  # the @minigame buttons on section pages. Off since 23 Dec 2026, when the games moved to the Games page (games/); True and a rebuild brings them back
GV = 21  # bump to refresh a unit's game.js (units/<id>/game.js, if the unit has one)
NV = 4   # bump to refresh units/my-notes.js and .css (the My notes box; also in stupid-pots/lms.js)
BV = 4   # bump to refresh units/badge-game.js, the shared part of the badge systems (also in y11/, y12/, y13/ and certificates/index.html)
MV = 4   # bump to refresh units/map-pops.js and units/<id>/map-pops.js (the pop-ups on map pictures, see map-pops.py)
LV = 2   # bump to refresh units/look.js and .css (depth studies: photos with features to press; only on pages that have them)
QV = 3   # bump to refresh units/topic-quiz.js (also in y11/, y12/, y13/ and certificates/index.html, y11-rs/dignitas and y11-ss/mother)


def esc(s):
    return html.escape(s, quote=True)


def inline(s):
    """Escape, then _word_ -> italics."""
    return re.sub(r'(?<![\w])_([^_]+)_(?![\w])', r'<i>\1</i>', esc(s))


def plain(s):
    return re.sub(r'(?<![\w])_([^_]+)_(?![\w])', r'\1', s)


def slug(n):
    """Folder and page-id name for a section number: '3' -> '3', '1.1' -> '1-1', 'G1.1' -> 'g1-1'."""
    return n.lower().replace('.', '-')


def num(n):
    """Section number as a label: '3' -> '3.', but '1.1' stays '1.1' (no double full stop)."""
    return esc(n) + ('' if '.' in n else '.')


def split2(s, sep=';;'):
    return [x.strip() for x in s.split(sep) if x.strip()]


def parse(text):
    unit, sections, cur, part, sub = {}, [], None, None, None
    unit['booklets'] = []
    unit['assessment'] = []
    target = None
    for raw in text.splitlines():
        line = raw.rstrip()
        if not line.strip() or line.startswith('#') and not line.startswith('##'):
            continue
        if line.startswith('@unit '):
            f = [x.strip() for x in line[6:].split('|')]
            unit.update(id=f[0], name=f[1], year=f[2], standard=f[3], back=f[4])
            continue
        if line.startswith('@cover '):
            f = [x.strip() for x in line[7:].split('|')]
            unit['cover'] = (f[0], f[1] if len(f) > 1 else ''); continue
        if line.startswith('@glossary '):
            unit.setdefault('glossary', []).extend(split2(line[10:])); continue
        if line.startswith(('@key ', '@key-check ', '@key-skip ')):
            unit.setdefault('keylines', []).append(line); continue
        if line.startswith('@minigame '):  # section | address, from the unit folder | name | one line about it
            f = [x.strip() for x in line[10:].split('|')]
            if MINIGAMES:
                unit.setdefault('minigames', {})[f[0]] = f[1:]
            continue
        if line.strip() == '@endpage':  # an End of unit page (reflection + unit review) in the folder end/
            unit['endpage'] = True; continue
        if line.strip() == '@notes':  # the My notes box at the side of every page (units/my-notes.js)
            unit['notes'] = True; continue
        if line.startswith('@jar'):  # Ask the Thing in the Jar (jar/): questions to suggest, split by ;;
            unit['jar'] = split2(line[4:]); continue
        if line.startswith('@tree '):  # section | tree/person in trees/trees.txt | one line about it: a way to the family trees, at the top of that section
            f = [x.strip() for x in line[6:].split('|')]
            unit.setdefault('trees', {})[f[0]] = f[1:]; continue
        if line.startswith('@same '):  # words that mean the same thing, for the jar (shared ones: units/same-words.txt)
            unit.setdefault('same', []).append(line[6:]); continue
        if line.startswith('@endpart '):  # name | first-last section: rate parts instead of sections (units with many sections)
            f = [x.strip() for x in line[9:].split('|')]
            unit.setdefault('endparts', []).append((f[0], f[1])); continue
        if line.startswith('@button '):
            unit['button'] = line[8:].strip(); continue
        if line.startswith('@intro '):
            unit['intro'] = line[7:].strip(); continue
        if line.startswith('@booklet '):
            f = [x.strip() for x in line[9:].split('|')]
            a, b = f[2].split('-')  # first and last section numbers in this booklet (or half of one)
            unit['booklets'].append({'name': f[0], 'about': f[1], 'from': a.strip(), 'to': b.strip()}); continue
        if line.startswith('@assessment'):
            unit['assess_label'] = line[11:].strip() or 'Your assessment'
            target = unit['assessment']; continue
        if line.startswith('=== '):
            f = [x.strip() for x in line[4:].split('|')]
            cur = {'n': f[0], 'slug': slug(f[0]), 'title': f[1], 'tag': f[2], 'booklet': f[3], 'pages': f[4], 'parts': [], 'focus': None}
            sections.append(cur)
            part = {'title': None, 'pages': None, 'items': []}
            cur['parts'].append(part)
            sub = None; target = None
            continue
        kw, _, rest = line.partition(' ')
        rest = rest.strip()
        if target is not None and cur is None:
            target.append((kw, rest)); continue
        if kw == '==':
            f = [x.strip() for x in rest.split('|')]
            if part['items'] or part['title']:
                part = {'title': None, 'pages': None, 'items': []}
                cur['parts'].append(part)
            part['title'], part['pages'] = f[0], (f[1] if len(f) > 1 else None)
            sub = None
        elif kw == '##':
            f = [x.strip() for x in rest.split('|')]
            sub = {'title': f[0], 'pages': f[1] if len(f) > 1 else '', 'items': []}
            part['items'].append(('sub', sub))
        elif kw in ('recall', 'sum'):
            part['items'].append((kw, rest)); sub = None
        elif kw == 'focus':
            f = [x.strip() for x in rest.split('|')]
            cur['focus'] = (f[0], split2(f[1]))
        else:
            if sub is None:
                raise SystemExit('Line outside a ## subsection: ' + line)
            sub['items'].append((kw, rest))
    return unit, sections


def part_ids(section):
    """Part title -> its anchor on the page. A second part with the same title is 'Title #2', a third 'Title #3'."""
    ids, seen = {}, {}
    for i, it in enumerate(it for part in section['parts'] for k, it in part['items'] if k == 'sub'):
        t = plain(it['title'])
        seen[t] = seen.get(t, 0) + 1
        ids[t if seen[t] == 1 else f'{t} #{seen[t]}'] = f's{i + 1}'
    return ids


def quiz_item(rest, ids, where):
    """question | right | wrong ;; wrong | why | part title"""
    f = [x.strip() for x in rest.split(' | ')]
    if len(f) != 5 or plain(f[4]) not in ids or not split2(f[2]):
        raise SystemExit(f'{where}: quiz line needs question | right | wrong ;; wrong | why | part title: ' + rest)
    return {'q': inline(f[0]), 'a': [inline(x) for x in [f[1]] + split2(f[2])], 'w': inline(f[3]), 's': ids[plain(f[4])], 't': re.sub(r' #\d+$', '', plain(f[4]))}


def quizzes(folder, sections, extra):
    """quizzes.txt -> the topic quizzes, in order: [{name, secs, qs}]. A topic's questions are its sections' practice quiz questions plus the
    extra ones written here (x: 1). A question's id comes from its words, so results already saved still match after others are added.
    Stops unless the topics cover every section once, in order, with at least 10 questions each."""
    path = folder / 'quizzes.txt'
    if not path.exists():
        return []
    ns, topics, at, more, cur, final = [s['n'] for s in sections], [], 0, {}, None, None
    for line in path.read_text(encoding='utf-8').splitlines():
        kw, _, rest = line.partition(' ')
        rest = rest.strip()
        if not line.strip() or line.startswith('#'):
            continue
        if kw == '@topic':
            name, span = [x.strip() for x in rest.split('|')]
            a, _, b = span.partition(' to ')
            lo, hi = ns.index(a), ns.index(b or a)
            if lo != at or hi < lo:
                raise SystemExit(f'quizzes.txt: {name}: the topics must cover every section once, in order')
            at = hi + 1
            topics.append((name, sections[lo:hi + 1]))
        elif kw == '@final':
            final = rest
        elif kw == '===':
            cur, ids = more.setdefault(rest, []), part_ids(sections[ns.index(rest)])
        elif kw == 'quiz':
            cur.append(dict(quiz_item(rest, ids, 'quizzes.txt'), x=1))
        else:
            raise SystemExit('quizzes.txt: unknown line ' + line)
    if at != len(sections):
        raise SystemExit('quizzes.txt: the last sections are in no topic')
    out, seen = [], set()
    for name, ss in topics:
        qs = []
        for s in ss:
            for q in extra.get(s['n'], {}).get('quiz', []) + more.get(s['n'], []):
                i = hashlib.md5((q['q'] + '|' + q['a'][0]).encode()).hexdigest()[:8]
                if i in seen:  # two sections may ask the same thing: once is enough
                    continue
                seen.add(i)
                qs.append(dict({k: v for k, v in q.items() if k not in ('n', 'w')}, id=i, p=s['slug']))
        if len(qs) < 10:
            raise SystemExit(f'quizzes.txt: {name} has only {len(qs)} questions')
        out.append({'name': name, 'secs': [{'n': s['n'], 'slug': s['slug']} for s in ss], 'qs': qs})
    if final:
        out.append({'name': final, 'secs': [], 'qs': [], 'final': True})
    return out


def rank_names(folder, topics):
    """The rank each topic quiz earns, in order, read from the unit's game.js: its ranks list (y11-rs has RANKS and y11-ss RANK instead)."""
    js, text = (folder / 'game.js').read_text(encoding='utf-8'), r"'((?:[^'\\]|\\.)*)'"
    shared, spartan = re.search(r'\branks: \[(.*?)\n\s*\],', js, re.S), re.search(r'const RANK = \[(.*?)\];', js)
    if shared:
        out = re.findall(r'^\s*\[' + text, shared[1], re.M)[1:]
    elif spartan:
        out = re.findall(text, spartan[1])
    else:
        out = [f'{a} ({b})' for a, b in re.findall(r"\{ id: '\w+', name: '([^']+)', en: '([^']+)', sym", js)[1:]]
    if len(out) != len(topics):
        raise SystemExit(f'{folder}: {len(topics)} topic quizzes but {len(out)} ranks to earn in game.js')
    return [x.replace("\\'", "'") for x in out]


def topic_end(unit, s):
    """Which topic quiz (0, 1, 2...) comes at the end of this section, or None."""
    return next((i for i, t in enumerate(unit.get('topics') or []) if t['secs'] and t['secs'][-1]['slug'] == s['slug']), None)


def topic_box(unit, s):
    """At the foot of the last section of a topic: the way to its quiz, the kind that counts for a rank."""
    T, k = unit.get('topics') or [], topic_end(unit, s)
    if k is None:
        return ''
    ranks = unit['ranks']
    more = f' Then there is one more rank quiz, the final one: {esc(T[-1]["name"])}. It makes you <b>{esc(ranks[-1])}</b>.' if T[-1].get('final') and k == len(T) - 2 else ''
    return (f'<section class="focus" id="topicquiz"><p class="ak"><span class="qtag">★ Rank quiz</span> {k + 1} of {len(T)}</p><h3>{esc(T[k]["name"])}</h3>'
            f'<p>You have reached the end of this topic. This quiz counts: get 8 out of 10 to pass and become <b>{esc(ranks[k])}</b>.{more}</p>'
            f'<p><a class="btn alt" href="../{unit["gamepage"]}/">Go to the rank quiz</a></p></section>')


def practice(folder, sections):
    """practice.txt -> {section number: {'quiz': [...], 'models': [...]}}. Items are numbered through the unit (M1, M2... and
    Q1, Q2...) so a teacher can say which one to change. A '?+' item was added later: it is numbered after all the '?' ones, so
    the numbers a teacher already knows don't move. Stops if a question or a part's title isn't on the page."""
    path = folder / 'practice.txt'
    if not path.exists():
        return {}
    secs = {s['n']: s for s in sections}
    out, cur, item, m, q = {}, None, None, 0, 0
    lines = path.read_text(encoding='utf-8').splitlines()
    added = sum(line.startswith('? ') for line in lines)
    for line in lines:
        if not line.strip() or line.startswith('#'):
            continue
        kw, _, rest = line.partition(' ')
        rest = rest.strip()
        if kw == '===':
            cur = out[rest] = {'quiz': [], 'models': []}
            subs = [it for part in secs[rest]['parts'] for k, it in part['items'] if k == 'sub']
            # short question -> the name its answer is saved under (Page.saved_as). A question asked again further down is 'Question #2'.
            page, asked, times = Page(secs[rest]), {}, {}
            for it in subs:
                page.where = plain(it['title'])
                for k, r in it['items']:
                    if k == 'q':
                        t = plain(r)
                        times[t] = times.get(t, 0) + 1
                        asked[t if times[t] == 1 else f'{t} #{times[t]}'] = page.saved_as(t)
            ids = part_ids(secs[rest])
        elif kw in ('?', '?+'):
            if plain(rest) not in asked:
                raise SystemExit('practice.txt: not a short question on this page (or answered twice): ' + rest)
            if kw == '?':
                m += 1
            else:
                added += 1
            item = {'n': m if kw == '?' else added, 'q': asked.pop(plain(rest))}
            cur['models'].append(item)
        elif kw == '=':
            item['m'] = inline(rest)
        elif kw == '+':
            item['c'] = [inline(x) for x in split2(rest)]
        elif kw == 'quiz':
            q += 1
            cur['quiz'].append(dict({'n': q}, **quiz_item(rest, ids, 'practice.txt')))
        else:
            raise SystemExit('practice.txt: unknown line ' + line)
    for n, x in out.items():
        for i in x['models']:
            if not i.get('m') or not i.get('c'):
                raise SystemExit('practice.txt: model answer or tick-list missing: ' + i['q'])
    return out


def shuffled(xs, seed):
    r = random.Random(seed)
    idx = list(range(len(xs)))
    for _ in range(20):
        r.shuffle(idx)
        if idx != sorted(idx) or len(xs) < 2:
            break
    return idx


def fold(s):
    """Lower case without accents, one letter for one letter, so places in the folded text are places in the real text."""
    return ''.join(unicodedata.normalize('NFD', c)[0] for c in s).lower()


ENGLISH = {'time', 'ate', 'goes', 'bie'}  # Greek words that look like English ones without their accents: timē, atē, goēs, biē


def key_words(unit):
    """The unit's key words: its own @key lines, then its @glossary, then the shared units/key-words.txt, then the writers in units/who-is-who.txt.
    The first meaning given for a word wins. Returns [(forms, meaning, 'who' for a writer)] and the forms that only count when no other word follows them."""
    read = lambda f: [x for x in (Path(__file__).resolve().parents[2] / 'units' / f).read_text(encoding='utf-8').splitlines() if x.startswith('@key')]
    lines = unit.get('keylines', []) + ['@gloss ' + g for g in unit.get('glossary', [])] + read('key-words.txt')
    who = read('who-is-who.txt')
    keys, alone, have = [], set(), set()
    for i, line in enumerate(lines + who):
        kw, _, rest = line.partition(' ')
        forms, _, meaning = rest.partition(' = ')
        forms = [x.strip() for x in re.split(r' / |, ' if kw == '@gloss' else ' / ', forms)]
        alone |= {x[:-1] for x in forms if x.endswith('$')}
        forms = [x.rstrip('$') for x in forms]
        own = [f for f in forms if fold(f) not in have]
        if kw != '@key-skip' and len(own) < len(forms) and kw == '@key':
            raise SystemExit('Key word listed twice: ' + line)
        have |= {fold(f) for f in forms}
        if i >= len(lines):  # a writer keeps the names that nobody else in this unit has (Seneca the Younger, but not Seneca)
            if own:
                keys.append((own, meaning.strip(), 'who'))
        elif kw != '@key-skip' and own == forms:
            keys.append((forms, meaning.strip(), ''))
    return keys, alone


class Keys:
    """mark() highlights the first mention of each key word in a part of the page (a writer: once a page, and never in the unit about them);
    the meaning floats up when the reader points at it (unit-pages.js)."""
    def __init__(self, keys=(), alone=(), name=''):
        self.keys, self.alone = keys, {fold(x) for x in alone}
        self.who = {i for i, k in enumerate(keys) if k[2] == 'who'}
        self.about = {i for i in self.who if any(re.search(r'\b' + re.escape(fold(f)) + r'\b', fold(name)) for f in keys[i][0])}
        self.find, self.accent = {}, set()
        for i, (forms, _, _) in enumerate(keys):
            for f in forms:
                self.find[fold(f)] = (i, f[0].isupper())
                if fold(f) in ENGLISH and not f.isascii():
                    self.accent.add(fold(f))
                    continue
                if not re.search(r'(s|x|z|ch|sh|y|i|ai|oi)$', fold(f)) and ' = ' not in f:  # an ordinary plural
                    self.find.setdefault(fold(f) + 's', (i, f[0].isupper()))
        alts = sorted(self.find, key=len, reverse=True)
        self.rx = re.compile(r'(?<![\w-])(?:' + '|'.join(re.escape(f) for f in alts) + r')(?![\w-])') if alts else None
        self.used = set()  # every key word found somewhere in the unit
        self.page()

    def page(self):
        self.seen = set(self.about)

    def start(self):
        self.seen &= self.who

    def mark(self, htm):
        if not self.rx:
            return htm

        def text(x):
            x, out, at = html.unescape(x), [], 0
            for m in self.rx.finditer(fold(x)):
                i, proper = self.find[m.group(0)]
                w, before = x[m.start():m.end()], x[:m.start()]
                if proper and not w[0].isupper():
                    continue
                # A capital on an ordinary word counts only at the start of a sentence (not the "Sacred" of Sacred Way).
                if not proper and w[0].isupper() and before.strip() and not re.search(r'[.!?:;·“‘"(]\s*$', before):
                    continue
                if m.group(0) in self.accent and w.isascii():
                    continue
                if m.group(0) in self.alone and re.match(r'\s+\w|$', x[m.end():]):
                    continue
                self.used.add(i)
                if i in self.seen:
                    continue
                self.seen.add(i)
                out.append(esc(x[at:m.start()]) + f'<span class="kw" data-w="{esc(self.keys[i][0][0])}" data-m="{esc(self.keys[i][1])}">{esc(w)}</span>')
                at = m.end()
            return ''.join(out) + esc(x[at:])
        return ''.join(x if x.startswith('<') else text(x) for x in re.split(r'(<[^>]+>)', htm))


def search_index(unit, sections, keys):
    """units/<id>/search.json: what the search box in the course menu looks through (key words, then every part's reading)."""
    parts = []
    for s in sections:
        k = 0
        for part in s['parts']:
            for kw, it in part['items']:
                if kw != 'sub':
                    continue
                k += 1
                text = []
                for w, rest in it['items']:
                    if w == 'p':
                        text.append(plain(rest))
                    elif w == '>':
                        text.append(' · '.join(x.strip() for x in plain(rest).replace(' // ', ' ').split('|', 2)))
                    elif w == 'img' and '|' in rest:
                        text.append(plain(rest.split('|', 1)[1].strip()))
                    elif w in ('study', 'lead', 'dot', 'term', 'shot'):
                        text.append(look_text(w, rest))
                    elif w == 'table':
                        text.append(re.sub(r'\s*(;;|\|\||//|·)\s*', ' · ', plain(rest)))
                parts.append({'u': f'{s["slug"]}/#s{k}', 'n': s['n'], 's': plain(s['title']), 't': plain(it['title']), 'x': unicodedata.normalize('NFC', ' '.join(text))})
    return {'name': unit['name'], 'keys': [{'w': f, 'm': m} for f, m, _ in keys], 'parts': parts}


# Works that the booklets name without their author.
WORKS = {'Argonautika': 'Apollonius of Rhodes', 'Iliad': 'Homer', 'Odyssey': 'Homer', 'Aeneid': 'Virgil', 'Georgics': 'Virgil', 'Eclogues': 'Virgil', 'Works and Days': 'Hesiod', 'Theogony': 'Hesiod',
         'Agamemnon': 'Aeschylus', 'Medea': 'Euripides', 'Bacchae': 'Euripides', 'Euthyphro': 'Plato', 'Meno': 'Plato', 'Republic': 'Plato', 'Apology': 'Plato', 'Phaedo': 'Plato', 'Symposium': 'Plato', 'Theaetetus': 'Plato',
         'Yasna': 'The Avesta', 'Vendidad': 'The Avesta', 'Fargard': 'The Avesta', 'Digest': 'The Digest of Roman law', 'Elder Edda': 'The Elder Edda', 'Homeric Hymn': 'Homeric Hymn'}

# Writers and texts that are not in units/who-is-who.txt, only named when quoted.
MORE = {'Vitruvius': 'Vitruvius', 'Pausanias': 'Pausanias', 'Servius': 'Servius', 'Hippocratic author': 'A Hippocratic author', 'Res Gestae': 'Augustus', 'Twelve Tables': 'The Twelve Tables', 'Aulus Gellius': 'Aulus Gellius',
        'Cornelius Nepos': 'Cornelius Nepos', 'Achievements of the Divine Augustus': 'Augustus', 'Propertius': 'Propertius', 'Aelius Donatus': 'Aelius Donatus', 'Dante': 'Dante', 'Mark': 'The Gospel of Mark', 'Oxyrhynchus Papyrus': 'Oxyrhynchus Papyrus'}


def ancient(head, cite, who, about=''):
    """Who wrote a source, for "give me a quote": '' = not ancient (a modern scholar, a film script); '?' = ancient, with no author named.
    who = {a writer's name as it may be written: the name to show}."""
    who = {**who, **MORE}
    first = lambda t, names: min(((m.start(), -len(n), names[n]) for n in names for m in [re.search(r'\b' + re.escape(n) + r'\b', t)] if m), default=(0, 0, ''))[2]
    label = re.match(r'(Source|Primary|Text|Document|Proem|Extract)\b', head)
    text = re.sub(r'\(?\btr(?:ans)?\..*', '', cite)
    if re.match(r'(Scholar|Scene|Script)\b', head) or re.search(r'\(20\d\d\), |\bInterview\b|discussed by', cite) or re.search(r'\((?:c\. )?1\d\d\d(?:[–-]\d+)?[);]|Nietzsche', text) and 'Dante' not in cite:
        return ''
    if not label and not first(head, who) and (not cite or re.search(r'\bpp?\. ?\d|\bch\. ?\d|\((?:rev|\w+ )?.*(?:19|20)\d\d\)|\b(?:19|20)\d\d\b|\bnotes\b|\breview\b|summari|quoted by|quoted in|retold|^[Oo]n |^“', text)):
        return ''
    if label and re.search(r'from your booklet|\bmodern\b', cite, re.I):
        return ''
    if not label and head in who:
        return who[head]
    return first(text, who) or first(head, who) or first(text, WORKS) or about or ('?' if label else '')


def jar_index(unit, sections, keys):
    """units/<id>/jar.json: what the Thing in the Jar looks through (jar/jar.js), paragraph by paragraph: the reading ('p'),
    the sources ('s') and the tables ('t'). Questions, activities and model answers are left out, so nobody can skip the questions."""
    root, parts = Path(__file__).resolve().parents[2] / 'units', []
    who = {f: k[0][0] for k in keys if k[2] == 'who' for f in k[0]}
    about = {'y13-id-ovid': 'Ovid', 'y11-rr': '?'}.get(unit['id'], '')   # Ovid's sources give only the book and the lines; Roman Religion's have titles for headings
    for s in sections:
        k = 0
        for part in s['parts']:
            for kw, it in part['items']:
                if kw != 'sub':
                    continue
                k += 1
                ps = []
                if re.match(r'(Retrieve\b|What this (booklet|section) builds|Response question|Pause and check|Check your|Use the |Think about|Ways of knowing|Spot the|Lesson questions|(Spray|Bridge|Flow|Sets|Double|Matrix|Tree|Input).* · )', plain(it['title'])):
                    continue  # tasks, with nothing to read
                for w, rest in it['items']:
                    if w == 'p':
                        if re.fullmatch(r'([^.!?]*\?\s*)+', plain(rest)):
                            continue  # only questions
                        if re.match(r'In your book:|(Apply|Test each|Rank|Weigh|Draw|Label|Explain|Describe|Read|(\w+: )?[Rr]eread|Place|Choose|Write|Fill in|Use|Look (at|back)|Compare|List|Match|Number|Sort|Complete|Add|Think|Discuss|Find|Pick|Decide|Go back|Turn to|Now \w+ (it|your))\b', plain(rest)) and len(rest) < 260:
                            continue  # something to do
                        ps.append(['p', plain(rest)])
                    elif w == '>':
                        f = [x.strip() for x in plain(rest).replace(' // ', ' ').split('|', 2)]
                        by = ancient(f[0], f[1], who, about) if len(f) == 3 else ''
                        ps.append(['s', f[2], f[0], f[1]] + ([by] if by else []) if len(f) == 3 else ['s', ' '.join(f)])
                    elif w in ('dot', 'term', 'shot'):
                        ps.append(['p', look_text(w, rest)])
                    elif w == 'table':
                        rows = [re.sub(r'(\s*(;;|//|·)\s*([–—?]\s*(?=;;|//|·|$))*)+', ' · ', plain(r)).strip(' ·') for r in rest.split('||')[1:]]
                        ps += [['t', r] for r in rows if ' · ' in r and not r.endswith('1 2 3 4 5')]  # not the rows a student fills in
                parts.append({'u': f'{s["slug"]}/#s{k}', 'n': s['n'], 's': plain(s['title']), 't': re.sub(r'^\([ivx]+\)\s*', '', plain(it['title'])),
                              'p': [[unicodedata.normalize('NFC', x) for x in p] for p in ps]})
    split = lambda g: [x.strip() for x in g.split(' / ')]
    same = lambda g: [split(x) for x in g.split(' > ')] if ' > ' in g else split(g)  # a > b / c: a also finds b and c, but not the other way round
    shared = [ln for ln in (root / 'same-words.txt').read_text(encoding='utf-8').splitlines() if ln.strip() and not ln.startswith('#')]
    return {'name': unit['name'], 'year': unit['year'], 'ask': unit['jar'], 'keys': [{'w': f, 'm': m, **({'who': 1} if w else {})} for f, m, w in keys],
            'same': [same(g) for g in shared + unit.get('same', [])], 'parts': parts}


def jar_units():
    """units/jar-units.json: every unit with a jar.json, in the order of the course menus, with the questions she suggests."""
    root = Path(__file__).resolve().parents[2] / 'units'
    order = [m['id'] for y, ms in json.loads((root / 'menus.json').read_text(encoding='utf-8')).items() if y != 'about' for m in ms]
    rank = lambda i: next((k for k, o in enumerate(order) if i == o or i.startswith(o + '-')), 99)
    jars = {p.parent.name: json.loads(p.read_text(encoding='utf-8')) for p in root.glob('*/jar.json')}
    (root / 'jar-units.json').write_text(json.dumps([{'id': i, 'name': jars[i]['name'], 'year': jars[i]['year'], 'ask': jars[i]['ask']} for i in sorted(jars, key=lambda i: (rank(i), i))],
                                                    ensure_ascii=False, indent=1) + '\n', encoding='utf-8')


def pic(rest, prefix):
    """img <file in the unit's img/ folder> | caption  ->  the booklet's picture, where it sits in the booklet.
    img commons:<file name> | caption  ->  the same, shown straight from Wikimedia Commons, with a link to the file's page there
    (who took it, and the licence). If it can't load, the picture goes and the link stays."""
    f = [x.strip() for x in rest.split('|', 1)]
    cap = f[1] if len(f) > 1 else ''
    if f[0].startswith('commons:'):
        name = quote(f[0][8:].strip().replace(' ', '_'), safe="_-.,()'")
        page = 'https://commons.wikimedia.org/wiki/File:' + name
        return (f'<figure class="pic"><a href="{esc(page)}" target="_blank" rel="noopener"><img src="{esc(page.replace("File:", "Special:FilePath/"))}?width=960" alt="{esc(plain(cap))}" loading="lazy" onerror="this.remove()"></a>'
                + f'<figcaption>{inline(cap)} <a href="{esc(page)}" target="_blank" rel="noopener">Photo: Wikimedia Commons (who took it, and the licence)</a></figcaption></figure>')
    return (f'<figure class="pic"><img src="{prefix}img/{esc(f[0])}" alt="{esc(plain(cap))}">'
            + (f'<figcaption>{inline(cap)}</figcaption>' if cap else '') + '</figure>')


def commons(name, width, original=False):
    """Address of a Wikimedia Commons picture, straight from its image server (only the widths it keeps ready: 250, 330, 500, 960, 1280, 1920)."""
    name = name.replace(' ', '_')
    md, q = hashlib.md5(name.encode()).hexdigest(), quote(name, safe="_-.,()'")
    path = f'{md[0]}/{md[:2]}/{q}'
    if original:
        return 'https://upload.wikimedia.org/wikipedia/commons/' + path
    short = 'thumbnail.jpg' if len(name.encode()) > 160 else q
    thumb = f'lossy-page1-{width}px-{q}.jpg' if name.endswith('.tif') else f'{width}px-{short}'
    return f'https://upload.wikimedia.org/wikipedia/commons/thumb/{path}/{thumb}'


def credit(name, who, licence):
    page = 'https://commons.wikimedia.org/wiki/File:' + quote(name.replace(' ', '_'), safe="_-.,()'")
    return f'<a class="lk-cr" href="{esc(page)}" target="_blank" rel="noopener">{"Photo: " if who != "unknown" else ""}{esc(who if who != "unknown" else "Photographer not named")}, {esc(licence)}</a>'


LOOK = ('study', 'lead', 'dot', 'term')


def study(items):
    """A depth study of one work (units/look.js), from the lines that follow each other:
    study <title> | <big question> | <fact> : <about it> ;; ...            (optional; starts a new study)
    lead <Commons file> | who | licence | caption | width x height | letters or nothing | <name of the view>
    dot <x%> <y%> | <feature> | <what it shows and why>                    a numbered feature on the view above it
    term A, T or I | <word> | <view number> | <x% y% w% h%> | <text>       art, technique or ideology: lights up that part of the view"""
    d, top = {'title': '', 'views': [], 'terms': []}, ''
    for kw, rest in items:
        f = [x.strip() for x in rest.split('|')]
        if kw == 'study':
            d['title'] = inline(f[0])
            facts = ''.join(f'<li><b>{inline(x.partition(" : ")[0])}</b>{inline(x.partition(" : ")[2])}</li>' for x in split2(f[2])) if len(f) > 2 else ''
            top = f'<div class="dx-top"><h4>{inline(f[0])}</h4><p class="bq"><b>Big question</b>{inline(f[1])}</p>' + (f'<ul class="dx-facts">{facts}</ul>' if facts else '') + '</div>'
        elif kw == 'lead':
            small, name = f[0].endswith('*'), f[0].rstrip('*')
            w, h = (int(x) for x in f[4].split('x'))
            d['views'].append({'src': commons(name, 960, small), 'w': w, 'h': h, 'cap': inline(f[3]), 'credit': credit(name, f[1], f[2]), 'dots': [],
                               **({} if small or w < 1920 else {'big': commons(name, 1920)}), **({'letters': 1} if 'letters' in f[5:6] else {}), **({'tab': inline(f[6])} if len(f) > 6 else {})})
        elif kw == 'dot':
            x, y = f[0].split()
            d['views'][-1]['dots'].append({'x': float(x), 'y': float(y), 'name': inline(f[1]), 'text': inline(' | '.join(f[2:]))})
        else:
            x, y, w, h = (float(n) for n in f[3].split())
            if f[0] not in ('A', 'T', 'I') or x + w > 100.5 or y + h > 100.5:
                raise SystemExit('term line: ' + rest)
            d['terms'].append({'k': f[0], 'name': inline(f[1]), 'v': int(f[2]) - 1, 'x': x, 'y': y, 'w': w, 'h': h, 'text': inline(' | '.join(f[4:]))})
    if any(t['v'] >= len(d['views']) for t in d['terms']):
        raise SystemExit('term line: no such view in ' + d['title'])
    data = json.dumps(d, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    return f'<div class="dx">{top}<script type="application/json">{data}</script></div>'


def shot(rest):
    """shot <Commons file> | who | licence | title | art | technique | ideology  ->  one photo card. A * after the file name = a small original; = is a long strip."""
    name, who, licence, title, art, tech, idea = [x.strip() for x in rest.split('|', 6)]
    small, wide, name = name.endswith('*'), name.endswith('='), name.rstrip('*=')
    return (f'<figure class="shot{" wide" if wide else ""}"><button type="button" class="shot-pic" data-big="{esc(commons(name, 1280 if wide else 960, small))}" aria-label="See it bigger: {esc(plain(title))}">'
            f'<img src="{esc(commons(name, 1280 if wide else 500, small))}" alt="{esc(plain(title))}" loading="lazy"></button>'
            f'<figcaption><h4>{inline(title)}</h4><p><b class="a">Art</b> {inline(art)}</p><p><b class="t">Technique</b> {inline(tech)}</p><p><b class="i">Ideology</b> {inline(idea)}</p>{credit(name, who, licence)}</figcaption></figure>')


def look_text(w, rest):
    """The words of a lead, dot or shot line, for the search box and the jar."""
    f = [x.strip() for x in plain(rest).split('|')]
    if w == 'study':
        return f'{f[0]}: {f[1]} ' + ' · '.join(f[2:]).replace(';;', '·')
    if w == 'term':
        return f"{f[1]} ({ {'A': 'art', 'T': 'technique', 'I': 'ideology'}[f[0]] }): {f[4]}"
    return f[3] if w == 'lead' else f'{f[1]}: {f[2]}' if w == 'dot' else f'{f[3]}. {f[4]} Technique: {f[5]} Ideology: {f[6]}'


def table(rest):
    """table a ;; b || c ;; d  ->  one of the booklet's tables (first row = headings). '·' = an empty cell, ' // ' = a new line."""
    rows = [[x.strip() for x in r.split(';;')] for r in rest.split('||')]
    cell = lambda x: '' if x == '·' else '<br>'.join(inline(y) for y in x.split(' // '))
    head, body = rows[0], rows[1:]
    return ('<div class="btab"><table><thead><tr>' + ''.join(f'<th>{cell(x)}</th>' for x in head) + '</tr></thead><tbody>'
            + ''.join('<tr>' + ''.join(f'<td>{cell(x)}</td>' for x in r) + '</tr>' for r in body) + '</tbody></table></div>')


class Page:
    def __init__(self, sec, keys=None):
        self.sec, self.qn, self.an, self.maps = sec, 0, 0, 0
        self.look = False  # has 'lead' or 'shot' photos
        self.keys = keys or Keys()
        # Questions asked more than once on this page (e.g. under several artworks). Answers are saved by question text,
        # so each repeat is saved with its subsection title, which also tells the teacher which one it is.
        qs = [plain(r) for part in sec.get('parts', []) for kw, it in part['items']
              for r in ([r for k, r in it['items'] if k == 'q'] if kw == 'sub' else split2(it) if kw == 'sum' else [])]
        self.repeats, self.used, self.where = {q for q in qs if qs.count(q) > 1}, set(), ''

    def map(self, rest):
        """One of the booklet's thinking maps (tree, double spray, matrix...): the prompt only. It is done in the paper booklet."""
        f = [x.strip() for x in rest.split('|')]
        kind, name, how = f[0], f[1], f[2]
        img = f[3] if len(f) > 3 else ''
        body = (f'<img src="../img/{esc(img)}" alt="{esc(plain(name))}: {esc(plain(how))}">' if img else f'<p>{inline(how)}</p>')
        # 'Organise' = an organiser the booklet has already filled in (Argonautika): read it, nothing to fill in.
        label = ('Organiser · from your booklet' if kind.lower() == 'organise'
                 else 'Organiser · fill it in on paper, in your booklet' if kind.lower() == 'organiser'
                 else f'Thinking map · {esc(kind.title())} · fill it in on paper, in your booklet')
        if kind.lower() != 'organise':
            self.maps += 1
        return (f'<div class="tmap"><p class="ak">{label}</p>'
                + ('' if img else f'<h4>{inline(name)}</h4>') + f'{body}</div>')

    def saved_as(self, name):
        if name in self.repeats:
            name = base = f'{name} ({self.where})'
            n = 2
            while name in self.used:
                name, n = f'{base} {n}', n + 1
            self.used.add(name)
        return name

    def q(self, text, cls='qa'):
        self.qn += 1
        k = f"q{self.qn}"
        name = self.saved_as(plain(text))
        return (f'<div class="{cls}" data-k="{k}"><label for="{k}">{inline(text)}</label>'
                f'<textarea id="{k}" rows="2" data-q="{esc(name)}" placeholder="Your answer"></textarea>'
                '<div class="qs"><span class="qst">Not answered yet</span><button type="button" class="qsend">Send to my teacher</button></div></div>')

    def act(self, kind, rest):
        self.an += 1
        seed = f"{self.sec['n']}-{self.an}"
        f = [x.strip() for x in rest.split('|')]
        title, how = f[0], f[1]
        head = f'<div class="act" data-kind="{kind}"><p class="ak">Practice</p><h4>{inline(title)}</h4><p class="ah">{inline(how)}</p>'
        foot = ('<div class="arow"><button type="button" class="btn ck">Check</button>'
                '<button type="button" class="btn ghost rs">Start again</button><span class="amsg" role="status"></span></div></div>')
        if kind == 'sort':
            bins, chips = [], []
            for b, part in enumerate(f[2:]):
                name, _, items = part.partition(':')
                bins.append(name.strip())
                chips += [(b, x.strip()) for x in items.split(';') if x.strip()]
            order = shuffled(chips, seed)
            pool = ''.join(f'<button type="button" class="chip" data-b="{chips[i][0]}" aria-pressed="false">{inline(chips[i][1])}</button>' for i in order)
            bh = ''.join(f'<div class="bin" data-b="{b}" tabindex="0" role="button" aria-label="Put the chosen card in {esc(n)}"><b>{inline(n)}</b><div class="in"></div></div>' for b, n in enumerate(bins))
            return head + f'<p class="ah sm">Tap a card, then tap the box it belongs in.</p><div class="pool">{pool}</div><div class="bins">{bh}</div>' + foot
        if kind == 'order':
            steps = split2(f[2])
            order = shuffled(steps, seed)
            lis = ''.join(f'<li data-i="{i}" data-s="{k}"><span class="st">{inline(steps[i])}</span>'
                          f'<span class="mv"><button type="button" data-d="u" aria-label="Move up">▲</button><button type="button" data-d="d" aria-label="Move down">▼</button></span></li>'
                          for k, i in enumerate(order))
            return head + f'<ol class="ord">{lis}</ol>' + foot
        if kind == 'match':
            pairs = [tuple(x.strip() for x in p.split(' = ', 1)) for p in split2(f[2])]
            order = shuffled(pairs, seed)
            opts = '<option value="">Choose…</option>' + ''.join(f'<option value="{i}">{esc(plain(pairs[i][1]))}</option>' for i in order)
            rows = ''.join(f'<div class="mrow" data-i="{i}"><b>{inline(t)}</b><select aria-label="Meaning for {esc(plain(t))}">{opts}</select></div>' for i, (t, _) in enumerate(pairs))
            return head + f'<div class="match">{rows}</div>' + foot
        raise SystemExit('Unknown activity ' + kind)

    def sub(self, s, sid):
        self.where = plain(s['title'])
        self.keys.start()
        out = [f'<article class="sec" id="{sid}"><div class="sh"><h3>{inline(s["title"])}</h3>'
               + (f'<span class="bp">Booklet p. {esc(s["pages"])}</span>' if s['pages'] else '') + '</div>']
        for i, (kw, rest) in enumerate(s['items']):
            before, after = s['items'][i - 1][0] if i else '', s['items'][i + 1][0] if i + 1 < len(s['items']) else ''
            if kw in LOOK:
                self.look = True
                if kw == 'study' or before not in LOOK:  # the whole study at its first line
                    run = [(kw, rest)]
                    for k, r in s['items'][i + 1:]:
                        if k not in LOOK or k == 'study':
                            break
                        run.append((k, r))
                    out.append(study(run))
            elif kw == 'shot':
                self.look = True
                out.append(('' if before == 'shot' else '<div class="shots">') + shot(rest) + ('' if after == 'shot' else '</div>'))
            elif kw == 'p':
                out.append(f'<p>{self.keys.mark(inline(rest))}</p>')
            elif kw == 'q':
                out.append(self.q(rest))
            elif kw == '>':
                t, c, body = [x.strip() for x in rest.split('|', 2)]
                out.append(f'<figure class="src"><figcaption><b>{inline(t)}</b><span>{self.keys.mark(inline(c))}</span></figcaption><blockquote>{'<br>'.join(self.keys.mark(inline(x)) for x in body.split(' // '))}</blockquote></figure>')  # ' // ' = new line (poetry)
            elif kw in ('sort', 'order', 'match'):
                out.append(self.act(kw, rest))
            elif kw == 'map':
                out.append(self.map(rest))
            elif kw == 'img':
                out.append(pic(rest, '../'))
            elif kw == 'table':
                out.append(table(rest))
            else:
                raise SystemExit('Unknown line type ' + kw)
        out.append('</article>')
        return ''.join(out)

    def recall(self, rest):
        cards = []
        for x in split2(rest):
            q, _, a = x.partition(' = ')
            cards.append(f'<div class="rc"><p>{inline(q.strip())}</p><button type="button" class="btn ghost flip" aria-expanded="false">Show answer</button><p class="ra" hidden>{inline(a.strip())}</p></div>')
        return ('<section class="recall"><p class="ak">Recall</p><h3>Quick recall from earlier lessons</h3>'
                '<p class="ah">Answer each in your head (or on paper) in a few words, then check.</p>'
                f'<div class="rcs">{"".join(cards)}</div></section>')

    def summary(self, rest):
        self.where = 'summary'
        return ('<section class="sum"><p class="ak">Summary questions</p><h3>Capture the key points</h3>'
                '<p class="ah">A few words or a sentence for each. These are sent with your answers.</p>'
                + ''.join(self.q(x, 'qa sq') for x in split2(rest)) + '</section>')


def glossary(unit):
    """@glossary term = meaning ;; ... -> the booklet's glossary on the unit home: the full list, then matching practice in sets of 8."""
    g = unit.get('glossary')
    if not g:
        return ''
    pairs = [tuple(x.strip() for x in p.split(' = ', 1)) for p in g]
    P = Page({'n': 'glossary'})
    sets = [pairs[i:i + 8] for i in range(0, len(pairs), 8)]
    acts = ''.join(P.act('match', f'Glossary match {k + 1} of {len(sets)} | Choose the meaning of each Greek term. | ' + ' ;; '.join(f'{t} = {m}' for t, m in st))
                   for k, st in enumerate(sets))
    return ('<article class="sec" id="glossary"><div class="sh"><h3>Glossary: key Greek terms</h3></div>'
            '<p>The Greek terms used in your booklets. Practise them with the matching sets below (just for you, nothing is sent).</p>'
            '<details><summary>Show the full glossary</summary><ul>' + ''.join(f'<li><b>{inline(t)}</b>: {inline(m)}</li>' for t, m in pairs) + '</ul></details>'
            + acts + '</article>')


def node_bar(unit, sections, here):
    return '<nav class="nodes" aria-label="Booklet sections"><div class="nin">' + ''.join(
        f'<a class="node{" on" if s["n"] == here else ""}" data-i="{i}" href="../{s["slug"]}/"{" aria-current=\"page\"" if s["n"] == here else ""}>'
        f'<span class="dot">{esc(s["n"])}</span><span class="nt">{inline(s["title"])}</span></a>' for i, s in enumerate(sections)) + '</div></nav>'


def asks(s):
    """Whether a section has any questions to send. The ones without are for reading, and nothing counts them as unsent
    (their pages also have read: 1 in the unit's tasks.js: see read_flags)."""
    return any(r for part in s['parts'] for kw, it in part['items']
               for r in ([1 for k, _ in it['items'] if k == 'q'] if kw == 'sub' else split2(it) if kw == 'sum' else []))


def read_flags(unit, sections, root):
    """Stops the build if tasks.js and pages.txt disagree about which pages have no questions (read: 1)."""
    f = root / unit['id'] / 'tasks.js'
    text = (f if f.exists() else root / unit['id'].rsplit('-', 1)[0] / 'tasks.js').read_text(encoding='utf-8')
    for s in sections:
        pid = f'{unit["id"]}-{s["slug"]}'
        m = re.search(r"\{ id: ['\"]" + re.escape(pid) + r"['\"][^}]*\}", text)
        if m and ('read: 1' in m[0]) == asks(s):
            raise SystemExit(f'tasks.js: {pid} ' + ('has questions, so take out read: 1' if asks(s) else 'has no questions, so it needs read: 1'))


def checklist(unit, sections, here, prefix):
    """Every section with a tick or cross for whether this student has sent its answers (filled in by unit-pages.js)."""
    return (f'<section class="check" id="checklist"><p class="ak">My checklist</p><h3>{esc(unit["name"])}: sections sent to my teacher</h3>'
            '<p class="ah" id="ckmsg">Sign in to see which sections you have sent.</p><ol class="cklist">' + ''.join(
                ('<li' + (f' data-p="{esc(unit["id"])}-{esc(s["slug"])}"' if asks(s) else '') + (' class="here"' if s['n'] == here else '') + '><span class="ck" ' + ('aria-label="Not sent">✗' if asks(s) else 'aria-hidden="true">–') + '</span>'
                f'<a href="{prefix}{s["slug"]}/">{num(s["n"])} {inline(s["title"])}</a><span class="cks">{"Not sent yet" if asks(s) else "Just to read: no questions to send"}</span></li>') for s in sections) + '</ol></section>')


def course_menu(unit, sections, here, prefix):
    """The click-to-open course menu (units/menus.json). This unit opens into its sections, and a section into its parts;
    a long unit has a level for each booklet as well. A topic (y13-id-ovid) sits inside its unit (y13-id).
    The year's other units are filled in from their own tasks.js when they are clicked (unit-pages.js)."""
    menu = json.loads((Path(__file__).resolve().parents[2] / 'units' / 'menus.json').read_text(encoding='utf-8')).get(unit['id'].split('-')[0])
    if not menu:
        return ''
    chev = '<span class="cm-ch" aria-hidden="true"></span>'

    def box(key, inner, is_open):
        return f'<div class="cm-box{" open" if is_open else ""}" id="cm-{key}"><div class="cm-in">{inner}</div></div>'

    extra = practice(Path(__file__).resolve().parents[2] / 'units' / unit['id'], sections)

    def section(i, s):
        on, url, k = s['n'] == here, f'{prefix}{s["slug"]}/', 0
        links = [f'<a href="{url}">Start of section</a>']
        for part in s['parts']:
            subs = [it for kw, it in part['items'] if kw == 'sub']
            if part['title'] and subs:
                links.append(f'<span class="cm-lab">{inline(part["title"])}</span>')
            for it in subs:
                k += 1  # same numbering as the s1, s2... ids on the page
                links.append(f'<a href="{url}#s{k}" data-s="s{k}">{inline(it["title"])}</a>')
        if extra.get(s['n'], {}).get('quiz'):
            links.append(f'<a href="{url}#quiz" data-s="quiz">Practice quiz</a>')
        if topic_end(unit, s) is not None:
            links.append(f'<a href="{url}#topicquiz" data-s="topicquiz">★ Rank quiz</a>')
        if asks(s):
            links.append(f'<a href="{url}#send" data-s="send">Send my answers</a>')
        return (f'<li class="cm-sec{" here" if on else ""}" data-i="{i}" data-p="{esc(unit["id"])}-{esc(s["slug"])}">'
                f'<button type="button" class="cm-t" aria-expanded="{str(on).lower()}" aria-controls="cm-{s["slug"]}">'
                f'<span class="cm-n">{esc(s["n"])}</span><span class="cm-nm">{inline(s["title"])}<em></em></span>{chev}</button>'
                + box(s['slug'], f'<div class="cm-parts">{"".join(links)}</div>', on) + '</li>')

    ns = [s['n'] for s in sections]
    topic = not any(m['id'] == unit['id'] for m in menu)
    own = (f'<span class="cm-lab">{esc(unit["name"].split(": ", 1)[-1])}</span>' if topic else '')
    own += f'<a class="cm-home{"" if here else " on"}" href="{prefix or "./"}">{"Topic" if topic else "Unit"} home</a>'
    long = len(sections) > 10 and len(unit['booklets']) > 1
    for k, b in enumerate(unit['booklets']):
        lo, hi = ns.index(b['from']), ns.index(b['to'])
        rows = '<ul>' + ''.join(section(i, s) for i, s in enumerate(sections) if lo <= i <= hi) + '</ul>'
        if long:
            on = here in ns and lo <= ns.index(here) <= hi
            own += (f'<div class="cm-bk"><button type="button" class="cm-t" aria-expanded="{str(on).lower()}" aria-controls="cm-bk{k}">'
                    f'<span class="cm-nm"><b>{esc(b["name"])}</b><small>{esc(b["about"])}</small></span>{chev}</button>' + box(f'bk{k}', rows, on) + '</div>')
        else:
            own += f'<span class="cm-lab">{esc(b["name"])}: {esc(b["about"])}</span>' + rows
    if unit.get('endpage'):
        own += f'<a class="cm-home{" on" if here == "end" else ""}" href="{prefix}end/">End of unit: look back</a>'
    units = ''
    for m in menu:
        uid, name = m['id'], m['name']
        mine = uid == unit['id'] or unit['id'].startswith(uid + '-')
        units += (f'<li class="cm-unit{" mine" if mine else ""}" data-u="{esc(uid)}"' + (f' data-pick="{esc(m["pick"])}"' if m.get('pick') else '')
                  + f'><button type="button" class="cm-t" aria-expanded="{str(mine).lower()}" '
                  f'aria-controls="cm-{esc(uid)}"><span class="cm-nm">{esc(name)}</span>{chev}</button>'
                  + box(esc(uid), own if mine else '<p class="cm-wait">Loading…</p>', mine) + '</li>')
    find = ('<div class="cm-find" role="search"><label for="cm-q">Search all the booklets</label>'
            '<input type="search" id="cm-q" placeholder="Type a word" autocomplete="off" spellcheck="false">'
            '<div id="cm-res" role="status" hidden></div></div>')
    return (f'<aside class="cmenu" id="cmenu"><button type="button" class="cm-toggle" aria-expanded="true" aria-controls="cm-body">'
            '<span aria-hidden="true">☰</span> <b>Course menu</b></button>'
            f'<nav class="cm-body" id="cm-body" aria-label="Course menu">{find}<p class="cm-year">{esc(unit["year"])}</p><ul>{units}</ul></nav></aside>')


def head(title, depth, unit, extra=''):
    up = '../' * depth
    return (f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><script src="{up}gate.js?v=2"></script>'
            '<meta name="robots" content="noindex, nofollow"><meta name="viewport" content="width=device-width,initial-scale=1">\n'
            f'<title>{esc(title)}</title>\n<link rel="stylesheet" href="{up}units/unit-pages.css?v={V}">' + (f'<link rel="stylesheet" href="{up}units/my-notes.css?v={NV}">' if unit.get('notes') else '') + (f'<link rel="stylesheet" href="{up}jar/jar.css?v={JV}">' if 'jar' in unit else '') + f'{extra}\n</head>')


def top(unit, depth, home):
    up = '../' * depth
    return (f'<header class="top"><div class="tin"><div class="brandx"><a class="hm" href="{up}">GGHS <b>Classics</b></a> · '
            f'<a href="{home}">{esc(unit["name"])}</a><span>{esc(unit["year"])} · {esc(unit["standard"])}</span></div>'
            f'<div id="spauth"></div></div>')


def tail(unit, depth, page_id, data):
    up = '../' * depth
    return (f'<script>window.UP={json.dumps(data, ensure_ascii=False)};'
            f'if(window.parent===window)window.SP_MYWORK=new URL("{up}my-work/#{unit["id"]}",location.href).href;</script>\n'
            f'<script src="{up}stupid-pots/lms.js?v=15" data-prefix="{unit["id"]}-"></script>\n'
            f'<script src="{up}units/unit-pages.js?v={V}"></script>\n'
            + (f'<script src="{up}units/my-notes.js?v={NV}"></script>\n' if unit.get('notes') else '')
            + (f'<script src="{up}jar/jar.js?v={JV}"></script>\n' if 'jar' in unit else '')
            + (f'<script src="{up}units/topic-quiz.js?v={QV}"></script>\n' if unit.get('topics') else '')
            + (f'<script src="{up}units/badge-game.js?v={BV}"></script>\n' if unit.get('badges') else '')
            + (f'<script src="{up}units/{unit["game"]}/game.js?v={GV}"></script>\n' if unit.get('game') else '')
            + '</body></html>\n')


def rank_page(folder, unit, depth):
    """<unit>/rank/: the page for a unit's badge system (a game.js that starts with 'badge-game'; see units/badge-game.js)."""
    up = '../' * depth
    out = folder / 'rank' / 'index.html'
    out.parent.mkdir(exist_ok=True)
    out.write_text(head(f'My rank · {unit["name"]}', depth, unit) + '<body class="up home">' + top(unit, depth, '../') + '</header>'
                   + f'<main class="bg-wrap"><p class="eyebrow" style="margin-top:18px">{esc(unit["name"])} · a game for this unit</p><h1 id="bg-title">My rank</h1><p class="lead" id="bg-lead"></p>'
                   + f'<div id="bg-full"><section class="bg-card"><p>Loading…</p></section></div><p><a href="../">← Back to {esc(unit["name"])}</a></p></main>\n'
                   + f'<script src="{up}stupid-pots/lms.js?v=15" data-prefix="{unit["id"]}-"></script>\n'
                   + f'<script src="{up}units/topic-quiz.js?v={QV}"></script>\n<script src="{up}units/badge-game.js?v={BV}"></script>\n<script src="../game.js?v={GV}"></script>\n</body></html>\n', encoding='utf-8')


def minigame(unit, n):
    """@minigame lines: a button to this section's mini-game, just above Send my answers."""
    if n not in unit.get('minigames', {}):
        return ''
    url, name, about = unit['minigames'][n]
    return (f'<section class="focus" id="minigame"><p class="ak">🎲 Mini-game</p><h3>{esc(name)}</h3><p>{inline(about)}</p>'
            f'<p><a class="btn alt" href="../{esc(url)}" target="_blank">Play</a></p></section>')


def tree_link(unit, n):
    """@tree lines: a link to a family tree (trees/), above the reading. It opens in a new tab, so nobody loses their place."""
    if n not in unit.get('trees', {}):
        return ''
    at, about = unit['trees'][n]
    t, _, who = at.partition('/')
    if not re.search(r'^@ ' + re.escape(t) + r' \|(?:(?!^@ ).*\n)*?= ' + re.escape(who or ''), (Path(__file__).resolve().parents[2] / 'trees' / 'trees.txt').read_text(encoding='utf-8'), re.M):
        raise SystemExit(f'@tree {n}: no {at} in trees/trees.txt')
    return f'<div class="how" id="tree"><b>Family tree</b> {inline(about)} <a href="../../../trees/#{esc(at)}" target="_blank" class="btn alt" style="align-self:flex-start">Open the tree</a></div>'


def end_item(x):
    return dict({'id': x['id'], 'name': x['name'], 'quiz': x['quiz']}, **({'read': 1} if x.get('read') else {}))


def end_secs(unit, items):
    """What a student rates on the End of unit page: every section, or the @endpart parts. items = [{n, id, url, name, quiz}], in order."""
    parts = unit.get('endparts')
    if not parts:
        return [{'id': x['id'], 'url': x['url'], 'name': x['name'], 'short': x['n'], 'pages': [end_item(x)]} for x in items]
    ns, out, at = [x['n'] for x in items], [], 0
    for name, span in parts:
        a, b = [x.strip() for x in re.split(r':|(?<=\w)-(?=\w)', span, maxsplit=1)] if ':' not in span else span.split(':')
        lo, hi = ns.index(a), ns.index(b)
        if lo != at or hi < lo:
            raise SystemExit(f'@endpart {name}: the parts must cover every section once, in order')
        at = hi + 1
        lab = [re.sub(r'^\S*?(\d+)-(\d+)$', r'\1.\2', x) if ':' in span else x for x in (a, b)]
        out.append({'id': f'{unit["id"]}-part-{slug(a)}', 'url': items[lo]['url'], 'name': name, 'short': lab[0] if a == b else f'{lab[0]} to {lab[1]}', 'part': True,
                    'pages': [end_item(x) for x in items[lo:hi + 1]]})
    if at != len(items):
        raise SystemExit('@endpart: the last sections are in no part')
    return out


def end_write(folder, unit, secs, meta, depth, nav, cm='', nodes='', task='Page answers'):
    up, root = '../' * depth, Path(__file__).resolve().parents[2]
    year = unit['id'].split('-')[0]
    menu = json.loads((root / 'units' / 'menus.json').read_text(encoding='utf-8'))[year]
    after = menu[[m['id'] for m in menu].index(unit['id']) + 1:] if any(m['id'] == unit['id'] for m in menu) else menu
    last = all(m.get('optional') for m in after)   # no next unit to carry a goal into
    data = dict(meta, page=None, deep=True, secs=secs, task=task, last=last)
    t = tail(unit, depth, unit['id'], data)
    t = t.replace(f'unit-pages.js?v={V}"', f'unit-pages.js?v={V}&amp;e={EV}"') if cm else re.sub(r'<script src="[^"]*unit-pages\.js[^\n]*\n', '', t)
    page = (head(f'End of unit · {unit["name"]}', depth, unit, f'<link rel="stylesheet" href="{up}units/end-of-unit.css?v={EV}">')
            + '<body class="up">' + top(unit, depth, '../' if cm else f'{up}{year}/#y13-id') + nodes + '</header>'
            + ('<div class="withmenu">' + cm if cm else '') + '<main class="wrap">'
            + f'<section class="hero"><p class="eyebrow">{esc(unit["name"])} · End of unit</p><h1>Look back</h1>'
              '<p class="lead">Two short parts: how you went, then what you thought of the unit.</p></section>'
            + '<div id="endunit"><p>Loading…</p></div>' + f'<nav class="pn">{nav}</nav></main>' + ('</div>' if cm else '')
            + t.replace('</body>', f'<script src="{up}units/end-of-unit.js?v={EV}"></script>\n</body>'))
    (folder / 'end').mkdir(exist_ok=True)
    (folder / 'end' / 'index.html').write_text(page, encoding='utf-8')
    # For the teacher page's Analytics tab: what each rating is about.
    (folder / 'end' / 'secs.json').write_text(json.dumps([{'id': x['id'], 'name': x['name'], 'short': x['short'], 'part': bool(x.get('part'))} for x in secs], ensure_ascii=False), encoding='utf-8')


def end_page(folder, unit, sections, extra, meta, depth):
    """@endpage: <unit>/end/, where a student looks back at the unit. Drawn by units/end-of-unit.js; nothing a student writes is in here."""
    items = [{'n': s['n'], 'id': f'{unit["id"]}-{s["slug"]}', 'url': f'../{s["slug"]}/', 'name': f'{num(s["n"])} {plain(s["title"])}',
              'quiz': len(extra.get(s['n'], {}).get('quiz', [])), 'read': not asks(s)} for s in sections]
    z = sections[-1]
    end_write(folder, unit, end_secs(unit, items), meta, depth, f'<a href="../{z["slug"]}/">← {num(z["n"])} {inline(z["title"])}</a><a href="../">{esc(unit["name"])} home →</a>',
              course_menu(unit, sections, 'end', '../'), node_bar(unit, sections, 'end'))


def end_only(folder):
    """end.txt: the End of unit page of a topic that is its own website (Stupid Pots, Crusty Old Buildings). Its pages come from units/y13-id/tasks.js."""
    folder, unit = Path(folder), {}
    for line in (folder / 'end.txt').read_text(encoding='utf-8').splitlines():
        f = [x.strip() for x in line.partition(' ')[2].split('|')]
        if line.startswith('@end '):
            unit.update(id=f[0], name=f[1], year=f[2], standard=f[3], topic=f[4], site_name=f[5], task=f[6])
        elif line.startswith('@endpart '):
            unit.setdefault('endparts', []).append((f[0], f[1]))
    depth = len(folder.parts) + 1
    tasks = (Path(__file__).resolve().parents[2] / 'units' / 'y13-id' / 'tasks.js').read_text(encoding='utf-8')
    topic = re.search(r"\{ id: '" + unit['topic'] + r"', name.*?\n      \] \}", tasks, re.S)[0]
    site = '../' * depth + re.search(r"site: '([^']+)'", topic)[1]
    items = [{'n': i, 'id': i, 'url': site + u, 'name': n, 'quiz': 0} for i, u, n in re.findall(r'\{ id: "([^"]+)", url: "([^"]+)", name: "([^"]+)"', topic)]
    meta = {'unit': unit['id'], 'name': unit['name'], 'year': unit['id'].split('-')[0], 'nodes': []}
    end_write(folder, unit, end_secs(unit, items), meta, depth, f'<a href="{site}">← {esc(unit["site_name"])}</a><a href="{"../" * depth}y13/#y13-id">Back to Year 13 →</a>', task=unit['task'])
    print(f'Built the End of unit page in {folder}')


def build(folder):
    folder = Path(folder)
    unit, sections = parse((folder / 'pages.txt').read_text(encoding='utf-8'))
    if (folder / 'game.js').exists():  # optional unit game (sample: y11-rs dignitas), loaded on every page of the unit
        unit['game'] = folder.name
        unit['badges'] = 'badge-game ·' in (folder / 'game.js').read_text(encoding='utf-8')[:200]
        if unit['badges']:
            rank_page(folder, unit, len(folder.parts) + 1)
        unit['gamepage'] = next(d for d in ('rank', 'dignitas', 'mother') if (folder / d).exists())
    depth_unit = len(folder.parts)  # units/y11-rr -> 2
    meta = {'unit': unit['id'], 'name': unit['name'], 'year': unit['id'].split('-')[0], 'back': unit['back'],
            'nodes': [{'n': s['n'], 'title': s['title']} for s in sections]}
    keys = Keys(*key_words(unit), unit['name'])
    extra = practice(folder, sections)
    unit['topics'] = quizzes(folder, sections, extra)
    if unit['topics']:
        unit['ranks'] = rank_names(folder, unit['topics'])
    if unit['topics']:
        (folder / 'quizzes.json').write_text(json.dumps(unit['topics'], ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        meta['topics'] = [t['name'] for t in unit['topics']]
    read_flags(unit, sections, folder.parent)
    # ---- one page per section
    for i, s in enumerate(sections):
        P = Page(s, keys)
        keys.page()
        depth = depth_unit + 1
        body = []
        subs, k = [], 0
        for part in s['parts']:
            if part['title']:
                body.append(f'<h2 class="part">{inline(part["title"])}' + (f' <span class="bp">Booklet p. {esc(part["pages"])}</span>' if part['pages'] else '') + '</h2>')
            for kw, it in part['items']:
                if kw == 'sub':
                    k += 1
                    sid = f's{k}'
                    subs.append((sid, it['title']))
                    body.append(P.sub(it, sid))
                elif kw == 'recall':
                    body.append(P.recall(it))
                elif kw == 'sum':
                    body.append(P.summary(it))
        X = extra.get(s['n'])
        if X and X['quiz']:
            body.append(f'<article class="sec quiz" id="quiz"><p class="ak"><span class="qtag pr">Practice quiz</span> Doesn’t count towards your rank</p><h3>How much do you remember?</h3>'
                        f'<p class="ah">{len(X["quiz"])} questions on this section, marked as you go. This is just for you: nothing is sent to your teacher.</p>'
                        '<div id="quizbox"><button type="button" class="btn alt" id="quizgo" disabled>Start the quiz</button></div></article>')
        if s['focus']:
            name, qs = s['focus']
            body.append(f'<section class="focus"><p class="ak">Assessment focus</p><h3>{inline(name)}</h3>'
                        '<p>Use a range of appropriate and specific examples. These are the prompts for this characteristic in your assessment Doc.</p>'
                        f'<ul>{"".join(f"<li>{inline(q)}</li>" for q in qs)}</ul>'
                        f'<p><a class="btn alt out" href="{"../" * depth}{esc(unit["back"])}" target="_top">Open the Assessment tab for your Doc</a></p></section>')
        pj = json.dumps(X, ensure_ascii=False, separators=(',', ':')) if X else ''
        prev = sections[i - 1] if i else None
        nxt = sections[i + 1] if i + 1 < len(sections) else None
        pid = f'{unit["id"]}-{s["slug"]}'
        bk = s['booklet']
        cm = course_menu(unit, sections, s['n'], '../')
        menu_open, menu_close = ('<div class="withmenu">' + cm, '</div>') if cm else ('', '')
        page = (head(f'{s["n"]} {plain(s["title"])} · {unit["name"]}', depth, unit, f'<link rel="stylesheet" href="{"../" * depth}units/look.css?v={LV}">' if P.look else '')
                + f'<body class="up" data-n="{esc(s["n"])}">' + top(unit, depth, '../') + node_bar(unit, sections, s['n']) + '</header>'
                + menu_open + '<main class="wrap">'
                + f'<section class="hero"><p class="eyebrow">{esc(bk)} · Section {esc(s["n"])} · booklet pages {esc(s["pages"])}</p>'
                + f'<h1>{num(s["n"])} {inline(s["title"])}</h1><p class="lead">{inline(s["tag"])}</p>'
                + '<div class="how"><b>How this page works</b> ' + ('Read each part and answer the short questions as you go (your answers save on this device). ' if P.qn else 'Read each part. There are no questions to send on this page. ')
                + 'The practice activities are just for you.' + (' The thinking maps stay in your paper booklet.' if P.maps else '') + (' Once you have sent an answer, you can check it against a model answer.' if X and X['models'] else '') + (' When you are done, send your answers to your teacher at the bottom of the page.' if P.qn else '')
                + ('' if not P.qn else f'<button type="button" class="prog" id="prog" title="Go to the next question you haven’t answered">0 of {P.qn} answered · next question ↓</button>') + '</div>'
                + '<nav class="subnav" aria-label="Parts of this section">' + ''.join(f'<a href="#{sid}">{inline(t)}</a>' for sid, t in subs) + ('<a href="#quiz">Practice quiz</a>' if X and X['quiz'] else '') + ('<a href="#minigame">🎲 Mini-game</a>' if s['n'] in unit.get('minigames', {}) else '') + ('<a href="#topicquiz">★ Rank quiz</a>' if topic_end(unit, s) is not None else '') + ('<a href="#send">Send my answers</a>' if P.qn else '') + '</nav></section>'
                + tree_link(unit, s['n'])
                + ''.join(body)
                + minigame(unit, s['n'])
                + topic_box(unit, s)
                # A page with nothing to send keeps the parts unit-pages.js looks for, hidden.
                + ('<div hidden><button type="button" id="go">Send my answers</button><span id="gmsg"></span><div id="fb"></div></div>' if not P.qn else '<section class="send" id="send"><h3>Send my answers to my teacher</h3>'
                  f'<p>This sends every answer on this page in one go. You can come back, change them and send again. Feedback shows here and on My work.</p>'
                  '<div class="arow"><button type="button" class="btn go" id="go">Send my answers</button><span class="amsg" id="gmsg" role="status"></span></div><div id="fb"></div></section>')
                + checklist(unit, sections, s['n'], '../')
                + '<nav class="pn">' + (f'<a href="../{prev["slug"]}/">← {num(prev["n"])} {inline(prev["title"])}</a>' if prev else f'<a href="../">← {esc(unit["name"])} home</a>')
                + (f'<a href="../{nxt["slug"]}/">{num(nxt["n"])} {inline(nxt["title"])} →</a>' if nxt else '<a href="../end/">End of unit: look back →</a>' if unit.get('endpage') else f'<a href="../">{esc(unit["name"])} home →</a>') + '</nav>'
                + '</main>' + menu_close + tail(unit, depth, pid, dict(meta, page=pid, n=s['n'], title=f'{num(s["n"])} {plain(s["title"])}', **({'practice': hashlib.md5(pj.encode()).hexdigest()[:8]} if X else {}))))
        if P.look:
            page = page.replace('</body>', f'<script src="{"../" * depth}units/look.js?v={LV}"></script>\n</body>')
        # a map picture with pop-ups (units/<id>/map-pops.js, made by map-pops.py)
        if (folder / 'map-pops.js').exists() and any(f'img/{f}"' in page for f in json.loads((folder / 'map-spots.json').read_text(encoding='utf-8'))):
            page = page.replace('</body>', f'<script src="../map-pops.js?v={MV}"></script>\n<script src="../../map-pops.js?v={MV}"></script>\n</body>')
        out = folder / s['slug'] / 'index.html'
        out.parent.mkdir(exist_ok=True)
        out.write_text(page, encoding='utf-8')
        if X:
            (out.parent / 'practice.json').write_text(pj, encoding='utf-8')
    # ---- unit home
    depth = depth_unit
    groups = []
    for b in unit['booklets']:
        ns = [s['n'] for s in sections]
        ss = [(i, s) for i, s in enumerate(sections) if ns.index(b['from']) <= i <= ns.index(b['to'])]
        groups.append(f'<h2 class="part">{esc(b["name"])}: {esc(b["about"])}</h2><div class="cards">' + ''.join(
            f'<a class="ncard" data-i="{i}" href="{s["slug"]}/"><span class="dot">{esc(s["n"])}</span><b>{inline(s["title"])}</b>'
            f'<span class="tg">{inline(s["tag"])}</span><span class="bp">Booklet pages {esc(s["pages"])}</span>{'<span class="qtag">★ Rank quiz at the end</span>' if topic_end(unit, s) is not None else ""}<em class="here">We are here</em></a>' for i, s in ss) + '</div>')
    ass = []
    for kw, rest in unit['assessment']:
        if kw == 'p':
            ass.append(f'<p>{inline(rest)}</p>')
        elif kw == 'list':
            name, _, items = rest.partition(':')
            ass.append(f'<p><b>{inline(name)}</b></p><ul>{"".join(f"<li>{inline(x)}</li>" for x in split2(items))}</ul>')
    cm = course_menu(unit, sections, None, '')
    menu_open, menu_close = ('<div class="withmenu">' + cm, '</div>') if cm else ('', '')
    home = (head(f'{unit["name"]} · GGHS Classics', depth, unit)
            + '<body class="up home">' + top(unit, depth, './') + '</header>' + menu_open + '<main class="wrap">'
            + f'<section class="hero"><p class="eyebrow">{esc(unit["year"])} · {esc(unit["standard"])}</p><h1>{esc(unit["name"])}</h1>'
            + f'<p class="lead">{inline(unit.get("intro", ""))}</p><p class="here-line" id="hereline"></p>'
            + (pic(' | '.join(unit['cover']), '') if unit.get('cover') else '') + '</section>'
            + ''.join(groups)
            + ('<section class="focus" id="end-link"><p class="ak">When you finish the unit</p><h3>End of unit: look back</h3><p>Think about how you went, then tell your teacher what you thought of the unit.</p><p><a class="btn alt" href="end/">Open the End of unit page</a></p></section>' if unit.get('endpage') else '')
            + checklist(unit, sections, None, '')
            + f'<section class="focus" id="assessment"><p class="ak">{esc(unit.get("assess_label", "Your assessment"))}</p><h3>The Assessment</h3>{"".join(ass)}'
            + f'<p><a class="btn alt out" href="{"../" * depth}{esc(unit["back"])}" target="_top">{esc(unit.get("button", "Open the Assessment tab for your Doc"))}</a></p></section>'
            + glossary(unit)
            + '</main>' + menu_close + tail(unit, depth, unit['id'], dict(meta, page=None)))
    (folder / 'index.html').write_text(home, encoding='utf-8')
    if unit.get('endpage'):
        end_page(folder, unit, sections, extra, meta, depth_unit + 1)
    # ---- search: this unit's index, and the list of every unit that has one (menu order)
    own = {fold(x) for ln in unit.get('keylines', []) + ['@gloss ' + g for g in unit.get('glossary', [])] for x in re.split(r' / |, ', ln.partition(' ')[2].partition(' = ')[0])}
    used = [k for i, k in enumerate(keys.keys) if i in keys.used or fold(k[0][0]) in own]
    (folder / 'search.json').write_text(json.dumps(search_index(unit, sections, used), ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    root = Path(__file__).resolve().parents[2] / 'units'
    order = [m['id'] for y, ms in json.loads((root / 'menus.json').read_text(encoding='utf-8')).items() if y != 'about' for m in ms]
    heads = [re.search(r'^@unit (.*)$', p.read_text(encoding='utf-8'), re.M)[1].split('|') for p in root.glob('*/pages.txt')]
    rank = lambda i: next((k for k, o in enumerate(order) if i == o or i.startswith(o + '-')), 99)
    lst = sorted(({'id': h[0].strip(), 'name': h[1].strip(), 'year': h[2].strip()} for h in heads), key=lambda u: (rank(u['id']), u['id']))
    (root / 'search-units.json').write_text(json.dumps(lst, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    if 'jar' in unit:
        (folder / 'jar.json').write_text(json.dumps(jar_index(unit, sections, used), ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    jar_units()
    unread = [k[0][0] for i, k in enumerate(keys.keys) if i not in keys.used and any(fold(k[0][0]) == fold(re.split(r' / | = ', x.partition(' ')[2])[0].rstrip('$')) for x in unit.get('keylines', []))]
    print(f'{len(used)} key words' + (f'; listed but never in the reading: {", ".join(unread)}' if unread else ''))
    print(f'Built {len(sections)} pages + home in {folder}')
    for s in sections:
        print(' ', s['n'], s['title'])


if __name__ == '__main__':
    where = sys.argv[1] if len(sys.argv) > 1 else 'units/y11-rr'
    (end_only if (Path(where) / 'end.txt').exists() else build)(where)
    subprocess.run([sys.executable, str(Path(__file__).resolve().parents[2] / 'gadgets' / 'build-activities.py')], check=True)  # the booklets' activities are also in the Recall gadget
