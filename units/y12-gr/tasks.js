/* Greek Religion (Year 12): this unit's task list. Same pattern as units/y11-gm/tasks.js.
   The unit's folder holds:
     pages.txt     the booklets as one source file (see its header)
     index.html, <section>/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab; the assessment Doc is in its Assessment tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          the booklets' organisers, cropped from the v2 Slides booklets
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y12-gr', {
  booklet: ["0 Getting started", "1 Introduction to Greek religion", "2 The Greek sanctuary", "3 Establishing a cult", "4 Worship in sanctuary and cult", "5 Greek gods and heroes", "6 The role of myth in cult", "7 Athena Polias and the Panathenaea", "8 Demeter Eleusinia and the Mysteries", "9 Religion and the oikos", "10 Bringing the theories together"],
  // The booklets as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y12-gr/', siteName: "Greek Religion: booklet pages",
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y12-gr-0', url: '0/', name: "0 Getting started" },
    { id: 'y12-gr-1', url: '1/', name: "1 Introduction to Greek religion" },
    { id: 'y12-gr-2', url: '2/', name: "2 The Greek sanctuary" },
    { id: 'y12-gr-3', url: '3/', name: "3 Establishing a cult" },
    { id: 'y12-gr-4', url: '4/', name: "4 Worship in sanctuary and cult" },
    { id: 'y12-gr-5', url: '5/', name: "5 Greek gods and heroes" },
    { id: 'y12-gr-6', url: '6/', name: "6 The role of myth in cult" },
    { id: 'y12-gr-7', url: '7/', name: "7 Athena Polias and the Panathenaea" },
    { id: 'y12-gr-8', url: '8/', name: "8 Demeter Eleusinia and the Mysteries" },
    { id: 'y12-gr-9', url: '9/', name: "9 Religion and the oikos" },
    { id: 'y12-gr-10', url: '10/', name: "10 Bringing the theories together" }
  ],
  // Assessment: the assessment Doc only. The short questions live in the booklet pages (Coursework).
  sets: [
    { id: 's1', name: 'Greek Religion assessment', about: 'US 8990 Examine sociological theories: functionalism and symbolic interactionism, applied to ancient Greek religion (both booklets).', assess: 'y12-gr', mcq: null, sa: [], dnd: null }
  ]
});
