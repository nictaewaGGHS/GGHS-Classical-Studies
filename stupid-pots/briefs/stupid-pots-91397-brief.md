# Handover: set up Stupid Pots for AS 91397 (Ideologies)

From the GGHS LMS project, 14 Dec 2026. Nic decided to do this work in the separate Stupid Pots project. Nothing for this task was pushed to the repo: the live site is unchanged.

Companion file: [`stupid-pots-91397-lens-drafts.md`](stupid-pots-91397-lens-drafts.md) has finished draft lens notes for pages 1.1 to 2.6. It covers 10 pages, each with a question, idea and value tags, lens cards, a perceptive move and links.

## 1. The ask (Nic, 14 Dec)

> "I also want to add details and a lens that sets it up for 91397 for ideologies. My resources should have the details but it needs framing on the front page and then relevant connections. Aesthetic socio cultural etc."

When asked what "connections through the pages" meant, Nic said yes and asked to "be as detailed in the connections as you can".

- **Front page framing** (`stupid-pots/index.html`): say what the standard asks, explain the ideas-and-values lenses, and show how the three paths serve the standard.
- **A "91397 lens" box on every vase page**: connect that page's specific vases to ideas and values under each relevant lens (aesthetic, socio-cultural, political, religious, philosophical). The example given was the François Vase and aristocratic values or the heroic ideal. Make the connections as detailed as possible.
- Write in Nic's voice. The `classics-lecture-notes-style` skill helps here, but the site itself uses large, clean, plain text. Keep the site's look.

## 2. The standard (checked on NZQA, 14 Dec)

**AS 91397 (Level 3, version 2 from 2019): Demonstrate understanding of significant ideology(ies) in the classical world.** It is internal and worth 6 credits.
Source: https://www.nzqa.govt.nz/nqfdocs/ncea-resource/achievements/2019/as91397.pdf

