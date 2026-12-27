/* GGHS Classical Studies: all three courses (Year 11, 12, 13).
   Every page (year pages, My work, teacher page) reads this file.
   Each course's overview (Course overview tab): intro paragraphs, big questions, a line about each unit, and the exams.
   The assessment table there takes the internals from each unit's taskInfo.standard, so only exams are listed here
   (how: what to say when not everybody sits it).

   Each unit:
     id       short id, used in the Sheet (never change it once students have used it)
     name     tab name
     group    the bigger topic it sits in (shown on the course overview)
     booklet  the paper booklet's sections, in order: these are the nodes the tracker moves along
     assess   the assessment Doc id in server/Code.gs ASSESS, or null (for example an exam unit)
     mcq      sample multiple choice: { set, qs: [{ q, o: [options], a: index of right option }] }
     sa       short answers: [{ task, q, model?, checks? }]  (model + checks turn on the self-check after submitting)
     dnd      drag and drop, match terms to meanings: { set, pairs: [[term, meaning], ...] }
     terms    which school terms the unit runs in, e.g. [1] or [2, 3] for a unit that spans two terms.
              A spanning unit shows under each of its terms. Keep units in teaching order (the tracker counts earlier units as done).
     folder   OPTIONAL: a unit folder, e.g. 'units/y11-rr/', holding content.html (the unit page, loaded into the unit tab)
              and tasks.js (the task list). See units/y11-rr/tasks.js.
     site     OPTIONAL (folder units): the unit's own booklet pages, e.g. 'units/y11-rr/', with pages [{ id, url, name }],
              one per booklet section in tracker order. The year page shows them in a Coursework tab, with only the assessment
              Docs in an Assessment tab. Built by tools/unit-pages/build.py from the folder's pages.txt.
     taskInfo OPTIONAL (units with site): the assessment task, question prompts, schedule and exemplar, shown above the Doc in the
              Assessment tab (see units/y11-rr/tasks.js). tools/assessment-doc.js makes the Doc's template from it.
     options  OPTIONAL: topics a student chooses between (see units/y13-id/tasks.js). The unit's own fields are the shared
              part everyone does; each option { id, name, about, site, booklet, sets, taskInfo } has its own tasks and tracker.
              The student's choice is saved on the server; the teacher can change it on the teacher page.
     sets     OPTIONAL: split the unit into sets, shown as subtabs inside the unit tab. Each set has its own
              { id, name, about, assess, mcq, sa }. Short-answer task names must be different across sets.
              { ..., dnd } too. A unit with sets ignores its own assess, mcq and sa; a set without dnd uses the unit's dnd.
*/
(() => {
  const sections = n => Array.from({ length: n }, (_, i) => 'Section ' + (i + 1));
  const mcq = name => ({ set: 'Retrieval set 1', qs: [
    { q: `Sample question 1 for ${name}. Which option is right?`, o: ['Option A (right)', 'Option B', 'Option C', 'Option D'], a: 0 },
    { q: `Sample question 2 for ${name}. Which option is right?`, o: ['Option A', 'Option B (right)', 'Option C', 'Option D'], a: 1 },
    { q: `Sample question 3 for ${name}. Which option is right?`, o: ['Option A', 'Option B', 'Option C (right)', 'Option D'], a: 2 }
  ] });
  const sa = name => [{ task: 'Short answer 1', q: `Sample short answer for ${name}: explain one key idea from this unit in two or three sentences.` }];
  const dnd = () => ({ set: 'Drag and drop 1', pairs: [
    ['Term 1', 'Meaning of term 1'], ['Term 2', 'Meaning of term 2'], ['Term 3', 'Meaning of term 3'], ['Term 4', 'Meaning of term 4']
  ] });
  const unit = (id, name, group, extra) => Object.assign({ id, name, group, booklet: sections(5), assess: id, mcq: mcq(name), sa: sa(name), dnd: dnd() }, extra || {});

  // Every unit as a list of sets (a unit without sets is one set), and every assessment Doc id it uses.
  window.unitSets = u => u.sets ? u.sets.map(s => Object.assign({ dnd: u.dnd }, s)) : [{ id: 'main', name: '', about: '', assess: u.assess, mcq: u.mcq, sa: u.sa, dnd: u.dnd }];
  // An option (topic) as a unit-like object, so the same cards can draw it. key keeps its set tabs apart from the shared part.
  window.optionUnit = (u, o) => Object.assign({}, u, { key: u.id + '/' + o.id, opt: o, booklet: o.booklet, sets: o.sets, pages: o.pages, taskInfo: o.taskInfo, folder: null, options: null });
  // Shared sets, then every option's sets (named with the option), for the teacher page and My work.
  window.unitSetsAll = (u, only) => window.unitSets(u).concat(...(u.options || []).filter(o => !only || o.id === only)
    .map(o => window.unitSets(window.optionUnit(u, o)).map(s => Object.assign({}, s, { name: o.name + (s.name ? ': ' + s.name : ''), option: o.id }))));
  window.unitAssess = u => window.unitSetsAll(u).map(s => s.assess).filter(Boolean);
  window.unitSa = u => [].concat(...window.unitSetsAll(u).map(s => s.sa));
  // Terms: every course has Term 1 to 3. termLabel gives 'Term 2' or 'Terms 2 to 3' for a spanning unit.
  window.TERMS = [1, 2, 3];
  window.termLabel = u => { const t = u.terms || []; return !t.length ? 'Term not set' : t.length === 1 ? 'Term ' + t[0] : 'Terms ' + t[0] + ' to ' + t[t.length - 1]; };
  window.termUnits = (c, t) => c.units.filter(u => (u.terms || []).indexOf(t) >= 0);
  // Course selector: which pick group a unit belongs to, and the units a student sees (choices = { groupId: unitId }).
  // With choices null (not signed in or still loading) every unit shows.
  window.pickOf = (c, u) => (c.picks || []).find(p => p.units.indexOf(u.id) >= 0);
  window.myUnits = (c, choices) => choices ? c.units.filter(u => { const p = window.pickOf(c, u); return !p || choices[p.id] === u.id; }) : c.units;
  // Site root (where courses.js lives), so pages in any folder can reach units/<id>/.
  window.SITE_ROOT = (document.currentScript && document.currentScript.src || '').replace(/courses\.js.*$/, '');
  window.unitPath = (u, file) => window.SITE_ROOT + u.folder + file;
  // Where a unit's (or topic's) End of unit page is, from the site root: endpage: true = end/ in its own site, or the page's address.
  window.endUrl = u => u.endpage === true ? u.site + 'end/' : u.endpage || '';
  // The pages with questions to send. read: 1 on a page in tasks.js = nothing to send there, so it is never counted as missing.
  window.askPages = x => (x.pages || []).filter(p => !p.read);
  // A unit folder's tasks.js calls courseUnit(id, fields) to fill in that unit.
  window.courseUnit = (id, fields) => { Object.values(window.COURSES).forEach(c => c.units.forEach(u => { if (u.id === id) Object.assign(u, fields); })); };

  window.COURSES = {
    y11: {
      id: 'y11', year: 'Year 11', title: 'Year 11 Classical Studies', folder: 'y11',
      overview: {
        intro: [
          'So, this year is about how people in Greece & Rome lived, what they believed, & the stories they told to explain it all. We start with people. Who had the power in Rome & Sparta, who didn’t, & what was expected of you if you were born a slave, a senator, a wife or a Spartan? Then we look at belief: how the Romans kept their gods on side, & how the Greeks & the Norse thought that the world began. Then we finish with myth: Jason & the Argonauts, & the women that Greek writers loved to blame for everything.',
          'Have you never done Classics before? That is fine. You will read a lot of what ancient writers said for themselves. So you will also learn to be suspicious: who wrote this, why, & how far can we trust them?'
        ],
        questions: ['Who had power in Rome & Sparta, & how did they hang on to it?', 'What did people get out of their religion, & what did the state get out of it?', 'Why does everybody need a story about how the world began?', 'What do myths tell us about how men & women were meant to behave?'],
        units: {
          'y11-rs': 'Senators, equestrians, slaves & freedpersons, & how clients & patrons used each other. Then the familia: the power of the paterfamilias, slavery & freedom, & what made a good Roman wife (according to Roman men).',
          'y11-ss': 'Spartiates, perioikoi & helots. How the agoge turned boys into soldiers, how Spartan girls were brought up, & why you would not want to annoy a Spartan mother.',
          'y11-rr': 'What is religion? Then the Roman version: early spirits, the gods, prayer, sacrifice, reading the future (sometimes with chickens), the Vestals, & religion at home.',
          'y11-cm': 'Hesiod’s Greek gods beside the Norse gods of Snorri’s Edda. How the world began, where evil came from (Pandora & Loki), & the wars of the gods, right up to Ragnarok. What is the same & what is different?',
          'y11-ar': 'Apollonius’ story of Jason, the Argonauts & Medea, book by book. Is Jason much of a hero? You decide, as this is the one that you write about in the exam.',
          'y11-gm': 'What does it mean to say that society makes gender? Then we meet the women: Semonides’ list of awful wives, Hesiod’s Pandora, Clytemnestra, Medea & the women of the Bacchae.'
        },
        exams: [{ unit: 'y11-ar', std: 'Achievement Standard 91200: Examine ideas and values of the classical world', credits: 4 }]
      },
      // Only the units' own badge systems go here. Separate games go on the Games page instead: see games/list.js.
      // Games Overview on the Course overview tab: one button per game. A game with no url shows as "Coming soon".
      // To switch a game on, give it url: (from the site root) and delete soon.
      // Live standing on the button: id + live: (the game's script, from the site root). The script, loaded with data-live,
      // registers window.GAMES[id] = { live: portal => [{ k: 'Label', v: 'value' }, ...] } (portal = SP.call('portal') result).
      // See the end of units/y11-rs/game.js.
      games: [
        { name: 'Dignitas', unit: 'Roman Society', about: 'Climb from slave to proconsul and pick your husbands from face-down cards.', url: 'units/y11-rs/dignitas/', id: 'y11-rs', live: 'units/y11-rs/game.js?v=21' },
        { name: 'With It or On It', unit: 'Spartan Society', about: 'You are a Spartan mother. Raise a son, flip the coin of fate, and win glory or shame.', url: 'units/y11-ss/mother/', id: 'y11-ss', live: 'units/y11-ss/game.js?v=21' },
        // The four below share units/badge-game.js (loaded by y11/index.html); each unit's story is its own game.js.
        { name: 'Dead Men’s Sandals', unit: 'Roman Religion', about: 'You sweep the temple, and you only move up when somebody dies. They keep dying. They don’t leave.', url: 'units/y11-rr/rank/', id: 'y11-rr-rank', live: 'units/y11-rr/game.js?v=21' },
        { name: 'Something Is Eating the Universe', unit: 'Creation Myth', about: 'It’s you. You are a very hungry speck. Mind what you swallow, because some of it kicks.', url: 'units/y11-cm/rank/', id: 'y11-cm-rank', live: 'units/y11-cm/game.js?v=21' },
        { name: 'I Was Definitely There', unit: 'Argonautika', about: 'You rowed next to the bucket. Now tell the story your way, and see if anybody believes you.', url: 'units/y11-ar/rank/', id: 'y11-ar-rank', live: 'units/y11-ar/game.js?v=21' },
        { name: 'The Clay Answers Back', unit: 'Gender and Myth', about: 'You are being made into the first woman, and some men have come to tell you what you’re like.', url: 'units/y11-gm/rank/', id: 'y11-gm-rank', live: 'units/y11-gm/game.js?v=21' }
      ],
      units: [
        // Roman Society is a folder unit (booklet pages + assessment Doc): see units/y11-rs/.
        unit('y11-rs', 'Roman Society', 'Social Life', { terms: [1], folder: 'units/y11-rs/', v: 4 }),
        // Spartan Society is a folder unit (booklet pages + assessment Doc): see units/y11-ss/.
        unit('y11-ss', 'Spartan Society', 'Social Life', { terms: [1], folder: 'units/y11-ss/', v: 4 }),
        // Roman Religion is a folder unit: its unit page and task list live in units/y11-rr/.
        unit('y11-rr', 'Roman Religion', 'Beliefs', { terms: [2], folder: 'units/y11-rr/', v: 9 }),
        // Creation Myths is a folder unit (booklet pages + assessment Doc): see units/y11-cm/.
        unit('y11-cm', 'Creation Myth', 'Beliefs', { terms: [2], folder: 'units/y11-cm/', v: 5 }),
        // Argonautika is a folder unit (booklet pages; exam unit, so no assessment Doc): see units/y11-ar/.
        unit('y11-ar', 'Argonautika', 'Myth', { terms: [3], assess: null, exam: true, folder: 'units/y11-ar/', v: 4 }),
        // Gender and Myth is a folder unit (booklet pages + assessment Doc): see units/y11-gm/.
        unit('y11-gm', 'Gender and Myth', 'Myth', { terms: [3], folder: 'units/y11-gm/', v: 4 })
      ]
    },
    y12: {
      id: 'y12', year: 'Year 12', title: 'Year 12 Classical Studies', folder: 'y12',
      overview: {
        intro: [
          'So, this year is about what people in the ancient world held sacred, what they were afraid of, & what they were ready to die for. We start with belief: what did Greek religion do for the people who took part in it? Then the other side of it: the demons, witches, ghosts & curses that a society calls deviant. Next is Homer’s Iliad, the wrath of Achilles & the values behind it, & then the 2004 film Troy, which changed quite a lot. We finish in Rome & watch the Republic fall apart over about a hundred years, from the Gracchi to Augustus.',
          'You will read ancient sources next to modern scholars, & the scholars don’t agree with each other. Your job is to decide who has the better argument & to back it up with evidence. Are you new to Classics this year? That is fine, as every unit starts from the beginning.'
        ],
        questions: ['What does religion do for a society, & what does it mean to the people in it?', 'Who gets to decide what is deviant, & what do they get out of it?', 'What is worth dying for, & does Achilles change his mind?', 'Why did the Republic fall, & could anybody have saved it?'],
        units: {
          'y12-gr': 'Sanctuaries, cults, sacrifice, gods & heroes, Athena’s birthday party (the Panathenaea), the Mysteries of Demeter, & religion in the oikos. We read it all through two theories: functionalism & symbolic interactionism.',
          'y12-dv': 'How does a society decide who is deviant, & why? First the daevas, who were gods to some people & demons to others. Then the sorcery, witches, ghosts, necromancy & curses of the Greek & Roman world.',
          'y12-il': 'The Iliad through the values of its heroes: timē, kleos, aidōs, xenia & pity. Then Petersen’s film Troy: what is kept, what is changed, what is cut & what is added. And why?',
          'y12-dr': 'The Gracchi, Marius & Sulla, Pompey & Crassus, Caesar & the Ides of March, then Octavian against Antony & Cleopatra. Your internal is on the Battle of Actium, & there is an exam as well.'
        },
        exams: [
          { unit: 'y12-il', std: 'Achievement Standard 91200: Examine ideas and values of the classical world', credits: 4, how: 'Exam: optional, if you are new to Classics' },
          { unit: 'y12-il', std: 'Achievement Standard 91394: Analyse ideas and values of the classical world (Level 3)', credits: 4, how: 'Exam: if you did 91200 in Year 11' },
          { unit: 'y12-dr', std: 'Achievement Standard 91203: Examine socio-political life in the classical world', credits: 6, how: 'Exam: everyone' }
        ],
        note: 'Everybody sits the 91203 exam on the Death of the Roman Republic. Then there is the Iliad. If you did 91200 in Year 11 you sit 91394. If you are new to Classics this year you can choose to sit 91200.'
      },
      // The units' badge systems (units/badge-game.js + each unit's own game.js). Separate games go in games/list.js.
      games: [
        { name: 'The Goat Who Lived', unit: 'Greek Religion', about: 'You are a goat in the queue for the altar. Get further from the knife with every quiz you pass.', url: 'units/y12-gr/rank/', id: 'y12-gr-rank', live: 'units/y12-gr/game.js?v=21' },
        { name: 'The Witch’s Apprentice', unit: 'Deviance', about: 'Learn a spell every time. Some go wrong and stay wrong. A very rude weasel is judging you.', url: 'units/y12-dv/rank/', id: 'y12-dv-rank', live: 'units/y12-dv/game.js?v=21' },
        { name: 'Glory or Home?', unit: 'Iliad vs Troy', about: 'You are nobody, at Troy, with your brother’s spear. Die famous or live long. You can’t have both.', url: 'units/y12-il/rank/', id: 'y12-il-rank', live: 'units/y12-il/game.js?v=21' },
        { name: 'Who Do You Owe?', unit: 'Death of the Roman Republic', about: 'Go from cabbages to running Rome on loans and favours. One day they all want them back.', url: 'units/y12-dr/rank/', id: 'y12-dr-rank', live: 'units/y12-dr/game.js?v=21' }
      ],
      units: [
        // Every Year 12 unit is a folder unit (booklet pages + assessment Doc): see units/y12-gr/, y12-dv/, y12-il/, y12-dr/.
        unit('y12-gr', 'Greek Religion', 'Belief Systems', { terms: [1], folder: 'units/y12-gr/', v: 4 }),
        unit('y12-dv', 'Deviance', 'Belief Systems', { terms: [1], folder: 'units/y12-dv/', v: 4 }),
        unit('y12-il', 'Iliad vs Troy', 'Homeric Epic', { terms: [2], folder: 'units/y12-il/', v: 11 }),
        unit('y12-dr', 'Death of the Roman Republic', 'Death of the Roman Republic', { terms: [2, 3], folder: 'units/y12-dr/', v: 6 })
      ]
    },
    y13: {
      id: 'y13', year: 'Year 13', title: 'Year 13 Classical Studies', folder: 'y13',
      overview: {
        intro: [
          'So, this year is about ideas that last & people who left a mark. In Term 1 you choose one story & follow it through time: Medusa, the Odyssey or the underworld. Every later writer or artist takes what they want from the ancient world & changes the rest. What did they keep, what did they change, & why? In Term 2 everybody studies ideologies, the political, religious & philosophical ideas that people lived by, through a topic that you choose. Then in Term 3 it is Alexander the Great, for the exam.',
          'You get more choice this year, & you have to do more of the thinking. So you will build your own arguments & use modern scholars, & you may disagree with them if the evidence lets you. Virgil’s Aeneid is there as well as an optional extra: for Scholarship, & for the 91394 exam if you haven’t done that standard already. So is Roman art & architecture, for the 91395 exam.'
        ],
        questions: ['Why do some ancient stories never go away, & what changes each time somebody tells them again?', 'What ideas did people in the ancient world live by, & who did those ideas suit?', 'How much can one person change the world?', 'How far can we trust a book that was written hundreds of years after it all happened?'],
        units: {
          'y13-me': 'Medusa, from the first scary Gorgons to modern art. Is she a monster, a victim or something else? And who got to decide?',
          'y13-ot': 'Odysseus takes ten years to get home. We follow him book by book, & then see what Virgil’s Aeneid, the comic The Infinite Horizon & Nolan’s film The Odyssey each did with it.',
          'y13-uw': 'What happens when you die? The Greeks, the Romans & Dante each give an answer, & each one knew the answer before it. It also has a very silly play about frogs.',
          'y13-id': 'The political, religious & philosophical ideas that people lived by, through one topic that you choose: Greek vase painting, Pompeii, Ovid, Aristophanes, Plato or Ancient Greece.',
          'y13-al': 'From Philip’s Macedon to Alexander’s death in Babylon: the battles, the murders & the mutinies. There was once a whole library of books by people who knew him, & every one of them is lost. So how far can we believe what we have left?',
          'y13-vi': 'All twelve books of the Aeneid: Troy, Dido, the underworld & the war in Italy, with the scholars arguing about them. Only if you want to do it.',
          'y13-ra': 'What were Roman buildings, statues & floors saying, & who was paying them to say it? From the Ara Pacis to the Pantheon. Only if you want to do it.'
        },
        exams: [
          { unit: 'y13-al', std: 'Achievement Standard 91396: Analyse the impact of a significant historical figure on the classical world', credits: 6 },
          { unit: 'y13-vi', std: 'Achievement Standard 91394: Analyse ideas and values of the classical world', credits: 4, how: 'Exam: optional, if you haven’t done 91394 already' },
          { unit: 'y13-ra', std: 'Achievement Standard 91395: Analyse the significance of a work(s) of art in the classical world', credits: 4, how: 'Exam: optional' }
        ],
        note: 'You do one Term 1 unit & one Ideologies topic, so each of those counts once. Virgil is optional: it is for Scholarship, & for 91394 if you didn’t do that standard on the Iliad in Year 12. Roman art & architecture is optional too: it is for 91395 & for Scholarship.'
      },
      // The units' badge systems (units/badge-game.js + each unit's own game.js). Separate games go in games/list.js.
      games: [
        { name: 'Mind the Crew', unit: 'Odyssey through Time', about: 'Twelve ships, six hundred men and one crew list. Get as many of them home as you can.', url: 'units/y13-ot/rank/', id: 'y13-ot-rank', live: 'units/y13-ot/game.js?v=21' },
        { name: 'Bad Hair Day', unit: 'Medusa', about: 'You touched something in a museum. Every part grows a new snake in your hair, and they don’t get on.', url: 'units/y13-me/rank/', id: 'y13-me-rank', live: 'units/y13-me/game.js?v=21' },
        { name: 'Lost Property', unit: 'The Underworld through Time', about: 'Run the lost property desk of the underworld for three thousand years. People will come back for things.', url: 'units/y13-uw/rank/', id: 'y13-uw-rank', live: 'units/y13-uw/game.js?v=21' },
        { name: 'Too Close to the King', unit: 'Alexander the Great', about: 'Go from the stable to the seat next to Alexander. The people who sit there keep disappearing.', url: 'units/y13-al/rank/', id: 'y13-al-rank', live: 'units/y13-al/game.js?v=21' },
        { name: 'What Are You Now?', unit: 'Ideologies: Ovid', about: 'The gods keep turning you into things. The only bit that never changes is your eyebrows.', url: 'units/y13-id-ovid/rank/', id: 'y13-id-ovid-rank', live: 'units/y13-id-ovid/game.js?v=21' },
        { name: 'Back Row of the Chorus', unit: 'Ideologies: Aristophanes', about: 'Start as the back end of a frog. End up insulting the most powerful man in Athens.', url: 'units/y13-id-aristophanes/rank/', id: 'y13-id-aristophanes-rank', live: 'units/y13-id-aristophanes/game.js?v=21' },
        { name: 'Out of the Cave', unit: 'Ideologies: Plato', about: 'Climb up to the light, then go back down and tell the others. They won’t thank you.', url: 'units/y13-id-plato/rank/', id: 'y13-id-plato-rank', live: 'units/y13-id-plato/game.js?v=21' },
        { name: 'Application Refused', unit: 'Ideologies: Ancient Greece', about: 'You’ve been trying to become a citizen since the Bronze Age. There’s a problem with your form.', url: 'units/y13-id-greece/rank/', id: 'y13-id-greece-rank', live: 'units/y13-id-greece/game.js?v=21' },
        { name: 'Hold This a Minute', unit: 'Virgil’s Aeneid (optional)', about: 'You’re in Virgil’s poem, and you’re there to carry things. Everybody hands you something. Nobody comes back for it.', url: 'units/y13-vi/rank/', id: 'y13-vi-rank', live: 'units/y13-vi/game.js?v=21' },
        { name: 'Whose Head Is It Today?', unit: 'Roman Art and Architecture (optional)', about: 'You’re a marble statue in Rome. People keep changing your head. There’s a pigeon, and he’s got views.', url: 'units/y13-ra/rank/', id: 'y13-ra-rank', live: 'units/y13-ra/game.js?v=21' }
      ],
      // Course selector hub (pilot): picks lists the choices students make on the "Choose my units" tab.
      // Units in a pick group appear on a student's page only if they picked them; every other unit is compulsory.
      // A unit with options (Ideologies) also shows its topic choice on the hub.
      picks: [{ id: 'y13-t1', name: 'Term 1 unit', term: 1, units: ['y13-me', 'y13-ot', 'y13-uw'], about: 'Choose one unit for Term 1.' }],
      units: [
        // Odyssey through Time and Alexander the Great are folder units (booklet pages): see units/y13-ot/ and units/y13-al/.
        unit('y13-me', 'Medusa', 'Medusa', { terms: [1], folder: 'units/y13-me/', v: 7, blurb: 'Medusa from Archaic monster to modern symbol: her myth, Greek and Roman art, the Renaissance and today.' }),
        unit('y13-ot', 'Odyssey through Time', 'Odyssey through Time', { terms: [1], folder: 'units/y13-ot/', v: 8, blurb: 'Homer’s Odyssey, and how Virgil’s Aeneid, the comic The Infinite Horizon and Nolan’s film The Odyssey retold it.' }),
        unit('y13-uw', 'The Underworld through Time', 'The Underworld through Time', { terms: [1], folder: 'units/y13-uw/', v: 3, blurb: 'What happens when you die? Homer, Virgil, Ovid and Dante, and how each one used the underworld of the poets before.' }),
        unit('y13-id', 'Ideologies', 'Ideologies', { terms: [2], folder: 'units/y13-id/', v: 14, blurb: 'Compulsory. Study ideas and values through one topic: Greek vase painting, Pompeii, Ovid’s Metamorphoses, Aristophanes, Plato or Ancient Greece.' }),
        unit('y13-al', 'Alexander the Great', 'Alexander the Great', { terms: [3], assess: null, exam: true, folder: 'units/y13-al/', v: 6, blurb: 'Compulsory. Assessed in the external exam.' }),
        // Virgil is an optional extra beside Alexander (Nic, 24 Dec 2026). optional: true keeps it out of “Compulsory”, out of the next unit on the home page,
        // and out of who needs a hand on the teacher page until a student sends something from it.
        unit('y13-vi', 'Virgil’s Aeneid', 'Virgil’s Aeneid', { terms: [3], assess: null, exam: true, optional: true, folder: 'units/y13-vi/', v: 3, blurb: 'Optional extra beside Alexander the Great, for Scholarship, and for the external exam (91394) if you haven’t done that standard already.' }),
        // Roman art and architecture: asked for by Nic, 24 Dec 2026. The year, the standard and “optional” are Claude’s choice, for Nic to check.
        unit('y13-ra', 'Roman Art and Architecture', 'Roman Art and Architecture', { terms: [3], assess: null, exam: true, optional: true, folder: 'units/y13-ra/', v: 1, blurb: 'Optional extra beside Alexander the Great, for the external exam on works of art (91395) and for Scholarship.' })
      ]
    }
  };

  // Load each unit folder's task list now (before the page's own scripts run), so every page sees the full unit.
  Object.values(window.COURSES).forEach(c => c.units.forEach(u => {
    if (u.folder) document.write('<script src="' + window.unitPath(u, 'tasks.js') + '?v=' + (u.v || 1) + '"><\/script>');
  }));
})();
// An announcement as typed (year pages and the teacher page): safe to show, line breaks kept, web addresses made into links.
window.noticeText = t => '<div class="ntext">' + String(t == null ? '' : t).split(/(https?:\/\/[^\s<>"']*[^\s<>"'.,;:!?)\]])/).map((x, i) => {
  const e = x.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  return i % 2 ? `<a href="${e}" target="_blank" rel="noopener">${e}</a>` : e; }).join('') + '</div>';
