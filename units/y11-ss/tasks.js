/* Spartan Society (Year 11): this unit's task list. Same pattern as units/y11-rs/tasks.js.
   The unit's folder holds:
     pages.txt     the booklet (Stratification 1.1 to 1.3, Spartiates 2.1 to 2.7, Spartan Women 3.1 to 3.4), section by section
     index.html, 1-1/ to 3-4/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab; the assessment Doc is in its Assessment tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          the booklet's picture (the Spartan constitution diagram, from the older printed booklet)
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y11-ss', {
  booklet: ['1.1 Spartan Stratification', '1.2 Spartan Lower Classes', '1.3 Spartan Lower Classes Evidence', '2.1 Spartiate Masculinity', '2.2 Agoge Documents', '2.3 Syssition / Dining Group', '2.4 Male Comradery and Bravery', '2.5 Training', '2.6 The Spartan Image', '2.7 Spartan Deceit', '3.1 Spartan Women', '3.2 Upbringing of Spartan Girls', '3.3 Women who Bear Men', '3.4 Spartan Mothers'],
  // The booklet as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y11-ss/', siteName: 'Spartan Society: booklet pages',
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y11-ss-1-1', url: '1-1/', name: '1.1 Spartan Stratification' },
    { id: 'y11-ss-1-2', url: '1-2/', name: '1.2 Spartan Lower Classes' },
    { id: 'y11-ss-1-3', url: '1-3/', name: '1.3 Spartan Lower Classes Evidence' },
    { id: 'y11-ss-2-1', url: '2-1/', name: '2.1 Spartiate Masculinity' },
    { id: 'y11-ss-2-2', url: '2-2/', name: '2.2 Agoge Documents' },
    { id: 'y11-ss-2-3', url: '2-3/', name: '2.3 Syssition / Dining Group' },
    { id: 'y11-ss-2-4', url: '2-4/', name: '2.4 Male Comradery and Bravery' },
    { id: 'y11-ss-2-5', url: '2-5/', name: '2.5 Training' },
    { id: 'y11-ss-2-6', url: '2-6/', name: '2.6 The Spartan Image' },
    { id: 'y11-ss-2-7', url: '2-7/', name: '2.7 Spartan Deceit' },
    { id: 'y11-ss-3-1', url: '3-1/', name: '3.1 Spartan Women' },
    { id: 'y11-ss-3-2', url: '3-2/', name: '3.2 Upbringing of Spartan Girls' },
    { id: 'y11-ss-3-3', url: '3-3/', name: '3.3 Women who Bear Men' },
    { id: 'y11-ss-3-4', url: '3-4/', name: '3.4 Spartan Mothers' }
  ],
  // Assessment: the assessment Doc only. The short questions live in the booklet pages (Coursework).
  sets: [
    { id: 's1', name: 'Spartan Society assessment', about: 'The social structure of Sparta: stratification, Spartiates and Spartan women (the whole booklet).', assess: 'y11-ss', mcq: null, sa: [], dnd: null }
  ]
});
