/* Ideologies (Year 13): a unit with topic options. PLACEHOLDER tasks.
   The unit's own booklet and sets are the SHARED part everyone does.
   options are the topics: a student chooses one (saved on the server; the teacher can change it on the teacher page).
   Each option has two tabs for the student: Content (its site, embedded, with a thick description box on each page)
   and Assessment (which of those mini tasks they have done, marks, and their assignment Doc).
   pages = the mini tasks: page id as saved in the Sheet, url inside the site, name, path.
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
      paths: { 'Path 1': 'Chronological and technical', 'Path 2': 'The Life of Greek Vases', 'Path 3': 'Reading Greek Vases' },
      booklet: ['Path 1: Chronology and technique', 'Path 2: The life of Greek vases', 'Path 3: Reading Greek vases', 'Depth study: The François Vase'],
      sets: [{ id: 'p1', name: 'Assignment', assess: 'y13-id-pots', mcq: null, sa: [], dnd: null }],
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
      site: 'crusty-old-buildings/', siteName: 'Crusty Old Buildings',
      paths: { 'Path 1': 'Public Architecture', 'Path 2': 'Private Architecture', 'Path 3': 'Art Works' },
      booklet: ['Path 1: Public architecture', 'Path 2: Private architecture', 'Path 3: Art works'],
      sets: [{ id: 'm1', name: 'Assignment', assess: 'y13-id-pompeii', mcq: null, sa: [], dnd: null }],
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
      ] }
  ]
});
