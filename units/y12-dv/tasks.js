/* Deviance (Year 12): this unit's task list. Same pattern as units/y11-gm/tasks.js.
   The unit's folder holds:
     pages.txt     the booklets as one source file (see its header)
     index.html, <section>/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab; the assessment Doc is in its Assessment tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          the booklets' organisers, cropped from the v2 Slides booklets
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y12-dv', {
  booklet: ["0 Getting started", "1 Demonology 101", "2 The Avesta", "3 Key phases in the Avesta", "4 The daevas", "5 Daevas in the Gathas", "6 Supporters and opponents", "7 Smiting the daevas", "8 The Vendidad", "9 Creation and counter-creation", "10 Purity laws", "11 Early Greek sorcery", "12 Alien sorcery", "13 Classical witches", "14 Ghosts", "15 Necromancy", "16 Curses and erotic magic", "17 Bringing it together"],
  // The booklets as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y12-dv/', siteName: "Deviance: booklet pages",
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y12-dv-0', url: '0/', name: "0 Getting started" },
    { id: 'y12-dv-1', url: '1/', name: "1 Demonology 101" },
    { id: 'y12-dv-2', url: '2/', name: "2 The Avesta" },
    { id: 'y12-dv-3', url: '3/', name: "3 Key phases in the Avesta" },
    { id: 'y12-dv-4', url: '4/', name: "4 The daevas" },
    { id: 'y12-dv-5', url: '5/', name: "5 Daevas in the Gathas" },
    { id: 'y12-dv-6', url: '6/', name: "6 Supporters and opponents" },
    { id: 'y12-dv-7', url: '7/', name: "7 Smiting the daevas" },
    { id: 'y12-dv-8', url: '8/', name: "8 The Vendidad" },
    { id: 'y12-dv-9', url: '9/', name: "9 Creation and counter-creation" },
    { id: 'y12-dv-10', url: '10/', name: "10 Purity laws" },
    { id: 'y12-dv-11', url: '11/', name: "11 Early Greek sorcery" },
    { id: 'y12-dv-12', url: '12/', name: "12 Alien sorcery" },
    { id: 'y12-dv-13', url: '13/', name: "13 Classical witches" },
    { id: 'y12-dv-14', url: '14/', name: "14 Ghosts" },
    { id: 'y12-dv-15', url: '15/', name: "15 Necromancy" },
    { id: 'y12-dv-16', url: '16/', name: "16 Curses and erotic magic" },
    { id: 'y12-dv-17', url: '17/', name: "17 Bringing it together" }
  ],
  // Assessment: one Doc with tabs, the same way as Year 11 (Nic, 23 Dec 2026). The new Doc id keeps any Doc made from the old placeholder template as it was.
  sets: [{ id: 's1', name: 'Assessment', about: '', assess: 'y12-dv2', mcq: null, sa: [], dnd: null }],
  // What the Assessment tab shows above the Doc. CLAUDE'S WORDS, FOR NIC TO CHECK: there was no task for this unit, so Claude wrote the task, schedule and exemplar (23 Dec 2026) from US 28120 version 3
  // and the two booklets, laid out like the Year 11 unit standards. When Nic is happy with it, delete the draft line.
  // Fields: see taskInfo in units/y11-rr/tasks.js. tools/assessment-doc.js makes the Doc's template from the same words, so change both together.
  taskInfo: {
    draft: 'Claude wrote this task, schedule and exemplar from the unit standard and your two booklets. Nic needs to check it before the class uses it.',
    standard: 'Unit Standard 28120, version 3: Examine a social process (4 credits)', level: 'NCEA Level 2 / Curriculum Level 7',
    lead: 'This assessment requires you to examine a social process, the social construction of deviance, and its influence on individuals and on society in the ancient world.',
    task: [
      'You will explain how deviance is socially constructed, then examine two cases: one from Zoroastrian demonology and one from the occult in the Greek and Roman world. Use ancient sources from your booklets as evidence.'
    ],
    intro: { name: 'Introduction: the social construction of deviance', pages: ['0/'], prompts: ['Explain the process. Consider:', 'What is deviance, and why do sociologists say it is socially constructed?', 'What do labelling, moral entrepreneurs and boundary maintenance mean?', 'Which two cases have you chosen?'] },
    steps: [
      { head: 'Choose one Zoroastrian case and one Greek and Roman case:', parts: [
        { name: 'Zoroastrian cases', pages: ['4/', '5/', '6/', '7/', '8/', '10/'], groups: [['', ['The daevas', 'The karpans and kavis']]] },
        { name: 'Greek and Roman cases', pages: ['12/', '13/', '14/', '16/'], groups: [['', ['Persian mages', 'Witches', 'Restless ghosts', 'Curse-makers']]] }
      ] },
      { head: 'Then examine the process in both cases:', parts: [
        { name: 'For each case', pages: ['17/'], groups: [['The label', ['Who applied the label, and what gave them the power to do it?', 'What was the label, and what boundary did it protect?']], ['Its influence', ['What did the label do to individuals?', 'What did it do to society?', 'Why did people keep using the label?']]] },
        { name: 'Bringing the cases together', pages: ['17/'], groups: [['', ['What do the two cases have in common, and how are they different?', 'Who had power in this process, and who did not?', 'How far did the process influence individuals and society?', 'Our sources come from the labellers. What can they not tell us?']]] }
      ] }],
    tabs: ['Introduction', 'Zoroastrian case: [your case]', 'Greek and Roman case: [your case]', 'Bringing the cases together'],
    copyNote: 'the introduction prompts into Introduction, the “For each case” prompts into both case tabs, and the last prompts into Bringing the cases together.',
    // Achieved, Merit, Excellence.
    criteria: [
      'For Achieved you must examine the social construction of deviance in terms of its influence on individuals and on society.',
      'For Merit you must examine the process in detail, with an informed explanation of its significance.',
      'For Excellence you must examine the process comprehensively, including its power dynamics, with a comprehensive range of evidence and examples.'
    ],
    schedule: [
      [['Explains that deviance is socially constructed.', 'Describes who applied the label in each case, and to whom.'], ['Explains how groups, institutions and individuals interact in the process.', 'Explains why the process continued, and the role of power.'], ['Shows a comprehensive understanding of the process across both cases, including who held power and who did not.']],
      [['Explains how the label influenced individuals and how it influenced society.'], ['Draws conclusions about how far the process influenced individuals and society, supported by relevant evidence and examples.'], ['Draws conclusions about both cases together, supported by a comprehensive range of evidence, and considers the limits of the sources.']]
    ],
    exemplarNote: 'These examples show the style of each grade. Use your own cases, evidence and words.',
    exemplar: [
      ['Deviance is socially constructed. This means that nothing is deviant until people with power say that it is. In Zoroastrian texts the daevas were labelled as evil. Yasna 32 says that they are “all spawned from Evil Thought as is the grandee who worships you”. The label was used by Zarathustra and his followers.',
        'This influenced individuals because anyone who worshipped the daevas was seen as evil too. It influenced society because it divided people into two groups, the followers of Ahura Mazda and the followers of the daevas.'],
      ['Greek and Roman writers acted as moral entrepreneurs when they linked magic to Persia. Pliny calls magic the “most fraudulent of crafts” and says that it was “first invented over there in Persia by Zoroaster”. This is an example of what Goffman calls group stigma, because the label is attached to a whole people and not to one person’s actions.',
        'For individuals, a foreign ritual expert could be feared because of where they came from. For society, the label protected a boundary between Greeks and “barbarians”. The process continued because it was useful: it allowed writers to place anything strange or undesirable outside their own culture. The power belonged to those who wrote the texts, and the mages do not get to reply.'],
      ['The label of witch shows how power works in the social construction of deviance. Medea, Circe, Simaetha, Canidia and Erictho were all written by male poets. Lucan makes Erictho a folk devil, a figure who is wholly bad and carries a society’s fears: she gnaws “at the pale nails” of corpses and steals from the dead. In Douglas’s terms she is matter out of place, because she crosses the boundary between the living and the dead. The label becomes her master status, and nothing else about her can be seen.',
        'Simaetha is more complicated. She uses magic to win back a man who has abandoned her, which fits Merton’s idea of innovation: her goal is an accepted one, but she reaches it by a disapproved route because she has few others. The daevas were labelled in a similar way, since beings that some people had worshipped as gods were condemned by those with religious authority. In both cases the label drew a line around acceptable behaviour. The difference is that the daevas were condemned in sacred law and creed, while the witch was mostly condemned in poetry. This limits what we can claim. These sources show what powerful men feared, but they do not tell us how real women accused of magic were treated or how they saw themselves.']
    ]
  }
});
