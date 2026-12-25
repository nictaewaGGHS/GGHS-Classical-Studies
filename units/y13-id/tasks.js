/* Ideologies (Year 13): a unit with topic options. The shared part is still a PLACEHOLDER.
   The unit's own booklet and sets are the SHARED part everyone does.
   options are the topics: a student chooses one (saved on the server; the teacher can change it on the teacher page).
   Each option has two tabs for the student: Content (its site, embedded, with a thick description box on each page)
   and Assessment (which of those mini tasks they have done, marks, and their assignment Doc).
   pages = the mini tasks: page id as saved in the Sheet, url inside the site, name, path.
   taskInfo = the topic's assessment, shown in its Assessment tab above the Doc (see task91397 below).
   assess ids need a matching entry in ASSESS in server/Code.gs. */
/* Every topic's assessment is the same task (AS 91397), with the topic's own ideologies to choose from. The task and the schedule come from Nic's own AS 91397 task and schedule.
   CLAUDE'S WORDS, FOR NIC TO CHECK (23 Dec 2026): the ideologies and question for each topic (most questions are the booklet pages' own), the planning prompts and the exemplar.
   When Nic is happy with them, delete the draft line. Fields: see taskInfo in units/y11-rr/tasks.js. tools/assessment-doc.js makes each topic's Doc template from the same words, so change both together.
   ideologies: [kind of ideology, name, booklet pages, question]. */
{
  const task91397 = (through, ideologies) => ({
    draft: 'The task and the schedule are from your 91397 task and schedule. Claude chose the ideologies from the topic’s pages, and wrote the planning prompts and the exemplar, so please check those.',
    standard: 'Achievement Standard 91397, version 2: Demonstrate understanding of significant ideology(ies) in the classical world (6 credits)', level: 'NCEA Level 3 / Curriculum Level 8',
    lead: 'This assessment requires you to demonstrate perceptive understanding of two significant ideologies in the classical world, through ' + through + '.',
    task: [
      'You will write two expository essays of 1000-1500 words each, using questions constructed with your teacher based on your interests.',
      'In this assessment you may work in groups to collect and gather evidence and to develop your ideas through discussion. However, you must submit your own work for the assessment and you will be assessed individually.',
      'Please pay careful attention to the focus of the standard: significant classical ideologies. Be explicit about your discussion of ideology. You will be assessed on how perceptively you explain the significance of these ideologies to the classical world. You must conform to the assessment and authenticity standards of the Faculty of Social Science. There are no opportunities for reassessment or re-submission.'
    ],
    intro: { name: 'In each essay', pages: [], prompts: ['An ideology is a religious, philosophical or political belief system. Explain:', 'What people believed, and who believed it', 'What was happening at the time that made the belief matter', 'Evidence from ancient sources: what each one shows about the belief'] },
    steps: [
      { head: 'Choose two ideologies, one for each essay. Use these questions to start, then make your own with your teacher:', parts: ideologies.map(([kind, name, pages, q]) => ({ name: name + ' (' + kind + ')', pages: pages.map(p => p + '/'), groups: [['', [q]]] })) },
      { head: 'Then push each essay further:', parts: [
        { name: 'Significance', pages: [], groups: [['', ['Who gained from this belief, and who was controlled or left out by it?', 'What would have been different without it?']]] },
        { name: 'Insight', pages: [], groups: [['', ['Where do your sources, or modern scholars, disagree?', 'Whose view is missing, and how far can you trust what is left?']]] }
      ] }],
    tabs: ['Essay 1: [your first ideology and question]', 'Essay 2: [your second ideology and question]'],
    copyNote: 'the questions for the ideology you chose, and the ones for every essay, into each essay tab.',
    // Achieved, Merit, Excellence.
    criteria: [
      'For Achieved you must analyse significant ideologies in the classical world, using primary source evidence.',
      'For Merit you must give an informed analysis: establish and justify the significance of each ideology and explain a range of its aspects, using evidence of specific relevance.',
      'For Excellence you must analyse with perception and show insight.'
    ],
    schedule: [
      [['Analyses aspects of the ideology.'], ['Explains a range of aspects of the ideology.'], ['Shows insight into a range of aspects, through critical discussion of similarities and differences, themes or patterns.']],
      [['Relates the ideology to its wider historical context.'], ['Establishes and justifies the significance of the ideology.'], ['Discusses its significance in the wider cultural context, including cultural expectations.']],
      [['Uses sufficient primary source evidence.'], ['Uses primary source evidence that is specific and relevant.'], ['Discusses the limitations of the evidence, and where primary and secondary sources disagree.']]
    ],
    exemplarNote: 'These examples are about Stoicism in the Roman Empire, which is not one of your topics. Each is one part of an essay, not a whole one. Look at how each one explains an ideology, then do the same for your own.',
    exemplar: [
      ['Stoicism was a philosophical ideology that was popular with Romans. Stoics believed that you should live by reason and not be ruled by your emotions. Epictetus said that some things are in our control and others are not. This means that people should not worry about things like money or illness, because they can’t control them.',
        'Seneca was a Stoic who worked for the emperor Nero. In Letter 47 he writes about slaves and says that they are human beings. This shows that Stoics thought everyone had reason. Slavery was normal in Rome, so this was an important idea.'],
      ['Stoicism was significant because it could be used by people at both ends of Roman society. Epictetus had been a slave, and he taught that only our own choices are truly in our control. Marcus Aurelius was emperor, and in his Meditations he tells himself to get up at dawn and do the work of a human being. The same belief gave one man freedom that no master could take away and gave the other a reason to do his duty.',
        'It also mattered in politics. Under an emperor, senators had lost much of their real power. Tacitus describes how the senator Thrasea Paetus walked out of the Senate and stayed away from its meetings under Nero, and was condemned to death in AD 66. Tacitus links him with Stoic ideas about freedom. This shows that a philosophical ideology could become a political danger.'],
      ['Seneca’s Letter 47 is often read as an attack on slavery. “They are slaves,” he imagines someone saying, and he answers that they are human beings. Yet he never asks for slavery to end. He asks Lucilius to be a kinder master. This is not simply hypocrisy. If the only real slavery is being ruled by desire, as Stoics believed, then legal slavery stops being the most urgent wrong. The ideology that let Seneca see a slave as his equal also gave him a reason to leave the law alone.',
        'The same tension runs through Stoic politics. Thrasea’s silence was a protest, but Marcus Aurelius used the same philosophy to rule. Stoicism was significant because it told Romans how to behave inside a system that few of them could change. The evidence has limits: Tacitus admired men like Thrasea and may make them more Stoic than they were, and nearly all our texts were written by educated men. Even Epictetus speaks to us through his pupil Arrian. We can say what Stoicism meant to the people who wrote about it, but not how many Romans lived by it.']
    ]
  });
courseUnit('y13-id', {
  sharedReady: false,   // the shared part below is SAMPLES, so students don't see it. Set to true once it is written.
  booklet: ['1 What is an ideology?', '2 Reading sources for ideas', '3 Choosing your topic'],
  sets: [
    { id: 's1', name: 'Shared', about: 'Everyone does this part, whichever topic they choose.',
      assess: null,   // the assessment is in each topic (one Doc per student), not in the shared part
      mcq: { set: 'Shared: Ideologies', qs: [
        { q: 'Sample shared question 1. Which option is right?', o: ['Option A (right)', 'Option B', 'Option C', 'Option D'], a: 0 },
        { q: 'Sample shared question 2. Which option is right?', o: ['Option A', 'Option B (right)', 'Option C', 'Option D'], a: 1 }
      ] },
      sa: [{ task: 'Shared Q1', q: 'Sample shared short answer: what is an ideology? Explain in two or three sentences.' }],
      dnd: { set: 'Shared: Drag and drop', pairs: [['Ideology', 'A set of shared beliefs and values'], ['Source', 'Evidence from the ancient world'], ['Interpretation', 'What a modern writer says the evidence means']] } }
  ],
  options: [
    { id: 'pots', name: 'Greek vase painting', about: 'Study ideas and values through painted Greek pots, using the Stupid Pots site.',
      endpage: 'units/y13-id-pots/end/',   // its own site has no booklet pages, so this is built from units/y13-id-pots/end.txt
      site: 'stupid-pots/', siteName: 'Stupid Pots',
      paths: { 'Path 1': 'Chronological and technical', 'Path 2': 'The Life of Greek Vases', 'Path 3': 'Reading Greek Vases' },
      booklet: ['Path 1: Chronology and technique', 'Path 2: The life of Greek vases', 'Path 3: Reading Greek vases', 'Depth study: The François Vase'],
      sets: [{ id: 'p1', name: 'Assignment', assess: 'y13-id-pots2', mcq: null, sa: [], dnd: null }],
      taskInfo: task91397('Greek vase painting', [
        ['religious', 'Death and the afterlife', ['path2-7', '6-4'], 'What do pots made for the dead show Greeks believed about the soul?'],
        ['religious', 'The gods among mortals', ['4-2', 'path3-1'], 'What do pictures of Dionysos and other gods say about how gods and people should behave?'],
        ['political', 'Aristocratic and heroic values', ['3-2', '2-2'], 'How did rich families use heroes and funerals to show they deserved to lead?'],
        ['political', 'The hoplite and the city', ['2-6', '5-2'], 'What does the way men fight and die on pots say about who matters in the city?'],
        ['political', 'Democracy', ['path3-3', 'path2-6'], 'How could one pot please both aristocrats and ordinary democrats?'],
        ['political', 'Women and the household', ['path3-2', 'path2-6'], 'Whose ideas about women do these pictures show, and what do they leave out?'],
        ['philosophical', 'Self-control and excellence', ['path2-4', 'path3-1'], 'What did the symposion teach young men about how to live well?']
      ]),
      // Mini tasks: every page of the site has a thick description box (task 'Thick description', saved under the page id).
      pages: [
        { id: "1-1", url: "1-1/", name: "1.1 Neolithic Greek Vases", path: "Path 1" },
        { id: "1-2", url: "1-2/", name: "1.2 Early Bronze Age", path: "Path 1" },
        { id: "1-3", url: "1-3/", name: "1.3 Minoan Bronze Age", path: "Path 1" },
        { id: "1-4", url: "1-4/", name: "1.4 Mycenaean Bronze Age", path: "Path 1" },
        { id: "2-1", url: "2-1/", name: "2.1 The Rise of the Protogeometric", path: "Path 1" },
        { id: "2-2", url: "2-2/", name: "2.2 Geometric Monumentalism", path: "Path 1" },
        { id: "2-3", url: "2-3/", name: "2.3 Middle Geometric Pedestaled Krater", path: "Path 1" },
        { id: "2-4", url: "2-4/", name: "2.4 The Hirschfeld Krater", path: "Path 1" },
        { id: "2-5", url: "2-5/", name: "2.5 The Orientalising Revolution", path: "Path 1" },
        { id: "2-6", url: "2-6/", name: "2.6 The Chigi Vase", path: "Path 1" },
        { id: "3-1", url: "3-1/", name: "3.1 Athens Takes Over", path: "Path 1" },
        { id: "3-2", url: "3-2/", name: "3.2 The François Vase", path: "Path 1" },
        { id: "3-3", url: "3-3/", name: "3.3 Workshops and Little Masters", path: "Path 1" },
        { id: "3-4", url: "3-4/", name: "3.4 Lydos", path: "Path 1" },
        { id: "4-1", url: "4-1/", name: "4.1 The Last Refinement", path: "Path 1" },
        { id: "4-2", url: "4-2/", name: "4.2 The Amasis Painter", path: "Path 1" },
        { id: "4-3", url: "4-3/", name: "4.3 Exekias", path: "Path 1" },
        { id: "5-1", url: "5-1/", name: "5.1 Archaic Red Figure", path: "Path 1" },
        { id: "5-2", url: "5-2/", name: "5.2 Euphronios", path: "Path 1" },
        { id: "5-3", url: "5-3/", name: "5.3 Euthymides", path: "Path 1" },
        { id: "5-4", url: "5-4/", name: "5.4 The Kleophrades Painter", path: "Path 1" },
        { id: "5-5", url: "5-5/", name: "5.5 The Berlin Painter", path: "Path 1" },
        { id: "5-6", url: "5-6/", name: "5.6 Makron", path: "Path 1" },
        { id: "6-1", url: "6-1/", name: "6.1 Classical and After", path: "Path 1" },
        { id: "6-2", url: "6-2/", name: "6.2 The Penthesilea Painter", path: "Path 1" },
        { id: "6-3", url: "6-3/", name: "6.3 The Niobid Painter", path: "Path 1" },
        { id: "6-4", url: "6-4/", name: "6.4 The Achilles Painter", path: "Path 1" },
        { id: "6-5", url: "6-5/", name: "6.5 The Meidias Painter", path: "Path 1" },
        { id: "path2-1", url: "path2-1/", name: "2.1 Looking at Greek Vases", path: "Path 2" },
        { id: "path2-2", url: "path2-2/", name: "2.2 The Shapes of Stupid Pots", path: "Path 2" },
        { id: "path2-3", url: "path2-3/", name: "2.3 Pots and Trade", path: "Path 2" },
        { id: "path2-4", url: "path2-4/", name: "2.4 Vases at the Symposion", path: "Path 2" },
        { id: "path2-5", url: "path2-5/", name: "2.5 Pots and Plays", path: "Path 2" },
        { id: "path2-6", url: "path2-6/", name: "2.6 Daily Life on Stupid Pots", path: "Path 2" },
        { id: "path2-7", url: "path2-7/", name: "2.7 Vases for the Dead", path: "Path 2" },
        { id: "path3-1", url: "path3-1/", name: "3.1 Vases as Texts", path: "Path 3" },
        { id: "path3-2", url: "path3-2/", name: "3.2 Two Ways of Looking", path: "Path 3" },
        { id: "path3-3", url: "path3-3/", name: "3.3 The Sympotic Field", path: "Path 3" },
        { id: "path3-4", url: "path3-4/", name: "3.4 Finding the Joke", path: "Path 3" },
        { id: "path3-5", url: "path3-5/", name: "3.5 Spectators and Words", path: "Path 3" },
        { id: "path3-6", url: "path3-6/", name: "3.6 Depth Through Time", path: "Path 3" },
        { id: "path3-7", url: "path3-7/", name: "3.7 Bodies and Drapery", path: "Path 3" }
      ] },
    { id: 'pompeii', name: 'Pompeii', about: 'Study ideas and values through the buildings and art of Pompeii, using the Crusty Old Buildings site.',
      endpage: 'units/y13-id-pompeii/end/',   // its own site has no booklet pages, so this is built from units/y13-id-pompeii/end.txt
      site: 'crusty-old-buildings/', siteName: 'Crusty Old Buildings',
      paths: { 'Path 1': 'Public Architecture', 'Path 2': 'Private Architecture', 'Path 3': 'Art Works' },
      booklet: ['Path 1: Public architecture', 'Path 2: Private architecture', 'Path 3: Art works'],
      sets: [{ id: 'm1', name: 'Assignment', assess: 'y13-id-pompeii2', mcq: null, sa: [], dnd: null }],
      taskInfo: task91397('Pompeii', [
        ['religious', 'Public religion', ['1-5'], 'What did the town and its gods owe each other?'],
        ['religious', 'Gods of the household', ['2-1', '2-7'], 'What does a lararium show about the familia, including its slaves?'],
        ['religious', 'Mystery cult', ['3-11', '2-10'], 'What did Dionysus or Isis offer people that public religion did not?'],
        ['political', 'Loyalty to Rome and the emperor', ['1-4', '1-5'], 'Why did local people pay for buildings that honoured the emperor?'],
        ['political', 'Public service and elections', ['1-4', '1-7'], 'What did rich men and women get back for what they gave the town?'],
        ['political', 'Patrons, clients and status', ['2-1', '2-7'], 'How did a house tell visitors who had power?'],
        ['philosophical', 'Otium and Greek culture', ['2-9', '3-4'], 'Why did Romans fill their homes with gardens, Greek art and myths, and what idea of a good life does it show?']
      ]),
      // Crusty Old Buildings pages save under cob-<page> (see data-prefix on their lms.js script tag).
      pages: [
        { id: "cob-1-1", url: "1-1/", name: "1.1 Campania and the Eruption", path: "Path 1" },
        { id: "cob-1-2", url: "1-2/", name: "1.2 Digging Up Pompeii", path: "Path 1" },
        { id: "cob-1-3", url: "1-3/", name: "1.3 Building Materials and Techniques", path: "Path 1" },
        { id: "cob-1-4", url: "1-4/", name: "1.4 The Forum: Politics, Law and Trade", path: "Path 1" },
        { id: "cob-1-5", url: "1-5/", name: "1.5 Temples and Public Religion", path: "Path 1" },
        { id: "cob-1-6", url: "1-6/", name: "1.6 The Baths", path: "Path 1" },
        { id: "cob-1-7", url: "1-7/", name: "1.7 Theatres, Palaestrae and the Amphitheatre", path: "Path 1" },
        { id: "cob-1-8", url: "1-8/", name: "1.8 Streets, Shops and Tombs", path: "Path 1" },
        { id: "cob-2-1", url: "2-1/", name: "2.1 The Roman Domus", path: "Path 2" },
        { id: "cob-2-2", url: "2-2/", name: "2.2 Early Atrium Houses", path: "Path 2" },
        { id: "cob-2-3", url: "2-3/", name: "2.3 The House of the Faun", path: "Path 2" },
        { id: "cob-2-4", url: "2-4/", name: "2.4 The House of Pansa", path: "Path 2" },
        { id: "cob-2-5", url: "2-5/", name: "2.5 Peristyle Houses", path: "Path 2" },
        { id: "cob-2-6", url: "2-6/", name: "2.6 Family Rooms", path: "Path 2" },
        { id: "cob-2-7", url: "2-7/", name: "2.7 The House of the Vettii", path: "Path 2" },
        { id: "cob-2-8", url: "2-8/", name: "2.8 The House of the Tragic Poet", path: "Path 2" },
        { id: "cob-2-9", url: "2-9/", name: "2.9 The House of Octavius Quartio", path: "Path 2" },
        { id: "cob-2-10", url: "2-10/", name: "2.10 The Villa of the Mysteries", path: "Path 2" },
        { id: "cob-2-11", url: "2-11/", name: "2.11 The Villa of Poppaea, Oplontis", path: "Path 2" },
        { id: "cob-3-1", url: "3-1/", name: "3.1 How Mosaics Were Made", path: "Path 3" },
        { id: "cob-3-2", url: "3-2/", name: "3.2 Floors That Speak", path: "Path 3" },
        { id: "cob-3-3", url: "3-3/", name: "3.3 The Nilotic Mosaic", path: "Path 3" },
        { id: "cob-3-4", url: "3-4/", name: "3.4 The Alexander Mosaic", path: "Path 3" },
        { id: "cob-3-5", url: "3-5/", name: "3.5 People in Mosaic", path: "Path 3" },
        { id: "cob-3-6", url: "3-6/", name: "3.6 Fresco Technique", path: "Path 3" },
        { id: "cob-3-7", url: "3-7/", name: "3.7 The Four Styles", path: "Path 3" },
        { id: "cob-3-8", url: "3-8/", name: "3.8 Myth on the Walls", path: "Path 3" },
        { id: "cob-3-9", url: "3-9/", name: "3.9 Landscapes and Sacred Scenes", path: "Path 3" },
        { id: "cob-3-10", url: "3-10/", name: "3.10 Terentius Neo and his Wife", path: "Path 3" },
        { id: "cob-3-11", url: "3-11/", name: "3.11 The Villa of the Mysteries Frieze", path: "Path 3" }
      ] },
    { id: 'ovid', name: 'Ovid’s Metamorphoses', about: 'Study religious, philosophical and political ideas through the set scenes of Ovid’s Metamorphoses (Books 1–8), using the Ovid booklet pages.',
      site: 'units/y13-id-ovid/', siteName: 'Ovid booklet pages',
      endpage: true,   // has an End of unit page (end/), shown on the teacher page under Analytics
      practice: true,   // model answers and quizzes: adds this topic to "Quiz and model answers" on the teacher page
      paths: { 'Getting started': 'Ideology, Ovid and Augustus', 'Book 1': 'Creation to Syrinx', 'Books 2–3': 'Phaethon to Pentheus', 'Books 4–8': 'Salmacis to Erysichthon', 'Ideologies': 'Pulling it together' },
      booklet: ['Getting started', 'Book 1', 'Books 2–3', 'Books 4–8', 'Ideologies'],
      sets: [{ id: 'o1', name: 'Assignment', assess: 'y13-id-ovid2', mcq: null, sa: [], dnd: null }],
      taskInfo: task91397('Ovid’s Metamorphoses', [
        ['religious', 'Pietas and divine justice', ['i-1', '1-3'], 'Do the gods of the Metamorphoses punish wrongdoing, or simply punish?'],
        ['political', 'Augustan ideology', ['i-2', '0-4'], 'Does Ovid support, question or laugh at what Augustus wanted Romans to believe?'],
        ['political', 'Gender, violence and power', ['i-3', '1-6'], 'What does the poem assume about women’s bodies and men’s power?'],
        ['political', 'Fathers and daughters', ['i-4', '3-6'], 'How does Ovid’s picture of fathers sit beside Augustus’ laws on marriage and children?'],
        ['philosophical', 'Order and nature', ['i-5', '1-1'], 'Is the universe ordered by a god, or does nature make itself?'],
        ['philosophical', 'Hubris and the middle way', ['i-6', '3-4'], 'Is Ovid teaching the golden mean, or admiring those who break it?'],
        ['philosophical', 'The body and identity', ['i-7', '2-6'], 'If the body changes, what is left of the person?'],
        ['political', 'Art and authority', ['i-8', '3-3'], 'Who controls the story: the ruler or the artist?']
      ]),
      // Mini tasks: each booklet page's answers (task 'Page answers', saved under the page id y13-id-ovid-<n>).
      miniNote: 'Most Ovid pages are for reading, with organisers to fill in on paper, in your booklet. The ones with questions to send say Not started until you send them.',
      pages: [
        { id: "y13-id-ovid-0-1", url: "0-1/", name: "0.1 What is an ideology?", path: "Getting started", read: 1 },
        { id: "y13-id-ovid-0-2", url: "0-2/", name: "0.2 Ovid: sources and persona", path: "Getting started", read: 1 },
        { id: "y13-id-ovid-0-3", url: "0-3/", name: "0.3 Ovid's exile", path: "Getting started", read: 1 },
        { id: "y13-id-ovid-0-4", url: "0-4/", name: "0.4 Augustus' Rome", path: "Getting started", read: 1 },
        { id: "y13-id-ovid-0-5", url: "0-5/", name: "0.5 Reading Ovid: three views", path: "Getting started", read: 1 },
        { id: "y13-id-ovid-1-1", url: "1-1/", name: "1.1 Proem & Chaos", path: "Book 1", read: 1 },
        { id: "y13-id-ovid-1-2", url: "1-2/", name: "1.2 Ages of Man", path: "Book 1" },
        { id: "y13-id-ovid-1-3", url: "1-3/", name: "1.3 Lycaon", path: "Book 1", read: 1 },
        { id: "y13-id-ovid-1-4", url: "1-4/", name: "1.4 The Flood", path: "Book 1" },
        { id: "y13-id-ovid-1-5", url: "1-5/", name: "1.5 Apollo & Python", path: "Book 1", read: 1 },
        { id: "y13-id-ovid-1-6", url: "1-6/", name: "1.6 Apollo & Daphne", path: "Book 1", read: 1 },
        { id: "y13-id-ovid-1-7", url: "1-7/", name: "1.7 Jupiter Rapes Io", path: "Book 1", read: 1 },
        { id: "y13-id-ovid-1-8", url: "1-8/", name: "1.8 Syrinx & Pan", path: "Book 1", read: 1 },
        { id: "y13-id-ovid-2-1", url: "2-1/", name: "2.1 Phaethon", path: "Books 2–3", read: 1 },
        { id: "y13-id-ovid-2-2", url: "2-2/", name: "2.2 Callisto", path: "Books 2–3", read: 1 },
        { id: "y13-id-ovid-2-3", url: "2-3/", name: "2.3 Europa", path: "Books 2–3", read: 1 },
        { id: "y13-id-ovid-2-4", url: "2-4/", name: "2.4 Cadmus", path: "Books 2–3", read: 1 },
        { id: "y13-id-ovid-2-5", url: "2-5/", name: "2.5 Actaeon & Semele", path: "Books 2–3", read: 1 },
        { id: "y13-id-ovid-2-6", url: "2-6/", name: "2.6 Tiresias, Narcissus & Echo", path: "Books 2–3", read: 1 },
        { id: "y13-id-ovid-2-7", url: "2-7/", name: "2.7 Pentheus & Bacchus", path: "Books 2–3", read: 1 },
        { id: "y13-id-ovid-3-1", url: "3-1/", name: "3.1 Salmacis & Hermaphroditus", path: "Books 4–8", read: 1 },
        { id: "y13-id-ovid-3-2", url: "3-2/", name: "3.2 Perseus & Medusa", path: "Books 4–8", read: 1 },
        { id: "y13-id-ovid-3-3", url: "3-3/", name: "3.3 Arachne", path: "Books 4–8", read: 1 },
        { id: "y13-id-ovid-3-4", url: "3-4/", name: "3.4 Daedalus & Icarus", path: "Books 4–8", read: 1 },
        { id: "y13-id-ovid-3-5", url: "3-5/", name: "3.5 The Calydonian Boar", path: "Books 4–8", read: 1 },
        { id: "y13-id-ovid-3-6", url: "3-6/", name: "3.6 Erysichthon", path: "Books 4–8", read: 1 },
        { id: "y13-id-ovid-i-1", url: "i-1/", name: "I.1 Pietas and divine justice", path: "Ideologies", read: 1 },
        { id: "y13-id-ovid-i-2", url: "i-2/", name: "I.2 Augustan political ideology", path: "Ideologies", read: 1 },
        { id: "y13-id-ovid-i-3", url: "i-3/", name: "I.3 Gender, violence and power", path: "Ideologies", read: 1 },
        { id: "y13-id-ovid-i-4", url: "i-4/", name: "I.4 Fathers and daughters", path: "Ideologies" },
        { id: "y13-id-ovid-i-5", url: "i-5/", name: "I.5 Order, nature and philosophy", path: "Ideologies", read: 1 },
        { id: "y13-id-ovid-i-6", url: "i-6/", name: "I.6 Hubris and the middle way", path: "Ideologies" },
        { id: "y13-id-ovid-i-7", url: "i-7/", name: "I.7 The body and identity", path: "Ideologies" },
        { id: "y13-id-ovid-i-8", url: "i-8/", name: "I.8 Art and authority", path: "Ideologies", read: 1 },
        { id: "y13-id-ovid-i-9", url: "i-9/", name: "I.9 Heroism and masculinity", path: "Ideologies", read: 1 },
        { id: "y13-id-ovid-i-10", url: "i-10/", name: "I.10 Connecting the ideologies", path: "Ideologies", read: 1 }
      ] },
    { id: 'aristophanes', name: 'Aristophanes', about: 'Study political ideas (democracy, demagogues, war, empire, class and citizenship) through the comedies of Aristophanes, using the Aristophanes booklet pages.',
      site: 'units/y13-id-aristophanes/', siteName: 'Aristophanes booklet pages',
      endpage: true,   // has an End of unit page (end/), shown on the teacher page under Analytics
      practice: true,   // model answers and quizzes: adds this topic to "Quiz and model answers" on the teacher page
      paths: { 'Part 0': 'Approaching Aristophanes', 'Parts 1–2': 'Democracy and demagogues', 'Parts 3–5': 'War, empire and class', 'Parts 6–8 and Synthesis': 'New ideas, utopia, saving the city' },
      booklet: ['Part 0', 'Parts 1–2', 'Parts 3–5', 'Parts 6–8 and Synthesis'],
      sets: [{ id: 'a1', name: 'Assignment', assess: 'y13-id-aristophanes2', mcq: null, sa: [], dnd: null }],
      taskInfo: task91397('the plays of Aristophanes', [
        ['political', 'Radical democracy', ['1-1', '1-3'], 'Does Aristophanes attack democracy, or the way it is working?'],
        ['political', 'Demagoguery', ['2-1', '2-2'], 'Who is to blame for leaders like Kleon: the leaders or the dēmos?'],
        ['political', 'Elitism and oligarchy', ['1-4', '5-1'], 'What was the democracy afraid of, and whose side is Aristophanes on?'],
        ['political', 'Imperialism', ['4-1', '4-2'], 'Does Aristophanes question the empire, or only who profits from it?'],
        ['political', 'Peace and Panhellenism', ['3-1', '3-3'], 'Who wants peace in the plays, and why can’t they get it?'],
        ['political', 'Conservatism', ['6-1', '8-1'], 'Why do the good old days matter so much in Clouds and Frogs?']
      ]),
      // Mini tasks: each booklet page's answers (task 'Page answers', saved under the page id y13-id-aristophanes-<n>).
      miniNote: 'Each Aristophanes booklet page has questions to answer and send to your teacher (the organisers are done in your paper booklet).',
      pages: [
        { id: "y13-id-aristophanes-0-1", url: "0-1/", name: "0.1 Can We Understand an Ancient Comedy?", path: "Part 0" },
        { id: "y13-id-aristophanes-0-2", url: "0-2/", name: "0.2 Festivals, Judges and Audience", path: "Part 0" },
        { id: "y13-id-aristophanes-0-3", url: "0-3/", name: "0.3 The Comic Toolkit", path: "Part 0" },
        { id: "y13-id-aristophanes-0-4", url: "0-4/", name: "0.4 Serious or Joking?", path: "Part 0" },
        { id: "y13-id-aristophanes-0-5", url: "0-5/", name: "0.5 Political Ideologies in Athens", path: "Part 0" },
        { id: "y13-id-aristophanes-1-1", url: "1-1/", name: "1.1 Democracy at Work: the Assembly", path: "Parts 1–2" },
        { id: "y13-id-aristophanes-1-2", url: "1-2/", name: "1.2 The Council and the Dēmos", path: "Parts 1–2" },
        { id: "y13-id-aristophanes-1-3", url: "1-3/", name: "1.3 The Courts", path: "Parts 1–2" },
        { id: "y13-id-aristophanes-1-4", url: "1-4/", name: "1.4 Tyranny and Conspiracy", path: "Parts 1–2" },
        { id: "y13-id-aristophanes-2-1", url: "2-1/", name: "2.1 Demagogues: Kleon", path: "Parts 1–2" },
        { id: "y13-id-aristophanes-2-2", url: "2-2/", name: "2.2 The Sausage-seller", path: "Parts 1–2" },
        { id: "y13-id-aristophanes-2-3", url: "2-3/", name: "2.3 The Faults of Kleon", path: "Parts 1–2" },
        { id: "y13-id-aristophanes-2-4", url: "2-4/", name: "2.4 Free Speech and the Comic Poet", path: "Parts 1–2" },
        { id: "y13-id-aristophanes-3-1", url: "3-1/", name: "3.1 War and Peace: Akharnians", path: "Parts 3–5" },
        { id: "y13-id-aristophanes-3-2", url: "3-2/", name: "3.2 Peace: Pulling Together", path: "Parts 3–5" },
        { id: "y13-id-aristophanes-3-3", url: "3-3/", name: "3.3 Lysistrata: Women Seize the Treasury", path: "Parts 3–5" },
        { id: "y13-id-aristophanes-4-1", url: "4-1/", name: "4.1 Empire and Tribute", path: "Parts 3–5" },
        { id: "y13-id-aristophanes-4-2", url: "4-2/", name: "4.2 Kleon and Diodotus: Empire and Rhetoric", path: "Parts 3–5" },
        { id: "y13-id-aristophanes-5-1", url: "5-1/", name: "5.1 Class: Farmers, Jurors and Snobs", path: "Parts 3–5" },
        { id: "y13-id-aristophanes-6-1", url: "6-1/", name: "6.1 New Ideas: Clouds", path: "Parts 6–8 and Synthesis" },
        { id: "y13-id-aristophanes-7-1", url: "7-1/", name: "7.1 Utopia: Birds", path: "Parts 6–8 and Synthesis" },
        { id: "y13-id-aristophanes-7-2", url: "7-2/", name: "7.2 Who Should Be a Citizen?", path: "Parts 6–8 and Synthesis" },
        { id: "y13-id-aristophanes-8-1", url: "8-1/", name: "8.1 Saving the City: Frogs", path: "Parts 6–8 and Synthesis" },
        { id: "y13-id-aristophanes-8-2", url: "8-2/", name: "8.2 Who Is to Blame? Kleophon and the End", path: "Parts 6–8 and Synthesis" },
        { id: "y13-id-aristophanes-s-1", url: "s-1/", name: "S.1 What Were Aristophanes' Politics?", path: "Parts 6–8 and Synthesis" }
      ] },
    { id: 'plato', name: 'Plato', about: 'Study ideas about knowledge, religion, virtue and justice through Plato’s Euthyphro, Meno and Republic Book 1, using the Plato booklet pages.',
      site: 'units/y13-id-plato/', siteName: 'Plato booklet pages',
      endpage: true,   // has an End of unit page (end/), shown on the teacher page under Analytics
      practice: true,   // model answers and quizzes: adds this topic to "Quiz and model answers" on the teacher page
      paths: { 'Booklet 1': 'Ways of Knowing', 'Booklet 2': 'Euthyphro', 'Booklet 3': 'Meno', 'Booklet 4': 'Republic Book 1' },
      booklet: ['Booklet 1: Ways of Knowing', 'Booklet 2: Euthyphro', 'Booklet 3: Meno', 'Booklet 4: Republic Book 1'],
      sets: [{ id: 'l1', name: 'Assignment', assess: 'y13-id-plato2', mcq: null, sa: [], dnd: null }],
      taskInfo: task91397('Plato’s dialogues', [
        ['religious', 'Holiness and the gods', ['1-2', '1-3'], 'Is something good because the gods love it, or do they love it because it is good?'],
        ['religious', 'Miasma and sacrifice', ['1-4'], 'Is religion a trade with the gods?'],
        ['political', 'Civic justice', ['1-5', '1-1'], 'Why did Athens want courts, and not families, to deal with killing?'],
        ['philosophical', 'Knowledge and belief', ['0-4', '2-5'], 'Is a true belief as good as knowing?'],
        ['philosophical', 'Virtue', ['2-1', '2-3'], 'Can virtue be taught, or bought?'],
        ['philosophical', 'The soul and recollection', ['2-4'], 'What changes if learning is really remembering?'],
        ['political', 'Might is right', ['3-4'], 'Is justice just the advantage of the stronger?'],
        ['philosophical', 'Justice in the soul', ['3-5'], 'If you could get away with anything, would you still be just?']
      ]),
      // Mini tasks: each booklet page's answers (task 'Page answers', saved under the page id y13-id-plato-<n>).
      miniNote: 'Each Plato booklet page has questions to answer and send to your teacher (the organisers are done in your paper booklet).',
      pages: [
        { id: "y13-id-plato-0-1", url: "0-1/", name: "0.1 Masks: Whose Knowledge?", path: "Booklet 1" },
        { id: "y13-id-plato-0-2", url: "0-2/", name: "0.2 Socrates: The Gadfly of Athens", path: "Booklet 1" },
        { id: "y13-id-plato-0-3", url: "0-3/", name: "0.3 Arguments: Proof or Bar Fight?", path: "Booklet 1" },
        { id: "y13-id-plato-0-4", url: "0-4/", name: "0.4 Out of the Cave: Belief and Knowledge", path: "Booklet 1" },
        { id: "y13-id-plato-0-5", url: "0-5/", name: "0.5 Reason versus Persuasion", path: "Booklet 1" },
        { id: "y13-id-plato-1-1", url: "1-1/", name: "1.1 The Man in the Ditch", path: "Booklet 2" },
        { id: "y13-id-plato-1-2", url: "1-2/", name: "1.2 Robes, Giants and Robots", path: "Booklet 2" },
        { id: "y13-id-plato-1-3", url: "1-3/", name: "1.3 Euthyphro’s Dilemma", path: "Booklet 2" },
        { id: "y13-id-plato-1-4", url: "1-4/", name: "1.4 Miasma and the Divine Service Industry", path: "Booklet 2" },
        { id: "y13-id-plato-1-5", url: "1-5/", name: "1.5 Orestes, the Courts and the Cave", path: "Booklet 2" },
        { id: "y13-id-plato-2-1", url: "2-1/", name: "2.1 Can You Teach Success?", path: "Booklet 3" },
        { id: "y13-id-plato-2-2", url: "2-2/", name: "2.2 Know-It-All, Know-Nothing", path: "Booklet 3" },
        { id: "y13-id-plato-2-3", url: "2-3/", name: "2.3 A Swarm of Bees", path: "Booklet 3" },
        { id: "y13-id-plato-2-4", url: "2-4/", name: "2.4 The Stingray and the Slave Boy", path: "Booklet 3" },
        { id: "y13-id-plato-2-5", url: "2-5/", name: "2.5 True Belief and Lucky Generals", path: "Booklet 3" },
        { id: "y13-id-plato-3-1", url: "3-1/", name: "3.1 Going Down to the Piraeus", path: "Booklet 4" },
        { id: "y13-id-plato-3-2", url: "3-2/", name: "3.2 Cephalus: Paying Your Debts", path: "Booklet 4" },
        { id: "y13-id-plato-3-3", url: "3-3/", name: "3.3 Polemarchus: Friends and Enemies", path: "Booklet 4" },
        { id: "y13-id-plato-3-4", url: "3-4/", name: "3.4 Thrasymachus: The Beast Unleashed", path: "Booklet 4" },
        { id: "y13-id-plato-3-5", url: "3-5/", name: "3.5 The Ring of Gyges", path: "Booklet 4" }
      ] },
    { id: 'greece', name: 'Ancient Greece', about: 'Trace political, religious and philosophical ideas from Mycenae to the fall of Athens in 404: Homer, the polis, tyrants, Sparta, Athenian democracy, the Persian Wars and the Athenian empire, using the Ancient Greece booklet pages.',
      site: 'units/y13-id-greece/', siteName: 'Ancient Greece booklet pages',
      endpage: true,   // has an End of unit page (end/), shown on the teacher page under Analytics
      practice: true,   // model answers and quizzes: adds this topic to "Quiz and model answers" on the teacher page
      paths: { 'Booklet 1': "Mycenae", 'Booklet 2': "The World of Homer", 'Booklet 3': "The Rise of the Polis", 'Booklet 4': "Tyranny", 'Booklet 5': "Sparta", 'Booklet 6': "Archaic Athens", 'Booklet 7': "Greece and Persia", 'Booklet 8': "The Athenian Empire and the Peloponnesian War" },
      booklet: ["Booklet 1: Mycenae", "Booklet 2: The World of Homer", "Booklet 3: The Rise of the Polis", "Booklet 4: Tyranny", "Booklet 5: Sparta", "Booklet 6: Archaic Athens", "Booklet 7: Greece and Persia", "Booklet 8: The Athenian Empire and the Peloponnesian War"],
      sets: [{ id: 'l1', name: 'Assignment', assess: 'y13-id-greece2', mcq: null, sa: [], dnd: null }],
      taskInfo: task91397('ancient Greece', [
        ['political', 'Palace kingship', ['1-5', '1-3'], 'What gave a wanax the right to rule?'],
        ['political', 'The heroic code', ['2-6'], 'What did Homer’s heroes live for, and who was left out?'],
        ['political', 'The polis and the citizen', ['3-2', '3-4'], 'Was the polis a place or an idea?'],
        ['religious', 'Religion and the city', ['3-5', '3-7'], 'Was religion still tied to rulers in the polis?'],
        ['political', 'Tyranny', ['4-1', '4-7'], 'Was tyranny good for the Greek polis?'],
        ['political', 'The Spartan system', ['5-4', '5-6'], 'Who really ran Sparta, and what did it expect of its people?'],
        ['political', 'Athenian democracy', ['6-4', '6-7'], 'Did Cleisthenes invent democracy, or just win a fight?'],
        ['political', 'Empire', ['8-2', '8-6'], 'How did Athenians justify ruling other Greeks?']
      ]),
      // Mini tasks: each booklet page's answers (task 'Page answers', saved under the page id y13-id-greece-<n>).
      miniNote: 'Each Ancient Greece booklet page has questions to answer and send to your teacher (the tables and organisers are done in your paper booklet).',
      pages: [
        { id: "y13-id-greece-1-1", url: "1-1/", name: "1.1 Before Mycenae: Minoan Crete", path: "Booklet 1" },
        { id: "y13-id-greece-1-2", url: "1-2/", name: "1.2 Linear B and the Mythical Palaces", path: "Booklet 1" },
        { id: "y13-id-greece-1-3", url: "1-3/", name: "1.3 The Citadel of Mycenae", path: "Booklet 1" },
        { id: "y13-id-greece-1-4", url: "1-4/", name: "1.4 Stupid Pots and Trade", path: "Booklet 1" },
        { id: "y13-id-greece-1-5", url: "1-5/", name: "1.5 The Wanax and the Palace Economy", path: "Booklet 1" },
        { id: "y13-id-greece-1-6", url: "1-6/", name: "1.6 The Fall of Mycenae", path: "Booklet 1" },
        { id: "y13-id-greece-1-7", url: "1-7/", name: "1.7 After the Fall and Review", path: "Booklet 1" },
        { id: "y13-id-greece-2-1", url: "2-1/", name: "2.1 The Homeric Question", path: "Booklet 2" },
        { id: "y13-id-greece-2-2", url: "2-2/", name: "2.2 Dating Homer", path: "Booklet 2" },
        { id: "y13-id-greece-2-3", url: "2-3/", name: "2.3 Worlds of Odysseus: the Scholars", path: "Booklet 2" },
        { id: "y13-id-greece-2-4", url: "2-4/", name: "2.4 Oral Poetry: Wolf and Parry", path: "Booklet 2" },
        { id: "y13-id-greece-2-5", url: "2-5/", name: "2.5 Chariots, Bronze and Iron", path: "Booklet 2" },
        { id: "y13-id-greece-2-6", url: "2-6/", name: "2.6 Kings, Councils and the Heroic Code", path: "Booklet 2" },
        { id: "y13-id-greece-2-7", url: "2-7/", name: "2.7 Colonisation, Values and Review", path: "Booklet 2" },
        { id: "y13-id-greece-3-1", url: "3-1/", name: "3.1 From the Dark Ages to the Polis", path: "Booklet 3" },
        { id: "y13-id-greece-3-2", url: "3-2/", name: "3.2 What Was a Polis?", path: "Booklet 3" },
        { id: "y13-id-greece-3-3", url: "3-3/", name: "3.3 The Family Farm and the Citizen", path: "Booklet 3" },
        { id: "y13-id-greece-3-4", url: "3-4/", name: "3.4 Politics and the Hoplite", path: "Booklet 3" },
        { id: "y13-id-greece-3-5", url: "3-5/", name: "3.5 Migration and the Apoikia", path: "Booklet 3" },
        { id: "y13-id-greece-3-6", url: "3-6/", name: "3.6 Corinth and Athens: From Kings to the Few", path: "Booklet 3" },
        { id: "y13-id-greece-3-7", url: "3-7/", name: "3.7 Review: The Ideologies of the Polis", path: "Booklet 3" },
        { id: "y13-id-greece-4-1", url: "4-1/", name: "4.1 What Was a Tyrant?", path: "Booklet 4" },
        { id: "y13-id-greece-4-2", url: "4-2/", name: "4.2 Pheidon and the Hoplites", path: "Booklet 4" },
        { id: "y13-id-greece-4-3", url: "4-3/", name: "4.3 Corinth: Cypselus and Periander", path: "Booklet 4" },
        { id: "y13-id-greece-4-4", url: "4-4/", name: "4.4 Sicyon and Megara", path: "Booklet 4" },
        { id: "y13-id-greece-4-5", url: "4-5/", name: "4.5 Cylon, Lawgivers and Pittacus", path: "Booklet 4" },
        { id: "y13-id-greece-4-6", url: "4-6/", name: "4.6 Ionian Tyrants: Thrasybulus and Polycrates", path: "Booklet 4" },
        { id: "y13-id-greece-4-7", url: "4-7/", name: "4.7 Features, Aftermath and Review", path: "Booklet 4" },
        { id: "y13-id-greece-5-1", url: "5-1/", name: "5.1 Early Sparta and Messenia", path: "Booklet 5" },
        { id: "y13-id-greece-5-2", url: "5-2/", name: "5.2 The Charter Myth", path: "Booklet 5" },
        { id: "y13-id-greece-5-3", url: "5-3/", name: "5.3 Lycurgus and the Great Rhetra", path: "Booklet 5" },
        { id: "y13-id-greece-5-4", url: "5-4/", name: "5.4 Kings, Council, Ephors and Assembly", path: "Booklet 5" },
        { id: "y13-id-greece-5-5", url: "5-5/", name: "5.5 Spartiates, Perioikoi and Helots", path: "Booklet 5" },
        { id: "y13-id-greece-5-6", url: "5-6/", name: "5.6 The Agoge and Spartan Women", path: "Booklet 5" },
        { id: "y13-id-greece-5-7", url: "5-7/", name: "5.7 Marriage, Manpower and Review", path: "Booklet 5" },
        { id: "y13-id-greece-6-1", url: "6-1/", name: "6.1 Athens in Crisis", path: "Booklet 6" },
        { id: "y13-id-greece-6-2", url: "6-2/", name: "6.2 Solon Says No to Tyranny", path: "Booklet 6" },
        { id: "y13-id-greece-6-3", url: "6-3/", name: "6.3 Money, Debts and the Seisachtheia", path: "Booklet 6" },
        { id: "y13-id-greece-6-4", url: "6-4/", name: "6.4 Classes, Councils and Laws", path: "Booklet 6" },
        { id: "y13-id-greece-6-5", url: "6-5/", name: "6.5 Peisistratus: Three Tries at Tyranny", path: "Booklet 6" },
        { id: "y13-id-greece-6-6", url: "6-6/", name: "6.6 The Tyrannicides and the Fall of the Tyrants", path: "Booklet 6" },
        { id: "y13-id-greece-6-7", url: "6-7/", name: "6.7 Cleisthenes and Review", path: "Booklet 6" },
        { id: "y13-id-greece-7-1", url: "7-1/", name: "7.1 Herodotus and the Persian Empire", path: "Booklet 7" },
        { id: "y13-id-greece-7-2", url: "7-2/", name: "7.2 Darius, Athens and Earth and Water", path: "Booklet 7" },
        { id: "y13-id-greece-7-3", url: "7-3/", name: "7.3 The Ionian Revolt", path: "Booklet 7" },
        { id: "y13-id-greece-7-4", url: "7-4/", name: "7.4 Marathon, 490", path: "Booklet 7" },
        { id: "y13-id-greece-7-5", url: "7-5/", name: "7.5 Xerxes Prepares", path: "Booklet 7" },
        { id: "y13-id-greece-7-6", url: "7-6/", name: "7.6 Thermopylae and Salamis", path: "Booklet 7" },
        { id: "y13-id-greece-7-7", url: "7-7/", name: "7.7 Plataea, Mycale and Review", path: "Booklet 7" },
        { id: "y13-id-greece-8-1", url: "8-1/", name: "8.1 After the Persians", path: "Booklet 8" },
        { id: "y13-id-greece-8-2", url: "8-2/", name: "8.2 From League to Empire", path: "Booklet 8" },
        { id: "y13-id-greece-8-3", url: "8-3/", name: "8.3 The Road to War", path: "Booklet 8" },
        { id: "y13-id-greece-8-4", url: "8-4/", name: "8.4 Thucydides and the Two Characters", path: "Booklet 8" },
        { id: "y13-id-greece-8-5", url: "8-5/", name: "8.5 Pericles’ War, Plague and Pylos", path: "Booklet 8" },
        { id: "y13-id-greece-8-6", url: "8-6/", name: "8.6 Alcibiades, Melos and Sicily", path: "Booklet 8" },
        { id: "y13-id-greece-8-7", url: "8-7/", name: "8.7 The Fall of Athens and Review", path: "Booklet 8" }
      ] }
  ]
});
}
