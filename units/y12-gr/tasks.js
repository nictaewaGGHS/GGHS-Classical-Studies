/* Greek Religion (Year 12): this unit's task list. Same pattern as units/y11-gm/tasks.js.
   The unit's folder holds:
     pages.txt     the booklets as one source file (see its header)
     index.html, <section>/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab; the assessment Doc is in its Assessment tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          the booklets' organisers, cropped from the v2 Slides booklets
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y12-gr', {
  booklet: ["0 Getting started", "1 Introduction to Greek religion", "2 The Greek sanctuary", "3 Establishing a cult", "4 Worship in sanctuary and cult", "5 Greek gods and heroes", "6 The role of myth in cult", "7 Athena Polias and the Panathenaea", "8 Demeter Eleusinia and the Mysteries", "9 Religion and the oikos", "10 Bringing the theories together"],
  // The booklets as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y12-gr/', siteName: "Greek Religion: booklet pages",
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y12-gr-0', url: '0/', name: "0 Getting started" },
    { id: 'y12-gr-1', url: '1/', name: "1 Introduction to Greek religion" },
    { id: 'y12-gr-2', url: '2/', name: "2 The Greek sanctuary" },
    { id: 'y12-gr-3', url: '3/', name: "3 Establishing a cult" },
    { id: 'y12-gr-4', url: '4/', name: "4 Worship in sanctuary and cult" },
    { id: 'y12-gr-5', url: '5/', name: "5 Greek gods and heroes" },
    { id: 'y12-gr-6', url: '6/', name: "6 The role of myth in cult" },
    { id: 'y12-gr-7', url: '7/', name: "7 Athena Polias and the Panathenaea" },
    { id: 'y12-gr-8', url: '8/', name: "8 Demeter Eleusinia and the Mysteries" },
    { id: 'y12-gr-9', url: '9/', name: "9 Religion and the oikos" },
    { id: 'y12-gr-10', url: '10/', name: "10 Bringing the theories together" }
  ],
  // Assessment: one Doc with tabs, the same way as Year 11 (Nic, 23 Dec 2026). The new Doc id keeps any Doc made from the old placeholder template as it was.
  sets: [{ id: 's1', name: 'Assessment', about: '', assess: 'y12-gr2', mcq: null, sa: [], dnd: null }],
  // What the Assessment tab shows above the Doc. CLAUDE'S WORDS, FOR NIC TO CHECK: there was no task for this unit, so Claude wrote the task, schedule and exemplar (23 Dec 2026) from US 8990 version 5
  // and the two booklets, laid out like the Year 11 unit standards. When Nic is happy with it, delete the draft line.
  // Fields: see taskInfo in units/y11-rr/tasks.js. tools/assessment-doc.js makes the Doc's template from the same words, so change both together.
  taskInfo: {
    draft: 'Claude wrote this task, schedule and exemplar from the unit standard and your two booklets. Nic needs to check it before the class uses it.',
    standard: 'Unit Standard 8990, version 5: Examine sociological theories (5 credits)', level: 'NCEA Level 2 / Curriculum Level 7',
    lead: 'This assessment requires you to examine two sociological theories, functionalism and symbolic interactionism, and apply them both to the same aspect of ancient Greek religion.',
    task: [
      'You will define the key concepts of each theory, explain how the theories are similar and different, and compare what each one tells us about your aspect. Use ancient sources from your booklets as evidence.'
    ],
    intro: { name: 'Introduction', pages: ['0/', '1/'], prompts: ['Introduce your two theories and your aspect of Greek religion. Consider:', 'What is a sociological theory?', 'What question does each theory ask about religion?', 'Which aspect have you chosen, and why was it important to the Greeks?'] },
    steps: [
      { head: 'Choose one aspect of Greek religion:', parts: [
        { name: 'The Panathenaea', pages: ['7/'], groups: [['', ['The procession, the peplos, the sacrifices and the contests']]] },
        { name: 'The Eleusinian Mysteries', pages: ['8/'], groups: [['', ['The myth of Demeter, the procession, the myêsis and the epopteia']]] },
        { name: 'Religion in the oikos', pages: ['9/'], groups: [['', ['The hearth and household gods, the Thesmophoria, the Apatouria and funerals']]] }
      ] },
      { head: 'Then examine your aspect through both theories:', parts: [
        { name: 'Functionalism', pages: ['0/', '10/'], groups: [['', ['Define at least two key concepts, such as social cohesion, collective conscience, social roles, or manifest and latent functions.', 'Who took part, and what did it do for the oikos or the polis?', 'How does each concept explain your aspect? Use evidence.']]] },
        { name: 'Symbolic interactionism', pages: ['0/', '10/'], groups: [['', ['Define at least two key concepts, such as symbol, meaning, identity, liminality or verstehen.', 'What did it mean to the different people who took part?', 'How does each concept explain your aspect? Use evidence.']]] },
        { name: 'Comparing the theories', pages: ['10/'], groups: [['', ['Explain at least one similarity and one difference between the theories.', 'What does each theory show about your aspect that the other misses?', 'Which explanation is more convincing, and why?', 'What can our sources not tell us?']]] }
      ] }],
    tabs: ['Introduction', 'Functionalism', 'Symbolic interactionism', 'Comparing the theories'],
    copyNote: 'the prompts for the introduction, for each theory, and for comparing the theories into their own tabs.',
    // Achieved, Merit, Excellence.
    criteria: [
      'For Achieved you must define at least two key concepts for each theory, identify at least one similarity and one difference, and compare how both theories apply to the same aspect of Greek religion.',
      'For Merit you must define the concepts in detail, describe and explain the similarities and differences, and explain your aspect in detail using both theories.',
      'For Excellence you must do all of this comprehensively.'
    ],
    schedule: [
      [['Defines two key concepts of functionalism and two of symbolic interactionism.'], ['Defines the key concepts in detail, with links to the thinkers behind them.'], ['Defines the key concepts comprehensively and shows how they fit together in each theory.']],
      [['Identifies one similarity and one difference between the theories.'], ['Describes and explains similarities and differences.'], ['Describes and explains similarities and differences comprehensively, including the limits of each theory.']],
      [['Applies both theories to the same aspect of Greek religion.'], ['Explains the aspect in detail using both theories, with relevant ancient evidence.'], ['Explains the aspect comprehensively using both theories, with a range of ancient evidence, and considers what the sources cannot tell us.']]
    ],
    exemplarNote: 'These examples are about animal sacrifice, which is not one of your choices. Look at how each one uses the theories, then do the same for your own aspect.',
    exemplar: [
      ['Functionalism looks at what religion does for society. One key concept is social cohesion, which means the bonds that hold people together. Another is collective conscience, which means the beliefs and values that people share. Symbolic interactionism looks at what religion means to the people in it. Two of its key concepts are symbol, something that stands for something else, and meaning, the importance people give to an action.',
        'Both theories use rituals as evidence. They are different because functionalism looks at the whole society and symbolic interactionism looks at individuals. A functionalist would say that animal sacrifice brought the community together, because everyone shared the feast afterwards. A symbolic interactionist would say that the sacrifice was a sign of honour, and that each person had their own reason for giving it.'],
      ['Durkheim argued that when people worship together they are really strengthening their own community. This is social cohesion, and it can be seen in Greek sacrifice. Almost all animal sacrifices were communal and ended in a feast shared by the family, village or state. At the Posidea, the festival of Poseidon, the priest led the procession and the officials followed, so the ritual also showed each person’s social role.',
        'Symbolic interactionists would look at the same ritual from the worshipper’s point of view. Theophrastus says that people sacrifice “to give honor, to show gratitude, or because of one’s need of good things”. This shows that the same action could have different meanings. A sailor who had survived a storm might be giving thanks, while a sailor about to leave might be asking for help. The theories differ because functionalism explains what the crowd shared, while symbolic interactionism explains why each person was there.'],
      ['Both theories take the feast after a sacrifice seriously, but they explain it at different levels. For a functionalist, its manifest function was to honour the god, and its latent function was to feed the community and display its order: the vital organs went to the officials and the rest of the meat was shared. Euthyphro’s claim that correct sacrifices “save private households and the common interests of the city” is close to Durkheim’s collective conscience, because it treats correct ritual as something that holds the whole society together.',
        'However, functionalism assumes that everyone benefits and agrees. Symbolic interactionism asks what the worshippers thought they were doing. Hesiod advises sacrifice “so you may buy someone else’s land, not have someone buy yours”, which is a private hope for advantage and not a wish for unity. Verstehen, seeing the action through the worshipper’s eyes, helps us to notice this. Its weakness is evidence: Hesiod, Plato and Theophrastus were all educated men, so we can say little about what sacrifice meant to a woman or a slave in the same crowd. Functionalism therefore explains better why sacrifice lasted for centuries, and symbolic interactionism explains better why any one person took part.']
    ]
  }
});
