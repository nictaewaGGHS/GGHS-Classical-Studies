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
  // Its external exam practice (exam-room/data.js). Nic, 24 Dec 2026: Year 12s who did 91200 in Year 11 do 91394, and new students can choose 91200.
  examRoom: [{ id: 'y12-il3', std: 'AS 91394', who: 'I sat AS 91200 in Year 11' }, { id: 'y12-il', std: 'AS 91200', who: 'I’m new to Classics this year' }],
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y12-il-0-1', url: '0-1/', name: "0.1 The Iliad in 52 Days" },
    { id: 'y12-il-0-2', url: '0-2/', name: "0.2 Context: Myth, History and the Homeric Question" },
    { id: 'y12-il-0-3', url: '0-3/', name: "0.3 The Homeric Value System", read: 1 },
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
    { id: 'y12-il-s-1', url: 's-1/', name: "S.1 Synthesis: The Values of the Iliad", read: 1 },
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
  // Assessment: one Doc with tabs, the same way as Year 11 (Nic, 23 Dec 2026). The new Doc id keeps any Doc made from the old placeholder template as it was.
  sets: [{ id: 's1', name: 'Assessment', about: '', assess: 'y12-il2', mcq: null, sa: [], dnd: null }],
  // The external exam on the Iliad (Nic, 24 Dec 2026): students new to the subject in Year 12 can choose to sit 91200; those who sat 91200 in Year 11 sit 91394 (Level 3) instead.
  // 91200's themes and past papers come from the Argonautika unit's examInfo; 91394's past papers are the ones in exam-room/data.js.
  optExam: { name: 'Your external exam', about: ['There is an external exam you can answer on the Iliad. Which one you sit depends on what you did in Year 11. There is no Doc for it: your short answers in Coursework build the evidence you will use.'], choices: [
    { name: 'New to Classics this year: AS 91200', from: 'y11-ar', about: [
      'You can choose to sit Achievement Standard 91200, version 2: Examine ideas and values of the classical world (Level 2, 4 credits). It is optional.',
      'In the exam you choose ONE question and answer it on the Iliad.'
    ] },
    { name: 'You did 91200 in Year 11: AS 91394', about: [
      'You sit Achievement Standard 91394: Analyse ideas and values of the classical world (Level 3, 4 credits).',
      'In the exam you choose ONE question and answer it on the Iliad. It is a Level 3 standard, so the questions ask you to discuss: say how far you agree, and argue it with evidence from across the poem.'
    ], examInfo: {
      themesName: 'NZQA’s four themes for the 2027 exam', themes: ['Responsibilities', 'Leadership', 'Relationships', 'Ideology'],
      papersNote: 'practise planning an answer to one from each year',
      papers: [
        { name: '2026', qs: ['Discuss the extent to which one or more characters demonstrated leadership through speech rather than their actions.', 'Discuss the extent to which a relationship(s) reveals the flaws of one or more characters.', 'Discuss the ways in which one or more characters dealt with their own and/or another character’s suffering, and what this tells us about their identity.', 'Discuss the extent to which one or more characters was motivated by ethical duty. (Ethical duty: a responsibility that is based on ethics or principles of what is right.)'] },
        { name: '2025', qs: ['Discuss the extent to which one or more characters used their power to restore peace and/or order in a time of crisis.', 'Discuss the extent to which one or more characters was a leader or a follower.', 'Discuss the ways in which the identity of one or more characters was shaped by a sense of duty and/or obligation to others.', 'Discuss the extent to which one or more character’s adherence to traditional beliefs and/or values was challenged by others.'] },
        { name: '2024', qs: ['Discuss the extent to which leadership demonstrated by one or more characters reflected qualities valued by classical society.', 'Discuss the extent to which the power of one or more characters was enhanced or diminished by their friends and/or family. (Power means authority, status, or influence over others.)', 'Discuss the extent to which one or more characters failed in their responsibilities.', 'Discuss the extent to which the identity of one or more characters was strengthened by the challenges they faced.'] },
        { name: '2023', qs: ['Discuss the extent to which one or more characters used their power to bring about positive change. (Power means authority, status, or influence over others.)', 'Discuss the extent to which leadership shown by one or more characters was ineffective.', 'Discuss the extent to which one or more characters were solely responsible for their own decisions and/or actions.', 'Discuss the extent to which one or more relationships between characters might be described as challenging.'] },
        { name: '2022', qs: ['Discuss the extent to which one or more characters took responsibility for the welfare of members of their household and/or friends.', 'Discuss the extent to which one or more characters lived by the values and/or beliefs of their society.', 'Discuss the extent to which one or more relationships between characters might be described as unconventional or unique.', 'Discuss the extent to which the authority of one or more characters was challenged by others.'] },
        { name: '2021', qs: ['Discuss the extent to which the identity of one or more characters was shaped by failure and/or success.', 'Discuss the extent to which the beliefs and/or viewpoints of one or more characters were challenged by those around them.', 'Discuss the extent to which a relationship(s) between characters can be described as tragic.', 'Discuss the extent to which one or more characters was a strong leader.'] }
      ]
    } }
  ] },
  // What the Assessment tab shows above the Doc. The task is Nic's "Myth and Media" (91204, 2023) without its due date; the schedule and exemplar are from Nic's 91204 schedule (12CLA),
  // with the exemplars shortened and slips corrected. The aspects and their questions are the Iliad and Troy booklet's.
  // Fields: see taskInfo in units/y11-rr/tasks.js. tools/assessment-doc.js makes the Doc's template from the same words, so change both together.
  taskInfo: {
    standard: 'Achievement Standard 91204, version 2: Demonstrate understanding of the relationship between aspects of the classical world and aspects of other cultures (6 credits)', level: 'NCEA Level 2 / Curriculum Level 7',
    lead: 'This assessment requires you to submit three extended paragraphs on the relationship between Homeric epic and modern media.',
    task: [
      'You will complete three comparative writing pieces comparing and contrasting Homer’s Iliad and Wolfgang Petersen’s Troy. Each writing piece should be approximately 500-700 words.',
      'In this assessment you may work in groups to collect and gather evidence and to develop your ideas through discussion. However, you must submit your own work for the assessment and you will be assessed individually.',
      'Please pay careful attention to the focus of the standard: the relationship through comparing and contrasting. You will be assessed on how perceptively you explain the relationship. You must conform to the assessment and authenticity standards of the Faculty of Social Science. There are no opportunities for reassessment or re-submission.'
    ],
    intro: { name: 'Focus question', pages: ['t0-1/', 't0-2/', 'ts-1/'], prompts: ['In what ways is Wolfgang Petersen’s Troy similar and/or different to Homer’s Iliad? In each writing piece, explain:', 'The aspect you are comparing, and what the relationship is', 'Evidence from the Iliad: a line reference and what it shows', 'Evidence from Troy: a scene and a line, and what it shows', 'The reasons for the similarity or difference: what each culture expected, valued or believed'] },
    steps: [
      { head: 'Choose three aspects, one for each writing piece:', parts: [
        { name: 'The gods', pages: ['7-1/', 't1-1/'], groups: [['', ['Why are Homer’s gods missing from Troy, and are they really gone?']]] },
        { name: 'Achilles', pages: ['6-1/', 't2-1/'], groups: [['', ['What does each Achilles want, and what is he willing to die for?']]] },
        { name: 'The quarrel', pages: ['1-1/', 't3-1/'], groups: [['', ['What are Achilles and Agamemnon really fighting about?']]] },
        { name: 'The cause of the war', pages: ['3-1/', 't4-1/'], groups: [['', ['Is the war about a guest’s crime, a love story, or an empire?']]] },
        { name: 'Hector', pages: ['4-1/', 't5-1/'], groups: [['', ['Is the film’s Hector the same hero, or a better man?']]] },
        { name: 'Patroclus', pages: ['5-2/', 't6-1/'], groups: [['', ['Why does the film change who Patroclus is?']]] },
        { name: 'Women', pages: ['10-1/', 't7-1/'], groups: [['', ['Prizes and mourners, or lovers and survivors?']]] },
        { name: 'The duel', pages: ['8-1/', 't8-1/'], groups: [['', ['A fair fight, or a hero tricked by the gods?']]] },
        { name: 'Priam and Achilles', pages: ['9-1/', 't9-1/'], groups: [['', ['Why is this the scene almost everyone agrees the film got right?']]] },
        { name: 'The endings', pages: ['9-1/', 't10-1/'], groups: [['', ['Why does each work end where it does?']]] }
      ] }],
    tabs: ['Writing piece 1: [your first aspect]', 'Writing piece 2: [your second aspect]', 'Writing piece 3: [your third aspect]'],
    copyNote: 'the four things to explain, and the question for the aspect you chose, into each writing piece.',
    // Achieved, Merit, Excellence.
    criteria: [
      'For Achieved you must explain the relationship between aspects of the classical world and aspects of another culture, using primary source evidence.',
      'For Merit you must explain the relationship in an informed way: use primary source evidence of specific relevance to the context, and explain a range of aspects.',
      'For Excellence you must explain the relationship in a perceptive way that shows insight.'
    ],
    schedule: [
      [['Uses primary source evidence.'], ['Uses primary source evidence of specific relevance to the context that enhances the analysis.'], ['Shows discernment regarding the limitations of sources.']],
      [['Explains the relationship between aspects in the classical world and aspects of another culture.'], ['Explains a range of aspects.'], ['Shows insight through providing reasons for similarities or differences, outlining cultural expectations, and an understanding of the wider cultural context.']]
    ],
    exemplar: [
      ['Throughout both the Iliad and Troy the role of Achilles is diverse and conflicting. … In book 19 of the Iliad we see Achilles end his quarrel with Agamemnon. After all of the Greeks finally gather Achilles expresses an emotional thought in which he second guesses the quarrel and its purpose. “Son of Atreus, was it good for us to quarrel in this sad way, and eat our hearts out over a girl?”. This evidential quote describes and summarises how the quarrel began and ended.',
        'When looking at how the character of Achilles is portrayed in the film Troy, we see that although he is a god like figure, he remains to contain “human like emotions”. As he is one of the leaders of the Trojan war, his role is to motivate “his men” to fight for what is supposedly right. … “Myrmidons! My brothers of the sword! I would rather fight beside you than any army of thousands!” … This quote which is directed towards his ‘followers’ and soldiers, allows them to understand the appreciation that Achilles has for them.'],
      ['An example of the role of gods portrayed in Troy is when Achilles states; “The Gods envy us. They envy us because we’re mortal, because any moment might be our last.” Achilles’ quote emphasises the effect of immortality … all actions are temporary and nothing is permanent and the Gods envy that. … In a scene from Troy, Achilles is seen beheading the golden statue of Apollo. This scene is important because it regards the absence of the gods. … Conflicting with the Iliad, where this act of sacrilege would result in Achilles being struck down, he is left standing as Apollo has not intervened nor have any other gods.',
        'Through the Iliad Book 5: Diomedes the Paragon: the role of the gods is defined through their actions. All heroes are helped by gods, who intervene constantly on behalf of their favourite heroes. … Athena gives Diomedes the power to recognise the gods and encourages Diomedes to wound only Aphrodite as she has made the choice to risk battle. … Throughout Troy the gods are absent and leave the heroes to decide their own fate yet throughout the Iliad the gods are present and intervene with their favourite heroes to direct them into the fate they want, for example Paris being whisked away by Aphrodite.'],
      ['One example of similarities in motivation is the death of Patroclus. This key event is seen in both the Iliad and Troy, and it is extremely important to the storyline as it catalyses Achilles’ reunion with the Greek army. … This is seen in Book 18 of the Iliad when he first shows himself to the Trojans; “He stood and shouted...Achilles’ voice was loud and clear...three times noble Achilles shouted beyond the trench, three times the Trojans and their allies reeled in panic.” Almost identically, it is replicated in Troy, too as Achilles stands outside the Trojan wall bellowing for Hector. … This shows one aspect of the movie that has stayed true to the myth, keeping one of Achilles’ primary motivations true to the original.',
        'Troy is reflective of a modern day time period (early 2000s), and therefore a modern day hero - Achilles, shown as valuing love, motivated by morals and passion and honour. In the Iliad, Achilles is portrayed as a classic Homeric hero with Ancient Greek values (fights for eternal glory, for kleos). However there is disagreement as to the exact time period in which the Trojan War took place and when it was written, making it impossible to confidently say which society the Iliad represents. … Many have dedicated their lives to trying to deduce time periods and cultures reflected in the epics, however as there has never been conclusive evidence, we can only make educated guesses.']
    ]
  }
});
