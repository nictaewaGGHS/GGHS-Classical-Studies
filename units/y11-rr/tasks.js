/* Roman Religion (Year 11): this unit's task list.
   The unit's folder holds:
     pages.txt     the booklet, section by section (the source for the pages below)
     index.html, 1/ to 8/   the booklet pages, built from pages.txt by tools/unit-pages/build.py. The year page shows
                   them in the unit's Coursework tab (site: below); the assessment Docs are in its Assessment tab.
     practice.txt  the practice quizzes, model answers and tick-lists (built into 1/practice.json and so on).
     content.html  old unit page address: now forwards to the booklet pages.
     tasks.js      this file: booklet sections (tracker nodes) and the sets of tasks.
   Sign-in, marks and comments stay in the LMS (courses.js, lms.js and the server), so a unit folder only
   holds content. To make another unit a folder unit, copy this folder, rename it to the unit id, and add
   folder: 'units/<unit id>/' to that unit in courses.js. Everything here replaces the same fields in courses.js. */
courseUnit('y11-rr', {
  booklet: ['1 What is Religion?', '2 Early Beliefs', '3 Roman Gods', '4 Prayer', '5 Sacrifice', '6 Divination', '7 Public Religion', '8 Private Religion'],
  // The booklet as web pages: one page per booklet section, in the same order as the tracker nodes above.
  // Built from pages.txt by tools/unit-pages/build.py. Each page sends one 'Page answers' submission saved under its id.
  // practice: true = pages have a practice quiz and model answers (practice.txt); the teacher page then has a view to check them.
  practice: true,
  // endpage: true = the unit has an End of unit page (end/); the teacher page's Analytics tab then shows the class's answers.
  endpage: true,
  site: 'units/y11-rr/', siteName: 'Roman Religion: booklet pages',
  pages: [
    { id: 'y11-rr-1', url: '1/', name: '1 What is Religion?' }, { id: 'y11-rr-2', url: '2/', name: '2 Early Beliefs' },
    { id: 'y11-rr-3', url: '3/', name: '3 Roman Gods' }, { id: 'y11-rr-4', url: '4/', name: '4 Prayer' },
    { id: 'y11-rr-5', url: '5/', name: '5 Sacrifice' }, { id: 'y11-rr-6', url: '6/', name: '6 Divination' },
    { id: 'y11-rr-7', url: '7/', name: '7 Public Religion' }, { id: 'y11-rr-8', url: '8/', name: '8 Private Religion' }
  ],
  // Assessment: the two portfolio Docs only. The practice and short questions now live in the booklet pages (Coursework).
  // (The old sample multiple choice, short answers and drag and drop were dropped on 15 Dec 2026, Nic's call.)
  sets: [
    { id: 's1', name: 'Portfolio 1', about: 'Beliefs, gods, prayer and sacrifice (booklet sections 1 to 5).', assess: 'y11-rr', mcq: null, sa: [], dnd: null },
    { id: 's2', name: 'Portfolio 2', about: 'Divination, public and private religion (booklet sections 6 to 8).', assess: 'y11-rr2', mcq: null, sa: [], dnd: null }
  ]
});
