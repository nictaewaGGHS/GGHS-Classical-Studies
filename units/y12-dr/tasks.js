/* Death of the Roman Republic (Year 12): this unit's task list. Same pattern as units/y11-gm/tasks.js.
   The unit's folder holds:
     pages.txt     the booklets as one source file (see its header)
     index.html, <section>/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab; the assessment Doc is in its Assessment tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          the booklets' organisers, cropped from the v2 Slides booklets
     tasks.js      this file: booklet sections (tracker nodes) and the assessment. */
courseUnit('y12-dr', {
  booklet: ["0.1 Sources and Values", "1.1 The Gracchi", "1.2 Marius and Sulla", "1.3 Pompey, Crassus and the Consulship of 70", "1.4 Young Caesar", "1.5 The First Triumvirate", "1.6 Caesar’s Consulship, 59 BCE", "1.7 Gaul and Luca, 58–55 BCE", "1.8 The Battle of Alesia, 52 BCE", "1.9 Things Fall Apart, 54–50 BCE", "1.10 Crossing the Rubicon, 49 BCE", "2.1 Civil War and Clementia, 49–45 BCE", "2.2 Dictatorship and the Ides of March", "2.3 After the Ides", "2.4 Caesar’s Heir", "2.5 Mutina and the March on Rome", "2.6 The Second Triumvirate", "2.7 Philippi, 42 BCE", "2.8 Perusia to Naulochus, 41–36 BCE", "2.9 Antony, Cleopatra and Actium", "2.10 The Settlements, 29–23 BCE"],
  // The booklets as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y12-dr/', siteName: "Death of the Roman Republic: booklet pages",
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  examRoom: { id: 'y12-dr', std: 'AS 91203' },   // its external exam practice (exam-room/data.js)
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y12-dr-0-1', url: '0-1/', name: "0.1 Sources and Values" },
    { id: 'y12-dr-1-1', url: '1-1/', name: "1.1 The Gracchi" },
    { id: 'y12-dr-1-2', url: '1-2/', name: "1.2 Marius and Sulla" },
    { id: 'y12-dr-1-3', url: '1-3/', name: "1.3 Pompey, Crassus and the Consulship of 70" },
    { id: 'y12-dr-1-4', url: '1-4/', name: "1.4 Young Caesar" },
    { id: 'y12-dr-1-5', url: '1-5/', name: "1.5 The First Triumvirate" },
    { id: 'y12-dr-1-6', url: '1-6/', name: "1.6 Caesar’s Consulship, 59 BCE" },
    { id: 'y12-dr-1-7', url: '1-7/', name: "1.7 Gaul and Luca, 58–55 BCE" },
    { id: 'y12-dr-1-8', url: '1-8/', name: "1.8 The Battle of Alesia, 52 BCE" },
    { id: 'y12-dr-1-9', url: '1-9/', name: "1.9 Things Fall Apart, 54–50 BCE" },
    { id: 'y12-dr-1-10', url: '1-10/', name: "1.10 Crossing the Rubicon, 49 BCE" },
    { id: 'y12-dr-2-1', url: '2-1/', name: "2.1 Civil War and Clementia, 49–45 BCE" },
    { id: 'y12-dr-2-2', url: '2-2/', name: "2.2 Dictatorship and the Ides of March" },
    { id: 'y12-dr-2-3', url: '2-3/', name: "2.3 After the Ides" },
    { id: 'y12-dr-2-4', url: '2-4/', name: "2.4 Caesar’s Heir" },
    { id: 'y12-dr-2-5', url: '2-5/', name: "2.5 Mutina and the March on Rome" },
    { id: 'y12-dr-2-6', url: '2-6/', name: "2.6 The Second Triumvirate" },
    { id: 'y12-dr-2-7', url: '2-7/', name: "2.7 Philippi, 42 BCE" },
    { id: 'y12-dr-2-8', url: '2-8/', name: "2.8 Perusia to Naulochus, 41–36 BCE" },
    { id: 'y12-dr-2-9', url: '2-9/', name: "2.9 Antony, Cleopatra and Actium" },
    { id: 'y12-dr-2-10', url: '2-10/', name: "2.10 The Settlements, 29–23 BCE" }
  ],
  // Assessment: one Doc with tabs, the same way as Year 11 (Nic, 23 Dec 2026). The new Doc id keeps any Doc made from the old placeholder template as it was.
  sets: [{ id: 's1', name: 'Assessment', about: '', assess: 'y12-dr2', mcq: null, sa: [], dnd: null }],
  // What the Assessment tab shows above the Doc. The task is Nic's "Sin City: Ancient Rome" (91202, 2017) without its due date, its Vesuvius option (not in this unit) and its interview rule.
  // The schedule is Nic's 91202 schedule (12CLA), with Actium in place of the Second Punic War; the exemplars are that schedule's own, shortened, so they are about the Punic Wars.
  // Fields: see taskInfo in units/y11-rr/tasks.js. tools/assessment-doc.js makes the Doc's template from the same words, so change both together.
  taskInfo: {
    standard: 'Achievement Standard 91202, version 3: Demonstrate understanding of a significant event in the classical world (4 credits)', level: 'NCEA Level 2 / Curriculum Level 7',
    exam: 'This unit has two assessments. This one is the internal. Everyone in Year 12 also sits the external exam on this unit: Achievement Standard 91203, version 2: Examine socio-political life in the classical world (6 credits). There is no Doc for the exam.',
    lead: 'This assessment requires you to undertake and complete an inquiry into a key event in ancient Roman history: the Battle of Actium.',
    task: [
      'The extent that you show insight into this event will determine your overall grade. The quality of your response is more important than the quantity.',
      'You may present your understanding through an expository essay of 1000-1500 words, or an alternative presentation method of your choice that is approved by your teacher. You must conform to the referencing standards of classical studies.',
      'You may work in groups to collect evidence and to develop your ideas through collaboration. You must submit your own work and you will be assessed individually.'
    ],
    ideasName: 'To show perceptive thinking, consider:',
    ideas: ['The significance of the event in relation to its wider cultural context', 'The limitations of the sources of evidence you are using', 'The merits of scholarly interpretations and debates'],
    intro: { name: 'Focus question', pages: ['0-1/'], prompts: ['Examine the causes and consequences of a significant event in ancient Rome. Your analysis must:', 'Use primary source evidence of specific relevance to the context', 'Place the event in context to explain why the event was important', 'Explain a range of aspects and/or factors'] },
    steps: [
      { head: 'Complete all three tasks:', parts: [
        { name: 'Task One: the lead up to the Battle of Actium, 44-31 BCE', about: 'The context of the event', pages: ['2-4/', '2-5/', '2-6/', '2-7/', '2-8/', '2-9/'], groups: [['', ['Explain the rise of Octavian, Antony and Lepidus and the formation of the Second Triumvirate.', 'Explain the event or events that led to the deterioration of the triumvirate.', 'Explain how and why Octavian and Mark Antony’s relationship deteriorated after they became the dominant parties.', 'Explain the events that led to open warfare between Octavian and Mark Antony.']]] },
        { name: 'Task Two: the Battle of Actium, 31 BCE', about: 'The event itself', pages: ['2-9/'], groups: [['', ['With the disbanding of the triumvirate, Octavian and Antony’s forces meet at Actium to determine the victor. Outline the events of the battle, clearly explaining how Octavian gained victory at Actium.']]] },
        { name: 'Task Three: the consequences of this battle', about: 'The significance of the event', pages: ['2-9/', '2-10/'], groups: [['Examine the significance of this battle in light of Octavian’s victory', ['What were the immediate consequences?', 'What were the long term consequences?']], ['Consider', ['Consequences for the defeated', 'Fate of Egypt and its inhabitants', 'The impact on Roman government', 'Impact on Roman society', 'Changes to Roman controlled areas']]] }
      ] }],
    sources: ['Plutarch, Life of Antony 54, 58, 66 and 85', 'Suetonius, Augustus 10, 27 and 28', 'Cassius Dio 50.1-4, 53.12 and 53.17', 'Augustus, Res Gestae 34', 'Modern scholars: Ronald Syme, The Roman Revolution; H. H. Scullard, From the Gracchi to Nero'],
    tabs: ['Task One: The lead up to Actium', 'Task Two: The Battle of Actium', 'Task Three: The consequences'],
    copyNote: 'the prompts for each task into its own tab.',
    // Achieved, Merit, Excellence.
    criteria: [
      'For Achieved you must use primary source evidence and place the event in context to explain why it was important.',
      'For Merit you must give an informed explanation: use primary source evidence of specific relevance to the context, and explain a range of aspects and/or factors.',
      'For Excellence you must give an explanation that shows insight into why the event was important.'
    ],
    schedule: [
      [['Places the Battle of Actium in context with supporting primary source evidence.', 'Explains the course of the Battle of Actium with supporting primary source evidence.', 'Explains the significance of the event within the classical context.'],
        ['Has a range of aspects using primary source evidence that is specific and relevant to context to enhance the explanation.', 'Has a range of aspects with supporting scholarly historiography.'],
        ['Shows discernment in assessing the limitations of primary source evidence.', 'Shows discernment through engaging perceptively with scholarly historiography.']]
    ],
    exemplarNote: 'These examples are about a different event, the wars between Rome and Carthage. Look at how each one uses its evidence, then do the same for Actium.',
    exemplar: [
      ['When Saguntum attacked some of its neighbouring tribes that were subject allies to Carthage, they gave Hannibal the opportunity to advance. As Hannibal showed interest in Saguntum … Rome sent the message that a siege of Saguntum would be seen as an act of war. Despite this warning, Hannibal, with the full support of Carthage, besieged Saguntum in 219 BC. Claiming that he was righting the wrongs done to the city by the Roman interference that had killed Carthaginian supporters (Polybius, 3.6-31), Hannibal gained control of Saguntum after an eight month siege.',
        'By disregarding Rome’s warning about attacking Saguntum, Hannibal and Carthage showed their willingness to go to war. Knowing the consequences of his actions, Hannibal must be seen as the aggressor in this situation.'],
      ['Rome was aware of Carthage’s all round success; ‘It was clear that, if the Mamertines did not obtain the assistance they asked for, the Carthaginians would very soon reduce Sicily… The Romans saw all this, and felt that it was absolutely necessary not to let Messene slip, or allow the Carthaginians to secure what would be like a bridge to enable them to cross into Italy.’ Polybius, 1.9-10. Polybius sees the cause of the first Punic war as the mercenaries, after all, they were the people who called both rising empires to assist their city. I think that the mercenaries only rushed the inevitable, both strong empires were always going to go to war with one another.',
        'Rome did not want to challenge Carthage; her only intention was to restrict her from Italy. Rome’s perspective changed on this when Agrigentum was captured, which encouraged her to challenge the seafaring Carthaginians at sea. … ‘It was then, because they saw that the war they had undertaken lingered on a weary length, that they first thought of getting a fleet built, consisting of a hundred quinqueremes and twenty triremes.’ Polybius, 1.20.'],
      ['Polybius was Greek, yet he had strong Roman ties, particularly with the Scipios, his patrons. … Polybius often travelled with Scipio Aemilianus, meaning his work was often debated to be biased towards the Romans. However being alive during the time of the Second Punic War allowed him to seek reliable first hand accounts.',
        'Polybius believed there were three main causes that created the Second Punic War. One of which was the wrath of Hamilcar Barca, a significant commander who fought in the First Punic War, and was one of the last to surrender. According to Polybius, Hamilcar’s dislike for the Romans transferred into Carthaginian politics. … While Polybius brings up a strong point, I feel as if his Roman bias is clear in this cause. Carthage’s politics would have played a part, but Roman politics would have played an equal part.']
    ]
  }
});
