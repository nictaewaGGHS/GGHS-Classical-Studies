/* The Underworld through Time (Year 13): this unit's task list. Same pattern as units/y13-me/tasks.js.
   The assessment Doc (y13-uw in server/Code.gs ASSESS) is in the Assessment tab.
   The unit's folder holds:
     pages.txt     the three booklets as one source file (see its header)
     practice.txt, quizzes.txt, game.js   model answers and quizzes, the badge ladder, and its story
     index.html, <part>/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
     content.html  unit page address: forwards to the booklet pages.
     tasks.js      this file: booklet parts (tracker nodes) and the assessment. */
courseUnit('y13-uw', {
  booklet: ["1.1 The Greek View of Death", "1.2 Greek Souls", "1.3 Ghosts", "2.1 Odysseus among the Dead", "2.2 Persephone and Demeter", "2.3 Herakles and Cerberus", "2.4 The Frogs", "2.5 Visions of the Greek Underworld", "3.1 Virgil’s Orpheus", "3.2 Aeneas and the Sibyl", "3.3 Juno, Ino and Athamas", "3.4 Proserpina", "3.5 Ovid’s Orpheus", "3.6 Visions of the Roman Underworld", "4.1 Dante and His World", "4.2 Into Hell: Cantos 1 to 4", "4.3 Down to the Bottom: Cantos 5 to 34", "4.4 Visions of Dante’s Underworld"],
  // The booklets as web pages: one page per booklet part, in the same order as the tracker nodes above.
  site: 'units/y13-uw/', siteName: "Underworld: booklet pages",
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y13-uw-1-1', url: '1-1/', name: "1.1 The Greek View of Death" },
    { id: 'y13-uw-1-2', url: '1-2/', name: "1.2 Greek Souls" },
    { id: 'y13-uw-1-3', url: '1-3/', name: "1.3 Ghosts" },
    { id: 'y13-uw-2-1', url: '2-1/', name: "2.1 Odysseus among the Dead" },
    { id: 'y13-uw-2-2', url: '2-2/', name: "2.2 Persephone and Demeter" },
    { id: 'y13-uw-2-3', url: '2-3/', name: "2.3 Herakles and Cerberus" },
    { id: 'y13-uw-2-4', url: '2-4/', name: "2.4 The Frogs" },
    { id: 'y13-uw-2-5', url: '2-5/', name: "2.5 Visions of the Greek Underworld" },
    { id: 'y13-uw-3-1', url: '3-1/', name: "3.1 Virgil’s Orpheus" },
    { id: 'y13-uw-3-2', url: '3-2/', name: "3.2 Aeneas and the Sibyl" },
    { id: 'y13-uw-3-3', url: '3-3/', name: "3.3 Juno, Ino and Athamas" },
    { id: 'y13-uw-3-4', url: '3-4/', name: "3.4 Proserpina" },
    { id: 'y13-uw-3-5', url: '3-5/', name: "3.5 Ovid’s Orpheus" },
    { id: 'y13-uw-3-6', url: '3-6/', name: "3.6 Visions of the Roman Underworld" },
    { id: 'y13-uw-4-1', url: '4-1/', name: "4.1 Dante and His World" },
    { id: 'y13-uw-4-2', url: '4-2/', name: "4.2 Into Hell: Cantos 1 to 4" },
    { id: 'y13-uw-4-3', url: '4-3/', name: "4.3 Down to the Bottom: Cantos 5 to 34" },
    { id: 'y13-uw-4-4', url: '4-4/', name: "4.4 Visions of Dante’s Underworld" }
  ],
  sets: [{ id: 's1', name: 'Assessment', about: '', assess: 'y13-uw', mcq: null, sa: [], dnd: null }],
  // What the Assessment tab shows above the Doc. The task and the schedule come from Nic's own AS 91398 task, "The Infernal Internal".
  // CLAUDE'S WORDS, FOR NIC TO CHECK (24 Dec 2026): the question prompts and the exemplar. When Nic is happy with them, delete the draft line.
  // Fields: see taskInfo in units/y11-rr/tasks.js. tools/assessment-doc.js makes the Doc's template from the same words, so change both together.
  taskInfo: {
    draft: 'The task and the schedule are from your 91398 task and schedule. Claude wrote the question prompts and the exemplar, so please check those.',
    standard: 'Achievement Standard 91398, version 2: Demonstrate understanding of the lasting influences of the classical world on other cultures across time (6 credits)', level: 'NCEA Level 3 / Curriculum Level 8',
    lead: 'This assessment requires you to demonstrate perceptive understanding of the lasting influences of the classical underworld across at least three points in time.',
    task: [
      'You will write a persuasive essay of about 2000-3000 words on this question: To what extent has the classical underworld had a lasting influence on other cultures through time?',
      'In this assessment you may work in groups to collect and gather evidence and to develop your ideas through discussion. However, you must submit your own work for the assessment and you will be assessed individually.',
      'Please pay careful attention to the focus of the standard: lasting influences. You will be assessed on how perceptively you explain the lasting influences, not the individual time periods in isolation. You must conform to the assessment and authenticity standards of the Faculty of Social Science. There are no opportunities for reassessment or re-submission.'
    ],
    intro: { name: 'For every point in time', pages: ['1-1/'], prompts: ['Use the same questions each time, so that you can compare your answers:', 'How is the underworld represented? Think about its mood, its geography, the journey down (katabasis) and the soul. Quote your evidence.', 'What was the purpose of that representation: who wrote it, for whom, and what was it meant to do?', 'What has this writer taken from earlier versions, what is changed, and why?'] },
    steps: [
      { head: 'Your three points in time:', parts: [
        { name: 'Greece', pages: ['2-1/', '2-5/'], groups: [['', ['What does Homer’s underworld look and feel like, and who gets a better fate in later Greek versions?']]] },
        { name: 'Rome', pages: ['3-2/', '3-6/'], groups: [['', ['How does Virgil turn Homer’s underworld into a story about duty and Rome?', 'What does Ovid do differently, and why?']]] },
        { name: 'Medieval Italy', pages: ['4-2/', '4-3/', '4-4/'], groups: [['', ['Which classical people, places and monsters does Dante keep, and what jobs do they do in a Christian hell?']]] },
        { name: 'The modern world (if you want a fourth)', pages: ['4-4/'], groups: [['', ['Which film, game, book or piece of music still uses the classical underworld, and what for?']]] }
      ] },
      { head: 'Then build your argument:', parts: [
        { name: 'Links between them', pages: ['3-6/', '4-4/'], groups: [['', ['What stayed the same, what changed, and what came back?', 'Did a later writer know the Greek version directly, or through someone else?']]] },
        { name: 'Reasons', pages: ['3-6/', '4-1/'], groups: [['', ['What did each culture believe or need that explains the change?', 'What can your evidence not tell you?']]] }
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
    exemplarNote: 'These examples are about Pygmalion, the sculptor who falls in love with his statue, which is not in this unit. Each is one part of an essay, not a whole one. Look at how each one explains influence, then do the same for your own evidence.',
    exemplar: [
      ['In Ovid’s Metamorphoses, Pygmalion doesn’t like real women, so he carves a perfect woman out of ivory. He falls in love with her and prays to Venus, and the statue comes to life. In 1913 George Bernard Shaw used the story in his play Pygmalion. A professor called Higgins takes Eliza, a poor flower seller, and teaches her to speak like a duchess.',
        'The musical My Fair Lady (1956) is based on Shaw’s play and uses the same characters. In all three a man makes a woman into what he wants. This shows that Ovid’s story had a lasting influence, because people were still using it nearly two thousand years later.'],
      ['Ovid’s statue never speaks. She doesn’t even have a name. When she wakes she blushes and sees her lover and the sky at the same moment, so her whole world begins with him. Shaw keeps the idea of a man who makes a woman, but he changes the material. Higgins doesn’t carve ivory. He changes the way Eliza speaks, because in Edwardian London your accent decided your class.',
        'This suggests that the myth lasted because it could carry a new question. For Ovid it is about art so good that it seems to be alive. For Shaw, who wanted society to change, it is about whether class is real or only taught. The biggest change is the ending. Ovid’s statue marries her maker, but Eliza argues with hers and walks out.'],
      ['What lasted is not so much the statue as the question she can’t ask in Ovid: what does the made woman think? Ovid may be hinting at it. The story is sung by Orpheus, who has just turned away from women, so we hear about a perfect silent wife from a singer with his own reasons for wanting one. Shaw gives the statue a voice, and she uses it to leave. In a Britain where women were campaigning for the vote, it would have been hard to write her any other way.',
        'Yet the influence also pulls backwards. Audiences wanted Ovid’s ending, and Shaw wrote an afterword to insist that Eliza doesn’t marry Higgins. My Fair Lady sends her back to him all the same. So the classical version did not simply survive. It competed with its own rewriting, and sometimes won. There are limits to this evidence, because we can’t assume that a theatre audience in 1956 knew Ovid at all. For most of them the influence came through Shaw, and that is how lasting influence often works: in steps, with each version hiding the one before.']
    ]
  }
});
