/* Iliad vs Troy (Year 12): this unit's task list. Same pattern as units/y11-gm/tasks.js.
   The unit's folder holds:
     pages.txt     the booklets as one source file (see its header)
     index.html, <section>/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab; the assessment Doc is in its Assessment tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          the booklets' organisers, cropped from the v2 Slides booklets
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y12-il', {
  booklet: ["0.1 The Iliad in 52 Days", "0.2 Context: Myth, History and the Homeric Question", "0.3 The Homeric Value System", "1.0 Mēnis: The Proem and the Wrath of Achilles", "1.1 Timē: The Quarrel over Honour", "2.1 Authority: Kings, Sceptres and Assemblies", "3.1 Xenia and Dikē: Paris and the Broken Guest-Bond", "3.2 Dikē: Broken Oaths and Trojan Guilt", "3.3 Xenia across Enemy Lines", "4.1 Aidōs: Hector, Protector of Troy", "4.2 Kleos: The Heroic Code of Sarpedon", "5.1 Sōphrosynē: Diomedes the Paragon", "5.2 Hybris: Patroclus and Hector Overstep", "6.1 Mēnis and Choice: The Embassy to Achilles", "7.1 The Gods: The Will of Zeus and Divine Bargains", "7.2 The Gods: Deception and the Battle of the Gods", "7.3 Atē: Who Is to Blame?", "8.1 Wrath Unbound: Achilles beyond Humanity", "9.1 Pity and Mortality: The Ransom of Hector", "10.1 Women: Prizes, Weavers and Mourners", "S.1 Synthesis: The Values of the Iliad", "T0.1 Two Works, Two Cultures", "T0.2 How to Compare", "T0.3 Two Story Maps", "T1.1 The Gods", "T2.1 Achilles: Kleos and the Choice", "T3.1 The Quarrel: Timē and the Prize", "T4.1 Why Fight? Xenia, Helen and Power", "T5.1 Hector: Duty, Family and Aidōs", "T6.1 Patroclus: Companion or Cousin?", "T7.1 Women: Helen, Briseis and Andromache", "T8.1 Achilles and Hector: the Duel and the Body", "T9.1 Priam and Achilles: Pity", "T10.1 Endings: a Funeral or the Fall of Troy?", "TS.1 Values Map"],
  // The booklets as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y12-il/', siteName: "Iliad vs Troy: booklet pages",
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y12-il-0-1', url: '0-1/', name: "0.1 The Iliad in 52 Days" },
    { id: 'y12-il-0-2', url: '0-2/', name: "0.2 Context: Myth, History and the Homeric Question" },
    { id: 'y12-il-0-3', url: '0-3/', name: "0.3 The Homeric Value System" },
    { id: 'y12-il-1-0', url: '1-0/', name: "1.0 Mēnis: The Proem and the Wrath of Achilles" },
    { id: 'y12-il-1-1', url: '1-1/', name: "1.1 Timē: The Quarrel over Honour" },
    { id: 'y12-il-2-1', url: '2-1/', name: "2.1 Authority: Kings, Sceptres and Assemblies" },
    { id: 'y12-il-3-1', url: '3-1/', name: "3.1 Xenia and Dikē: Paris and the Broken Guest-Bond" },
    { id: 'y12-il-3-2', url: '3-2/', name: "3.2 Dikē: Broken Oaths and Trojan Guilt" },
    { id: 'y12-il-3-3', url: '3-3/', name: "3.3 Xenia across Enemy Lines" },
    { id: 'y12-il-4-1', url: '4-1/', name: "4.1 Aidōs: Hector, Protector of Troy" },
    { id: 'y12-il-4-2', url: '4-2/', name: "4.2 Kleos: The Heroic Code of Sarpedon" },
    { id: 'y12-il-5-1', url: '5-1/', name: "5.1 Sōphrosynē: Diomedes the Paragon" },
    { id: 'y12-il-5-2', url: '5-2/', name: "5.2 Hybris: Patroclus and Hector Overstep" },
    { id: 'y12-il-6-1', url: '6-1/', name: "6.1 Mēnis and Choice: The Embassy to Achilles" },
    { id: 'y12-il-7-1', url: '7-1/', name: "7.1 The Gods: The Will of Zeus and Divine Bargains" },
    { id: 'y12-il-7-2', url: '7-2/', name: "7.2 The Gods: Deception and the Battle of the Gods" },
    { id: 'y12-il-7-3', url: '7-3/', name: "7.3 Atē: Who Is to Blame?" },
    { id: 'y12-il-8-1', url: '8-1/', name: "8.1 Wrath Unbound: Achilles beyond Humanity" },
    { id: 'y12-il-9-1', url: '9-1/', name: "9.1 Pity and Mortality: The Ransom of Hector" },
    { id: 'y12-il-10-1', url: '10-1/', name: "10.1 Women: Prizes, Weavers and Mourners" },
    { id: 'y12-il-s-1', url: 's-1/', name: "S.1 Synthesis: The Values of the Iliad" },
    { id: 'y12-il-t0-1', url: 't0-1/', name: "T0.1 Two Works, Two Cultures" },
    { id: 'y12-il-t0-2', url: 't0-2/', name: "T0.2 How to Compare" },
    { id: 'y12-il-t0-3', url: 't0-3/', name: "T0.3 Two Story Maps" },
    { id: 'y12-il-t1-1', url: 't1-1/', name: "T1.1 The Gods" },
    { id: 'y12-il-t2-1', url: 't2-1/', name: "T2.1 Achilles: Kleos and the Choice" },
    { id: 'y12-il-t3-1', url: 't3-1/', name: "T3.1 The Quarrel: Timē and the Prize" },
    { id: 'y12-il-t4-1', url: 't4-1/', name: "T4.1 Why Fight? Xenia, Helen and Power" },
    { id: 'y12-il-t5-1', url: 't5-1/', name: "T5.1 Hector: Duty, Family and Aidōs" },
    { id: 'y12-il-t6-1', url: 't6-1/', name: "T6.1 Patroclus: Companion or Cousin?" },
    { id: 'y12-il-t7-1', url: 't7-1/', name: "T7.1 Women: Helen, Briseis and Andromache" },
    { id: 'y12-il-t8-1', url: 't8-1/', name: "T8.1 Achilles and Hector: the Duel and the Body" },
    { id: 'y12-il-t9-1', url: 't9-1/', name: "T9.1 Priam and Achilles: Pity" },
    { id: 'y12-il-t10-1', url: 't10-1/', name: "T10.1 Endings: a Funeral or the Fall of Troy?" },
    { id: 'y12-il-ts-1', url: 'ts-1/', name: "TS.1 Values Map" }
  ],
  // Assessment: the assessment Doc only. The short questions live in the booklet pages (Coursework).
  sets: [
    { id: 's1', name: 'Iliad vs Troy assessment', about: 'Compare and contrast the ideas and values of Homer’s Iliad and Petersen’s Troy (all three booklets).', assess: 'y12-il', mcq: null, sa: [], dnd: null }
  ]
});
