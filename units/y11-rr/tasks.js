/* Roman Religion (Year 11): this unit's task list.
   The unit's folder holds:
     pages.txt     the booklet, section by section (the source for the pages below)
     index.html, 1/ to 8/   the booklet pages, built from pages.txt by tools/unit-pages/build.py. The year page shows
                   them in the unit's Content tab (site: below); the sets of tasks are in its Tasks tab.
     content.html  old unit page address: now forwards to the booklet pages.
     tasks.js      this file: booklet sections (tracker nodes) and the sets of tasks.
   Sign-in, marks and comments stay in the LMS (courses.js, lms.js and the server), so a unit folder only
   holds content. To make another unit a folder unit, copy this folder, rename it to the unit id, and add
   folder: 'units/<unit id>/' to that unit in courses.js. Everything here replaces the same fields in courses.js. */
courseUnit('y11-rr', {
  booklet: ['1 What is Religion?', '2 Early Beliefs', '3 Roman Gods', '4 Prayer', '5 Sacrifice', '6 Divination', '7 Public Religion', '8 Private Religion'],
  // The booklet as web pages: one page per booklet section, in the same order as the tracker nodes above.
  // Built from pages.txt by tools/unit-pages/build.py. Each page sends one 'Page answers' submission saved under its id.
  site: 'units/y11-rr/', siteName: 'Roman Religion: booklet pages',
  pages: [
    { id: 'y11-rr-1', url: '1/', name: '1 What is Religion?' }, { id: 'y11-rr-2', url: '2/', name: '2 Early Beliefs' },
    { id: 'y11-rr-3', url: '3/', name: '3 Roman Gods' }, { id: 'y11-rr-4', url: '4/', name: '4 Prayer' },
    { id: 'y11-rr-5', url: '5/', name: '5 Sacrifice' }, { id: 'y11-rr-6', url: '6/', name: '6 Divination' },
    { id: 'y11-rr-7', url: '7/', name: '7 Public Religion' }, { id: 'y11-rr-8', url: '8/', name: '8 Private Religion' }
  ],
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
});
