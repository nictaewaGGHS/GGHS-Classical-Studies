/* Roman Society (Year 11): this unit's task list. Same pattern as units/y11-rr/tasks.js.
   The unit's folder holds:
     pages.txt     the booklet (Stratification 1.1 to 4.2, then Gender G1.1 to G3.4), section by section
     index.html, 1-1/ to 4-2/, g1-1/ to g3-4/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab; the assessment Doc is in its Assessment tab.
     content.html  old unit page address: forwards to the booklet pages.
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y11-rs', {
  booklet: ['1.1 What is Stratification?', '1.2 Stratification Systems', '2.1 Roman Class Structure', '2.2 Senatorial Class', '2.3 Equestrian Class', '2.4 Client-Patron Relationship', '3.1 Roman Slavery', '3.2 Slave Roles', '3.3 Slave Treatment', '4.1 Freedpersons', '4.2 Freedpersons Evidence', 'G1.1 What is a Social Structure?', 'G1.2 Definitions', 'G1.3 Sociology of Gender', 'G1.4 Gender Conflict Theory', 'G2.1 Roman Familia', 'G2.2 Roman Paterfamilias', 'G2.3 Cultural Expectations', 'G3.1 Ah, Marital Bliss', 'G3.2 Why Marry?', 'G3.3 How to be a good Roman wife', 'G3.4 Roman Marriage'],
  // The booklet as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y11-rs/', siteName: 'Roman Society: booklet pages',
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y11-rs-1-1', url: '1-1/', name: '1.1 What is Stratification?' },
    { id: 'y11-rs-1-2', url: '1-2/', name: '1.2 Stratification Systems' },
    { id: 'y11-rs-2-1', url: '2-1/', name: '2.1 Roman Class Structure' },
    { id: 'y11-rs-2-2', url: '2-2/', name: '2.2 Senatorial Class' },
    { id: 'y11-rs-2-3', url: '2-3/', name: '2.3 Equestrian Class' },
    { id: 'y11-rs-2-4', url: '2-4/', name: '2.4 Client-Patron Relationship' },
    { id: 'y11-rs-3-1', url: '3-1/', name: '3.1 Roman Slavery' },
    { id: 'y11-rs-3-2', url: '3-2/', name: '3.2 Slave Roles' },
    { id: 'y11-rs-3-3', url: '3-3/', name: '3.3 Slave Treatment' },
    { id: 'y11-rs-4-1', url: '4-1/', name: '4.1 Freedpersons' },
    { id: 'y11-rs-4-2', url: '4-2/', name: '4.2 Freedpersons Evidence' },
    { id: 'y11-rs-g1-1', url: 'g1-1/', name: 'G1.1 What is a Social Structure?' },
    { id: 'y11-rs-g1-2', url: 'g1-2/', name: 'G1.2 Definitions' },
    { id: 'y11-rs-g1-3', url: 'g1-3/', name: 'G1.3 Sociology of Gender' },
    { id: 'y11-rs-g1-4', url: 'g1-4/', name: 'G1.4 Gender Conflict Theory' },
    { id: 'y11-rs-g2-1', url: 'g2-1/', name: 'G2.1 Roman Familia' },
    { id: 'y11-rs-g2-2', url: 'g2-2/', name: 'G2.2 Roman Paterfamilias' },
    { id: 'y11-rs-g2-3', url: 'g2-3/', name: 'G2.3 Cultural Expectations' },
    { id: 'y11-rs-g3-1', url: 'g3-1/', name: 'G3.1 Ah, Marital Bliss' },
    { id: 'y11-rs-g3-2', url: 'g3-2/', name: 'G3.2 Why Marry?' },
    { id: 'y11-rs-g3-3', url: 'g3-3/', name: 'G3.3 How to be a good Roman wife' },
    { id: 'y11-rs-g3-4', url: 'g3-4/', name: 'G3.4 Roman Marriage' }
  ],
  // Assessment: the assessment Doc only. The short questions live in the booklet pages (Coursework).
  // (The old sample multiple choice, short answers and drag and drop sets were dropped on 15 Dec 2026, as for Roman Religion.)
  sets: [
    { id: 's1', name: 'Roman Society assessment', about: 'Stratification and gender in ancient Rome (the whole booklet).', assess: 'y11-rs', mcq: null, sa: [], dnd: null }
  ]
});
