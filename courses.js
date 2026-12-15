/* GGHS Classical Studies: all three courses (Year 11, 12, 13).
   Every page (year pages, My work, teacher page) reads this file.
   Content is PLACEHOLDER for now: replace the questions, booklet sections and overview text unit by unit.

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
     options  OPTIONAL: topics a student chooses between (see units/y13-id/tasks.js). The unit's own fields are the shared
              part everyone does; each option { id, name, about, site, booklet, sets } has its own tasks and tracker.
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
  window.optionUnit = (u, o) => Object.assign({}, u, { key: u.id + '/' + o.id, opt: o, booklet: o.booklet, sets: o.sets, folder: null, options: null });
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
  // A unit folder's tasks.js calls courseUnit(id, fields) to fill in that unit.
  window.courseUnit = (id, fields) => { Object.values(window.COURSES).forEach(c => c.units.forEach(u => { if (u.id === id) Object.assign(u, fields); })); };

  window.COURSES = {
    y11: {
      id: 'y11', year: 'Year 11', title: 'Year 11 Classical Studies', folder: 'y11',
      overview: 'Placeholder overview. This year we look at how people lived in Rome and Sparta, what the Romans believed, and the great myths of the Greeks.',
      units: [
        // Roman Society: four sets (subtabs) from the booklet. Doc tasks still to come: only Set 1 uses the existing y11-rs Doc.
        unit('y11-rs', 'Roman Society', 'Social Life', {
          terms: [1],
          booklet: ['1.1 What is Stratification?', '1.2 Stratification Systems', '2.1 Roman Class Structure', '2.2 Senatorial Class', '2.3 Equestrian Class', '2.4 Client-Patron Relationship', '3.1 Roman Slavery', '3.2 Slave Roles', '3.3 Slave Treatment', '4.1 Freedpersons', '4.2 Freedpersons Evidence',
            'G1.1 What is a Social Structure?', 'G1.2 Definitions', 'G1.3 Sociology of Gender', 'G1.4 Gender Conflict Theory', 'G2.1 Roman Familia', 'G2.2 Roman Paterfamilias', 'G2.3 Cultural Expectations', 'G3.1 Ah, Marital Bliss', 'G3.2 Why Marry?', 'G3.3 How to be a good Roman wife', 'G3.4 Roman Marriage'],
          sets: [
            { id: 's1', name: 'Set 1: Classes and patronage', about: 'The Roman class ladder and the client-patron relationship (booklet 1.1 to 2.4).',
              assess: 'y11-rs',
              mcq: { set: 'Set 1: Classes and patronage', qs: [
                { q: 'Which is the right order of Roman society, top to bottom?', o: ['Senators, equites, plebeians, freedpersons, slaves', 'Equites, senators, freedpersons, plebeians, slaves', 'Senators, plebeians, equites, slaves, freedpersons', 'Plebeians, senators, equites, freedpersons, slaves'], a: 0 },
                { q: 'What wealth did a man need to be a senator?', o: ['400,000 sesterces', '800,000 sesterces', '100,000 sesterces', 'No wealth was needed'], a: 1 },
                { q: 'Which class wore a tunic with a narrow purple stripe?', o: ['Senators', 'Equites', 'Plebeians', 'Freedmen'], a: 1 },
                { q: 'In the client-patron relationship, what did the client give?', o: ['Money and land', 'Political support, votes and service', 'Legal protection', 'A dowry'], a: 1 }
              ] },
              sa: [
                { task: 'Set 1 Q1', q: 'What is the difference between a closed and an open stratification system? Give one example of each.',
                  model: 'In a closed system there is little social mobility, so your place is fixed by birth. Slavery and caste systems are closed. In an open system people can move up or down more easily through achieved status, like education or work. A modern class system is open.',
                  checks: ['Says closed means little or no movement between layers', 'Says open means people can move up or down', 'Gives a correct example of each'] },
                { task: 'Set 1 Q2', q: 'How did the client-patron relationship benefit both the client and the patron?',
                  model: 'The client got protection and favours from the patron, such as money, food or someone to speak for them in court. The patron got political support: clients followed him around, voted the way he wanted and made him look powerful. This gave the patron more auctoritas.',
                  checks: ['Names a benefit for the client', 'Names a benefit for the patron', 'Links the patron’s benefit to power or reputation'] }
              ],
              dnd: { set: 'Set 1: Drag and drop', pairs: [
                ['Stratification', 'Ranking people in layers of a hierarchy'], ['Social mobility', 'How easily people move between layers'], ['Equites', 'Second class, needing 400,000 sesterces'], ['Dignitas', 'Reputation and honour of a person and their family'], ['Auctoritas', 'Influence built from reputation and clout']
              ] } },
            { id: 's2', name: 'Set 2: Slavery and freedpersons', about: 'Slave roles and treatment, manumission and freedpersons (booklet 3.1 to 4.2).',
              assess: null,
              mcq: { set: 'Set 2: Slavery and freedpersons', qs: [
                { q: 'About what share of Rome’s population were slaves in the early imperial period?', o: ['5%', '30%', '60%', '90%'], a: 1 },
                { q: 'Under Roman law, what were slaves?', o: ['Citizens with fewer rights', 'Property, not people', 'Members of the familia with full rights', 'Foreign allies'], a: 1 },
                { q: 'What could a freedman NOT do?', o: ['Vote', 'Own property', 'Run for public office', 'Marry'], a: 2 },
                { q: 'Which slave did Cicero free in 53 BCE to be his secretary?', o: ['Spartacus', 'Tiro', 'Hermes', 'Zosimus'], a: 1 }
              ] },
              sa: [
                { task: 'Set 2 Q1', q: 'Why did farm and mine slaves usually have a harder life than household slaves?',
                  model: 'Farm and mine slaves did hard physical labour and were punished severely. Masters saw them like farm animals and had less sympathy for them than for household slaves they saw every day. In the mines, slaves worked day and night and many died.',
                  checks: ['Describes the hard work or punishment', 'Explains the master’s distance or lack of sympathy', 'Gives a specific detail or source'] },
                { task: 'Set 2 Q2', q: 'Give two reasons a Roman owner might free (manumit) a slave.',
                  model: 'An owner might free a slave as a reward for hard work and loyal service, like Cicero freeing Tiro. Freedmen could vote, so a politician might free slaves to gain votes. It also encouraged other slaves to work hard in the hope of freedom.',
                  checks: ['Gives one correct reason', 'Gives a second, different reason', 'Supports one with an example'] }
              ],
              dnd: { set: 'Set 2: Drag and drop', pairs: [
                ['Dominus', 'Master, the owner of a slave'], ['Servus', 'A slave'], ['Libertus', 'A freedman or freedwoman'], ['Manumission', 'Freeing a slave'], ['Obsequium', 'The deference a freedperson owed their former owner']
              ] } },
            { id: 's3', name: 'Set 3: Gender and the familia', about: 'Theories of gender, the familia and the paterfamilias (gender 1.1 to 2.3).',
              assess: null,
              mcq: { set: 'Set 3: Gender and the familia', qs: [
                { q: 'In sociology, what is gender?', o: ['Biological differences between bodies', 'Cultural meanings of being masculine or feminine', 'A legal status', 'A type of class'], a: 1 },
                { q: 'Who was in the Roman familia?', o: ['Only blood relatives', 'Everyone under the paterfamilias’ power: children, wife and slaves', 'Only adult men', 'Only the people living in one room'], a: 1 },
                { q: 'What did patria potestas give the paterfamilias?', o: ['Power of life and death over his familia', 'A seat in the Senate', 'Freedom from tax', 'Control of the army'], a: 0 },
                { q: 'In Latin, what did virtus originally mean?', o: ['Kindness', 'Manliness', 'Wealth', 'Piety'], a: 1 }
              ] },
              sa: [
                { task: 'Set 3 Q1', q: 'How does conflict theory explain gender?',
                  model: 'Conflict theory sees society as a struggle between groups for power and resources. For gender, it argues that men try to keep power and privilege at the expense of women. So gender roles are not natural: they keep men on top.',
                  checks: ['Says society is a struggle for power between groups', 'Says men keep power over women', 'Links this to gender roles'] },
                { task: 'Set 3 Q2', q: 'What power did the paterfamilias have, and how did his family owe him pietas?',
                  model: 'The paterfamilias was the oldest male and head of the familia. By law he had patria potestas, including the power of life and death over his wife, children and slaves. In return for protecting them, they owed him pietas: total obedience and dutiful respect.',
                  checks: ['Says who the paterfamilias was', 'Describes his power (patria potestas)', 'Explains pietas as the family’s duty to him'] }
              ],
              dnd: { set: 'Set 3: Drag and drop', pairs: [
                ['Familia', 'Everyone under the power of the male head'], ['Paterfamilias', 'The male head of the familia'], ['Patria potestas', 'A father’s legal power over his family'], ['Pietas', 'Dutiful respect owed to gods, country and kin'], ['Mos maiorum', 'The customs of the ancestors']
              ] } },
            { id: 's4', name: 'Set 4: Roman marriage', about: 'Why Romans married and what made a good Roman wife (gender 3.1 to 3.4).',
              assess: null,
              mcq: { set: 'Set 4: Roman marriage', qs: [
                { q: 'What was the main purpose of Roman marriage?', o: ['Love', 'Producing legitimate male heirs and joining families', 'Getting out of slavery', 'Religious duty only'], a: 1 },
                { q: 'At about what age were Roman girls usually married?', o: ['10 to 11', '13 to 14', '18 to 19', '25 to 30'], a: 1 },
                { q: 'Who usually arranged a marriage?', o: ['The bride', 'The priests', 'The parents of both families', 'The emperor'], a: 2 },
                { q: 'In the old law, what could a husband do if he caught his wife with another man?', o: ['Divorce her only', 'Fine her', 'Have her put to death without trial', 'Nothing'], a: 2 }
              ] },
              sa: [
                { task: 'Set 4 Q1', q: 'Why did Romans marry? Give two reasons.',
                  model: 'Marriage was a legal contract to grow the family and produce legitimate male heirs. It was also arranged for social or financial gain, so both families got money (the dowry), influence or connections.',
                  checks: ['Mentions heirs or growing the family', 'Mentions social or financial gain, such as the dowry', 'Says marriages were arranged by families'] },
                { task: 'Set 4 Q2', q: 'What qualities made a good Roman wife? Use one source.',
                  model: 'A good wife loved and obeyed her husband, bore children and ran the household. Claudia’s tomb says she loved her husband with all her heart and bore two sons. Pliny praises his wife for being clever, modest and loving him.',
                  checks: ['Names at least two qualities', 'Links one quality to her husband and one to the household', 'Uses a named source'] }
              ],
              dnd: { set: 'Set 4: Drag and drop', pairs: [
                ['Dowry', 'Money or property a bride brought to the marriage'], ['Matrona', 'A respectable married woman running the household'], ['Legitimate heir', 'A son born within a lawful marriage'], ['Arranged marriage', 'A match chosen by both families'], ['Mourning period', 'About 10 months a widow waited before remarrying']
              ] } }
          ]
        }),
        unit('y11-ss', 'Spartan Society', 'Social Life', { terms: [1] }),
        // Roman Religion is a folder unit: its unit page and task list live in units/y11-rr/.
        unit('y11-rr', 'Roman Religion', 'Beliefs', { terms: [2], folder: 'units/y11-rr/', v: 3 }),
        unit('y11-cm', 'Creation Myth', 'Beliefs', { terms: [2] }),
        unit('y11-ar', 'Argonautika', 'Myth', { terms: [3], assess: null, exam: true }),
        unit('y11-gm', 'Gender and Myth', 'Myth', { terms: [3], mcq: { set: 'Retrieval set 1', qs: [
          { q: 'In Hesiod, who is the first woman?', o: ['Helen', 'Pandora', 'Penelope', 'Medea'], a: 1 },
          { q: 'Which goddess was born from the head of Zeus?', o: ['Hera', 'Aphrodite', 'Athena', 'Artemis'], a: 2 },
          { q: 'Who is Penelope’s husband?', o: ['Agamemnon', 'Achilles', 'Odysseus', 'Menelaus'], a: 2 },
          { q: 'Which archaic poet wrote the Theogony?', o: ['Homer', 'Hesiod', 'Sappho', 'Pindar'], a: 1 }
        ] }, sa: [{ task: 'Short answer 1', q: 'Describe one way Pandora is presented in Hesiod.' }] })
      ]
    },
    y12: {
      id: 'y12', year: 'Year 12', title: 'Year 12 Classical Studies', folder: 'y12',
      overview: 'Placeholder overview. This year we study Greek belief systems, Homeric epic and the fall of the Roman Republic.',
      units: [
        unit('y12-gr', 'Greek Religion', 'Belief Systems', { terms: [1] }),
        unit('y12-dv', 'Deviance', 'Belief Systems', { terms: [1] }),
        unit('y12-il', 'Iliad vs Troy', 'Homeric Epic', { terms: [2] }),
        unit('y12-dr', 'Death of the Roman Republic', 'Death of the Roman Republic', { terms: [2, 3] })
      ]
    },
    y13: {
      id: 'y13', year: 'Year 13', title: 'Year 13 Classical Studies', folder: 'y13',
      overview: 'Placeholder overview. In Term 1 you choose Medusa or the Odyssey through time. In Term 2 everyone studies ideologies, through Greek vase painting or Pompeii. Term 3 is Alexander the Great, for the exam.',
      // Course selector hub (pilot): picks lists the choices students make on the "Choose my units" tab.
      // Units in a pick group appear on a student's page only if they picked them; every other unit is compulsory.
      // A unit with options (Ideologies) also shows its topic choice on the hub.
      picks: [{ id: 'y13-t1', name: 'Term 1 unit', term: 1, units: ['y13-me', 'y13-ot'], about: 'Choose one unit for Term 1.' }],
      units: [
        unit('y13-me', 'Medusa', 'Medusa', { terms: [1], blurb: 'Placeholder: the many faces of Medusa, from monster to symbol.' }),
        unit('y13-ot', 'Odyssey through Time', 'Odyssey through Time', { terms: [1], blurb: 'Placeholder: Homer’s Odyssey and how it has been retold since.' }),
        unit('y13-id', 'Ideologies', 'Ideologies', { terms: [2], folder: 'units/y13-id/', v: 2, blurb: 'Compulsory. Study ideas and values through one topic: Greek vase painting or Pompeii.' }),
        unit('y13-al', 'Alexander the Great', 'Alexander the Great', { terms: [3], assess: null, exam: true, blurb: 'Compulsory. Assessed in the external exam.' })
      ]
    }
  };

  // Load each unit folder's task list now (before the page's own scripts run), so every page sees the full unit.
  Object.values(window.COURSES).forEach(c => c.units.forEach(u => {
    if (u.folder) document.write('<script src="' + window.unitPath(u, 'tasks.js') + '?v=' + (u.v || 1) + '"><\/script>');
  }));
})();
