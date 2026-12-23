/* Gender and Myth (Year 11, Myth): this unit's task list. Same pattern as units/y11-cm/tasks.js.
   The unit's folder holds:
     pages.txt     both booklets (Booklet 1: theory, Semonides, Hesiod 1.1 to 2.3; Booklet 2: tragedy 3.1 to 3.9)
     index.html, 1-1/ to 3-9/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab; the assessment Doc is in its Assessment tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          the booklets' thinking maps, cropped from the v2 Slides booklets
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y11-gm', {
  booklet: ['1.1 What is Gender?', '1.2 What is Social Construction?', '1.3 Gender as Performance', '1.4 Cultural Thinking and Emotion', '1.5 Deviance and Exceptionalism', '2.1 Semonides', '2.2 Hesiod: Works and Days', '2.3 Hesiod: Theogony', '3.1 Agamemnon', '3.2 Agamemnon: Animal Imagery', '3.3 Agamemnon: Performed Femininity', '3.4 Medea', '3.5 Monstrous Medea', '3.6 Medea: Beyond Femininity', '3.7 Medea and Jason', '3.8 Bacchae', '3.9 Bacchae: The Death of Pentheus'],
  // The booklets as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y11-gm/', siteName: 'Gender and Myth: booklet pages',
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y11-gm-1-1', url: '1-1/', name: '1.1 What is Gender?' },
    { id: 'y11-gm-1-2', url: '1-2/', name: '1.2 What is Social Construction?' },
    { id: 'y11-gm-1-3', url: '1-3/', name: '1.3 Gender as Performance' },
    { id: 'y11-gm-1-4', url: '1-4/', name: '1.4 Cultural Thinking and Emotion' },
    { id: 'y11-gm-1-5', url: '1-5/', name: '1.5 Deviance and Exceptionalism' },
    { id: 'y11-gm-2-1', url: '2-1/', name: '2.1 Semonides' },
    { id: 'y11-gm-2-2', url: '2-2/', name: '2.2 Hesiod: Works and Days' },
    { id: 'y11-gm-2-3', url: '2-3/', name: '2.3 Hesiod: Theogony' },
    { id: 'y11-gm-3-1', url: '3-1/', name: '3.1 Agamemnon' },
    { id: 'y11-gm-3-2', url: '3-2/', name: '3.2 Agamemnon: Animal Imagery' },
    { id: 'y11-gm-3-3', url: '3-3/', name: '3.3 Agamemnon: Performed Femininity' },
    { id: 'y11-gm-3-4', url: '3-4/', name: '3.4 Medea' },
    { id: 'y11-gm-3-5', url: '3-5/', name: '3.5 Monstrous Medea' },
    { id: 'y11-gm-3-6', url: '3-6/', name: '3.6 Medea: Beyond Femininity' },
    { id: 'y11-gm-3-7', url: '3-7/', name: '3.7 Medea and Jason' },
    { id: 'y11-gm-3-8', url: '3-8/', name: '3.8 Bacchae' },
    { id: 'y11-gm-3-9', url: '3-9/', name: '3.9 Bacchae: The Death of Pentheus' }
  ],
  // Assessment: the assessment Doc only. The short questions live in the booklet pages (Coursework).
  sets: [
    { id: 's1', name: 'Gender and Myth assessment', about: 'US 8989 Explain a Sociological Theory: the social construction of gender, applied to the women of Semonides, Hesiod, the Agamemnon, Medea and the Bacchae (both booklets).', assess: 'y11-gm', mcq: null, sa: [], dnd: null }
  ]
});
