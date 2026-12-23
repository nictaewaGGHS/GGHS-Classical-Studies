/* Odyssey through Time (Year 13): this unit's task list. Same pattern as units/y12-gr/tasks.js.
   The assessment Doc (y13-ot in server/Code.gs ASSESS) is in the Assessment tab.
   The unit's folder holds:
     pages.txt     the booklets as one source file (see its header)
     index.html, <section>/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          (none: the Odyssey booklets have no pictures)
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y13-ot', {
  booklet: ["0.1 Overview", "0.2 The Story of Troy", "0.6 Influence: Three Later Works", "1.1 The Proem", "1.1i Influences: The Proem", "1.2 Book 1: The Gods and Athena's Visit", "1.2i Influences: The Gods and Athena's Visit", "1.3 Book 2: Telemachus Holds Assembly", "1.3i Influences: Telemachus Holds Assembly", "1.4 Books 3 & 4: Pylos and Sparta", "1.4i Influences: Pylos and Sparta", "1.P Plot and Plan", "2.1 Book 5: Kalypso", "2.1i Influences: Kalypso", "2.2 Books 6–8: Phaeacia", "2.2i Influences: Phaeacia", "2.P Plot and Plan", "3.1 Book 9: Cicones, Lotus-Eaters and the Cyclops", "3.1i Influences: Cicones, Lotus-Eaters and the Cyclops", "3.2 Book 10: Aeolus, Laestrygonians, Circe", "3.2i Influences: Aeolus, Laestrygonians, Circe", "3.3 Book 11: The Underworld", "3.3i Influences: The Underworld", "3.4 Book 12: Sirens, Scylla and the Sacred Cattle", "3.4i Influences: Sirens, Scylla and the Sacred Cattle", "3.P Plot and Plan", "4.1 Books 13–16: Nostos", "4.1i Influences: Nostos", "4.2 Books 17–20: Anticipation", "4.2i Influences: Anticipation", "4.3 Books 21–24: Justice", "4.3i Influences: Justice", "4.4 The Whole Story: Three Later Works", "4.P Plot and Plan"],
  // The booklets as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y13-ot/', siteName: "Odyssey through Time: booklet pages",
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y13-ot-0-1', url: '0-1/', name: "0.1 Overview" },
    { id: 'y13-ot-0-2', url: '0-2/', name: "0.2 The Story of Troy" },
    { id: 'y13-ot-0-6', url: '0-6/', name: "0.6 Influence: Three Later Works" },
    { id: 'y13-ot-1-1', url: '1-1/', name: "1.1 The Proem" },
    { id: 'y13-ot-1-1i', url: '1-1i/', name: "1.1i Influences: The Proem" },
    { id: 'y13-ot-1-2', url: '1-2/', name: "1.2 Book 1: The Gods and Athena's Visit" },
    { id: 'y13-ot-1-2i', url: '1-2i/', name: "1.2i Influences: The Gods and Athena's Visit" },
    { id: 'y13-ot-1-3', url: '1-3/', name: "1.3 Book 2: Telemachus Holds Assembly" },
    { id: 'y13-ot-1-3i', url: '1-3i/', name: "1.3i Influences: Telemachus Holds Assembly" },
    { id: 'y13-ot-1-4', url: '1-4/', name: "1.4 Books 3 & 4: Pylos and Sparta" },
    { id: 'y13-ot-1-4i', url: '1-4i/', name: "1.4i Influences: Pylos and Sparta" },
    { id: 'y13-ot-1-p', url: '1-p/', name: "1.P Plot and Plan" },
    { id: 'y13-ot-2-1', url: '2-1/', name: "2.1 Book 5: Kalypso" },
    { id: 'y13-ot-2-1i', url: '2-1i/', name: "2.1i Influences: Kalypso" },
    { id: 'y13-ot-2-2', url: '2-2/', name: "2.2 Books 6–8: Phaeacia" },
    { id: 'y13-ot-2-2i', url: '2-2i/', name: "2.2i Influences: Phaeacia" },
    { id: 'y13-ot-2-p', url: '2-p/', name: "2.P Plot and Plan" },
    { id: 'y13-ot-3-1', url: '3-1/', name: "3.1 Book 9: Cicones, Lotus-Eaters and the Cyclops" },
    { id: 'y13-ot-3-1i', url: '3-1i/', name: "3.1i Influences: Cicones, Lotus-Eaters and the Cyclops" },
    { id: 'y13-ot-3-2', url: '3-2/', name: "3.2 Book 10: Aeolus, Laestrygonians, Circe" },
    { id: 'y13-ot-3-2i', url: '3-2i/', name: "3.2i Influences: Aeolus, Laestrygonians, Circe" },
    { id: 'y13-ot-3-3', url: '3-3/', name: "3.3 Book 11: The Underworld" },
    { id: 'y13-ot-3-3i', url: '3-3i/', name: "3.3i Influences: The Underworld" },
    { id: 'y13-ot-3-4', url: '3-4/', name: "3.4 Book 12: Sirens, Scylla and the Sacred Cattle" },
    { id: 'y13-ot-3-4i', url: '3-4i/', name: "3.4i Influences: Sirens, Scylla and the Sacred Cattle" },
    { id: 'y13-ot-3-p', url: '3-p/', name: "3.P Plot and Plan" },
    { id: 'y13-ot-4-1', url: '4-1/', name: "4.1 Books 13–16: Nostos" },
    { id: 'y13-ot-4-1i', url: '4-1i/', name: "4.1i Influences: Nostos" },
    { id: 'y13-ot-4-2', url: '4-2/', name: "4.2 Books 17–20: Anticipation" },
    { id: 'y13-ot-4-2i', url: '4-2i/', name: "4.2i Influences: Anticipation" },
    { id: 'y13-ot-4-3', url: '4-3/', name: "4.3 Books 21–24: Justice" },
    { id: 'y13-ot-4-3i', url: '4-3i/', name: "4.3i Influences: Justice" },
    { id: 'y13-ot-4-4', url: '4-4/', name: "4.4 The Whole Story: Three Later Works" },
    { id: 'y13-ot-4-p', url: '4-p/', name: "4.P Plot and Plan" }
  ],
  // Assessment: the assessment Doc only. The short questions live in the booklet pages (Coursework).
  sets: [
    { id: 's1', name: 'Odyssey through Time assessment', about: 'AS 91398 Lasting influences: the Odyssey and three later works (Virgil’s Aeneid, The Infinite Horizon, Nolan’s The Odyssey), all three booklets.', assess: 'y13-ot', mcq: null, sa: [], dnd: null }
  ]
});
