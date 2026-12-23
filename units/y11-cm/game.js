/* badge-game · Creation Myths (Year 11): "Something Is Eating the Universe". The shared part is units/badge-game.js (read its notes first).
   You are a speck in the gap, and you are hungry. Every meal makes you bigger, but b = how much trouble it is inside you. When the
   trouble in your belly goes over LIMIT, everything comes back up, last in first out, like Kronos (1.8). A page's self-check lets you
   chew a meal, which takes 2 off its trouble. pick.m = this meal was the one that brought it all up (fixed when you choose). */
(() => {
const LIMIT = 9;
const trouble = st => st.belly.reduce((a, d) => a + (d.chewed ? Math.max(0, d.b - 2) : d.b), 0);
(window.badgeGame || (s => (window.BADGE_STORIES = window.BADGE_STORIES || []).push(s)))({
  unit: 'y11-cm', n: 25, points: 'crumbs', name: 'Something Is Eating the Universe', unitName: 'Creation Myths', yearName: 'Year 11 · Beliefs',
  lead: 'In the beginning there was a gap, and in the gap there was a speck. The speck was you, and you were starving. Every page you send makes you bigger. Mind what you swallow: some of it kicks.',
  ranks: [
    ['A Speck', 'You are the smallest thing there is. To be fair, there isn’t much else yet.'],
    ['A Crumb', 'You could now be seen, if anybody had eyes.'],
    ['A Smell', 'The gods can’t find you, but they have started opening windows.'],
    ['A Nuisance', 'You have been mentioned on Olympus. The word they used was “it”.'],
    ['A Small Monster', 'You have teeth. You aren’t sure how many. They keep arriving.'],
    ['A Proper Monster', 'Heroes have started asking where you live.'],
    ['Titan-sized', 'You sat on a mountain. It is now a plain.'],
    ['World Serpent-ish', 'You go all the way round the world and can almost reach your own tail.'],
    ['Bigger Than the Sky', 'You wear the sky as a hat, and it’s tight.'],
    ['Everything', 'There is nothing left that isn’t you.']
  ],
  start: () => ({ belly: [], up: 0, last: [] }),
  mark: (S, k, st) => trouble(st) + S.o[k].r[0].b > LIMIT ? 1 : 0,
  step(st, S, p, o, r) {
    const d = { n: r.n, b: r.b, chewed: p.x != null }; st.last = [];
    if (p.m) { st.last = [d].concat(st.belly.slice().reverse()); st.belly = []; st.up++; } else st.belly.push(d);
  },
  extra: { name: 'You chewed', locked: 'You swallowed that whole. Tick the self-check on your pages and you can go back and chew.',
    can: (S, p) => !p.m, label: (S, p) => `Chew it properly: ${S.o[p.c].r[0].n}`,
    text: (S, p) => ['Forty times, like your grandmother told you. It stops wriggling.', 'It says “ow”, and then something rude, and then nothing.', 'Much better. It settles down next to the others and they start a card game.', 'You find a bone. You find a sandal. You decide to stop looking.'][p.x % 4] },
  said: (S, p, o, r, st) => p.m ? 'Oh dear. It all comes back up, last thing first: ' + st.last.map(d => d.n).join(', ') + '. You are still just as big, but your belly is empty and everyone is staring.'
    : trouble(st) > LIMIT - 3 ? 'Your stomach makes a noise like two mountains arguing. You don’t have room for much more trouble.' : '',
  stages: [
    { t: 'There is nothing to eat', look: '1.1', q: 'There is a gap. In the gap there is nothing. You look at the menu.',
      o: [{ t: 'Eat the nothing', r: [{ n: 'some nothing', b: 1, s: 'It tastes of nothing, but there is lots of it. You feel full of emptiness.' }] },
        { t: 'Lick the edge of the gap', r: [{ n: 'an edge', b: 3, s: 'The gap now has no edge. Things are going to fall in for ever. Sorry, things.' }] }],
      why: 'Hesiod says that Chaos came first. The Greek word really means a gap or chasm: a place with no footing, where something could then exist.', src: 'Hesiod, Theogony 116; Section 1.2' },
    { t: 'Darkness, with a side of light', look: '1.3', q: 'Two mists drift past, one black and one bright. They are father and son, and they aren’t speaking.',
      o: [{ t: 'The black one', r: [{ n: 'Darkness', b: 2, s: 'It’s chewy. Now, when you yawn, it gets dark for miles. Night drives past in her chariot, looking for her husband. You keep your mouth shut.' }] },
        { t: 'The bright one', r: [{ n: 'Brightness', b: 3, s: 'You glow. You can’t sleep, because you can see through your own eyelids.' }] }],
      why: 'Erebos (Darkness) and Nyx (Night) were the first husband and wife. Their children were Aether (Brightness) and Hemera (Day), and the two couples take turns to cover the earth.', src: 'Hesiod, Theogony 122–125' },
    { t: 'Something smells of barbecue', look: '1.5', q: 'Prometheus has cut up an ox and made two parcels. He is smiling far too much. Zeus isn’t here yet, so you go first.',
      o: [{ t: 'The shiny white fatty parcel', r: [{ n: 'a parcel of bones', b: 4, s: 'It’s bones. It’s all bones. They have stuck together inside you, and they are doing a little dance.' }] },
        { t: 'The disgusting stomach parcel', r: [{ n: 'the best bits of an ox', b: 1, s: 'It’s all the good meat! Prometheus’ face falls. “That was the trick,” he whispers.' }] }],
      why: 'Prometheus hid the good meat inside the ox’s stomach and wrapped the bones in lovely white fat. Zeus was handed the bones, and hid fire from humans as a punishment.', src: 'Hesiod, Theogony 535–569' },
    { t: 'Baby food', look: '1.8', q: 'Kronos is eating his own children again. While he burps, you see two things on the table: a bundle in a blanket, and his big jagged sickle.',
      o: [{ t: 'Swallow the bundle', r: [{ n: 'a rock in a blanket', b: 2, s: 'It’s a rock. Who wraps up a rock? Rhea shakes her head at you, very hard, and goes to find another rock.' }] },
        { t: 'Swallow the sickle', r: [{ n: 'a sickle', b: 5, s: 'You know at once that this was a mistake. You are going to have to sit very, very still.' }] }],
      why: 'Kronos swallowed each baby so that none of them could overthrow him. Rhea gave him a stone in baby clothes instead of Zeus. Later he vomited it all up, and the stone came out first because it went in last.', src: 'Hesiod, Theogony 459–501' },
    { t: 'A war with snacks', look: '1.9', q: 'The gods and the Titans have been fighting for ten years. Nobody is watching the food table, or the edges of the battlefield.',
      o: [{ t: 'A Hundred-Hander', r: [{ n: 'someone with a hundred hands', b: 4, s: 'He goes down waving. All of them. Now you are being tickled from the inside, and he has fifty heads and they all have opinions.' }] },
        { t: 'One of Typhoeus’ snake heads', r: [{ n: 'a barking snake head', b: 2, s: 'He has a hundred, so he won’t miss it. It hisses, then it moos, then it barks like a puppy. Your tummy is now very embarrassing in meetings.' }] }],
      why: 'Zeus won the war once he freed the Hundred-Handers, who had fifty heads each. Then he fought Typhoeus alone. Its hundred snake heads could bellow like a bull, roar like a lion and yelp like puppies.', src: 'Hesiod, Theogony 617–700, 820–868' },
    { t: 'Festival day in Athens', look: '1.12', q: 'The Greeks are holding a parade. There is a beautiful new robe for Athena, and there are young men running with fire.',
      o: [{ t: 'The robe', r: [{ n: 'Athena’s new robe', b: 3, s: 'Delicious, but it has giants woven into it, and they have carried on fighting. Athena would like a word.' }] },
        { t: 'A torch', r: [{ n: 'a lit torch', b: 3, s: 'You win the race, in a way. Smoke comes out of your ears. Prometheus gives you a thumbs up from his rock.' }] }],
      why: 'At the Panathenaia, Athena was given a new robe showing the gods fighting the giants. Athens also held torch races, probably in honour of Prometheus and the gods of fire.', src: 'Section 1.12' },
    { t: 'You cross to the cold side', look: '2.1', q: 'You have run out of Greece. Up north there is another gap, with ice in it. There is a giant asleep in the slush, and a cow.',
      o: [{ t: 'Share the cow’s salty ice', r: [{ n: 'a salty ice block with hair in it', b: 2, s: 'You lick. She licks. There’s a hair. There’s a head. You swallow quickly, before he can introduce himself.' }] },
        { t: 'Drink from the giant’s armpit', r: [{ n: 'armpit giants', b: 4, s: 'You thought it was a stream. It was sweat, and it had people in it. Small, angry ones. They are setting up a village.' }] }],
      why: 'Giants really did grow from the sweat under Ymir’s arm. The cow Audhumla fed him, and as she licked the salty ice she uncovered Buri, the first of the gods: hair on day one, head on day two.', src: 'Prose Edda 5–6' },
    { t: 'Leftovers', look: '2.3', q: 'Odin and his brothers have made a whole world out of Ymir, and they have been very careful to use every bit of him. There are a few bits still on the bench.',
      o: [{ t: 'A cloud', r: [{ n: 'a cloud (it was brain)', b: 2, s: 'It’s brain. You’ve just eaten a thought. The thought was “Don’t eat me.”' }] },
        { t: 'An eyebrow', r: [{ n: 'a giant eyebrow', b: 3, s: 'That was the fence that kept the giants out. It tickles, and your stomach now looks surprised.' }] }],
      why: 'Odin and his brothers made the sea from Ymir’s blood, the rocks from his bones, the sky from his skull and the clouds from his brains. His eyebrows became the wall round Midgard, where people live.', src: 'Prose Edda 8' },
    { t: 'Loki’s children', look: '2.5', q: 'The gods are throwing out Loki’s children. There’s a snake going into the sea, and a wolf that needs feeding. “Could you just hold this?” says a god.',
      o: [{ t: 'Swallow the snake', r: [{ n: 'the Midgard Serpent', b: 5, s: 'It keeps coming. It’s been three days. You have finally reached the end, and the end is biting itself.' }] },
        { t: 'Swallow the wolf’s dinner', r: [{ n: 'a wolf’s dinner', b: 1, s: 'Lovely. The wolf stops growing. He looks at you. He never forgets a face, and he will be free one day.' }] }],
      why: 'Loki’s three children were Fenrir the wolf, the Midgard Serpent, which grew until it circled the world and bit its own tail, and Hel, who rules the dead.', src: 'Prose Edda 34–35' },
    { t: 'The gods’ favourite game', look: '2.6', q: 'The gods are throwing things at Baldur, because nothing can hurt him. Loki hands you a plate with two things on it and says, “You look hungry.” He never does anything nice.',
      o: [{ t: 'The little green twig', r: [{ n: 'a sprig of mistletoe', b: 1, s: 'Loki goes white. “I needed that,” he says. He will have to go and cut another one. You have held up the end of the world by about a quarter of an hour.' }] },
        { t: 'The bowl of something that hisses', r: [{ n: 'a bowl of snake venom', b: 4, s: 'You shake so hard that a mountain falls over. Loki takes notes.' }] }],
      why: 'Everything swore not to hurt Baldur except the mistletoe, which seemed too young to ask. Loki made it into a weapon. He was tied up under a dripping snake, and when the venom hits his face, he shakes and we get earthquakes.', src: 'Prose Edda 50 and 54' },
    { t: 'The last buffet', look: '2.9', q: 'It’s Ragnarok. The ground is shaking, and everyone is too busy to eat. A wolf is about to swallow the sun. A strange pale ship is coming in to land.',
      o: [{ t: 'Get to the sun first', r: [{ n: 'the sun', b: 4, s: 'You win by a mouthful. The wolf sits down and cries. You can see all your ribs from the outside.' }] },
        { t: 'Eat the ship', r: [{ n: 'a ship made of toenails', b: 3, s: 'Crunchy. What an unusual wood. It’s not wood. IT’S NOT WOOD.' }] }],
      why: 'At Ragnarok a wolf swallows the sun, and the giants arrive on the ship Naglfar, which is made from the fingernails and toenails of the dead.', src: 'Section 2.9; Prose Edda 55' },
    { t: 'After the end', look: '2.11', q: 'Nearly everything is dead or on fire. On the battlefield you find one enormous shoe and one enormous sword.',
      o: [{ t: 'The shoe', r: [{ n: 'Vidar’s shoe', b: 2, s: 'It’s made of every scrap of leather anyone ever threw away. It tastes of feet. All of them.' }] },
        { t: 'The sword', r: [{ n: 'Surt’s flaming sword', b: 5, s: 'It is brighter than the sun, it is on fire, and you have just put it in your mouth. Nobody made you.' }] }],
      why: 'Vidar avenges Odin by putting his great shoe on the wolf’s lower jaw. It is made from the leather scraps that shoemakers cut off. Surt, leader of the fire giants, then burns the world with his sword.', src: 'Section 2.9; Prose Edda 56' },
    { t: 'Souvenirs', look: '2.13', q: 'A thousand years later, some humans have written it all down and are selling jewellery. You are almost too big to see the shop.',
      o: [{ t: 'A tiny silver hammer', r: [{ n: 'a hammer necklace', b: 3, s: 'It is meant to protect people from giants. You are now a giant. It is doing its best.' }] },
        { t: 'Snorri’s book', r: [{ n: 'the whole story so far', b: 2, s: 'You swallow the story of everything you have ever swallowed. For a moment you are inside yourself, waving.' }] }],
      why: 'More than a thousand hammer pendants have been found across the Viking world. The Prose Edda was put together around 1220 by Snorri Sturluson, a Christian, about two centuries after Iceland converted.', src: 'Section 2.13' },
    { t: 'One thing left', at: 'doc', look: '2.11', q: 'You have eaten the universe. It is very quiet. There is only one thing left, and it is a small voice in your tummy that says, “Hello? Can we come out now?”',
      o: [{ t: 'Open your mouth', r: [{ n: 'your pride', b: 0, s: 'Out comes light, then sea, then green grass, then a very annoyed cow. Two people climb out of a wood and ask what day it is. You have made a world. It’s a bit damp.' }] },
        { t: 'Keep your mouth shut', r: [{ n: 'the last word', b: 9, s: 'You hold it in. You hold it in some more. Somewhere in the dark there is a gap, and in the gap a very small speck wakes up. It’s hungry.' }] }],
      why: 'There are two versions of the end of Ragnarok. In the older one there is nothing left but the void. In the later one, probably shaped by Christianity, a green new world rises from the sea.', src: 'Section 2.11' }
  ],
  live: st => [{ k: 'In my belly', v: st.belly.length ? st.belly.length + ' thing' + (st.belly.length > 1 ? 's' : '') + (trouble(st) > LIMIT - 3 ? ', and it hurts' : '') : 'nothing. Starving' }],
  panel: st => BG.meter('Trouble in your belly', trouble(st), LIMIT, `${trouble(st)} of ${LIMIT}`) + (st.belly.length ? BG.tags(st.belly.map(d => [d.n + (d.chewed ? ' (chewed)' : ''), d.b > 3 && !d.chewed ? 'hot' : ''])) : '<p class="bg-msg">Your belly is empty.</p>') + (st.up ? `<p class="bg-msg" style="margin:10px 0 0">Times it has all come back up: <b>${st.up}</b></p>` : ''),
  end(st) {
    const made = !st.last.some(d => d.n === 'the last word') && !st.belly.some(d => d.n === 'the last word');
    const manners = !st.up ? 'You kept every single thing down until then. Kronos wants to know how.' : st.up === 1 ? 'You were only sick once, which is what Kronos managed.' : `You were sick ${st.up} times. Kronos has sent a card.`;
    return made ? { t: 'A new world, slightly chewed', s: `The new world is green and lovely, and nobody asks where it came from. ${manners}` } : { t: 'Back to the gap', s: `There is nothing again, and it is all yours. ${manners}` };
  },
  pic(st, w) {
    const k = '#140e0b', s = Math.min(1, .25 + st.n * .055), rx = 82 * s, ry = 72 * s, cy = 160 - ry, t = trouble(st), eye = Math.max(3, 13 * s);
    return `<svg viewBox="0 0 200 180" width="${w}" height="${Math.round(w * .9)}" aria-hidden="true"><rect width="200" height="180" rx="12" fill="#1d1a2b"/>${[[20, 25], [60, 14], [150, 22], [182, 50], [16, 90], [186, 110], [100, 10]].slice(0, Math.max(1, 7 - Math.floor(st.n / 2))).map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2" fill="#f3ecdc"/>`).join('')}`
      + `<path d="M${100 - rx} ${cy + ry}q${-rx * .2} ${-ry * 2.2} ${rx} ${-ry * 2}t${rx} ${ry * 2}q${-rx * .5} ${12 * s} ${-rx} 0t${-rx} 0z" fill="${t > LIMIT - 3 ? '#8fae5a' : '#cf7a3c'}" stroke="#f3ecdc" stroke-width="2"/><circle cx="${100 - eye * 1.4}" cy="${cy - ry * .4}" r="${eye}" fill="#fff"/><circle cx="${100 + eye * 1.4}" cy="${cy - ry * .4}" r="${eye}" fill="#fff"/><circle cx="${100 - eye * 1.2}" cy="${cy - ry * .4}" r="${eye * .45}"/><circle cx="${100 + eye * 1.6}" cy="${cy - ry * .4}" r="${eye * .45}"/>`
      + (st.n ? `<path d="M${100 - rx * .45} ${cy}q${rx * .45} ${t > LIMIT - 3 ? -ry * .3 : ry * .45} ${rx * .9} 0" fill="${t > LIMIT - 3 ? 'none' : k}" stroke="${k}" stroke-width="3"/>${t > LIMIT - 3 ? '' : `<path d="M${100 - rx * .2} ${cy + 1}l${6 * s} ${10 * s} ${6 * s} ${-9 * s}M${100 + rx * .1} ${cy + 1}l${6 * s} ${10 * s} ${6 * s} ${-9 * s}" fill="#fff"/>`}` : '')
      + st.belly.slice(-6).map((d, i) => `<circle cx="${100 + (i % 3 - 1) * rx * .4}" cy="${cy + ry * (.42 + (i > 2 ? .28 : 0))}" r="${Math.max(2, 7 * s)}" fill="${d.b > 3 && !d.chewed ? '#b3321e' : '#f0d9b5'}" stroke="${k}"/>`).join('') + '</svg>';
  }
});
})();
