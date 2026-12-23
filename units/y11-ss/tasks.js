/* Spartan Society (Year 11): this unit's task list. Same pattern as units/y11-rs/tasks.js.
   The unit's folder holds:
     pages.txt     the booklet (Stratification 1.1 to 1.3, Spartiates 2.1 to 2.7, Spartan Women 3.1 to 3.4), section by section
     index.html, 1-1/ to 3-4/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab; the assessment Doc is in its Assessment tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          the booklet's picture (the Spartan constitution diagram, from the older printed booklet)
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y11-ss', {
  booklet: ['1.1 Spartan Stratification', '1.2 Spartan Lower Classes', '1.3 Spartan Lower Classes Evidence', '2.1 Spartiate Masculinity', '2.2 Agoge Documents', '2.3 Syssition / Dining Group', '2.4 Male Comradery and Bravery', '2.5 Training', '2.6 The Spartan Image', '2.7 Spartan Deceit', '3.1 Spartan Women', '3.2 Upbringing of Spartan Girls', '3.3 Women who Bear Men', '3.4 Spartan Mothers'],
  // The booklet as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y11-ss/', siteName: 'Spartan Society: booklet pages',
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y11-ss-1-1', url: '1-1/', name: '1.1 Spartan Stratification' },
    { id: 'y11-ss-1-2', url: '1-2/', name: '1.2 Spartan Lower Classes' },
    { id: 'y11-ss-1-3', url: '1-3/', name: '1.3 Spartan Lower Classes Evidence' },
    { id: 'y11-ss-2-1', url: '2-1/', name: '2.1 Spartiate Masculinity' },
    { id: 'y11-ss-2-2', url: '2-2/', name: '2.2 Agoge Documents' },
    { id: 'y11-ss-2-3', url: '2-3/', name: '2.3 Syssition / Dining Group' },
    { id: 'y11-ss-2-4', url: '2-4/', name: '2.4 Male Comradery and Bravery' },
    { id: 'y11-ss-2-5', url: '2-5/', name: '2.5 Training' },
    { id: 'y11-ss-2-6', url: '2-6/', name: '2.6 The Spartan Image' },
    { id: 'y11-ss-2-7', url: '2-7/', name: '2.7 Spartan Deceit' },
    { id: 'y11-ss-3-1', url: '3-1/', name: '3.1 Spartan Women' },
    { id: 'y11-ss-3-2', url: '3-2/', name: '3.2 Upbringing of Spartan Girls' },
    { id: 'y11-ss-3-3', url: '3-3/', name: '3.3 Women who Bear Men' },
    { id: 'y11-ss-3-4', url: '3-4/', name: '3.4 Spartan Mothers' }
  ],
  // Assessment: one Doc with tabs, the same way as Roman Religion (Nic, 23 Dec 2026). The new Doc id keeps any Doc made from the old placeholder template as it was.
  sets: [{ id: 's1', name: 'Assessment', about: '', assess: 'y11-ss2', mcq: null, sa: [], dnd: null }],
  // What the Assessment tab shows above the Doc, in the words of Nic's Assessment Booklet 2027 (2.1 to 2.4). One key source is left out: Thucydides 2.32.2, which is about the Athenian fort on Atalante, not Sparta.
  // Fields: see taskInfo in units/y11-rr/tasks.js. tools/assessment-doc.js makes the Doc's template from the same words, so change both together.
  taskInfo: {
    standard: 'Unit Standard 8997, version 5: Describe a social structure (4 credits)', level: 'NCEA Level 1 / Curriculum Level 6',
    lead: 'This assessment requires you to describe the social structure of class and gender in ancient Sparta.',
    task: [
      'You will write an introduction that outlines sociological thinking about the social structure of class and gender. You will then write about three main ideas, characteristics, or components of class and gender in Sparta that influence individuals and society.',
      'Your discussion should discuss how the social structure shapes identities and behaviours of individuals, groups, and institutions.',
      'You should use a comprehensive range of examples with supporting evidence.',
      'You will be required to pass an authenticity assessment. You will be given a selection of sources. You will choose one to unpack and analyse to show your understanding of social structure.'
    ],
    ideasName: 'Characteristics of social structure',
    ideas: ['Consideration of wealth differences', 'Differences in power between groups', 'Differences in prestige between groups', 'The level of social stratification', 'The level of education', 'The type of occupation'],
    thinking: [
      'Interpretation of social structures can be considered using three main theories:',
      'Functionalism: Social structures have functions in society to create a predictable way of socialising individuals with acceptable norms and values needed to be part of the group.',
      'Symbolic interaction: Social structures and cultures are founded upon social interactions. By interacting with one another, people design rules, institutions and systems within which they seek to live.',
      'Conflict theory: Individuals and groups within society interact on the basis of conflict and groups will attain differing amounts of wealth, prestige, and power. More powerful groups use their power to exploit individuals and groups.'
    ],
    intro: { name: 'Introduction: class and gender', pages: ['1-1/'], prompts: ['Describe the social structure of class and gender.', 'What is a social structure?', 'What are social stratification and socialisation?', 'How do power and inequality shape Spartan society?', 'How did Lycurgus shape Spartan society?'] },
    steps: [{ head: 'Then choose 3 of these 5 main ideas:', parts: [
      { name: 'Spartiates', pages: ['2-1/', '2-2/', '2-5/'], groups: [['', ['What was an ideal Spartiate?', 'Why were Spartan boys not given luxury?', 'How were Spartans militarily trained?', 'What were Spartan ideals?']]] },
      { name: 'The Perioikoi and Helots', pages: ['1-2/', '1-3/'], groups: [['', ['What role did the Perioikoi have?', 'What role did helots have?', 'How were helots treated?', 'How were helots kept in line?']]] },
      { name: 'The Agoge and the Syssition', pages: ['2-2/', '2-3/'], groups: [['', ['How did the Agoge socialise young Spartans?', 'How did the Syssition socialise Spartans?', 'What was the role of the dining group?', 'What norms and values did these institutions reproduce?']]] },
      { name: 'Spartan identity', pages: ['2-4/', '2-6/', '2-7/'], groups: [['', ['What does Spartan sexuality reflect about ideals?', 'How significant was bravery in battle to Spartans?', 'What was the Spartan image and mirage?', 'How were Spartan ideals demonstrated?']]] },
      { name: 'Spartan women', pages: ['3-1/', '3-2/', '3-3/', '3-4/'], groups: [['', ['What was the primary purpose for Spartan women?', 'How were Spartan women raised and socialised?', 'How much independence did Spartan women have?', 'What can we learn about Spartan identity from their mothers?']]] }
    ] }],
    sources: ['Class: Xenophon, Constitution of the Lacedaemonians 1–2; Plutarch, Lycurgus 16–24, 28; Thucydides 4.80; Herodotus 2.80; Aristotle, Politics 8.1338b; Pausanias 4.14.5; Myron of Priene F2', 'Gender: Xenophon, Constitution 1.3–1.8, 2.13, 9.5; Hellenica 4.5.10; Plutarch, Lycurgus 14.1–8, 18.1, 24.1; Herodotus 7.231, 9.71; Plato, Laws 805e, 806b; Aristotle, Politics 1269b–1270b'],
    tabs: ['Introduction', 'Main idea 1: [write its name here]', 'Main idea 2: [write its name here]', 'Main idea 3: [write its name here]'],
    copyNote: 'the introduction prompts into Introduction, and the prompts for each main idea you choose into Main idea 1, 2 and 3.',
    // Achieved, Merit, Excellence.
    criteria: [
      'For Achieved you must be able to describe a social structure by spelling out its main characteristics and its influence on individuals and/or on society.',
      'For Merit, you must describe how the social structure shapes and influences identities and behaviours and the individuals, groups and institutions involved. The description should be supported with appropriate evidence and examples.',
      'For Excellence, you must support the description with a comprehensive range of appropriate evidence and examples.'
    ],
    schedule: [
      [['Describes the main ideas, characteristics or components of the social structure of class and gender.'],
        ['Describes how class and gender shape and influence the identity and behaviour of individuals, groups, and institutions.', 'Appropriate evidence and examples are used.'],
        ['A range of appropriate evidence and examples are used.']],
      [['Introduces what class and gender are and the idea of social stratification/socialisation.', 'Describes the key class and gender roles in Sparta with some factual description.'],
        ['Introduces what class and gender are. Discusses other concepts like power and inequality.', 'Describes the key class and gender roles in Sparta with factual material and some specific primary source evidence.', 'Describes the influence of class and gender on identity and behaviours. Some detailed examples and primary evidence are used.'],
        ['Introduces what class and gender are. Discusses other concepts like power and inequality.', 'Describes the key class and gender roles in Sparta with a range of factual material and specific primary source evidence.', 'Describes the influence of class and gender on identity and behaviours. A range of detailed examples and primary evidence are used.']]
    ],
    exemplar: [
      ['Spartan society was stratified into three main classes. At the top were the Spartiates, full citizens who were trained as soldiers and were forbidden from farming or trade. Below them were the perioikoi, free people who lived in the surrounding towns and carried out trade and craftwork. At the bottom were the helots, a population owned by the state who farmed the land of the Spartiates and handed over a share of the produce so that Spartiates could devote their lives to war.'],
      ['Spartan female gender roles were a key extension of the Spartan identity. Compared to Athens, Spartan girls received better food and nourishment and unlike the domestic focus of Athens and Rome, they were involved in an extensive physical regime of development. According to Xenophon in his Constitution of the Lacedaemonians 1.4, the motivations, though, remained the same as he indicated that the Spartans believed that strong mothers made strong men: “Lykourgos prescribed physical training for the female sex no less than for the male… thinking that if both parents were strong their children would be more robust”. This evidence clearly links to the focus of Spartan society on the production of elite Spartiate men who could bring victory in war and secure the Spartiate status over helots and perioikoi.'],
      ['The fear of the helot population shaped the identity and behaviour of every Spartiate. Thucydides (4.80) records that the Spartans invited helots who claimed to have served bravely to come forward to be freed, then selected around two thousand of them who soon afterwards disappeared. Plutarch (Lycurgus 28) describes the krypteia, in which young Spartiates were sent into the countryside to kill helots. These practices show how the Spartiate class used violence as a form of social control, and how the norm of constant military readiness was reproduced. This even extended to an unusual approach to child rearing. Typically this was a domestic sphere left to women and tutors in ancient Athens and Rome, but all Spartan boys were separated from their family and were raised and trained by the state in the Agoge, which removed them from the weaknesses of familial bonds and made loyalty to the Spartan state the centre of their identity.']
    ]
  }
});
