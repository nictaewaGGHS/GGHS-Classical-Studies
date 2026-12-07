/* GGHS Classical Studies: all three courses (Year 11, 12, 13).
   Every page (year pages, My work, teacher page) reads this file.
   Content is PLACEHOLDER for now: replace the questions, booklet sections and overview text unit by unit.

   Each unit:
     id       short id, used in the Sheet (never change it once students have used it)
     name     tab name
     group    the bigger topic it sits in (shown on the course overview)
     booklet  the paper booklet's sections, in order: these are the nodes the tracker moves along
     assess   the assessment Doc id in server/Code.gs ASSESS, or null (for example an exam unit)
     mcq      sample multiple choice: { set, qs: [{ q, o: [options], a: index of right option }] }
     sa       short answers: [{ task, q }]
     dnd      drag and drop, match terms to meanings: { set, pairs: [[term, meaning], ...] }
*/
(() => {
  const sections = n => Array.from({ length: n }, (_, i) => 'Section ' + (i + 1));
  const mcq = name => ({ set: 'Retrieval set 1', qs: [
    { q: `Sample question 1 for ${name}. Which option is right?`, o: ['Option A (right)', 'Option B', 'Option C', 'Option D'], a: 0 },
    { q: `Sample question 2 for ${name}. Which option is right?`, o: ['Option A', 'Option B (right)', 'Option C', 'Option D'], a: 1 },
    { q: `Sample question 3 for ${name}. Which option is right?`, o: ['Option A', 'Option B', 'Option C (right)', 'Option D'], a: 2 }
  ] });
  const sa = name => [{ task: 'Short answer 1', q: `Sample short answer for ${name}: explain one key idea from this unit in two or three sentences.` }];
  const dnd = () => ({ set: 'Drag and drop 1', pairs: [
    ['Term 1', 'Meaning of term 1'], ['Term 2', 'Meaning of term 2'], ['Term 3', 'Meaning of term 3'], ['Term 4', 'Meaning of term 4']
  ] });
  const unit = (id, name, group, extra) => Object.assign({ id, name, group, booklet: sections(5), assess: id, mcq: mcq(name), sa: sa(name), dnd: dnd() }, extra || {});

  window.COURSES = {
    y11: {
      id: 'y11', year: 'Year 11', title: 'Year 11 Classical Studies', folder: 'y11',
      overview: 'Placeholder overview. This year we look at how people lived in Rome and Sparta, what the Romans believed, and the great myths of the Greeks.',
      units: [
        unit('y11-rs', 'Roman Society', 'Social Life'),
        unit('y11-ss', 'Spartan Society', 'Social Life'),
        unit('y11-rr', 'Roman Religion', 'Beliefs', { mcq: { set: 'Retrieval set 1', qs: [
          { q: 'Who was the king of the Roman gods?', o: ['Mars', 'Jupiter', 'Neptune', 'Vulcan'], a: 1 },
          { q: 'What was the pax deorum?', o: ['A Roman festival', 'A peace treaty with Carthage', 'The peace (good relationship) between Rome and the gods', 'A temple in the Forum'], a: 2 },
          { q: 'Which goddess did the Vestal Virgins serve?', o: ['Vesta', 'Venus', 'Juno', 'Minerva'], a: 0 },
          { q: 'What was a lararium?', o: ['A public bath', 'A household shrine', 'A priest’s robe', 'A chariot race'], a: 1 }
        ] }, sa: [{ task: 'Short answer 1', q: 'Explain why keeping the pax deorum mattered to ordinary Romans.' }] }),
        unit('y11-cm', 'Creation Myth', 'Beliefs'),
        unit('y11-ar', 'Argonautika', 'Myth', { assess: null, exam: true }),
        unit('y11-gm', 'Gender and Myth', 'Myth', { mcq: { set: 'Retrieval set 1', qs: [
          { q: 'In Hesiod, who is the first woman?', o: ['Helen', 'Pandora', 'Penelope', 'Medea'], a: 1 },
          { q: 'Which goddess was born from the head of Zeus?', o: ['Hera', 'Aphrodite', 'Athena', 'Artemis'], a: 2 },
          { q: 'Who is Penelope’s husband?', o: ['Agamemnon', 'Achilles', 'Odysseus', 'Menelaus'], a: 2 },
          { q: 'Which archaic poet wrote the Theogony?', o: ['Homer', 'Hesiod', 'Sappho', 'Pindar'], a: 1 }
        ] }, sa: [{ task: 'Short answer 1', q: 'Describe one way Pandora is presented in Hesiod.' }] })
      ]
    },
    y12: {
      id: 'y12', year: 'Year 12', title: 'Year 12 Classical Studies', folder: 'y12',
      overview: 'Placeholder overview. This year we study Greek belief systems, Homeric epic and the fall of the Roman Republic.',
      units: [
        unit('y12-gr', 'Greek Religion', 'Belief Systems'),
        unit('y12-dv', 'Deviance', 'Belief Systems'),
        unit('y12-il', 'Iliad vs Troy', 'Homeric Epic'),
        unit('y12-dr', 'Death of the Roman Republic', 'Death of the Roman Republic')
      ]
    },
    y13: {
      id: 'y13', year: 'Year 13', title: 'Year 13 Classical Studies', folder: 'y13',
      overview: 'Placeholder overview. This year we follow the Odyssey through time, look at ancient ideologies, and study Alexander the Great.',
      units: [
        unit('y13-ot', 'Odyssey through Time', 'Odyssey through Time'),
        unit('y13-id', 'Ideologies', 'Ideologies'),
        unit('y13-al', 'Alexander the Great', 'Alexander the Great')
      ]
    }
  };
})();
