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
        unit('y11-rs', 'Roman Society', 'Social Life'),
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
