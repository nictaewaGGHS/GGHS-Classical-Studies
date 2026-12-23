/* badge-game · Greek Religion (Year 12): "The Goat Who Lived". The shared part is units/badge-game.js (read its notes first).
   You are a goat in the queue for the altar. d = how many animals join (+) or leave (-) the queue in front of you. When nobody is left in
   front you are at the knife, and something stupid saves you (ESCAPES, in order). A page's self-check lets you give a god a present
   (do ut des), and the god gives something back. Erigone and Persephone are never joked about. */
(window.badgeGame || (s => (window.BADGE_STORIES = window.BADGE_STORIES || []).push(s)))((() => {
  const ESCAPES = [
    'You’re next. The priest lifts the knife. His cousin runs in shouting that the baby’s come, and hugs him. Now he’s polluted, and he can’t work for three days.',
    'You’re next again. The priest lifts the knife, and you’re sick on his feet. Nobody wants to give a god that. You go to the back.',
    'You’re next. The knife comes down, hits the altar and snaps in half. Everybody looks at the sky. You look at the sky too. You’re very pious.',
    'You’re next. You and the priest know each other quite well by now. “Oh, not you,” he says. “I’ll do it after lunch.” He has a very long lunch.',
    'You’re next. You lie down and play dead. The priest says he can’t kill a dead goat, because it’s cheating.'
  ];
  return {
    unit: 'y12-gr', n: 11, points: 'hoofprints', name: 'The Goat Who Lived', unitName: 'Greek Religion', yearName: 'Year 12 · Belief Systems',
    lead: 'You’re a goat. You’re in a queue outside a temple. You thought the queue was for food, and in a way it is. Every page you send gets you further from the knife. Usually.',
    ranks: [
      ['Lunch', 'You’ve been given a lovely wreath. You haven’t asked why.'],
      ['Goat with Questions', 'Nobody ever comes back from the front of the queue.'],
      ['Goat at the Back', 'You let everyone go first. They say you have beautiful manners.'],
      ['Sacred Goat', 'You ate the god’s cake, so now you’re partly the god’s.'],
      ['Goat with an Epithet', 'You’re Goat of the Gate. It’s where you got stuck.'],
      ['Assistant to the Priest', 'You hold the towel. You’ve eaten the towel.'],
      ['Local Heroine', 'You usually have to be dead for this. Nobody has checked.'],
      ['The Goat Who Lived', 'There’s a festival. There’s a statue. There’s a queue, and you’re not in it.']
    ],
    start: () => ({ q: 3, near: 0, gifts: 0, last: '' }),
    step(st, S, p, o, r) {
      st.q = Math.min(5, st.q + r.d - 1 - st.n % 2); st.last = '';   // the queue also shuffles forward by itself: by two, then by one
      if (st.q <= 0) { st.last = ESCAPES[Math.min(st.near, ESCAPES.length - 1)]; st.near++; st.q = 3; }
      if (p.x != null) st.gifts++; st.c = p.c;
    },
    said: (S, p, o, r, st) => (st.last ? st.last + ' ' : '') + (st.q === 1 ? 'The queue shuffles forward. There’s one animal in front of you.' : `The queue shuffles forward. There are ${st.q} animals in front of you.`),
    extra: { name: 'Do ut des', locked: 'Do ut des: I give so that you might give. Tick the self-check on your pages and you can give a god something.', label: S => `Give ${S.god} a present`, text: S => S.x },
    stages: [
      { at: 1, god: 'Zeus', look: '0', t: 'The queue', q: 'It’s a nice morning and you’re wearing flowers. A cow comes past, going the other way, very fast. What do you do?',
        o: [{ t: 'Ask her what’s at the front', r: [{ d: 1, s: '“A party!” she shouts over her shoulder. She doesn’t stop. A pig hears the word “party” and pushes in ahead of you.' }] },
          { t: 'Eat your flowers', r: [{ d: 1, s: 'They’re delicious. A man comes to put new ones on you and has to find some first. A sheep takes your place.' }, { d: -1, s: 'They’re delicious. “This one’s eager!” says a man, and moves you up.' }] }],
        x: 'You give Zeus a daisy. He sends a thunderstorm, and everyone goes home early. You think you may have found a system.',
        why: 'A functionalist would say the sacrifice holds the city together. A symbolic interactionist would ask what it means to the people who are there. Neither of them asks the goat.', src: 'Theory toolkit' },
      { at: 2, god: 'Hestia', look: '1', t: 'I give so that you might give', q: 'A farmer is having a loud chat with Zeus. He’ll give Zeus a goat if Zeus gives him his neighbour’s field. He’s pointing at you.',
        o: [{ t: 'Offer Zeus the farmer instead', r: [{ d: 2, s: 'You bleat it to the sky as clearly as you can. A bird does something on the farmer’s head. He takes it as a no.' }, { d: -1, s: 'You bleat it to the sky as clearly as you can. “It’s singing!” says the farmer. “It wants to go!”' }] },
          { t: 'Limp', r: [{ d: 2, s: 'You limp on all four legs, one after another. “That’s broken,” says the farmer. He goes to look for a better one.' }] }],
        x: 'You give Hestia a bit of your warm place by the fire. She doesn’t say anything. She never does. The fire’s a bit warmer after that.',
        why: 'The Greeks called it a fair exchange. You honour the gods, and they help you. Hesiod says that if you do it properly you may buy other men’s land, “and not have someone else buy yours”.', src: 'Works and Days 338–341' },
      { at: 3, god: 'Poseidon', look: '2', t: 'Over the wall', q: 'There’s a low wall round the temple. It’s only as high as your chin. You heard a man say that nobody can be dragged out of there. You’ve never jumped anything before.',
        o: [{ t: 'Jump in', r: [{ d: 3, s: 'You’re in! You can’t be stolen, moved or dragged away! This is the best place in the world! It’s where the altar is. You didn’t think of that.' }] },
          { t: 'Wash first', r: [{ d: 1, s: 'You stick your whole head in the bowl at the gate. You’re the only pure animal here. You’re also stuck in the bowl.' }, { d: -1, s: 'You drink the bowl. The people behind you can’t wash now, so they can’t come in, so the queue is a lot shorter.' }] }],
        x: 'You give Poseidon a shell. He gives you a wave. It’s not a friendly wave, it’s the sea kind, and now everything’s wet and the fire’s gone out.',
        why: 'Everything inside the wall belonged to the god, and nobody could be dragged out against their will. That is asylia, and it’s where we get the word asylum. You had to sprinkle yourself with water before you went in.', src: 'Section 2, the temenos' },
      { at: 4, god: 'Asclepius', look: '3', t: 'Do not touch the presents', q: 'The priest is looking for you. All round you are the presents that people have given the god: jars, clay plaques, little statues of animals. They can never, ever be taken away.',
        o: [{ t: 'Stand very still on a shelf', r: [{ d: 3, s: 'You’re a statue. You’re a very good statue. A woman writes “With thanks, from Philia” on your side. You belong to the god now, and you can’t leave this shelf until the end of time.' }, { d: -1, s: 'You’re a statue. You’re a very good statue. Then you sneeze. The priest says it’s the most lifelike work he’s ever seen, and he’d like to see it nearer the altar.' }] },
          { t: 'Bury yourself in the pit of broken ones', r: [{ d: 2, s: 'You lie down with the old pots. A man covers you with earth, quite kindly. You’re discovered 2,400 years later, or on Tuesday. It’s Tuesday.' }] }],
        x: 'You give Asclepius a clay model of the bit that hurts. It’s your feelings, so it’s just a lump. He sends you a dream about grass.',
        why: 'A gift to a god became his property, and it could never leave the sanctuary. When gifts got old and broken they were buried there in a pit, and that is why archaeologists find so many of them.', src: 'Section 3, dedications' },
      { at: 5, god: 'Poseidon again', look: '4', t: 'Poseidon’s big day', q: 'It’s the eighth of Posideon. There’s a procession up the cliff, with a choir, and three enormous bulls in front. Everybody’s in their best clothes. A steward asks which group you’re with.',
        o: [{ t: '“The choir”', r: [{ d: 3, s: 'You sing the hymn to Poseidon. You only know one note, but you really go for it. A lady is crying.' }] },
          { t: '“The bulls”', r: [{ d: -2, s: 'The steward looks at you, then at the bulls. “Bit small,” he says. He moves you to the front so that people can see you.' }, { d: 1, s: 'You walk with the bulls. They’re lovely. They think they’ve won something. You haven’t the heart to tell them.' }] }],
        x: 'You give Poseidon another shell. “I’ve got that one,” says the sea. It gives you a different one back, and that’s basically a friendship.',
        why: 'The festival in your booklet starts at dawn by the sea with bulls in garlands. The thigh bones are burnt for the god, there’s a boat race while the rest cooks, and then everybody eats together.', src: 'Section 4, the Posidea' },
      { at: 6, god: 'Hermes', look: '5', t: 'Black or white?', q: 'There are two queues now. White animals go to the sky gods in the morning. Black animals go to the gods under the ground, at night, and they get burnt up completely. You’re brown.',
        o: [{ t: 'Say you’re white', r: [{ d: 1, s: 'They hold you up against a sheep. There’s an argument. There’s a second argument about whether the sheep is white. It takes all morning.' }] },
          { t: 'Say you’re black', r: [{ d: 2, s: '“Come back tonight, then,” says the man. You’ve got a whole day off! You spend it worrying.' }] },
          { t: 'Roll in the ashes until nobody can tell', r: [{ d: -1, s: 'You’re grey. They start a third queue, just for you. You’re at the front of it.' }, { d: 3, s: 'You’re grey. Nobody knows of a grey god. They send a man to ask Delphi, and Delphi is miles away.' }] }],
        x: 'You give Hermes a sandal. It’s his own sandal. You found it. He laughs so much that he forgets to take anybody to the underworld all afternoon.',
        why: 'Ouranic gods of the sky got white animals, by day, on a high altar, and people shared the meat. Chthonic powers in the earth usually got black animals, at night, and the whole animal was burnt.', src: 'Section 5' },
      { at: 7, god: 'Athena', look: '6', t: 'The murder trial', q: 'An ox has been killed at the altar, and now everybody’s shocked. There’s a trial. The girls blame the men who sharpened the axe. They blame the man who handed it over. He blames the butcher. The butcher blames the knife. You’re called as a witness.',
        o: [{ t: 'Point at the knife', r: [{ d: 3, s: 'The knife says nothing. That’s just what a guilty knife would say. They throw it into the sea, and now nobody’s got a knife! It’s the happiest day of your life.' }] },
          { t: 'Point at the butcher', r: [{ d: -1, s: 'The butcher points at you. “It was THERE,” he says. “It had crumbs on its face.” You did have crumbs on your face.' }, { d: 1, s: '“Goats can’t point,” says the judge. He’s right, but you’ve made everybody think.' }] }],
        x: 'You give Athena an olive. She has a whole tree. “It’s the thought,” she says, and she writes your name on a list. You don’t know what the list is for.',
        why: 'This really happened every summer. It was called the Bouphonia, “the murder of the ox”. The knife couldn’t defend itself, so it was found guilty and thrown into the sea. Then they stuffed the ox’s skin and tied it to a plough, as though it had never died.', src: 'Section 6, Zeus Polieus' },
      { at: 8, god: 'Athena Nike', look: '7', t: 'Happy birthday, Athena', q: 'It’s Athena’s birthday, and all of Athens is walking up the hill. A hundred girls are carrying baskets. A lot of animals are going up. You notice that not many are coming down.',
        o: [{ t: 'Get in a basket', r: [{ d: 3, s: 'A girl called Myrrhine carries you all the way up on her head and never says a word. At the top she whispers, “You owe me a neck.”' }] },
          { t: 'Hide under the goddess’s new dress', r: [{ d: 2, s: 'It took four girls most of a year to make. You’ve eaten a sleeve by the time you get there. It has battles on it. The battles taste of wool.' }, { d: -2, s: 'The dress starts walking uphill by itself. It’s a miracle! They carry it to the front, with you in it.' }] }],
        x: 'You give Athena Nike your place in the running race. She gives you victory. You hadn’t entered. You’ve got a hundred jars of olive oil and nowhere to put them.',
        why: 'At the Panathenaea everyone walked in the procession, even slaves and foreigners. Athena was given a new robe, and a hundred animals or more. The winner of the 200 metres won 100 jars of oil, with 35 to 40 litres in each.', src: 'Section 7' },
      { at: 9, god: 'Demeter', look: '8', t: 'A secret', q: 'You’re on the road to Eleusis in the dark with thousands of people. Everybody’s holding a piglet. The piglets have been for a swim in the sea and they’re in a very good mood. Something secret is about to happen.',
        o: [{ t: 'Watch', r: [{ d: 2, s: 'You see it. You SEE it. It’s beautiful, and you’re not afraid of anything any more. You can’t tell anyone, but you’re a goat, so that was always going to be the case.' }] },
          { t: 'Tell the piglets where they’re going', r: [{ d: 2, s: 'There’s a silence. Then there are two thousand piglets going the other way, very quickly, through everybody’s legs.' }, { d: -2, s: 'They don’t believe you. “We’ve been to the BEACH,” they say. You’re moved up for upsetting the piglets.' }] }],
        x: 'You give Demeter some of the barley. It was her barley. She lets you off, because you’re the only one who said sorry.',
        why: 'About 2,000 people a year were initiated. They washed their piglets in the sea and then sacrificed them. Telling the secret was punished by death, and it worked: we still don’t know exactly what they saw. It may have been an ear of wheat.', src: 'Section 8' },
      { at: 10, god: 'Zeus of the Storeroom', look: '9', t: 'New here', q: 'You’ve wandered into somebody’s house. There’s a new bride at the hearth, and the whole family is throwing nuts and dried figs at her. It means that she’s one of them now. Nobody’s looking at you.',
        o: [{ t: 'Stand next to the bride', r: [{ d: 3, s: 'You’re hit in the face with a fig. It counts! You’re family! You’ve got an uncle! The uncle’s looking at you and thinking about dinner, but he’s an UNCLE.' }] },
          { t: 'Go and look in the storeroom', r: [{ d: 1, s: 'There’s a jar with a woolly scarf on. It’s Zeus. You weren’t expecting him to be a jar. You back out slowly.' }, { d: -1, s: 'There’s a jar with a woolly scarf on. You eat the scarf. It turns out that the jar was Zeus.' }] }],
        x: 'You give Zeus of the Storeroom his scarf back, more or less. He makes sure that there’s always something to eat. It’s usually the scarf.',
        why: 'New brides, babies and slaves were all welcomed into the family at Hestia’s hearth with a shower of nuts and dried fruit. Zeus Ktesios looked after the storeroom, and he was a jar wrapped in white wool.', src: 'Section 9' },
      { at: 11, god: 'Dionysus', look: '10', t: 'Two professors', q: 'Two people with notebooks have come to look at the queue. One says it’s about society. The other says it’s about what it means to each person. They both turn round and look at you. “What does it do?” says one. “How does it FEEL?” says the other.',
        o: [{ t: 'Tell them how it feels', r: [{ d: 2, s: '“Baa,” you say. The second one writes for eleven pages. “Nobody’s ever asked it before,” she says, and blows her nose.' }] },
          { t: 'Show them what it does', r: [{ d: -2, s: 'You lie down on the altar to demonstrate. It’s a very clear demonstration. The priest thinks it’s his lucky day.' }, { d: 2, s: 'You get everyone to hold hands. “Social cohesion!” says the first one. It’s only the pig who’s crying.' }] }],
        x: 'You give Dionysus your diary. He puts on a play about it. You’re played by a man in a goat costume, and he’s really very good.',
        why: 'Functionalism explains why a ritual lasted for centuries. Symbolic interactionism explains why one person might cry at it. Almost none of our sources were written by ordinary worshippers, so how it felt is the hardest part to know.', src: 'Section 10' },
      { at: 'doc', god: 'yourself', look: '5', t: 'The festival of the Goat', q: 'You’ve lasted so long that people have started coming to see you. There’s a little altar. It’s got your name on it. A priest bows. “O Goat of the Gate,” he says. “What would you like us to sacrifice?” Behind him there’s a queue. They’re all wearing flowers.',
        o: [{ t: '“Cake”', r: [{ d: 9, s: 'There’s a long silence. “Just cake?” says the priest. “Cake,” you say. The queue thinks about it. Then somebody at the back starts to cheer. It’s the cow.' }] },
          { t: '“Whatever’s traditional”', r: [{ d: 9, s: 'The words are out before you’ve thought about them. The pig looks at you. He’s got a daisy behind his ear. “Same time next year, then,” you say quickly, “when we’ve ALL gone home.”' }] },
          { t: '“The priest”', r: [{ d: 9, s: 'He laughs. You don’t. He stops. He’s a very fast runner, for a man in a robe. The queue watches him go right down to the sea.' }] }],
        x: 'You give yourself a present. It’s the afternoon off.',
        why: 'Not every gift was an animal. People gave the gods cakes, fruit, wine, milk and songs as well. Heroes and heroines were worshipped at one place only, and every one of them had a story to explain how it began.', src: 'Sections 4 and 5' }
    ],
    live: st => [{ k: 'Animals in front of me', v: String(st.q) }, { k: 'Narrow escapes', v: String(st.near) }],
    panel: st => BG.meter('Animals in front of you', st.q, 5) + (st.near || st.gifts ? BG.tags([st.near ? [`Narrow escapes: ${st.near}`, 'hot'] : 0, st.gifts ? `Gods who owe you a favour: ${st.gifts}` : 0].filter(Boolean)) : ''),
    end(st) {
      const why = 'Greek worship was mostly doing things and giving things: a gift for the god, and very often a meal for everyone. That is why it holds a city together, and why it could mean something different to each person who came.';
      if (st.c === 2) return { t: 'Goat, Avenger of Goats', s: 'Nobody has queued here since. People leave a cake at the gate, and then they back away. You have your own epithet, and mothers use it to get children to go to bed.', why };
      if (st.near >= 3) return { t: 'The luckiest goat in Greece', s: `You got to the front of the queue ${st.near} times, and here you still are. People touch your horn for luck before exams. You’ve started charging.`, why };
      if (st.near) return { t: 'The Goat Who Lived', s: 'You looked up at the knife and it looked down at you. Now you have a festival, a statue and a very soft bed. You still don’t like it when somebody gives you flowers.', why };
      return { t: 'Never even close', s: 'You never once reached the front. You were at the back, holding the door for people. “After you,” you said, for years. It turns out that manners are worth more than wreaths.', why };
    },
    pic(st, w) {
      const k = '#140e0b', q = Math.min(6, st.q), beast = (x, c) => `<g transform="translate(${x} 128)"><ellipse cx="0" cy="0" rx="9" ry="6.5" fill="${c}" stroke="${k}" stroke-width="1.5"/><circle cx="-9" cy="-4" r="4" fill="${c}" stroke="${k}" stroke-width="1.5"/><path d="M-5 5v7M5 5v7" stroke="${k}" stroke-width="2"/></g>`;
      const f = st.n > 0, crown = st.n > 7;
      return `<svg viewBox="0 0 200 180" width="${w}" height="${Math.round(w * .9)}" aria-hidden="true"><rect width="200" height="180" rx="10" fill="#dcebf0"/><circle cx="172" cy="28" r="13" fill="#f3c04b"/><path d="M0 140h200v40H0z" fill="#b9b06a"/><path d="M6 140v-34h26v34zM3 104h32v-7H3z" fill="#fffaf2" stroke="${k}" stroke-width="2"/><path d="M12 96q4-12 8-3 5-14 8 3z" fill="#cf7a3c" stroke="${k}"/>${Array.from({ length: q }, (_, i) => beast(50 + i * (q > 4 ? 13 : 17), i % 3 ? '#fff' : '#e9b9a8')).join('')}
        <g transform="translate(${st.n > 9 ? 150 : 152} 128)"><path d="M-22 -26q0-12 14-12h26q14 0 14 14v16h-54z" fill="#9b6a44" stroke="${k}" stroke-width="2"/><path d="M-15 -10v24M-4 -10v24M16 -10v24M27 -10v24" stroke="#9b6a44" stroke-width="6"/><path d="M32 -32q8-6 6-14" stroke="#9b6a44" stroke-width="5" fill="none"/><path d="M-40 -56q2-14 18-12 14 2 12 20-2 16-16 16-14-2-14-24z" fill="#b07c52" stroke="${k}" stroke-width="2"/><path d="M-22 -68q-2-18 8-20M-14 -66q4-16 14-16" fill="none" stroke="#e8dcc6" stroke-width="5"/><path d="M-10 -56l12-5-3 9z" fill="#9b6a44" stroke="${k}"/><path d="M-32 -30q-4 10 2 14 4-6 6-14z" fill="#fff" stroke="${k}"/><circle cx="-29" cy="-53" r="4.5" fill="#fff" stroke="${k}"/><path d="M-32 -53h6" stroke="${k}" stroke-width="2"/><path d="M-39 -42q5 ${st.near > 2 ? -3 : 4} 9 0" fill="none" stroke="${k}" stroke-width="2"/>${f ? `<g stroke="${k}" stroke-width="1">${[[-34, -70], [-26, -74], [-17, -73]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${['#e2574c', '#f3c04b', '#fff'][i]}"/>`).join('')}</g>` : ''}</g>
        ${crown ? `<path d="M96 60h34v-20H96z" fill="#fffaf2" stroke="${k}" stroke-width="2"/><path d="M113 60v78" stroke="#8a4a1c" stroke-width="4"/><path d="M101 47h24M101 53h16" stroke="${k}" stroke-width="2"/>` : ''}</svg>`;
    }
  };
})());