- **Achieved:** demonstrate understanding of significant ideology(ies) in the classical world.
- **Merit:** demonstrate *in-depth* understanding.
- **Excellence:** demonstrate *perceptive* understanding.
- Explanatory note 2 (paraphrased): Achieved means using primary source evidence to analyse an aspect of an ideology and relate it to a wider context. Merit means an informed analysis that uses evidence specific to the context and covers several aspects or factors. Excellence means insight, for example: explaining similarities and differences, identifying patterns, recognising cultural codes of behaviour, and judging the limits of sources.
- Explanatory note 3: ideologies are **religious, philosophical or political** belief systems. Examples include religions, Stoicism, Epicureanism, Socratic moral philosophy and Alexander's policy in the East.
- NZQA clarification (https://www2.nzqa.govt.nz/ncea/subjects/select-subject/classical-studies/clarifications/as-91397-clarification/): Merit needs a context with enough aspects to cover "a range of aspects or factors". At Excellence, "the quality of the student response is more important than the quantity". Authenticity is often checked with a bibliography.

## 3. What is in Nic's Drive (useful sources)

- **"General 3.4 Ideologies 2016"** (Google Doc `1WUKncYXyl-uhU44gnuYt-MMo6tYMBEAOvyd252E4Wjk`). This is Nic's old essay-portfolio task: three essays of about two A4 pages each, graded holistically. It has an Excellence checklist that suits the front page:
  1. Providing reasons for similarities and differences across a range of aspects or factors
  2. Establishing themes and patterns across sources or ideologies
  3. Identifying and explaining cultural expectations and codes of behaviour
  4. Critically analysing the significance of the aspects within the wider cultural context
  5. Demonstrating discernment about the limitations of sources of evidence

  Its **Art History** context already has vase questions:
  - *Aesthetic & Religious Ideologies in Black Figure Greek Vases:* "What is the historical context for Black Figure Greek vase painting? Analyse the aesthetic* or religious ideologies of the François Vase, Lydos Column Krater, Exekias Belly Amphora. What conclusions can we draw about ancient Greek culture from these Black Figure Vases?" (*aesthetic = "concerned with beauty or the appreciation of beauty")
  - The same question for **Red Figure** and **White Ground** vases (three vases each).
  - It also has a co-construct option: a context question, an ideology question and a perceptive-thinking question.
- **Aristophanes: Comedy and Political Ideology** booklet (Slides `1-6bf4Abjy1Gn9R_DhaX7AooR02zlzrnnLjiPeqQpu-c`, the current Y13 Ideologies unit). It has a "PERCEPTIVE: What the standard rewards" slide in the synthesis section, which is a good model for the front-page framing.
- **Student exemplars:** an "Aesthetic Ideologies" student exemplar on sculpture (in Drive; search "Aesthetic Ideologies"), a "White Ground" ideologies exemplar, "91397 Samples" (Ovid gender, socio-cultural ideologies) and the folder "3.4 AS91397 Significant ideology(ies) in the classical world" (Candidate A to F PDFs). There is also a 2026 King's College "Imperial Image" task set. It is not vase-related.
- **Stupid Pots source decks:** "Stupid Pots Textbook (Complete)" (`1Vs6jswDEzh3IUfGwG6Xel6RDnjuxi0CjjIh0KWukNDI`), plus the Path 2, Path 3 and François Vase decks in the Drive folder "Stupid Pots".

## 4. Suggested design (from the LMS thread; not yet built)

- **Five lenses**, each with its own colour chip:
  - **Aesthetic:** beauty, order, naturalism, ethos.
  - **Socio-cultural:** gender, class, the symposion, codes of behaviour.
  - **Religious:** gods, ritual, death and the afterlife.
  - **Political:** aristocracy, tyranny, democracy, war and empire.
  - **Philosophical:** kleos, arete, sophrosyne, mimesis, ethos.

  Only religious, philosophical and political come from the standard. Aesthetic and socio-cultural are Nic's own lenses (see cautions).
- Keep these separate from the existing **Seven Lenses** tool (`tools/lenses/`, chips on many pages). The Seven Lenses are about *how to look*. The 91397 lenses are about *what it means* (ideas and values).
- **Each page box:** an essay-style question, idea and value tags, 3 to 5 lens cards (each tied to a specific vase detail and, where possible, a primary text), one "perceptive move" (pattern, comparison, codes or limits), and "connect to" links to other pages.
- **Placement:** put the box just before the page's writing section (`#work` or `#writing`), otherwise before `#scholar`, otherwise before `</main>`. Add a "91397 lens" link to the page's `nav.secnav`.
- **Front page:** add the standard and its criteria, the five lenses with example vases, the perceptive checklist, what each path does for 91397, a lens finder (lens to best pages) and Nic's 2016 vase questions.
  - Path 1: wider context and change over time.
  - Path 2: function and society.
  - Path 3: reading method and the limits of evidence.
- **Strongest pages per lens** (from the outline work):
  - Political: 2.6 Chigi (hoplites), 3.2 François, 4.1 Panathenaics, 4.3 Exekias (Boardman's Peisistratos reading), 5.4 Vivenzio Hydria (Persian sack), 6.2 and 6.3 (Amazons and Persians, Kimon, Marathon), path3-3 (Neer, diallagē, voting scenes, Tyrannicides), path2-6 (Herakles and tyrants, Theseus and democracy).
  - Religious: 2.2 to 2.4 funerals, 3.4 Lydos (Dionysos, Return of Hephaistos), 4.3 Dionysos cup, 6.3 Niobe (hubris), 6.4 and path2-7 (white lekythoi, Charon, Hermes).
  - Socio-cultural: 4.2 Amasis wedding and wool lekythoi, 5.6 Makron (Helen, consent), path2-2 shapes and gender, path2-4 symposion, path3-2 women.
  - Philosophical: 6.1 ethos (Aristotle *Poetics* 1450a on Polygnotos), path3-6 mimesis (Plato *Republic* 10), 5.2 beautiful death (Vernant), 6.5 personifications (Eudaimonia, Eukleia).

## 5. Repo, files and pages

- Repo: `github.com/nictaewaGGHS/GGHS-Classical-Studies`. GitHub Pages serves it from `main` at the root. Live site: https://nictaewagghs.github.io/GGHS-Classical-Studies/stupid-pots/
- `stupid-pots/index.html` is the front page. It is small and plain: Georgia 20px, cream `#f3ecdc`, clay `#cf7a3c`, black.
- Each page is `stupid-pots/<id>/index.html`. Pages are about 2 MB each because the images are inlined as base64. Edit them with a script (string insert), never by retyping. Page CSS variables are `--clay #c8692c`, `--glaze #141110`, `--panel`, `--line`, `--mute` and `--tint`, with Marcellus headings and Arial body text.
- Page ids (42):
  - Path 1: `1-1 1-2 1-3 1-4 2-1 2-2 2-3 2-4 2-5 2-6 3-1 3-2 3-3 3-4 4-1 4-2 4-3 5-1 5-2 5-3 5-4 5-5 5-6 6-1 6-2 6-3 6-4 6-5`
  - Path 2: `path2-1` to `path2-7`
  - Path 3: `path3-1` to `path3-7`
  - Other: `tools/lenses/` (Seven Lenses), `mark/` (old marking), `my-work/` (old portal)

## 6. What the LMS depends on (don't break these)

- **Embedding:** Y13 Ideologies (`units/y13-id/tasks.js`) loads the site as the "Greek vase painting" topic option, with `site: 'stupid-pots/'`. Its `pages` list ties each **page id and folder URL** (for example `{ id: "4-3", url: "4-3/", name: "4.3 Exekias", path: "Path 1" }`) to the Assessment tab. **Keep the folder names exactly as they are.** If you rename or add pages, tell the LMS project so it can update `tasks.js`.
- **Submission boxes:** `stupid-pots/lms.js` (loaded on every page as `<script src="../lms.js?v=9">`) adds the "Thick description" box. It goes after the last `ol.opts` writing-options card, or else before `.foot` or the end of `main`. Submissions are saved under the page id (the folder name) and task `'Thick description'`. **Keep the `ol.opts` lists and the script tag.** Put new lens boxes *before* the writing section so the answer box stays at the end of the writing task.
- **Sign-in, My work and Home:** `lms.js` puts the Google sign-in box after `.brand .bt` in the header, with the My work and Home buttons. **Keep the `.brand .bt` header markup.** Inside the LMS iframe, My work links to the LMS's own My work page.
- **Shared sign-in and backend:** `lms.js` is also used by `y11/`, `y12/`, `y13/`, `teacher/`, `marking/`, `year-11/` and every `crusty-old-buildings/` page (with `data-prefix="cob-"`). **Don't change `lms.js` without telling the LMS project.** If you do change it, bump `?v=` everywhere it is loaded.
- **Links in:** `teacher/resources.js` links to the home page, `1-1/`, `path2-1/`, `path3-1/` and `3-2/`. The root `index.html` links to the home page.

## 7. Cautions

- **Check with the HOD:** the standard names only **religious, philosophical and political** belief systems. Framing "aesthetic" and "socio-cultural" as ideologies is Nic's own approach (it appears in the 2016 task and the Ovid sample), not NZQA wording. A safe framing is "aesthetic and socio-cultural ideas and values, as ways into religious, political and philosophical belief systems". Check also the criteria paraphrase and the use of the 2016 perceptive checklist with the HOD before students see it.
- **Image licences:** Stupid Pots images still need a licence check before wider use.
- **Accuracy:** the lens drafts lean on standard scholarship (Boardman, Neer, Steiner, Lissarrague, Vickers and Gill, Taplin, Oakley, Shapiro, Burn, Vernant). Readings like Boardman's Peisistratos one are marked as debated. Check any claim before it goes live.
