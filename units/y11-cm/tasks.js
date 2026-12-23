/* Creation Myths (Year 11, Beliefs): this unit's task list. Same pattern as units/y11-ss/tasks.js.
   The unit's folder holds:
     pages.txt     both booklets (Greek 1.1 to 1.12, Norse 2.1 to 2.13), section by section
     index.html, 1-1/ to 2-13/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab; the assessment Doc is in its Assessment tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          the booklets' organisers (thinking maps), cropped from the v2 Slides booklets
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y11-cm', {
  booklet: ['1.1 Introduction to the Theogony', '1.2 Anthropomorphism & Genealogy', '1.3 Descendants of Chasm and Gaia', '1.4 Greek Creation and the Tradition', '1.5 Prometheus', '1.6 Pandora', '1.7 Greek Evil and the Tradition', '1.8 Khronos', '1.9 Titanomachy', '1.10 Gigantomachy', '1.11 Greek Cosmic Conflict and the Tradition', '1.12 The Greek Myths in Practice', '2.1 Introduction to the Edda', '2.2 The World Begins', '2.3 The World is Forged', '2.4 Norse Creation and the Tradition', '2.5 Loki', '2.6 Death of Baldur', '2.7 Loki Imprisoned', '2.8 Norse Evil and the Tradition', '2.9 Ragnarok', '2.10 Ragnarok Sources', '2.11 Apocalyptic End or Rebirth?', '2.12 Norse Cosmic Conflict and the Tradition', '2.13 The Norse Myths in Practice'],
  // The booklets as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y11-cm/', siteName: 'Creation Myths: booklet pages',
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y11-cm-1-1', url: '1-1/', name: '1.1 Introduction to the Theogony' },
    { id: 'y11-cm-1-2', url: '1-2/', name: '1.2 Anthropomorphism & Genealogy' },
    { id: 'y11-cm-1-3', url: '1-3/', name: '1.3 Descendants of Chasm and Gaia' },
    { id: 'y11-cm-1-4', url: '1-4/', name: '1.4 Greek Creation and the Tradition' },
    { id: 'y11-cm-1-5', url: '1-5/', name: '1.5 Prometheus' },
    { id: 'y11-cm-1-6', url: '1-6/', name: '1.6 Pandora' },
    { id: 'y11-cm-1-7', url: '1-7/', name: '1.7 Greek Evil and the Tradition' },
    { id: 'y11-cm-1-8', url: '1-8/', name: '1.8 Khronos' },
    { id: 'y11-cm-1-9', url: '1-9/', name: '1.9 Titanomachy' },
    { id: 'y11-cm-1-10', url: '1-10/', name: '1.10 Gigantomachy' },
    { id: 'y11-cm-1-11', url: '1-11/', name: '1.11 Greek Cosmic Conflict and the Tradition' },
    { id: 'y11-cm-1-12', url: '1-12/', name: '1.12 The Greek Myths in Practice' },
    { id: 'y11-cm-2-1', url: '2-1/', name: '2.1 Introduction to the Edda' },
    { id: 'y11-cm-2-2', url: '2-2/', name: '2.2 The World Begins' },
    { id: 'y11-cm-2-3', url: '2-3/', name: '2.3 The World is Forged' },
    { id: 'y11-cm-2-4', url: '2-4/', name: '2.4 Norse Creation and the Tradition' },
    { id: 'y11-cm-2-5', url: '2-5/', name: '2.5 Loki' },
    { id: 'y11-cm-2-6', url: '2-6/', name: '2.6 Death of Baldur' },
    { id: 'y11-cm-2-7', url: '2-7/', name: '2.7 Loki Imprisoned' },
    { id: 'y11-cm-2-8', url: '2-8/', name: '2.8 Norse Evil and the Tradition' },
    { id: 'y11-cm-2-9', url: '2-9/', name: '2.9 Ragnarok' },
    { id: 'y11-cm-2-10', url: '2-10/', name: '2.10 Ragnarok Sources' },
    { id: 'y11-cm-2-11', url: '2-11/', name: '2.11 Apocalyptic End or Rebirth?' },
    { id: 'y11-cm-2-12', url: '2-12/', name: '2.12 Norse Cosmic Conflict and the Tradition' },
    { id: 'y11-cm-2-13', url: '2-13/', name: '2.13 The Norse Myths in Practice' }
  ],
  // Assessment: one Doc with tabs, the same way as Roman Religion (Nic, 23 Dec 2026). The new Doc id keeps any Doc made from the old placeholder template as it was.
  sets: [{ id: 's1', name: 'Assessment', about: '', assess: 'y11-cm2', mcq: null, sa: [], dnd: null }],
  // What the Assessment tab shows above the Doc, in the words of Nic's Assessment Booklet 2027 (3.1 to 3.4).
  // Nic asked for evil and cosmic conflict as well as creation (23 Dec 2026). The booklet only has creation, so the evil and cosmic conflict prompts,
  // the "three narratives" sentence and the schedule lines that name them are Claude's, for Nic to check.
  // Fields: see taskInfo in units/y11-rr/tasks.js. tools/assessment-doc.js makes the Doc's template from the same words, so change both together.
  taskInfo: {
    standard: 'Achievement Standard 91917, version 4: Religious Studies 1.2 (5 credits)', level: 'NCEA Level 1 / Curriculum Level 6',
    lead: 'This assessment requires you to demonstrate understanding of how the Greek and Norse narratives of creation, evil and cosmic conflict relate to their religious traditions.',
    task: [
      'You will write an introduction that outlines what a narrative is and why creation narratives are significant to a religious tradition. You will then write two parts: Part A on the Greek narrative in Hesiod’s Theogony, and Part B on the Norse narrative in the Eddas. Each part covers creation, the origin of evil, and cosmic conflict.',
      'For each part, describe the origin and context of the narrative and its key messages, explain how those key messages connect to the tradition’s beliefs, and discuss how the key messages were applied in religious practice.',
      'You should use specific examples from the narratives, such as quotes, events and religious figures, to support your response.',
      'You will be required to pass an authenticity assessment. You will be given a selection of sources. You will choose one to unpack and analyse to show your understanding of creation myths.'
    ],
    ideasName: 'Key ideas',
    ideas: ['Narrative: origin and context', 'Key messages of the narrative', 'Religious and spiritual figures', 'Connection to beliefs', 'Application in religious practice', 'Specific examples and evidence'],
    thinkingName: 'Thinking religiously',
    thinking: [
      'Narratives are one of seven characteristics of religious and spiritual traditions. They include oral and written sources, accounts and commentaries that a tradition considers significant.',
      'Key messages are the significant ideas a narrative communicates, either openly or implicitly.',
      'Applied within means the tradition shows the narrative’s key messages through its beliefs and practices.',
      'Examples are specific details, words or phrases: quotes from the narrative, links to beliefs or practices, religious events, and religious figures.'
    ],
    intro: { name: 'Introduction: narratives', pages: ['1-1/', '2-1/'], prompts: ['Introduce narratives and religious traditions.', 'What is a narrative?', 'Why are creation narratives significant to a religious tradition?', 'What are the seven characteristics of religious and spiritual traditions?', 'How do we study traditions that are no longer practised?'] },
    steps: [
      { head: 'Part A: the Greek narrative. Use all five sets of prompts:', parts: [
        { name: 'Part A: origin and context (Greek)', pages: ['1-1/', '1-2/'], groups: [['', ['Who was Hesiod and when did he compose the Theogony?', 'How does Hesiod claim the authority of the Muses?', 'How was the poem performed and passed on?', 'What is the cosmos like before Zeus?']]] },
        { name: 'Part A: creation (Greek)', pages: ['1-3/', '1-4/'], groups: [['', ['How does the cosmos move from Chaos to order?', 'What are the key messages of the creation narrative?']]] },
        { name: 'Part A: evil (Greek)', pages: ['1-5/', '1-6/', '1-7/'], groups: [['', ['How did evil come into the world?', 'What do Prometheus and Pandora tell us about gods and humans?', 'What does the narrative show about Greek views of women?']]] },
        { name: 'Part A: cosmic conflict (Greek)', pages: ['1-8/', '1-9/', '1-10/', '1-11/'], groups: [['', ['What happens in the succession from Ouranos to Kronos to Zeus?', 'What happens in the wars with the Titans and Typhoeus?', 'How does Zeus win and keep power?']]] },
        { name: 'Part A: belief and practice (Greek)', pages: ['1-12/'], groups: [['', ['How do the key messages connect to beliefs about Zeus and the Olympians?', 'How does the story of Mekone explain sacrifice?', 'How were the gods honoured through prayer and offerings?', 'How did the narrative shape the relationship between gods and humans?']]] }
      ] },
      { head: 'Part B: the Norse narrative. Use all five sets of prompts:', parts: [
        { name: 'Part B: origin and context (Norse)', pages: ['2-1/'], groups: [['', ['What are the Poetic Edda and the Prose Edda?', 'Who was Snorri Sturluson and when did he write?', 'What does the Völuspá tell us and who speaks it?', 'How might the Christian context of the writers affect the narrative?']]] },
        { name: 'Part B: creation (Norse)', pages: ['2-2/', '2-3/', '2-4/'], groups: [['', ['What is Ginnungagap?', 'How is the world made from the body of Ymir?', 'How do Odin and his brothers shape the world and create Ask and Embla?']]] },
        { name: 'Part B: evil (Norse)', pages: ['2-5/', '2-6/', '2-7/', '2-8/'], groups: [['', ['Who is Loki, and how does he bring evil among the gods?', 'Why is the death of Baldur so serious?', 'How is Loki punished, and what does this show?']]] },
        { name: 'Part B: cosmic conflict (Norse)', pages: ['2-9/', '2-10/', '2-11/', '2-12/'], groups: [['', ['What does the conflict between gods and giants say about order and chaos?', 'What happens at Ragnarök, and why do the gods still fight?', 'How does Ragnarök complete the creation narrative?']]] },
        { name: 'Part B: belief and practice (Norse)', pages: ['2-13/'], groups: [['', ['How do the key messages connect to beliefs about Odin and the Aesir?', 'What was Yggdrasil and why was it important?', 'What was a blót and how were sacrifices carried out?']]] }
      ] }],
    sources: ['Hesiod, Theogony 1–115 (Muses), 116–210 (Chaos to Kronos), 453–506 and 617–735 (Zeus and the Titans), 535–616 (Prometheus and Pandora), 820–868 (Typhoeus)', 'Völuspá (Poetic Edda)', 'Snorri Sturluson, Gylfaginning (Prose Edda)'],
    tabs: ['Introduction', 'Part A: Greek', 'Part B: Norse'],
    copyNote: 'the introduction prompts into Introduction, the Greek prompts into Part A, and the Norse prompts into Part B.',
    // Achieved, Merit, Excellence.
    criteria: [
      'For Achieved you must describe the origin or context of a significant narrative linked to a tradition and describe its key messages, including relevant examples.',
      'For Merit, you must explain how the key messages of the narrative connect to the tradition, using examples to support your explanation.',
      'For Excellence, you must discuss how the key messages are applied within the tradition, using examples to develop your explanation.'
    ],
    schedule: [
      [['Demonstrates understanding of how a significant narrative relates to a religious or spiritual tradition.', 'Describes the origin or context of the narrative and its key messages, with relevant examples.'],
        ['Explains how a significant narrative relates to a religious or spiritual tradition.', 'Explains how the key messages connect to the tradition, with examples to support the explanation.'],
        ['Examines how a significant narrative relates to a religious or spiritual tradition.', 'Discusses how the key messages are applied within the tradition, with examples to develop the explanation.']],
      [['Describes the origin and context of the Greek and Norse narratives of creation, evil and cosmic conflict.', 'Describes at least two key messages from each tradition’s narrative with some factual description and examples.'],
        ['Explains how the key messages of each narrative (creation, evil and cosmic conflict) connect to Greek and Norse beliefs about the gods and the cosmos.', 'Specific examples from the primary sources support the explanation.'],
        ['Discusses how the key messages were applied within each tradition through its beliefs and practices, such as sacrifice and festivals.', 'A range of specific examples from the primary sources develops the explanation.']]
    ],
    exemplar: [
      ['Hesiod’s Theogony is an epic poem composed around 700 BC that tells the origin of the gods and the cosmos. Hesiod presents himself as a shepherd on Mount Helicon who was taught to sing by the Muses, which gives the narrative divine authority. The narrative begins with Chaos, followed by Gaia, Tartarus and Eros, and traces how power passed from Ouranos to Kronos and finally to Zeus. A key message is that the universe moved from disorder to order under the rule of Zeus.'],
      ['The succession myth connects to Greek beliefs about Zeus as the guarantor of justice and order. Ouranos and Kronos both try to suppress their children and are overthrown, while Zeus wins power by defeating the Titans and then shares out honours among the gods. This supports the belief that the Olympian order was legitimate and that each god had a defined sphere, or timē, that humans needed to respect through worship.'],
      ['The narrative was applied in practice through sacrifice. In the story of Mekone, Prometheus tricks Zeus into choosing the bones wrapped in fat, while humans keep the meat (Theogony 535–557). This explains why Greeks burned thigh bones wrapped in fat on the altar for the gods and shared the meat at a communal feast. The myth therefore justifies the central ritual of Greek religion while also explaining the distance between gods and humans, as Zeus’s anger leads to the withholding of fire and the creation of Pandora.']
    ]
  }
});
