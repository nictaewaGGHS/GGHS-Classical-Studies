/* Medusa (Year 13): this unit's task list. Same pattern as units/y13-ot/tasks.js.
   The assessment Doc (y13-me2 in server/Code.gs ASSESS) is in the Assessment tab.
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
  // Assessment: one Doc with tabs, the same way as Years 11 and 12. The new Doc id keeps any Doc made from the old placeholder template as it was.
  sets: [{ id: 's1', name: 'Assessment', about: '', assess: 'y13-me2', mcq: null, sa: [], dnd: null }],
  // What the Assessment tab shows above the Doc. The task and the schedule come from Nic's own AS 91398 task ("The Infernal Internal") and schedule, changed from the underworld to Medusa.
  // CLAUDE'S WORDS, FOR NIC TO CHECK (23 Dec 2026): the question prompts and the exemplar. When Nic is happy with them, delete the draft line.
  // Fields: see taskInfo in units/y11-rr/tasks.js. tools/assessment-doc.js makes the Doc's template from the same words, so change both together.
  taskInfo: {
    draft: 'The task and the schedule are from your 91398 task and schedule, changed to Medusa. Claude wrote the question prompts and the exemplar, so please check those.',
    standard: 'Achievement Standard 91398, version 2: Demonstrate understanding of the lasting influences of the classical world on other cultures across time (6 credits)', level: 'NCEA Level 3 / Curriculum Level 8',
    lead: 'This assessment requires you to demonstrate perceptive understanding of the lasting influences of Medusa across at least three points in time.',
    task: [
      'You will write a persuasive essay of about 2000-3000 words on this question: To what extent has Medusa had a lasting influence on other cultures through time?',
      'In this assessment you may work in groups to collect and gather evidence and to develop your ideas through discussion. However, you must submit your own work for the assessment and you will be assessed individually.',
      'Please pay careful attention to the focus of the standard: lasting influences. You will be assessed on how perceptively you explain the lasting influences, not the individual time periods in isolation. You must conform to the assessment and authenticity standards of the Faculty of Social Science. There are no opportunities for reassessment or re-submission.'
    ],
    intro: { name: 'For every point in time', pages: ['1/'], prompts: ['Use the same questions each time, so that you can compare your answers:', 'How is Medusa represented? Use one or two artworks or texts as evidence.', 'What was the purpose of that representation: who made it, for whom, and what was it meant to do?', 'What has this culture taken from earlier versions, what has it changed, and why?'] },
    steps: [
      { head: 'Choose at least three points in time. Use Greece, Rome and one later culture, or Greece or Rome and two later cultures:', parts: [
        { name: 'Archaic Greece', pages: ['2/', '3/'], groups: [['', ['Why was a frightening face put on temples, shields and cups?']]] },
        { name: 'Classical and Hellenistic Greece', pages: ['4/', '5/'], groups: [['', ['Why did the monster become a beautiful woman, and does she keep her power?']]] },
        { name: 'Rome', pages: ['1/', '6/'], groups: [['', ['How does Ovid change her story, and why did Romans want her face on floors, jewellery and coffins?']]] },
        { name: 'Renaissance and Baroque Europe', pages: ['7/'], groups: [['', ['What did patrons such as the Medici want from the myth? Why is she shown at the moment of death?']]] },
        { name: 'The modern world', pages: ['8/'], groups: [['', ['Why do Garbati, Versace and others return to her? Is she a victim, a threat or a brand?']]] }
      ] },
      { head: 'Then build your argument:', parts: [
        { name: 'Links between them', pages: ['5/', '8/'], groups: [['', ['What stayed the same, what changed, and what came back?', 'Did a later artist know the classical version directly, or through someone else?']]] },
        { name: 'Reasons', pages: ['1/', '8/'], groups: [['', ['What did each culture value, fear or need that explains the change?', 'What can your evidence not tell you?']]] }
      ] }],
    tabs: ['Plan', 'Essay'],
    copyNote: 'the three questions for every point in time, and the ones for the periods you chose, into your Plan tab. Write the whole essay in the Essay tab.',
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
