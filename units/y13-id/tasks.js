/* Ideologies (Year 13): a unit with topic options. PLACEHOLDER tasks.
   The unit's own booklet and sets are the SHARED part everyone does.
   options are the topics: a student chooses one (saved on the server; the teacher can change it on the teacher page).
   Each option has its own site (opened from the topic tab), booklet (its own tracker on the teacher page) and sets.
   Option task names and set names must be different from the shared ones and from each other.
   assess ids need a matching entry in ASSESS in server/Code.gs. */
courseUnit('y13-id', {
  booklet: ['1 What is an ideology?', '2 Reading sources for ideas', '3 Choosing your topic'],
  sets: [
    { id: 's1', name: 'Shared', about: 'Everyone does this part, whichever topic they choose.',
      assess: 'y13-id',
      mcq: { set: 'Shared: Ideologies', qs: [
        { q: 'Sample shared question 1. Which option is right?', o: ['Option A (right)', 'Option B', 'Option C', 'Option D'], a: 0 },
        { q: 'Sample shared question 2. Which option is right?', o: ['Option A', 'Option B (right)', 'Option C', 'Option D'], a: 1 }
      ] },
      sa: [{ task: 'Shared Q1', q: 'Sample shared short answer: what is an ideology? Explain in two or three sentences.' }],
      dnd: { set: 'Shared: Drag and drop', pairs: [['Ideology', 'A set of shared beliefs and values'], ['Source', 'Evidence from the ancient world'], ['Interpretation', 'What a modern writer says the evidence means']] } }
  ],
  options: [
    { id: 'pots', name: 'Greek vase painting', about: 'Study ideas and values through painted Greek pots, using the Stupid Pots site.',
      site: 'stupid-pots/', siteName: 'Stupid Pots',
      booklet: ['Path 1: Chronology and technique', 'Path 2: The life of Greek vases', 'Path 3: Reading Greek vases', 'Depth study: The François Vase'],
      sets: [
        { id: 'p1', name: 'Pots set 1', about: 'Placeholder tasks for the vase painting topic.',
          assess: 'y13-id-pots',
          mcq: { set: 'Pots: Retrieval 1', qs: [
            { q: 'Which technique paints figures in black on the orange clay?', o: ['Red-figure', 'Black-figure', 'White-ground', 'Fresco'], a: 1 },
            { q: 'Sample pots question 2. Which option is right?', o: ['Option A', 'Option B', 'Option C (right)', 'Option D'], a: 2 }
          ] },
          sa: [{ task: 'Pots Q1', q: 'Sample short answer for the pots topic: choose one vase and explain one idea or value it shows.' }],
          dnd: { set: 'Pots: Drag and drop', pairs: [['Amphora', 'A two-handled jar for storing wine or oil'], ['Kylix', 'A wide, shallow drinking cup'], ['Krater', 'A large bowl for mixing wine with water']] } }
      ] },
    { id: 'pompeii', name: 'Pompeii', about: 'Study ideas and values through the buildings and art of Pompeii, using the Crusty Old Buildings site.',
      site: 'crusty-old-buildings/', siteName: 'Crusty Old Buildings',
      booklet: ['Path 1: Public architecture', 'Path 2: Private architecture', 'Path 3: Art works'],
      sets: [
        { id: 'm1', name: 'Pompeii set 1', about: 'Placeholder tasks for the Pompeii topic.',
          assess: 'y13-id-pompeii',
          mcq: { set: 'Pompeii: Retrieval 1', qs: [
            { q: 'In what year did Vesuvius bury Pompeii?', o: ['AD 9', 'AD 79', 'AD 179', '44 BC'], a: 1 },
            { q: 'Sample Pompeii question 2. Which option is right?', o: ['Option A', 'Option B', 'Option C (right)', 'Option D'], a: 2 }
          ] },
          sa: [{ task: 'Pompeii Q1', q: 'Sample short answer for the Pompeii topic: choose one house and explain how it showed its owner’s status.' }],
          dnd: { set: 'Pompeii: Drag and drop', pairs: [['Atrium', 'The main hall at the front of a house'], ['Peristyle', 'A garden surrounded by columns'], ['Forum', 'The main public square of the town']] } }
      ] }
  ]
});
