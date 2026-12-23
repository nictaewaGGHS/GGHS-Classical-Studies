/* Virgil’s Aeneid (Year 13): this unit's task list. Same pattern as units/y13-al/tasks.js.
   An exam unit, and an optional extra beside Alexander the Great (Nic, 24 Dec 2026): `optional: true` in courses.js.
   The unit's folder holds:
     pages.txt     the four booklets as one source file (see its header)
     practice.txt  model answers and practice quizzes; quizzes.txt  the topic quizzes for the badges
     index.html, <section>/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
     content.html  unit page address: forwards to the booklet pages.
     game.js       the badge story, shown on rank/
     tasks.js      this file: booklet sections (tracker nodes) and the exam card. */
courseUnit('y13-vi', {
  booklet: ["0.1 What is the Aeneid?", "0.2 Rome, Augustus and Virgil", "1.1 Book 1: The Storm and the Queen", "1.2 Book 2: The Fall of Troy", "1.3 Book 3: The Wanderings", "1.4 Book 4: Dido", "1.5 Review and Exam Practice", "2.1 Book 5: Games and Fire", "2.2 Book 6: The Underworld", "2.3 Book 7: A War Begins", "2.4 Book 8: The Site of Rome", "2.5 Review and Exam Practice", "3.1 Book 9: Under Siege", "3.2 Book 10: Pallas", "3.3 Book 11: Camilla", "3.4 Book 12: The Duel", "3.5 Review and Exam Practice", "4.1 The Heroic Impulse", "4.2 The Demands of Empire", "4.3 Dido and Gender", "4.4 Aeneas as Odysseus", "4.5 Aeneas as Achilles", "4.6 Gods and Fate", "4.7 What Scholars Argue", "4.8 Exam and Scholarship"],
  // The booklets as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y13-vi/', siteName: "Virgil’s Aeneid: booklet pages",
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y13-vi-0-1', url: '0-1/', name: "0.1 What is the Aeneid?" },
    { id: 'y13-vi-0-2', url: '0-2/', name: "0.2 Rome, Augustus and Virgil" },
    { id: 'y13-vi-1-1', url: '1-1/', name: "1.1 Book 1: The Storm and the Queen" },
    { id: 'y13-vi-1-2', url: '1-2/', name: "1.2 Book 2: The Fall of Troy" },
    { id: 'y13-vi-1-3', url: '1-3/', name: "1.3 Book 3: The Wanderings" },
    { id: 'y13-vi-1-4', url: '1-4/', name: "1.4 Book 4: Dido" },
    { id: 'y13-vi-1-5', url: '1-5/', name: "1.5 Review and Exam Practice" },
    { id: 'y13-vi-2-1', url: '2-1/', name: "2.1 Book 5: Games and Fire" },
    { id: 'y13-vi-2-2', url: '2-2/', name: "2.2 Book 6: The Underworld" },
    { id: 'y13-vi-2-3', url: '2-3/', name: "2.3 Book 7: A War Begins" },
    { id: 'y13-vi-2-4', url: '2-4/', name: "2.4 Book 8: The Site of Rome" },
    { id: 'y13-vi-2-5', url: '2-5/', name: "2.5 Review and Exam Practice" },
    { id: 'y13-vi-3-1', url: '3-1/', name: "3.1 Book 9: Under Siege" },
    { id: 'y13-vi-3-2', url: '3-2/', name: "3.2 Book 10: Pallas" },
    { id: 'y13-vi-3-3', url: '3-3/', name: "3.3 Book 11: Camilla" },
    { id: 'y13-vi-3-4', url: '3-4/', name: "3.4 Book 12: The Duel" },
    { id: 'y13-vi-3-5', url: '3-5/', name: "3.5 Review and Exam Practice" },
    { id: 'y13-vi-4-1', url: '4-1/', name: "4.1 The Heroic Impulse" },
    { id: 'y13-vi-4-2', url: '4-2/', name: "4.2 The Demands of Empire" },
    { id: 'y13-vi-4-3', url: '4-3/', name: "4.3 Dido and Gender" },
    { id: 'y13-vi-4-4', url: '4-4/', name: "4.4 Aeneas as Odysseus" },
    { id: 'y13-vi-4-5', url: '4-5/', name: "4.5 Aeneas as Achilles" },
    { id: 'y13-vi-4-6', url: '4-6/', name: "4.6 Gods and Fate" },
    { id: 'y13-vi-4-7', url: '4-7/', name: "4.7 What Scholars Argue" },
    { id: 'y13-vi-4-8', url: '4-8/', name: "4.8 Exam and Scholarship" }
  ],
  examRoom: { id: 'y13-vi', std: 'AS 91394' },   // its external exam practice (exam-room/data.js)
  // What the Assessment tab shows: the standard, how to plan, and the past questions that are quoted in the booklets (from NZQA papers).
  examInfo: {
    about: ['This unit is an optional extra, for two things: Scholarship, and Achievement Standard 91394: Analyse ideas and values of the classical world (external, 4 credits). Only sit 91394 if you haven’t done it already. If you did it on the Iliad in Year 12, use Virgil for Scholarship.', 'In 91394 you write one essay about the Aeneid and support it with evidence from the poem.', 'For Scholarship Classical Studies, the Aeneid is one of the topics you can use. In the 2026 Scholarship paper you wrote on two topics out of six, and then on sources about gods and mortals that you had not seen before. Section 4.8 shows you how.'],
    themesName: 'Plan an answer: a thesis and passages from early, middle and late in the poem',
    themes: ['Is Aeneas a hero because of his pietas, or in spite of what it costs?', 'How far do the gods and fate decide what people do?', 'Does the Aeneid praise Augustus’ Rome, or question it?', 'Is Aeneas right to kill Turnus?'],
    themesNote: 'For each question, write a one-sentence thesis that somebody could disagree with. Then choose one passage from Books 1 to 4, one from Books 5 to 8 and one from Books 9 to 12. The examiners said in 2025 that many answers never got past Books 1, 2 and 4.',
    papersNote: 'practise planning an answer to one from each year. Your text is the Aeneid. These are some of the questions from each paper, not all of them',
    papers: [
      { name: '2026', qs: ['Discuss the extent to which one or more characters was motivated by ethical duty.', 'Discuss the extent to which one or more characters demonstrated leadership through speech rather than their actions.', 'Discuss the extent to which a relationship(s) reveals the flaws of one or more characters.'] },
      { name: '2019', qs: ['Discuss the extent to which the identity of a character(s) in a classical text was affected by a journey they took.', 'Discuss the extent to which a character(s) in a classical text showed integrity.', 'Discuss the extent to which a character(s) in a classical text abused their power.'] },
      { name: '2018', qs: ['Discuss the extent to which a character(s) leads others by example.'] },
      { name: '2017', qs: ['Discuss the extent to which a character(s) in a classical text overcame an obstacle(s) in order to assert / reassert his or her identity.', 'Discuss the extent to which the power of a character(s) in a classical text was affected by others.'] }
    ]
  },
  // Exam unit: no assessment Doc. The short questions live in the booklet pages (Coursework).
  sets: [
    { id: 's1', name: 'Virgil’s Aeneid exam', about: 'External exam (AS 91394) and Scholarship: the ideas and values of the Aeneid (all four booklets).', assess: null, mcq: null, sa: [], dnd: null }
  ]
});
