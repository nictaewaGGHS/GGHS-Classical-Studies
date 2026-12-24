/* Roman Art and Architecture (Year 13): this unit's task list. Same pattern as units/y13-vi/tasks.js.
   An exam unit, and an optional extra beside Alexander the Great: `optional: true` in courses.js. Nic asked for the unit on 24 Dec 2026;
   the year and the standard (91395) are Claude's choice, for Nic to check.
   The unit's folder holds:
     pages.txt     the four booklets as one source file (see its header)
     practice.txt  model answers and practice quizzes; quizzes.txt  the topic quizzes for the badges
     index.html, <section>/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
     content.html  unit page address: forwards to the booklet pages.
     game.js       the badge story, shown on rank/
     tasks.js      this file: booklet sections (tracker nodes) and the exam card. */
courseUnit('y13-ra', {
  booklet: ["1.1 How to Look at Roman Art", "1.2 Greek Art, Roman Art", "1.3 Arches, Concrete and Columns", "1.4 The Pont du Gard", "1.5 Augustus of Prima Porta", "2.1 The Ara Pacis: Gods and Ancestors", "2.2 The Ara Pacis: The Family Walk", "2.3 The Arch of Titus", "2.4 Trajan’s Column", "2.5 The Arch of Constantine", "3.1 The Maison Carrée", "3.2 The Pantheon", "3.3 The Temple of Bacchus, Baalbek", "3.4 The Theatre at Lepcis Magna", "3.5 The Colosseum", "3.6 The Hadrianic Baths at Lepcis Magna", "4.1 Hadrian’s Villa", "4.2 Faces of the Republic", "4.3 Two Emperors: Commodus and Philip", "4.4 Mosaics from Hadrian’s Villa", "4.5 Putting Works Side by Side", "4.6 Writing the Essay"],
  // The booklets as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y13-ra/', siteName: "Roman Art and Architecture: booklet pages",
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y13-ra-1-1', url: '1-1/', name: "1.1 How to Look at Roman Art" },
    { id: 'y13-ra-1-2', url: '1-2/', name: "1.2 Greek Art, Roman Art" },
    { id: 'y13-ra-1-3', url: '1-3/', name: "1.3 Arches, Concrete and Columns" },
    { id: 'y13-ra-1-4', url: '1-4/', name: "1.4 The Pont du Gard" },
    { id: 'y13-ra-1-5', url: '1-5/', name: "1.5 Augustus of Prima Porta" },
    { id: 'y13-ra-2-1', url: '2-1/', name: "2.1 The Ara Pacis: Gods and Ancestors" },
    { id: 'y13-ra-2-2', url: '2-2/', name: "2.2 The Ara Pacis: The Family Walk" },
    { id: 'y13-ra-2-3', url: '2-3/', name: "2.3 The Arch of Titus" },
    { id: 'y13-ra-2-4', url: '2-4/', name: "2.4 Trajan’s Column" },
    { id: 'y13-ra-2-5', url: '2-5/', name: "2.5 The Arch of Constantine" },
    { id: 'y13-ra-3-1', url: '3-1/', name: "3.1 The Maison Carrée" },
    { id: 'y13-ra-3-2', url: '3-2/', name: "3.2 The Pantheon" },
    { id: 'y13-ra-3-3', url: '3-3/', name: "3.3 The Temple of Bacchus, Baalbek" },
    { id: 'y13-ra-3-4', url: '3-4/', name: "3.4 The Theatre at Lepcis Magna" },
    { id: 'y13-ra-3-5', url: '3-5/', name: "3.5 The Colosseum" },
    { id: 'y13-ra-3-6', url: '3-6/', name: "3.6 The Hadrianic Baths at Lepcis Magna" },
    { id: 'y13-ra-4-1', url: '4-1/', name: "4.1 Hadrian’s Villa" },
    { id: 'y13-ra-4-2', url: '4-2/', name: "4.2 Faces of the Republic" },
    { id: 'y13-ra-4-3', url: '4-3/', name: "4.3 Two Emperors: Commodus and Philip" },
    { id: 'y13-ra-4-4', url: '4-4/', name: "4.4 Mosaics from Hadrian’s Villa" },
    { id: 'y13-ra-4-5', url: '4-5/', name: "4.5 Putting Works Side by Side" },
    { id: 'y13-ra-4-6', url: '4-6/', name: "4.6 Writing the Essay" }
  ],
  examRoom: { id: 'y13-ra', std: 'AS 91395' },   // its external exam practice (exam-room/data.js)
  // What the Assessment tab shows: the standard, how to plan, and past questions from NZQA papers.
  examInfo: {
    about: ['This unit is an optional extra, for Achievement Standard 91395: Analyse the significance of a work(s) of art in the classical world (external, 4 credits). The works in it are also useful for Scholarship.', 'In 91395 you answer one question in one essay of about 800 to 900 words. There is no set list of works, so you can use any work in this unit.', 'The examiners said in 2025 that one work in depth is better than several in a hurry. Sections 4.5 and 4.6 show you how to choose your work and plan the essay.'],
    themesName: 'Plan an answer: choose one main work, two or three features, and one work to compare it with',
    themes: ['How far does the form of the work follow from its function?', 'Whose message is it, and who was meant to get it?', 'How typical is it of its period?', 'What does it owe to Greece, and what did later people take from it?'],
    themesNote: 'For each question, write a one-sentence thesis that says how far. Then choose the features that prove it, and add a “so what” to each one.',
    papersNote: 'practise planning an answer to one from each year. You will find all the questions from 2021 to 2026 in the Exam room',
    papers: [
      { name: '2026', qs: ['Discuss the depiction of a figure(s) in one or more classical art works. To what extent is the style of that depiction typical of the period in which it was created?', 'Discuss the extent to which the design and/or construction of one or more classical art works could be considered complex.'] },
      { name: '2025', qs: ['Discuss the extent to which idealism could be used to describe the style of one or more classical art works.', 'Discuss the significance of narrative as a feature of one or more classical art works.'] },
      { name: '2022', qs: ['Discuss the extent to which the form and function of one or more classical art works were connected.', 'Discuss the extent to which an illusion of depth was able to be achieved in one or more classical art works.'] },
      { name: '2021', qs: ['Discuss the extent to which one or more classical art works celebrated peace and/or prosperity.', 'Discuss the extent to which a classical artist(s) was innovative with their use of space when creating an art work(s).'] }
    ]
  },
  // Exam unit: no assessment Doc. The short questions live in the booklet pages (Coursework).
  sets: [
    { id: 's1', name: 'Roman art and architecture exam', about: 'External exam (AS 91395) and Scholarship: the significance of works of Roman art and architecture (all four booklets).', assess: null, mcq: null, sa: [], dnd: null }
  ]
});
