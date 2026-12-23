/* Deviance (Year 12): this unit's task list. Same pattern as units/y11-gm/tasks.js.
   The unit's folder holds:
     pages.txt     the booklets as one source file (see its header)
     index.html, <section>/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab; the assessment Doc is in its Assessment tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          the booklets' organisers, cropped from the v2 Slides booklets
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y12-dv', {
  booklet: ["0 Getting started", "1 Demonology 101", "2 The Avesta", "3 Key phases in the Avesta", "4 The daevas", "5 Daevas in the Gathas", "6 Supporters and opponents", "7 Smiting the daevas", "8 The Vendidad", "9 Creation and counter-creation", "10 Purity laws", "11 Early Greek sorcery", "12 Alien sorcery", "13 Classical witches", "14 Ghosts", "15 Necromancy", "16 Curses and erotic magic", "17 Bringing it together"],
  // The booklets as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y12-dv/', siteName: "Deviance: booklet pages",
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y12-dv-0', url: '0/', name: "0 Getting started" },
    { id: 'y12-dv-1', url: '1/', name: "1 Demonology 101" },
    { id: 'y12-dv-2', url: '2/', name: "2 The Avesta" },
    { id: 'y12-dv-3', url: '3/', name: "3 Key phases in the Avesta" },
    { id: 'y12-dv-4', url: '4/', name: "4 The daevas" },
    { id: 'y12-dv-5', url: '5/', name: "5 Daevas in the Gathas" },
    { id: 'y12-dv-6', url: '6/', name: "6 Supporters and opponents" },
    { id: 'y12-dv-7', url: '7/', name: "7 Smiting the daevas" },
    { id: 'y12-dv-8', url: '8/', name: "8 The Vendidad" },
    { id: 'y12-dv-9', url: '9/', name: "9 Creation and counter-creation" },
    { id: 'y12-dv-10', url: '10/', name: "10 Purity laws" },
    { id: 'y12-dv-11', url: '11/', name: "11 Early Greek sorcery" },
    { id: 'y12-dv-12', url: '12/', name: "12 Alien sorcery" },
    { id: 'y12-dv-13', url: '13/', name: "13 Classical witches" },
    { id: 'y12-dv-14', url: '14/', name: "14 Ghosts" },
    { id: 'y12-dv-15', url: '15/', name: "15 Necromancy" },
    { id: 'y12-dv-16', url: '16/', name: "16 Curses and erotic magic" },
    { id: 'y12-dv-17', url: '17/', name: "17 Bringing it together" }
  ],
  // Assessment: the assessment Doc only. The short questions live in the booklet pages (Coursework).
  sets: [
    { id: 's1', name: 'Deviance assessment', about: 'US 28120 Examine a social process: the social construction of deviance, from Zoroastrian daevas to Greek and Roman witches, ghosts and magic (both booklets).', assess: 'y12-dv', mcq: null, sa: [], dnd: null }
  ]
});
