/* Alexander the Great (Year 13): this unit's task list. Same pattern as units/y12-gr/tasks.js.
   This is the exam unit, so there is no assessment Doc: the Assessment tab shows the exam card instead.
   The unit's folder holds:
     pages.txt     the booklets as one source file (see its header)
     index.html, <section>/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          the booklets’ organisers, cropped from the Slides booklets
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y13-al', {
  booklet: ["0.1 The Sources", "0.2 Background", "0.3 Philip’s Rise", "0.4 Philip and the Greeks", "0.5 Chaeronea and the League of Corinth", "0.6 The Young Alexander", "0.7 The Murder of Philip", "1.1 Response to Murder", "1.2 Spear-Won Asia", "1.3 Granicus Prelude", "1.4 The Battle of the Granicus", "1.5 Granicus Aftermath", "2.1 Cities of Asia Minor", "2.2 Issos", "2.3 Master of Sieges", "2.4 Siwah", "2.5 Gaugamela", "2.6 Persepolis", "3.1 Death of Darius", "3.2 Conspiracy", "3.3 Massacres", "3.4 Proskynesis", "3.5 Conspiracy of the Pages", "3.6 Invasion of India", "4.1 Mutiny", "4.2 The Mallians", "4.3 Gedrosia", "4.4 Susa Weddings", "4.5 Mutiny at Opis", "4.6 Death and Last Plans"],
  // The booklets as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y13-al/', siteName: "Alexander the Great: booklet pages",
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y13-al-0-1', url: '0-1/', name: "0.1 The Sources" },
    { id: 'y13-al-0-2', url: '0-2/', name: "0.2 Background" },
    { id: 'y13-al-0-3', url: '0-3/', name: "0.3 Philip’s Rise" },
    { id: 'y13-al-0-4', url: '0-4/', name: "0.4 Philip and the Greeks" },
    { id: 'y13-al-0-5', url: '0-5/', name: "0.5 Chaeronea and the League of Corinth" },
    { id: 'y13-al-0-6', url: '0-6/', name: "0.6 The Young Alexander" },
    { id: 'y13-al-0-7', url: '0-7/', name: "0.7 The Murder of Philip" },
    { id: 'y13-al-1-1', url: '1-1/', name: "1.1 Response to Murder" },
    { id: 'y13-al-1-2', url: '1-2/', name: "1.2 Spear-Won Asia" },
    { id: 'y13-al-1-3', url: '1-3/', name: "1.3 Granicus Prelude" },
    { id: 'y13-al-1-4', url: '1-4/', name: "1.4 The Battle of the Granicus" },
    { id: 'y13-al-1-5', url: '1-5/', name: "1.5 Granicus Aftermath" },
    { id: 'y13-al-2-1', url: '2-1/', name: "2.1 Cities of Asia Minor" },
    { id: 'y13-al-2-2', url: '2-2/', name: "2.2 Issos" },
    { id: 'y13-al-2-3', url: '2-3/', name: "2.3 Master of Sieges" },
    { id: 'y13-al-2-4', url: '2-4/', name: "2.4 Siwah" },
    { id: 'y13-al-2-5', url: '2-5/', name: "2.5 Gaugamela" },
    { id: 'y13-al-2-6', url: '2-6/', name: "2.6 Persepolis" },
    { id: 'y13-al-3-1', url: '3-1/', name: "3.1 Death of Darius" },
    { id: 'y13-al-3-2', url: '3-2/', name: "3.2 Conspiracy" },
    { id: 'y13-al-3-3', url: '3-3/', name: "3.3 Massacres" },
    { id: 'y13-al-3-4', url: '3-4/', name: "3.4 Proskynesis" },
    { id: 'y13-al-3-5', url: '3-5/', name: "3.5 Conspiracy of the Pages" },
    { id: 'y13-al-3-6', url: '3-6/', name: "3.6 Invasion of India" },
    { id: 'y13-al-4-1', url: '4-1/', name: "4.1 Mutiny" },
    { id: 'y13-al-4-2', url: '4-2/', name: "4.2 The Mallians" },
    { id: 'y13-al-4-3', url: '4-3/', name: "4.3 Gedrosia" },
    { id: 'y13-al-4-4', url: '4-4/', name: "4.4 Susa Weddings" },
    { id: 'y13-al-4-5', url: '4-5/', name: "4.5 Mutiny at Opis" },
    { id: 'y13-al-4-6', url: '4-6/', name: "4.6 Death and Last Plans" }
  ],
  // Exam unit: no assessment Doc. The short questions live in the booklet pages (Coursework).
  sets: [
    { id: 's1', name: 'Alexander the Great exam', about: 'External exam (AS 91396): the impact of Alexander the Great (all three booklets).', assess: null, mcq: null, sa: [], dnd: null }
  ]
});
