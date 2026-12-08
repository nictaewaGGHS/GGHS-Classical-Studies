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
  window.unitAssess = u => window.unitSets(u).map(s => s.assess).filter(Boolean);
  window.unitSa = u => [].concat(...window.unitSets(u).map(s => s.sa));

  window.COURSES = {
    y11: {
      id: 'y11', year: 'Year 11', title: 'Year 11 Classical Studies', folder: 'y11',
      overview: 'Placeholder overview. This year we look at how people lived in Rome and Sparta, what the Romans believed, and the great myths of the Greeks.',
      units: [
        // Roman Society: four sets (subtabs) from the booklet. Doc tasks still to come: only Set 1 uses the existing y11-rs Doc.
        unit('y11-rs', 'Roman Society', 'Social Life', {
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
        unit('y11-ss', 'Spartan Society', 'Social Life'),
        // TEST: Roman Religion uses sets (subtabs). Content from the Year 11 unit content plan (not yet approved).
        unit('y11-rr', 'Roman Religion', 'Beliefs', {
          booklet: ['1 What is Religion?', '2 Early Beliefs', '3 Roman Gods', '4 Prayer', '5 Sacrifice', '6 Divination', '7 Public Religion', '8 Private Religion'],
          sets: [
            { id: 's1', name: 'Set 1: Beliefs and sacrifice', about: 'Questions on what religion is, early beliefs, the Roman gods, prayer and sacrifice (booklet sections 1 to 5).',
              assess: 'y11-rr',
              mcq: { set: 'Set 1: Beliefs and sacrifice', qs: [
                { q: 'What did early Romans call the spirits that controlled harvests, trade and health?', o: ['Lares', 'Numina', 'Manes', 'Penates'], a: 1 },
                { q: 'What is belief in many gods called?', o: ['Monotheism', 'Polytheism', 'Animism', 'Functionalism'], a: 1 },
                { q: 'Which animals made up the suovetaurilia?', o: ['Pig, ram and bull', 'Goat, dog and horse', 'Hen, sheep and ox', 'Bull, horse and goat'], a: 0 }
              ] },
              sa: [
                { task: 'Set 1 Q1', q: 'How did Durkheim explain the difference between the sacred and the profane? Give an example.',
                  model: 'Durkheim said every religion divides the world into two parts. The sacred is set apart from everyday life and treated with awe and respect, and there are rules about how to approach it. The profane is the ordinary, everyday world. For example, a Roman temple and its altar were sacred, so only the right people could approach them in the right way, while the market next door was profane.',
                  checks: ['Says the sacred is set apart and treated with awe or respect', 'Says the profane is ordinary, everyday life', 'Gives a clear example and says which side it is on'] },
                { task: 'Set 1 Q2', q: 'Why did a sacrificial victim have to be perfect, and what happened if the ritual went wrong?',
                  model: 'The victim had to be perfect because the gods deserved the best. A flawed animal would insult them and could break the pax deorum, the good relationship between Rome and the gods. If anything went wrong, such as a word said wrongly or the animal struggling, the whole ritual had to be started again from the beginning.',
                  checks: ['Explains that the gods had to be given the best', 'Links this to keeping the pax deorum', 'Says the ritual had to be done again if something went wrong'] }
              ],
              dnd: { set: 'Set 1: Drag and drop', pairs: [
                ['Numina', 'Spirits believed to control natural forces'], ['Pontifex Maximus', 'Chief priest of Rome'], ['Suovetaurilia', 'Sacrifice of a pig, a ram and a bull']
              ] } },
            { id: 's2', name: 'Set 2: Divination, public and private', about: 'Questions on divination, public religion and private religion (booklet sections 6 to 8).',
              assess: 'y11-rr2',
              mcq: { set: 'Set 2: Divination, public and private', qs: [
                { q: 'How long did a Vestal Virgin serve?', o: ['10 years', '20 years', '30 years', 'For life'], a: 2 },
                { q: 'Who could order the Sibylline books to be consulted?', o: ['The emperor', 'The Vestals', 'The senate', 'Any citizen'], a: 2 },
                { q: 'Who were the Lares?', o: ['Gods of the larder', 'Deified spirits of dead ancestors', 'Priests of Mars', 'Ghosts driven out at the Lemuria'], a: 1 }
              ] },
              sa: [
                { task: 'Set 2 Q1', q: 'How did the Lares and Penates keep religion part of everyday family life?',
                  model: 'The Lares were the spirits of the family’s ancestors and the Penates were the gods of the larder (food store). Every house had a lararium, a small shrine, where the family prayed and left small offerings of food at meals. Because this happened at home every day and was led by the paterfamilias, religion was part of ordinary family life, not just something done at temples.',
                  checks: ['Says who the Lares and the Penates were', 'Describes a daily practice, such as the lararium or offerings at meals', 'Explains how this made religion part of everyday family life'] }
              ],
              dnd: { set: 'Set 2: Drag and drop', pairs: [
                ['Augury', 'Reading the will of the gods from birds'], ['Lares', 'Household gods: spirits of ancestors'], ['Penates', 'Household gods of the larder']
              ] } }
          ]
        }),
        unit('y11-cm', 'Creation Myth', 'Beliefs'),
        unit('y11-ar', 'Argonautika', 'Myth', { assess: null, exam: true }),
        unit('y11-gm', 'Gender and Myth', 'Myth', { mcq: { set: 'Retrieval set 1', qs: [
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
        unit('y12-gr', 'Greek Religion', 'Belief Systems'),
        unit('y12-dv', 'Deviance', 'Belief Systems'),
        unit('y12-il', 'Iliad vs Troy', 'Homeric Epic'),
        unit('y12-dr', 'Death of the Roman Republic', 'Death of the Roman Republic')
      ]
    },
    y13: {
      id: 'y13', year: 'Year 13', title: 'Year 13 Classical Studies', folder: 'y13',
      overview: 'Placeholder overview. This year we follow the Odyssey through time, look at ancient ideologies, and study Alexander the Great.',
      units: [
        unit('y13-ot', 'Odyssey through Time', 'Odyssey through Time'),
        unit('y13-id', 'Ideologies', 'Ideologies'),
        unit('y13-al', 'Alexander the Great', 'Alexander the Great')
      ]
    }
  };
})();
