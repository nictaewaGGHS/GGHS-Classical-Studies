/* Medusa (Year 13): this unit's task list. Same pattern as units/y13-ot/tasks.js.
   The assessment Doc (y13-me in server/Code.gs ASSESS) is in the Assessment tab.
   The unit's folder holds:
     pages.txt     the booklet as one source file (see its header)
     index.html, <part>/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          artworks cut from the Canva booklet PDF
     tasks.js      this file: booklet parts (tracker nodes) and the assessment. */
courseUnit('y13-me', {
  booklet: ["1 Dangerous Beauty and Medusa’s Story", "2 Early Gorgons", "3 Archaic Art", "4 Classical Art", "5 Hellenistic Medusa", "6 Roman Medusa", "7 Renaissance to Baroque", "8 Modern Medusa"],
  // The booklet as web pages: one page per booklet part, in the same order as the tracker nodes above.
  site: 'units/y13-me/', siteName: "Medusa: booklet pages",
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y13-me-1', url: '1/', name: "1 Dangerous Beauty and Medusa’s Story" },
    { id: 'y13-me-2', url: '2/', name: "2 Early Gorgons" },
    { id: 'y13-me-3', url: '3/', name: "3 Archaic Art" },
    { id: 'y13-me-4', url: '4/', name: "4 Classical Art" },
    { id: 'y13-me-5', url: '5/', name: "5 Hellenistic Medusa" },
    { id: 'y13-me-6', url: '6/', name: "6 Roman Medusa" },
    { id: 'y13-me-7', url: '7/', name: "7 Renaissance to Baroque" },
    { id: 'y13-me-8', url: '8/', name: "8 Modern Medusa" }
  ],
  // Assessment: the assessment Doc only. The short questions live in the booklet pages (Coursework).
  sets: [
    { id: 's1', name: 'Medusa assessment', about: 'AS 91398 Lasting influences: Medusa from ancient Greece and Rome to the Renaissance and today.', assess: 'y13-me', mcq: null, sa: [], dnd: null }
  ]
});
