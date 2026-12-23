/* Roman Society (Year 11): this unit's task list. Same pattern as units/y11-rr/tasks.js.
   The unit's folder holds:
     pages.txt     the booklet (Stratification 1.1 to 4.2, then Gender G1.1 to G3.4), section by section
     index.html, 1-1/ to 4-2/, g1-1/ to g3-4/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab; the assessment Doc is in its Assessment tab.
     content.html  old unit page address: forwards to the booklet pages.
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y11-rs', {
  booklet: ['1.1 What is Stratification?', '1.2 Stratification Systems', '2.1 Roman Class Structure', '2.2 Senatorial Class', '2.3 Equestrian Class', '2.4 Client-Patron Relationship', '3.1 Roman Slavery', '3.2 Slave Roles', '3.3 Slave Treatment', '4.1 Freedpersons', '4.2 Freedpersons Evidence', 'G1.1 What is a Social Structure?', 'G1.2 Definitions', 'G1.3 Sociology of Gender', 'G1.4 Gender Conflict Theory', 'G2.1 Roman Familia', 'G2.2 Roman Paterfamilias', 'G2.3 Cultural Expectations', 'G3.1 Ah, Marital Bliss', 'G3.2 Why Marry?', 'G3.3 How to be a good Roman wife', 'G3.4 Roman Marriage'],
  // The booklet as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y11-rs/', siteName: 'Roman Society: booklet pages',
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y11-rs-1-1', url: '1-1/', name: '1.1 What is Stratification?' },
    { id: 'y11-rs-1-2', url: '1-2/', name: '1.2 Stratification Systems' },
    { id: 'y11-rs-2-1', url: '2-1/', name: '2.1 Roman Class Structure' },
    { id: 'y11-rs-2-2', url: '2-2/', name: '2.2 Senatorial Class' },
    { id: 'y11-rs-2-3', url: '2-3/', name: '2.3 Equestrian Class' },
    { id: 'y11-rs-2-4', url: '2-4/', name: '2.4 Client-Patron Relationship' },
    { id: 'y11-rs-3-1', url: '3-1/', name: '3.1 Roman Slavery' },
    { id: 'y11-rs-3-2', url: '3-2/', name: '3.2 Slave Roles' },
    { id: 'y11-rs-3-3', url: '3-3/', name: '3.3 Slave Treatment' },
    { id: 'y11-rs-4-1', url: '4-1/', name: '4.1 Freedpersons' },
    { id: 'y11-rs-4-2', url: '4-2/', name: '4.2 Freedpersons Evidence' },
    { id: 'y11-rs-g1-1', url: 'g1-1/', name: 'G1.1 What is a Social Structure?' },
    { id: 'y11-rs-g1-2', url: 'g1-2/', name: 'G1.2 Definitions' },
    { id: 'y11-rs-g1-3', url: 'g1-3/', name: 'G1.3 Sociology of Gender' },
    { id: 'y11-rs-g1-4', url: 'g1-4/', name: 'G1.4 Gender Conflict Theory' },
    { id: 'y11-rs-g2-1', url: 'g2-1/', name: 'G2.1 Roman Familia' },
    { id: 'y11-rs-g2-2', url: 'g2-2/', name: 'G2.2 Roman Paterfamilias' },
    { id: 'y11-rs-g2-3', url: 'g2-3/', name: 'G2.3 Cultural Expectations' },
    { id: 'y11-rs-g3-1', url: 'g3-1/', name: 'G3.1 Ah, Marital Bliss' },
    { id: 'y11-rs-g3-2', url: 'g3-2/', name: 'G3.2 Why Marry?' },
    { id: 'y11-rs-g3-3', url: 'g3-3/', name: 'G3.3 How to be a good Roman wife' },
    { id: 'y11-rs-g3-4', url: 'g3-4/', name: 'G3.4 Roman Marriage' }
  ],
  // Assessment: one Doc with tabs, the same way as Roman Religion (Nic, 23 Dec 2026). The new Doc id keeps any Doc made from the old placeholder template as it was.
  sets: [{ id: 's1', name: 'Assessment', about: '', assess: 'y11-rs2', mcq: null, sa: [], dnd: null }],
  // What the Assessment tab shows above the Doc, in the words of Nic's Assessment Booklet 2027 (1.1 to 1.4).
  // Fields: see taskInfo in units/y11-rr/tasks.js. tools/assessment-doc.js makes the Doc's template from the same words, so change both together.
  taskInfo: {
    standard: 'Unit Standard 28119, version 3: Describe a social process (4 credits)', level: 'NCEA Level 1 / Curriculum Level 6',
    lead: 'This assessment requires you to describe the social process of stratification in ancient Rome through class and gender.',
    task: [
      'You will write an introduction that outlines what stratification is. You will then write three case studies on the nature of stratification in Roman society and how it influences individuals and society. At least one case study must be on class and at least one must be on gender.',
      'Your discussion should discuss the interaction of social structures, institutions, groups and individuals involved in the social process. It should also discuss the role norms, cultural expectations and values play in shaping the process.',
      'Your description must be supported with a range of appropriate evidence and examples.',
      'You will be required to pass an authenticity assessment. You will be given a selection of sources. You will choose one to unpack and analyse to show your understanding of stratification.'
    ],
    thinkingName: 'Sociological thinking',
    thinking: [
      'Social processes are the means through which individual and social identities and relationships are shaped. They are things that influence individuals and society.',
      'This could consider social institutions like education, government, religion, or family. It could include social structures like race, gender, or class.',
      'It could include discussion of particular individuals and the groups they belong to.'
    ],
    intro: { name: 'Introduction: stratification', pages: ['1-1/', '1-2/', 'g1-1/'], prompts: ['Describe the social process of stratification.', 'What is stratification?', 'How was Roman society socially stratified?', 'What was required to be a Patrician?', 'How do class and gender interact in Roman society?'] },
    steps: [{ head: 'Then choose 3 of these 6 case studies, with at least one on class and at least one on gender:', parts: [
      { name: 'Class: the Senatorial and Equestrian classes', pages: ['2-1/', '2-2/', '2-3/'], groups: [['', ['What was the role of the Senatorial Class?', 'How significant was dignitas and auctoritas to the Senatorial Class?', 'How would one pursue a career as a Senator or an Equites?', 'What norms and values shaped these classes?']]] },
      { name: 'Class: clients and patrons', pages: ['2-4/'], groups: [['', ['What was the client-patron relationship?', 'What do we learn about it from Patrician sources (Pliny/Seneca)?', 'What do we learn about it from Roman satire?', 'How did it influence individuals and society?']]] },
      { name: 'Class: slavery and libertas', pages: ['3-1/', '3-2/', '3-3/', '4-1/', '4-2/'], groups: [['', ['What roles and occupations were slaves involved in?', 'How were slaves treated, and how was slavery managed?', 'How were slaves manumitted, and what obligations and rights did freedmen have?', 'What norms and values kept slaves in their place?']]] },
      { name: 'Gender: the paterfamilias and the familia', pages: ['g2-1/', 'g2-2/'], groups: [['', ['How is the Roman family organised?', 'What power does the paterfamilias have over sons?', 'Are all children in potestas? How does power transfer?', 'How do mos maiorum, virtus, pietas and dignitas shape the paterfamilias?']]] },
      { name: 'Gender: the purpose and nature of marriage', pages: ['g3-1/', 'g3-2/', 'g3-4/'], groups: [['', ['What was the purpose of marriage?', 'What can we learn about its importance for families?', 'In what ways is marriage seen to be contractual?', 'What evidence of Roman society being patriarchal is there?']]] },
      { name: 'Gender: idealising the Roman wife', pages: ['g2-3/', 'g3-3/'], groups: [['', ['What is an ideal Roman wife?', 'What can we learn from Cicero and gravestones about the ideal Roman wife?', 'What do Pliny and Juvenal teach us about the ideals of Roman women?', 'What norms and values reproduced these ideals?']]] }
    ] }],
    sources: ['Pliny the Younger, Letters 2.9, 3.14, 4.19, 8.10; Seneca, Letters 19.4', 'Juvenal, Satires 1 and 5; Martial 5.22; Apuleius, The Golden Ass 9.12', 'Slave collar CIL 15.7194; Oxyrhynchus Papyrus 1.95, 4.722', 'Dionysius of Halicarnassus 2.26.4; Digest 23.2.6, 50.16.195.2; Gaius, Institutes 1.48–55'],
    tabs: ['Introduction', 'Case study 1: [write its name here]', 'Case study 2: [write its name here]', 'Case study 3: [write its name here]'],
    copyNote: 'the introduction prompts into Introduction, and the prompts for each case study you choose into Case study 1, 2 and 3.',
    // Achieved, Merit, Excellence.
    criteria: [
      'For Achieved you must be able to describe a social process in terms of its influence on individuals and society.',
      'For Merit, you must be able to describe the social process in detail. This requires that you identify and describe the interaction of various social structures, institutions, groups and individuals involved in the social process. The description should be supported with appropriate evidence and examples.',
      'For Excellence, you must comprehensively describe a social process, including the role norms and values play in shaping the process. The description must be supported with a range of appropriate evidence and examples.'
    ],
    schedule: [
      [['The social process is described in terms of its influence on individuals and on society.'],
        ['Describe a social process in detail means to identify and describe the interaction of various social structures, institutions, groups and individuals involved in the social process.', 'The description should be supported with appropriate evidence and examples.'],
        ['Comprehensively describe a social process means to describe in-depth a social process, including the role norms and values play in shaping the process.', 'The description must be supported with a comprehensive range of appropriate evidence and examples.']],
      [['The social process of stratification is described with reference to class and gender in Roman society.', 'Three aspects of Roman society relating to stratification are described.', 'The influence of each aspect on individuals and society is described.'],
        ['The description describes at least two interactions between social structures or institutions and groups and individuals.', 'Two aspects are supported by examples using appropriate primary source evidence.'],
        ['The description draws wider conclusions about the role that norms and values play in shaping the social process.', 'The evidence is supported with a comprehensive range of examples supported by primary source evidence.']]
    ],
    exemplar: [
      ['The top strata of the Roman Republic was the senatorial class. Membership of the Senate was based on wealth and familial status. It required 800,000 sesterces as a minimum. The senatorial class was restricted in its ability to participate in aspects of the economy, particularly commerce. They were required to make money from land ownership and were not paid a salary for their work in the Senate. To mark their superior social status they wore a latus clavus on their toga (a broad purple stripe).'],
      ['We see specific laws regulating the behaviour of Senators. For example, Roman historian Livy outlines a proposed law that no senator should hold a vessel capable of carrying more than 300 amphorae because “all trade by senators was viewed as demeaning”. …',
        'The influence of class is clearly seen through the cliens-patronus relationship. In particular, we see the actions of Roman client-citizens engaging in the deductio and salutatio. Juvenal regales us with a range of impressions of the lot of clients: “After pocketing his dole, he has to attend ‘my lord’ to the Forum and stare at the statues, bored stiff”…'],
      ['Without a legal standing, slaves’ lives were shaped by the whims of their owners. Apuleius’ The Golden Ass provides an impression of the poor treatment of slaves: “Their skin was everywhere embroidered with purple welts from floggings”… The institutional domination of keeping slaves in their place is evident through the widespread evidence of slave collars: “I have run away. Capture me. When you have returned me to my master, Zoninus” (Slave collar: CIL 15.7194).',
        'The conceptualisation of masculinity in Rome reveals distinct aspects of Roman identity. The domination of the paterfamilias, possessed with greater power over the family than almost any other culture, reflected key aspects of Roman identity like pietas and virtus. Dionysius of Halicarnassus outlines the inequity of the power dynamics within the social institution of the family in 2.26.4: “practically total power”. The paterfamilias had control over life and death of the entire familia and the mos maiorum meant that this could involve a paterfamilias executing their son, even as they held the highest political position in Rome, Consul, as was the case with Manlius Torquatus.']
    ]
  }
});
