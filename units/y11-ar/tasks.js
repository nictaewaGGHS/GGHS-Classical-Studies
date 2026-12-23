/* Apollonius' Argonautika (Year 11, Myth): this unit's task list. Same pattern as units/y11-cm/tasks.js.
   This is the exam unit, so there is no assessment Doc: the Assessment tab shows the exam card instead.
   The unit's folder holds:
     pages.txt     both booklets (0 Background, Books 1 and 2 in Booklet 1, Books 3 and 4 in Booklet 2), section by section
     index.html, 0/, 1-1/ to 4-5/   the booklet pages, built from pages.txt by tools/unit-pages/build.py.
                   The year page shows them in the unit's Coursework tab.
     content.html  unit page address: forwards to the booklet pages.
     img/          the booklets' organisers, cropped from the v2 Slides booklets
     tasks.js      this file: booklet sections (tracker nodes) and the exam. */
courseUnit('y11-ar', {
  booklet: ['0 Background', '1.1 Proem', '1.2 Departure and pathos', '1.3 Departure: preparations', '1.4 Lemnos', '1.5 Kyzikos', '1.6 Hylas', '2.1 The Bebrycians', '2.2 Phineus', '2.3 Death of Idmon', '2.4 Sons of Phrixus', '3.1 Hera and Aphrodite', '3.2 Eros and Medea', '3.3 Aietes\' reception', '3.4 Jason and Medea', '3.5 Medea\'s anguish', '3.6 Meeting', '4.1 Medea flees', '4.2 Escape and murder', '4.3 Wrath of Zeus and purification', '4.4 Alkinoos negotiates', '4.5 Last adventures'],
  // The booklets as web pages: one page per booklet section, in the same order as the tracker nodes above.
  site: 'units/y11-ar/', siteName: 'Argonautika: booklet pages',
  practice: true,   // model answers and quizzes: adds "Quiz and model answers" on the teacher page
  examRoom: { id: 'y11-ar', std: 'AS 91200' },   // its external exam practice (exam-room/data.js)
  endpage: true,   // the unit has an End of unit page (end/), shown on the teacher page under Analytics
  pages: [
    { id: 'y11-ar-0', url: '0/', name: '0 Background' },
    { id: 'y11-ar-1-1', url: '1-1/', name: '1.1 Proem' },
    { id: 'y11-ar-1-2', url: '1-2/', name: '1.2 Departure and pathos' },
    { id: 'y11-ar-1-3', url: '1-3/', name: '1.3 Departure: preparations' },
    { id: 'y11-ar-1-4', url: '1-4/', name: '1.4 Lemnos' },
    { id: 'y11-ar-1-5', url: '1-5/', name: '1.5 Kyzikos' },
    { id: 'y11-ar-1-6', url: '1-6/', name: '1.6 Hylas' },
    { id: 'y11-ar-2-1', url: '2-1/', name: '2.1 The Bebrycians' },
    { id: 'y11-ar-2-2', url: '2-2/', name: '2.2 Phineus' },
    { id: 'y11-ar-2-3', url: '2-3/', name: '2.3 Death of Idmon' },
    { id: 'y11-ar-2-4', url: '2-4/', name: '2.4 Sons of Phrixus' },
    { id: 'y11-ar-3-1', url: '3-1/', name: '3.1 Hera and Aphrodite' },
    { id: 'y11-ar-3-2', url: '3-2/', name: '3.2 Eros and Medea' },
    { id: 'y11-ar-3-3', url: '3-3/', name: '3.3 Aietes\' reception' },
    { id: 'y11-ar-3-4', url: '3-4/', name: '3.4 Jason and Medea' },
    { id: 'y11-ar-3-5', url: '3-5/', name: '3.5 Medea\'s anguish' },
    { id: 'y11-ar-3-6', url: '3-6/', name: '3.6 Meeting' },
    { id: 'y11-ar-4-1', url: '4-1/', name: '4.1 Medea flees' },
    { id: 'y11-ar-4-2', url: '4-2/', name: '4.2 Escape and murder' },
    { id: 'y11-ar-4-3', url: '4-3/', name: '4.3 Wrath of Zeus and purification' },
    { id: 'y11-ar-4-4', url: '4-4/', name: '4.4 Alkinoos negotiates' },
    { id: 'y11-ar-4-5', url: '4-5/', name: '4.5 Last adventures' }
  ],
  // Exam unit: no assessment Doc. The short questions live in the booklet pages (Coursework).
  examInfo: {
    themes: ['Leadership and/or heroism', 'Social and cultural traditions', 'Religious beliefs', 'Social relationships and/or the role of the individual'],
    papers: [
      { name: 'Paper A', qs: ['In what ways did a hero exemplify the expectations of a classical society?', 'Explain the significance of a custom in a classical text.', 'In what ways was the role of an individual challenged by others?', 'How has the portrayal of a classical hero influenced a later culture?'] },
      { name: 'Paper B', qs: ['Explain how classical values were demonstrated by a hero.', "In what ways was a relationship harmful to a character's goals?", 'Explain how a cultural tradition created conflict between characters.', 'Explain how the ideas and values demonstrated in a classical literary text have influenced a later culture.'] },
      { name: 'Paper C', qs: ['Explain how one or more characters behaved or did not behave according to the expectations of a classical society.', 'In what ways were classical values challenged in a relationship?', 'Explain how an important tradition was demonstrated in a classical text.', "How did a character's actions reinforce or undermine their leadership role?"] },
      { name: 'Paper D', qs: ['Explain how a sense of justice motivated a leader.', 'Explain how the social and/or cultural expectations of a classical society were demonstrated by one or more characters.', 'Explain how religious beliefs were demonstrated by a character.', 'Explain how a relationship was advantageous to a character.'] },
      { name: 'Paper E', qs: ["Explain how a leader's key decisions demonstrated qualities valued by classical society.", "Explain how a character's beliefs led to conflict.", "Explain how a key theme was developed through a character's interactions with other characters.", "Explain how a character's goal was helped and/or hindered by a relationship(s) with one or more other characters."] }
    ]
  },
  sets: [
    { id: 's1', name: 'Argonautika exam', about: 'External exam: one question on the ideas and values in the Argonautika (both booklets).', assess: null, mcq: null, sa: [], dnd: null }
  ]
});
