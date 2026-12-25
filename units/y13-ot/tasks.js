/* Odyssey through Time (Year 13): this unit's task list. Same pattern as units/y12-gr/tasks.js.
   The assessment Doc (y13-ot2 in server/Code.gs ASSESS) is in the Assessment tab.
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
    { id: 'y13-ot-0-1', url: '0-1/', name: "0.1 Overview", read: 1 },
    { id: 'y13-ot-0-2', url: '0-2/', name: "0.2 The Story of Troy" },
    { id: 'y13-ot-0-6', url: '0-6/', name: "0.6 Influence: Three Later Works", read: 1 },
    { id: 'y13-ot-1-1', url: '1-1/', name: "1.1 The Proem" },
    { id: 'y13-ot-1-1i', url: '1-1i/', name: "1.1i Influences: The Proem" },
    { id: 'y13-ot-1-2', url: '1-2/', name: "1.2 Book 1: The Gods and Athena's Visit" },
    { id: 'y13-ot-1-2i', url: '1-2i/', name: "1.2i Influences: The Gods and Athena's Visit" },
    { id: 'y13-ot-1-3', url: '1-3/', name: "1.3 Book 2: Telemachus Holds Assembly" },
    { id: 'y13-ot-1-3i', url: '1-3i/', name: "1.3i Influences: Telemachus Holds Assembly" },
    { id: 'y13-ot-1-4', url: '1-4/', name: "1.4 Books 3 & 4: Pylos and Sparta" },
    { id: 'y13-ot-1-4i', url: '1-4i/', name: "1.4i Influences: Pylos and Sparta" },
    { id: 'y13-ot-1-p', url: '1-p/', name: "1.P Plot and Plan", read: 1 },
    { id: 'y13-ot-2-1', url: '2-1/', name: "2.1 Book 5: Kalypso" },
    { id: 'y13-ot-2-1i', url: '2-1i/', name: "2.1i Influences: Kalypso" },
    { id: 'y13-ot-2-2', url: '2-2/', name: "2.2 Books 6–8: Phaeacia" },
    { id: 'y13-ot-2-2i', url: '2-2i/', name: "2.2i Influences: Phaeacia" },
    { id: 'y13-ot-2-p', url: '2-p/', name: "2.P Plot and Plan", read: 1 },
    { id: 'y13-ot-3-1', url: '3-1/', name: "3.1 Book 9: Cicones, Lotus-Eaters and the Cyclops" },
    { id: 'y13-ot-3-1i', url: '3-1i/', name: "3.1i Influences: Cicones, Lotus-Eaters and the Cyclops" },
    { id: 'y13-ot-3-2', url: '3-2/', name: "3.2 Book 10: Aeolus, Laestrygonians, Circe" },
    { id: 'y13-ot-3-2i', url: '3-2i/', name: "3.2i Influences: Aeolus, Laestrygonians, Circe" },
    { id: 'y13-ot-3-3', url: '3-3/', name: "3.3 Book 11: The Underworld" },
    { id: 'y13-ot-3-3i', url: '3-3i/', name: "3.3i Influences: The Underworld" },
    { id: 'y13-ot-3-4', url: '3-4/', name: "3.4 Book 12: Sirens, Scylla and the Sacred Cattle" },
    { id: 'y13-ot-3-4i', url: '3-4i/', name: "3.4i Influences: Sirens, Scylla and the Sacred Cattle" },
    { id: 'y13-ot-3-p', url: '3-p/', name: "3.P Plot and Plan", read: 1 },
    { id: 'y13-ot-4-1', url: '4-1/', name: "4.1 Books 13–16: Nostos" },
    { id: 'y13-ot-4-1i', url: '4-1i/', name: "4.1i Influences: Nostos" },
    { id: 'y13-ot-4-2', url: '4-2/', name: "4.2 Books 17–20: Anticipation" },
    { id: 'y13-ot-4-2i', url: '4-2i/', name: "4.2i Influences: Anticipation" },
    { id: 'y13-ot-4-3', url: '4-3/', name: "4.3 Books 21–24: Justice" },
    { id: 'y13-ot-4-3i', url: '4-3i/', name: "4.3i Influences: Justice" },
    { id: 'y13-ot-4-4', url: '4-4/', name: "4.4 The Whole Story: Three Later Works", read: 1 },
    { id: 'y13-ot-4-p', url: '4-p/', name: "4.P Plot and Plan", read: 1 }
  ],
  // Assessment: one Doc with tabs, the same way as Years 11 and 12. The new Doc id keeps any Doc made from the old placeholder template as it was.
  sets: [{ id: 's1', name: 'Assessment', about: '', assess: 'y13-ot2', mcq: null, sa: [], dnd: null }],
  // What the Assessment tab shows above the Doc. The task and the schedule come from Nic's own AS 91398 task ("The Infernal Internal") and schedule, changed from the underworld to the Odyssey.
  // CLAUDE'S WORDS, FOR NIC TO CHECK (23 Dec 2026): the question prompts and the exemplar. When Nic is happy with them, delete the draft line.
  // Fields: see taskInfo in units/y11-rr/tasks.js. tools/assessment-doc.js makes the Doc's template from the same words, so change both together.
  taskInfo: {
    draft: 'The task and the schedule are from your 91398 task and schedule, changed to Homer’s Odyssey. Claude wrote the question prompts and the exemplar, so please check those.',
    standard: 'Achievement Standard 91398, version 2: Demonstrate understanding of the lasting influences of the classical world on other cultures across time (6 credits)', level: 'NCEA Level 3 / Curriculum Level 8',
    lead: 'This assessment requires you to demonstrate perceptive understanding of the lasting influences of Homer’s Odyssey across at least three points in time.',
    task: [
      'You will write a persuasive essay of about 2000-3000 words on this question: To what extent has Homer’s Odyssey had a lasting influence on other cultures through time?',
      'In this assessment you may work in groups to collect and gather evidence and to develop your ideas through discussion. However, you must submit your own work for the assessment and you will be assessed individually.',
      'Please pay careful attention to the focus of the standard: lasting influences. You will be assessed on how perceptively you explain the lasting influences, not the individual time periods in isolation. You must conform to the assessment and authenticity standards of the Faculty of Social Science. There are no opportunities for reassessment or re-submission.'
    ],
    // Nic's own words (91398 task, 2019). Nic, 26 Dec 2026: stick to my assessment task wording, do not reword.
    intro: { name: 'For each period of time', pages: ['0-6/'], prompts: ['You should consider:', 'How your mythological case study is represented', 'The purpose of that representation'] },
    steps: [
      { head: 'Start from Homer and use three later points in time:', parts: [
        { name: 'Virgil’s Aeneid (29-19 BCE)', pages: ['0-6/', '4-4/'], groups: [['', ['How does Virgil turn a story about going home into a story about founding Rome?']]] },
        { name: 'The Infinite Horizon (2007-11)', pages: ['0-6/', '4-4/'], groups: [['', ['Why does Homer suit a story about soldiers coming home from Iraq and Afghanistan?']]] },
        { name: 'Nolan’s The Odyssey (2026)', pages: ['0-6/', '4-4/'], groups: [['', ['Why does Nolan build the film around ‘Zeus’s law’ and a veteran’s guilt?']]] }
      ] },
      { head: 'Follow two or three of these through the works:', parts: [
        { name: 'The gods', pages: ['1-1i/', '1-2i/'], groups: [['', ['Who takes over the work of the gods when a later culture leaves them out?']]] },
        { name: 'Xenia', pages: ['1-2i/', '2-2i/'], groups: [['', ['What does each culture think happens when hospitality is broken?']]] },
        { name: 'Monsters and temptations', pages: ['3-1i/', '3-4i/'], groups: [['', ['What does each Cyclops, Siren or witch stand for?']]] },
        { name: 'The dead', pages: ['3-3i/'], groups: [['', ['What does the hero learn from the dead, and who is it for?']]] },
        { name: 'Penelope and the son', pages: ['1-3i/', '4-3i/'], groups: [['', ['What power does each work give to the people who wait?']]] },
        { name: 'Homecoming and justice', pages: ['4-2i/', '4-3i/'], groups: [['', ['Is the killing at the end just, and does the hero really get home?']]] }
      ] },
      { head: 'Then build your argument:', parts: [
        { name: 'Links between them', pages: ['4-4/'], groups: [['', ['What stayed the same, what changed, and what came back?', 'Did a later artist know the classical version directly, or through someone else?']]] },
        { name: 'Reasons', pages: ['4-4/', '4-p/'], groups: [['', ['What did each culture value, fear or need that explains the change?', 'What can your evidence not tell you?']]] }
      ] }],
    tabs: ['Plan', 'Essay'],
    copyNote: 'the two things to consider for each period of time, and the ones for the ideas you are following, into your Plan tab. Write the whole essay in the Essay tab.',
    tabNotes: { Plan: 'Copy the prompts you need from the Task tab and paste them here. Then plan your essay.', Essay: 'Write your whole essay here, about 2000-3000 words.' },
    // Achieved, Merit, Excellence.
    criteria: [
      'For Achieved you must analyse the lasting influences of the classical world on other cultures, using primary source evidence.',
      'For Merit you must give an informed analysis: develop hypotheses about the influences and explain a range of aspects, using evidence of specific relevance.',
      'For Excellence you must analyse with perception and show insight.'
    ],
    schedule: [
      [['Analyses aspects of the classical world and of other cultures at three different points in time.'], ['Links the three points in time to each other explicitly.'], ['Finds themes and patterns across the points in time.']],
      [['Shows the influences explicitly, in light of that analysis. Describing each period is not enough.'], ['Develops hypotheses about the influences and explains a range of aspects.'], ['Analyses the reasons behind similarities and differences, through insightful discussion of context and cultural expectations.']],
      [['Uses sufficient primary source evidence.'], ['Uses primary source evidence that is specific and relevant.'], ['Discusses the limitations of the evidence.']]
    ],
    exemplarNote: 'These examples are about Orpheus and Eurydice, which is not one of your units. Each is one part of an essay, not a whole one. Look at how each one explains influence, then do the same for your own evidence.',
    exemplar: [
      ['In Virgil’s Georgics, Orpheus goes down to the underworld to bring back his wife Eurydice. He is allowed to lead her out as long as he does not look back, but he looks and loses her. In 1607 Monteverdi used the same story in his opera L’Orfeo. Orpheus still sings to get into the underworld and he still looks back.',
        'The musical Hadestown opened on Broadway in 2019. It also has the walk out of the underworld and the look back. In this version Eurydice goes to Hadestown because she is hungry and poor. This shows that the story of Orpheus had a lasting influence, because people were still using it two thousand years later.'],
      ['Virgil’s Orpheus fails because of furor, a madness that overcomes him. Eurydice asks what madness has ruined them both. Romans valued self-control, so his backward look is a moral failure as well as a sad one. Monteverdi’s opera keeps this idea. After Orfeo looks back, the chorus says that he conquered the underworld but was then conquered by his own feelings.',
        'However, the ending changes. In Virgil, Orpheus is torn apart. In the opera’s 1609 score, Apollo comes down and takes him up to heaven. This suggests that the classical story lasted because each culture could keep its warning about passion and change what happened next. An audience at a Christian court could be offered comfort where Virgil offered none.'],
      ['The look back is the part of the myth that all three versions keep, but the reason for it changes, and that is where the influence is clearest. For Virgil it is furor, written for Romans who had just lived through civil war and knew what passion could destroy. For Monteverdi’s court audience it is a lesson about ruling yourself. In Hadestown it is doubt: Orpheus stops trusting that anyone is behind him, in a world where Hades has taught poor people to build a wall and fear each other. The classical story supplies the shape, and each culture fills it with the failure it fears most.',
        'It would be too simple, though, to draw a straight line from Virgil to Broadway. Ovid had already answered Virgil by giving Eurydice no complaint, since all she could complain of was being loved, and later artists often knew both poets. We also have no early Greek version that tells the whole story, so we can’t be sure how much Virgil himself invented. The lasting influence is therefore not one fixed myth handed down. It is an argument about love and self-control that Rome wrote down and later cultures have kept rewriting.']
    ]
  }
});
