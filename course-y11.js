/* Year 11 Classical Studies: sample course (placeholders) */
window.COURSE = {
  id: 'y11',
  year: 'Year 11',
  title: 'Year 11 Classical Studies',
  units: [
    {
      id: 'y11-rr', name: 'Roman Religion',
      mcq: { set: 'Retrieval set 1', qs: [
        { q: 'Who was the king of the Roman gods?', o: ['Mars', 'Jupiter', 'Neptune', 'Vulcan'], a: 1 },
        { q: 'What was the pax deorum?', o: ['A Roman festival', 'A peace treaty with Carthage', 'The peace (good relationship) between Rome and the gods', 'A temple in the Forum'], a: 2 },
        { q: 'Which goddess did the Vestal Virgins serve?', o: ['Vesta', 'Venus', 'Juno', 'Minerva'], a: 0 },
        { q: 'What was a lararium?', o: ['A public bath', 'A household shrine', 'A priest’s robe', 'A chariot race'], a: 1 }
      ] },
      sa: [ { task: 'Short answer 1', q: 'Explain why keeping the pax deorum mattered to ordinary Romans.' } ],
      assess: 'y11-rr'
    },
    {
      id: 'y11-gm', name: 'Gender and Myth',
      mcq: { set: 'Retrieval set 1', qs: [
        { q: 'In Hesiod, who is the first woman?', o: ['Helen', 'Pandora', 'Penelope', 'Medea'], a: 1 },
        { q: 'Which goddess was born from the head of Zeus?', o: ['Hera', 'Aphrodite', 'Athena', 'Artemis'], a: 2 },
        { q: 'Who is Penelope’s husband?', o: ['Agamemnon', 'Achilles', 'Odysseus', 'Menelaus'], a: 2 },
        { q: 'Which archaic poet wrote the Theogony?', o: ['Homer', 'Hesiod', 'Sappho', 'Pindar'], a: 1 }
      ] },
      sa: [ { task: 'Short answer 1', q: 'Describe one way Pandora is presented in Hesiod.' } ],
      assess: 'y11-gm'
    }
  ]
};
