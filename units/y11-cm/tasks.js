/* Creation Myths (Year 11, Beliefs): this unit's task list. Same pattern as units/y11-ss/tasks.js.
   The unit's folder holds:
     pages.txt     both booklets (Greek 1.1 to 1.12, Norse 2.1 to 2.13), section by section
     index.html, 1-1/ to 2-13/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab; the assessment Doc is in its Assessment tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          the booklets' organisers (thinking maps), cropped from the v2 Slides booklets
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y11-cm', {
  booklet: ['1.1 Introduction to the Theogony', '1.2 Anthropomorphism & Genealogy', '1.3 Descendants of Chasm and Gaia', '1.4 Greek Creation and the Tradition', '1.5 Prometheus', '1.6 Pandora', '1.7 Greek Evil and the Tradition', '1.8 Khronos', '1.9 Titanomachy', '1.10 Gigantomachy', '1.11 Greek Cosmic Conflict and the Tradition', '1.12 The Greek Myths in Practice', '2.1 Introduction to the Edda', '2.2 The World Begins', '2.3 The World is Forged', '2.4 Norse Creation and the Tradition', '2.5 Loki', '2.6 Death of Baldur', '2.7 Loki Imprisoned', '2.8 Norse Evil and the Tradition', '2.9 Ragnarok', '2.10 Ragnarok Sources', '2.11 Apocalyptic End or Rebirth?', '2.12 Norse Cosmic Conflict and the Tradition', '2.13 The Norse Myths in Practice'],
  // The booklets as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y11-cm/', siteName: 'Creation Myths: booklet pages',
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y11-cm-1-1', url: '1-1/', name: '1.1 Introduction to the Theogony' },
    { id: 'y11-cm-1-2', url: '1-2/', name: '1.2 Anthropomorphism & Genealogy' },
    { id: 'y11-cm-1-3', url: '1-3/', name: '1.3 Descendants of Chasm and Gaia' },
    { id: 'y11-cm-1-4', url: '1-4/', name: '1.4 Greek Creation and the Tradition' },
    { id: 'y11-cm-1-5', url: '1-5/', name: '1.5 Prometheus' },
    { id: 'y11-cm-1-6', url: '1-6/', name: '1.6 Pandora' },
    { id: 'y11-cm-1-7', url: '1-7/', name: '1.7 Greek Evil and the Tradition' },
    { id: 'y11-cm-1-8', url: '1-8/', name: '1.8 Khronos' },
    { id: 'y11-cm-1-9', url: '1-9/', name: '1.9 Titanomachy' },
    { id: 'y11-cm-1-10', url: '1-10/', name: '1.10 Gigantomachy' },
    { id: 'y11-cm-1-11', url: '1-11/', name: '1.11 Greek Cosmic Conflict and the Tradition' },
    { id: 'y11-cm-1-12', url: '1-12/', name: '1.12 The Greek Myths in Practice' },
    { id: 'y11-cm-2-1', url: '2-1/', name: '2.1 Introduction to the Edda' },
    { id: 'y11-cm-2-2', url: '2-2/', name: '2.2 The World Begins' },
    { id: 'y11-cm-2-3', url: '2-3/', name: '2.3 The World is Forged' },
    { id: 'y11-cm-2-4', url: '2-4/', name: '2.4 Norse Creation and the Tradition' },
    { id: 'y11-cm-2-5', url: '2-5/', name: '2.5 Loki' },
    { id: 'y11-cm-2-6', url: '2-6/', name: '2.6 Death of Baldur' },
    { id: 'y11-cm-2-7', url: '2-7/', name: '2.7 Loki Imprisoned' },
    { id: 'y11-cm-2-8', url: '2-8/', name: '2.8 Norse Evil and the Tradition' },
    { id: 'y11-cm-2-9', url: '2-9/', name: '2.9 Ragnarok' },
    { id: 'y11-cm-2-10', url: '2-10/', name: '2.10 Ragnarok Sources' },
    { id: 'y11-cm-2-11', url: '2-11/', name: '2.11 Apocalyptic End or Rebirth?' },
    { id: 'y11-cm-2-12', url: '2-12/', name: '2.12 Norse Cosmic Conflict and the Tradition' },
    { id: 'y11-cm-2-13', url: '2-13/', name: '2.13 The Norse Myths in Practice' }
  ],
  // Assessment: the assessment Doc only. The short questions live in the booklet pages (Coursework).
  sets: [
    { id: 's1', name: 'Creation Myths assessment', about: 'AS 91917 Religious Studies 1.2: how the Greek and Norse narratives of creation, evil and cosmic conflict relate to their traditions (both booklets).', assess: 'y11-cm', mcq: null, sa: [], dnd: null }
  ]
});
