/* Roman Religion (Year 11): this unit's task list.
   The unit's folder holds:
     pages.txt     the booklet, section by section (the source for the pages below)
     index.html, 1/ to 8/   the booklet pages, built from pages.txt by tools/unit-pages/build.py. The year page shows
                   them in the unit's Coursework tab (site: below); the assessment Docs are in its Assessment tab.
     practice.txt  the practice quizzes, model answers and tick-lists (built into 1/practice.json and so on).
     content.html  old unit page address: now forwards to the booklet pages.
     tasks.js      this file: booklet sections (tracker nodes) and the sets of tasks.
   Sign-in, marks and comments stay in the LMS (courses.js, lms.js and the server), so a unit folder only
   holds content. To make another unit a folder unit, copy this folder, rename it to the unit id, and add
   folder: 'units/<unit id>/' to that unit in courses.js. Everything here replaces the same fields in courses.js. */
courseUnit('y11-rr', {
  booklet: ['1 What is Religion?', '2 Early Beliefs', '3 Roman Gods', '4 Prayer', '5 Sacrifice', '6 Divination', '7 Public Religion', '8 Private Religion'],
  // The booklet as web pages: one page per booklet section, in the same order as the tracker nodes above.
  // Built from pages.txt by tools/unit-pages/build.py. Each page sends one 'Page answers' submission saved under its id.
  // practice: true = pages have a practice quiz and model answers (practice.txt); the teacher page then has a view to check them.
  practice: true,
  // endpage: true = the unit has an End of unit page (end/); the teacher page's Analytics tab then shows the class's answers.
  endpage: true,
  site: 'units/y11-rr/', siteName: 'Roman Religion: booklet pages',
  pages: [
    { id: 'y11-rr-1', url: '1/', name: '1 What is Religion?' }, { id: 'y11-rr-2', url: '2/', name: '2 Early Beliefs' },
    { id: 'y11-rr-3', url: '3/', name: '3 Roman Gods' }, { id: 'y11-rr-4', url: '4/', name: '4 Prayer' },
    { id: 'y11-rr-5', url: '5/', name: '5 Sacrifice' }, { id: 'y11-rr-6', url: '6/', name: '6 Divination' },
    { id: 'y11-rr-7', url: '7/', name: '7 Public Religion' }, { id: 'y11-rr-8', url: '8/', name: '8 Private Religion' }
  ],
  // Assessment: one Doc, an introduction and three characteristics (Nic, 23 Dec 2026). It replaced the two portfolios (Doc ids y11-rr and
  // y11-rr2), so it has a new id: any Doc already made from an old
  // template stays as it was. (y11-rr3 was the first version, all on one page; the Doc now has tabs.)
  // (The old sample multiple choice, short answers and drag and drop were dropped on 15 Dec 2026, Nic's call.)
  sets: [{ id: 's1', name: 'Assessment', about: '', assess: 'y11-rr4', mcq: null, sa: [], dnd: null }],
  // What the Assessment tab shows above the Doc: task, prompts, schedule and exemplar, in the words of Nic's Assessment Booklet 2027 (4.1 to 4.4;
  // the exemplar's Poseidon and Lanuvium sentences were corrected on 23 Dec 2026, Nic's yes).
  // tools/assessment-doc.js makes the Doc's template from the same words, so change both together.
  taskInfo: {
    standard: 'Unit Standard 8993, version 5: Describe a social institution (4 credits)', level: 'NCEA Level 1 / Curriculum Level 6',
    lead: 'This assessment requires you to describe the social institution of religion using ancient Rome as a case study.',
    task: [
      'You will write an introduction that outlines sociological thinking about religion. You will then select three characteristics of religion that unpack how it influenced individuals and society.',
      'You will use a range of appropriate evidence to support your response. Use the question prompts for the characteristic to guide your response.',
      'You will be required to pass an authenticity assessment. You will be given a selection of sources. You will choose one to unpack and analyse to show your understanding of Roman Religion.'
    ],
    thinking: [
      'Social institutions organise the basic areas of social life and contribute to the development of societal norms and values.',
      'Thinking sociologically about the social institution of religion means that you must explore elements that maintain the institution and the role of norms and values in this to attain Merit and Excellence.',
      'You should refer to sociological theories and sociologists in your discussion.'
    ],
    intro: { name: 'Introduction: religion', pages: ['1/'], prompts: ['Describe the social institution of religion. Consider:', 'The sacred and profane', 'The types of religion', 'The three main sociological theories', 'The three main sociological theorists'] },
    // steps: what comes after the introduction, each with its heading and boxes. tabs: the Doc's work tabs. copyNote: the end of the Doc's "Copy the prompts" line.
    // Other units also use ideas (a second box beside the thinking) and sources (the booklet's key sources).
    steps: [{ head: 'Then choose 3 of these 6 characteristics:', parts: [
      { name: 'Beliefs', about: 'Describe beliefs and their influence', pages: ['2/', '3/'], groups: [
        ['Early beliefs', ['What were numina?', 'How did the belief in numina influence people?', 'What actions maintained these beliefs?', 'What norms/values reproduced these beliefs?']],
        ['Beliefs and the gods', ['What were the functions of the gods?', 'How did belief in gods influence people?', 'What norms/values reproduce these beliefs?']]] },
      { name: 'Prayer', about: 'Describe prayer and its influence', pages: ['4/'], groups: [['', ['What is the experience of prayer?', 'What are the social sources of prayer?', 'What are the outcomes of prayer?', 'How is prayer maintained and what norms and values shaped it?']]] },
      { name: 'Sacrifice', about: 'Describe sacrifice and its influence', pages: ['5/'], groups: [['', ['What is sacrifice and how and why is it undertaken?', 'How does sacrifice influence the daily life of Romans?', 'What elements maintain sacrifice?', 'What norms and values are linked with sacrifice?']]] },
      { name: 'Divination', about: 'Describe divination and its influence', pages: ['6/'], groups: [['', ['What are augury, haruspicy, omens, and astrology?', 'How do these fit into predictive models?', 'How is divination maintained?', 'What norms and values are linked with divination?']]] },
      { name: 'Public religion', about: 'Describe public religion and its influence', pages: ['7/'], groups: [['', ['What is the role of the Vestals, Sibylline Books, and the calendar?', 'How does the state maintain religion?', 'How does the state maintain norms/values?']]] },
      { name: 'Private religion', about: 'Describe private religion and its influence', pages: ['8/'], groups: [['', ['What is the role of the lares and penates?', 'How do life events link to religion?', 'How is private religion maintained?', 'What norms/values are maintained?']]] }
    ] }],
    tabs: ['Introduction', 'Characteristic 1: [write its name here]', 'Characteristic 2: [write its name here]', 'Characteristic 3: [write its name here]'],
    copyNote: 'the introduction prompts into Introduction, and the prompts for each characteristic you choose into Characteristic 1, 2 and 3.',
    // Achieved, Merit, Excellence.
    criteria: [
      'For Achieved you must be able to describe a social institution and its influence on individuals and on society.',
      'For Merit, you must be able to support your description with relevant detail, such as: aspects of the institution’s organisation; the various people, processes and structures involved in maintaining the institution. Your description should be supported with appropriate evidence and examples.',
      'For Excellence, you must present a comprehensive description of a social institution, including the role norms and values play in reproducing the social institution. Your description must be supported with a range of appropriate evidence and examples.'
    ],
    schedule: [
      [['Describes the main characteristics of the social institution of religion.', 'Describes the influence of the social institution of religion on individuals and society.'],
        ['Supports the description of the characteristics with relevant detail of its structure and organisation.', 'Supports the description of the influence with relevant detail on processes and structures that maintain the institution.', 'Appropriate evidence and examples are used.'],
        ['Describes the role norms/values play in maintaining/reproducing the institution.', 'A range of appropriate evidence and examples are used.']],
      [['Describes at least three main characteristics of Roman religion with some factual description.', 'Describes the influence of two characteristics on individuals and/or the state with some factual description.'],
        ['Describes at least three main characteristics of Roman religion with relevant detail of its structure and organisation with factual material and some specific primary source evidence.', 'Describes the influence of two characteristics on individuals and/or the state and shows how they helped maintain Roman Religion with factual material and some specific primary source evidence.'],
        ['Describes at least three main characteristics of Roman religion with relevant detail of its structure and organisation with a range of factual material and specific primary source evidence.', 'Describes the influence of two characteristics on individuals and/or the state and shows how the role of norms and values helped maintain Roman Religion with a range of factual material and specific primary source evidence.']]
    ],
    exemplar: [
      ['Prayer is an important characteristic of Roman religion. Roman prayers followed a strict set of conventions in order to maximise their potential success and due to the potential consequences of incorrectly following the required format. A key aspect of this was the invocation where naming the right god for the right request was essential.',
        'The characteristic of prayer had a great influence on Roman society. It played an important role on individuals who would invoke requests on wax tablets with vows and tie them to the knee of a statue of a god in their temple. If the prayer was answered, the individual would then fulfil their vow out of obligation. Prayers were requested by individuals for a range of things from warding off evil to asking Venus to leave them alone in favour of someone younger.'],
      ['One method is to invoke a range of names, epithets or known locations. The poet Catullus calls the goddess Diana Juno Lucina, Trivia and Luna in one hymn (Poem 34). Another method was to include a general comment covering all names as the Roman Servius indicates: “Jupiter Optimus Maximus or by whatever other style you wish to be addressed”.',
        '… Prayer was a vitally important state function. The Roman historian Livy records that at the Latin Festival the magistrate from the town of Lanuvium neglected to include the words “the Roman people” in a prayer. The consequence of this was that the whole festival had to be repeated… The overseeing of prayer was left to the pontifices who compiled large lists of indigitamenta in handbooks for divine invocation. This centralised official religious rules into the influence of a small elite group of around 16.'],
      ['Sociologists Rose and Jones’ model of prayer indicates that Roman prayer was bounded in style with many rules and had an outer purpose to seek external change. This is evident in the process of invocation where an appropriate and correct format was essential. The utilisation of a set of norms through the invocation of prayer was a key mechanism used to maintain the institution of religion through the hands of a small minority. A specific example of this is the secrecy of the name of the city of Rome. While Jupiter Optimus Maximus was the patron god of Rome, Rome, the city itself, was also a deity and this name was only known by the pontifices. This ensured their centrality in looking after the divine interests of the Roman people. Servius further states that they wanted to “conceal the identity” to prevent the invocation of their proper names so that they would not be “enticed away”.']
    ]
  }
});
