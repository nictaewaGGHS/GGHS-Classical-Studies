/* Death of the Roman Republic (Year 12): this unit's task list. Same pattern as units/y11-gm/tasks.js.
   The unit's folder holds:
     pages.txt     the booklets as one source file (see its header)
     index.html, <section>/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab; the assessment Doc is in its Assessment tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          the booklets' organisers, cropped from the v2 Slides booklets
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y12-dr', {
  booklet: ["0.1 Sources and Values", "1.1 The Gracchi", "1.2 Marius and Sulla", "1.3 Pompey, Crassus and the Consulship of 70", "1.4 Young Caesar", "1.5 The First Triumvirate", "1.6 Caesar’s Consulship, 59 BCE", "1.7 Gaul and Luca, 58–55 BCE", "1.8 The Battle of Alesia, 52 BCE", "1.9 Things Fall Apart, 54–50 BCE", "1.10 Crossing the Rubicon, 49 BCE", "2.1 Civil War and Clementia, 49–45 BCE", "2.2 Dictatorship and the Ides of March", "2.3 After the Ides", "2.4 Caesar’s Heir", "2.5 Mutina and the March on Rome", "2.6 The Second Triumvirate", "2.7 Philippi, 42 BCE", "2.8 Perusia to Naulochus, 41–36 BCE", "2.9 Antony, Cleopatra and Actium", "2.10 The Settlements, 29–23 BCE"],
  // The booklets as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y12-dr/', siteName: "Death of the Roman Republic: booklet pages",
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y12-dr-0-1', url: '0-1/', name: "0.1 Sources and Values" },
    { id: 'y12-dr-1-1', url: '1-1/', name: "1.1 The Gracchi" },
    { id: 'y12-dr-1-2', url: '1-2/', name: "1.2 Marius and Sulla" },
    { id: 'y12-dr-1-3', url: '1-3/', name: "1.3 Pompey, Crassus and the Consulship of 70" },
    { id: 'y12-dr-1-4', url: '1-4/', name: "1.4 Young Caesar" },
    { id: 'y12-dr-1-5', url: '1-5/', name: "1.5 The First Triumvirate" },
    { id: 'y12-dr-1-6', url: '1-6/', name: "1.6 Caesar’s Consulship, 59 BCE" },
    { id: 'y12-dr-1-7', url: '1-7/', name: "1.7 Gaul and Luca, 58–55 BCE" },
    { id: 'y12-dr-1-8', url: '1-8/', name: "1.8 The Battle of Alesia, 52 BCE" },
    { id: 'y12-dr-1-9', url: '1-9/', name: "1.9 Things Fall Apart, 54–50 BCE" },
    { id: 'y12-dr-1-10', url: '1-10/', name: "1.10 Crossing the Rubicon, 49 BCE" },
    { id: 'y12-dr-2-1', url: '2-1/', name: "2.1 Civil War and Clementia, 49–45 BCE" },
    { id: 'y12-dr-2-2', url: '2-2/', name: "2.2 Dictatorship and the Ides of March" },
    { id: 'y12-dr-2-3', url: '2-3/', name: "2.3 After the Ides" },
    { id: 'y12-dr-2-4', url: '2-4/', name: "2.4 Caesar’s Heir" },
    { id: 'y12-dr-2-5', url: '2-5/', name: "2.5 Mutina and the March on Rome" },
    { id: 'y12-dr-2-6', url: '2-6/', name: "2.6 The Second Triumvirate" },
    { id: 'y12-dr-2-7', url: '2-7/', name: "2.7 Philippi, 42 BCE" },
    { id: 'y12-dr-2-8', url: '2-8/', name: "2.8 Perusia to Naulochus, 41–36 BCE" },
    { id: 'y12-dr-2-9', url: '2-9/', name: "2.9 Antony, Cleopatra and Actium" },
    { id: 'y12-dr-2-10', url: '2-10/', name: "2.10 The Settlements, 29–23 BCE" }
  ],
  // Assessment: the assessment Doc only. The short questions live in the booklet pages (Coursework).
  sets: [
    { id: 's1', name: 'Death of the Roman Republic assessment', about: 'The death of the Roman Republic, 133–23 BCE: sources, story and modern scholars (all three booklets).', assess: 'y12-dr', mcq: null, sa: [], dnd: null }
  ]
});
