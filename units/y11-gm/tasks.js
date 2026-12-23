/* Gender and Myth (Year 11, Myth): this unit's task list. Same pattern as units/y11-cm/tasks.js.
   The unit's folder holds:
     pages.txt     both booklets (Booklet 1: theory, Semonides, Hesiod 1.1 to 2.3; Booklet 2: tragedy 3.1 to 3.9)
     index.html, 1-1/ to 3-9/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab; the assessment Doc is in its Assessment tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          the booklets' thinking maps, cropped from the v2 Slides booklets
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y11-gm', {
  booklet: ['1.1 What is Gender?', '1.2 What is Social Construction?', '1.3 Gender as Performance', '1.4 Cultural Thinking and Emotion', '1.5 Deviance and Exceptionalism', '2.1 Semonides', '2.2 Hesiod: Works and Days', '2.3 Hesiod: Theogony', '3.1 Agamemnon', '3.2 Agamemnon: Animal Imagery', '3.3 Agamemnon: Performed Femininity', '3.4 Medea', '3.5 Monstrous Medea', '3.6 Medea: Beyond Femininity', '3.7 Medea and Jason', '3.8 Bacchae', '3.9 Bacchae: The Death of Pentheus'],
  // The booklets as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y11-gm/', siteName: 'Gender and Myth: booklet pages',
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y11-gm-1-1', url: '1-1/', name: '1.1 What is Gender?' },
    { id: 'y11-gm-1-2', url: '1-2/', name: '1.2 What is Social Construction?' },
    { id: 'y11-gm-1-3', url: '1-3/', name: '1.3 Gender as Performance' },
    { id: 'y11-gm-1-4', url: '1-4/', name: '1.4 Cultural Thinking and Emotion' },
    { id: 'y11-gm-1-5', url: '1-5/', name: '1.5 Deviance and Exceptionalism' },
    { id: 'y11-gm-2-1', url: '2-1/', name: '2.1 Semonides' },
    { id: 'y11-gm-2-2', url: '2-2/', name: '2.2 Hesiod: Works and Days' },
    { id: 'y11-gm-2-3', url: '2-3/', name: '2.3 Hesiod: Theogony' },
    { id: 'y11-gm-3-1', url: '3-1/', name: '3.1 Agamemnon' },
    { id: 'y11-gm-3-2', url: '3-2/', name: '3.2 Agamemnon: Animal Imagery' },
    { id: 'y11-gm-3-3', url: '3-3/', name: '3.3 Agamemnon: Performed Femininity' },
    { id: 'y11-gm-3-4', url: '3-4/', name: '3.4 Medea' },
    { id: 'y11-gm-3-5', url: '3-5/', name: '3.5 Monstrous Medea' },
    { id: 'y11-gm-3-6', url: '3-6/', name: '3.6 Medea: Beyond Femininity' },
    { id: 'y11-gm-3-7', url: '3-7/', name: '3.7 Medea and Jason' },
    { id: 'y11-gm-3-8', url: '3-8/', name: '3.8 Bacchae' },
    { id: 'y11-gm-3-9', url: '3-9/', name: '3.9 Bacchae: The Death of Pentheus' }
  ],
  // Assessment: one Doc with tabs, the same way as Roman Religion (Nic, 23 Dec 2026). The new Doc id keeps any Doc made from the old placeholder template as it was.
  sets: [{ id: 's1', name: 'Assessment', about: '', assess: 'y11-gm2', mcq: null, sa: [], dnd: null }],
  // What the Assessment tab shows above the Doc, in the words of Nic's Assessment Booklet 2027 (5.1 to 5.4).
  // Apollonius' Argonautica is left out (Nic, 23 Dec 2026: the class does not study it in this unit), so the exemplar's Argonautica paragraph is about Euripides' Medea instead (Claude's words, for Nic to check).
  // Fields: see taskInfo in units/y11-rr/tasks.js. tools/assessment-doc.js makes the Doc's template from the same words, so change both together.
  taskInfo: {
    standard: 'Unit Standard 8989, version 5: Explain a sociological theory (4 credits)', level: 'NCEA Level 1 / Curriculum Level 6',
    lead: 'This assessment requires you to explain the social construction of gender in ancient Greek society.',
    task: [
      'You will explore the social construction of gender as a sociological theory. This will involve examining cultural thinking on gender and gender performance. You will apply this theory to a range of different aspects that reveal cultural norms about gender through ancient Greek mythology.',
      'You will be required to pass an authenticity assessment. You will be given a selection of sources. You will choose one to unpack and analyse to show your understanding of gender and myth.'
    ],
    intro: { name: 'Introduction: the social construction of gender', pages: ['1-1/', '1-2/'], prompts: ['Explain the social construction of gender. Consider:', 'What social institutions are shaping cultural norms around gender?', 'How do different types of interaction play out differently and shape the audience response?', 'In what ways are the underlying messages acting as a form of socialisation?'] },
    steps: [
      { head: 'Then explain both of these key concepts:', parts: [
        { name: 'Concept 1: gender performance', pages: ['1-3/', '1-4/'], groups: [['', ['Judith Butler’s idea of performance', 'Language, gender and power', 'Gender and emotion']]] },
        { name: 'Concept 2: cultural thinking', pages: ['1-4/', '1-5/'], groups: [['', ['Explain cultural thinking and gender subordination', 'Explain the labels of deviance and exceptionalism']]] }
      ] },
      { head: 'Apply each concept to a range of these texts:', parts: [
        { name: 'Semonides, Catalogue of Women', pages: ['2-1/'], groups: [['', ['How is gender performed?', 'What is the cultural thinking behind this?', 'How does this text reflect power dynamics between gender groups?', 'How does this text relate to the social institution of marriage?', 'How might this text act as a tool for socialisation?']]] },
        { name: 'Hesiod, Theogony and Works and Days', pages: ['2-2/', '2-3/'], groups: [['', ['How is gender performed?', 'What is the cultural thinking behind this?', 'How does this text reflect power dynamics between gender groups?', 'How does this text relate to the social institution of religion?', 'How might this text act as a tool for socialisation?']]] },
        { name: 'Aeschylus, Agamemnon', pages: ['3-1/', '3-2/', '3-3/'], groups: [['', ['How is gender performed?', 'What is the cultural thinking behind this?', 'How does this text reflect power dynamics between gender groups?', 'How does this text relate to the social institution of government?', 'How might this text act as a tool for socialisation?']]] },
        { name: 'Euripides, Medea', pages: ['3-4/', '3-5/', '3-6/', '3-7/'], groups: [['', ['How is gender performed?', 'What is the cultural thinking behind this?', 'How does this text reflect power dynamics between gender groups?', 'How does this text relate to the social institution of marriage and family?', 'How might this text act as a tool for socialisation?']]] },
        { name: 'Euripides, Bacchae', pages: ['3-8/', '3-9/'], groups: [['', ['How is gender performed?', 'What is the cultural thinking behind this?', 'How does this text reflect power dynamics between gender groups?', 'How does this text relate to the social institution of government and family?', 'How might this text act as a tool for socialisation?']]] }
      ] }],
    tabs: ['Introduction', 'Concept 1: Gender performance', 'Concept 2: Cultural thinking'],
    copyNote: 'the introduction prompts into Introduction, and the prompts for each concept into its own tab, with the prompts for the texts you will use to show it.',
    // Achieved, Merit, Excellence.
    criteria: [
      'For Achieved you must explain the sociological theory of the social construction of gender, identify and explain two key concepts, and apply the theory and concepts to an explanation of ancient Greek society.',
      'For Merit, one concept must be explained and applied in detail and your explanation must consider the groups/institutions/processes involved and how people interact.',
      'For Excellence, two concepts must be explained and applied in detail and your explanation must consider the groups/institutions/processes involved and how people interact with appropriate evidence and examples.'
    ],
    schedule: [
      [['Explains the social construction of gender with reference to two key concepts.', 'Applies the social construction of gender and two key concepts to an explanation of gender in ancient Greek society.', 'Considers groups/institutions involved and how people interact.'],
        ['Explains the social construction of gender with reference to two key concepts, one is detailed.', 'Applies the social construction of gender and two key concepts to an explanation of gender in ancient Greek society, one is detailed.', 'The consideration uses relevant detail.'],
        ['Explains the social construction of gender with reference to two key concepts, two are detailed.', 'Applies the social construction of gender and two key concepts to an explanation of gender in ancient Greek society, two are detailed.', 'A range of appropriate evidence and examples are used.']],
      [['Concepts are explained generally: (1) Gendered performance: gendered language, gendered emotions. (2) Cultural thinking: labels of deviance, exceptionalism that reflect power.', 'Concepts have been applied to a range of case studies and consider the groups/institutions involved.'],
        ['One concept is explained in detail where understanding is conveyed clearly and coherently.', 'One concept is applied in detail across a range of case studies and relevant details drawing conclusions about ancient Greek society are undertaken.'],
        ['Two concepts are explained in detail where understanding is conveyed clearly and coherently.', 'Two concepts are applied in detail across a range of case studies and relevant details drawing conclusions about ancient Greek society are undertaken.']]
    ],
    exemplar: [
      ['Social constructionists view knowledge as something that is not neutral and that knowledge around gender, the social and cultural differences between men and women, is constructed through social processes like socialisation as a consequence of interactions. Cultural stories, like mythology or theatre performance, act as important tools in the socialisation of gender identity. The social construction of gender focuses on two key concepts. The first key concept is gender performance by Judith Butler. These are seen as ‘stylized repetition’ of acts that are labelled as appropriate or deviant behaviour from cultural norms and manifest themselves through language, emotion, and stereotyping.',
        'Euripides’ Medea is a foundational text displaying the cultural values of classical Athens. The depiction of Medea in this text reflects cultural thinking about key stereotypes of women. Medea is characterised as an emotional being who is torn between her love for her children and her desire for revenge on Jason, who has broken his marriage vow.'],
      ['Monique Wittig’s theory on gender posits that the use of gendered language is reflective of the power structures in societal institutions. In particular, she views the use of language on women as an act of power used to subjugate the position of women in society in relation to the hegemonic masculine order. This connects strongly with Edwin Schur’s outline of women being categorised as deviant. This is shown through the use of labels for the transgressions of women. Schur argues that women’s deviance is a social construct built around masculine power and that the language used that labels women as deviant acts as a socialising tool.',
        'These ideas around cultural constructions of deviance are made explicitly clear in Semonides’ Catalogue of Women where the institution of marriage is positioned in the framework of Pandora’s evil. Women are categorised by typology in relation to the negative qualities of animals and these act to stereotype women as social deviants as a tool of social control…'],
      ['The characterisation of women as deceptive deviants is clearly represented through the cultural portrayal of playing femininity. This links clearly to Judith Butler’s ideas around gender performance. For example, Clytemnestra is characterised as masculine when she holds power in the social institution of government and interacts with men in the absence of her husband. Her actions are categorised as masculine: “My Lady you speak like the wisest of men”. While in the unnatural position in the social hierarchy, she engages in language of self-deprecation in a manner to show that she is respecting the appropriate gender order: “I’m a mere woman and these are a mere woman’s words”. Upon word of her husband’s return she acts in a duplicitous manner where she plays the role of the dutiful wife while she plots to brutally murder her husband: “I’ll now rush to make preparations to receive my beloved husband as best I can. Oh, what is sweeter for a woman than to open the gates to a husband”. It is clear from these depictions that Clytemnestra’s interactions with different groups in the play reflect key cultural norms about how a woman is expected to behave.']
    ]
  }
});
