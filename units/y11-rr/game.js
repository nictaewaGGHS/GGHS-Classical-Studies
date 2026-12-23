/* badge-game · Roman Religion (Year 11): "Dead Men's Sandals". The shared part is units/badge-game.js (read its notes first).
   You are promoted only when the person above you dies, and every choice finishes them off. Each one leaves a ghost: g = how cross
   (1 to 3). A page's self-check earns nine black beans, which settle that ghost for good (the Lemuria, section 7). */
(window.badgeGame || (s => (window.BADGE_STORIES = window.BADGE_STORIES || []).push(s)))({
  unit: 'y11-rr', n: 8, points: 'favour', name: 'Dead Men’s Sandals', unitName: 'Roman Religion', yearName: 'Year 11 · Beliefs',
  lead: 'You sweep the temple. Everyone above you has a better job and better sandals. You can only move up when one of them dies, and they do keep dying. The trouble is, they don’t leave.',
  ranks: [
    ['Temple Sweeper', 'You have a broom. Nobody knows your name. One of the pigeons does.'],
    ['Custodian', 'The aedituus. People come to you to book a sacrifice, and you get to sigh at them (5).'],
    ['Flute Player', 'The tibicen. Everyone else has to be silent, so every mistake is yours (5).'],
    ['Popa', 'You have a hammer and one line: “Agone?” Do I strike? (5)'],
    ['Keeper of the Lists', 'You look after the lists of gods’ names, so that nobody prays to the wrong one (4).'],
    ['Cultrarius', 'The knife is yours now. People have stopped sitting next to you (5).'],
    ['Pullarius', 'Licensed handler of the sacred chickens. They run the army. You run after them (6).'],
    ['Augur', 'You watch the sky, and Rome waits for you to say what it means (6).'],
    ['Pontifex', 'You decide which signs count, and you know the secret name of Rome (4). Don’t tell the pigeon.'],
    ['Pontifex Maximus', 'Chief priest of Rome. There is nobody left above you. There are quite a few people behind you.']
  ],
  rank: st => st.n,
  start: () => ({ ghosts: [] }),
  step(st, S, p, o, r) { st.ghosts.push({ who: S.who, g: r.g, quiet: p.x != null }); },
  extra: { name: 'Nine black beans', locked: 'The ghost is still here. Tick the self-check on your pages and you will get some beans.',
    label: S => `Throw nine beans at ${S.who}’s ghost`,
    text: S => S.x },
  said: (S, p, o, r) => `${S.who} is dead, and you are ${S.now}. The ghost is ${['', 'a bit huffy', 'cross', 'furious'][r.g]}.`,
  stages: [
    { t: 'The rock', who: 'Dustius', now: 'the new Custodian', look: '1', q: 'Dustius the Custodian wants a new sacred stone for the front of the temple. He sends you to find one.',
      o: [{ t: 'Bring him a small, tasteful rock', r: [{ g: 2, s: 'He says it is too small to be sacred. He climbs on the roof to look for a bigger one. He finds the edge.' }] },
        { t: 'Bring him the biggest rock in Rome', r: [{ g: 3, s: 'He is delighted. “Just hold it there a moment,” he says, and stands underneath to admire it.' }] },
        { t: 'Say all rocks are the same', r: [{ g: 1, s: 'He laughs so hard at this that he has to lie down. He is still lying down on Thursday.' }] }],
      x: 'He eats them one at a time and says they are under-salted. Then he goes. He takes the rock.',
      why: 'Durkheim said religion happens when something profane (ordinary) is given a sacred meaning. A rock is just a rock, until it is a headstone. Dustius now has one.', src: 'Section 1, Key Theorists' },
    { t: 'The spring', who: 'Squeakius', now: 'the new Flute Player', look: '2', q: 'Squeakius plays the flute at sacrifices. He is thirsty, and there is a lovely cool spring by the road. He asks if it is all right to drink from it.',
      o: [{ t: 'Tell him to leave wine for the spirit first', r: [{ g: 1, s: 'He leaves the wine. Then he thinks what a waste, and goes back for it. The spirit was still drinking.' }] },
        { t: 'Tell him it’s only water', r: [{ g: 3, s: 'It was not only water. It was somebody’s home. His flute comes back up.' }] },
        { t: 'Offer to hold his flute', r: [{ g: 2, s: 'He leans over to drink, sees his own reflection and gives it a little wave. It waves back with the wrong hand.' }] }],
      x: 'He goes at once. He leaves you one long, wobbly note, and it is stuck in your head for a month.',
      why: 'Early Romans believed that spirits called numina lived in springs, woods and rivers. The poet Horace promised his favourite spring wine, flowers and a young goat.', src: 'Horace, Odes 3.13' },
    { t: 'The wrong god', who: 'Thumpus', now: 'the new Popa', look: '3', q: 'Thumpus swings the hammer. His farm has blight, his business is failing and his knee hurts. He only has money for one god. Which one do you send him to?',
      o: [{ t: 'Robigus', r: [{ g: 1, s: 'The blight clears up beautifully. The knee does not. It gives way on the temple steps, and there are a lot of steps.' }] },
        { t: 'Mercury', r: [{ g: 2, s: 'Business booms. He sells everything, including the ladder he is standing on.' }] },
        { t: 'Apollo', r: [{ g: 3, s: 'The knee is healed! He leaps in the air for joy. The hammer comes down first. Then he does.' }] }],
      x: 'He catches all nine in his mouth and bows. You clap. It seems polite.',
      why: 'Every god had a job. Robigus was for blight, Mercury for business and Apollo for healing, so you had to consult the right one for the right thing. Farmers praying about crops even named a First Plougher and a Second Plougher.', src: 'Section 3, The Many Roman Gods' },
    { t: 'What was the name again?', who: 'Listus', now: 'the new Keeper of the Lists', look: '4', q: 'Listus keeps the lists of gods’ names. In the middle of a very important prayer he goes blank. He looks at you. Everybody looks at you.',
      o: [{ t: 'Whisper, “Say all of them”', r: [{ g: 2, s: 'He does. It takes four days. At “and Hoer, and Raker” he sits down for a moment, and that is that.' }] },
        { t: 'Whisper, “Or whatever you like to be called”', r: [{ g: 1, s: 'Perfect. The god is flattered and sends a sign of thanks. It is lightning. It is meant kindly.' }] },
        { t: 'Whisper your best guess', r: [{ g: 3, s: 'You guess Bacchus. It was a prayer for water. It rains wine for an hour, and Listus never could say no.' }] }],
      x: 'He ticks each bean off on a list, finds that there are nine, and is finally at peace.',
      why: 'Getting a god’s name right really mattered. Romans listed every name they knew, or added “or by whatever other style you wish to be addressed” to be safe. Varro joked about people who ask Bacchus for water.', src: 'Section 4, Getting the name right' },
    { t: 'The bull has doubts', who: 'Slicius', now: 'the new Cultrarius', look: '5', q: 'It is sacrifice day. Slicius has the knife. The bull has stopped walking and is looking at you as if you could do something about this.',
      o: [{ t: 'Feed the bull and lead it gently', r: [{ g: 2, s: 'It trots up like a lamb. It is so fond of you now that when Slicius raises the knife, it sits on him.' }] },
        { t: 'Pull the rope', r: [{ g: 3, s: 'The bull pulls back. Then it lets go of the idea of being pulled. Slicius was standing behind you, and now he is in the next street.' }] },
        { t: 'Say you should buy another bull', r: [{ g: 1, s: 'Those are the rules, so he goes back to the market. He haggles. He faints at the price.' }] }],
      x: 'He slices every bean into neat, equal pieces, eats them and leaves. It is the tidiest haunting you have ever seen.',
      why: 'The animal had to go willingly. If it tried to get away, the sacrifice would not find favour with the gods, so you had to sell it back, buy another and start again.', src: 'Section 5, How to arrange a sacrifice' },
    { t: 'The chickens aren’t hungry', who: 'Cluckius', now: 'the new Pullarius', look: '6', q: 'Cluckius looks after the sacred chickens. The general wants to sail today, and the chickens won’t touch their cake. Cluckius asks you what to do.',
      o: [{ t: 'Tell the general the truth', r: [{ g: 1, s: 'The general thanks you and stays at home. Cluckius is so relieved that he eats the cake himself. It was very old cake.' }] },
        { t: 'Throw the chickens in the sea', r: [{ g: 3, s: 'The chickens float. Cluckius goes in after them. Cluckius does not float.' }] },
        { t: 'Starve them until tomorrow', r: [{ g: 2, s: 'In the morning they are extremely hungry, and Cluckius opens the cage with crumbs on his tunic.' }] }],
      x: 'He won’t eat them. You both wait. This is a very bad sign. Then he remembers that he is not a chicken, and off he goes.',
      why: 'If the sacred chickens wouldn’t eat, the gods were saying no. In the First Punic War, Claudius Pulcher threw them into the sea, saying “let them drink”. His expedition was a disaster.', src: 'Section 6, Consulting chickens' },
    { t: 'A vote is coming', who: 'Birdius', now: 'the new Augur', look: '7', q: 'Birdius the augur is about to declare the election open. A rich man would very much like it to be another day. He gives you a wink and a purse.',
      o: [{ t: 'Say you saw lightning', r: [{ g: 2, s: 'The election is off! Birdius goes outside to check. He stands on the highest place he can find, in a metal hat. Now there is lightning.' }] },
        { t: 'Give the purse to Birdius', r: [{ g: 3, s: 'He puts it in his toga with all the others. That evening he takes a short cut over the Tiber, by boat, and sits down.' }] },
        { t: 'Say the sky looks fine to you', r: [{ g: 1, s: 'He looks up to make sure. A stork is passing, and it has been a long flight.' }] }],
      x: 'He watches which way they fall and says it means a journey. He looks surprised, and then he goes on one.',
      why: 'Lightning could stop public business for the day, so it was easy to abuse. Caesar’s fellow consul Bibulus kept announcing that he was watching the sky, and he never failed to see lightning that nobody else saw.', src: 'Section 6; politics and religion, Section 7' },
    { t: 'Dinner for the dead', who: 'Stuffius', now: 'a Pontifex', look: '8', q: 'It is the festival of the dead. Stuffius the pontifex is meant to take a meal out to his ancestors’ tomb. He says he is busy, and asks you to do it.',
      o: [{ t: 'Take the food yourself', r: [{ g: 1, s: 'The ancestors love you. They ask who you are. They ask where Stuffius is. They go and fetch him.' }] },
        { t: 'Tell him he should go', r: [{ g: 2, s: 'He goes, and then he eats it all on the way. The ancestors have been waiting for that dinner since last February.' }] },
        { t: 'Forget all about it', r: [{ g: 3, s: 'At midnight there is a knock at his door. There are forty of them, and they have brought plates.' }] }],
      x: 'He asks if there is any sauce. There is not. He leaves in a huff, but he does leave.',
      why: 'At the Parentalia in February, families took small gifts to the tombs. Ovid says that when Rome once forgot, the dead came out and howled through the streets. All they wanted was some corn, salt, violets and bread soaked in wine.', src: 'Ovid, Fasti; Section 7' },
    { t: 'Ninety-four and very well, thank you', at: 'doc', who: 'Longus', now: 'Pontifex Maximus', look: '7', q: 'Longus has been Pontifex Maximus for longer than anyone can remember. He is ninety-four. He runs up the stairs. You are the only person who can take over, and he has just asked you what you would like for your birthday.',
      o: [{ t: '“Your job, please”', r: [{ g: 1, s: '“About time,” he says. “I’ve been waiting for one of you to ask.” He hands you the hat, sits down, and is dead before the cake comes.' }] },
        { t: '“Nothing, thank you”', r: [{ g: 2, s: '“Such good manners,” he says, and pats your head. That is the hand he was holding the banister with.' }] },
        { t: '“A pony”', r: [{ g: 3, s: 'He gets you one. He insists on riding it first, to make sure that it is safe. It is not safe.' }] }],
      x: 'He takes the beans, and winks, and tells you that the secret name of Rome is written inside the hat.',
      why: 'The Pontifex Maximus was the chief priest of Rome, in charge of public rules, private sacrifices and the Vestal Virgins. Julius Caesar used bribery and alliances to win the job. In real life all these jobs went to men: some sacrifices did not even allow women to watch.', src: 'Section 7; Cato, On Agriculture 83' }
  ],
  live: st => [{ k: 'Following me around', v: (n => n ? n + ' ghost' + (n > 1 ? 's' : '') : 'nobody, yet')(st.ghosts.filter(g => !g.quiet).length) }],
  panel: st => st.ghosts.length ? '<h3 style="margin-top:14px">Following you around</h3>' + BG.tags(st.ghosts.map(g => [g.who + (g.quiet ? '' : ' · ' + ['', 'huffy', 'cross', 'furious'][g.g]), g.quiet ? 'off' : g.g > 2 ? 'hot' : ''])) : '',
  end(st) {
    const L = st.ghosts.filter(g => !g.quiet), n = L.length, g = L.reduce((a, x) => a + x.g, 0);
    const why = 'At the Lemuria in May, the head of the house got up at midnight, washed, and spat out nine black beans, saying “with these I ransom me and mine”. The ghosts ate them. Then a loud gong told them to go (Section 7).';
    if (!n) return { t: 'A good night’s sleep', s: 'You are Pontifex Maximus, and every ghost has had its beans. The temple is silent. Down in the courtyard there is a new girl with a broom. She is looking at your sandals.', why };
    if (g <= 8) return { t: 'Pontifex Maximus and friends', s: `You are Pontifex Maximus. ${n === 1 ? 'One ghost still comes' : n + ' ghosts still come'} to every meeting and ${n === 1 ? 'sighs' : 'sigh'} when you speak. You could do with more beans.`, why };
    return { t: 'Standing room only', s: `You are Pontifex Maximus, and ${n} dead colleagues live in your bedroom. They argue about whose fault it was. They have agreed that it was yours. You know what they want. It is small and black, and there are nine of them.`, why };
  },
  pic(st, w) {
    const L = st.ghosts.filter(g => !g.quiet).slice(-7), k = '#140e0b', top = st.n >= 9;
    const ghost = (g, i) => { const x = [38, 162, 20, 180, 52, 150, 100][i], y = [70, 62, 118, 112, 30, 26, 18][i];
      return `<g transform="translate(${x} ${y})" opacity=".9"><path d="M-13 14V-4a13 13 0 0 1 26 0v18l-6-5-7 5-7-5z" fill="#fff" stroke="${k}" stroke-width="2"/><circle cx="-5" cy="-3" r="2"/><circle cx="5" cy="-3" r="2"/>${g.g > 2 ? `<path d="M-9-9l6 3M9-9l-6 3" stroke="${k}" stroke-width="2"/><path d="M-4 5q4-4 8 0" fill="none" stroke="${k}" stroke-width="2"/>` : `<ellipse cy="4" rx="2.5" ry="3"/>`}</g>`; };
    return `<svg viewBox="0 0 200 180" width="${w}" height="${Math.round(w * .9)}" aria-hidden="true"><path d="M30 60L100 22l70 38z" fill="#e3d6c2" stroke="${k}" stroke-width="2"/><path d="M36 60h128v8H36z" fill="#d9c9b0"/>${[44, 72, 120, 148].map(x => `<path d="M${x} 68h10v84h-10z" fill="#efe6d6" stroke="#b9a88f"/>`).join('')}<path d="M20 152h160v10H20zM10 162h180v12H10z" fill="#d9c9b0" stroke="${k}"/>`
      + `${L.map(ghost).join('')}<g><path d="M82 152l5-46h26l5 46z" fill="${st.n > 5 ? '#fff' : '#cf7a3c'}" stroke="${k}" stroke-width="2"/>${st.n > 6 ? '<path d="M88 106l22 46" stroke="#7b2d5b" stroke-width="5"/>' : ''}<circle cx="100" cy="90" r="16" fill="#e8b98f" stroke="${k}" stroke-width="2"/><path d="M84 88q2-16 16-16t16 16q-8-8-16-8t-16 8z" fill="#5a3418"/>${top ? `<path d="M88 76q12-22 24 0z" fill="#fff" stroke="${k}" stroke-width="2"/><path d="M100 60v-8" stroke="${k}" stroke-width="3"/>` : ''}<circle cx="94" cy="91" r="2"/><circle cx="106" cy="91" r="2"/><path d="M95 98q5 ${L.length > 3 ? -3 : 4} 10 0" fill="none" stroke="${k}" stroke-width="2"/>${st.n ? '' : `<path d="M124 82v64" stroke="#8a4a1c" stroke-width="4"/><path d="M116 144h16l4 12h-24z" fill="#d8a24a" stroke="${k}"/>`}<path d="M84 154h13M103 154h13" stroke="#8a4a1c" stroke-width="5"/></g></svg>`;
  }
});
