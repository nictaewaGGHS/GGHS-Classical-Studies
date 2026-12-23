/* badge-game · Iliad (Year 12): "Glory or Home?". The shared part is units/badge-game.js (read its notes first).
   You're nobody, at Troy. g = lines you get in the poem, y = years added to or taken off your life. You can't have both: that is Achilles'
   choice (Iliad 9). A page's self-check lets you pick up a bit of armour (loot; S.x says whose it was). Hector's family, Patroclus' death,
   Priam and the captive women are never joked about. */
(window.badgeGame || (s => (window.BADGE_STORIES = window.BADGE_STORIES || []).push(s)))({
  unit: 'y12-il', n: 35, points: 'paces', name: 'Glory or Home?', unitName: 'Iliad vs Troy', yearName: 'Year 12 · Homeric Epic',
  lead: 'You’re nobody. You’re at Troy with your brother’s spear, because he had a cold. You could die young and be in the poem for ever. Or you could go home, get old and have a goat. You can’t have both. Achilles has checked.',
  ranks: [
    ['Nobody', 'You’re not on any of the lists. You’ve looked.'],
    ['Spear Carrier', 'It isn’t even your spear.'],
    ['Third from the Left', 'You’re in the crowd in Book 2. You’re the one who’s eating.'],
    ['Son of Somebody', 'They got your name wrong and your dad right. You’re not a son, either.'],
    ['Has a Shield', 'It’s got a hole in it. You’re the reason you know that.'],
    ['Quite Well-Greaved', 'You’ve got two shin guards. They’re from different people.'],
    ['Companion', 'Somebody important knows your face. They call you “you”.'],
    ['Lion Among Goats', 'You’ve got your own simile!'],
    ['Has an Epithet', 'You’re “late-arriving”. It fits the line beautifully.'],
    ['Best of the Achaeans', 'There’s been an argument about that. There always is.']
  ],
  start: () => ({ g: 0, y: 50, loot: [] }),
  step(st, S, p, o, r) { st.g += r.g || 0; st.y = Math.max(1, Math.min(90, st.y + r.y)); if (p.x != null) st.loot.push(S.loot); st.c = p.c; },
  said: (S, p, o, r) => [r.g ? `${r.g} line${r.g > 1 ? 's' : ''} in the poem.` : 'You’re not in the poem for this.', r.y > 0 ? `${r.y} more years to live.` : r.y < 0 ? `${-r.y} years off your life.` : ''].filter(Boolean).join(' '),
  extra: { name: 'New armour', locked: 'There’s something shiny lying here. Tick the self-check on your pages and you can have it.', label: S => `Pick it up: ${S.loot}`, text: S => S.x },
  stages: [
    { at: 2, loot: 'one sandal', look: '0.2', t: 'You’ve arrived', q: 'There are a thousand ships on this beach and nobody’s expecting you. A man with a clipboard asks what you’re here for.',
      o: [{ t: '“Undying glory”', r: [{ g: 2, y: -4, s: 'He writes it down. “Dying glory,” he says. “Front row. Mind the arrows.”' }] },
        { t: '“I’m just looking”', r: [{ y: 4, s: 'He gives you a tent at the back, near the toilets. Nobody’s been killed there in nine years. Two people have wanted to be.' }] }],
      x: 'It’s a left one. Its owner left in a hurry in year two. You’ll never catch anybody, but you’ll look keen on one side.',
      why: 'The Iliad covers only about 52 days near the end of a ten-year war. Homer’s audience already knew the rest, so he could start in the middle.', src: 'Sections 0.1 and 1.0' },
    { at: 5, loot: 'a dented helmet', look: '1.1', t: 'Two men are shouting', q: 'Agamemnon and Achilles are having an argument in front of the entire army. It’s about who’s more important. They’ve both stopped for breath, and they’re both looking at you.',
      o: [{ t: 'Say what you think', r: [{ g: 3, y: -5, s: 'You say that they’re both being a bit much. It’s so quiet that you can hear the sea. You’ve got enemies now. You’ve got two of the big ones.' }] },
        { t: 'Look at your sandal', r: [{ y: 3, s: 'You look at your sandal for an hour and a half. It’s a masterpiece. When you look up again, Achilles has gone home in a huff and it’s everybody’s problem.' }] }],
      x: 'Somebody threw this in Book 1. It’s got a face-shaped dent on the inside, so you can tell that it worked.',
      why: 'Honour (timē) was something you could see: a prize, given to you in front of everyone. When Agamemnon takes Achilles’ prize, he’s saying in public that Achilles is worth less. That’s why nobody can just let it go.', src: 'Iliad 1.148–171' },
    { at: 6, loot: 'a bit of stick', look: '2.1', t: 'Everyone’s going home!', q: 'Agamemnon has told the army that the war’s over and they can go home. It’s a test. He thought they’d all say no. The whole army’s running to the ships and cheering, and Odysseus is coming the other way with a big stick.',
      o: [{ t: 'Run for the ships', r: [{ y: 3, s: 'You get one whole foot on the boat. It’s the happiest foot in Greece. Then there’s a tap on your shoulder.' }, { g: 1, y: 2, s: 'You’re so fast that you get a mention: “and the dust rose up beneath their feet”. That’s you. You’re the dust.' }] },
        { t: 'Tell Agamemnon what you think of him', r: [{ g: 4, y: -6, s: 'You stand up and say it. Every word is true. It’s just what Achilles said in Book 1. When he said it, it was a great speech. You get hit with a stick.' }] }],
      x: 'It broke off on somebody’s back. It’s a piece of the royal sceptre of Zeus, technically. You use it to stir the soup.',
      why: 'Thersites is an ordinary soldier, and he says nearly the same things as Achilles did. Odysseus beats him for it, and the army laughs. In the Iliad, it matters who is speaking.', src: 'Iliad 2.211–277' },
    { at: 8, loot: 'Paris’ empty helmet', look: '3.1', t: 'He was here a minute ago', q: 'Menelaus had Paris by the helmet. He was dragging him along the ground. He’d basically won the war! Then there was some mist, and a smell of roses, and now he’s just holding a hat. You saw exactly what happened.',
      o: [{ t: 'Tell Menelaus', r: [{ g: 2, y: -3, s: '“Your wife’s boyfriend was carried off to his bedroom by the goddess of love,” you say. There’s no good way to say it. You’ve found the worst one.' }] },
        { t: 'Help him look', r: [{ y: 4, s: 'You look behind a rock. You look under a horse. You look in the hat, twice. Menelaus says you’re the only one who’s being any help.' }] }],
      x: 'It’s the most beautiful helmet you’ve ever seen, and it’s never been hit. It smells of roses. You feel a bit less brave when it’s on.',
      why: 'Paris stole his host’s wife, and that broke xenia, the bond between a guest and a host. Both armies prayed that the guilty man would die in the duel. Aphrodite whisked Paris off in a mist and put him down in his bedroom.', src: 'Iliad 3.310–394' },
    { at: 9, loot: 'one gold arm', look: '3.3', t: 'Do you know my gran?', q: 'A huge Trojan ally in gold armour is about to kill you. “Who are your family?” he says, because it’s polite to ask first. You tell him. He lowers his spear. His gran once stayed with your gran.',
      o: [{ t: 'Swap armour', r: [{ g: 2, y: 3, s: 'He gives you gold. You give him a sandal. He’s thrilled. Something has gone wrong with his brain, and you don’t think it’s your job to say so.' }] },
        { t: 'Swap recipes', r: [{ y: 6, s: 'You sit down in the middle of the battle and talk about soup for two hours. People fight round you. You promise to visit. You really mean it.' }] },
        { t: 'Fight him anyway', r: [{ g: 1, y: -9, s: 'You poke him in the shield. He’s so disappointed. “What would your GRAN say?” he says, and hits you with a rock.' }] }],
      x: 'It’s worth a hundred oxen. You haven’t got anywhere to put a hundred oxen. You can’t bend it.',
      why: 'Glaucus and Diomedes really do stop fighting, because their grandfathers were guest-friends. Glaucus swaps gold armour for bronze. Homer says Zeus must have stolen his wits: it was a hundred oxen’s worth for nine.', src: 'Iliad 6.119–236' },
    { at: 11, loot: 'a shin guard', look: '4.2', t: 'The best bit of the sheep', q: 'There’s a feast. The kings get the biggest cuts. One of them explains how it works. The heroes stand in the front row and might get killed, and that’s why they get the best meat. He’s holding out a rib. It smells amazing.',
      o: [{ t: 'Take the rib', r: [{ g: 3, y: -5, s: 'It’s the best thing you’ve ever eaten. You find out about the front row at six the next morning.' }] },
        { t: 'Ask for the soup', r: [{ y: 4, s: 'It’s turnip. You have it at the back with a man called Ted. Ted’s been here for nine years. Nobody has ever mentioned Ted. Ted’s fine.' }] }],
      x: 'It’s for the other leg. You wear it anyway. You’re “well-greaved” now, on the left.',
      why: 'Sarpedon tells Glaucus that they get the best seats and the best meat at home because they fight in front. He says that if they could live for ever, he wouldn’t fight at all. They can’t, so they may as well win some glory.', src: 'Iliad 12.290–328' },
    { at: 12, loot: 'a very sharp hairpin', look: '5.1', t: 'That’s a goddess', q: 'You throw a stone at a Trojan. You miss, and hit the woman behind him. She’s nine feet tall and she’s glowing. She’s looking at a scratch on her wrist as if she’s never seen one before.',
      o: [{ t: 'Say sorry', r: [{ y: 2, s: 'You say sorry forty times, backwards, while leaving. She tells her dad anyway. You can hear him telling her that she shouldn’t have been there.' }] },
        { t: 'Shout, “And stay out!”', r: [{ g: 4, y: -7, s: 'The whole army cheers. You feel ten feet tall. Then the sky goes dark and a voice says, “KNOW YOUR PLACE,” and you’re about four feet again.' }] }],
      x: 'It’s hers. It’s the size of a sword. You’ve put it on, and three men have asked you to marry them, and so has a horse.',
      why: 'Diomedes wounds Aphrodite and even Ares, the god of war, who bellows as loudly as ten thousand men. But when Apollo tells him to remember that he’s human, he steps back. Knowing when to stop is called sōphrosynē.', src: 'Iliad 5.297–518' },
    { at: 14, loot: 'a borrowed cloak', look: '6.1', t: 'Go and talk to him', q: 'Achilles won’t come out of his tent. They’ve sent Odysseus, who’s clever, Phoenix, who’s old, and Ajax, who’s enormous. They’ve sent you to carry the list of presents. Achilles is playing the lyre. “Well?” he says to you. “What would YOU do? Live for ever in a song, or go home?”',
      o: [{ t: '“The song”', r: [{ g: 3, y: -6, s: '“That’s what I said,” he says. He looks at the sea for a bit. “I was about your age.” He plays you the song. It’s got a gap in it, where the end goes.' }] },
        { t: '“Home”', r: [{ y: 6, s: 'He puts the lyre down. “Nobody ever says that,” he says. He asks you what you’d do there. You tell him about the goat. He listens to all of it.' }] }],
      x: 'He gave it to you because it was cold out. It’s far too big. You could live in it.',
      why: 'His mother Thetis has told Achilles that he has two possible fates. He can stay and die young, with glory that never ends, or go home to a long life that nobody will sing about. This is the choice at the heart of the poem.', src: 'Iliad 9.307–429; Section 6.1' },
    { at: 16, loot: 'a dent from Athena', look: '7.2', t: 'The gods are fighting', q: 'The gods have all come down to join in. Athena has hit Ares on the neck with a rock, and he’s fallen over. Hera’s boxing somebody’s ears. Zeus is watching from Olympus and he’s laughing so much that he has to sit down. A god lands next to you.',
      o: [{ t: 'Help him up', r: [{ g: 2, y: 3, s: 'It’s Ares. He says he slipped. He says you didn’t see anything. He gives you a very hard pat on the back, and now one of your ribs is somewhere else.' }] },
        { t: 'Get under your shield', r: [{ y: 4, s: 'You lie there while they roll about on top. Somebody treads on you with a golden foot. Afterwards you’re two inches shorter, and slightly holy.' }] }],
      x: 'She threw it at someone else. It’s in the shape of an owl. People stop you in the street about it.',
      why: 'Homer’s gods quarrel, cheat, sulk and laugh, because nothing can really hurt them. The humans are the serious ones, because they can die. The film leaves the gods out altogether.', src: 'Iliad 21.383–525' },
    { at: 18, loot: 'half a shield', look: '8.1', t: 'The river has had enough', q: 'The river has stood up. It’s got a face, and it’s furious. “I am FULL,” it says. “Take it somewhere ELSE.” It’s mostly cross with Achilles, but he’s run off, and you’re the one standing in it.',
      o: [{ t: 'Argue with the river', r: [{ g: 4, y: -7, s: '“You’re only WATER,” you say. That’s true. There’s just a great deal of it. You wash up four miles away in a tree, and there’s an eel in your ear.' }] },
        { t: 'Offer to help it tidy up', r: [{ y: 5, s: 'You pick up helmets until the sun goes down. The river’s quite nice once you get to know it. It used to be a stream.' }] }],
      x: 'It’s the bottom half. You’ve got very safe knees.',
      why: 'Achilles kills so many people that the river Scamander is choked, and it takes human form to complain. When it tries to drown him, Hephaestus boils it. The poem shows that Achilles’ anger has gone past anything human.', src: 'Iliad 21.200–297; Section 8.1' },
    { at: 19, loot: 'somebody’s cup', look: '9.1', t: 'The running race', q: 'There are games, and you’ve entered the running. You’re third. Big Ajax son of Oileus is winning, and he’s just about to run through where the cows have been. He hasn’t noticed. You have.',
      o: [{ t: 'Say nothing', r: [{ g: 2, y: 2, s: 'He goes in face first. He comes up with his mouth full. He says a goddess pushed him. Everyone laughs so much that nobody sees you come second.' }] },
        { t: 'Shout, “Mind the cows!”', r: [{ g: 1, y: 4, s: 'He turns round to say “What?” and goes in backwards. You stop to pull him out. You come last. He’s your friend for life now, but you don’t stand very close.' }] }],
      x: 'It’s the prize for coming fifth. There wasn’t a fifth, so they gave it to an old man, and he gave it to you.',
      why: 'This is in Homer. In the footrace, Ajax son of Oileus slips in the cow dung and gets it in his mouth and nose, and he blames Athena. The games let the heroes compete for honour with nobody getting killed.', src: 'Iliad 23.740–784' },
    { at: 24, loot: 'a rubber sword', look: 'T0.3', t: 'It’s three thousand years later', q: 'Some people have come to the beach with cameras. They’re making a film of it. They’ve got ten years to get into three hours, so they’re cutting things. They’ve already cut the gods. “Which bit are you in?” says the director.',
      o: [{ t: 'Say that you’re in all of it', r: [{ g: 3, y: -3, s: 'You get a line! It’s “Aargh.” You do it eleven times. They use the one where you sneezed.' }] },
        { t: 'Offer to do the sandwiches', r: [{ y: 5, s: 'You’re the only one there who’s any good at it. Your name’s in the credits, at the end, in tiny letters. That’s a line, technically. Nobody stays to read it.' }] }],
      x: 'It bends. It’s still better than your brother’s spear.',
      why: 'Homer tells only a slice of the war, because his audience knew the rest. The film Troy (2004) couldn’t count on that, so it tells the whole story from the theft of Helen to the fall of the city, and it seems to take a few weeks.', src: 'Section T0.3' },
    { at: 30, loot: 'a very clean breastplate', look: 'T6.1', t: 'Somebody’s cousin', q: 'The studio has some notes. They’d like you to be somebody’s cousin. They’d like you to be in love with someone, too, but they don’t mind who. And could you stop running away? Heroes don’t run.',
      o: [{ t: 'Say yes to all of it', r: [{ g: 4, y: -5, s: 'You’re Achilles’ second cousin, you’re in love with a horse, and you walk everywhere very slowly with your hair blowing. You’re on the poster. You’re behind the title.' }] },
        { t: 'Tell them that Hector runs', r: [{ g: 1, y: 3, s: '“Three times round the city,” you say. “It’s in Book 22. He’s terrified, and then he turns round anyway. That’s the POINT.” Nobody writes it down. The man with the microphone is nodding.' }] }],
      x: 'It’s got muscles on it. They aren’t yours. You’ve decided not to mention it.',
      why: 'The film makes Patroclus a young cousin, when Homer makes him an older friend, and its Hector doesn’t run. A Greek audience could admire a man who was afraid and still turned to fight. A film star isn’t allowed to be scared.', src: 'Sections T6.1 and T8.1' },
    { at: 34, loot: 'a wooden splinter', look: 'T10.1', t: 'A horse', q: 'They’ve built a horse. It’s made of wood, and it’s as big as a house. There’s a door in its tummy. “It’s going to be the best bit,” says Odysseus. “In you get.” There’s only one toilet, and it’s a bucket.',
      o: [{ t: 'Get in', r: [{ g: 5, y: -8, s: 'It’s you, thirty men, a bucket and complete silence, all night. Then someone whispers, “Is it a real horse?” You’re not allowed to laugh. You’ve never needed to so much in your life.' }] },
        { t: 'Wait outside and wave', r: [{ y: 7, s: 'You wave until they’re through the gates. Then it’s very quiet on the beach. There’s a boat, and nobody’s using it.' }] }],
      x: 'It’s from the horse. You’ve got it in your thumb. It’s the only bit of the whole war that anyone will ask about.',
      why: 'The horse isn’t in the Iliad at all. The poem ends quietly with Hector’s funeral, and leaves us with pity and not with a victory. The film ends with Troy on fire, because its audience was waiting for it.', src: 'Section T10.1' },
    { at: 'doc', loot: 'your own name, in bronze', look: '4.2', t: 'The old man with the stick', q: 'It’s all over. There’s a blind old man by the fire, and he’s making a song about it. He’s got to a gap. “There was somebody standing just there,” he says. “I need two beats. Who was it?” It was you. It’s not too late.',
      o: [{ t: 'Tell him your name', r: [{ g: 10, y: -10, s: 'He tries it. It fits. He sings it again, a bit louder, and somebody across the fire looks up. That’s it. You’re in. You feel a bit cold, all of a sudden.' }] },
        { t: 'Say, “Ted”', r: [{ g: 1, y: 8, s: '“Ted,” sings the old man. It’s perfect. A long way off, at the back, near the toilets, a man looks up from his soup.' }] },
        { t: '“It was nobody”', r: [{ y: 12, s: '“Nobody,” he says. “I can use that. I’ve got an idea for another one.” He’s smiling. You pick up your sandal and go and find the boat.' }] }],
      x: 'Ted made it for you. He’d spelt it right. Nobody’s ever spelt it right before.',
      why: 'Kleos means what people say about you after you’re gone. It was the only way for a hero to live for ever. Later Greeks imagined Homer as a blind singer, and “Nobody” is the name that saves Odysseus’ life in the other poem.', src: 'Sections 0.2 and 1.0' }
  ],
  live: st => [{ k: 'Lines in the poem', v: String(st.g) }, { k: 'Years I’ve got left', v: String(st.y) }],
  panel: st => BG.meter('Glory: lines in the poem', st.g, 45) + BG.meter('Home: years you’ve got left', st.y, 90) + (st.loot.length ? '<h3 style="margin-top:14px">What you’re wearing</h3>' + BG.tags(st.loot) : ''),
  end(st) {
    const why = 'Achilles says that he can have undying glory or a long life, and never both. The Iliad is the glory he got. It also keeps showing us what it cost, and it never tells us that he chose well.';
    if (st.y <= 5) return { t: 'Undying', s: `You’re dead, and you’re in ${st.g} lines. It happened quite suddenly, during a simile. Three thousand years later a girl in New Zealand underlines your name in orange. She spells it wrong. It’s the best day of your death.`, why };
    if (st.y >= 60 && st.g <= 15) return { t: 'Home', s: `You lived for another ${st.y} years. You had the goat. You had three goats! Some nights you’d hear a song through a window and think, “I was there.” Then you’d go in, because the soup was ready.`, why };
    if (st.g >= 25) return { t: 'A bit too famous', s: `You’ve got ${st.g} lines, and ${st.y} years to hear people sing them wrong. They’ve made you taller. They’ve given you a horse. At parties they ask you to say “Aargh”.`, why };
    return { t: 'A bit of both, so neither', s: `You’ve got ${st.g} lines and ${st.y} years. You’re too famous to be left alone and not famous enough for the good meat. Achilles did say. You named the goat after him.`, why };
  },
  pic(st, w) {
    const k = '#140e0b', L = st.loot.length, has = i => L > i;
    return `<svg viewBox="0 0 200 180" width="${w}" height="${Math.round(w * .9)}" aria-hidden="true"><rect width="200" height="180" rx="10" fill="#f0d9b5"/><path d="M0 126q50-8 100 0t100 0v54H0z" fill="#3f7f8c"/><path d="M0 142q60-10 200 4v34H0z" fill="#dcc38d"/><g opacity=".9"><path d="M10 118h40l-7 12H17z" fill="#5a3418"/><path d="M30 118V84l16 26z" fill="#fffaf2" stroke="${k}"/><path d="M156 116v-26h8v6h6v-6h8v6h6v-6h8v26z" fill="#b98d5b" stroke="${k}"/></g>
      <path d="M144 28v132" stroke="#6b431f" stroke-width="5"/><path d="M144 10l7 20h-14z" fill="#9aa3a8" stroke="${k}"/>
      <path d="M78 150l8-56h28l8 56z" fill="${has(12) ? '#cf9a3c' : '#cf7a3c'}" stroke="${k}" stroke-width="2"/>${has(12) ? `<path d="M89 104q11 8 22 0M100 104v28M91 118h18" fill="none" stroke="${k}" stroke-width="1.5"/>` : ''}${has(7) ? '<path d="M80 96q-22 26-20 58h14l12-56z" fill="#8c2f1e" stroke="#140e0b"/>' : ''}
      <path d="M114 100q18 6 28 0" stroke="${has(4) ? '#e3b423' : '#e0ac84'}" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M86 100q-14 10-14 26" stroke="#e0ac84" stroke-width="8" stroke-linecap="round" fill="none"/>
      <path d="M90 150v18M110 150v18" stroke="#e0ac84" stroke-width="8"/>${has(5) ? '<path d="M110 150v13" stroke="#cf9a3c" stroke-width="10"/>' : ''}<path d="M84 170h13" stroke="${has(0) ? k : '#e0ac84'}" stroke-width="6"/><path d="M104 170h13" stroke="#e0ac84" stroke-width="6"/>
      <path d="M80 62q-4 30 4 34M120 62q4 30-4 34" stroke="#3a1f12" stroke-width="8" fill="none"/><circle cx="100" cy="66" r="21" fill="#e0ac84" stroke="${k}" stroke-width="2"/><circle cx="93" cy="67" r="2.6"/><circle cx="108" cy="67" r="2.6"/><path d="M93 77q7 ${st.y < 15 ? -5 : 5} 14 0" fill="none" stroke="${k}" stroke-width="2.3"/>
      ${has(1) ? `<path d="M77 62q0-28 23-28t23 28h-10q-13-6-26 0z" fill="${has(3) ? '#e3b423' : '#9aa3a8'}" stroke="${k}" stroke-width="2"/><path d="M82 34q18-24 40 2-20-8-40-2z" fill="#a03c2c" stroke="${k}"/>` : '<path d="M78 60q4-24 22-24t22 24q-20-12-44 0z" fill="#3a1f12"/>'}
      ${has(9) ? `<path d="M42 122h44q-4 26-22 30-18-4-22-30z" fill="#a03c2c" stroke="${k}" stroke-width="2"/><circle cx="64" cy="134" r="6" fill="#fffaf2" stroke="${k}"/>` : ''}${st.g > 14 ? '<path d="M12 14h58v26H12z" fill="#fffaf2" stroke="#140e0b"/><path d="M18 21h44M18 27h36M18 33h42" stroke="#cf7a3c" stroke-width="2"/>' : ''}</svg>`;
  }
});
