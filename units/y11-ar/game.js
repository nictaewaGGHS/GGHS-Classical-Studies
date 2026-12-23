/* badge-game · Argonautika (Year 11, exam unit): "I Was Definitely There". The shared part is units/badge-game.js (read its notes first).
   You rowed on the worst bench of the Argo, and now you tell the tale in the harbour bar. Three ways to tell each part: the truth, a
   stretch, or a whopper (k = the kleos it earns if they believe you). Results are [believed, caught]. A bigger lie is likelier to be
   caught; full marks in the topic quiz give you a witness, who makes people likelier to believe you. "What's real" always gives the poem. */
(() => {
const CHANCE = { 1: 1, 3: .65, 6: .4 }, WITNESS = .25;
const witness = (S, c) => c.ten(S);
(window.badgeGame || (s => (window.BADGE_STORIES = window.BADGE_STORIES || []).push(s)))({
  unit: 'y11-ar', n: 22, name: 'I Was Definitely There', unitName: 'Argonautika', yearName: 'Year 11 · Myth',
  lead: 'You are the Argonaut nobody remembers. You had the worst bench, next to the bucket. Now you’re home, and the harbour bar gives a free dinner to anyone with a good story. Orpheus is in the corner, and he remembers everything.',
  ranks: [
    ['The Bucket', 'Not the person with the bucket. They think you are the bucket.'],
    ['Bench 50, Wet End', 'You have an oar! It’s short.'],
    ['Bench 40, Behind a Tall Person', 'You have seen the back of one hero’s head for two hundred miles.'],
    ['Bench 30, Dry on Tuesdays', 'Somebody asked your name, and wrote it down wrong.'],
    ['Bench 20, Middle of the Boat', 'You are allowed to join in the songs.'],
    ['Bench 10, Near the Snacks', 'People save you a seat. It might be a trick. It isn’t.'],
    ['Herakles’ Old Bench', 'It’s empty, because they forgot him in Mysia. There is a dent. You fit in the dent four times.'],
    ['Lookout', 'You shout “rock!” and people listen.'],
    ['Next to Jason', 'He sighs, he stares at the ground, and he asks what you think.'],
    ['In the Poem', 'Apollonius has given you a whole line. It’s a good one.']
  ],
  start: () => ({ k: 0, caught: 0, nick: [], big: 0 }),
  roll: (S, i, c) => Math.random() < CHANCE[S.o[i].r[0].k] + (witness(S, c) ? WITNESS : 0) ? 0 : 1,
  step(st, S, p, o, r) { if (r.nick) { st.caught++; st.nick.push(r.nick); } else { st.k += r.k; if (r.k === 6) st.big++; } },
  before: (S, c) => witness(S, c) ? '<div class="bg-why"><b>You have a witness.</b> You got 10 out of 10 in this part’s topic quiz. The person on the next stool says, “It’s true, I was there too,” whatever you say. People are more likely to believe you.</div>' : '<p class="bg-msg">Nobody here will back you up. Get 10 out of 10 in this part’s topic quiz before you choose, and you will have a witness.</p>',
  said: (S, p, o, r) => r.nick ? `Caught! From now on they call you “${r.nick}”.` : `They believe you. +${r.k} kleos.`,
  stages: [
    { no: 1, t: 'The man with one shoe', look: '1.1', q: '“Start at the beginning,” says the barman. “How did this whole trip come about?” Everyone leans in.',
      o: [{ t: '“A king was scared of a man with one sandal”', r: [{ k: 1, s: '“Of a shoe?” They think it’s a silly way to start a story, but Orpheus nods, so it must be true. You get some bread.' }, { k: 1, s: '' }] },
        { t: '“Jason lost his sandal, and I dived in to look for it”', r: [{ k: 3, s: '“What a friend!” Somebody buys you olives.' }, { nick: 'Sandal Girl', s: '“In winter?” says Orpheus. “In a flood?” You say you’re a strong swimmer. He asks you to show them. The harbour is right there.' }] },
        { t: '“It was MY sandal”', r: [{ k: 6, s: 'There’s a gasp. A child asks to touch your foot. You let her.' }, { nick: 'Two Shoes', s: 'Everybody looks at your feet. You’re wearing both.' }] }],
      why: 'Pelias had been warned about a man wearing only one sandal. Jason lost one in the mud of the river Anauros on his way to a feast, so Pelias sent him on a voyage he hoped would kill him.', src: 'Argonautika, Book 1 (Proem)' },
    { no: 2, t: 'Two very large oxen', look: '1.3', q: '“So you all just jumped in and rowed?” “No,” you say. “First there was a sacrifice.”',
      o: [{ t: '“I held some barley”', r: [{ k: 1, s: 'A farmer says that barley is very important. You talk about barley for a while. You get soup.' }, { k: 1, s: '' }] },
        { t: '“I helped Herakles with his ox”', r: [{ k: 3, s: '“What was he like?” Big, you say. Smelly. Good with oxen. All of that is true, so it goes well.' }, { nick: 'Ox Helper', s: '“Helped how?” says Orpheus. “He hit it once.” You say you did the encouraging.' }] },
        { t: '“They voted for ME as leader, but I said no”', r: [{ k: 6, s: '“So modest!” You look at the floor, modestly. You get the good fish.' }, { nick: 'Not the Captain', s: '“That was Herakles,” says everybody, all together. It’s the most famous bit.' }] }],
      why: 'The crew’s eyes went straight to Herakles, but he refused and told them to choose Jason. Then Jason sacrificed to Apollo: Herakles felled one ox with a single blow, and Ankaios cut the other one’s neck.', src: 'Argonautika 1.329–449' },
    { no: 3, t: 'Too many arms', look: '1.5', q: 'You get to the giants. You wave your arms about, to show them the arms.',
      o: [{ t: '“I stayed on the ship and shouted”', r: [{ k: 1, s: '“Somebody has to,” says an old sailor. He has done a lot of shouting. You split a pie.' }, { k: 1, s: '' }] },
        { t: '“I threw one of their rocks back”', r: [{ k: 3, s: '“Did you hit one?” “I hit A rock,” you say. They like that.' }, { nick: 'Pebble', s: '“Show us,” says the barman, and points at the rock that holds the door open. You can’t lift it. You can’t even hug it.' }] },
        { t: '“I tied their arms together. All of them”', r: [{ k: 6, s: 'You show them the knot. It’s a good knot. People will be using it for years.' }, { nick: 'Knots', s: '“Which arms?” says Orpheus. “Whose? In what order?” You have not thought this through.' }] }],
      why: 'At Kyzikos the many-armed Earthborn giants tried to trap the Argo by blocking the harbour with rocks. Herakles was guarding the ship with the younger men, and shot many of them down until the others came back.', src: 'Argonautika 1.989–1011' },
    { no: 4, t: 'The rowing competition', look: '1.6', q: '“Were you any good at rowing?” asks someone at the back. It goes quiet. Orpheus puts down his cup.',
      o: [{ t: '“I gave up after ten minutes”', r: [{ k: 1, s: 'They laugh, but nicely. Everyone in the end gave up, you say. Everyone except one.' }, { k: 1, s: '' }] },
        { t: '“I came second to Herakles”', r: [{ k: 3, s: 'Second to Herakles! They feel the muscle in your arm. They are very kind about it.' }, { nick: 'Second Place', s: '“There were about fifty of us,” says Orpheus. “We all came second. We were all lying down.”' }] },
        { t: '“His oar broke. Mine didn’t”', r: [{ k: 6, s: 'The roof nearly comes off. Somebody gives you an oar to sign.' }, { nick: 'Splinter', s: '“Yours didn’t break,” says Orpheus, “because you had put it down.”' }] }],
      why: 'With no wind, the heroes raced to see who could row longest. When everyone else was worn out, Herakles pulled the ship alone, until his oar snapped and he fell over sideways. He went to find a new one, and the Argo left without him.', src: 'Argonautika 1.1126–1175' },
    { no: 5, t: 'The worst dinner in the world', look: '2.2', q: 'They’re eating now, so it’s the perfect time to tell them about Phineus and the Harpies.',
      o: [{ t: '“It stank. I put a peg on my nose”', r: [{ k: 1, s: 'You describe the smell. Nobody finishes their soup, so you get six soups.' }, { k: 1, s: '' }] },
        { t: '“I chased a Harpy with a broom”', r: [{ k: 3, s: 'You do the voice. You do the wings. A baby laughs, then cries, then laughs.' }, { nick: 'Broom', s: '“They can fly,” says Orpheus. “Up,” he adds.' }] },
        { t: '“I taught one to sit”', r: [{ k: 6, s: '“What was it called?” “Susan,” you say, without even blinking. They will talk about Susan for ever.' }, { nick: 'Susan', s: '“Whistle for it, then,” says the barman. You whistle. Everybody waits. A seagull comes in and steals your bread.' }] }],
      why: 'Phineus told people too much of Zeus’ mind, so Harpies snatched his food and left a foul stench on the rest. Zetes and Kalais, who could fly, would only chase them off after he swore that the gods wouldn’t be angry.', src: 'Argonautika, Book 2 (Phineus)' },
    { no: 6, t: 'Birds that shoot back', look: '2.4', q: 'Next came the island of the birds. They fired their own feathers at you, like arrows. You have a small scar. It’s from a different day.',
      o: [{ t: '“I hid under a shield with my eyes shut”', r: [{ k: 1, s: '“Very sensible,” says a grandmother, and gives you a blanket.' }, { k: 1, s: '' }] },
        { t: '“I kept a feather” (you hold up a feather)', r: [{ k: 3, s: 'They pass it round. It’s from a duck. It’s a sharp duck.' }, { nick: 'Duck', s: 'It quacks. No. The duck behind you quacks. It has followed you in, and it wants its feather.' }] },
        { t: '“I wore the feathers and flew home for lunch”', r: [{ k: 6, s: 'You flap. They cheer. You nearly take off.' }, { nick: 'Icarus', s: '“That’s somebody else’s story,” says Orpheus, “and it doesn’t end with lunch.”' }] }],
      why: 'On the island of Aretias the crew drove off birds that shot their feathers like arrows. There they met Phrixos’ shipwrecked sons, and Jason gave them food and clothes at once, because Zeus watches over strangers.', src: 'Argonautika, Book 2 (Aretias)' },
    { no: 7, t: 'Dinner with a very angry king', look: '3.3', q: 'You tell them about Aietes’ palace. Hot baths, a banquet, and a host who wanted to chop your hands off.',
      o: [{ t: '“I ate as fast as I could”', r: [{ k: 1, s: 'Good thinking, they agree. Once you’ve eaten a man’s dinner, he can’t kill you. You get more bread, to be on the safe side.' }, { k: 1, s: '' }] },
        { t: '“I kicked Jason under the table to make him be polite”', r: [{ k: 3, s: '“THAT’S why he looked at the floor!” Everything makes sense to them now.' }, { nick: 'Kicker', s: '“You were at the ship,” says Orpheus. “Only a few of us went.” You say you have very long legs.' }] },
        { t: '“I told the king to calm down”', r: [{ k: 6, s: '“And did he?” “For about a minute,” you say. It’s the “about a minute” that does it.' }, { nick: 'Calm Down', s: 'The barman’s wife laughs so hard that she has to go outside. “Tell a king to calm down,” you hear. “With all her hands on!”' }] }],
      why: 'Aietes said that if they had not already eaten at his table he would have cut out their tongues and chopped off their hands. Even he was afraid to break xenia, the rules between guest and host that Zeus protects.', src: 'Argonautika, Book 3 (Aietes’ palace)' },
    { no: 8, t: 'A bird falls out of the sky', look: '3.4', q: 'The crew had no plan at all. Then a dove being chased by a hawk fell straight into Jason’s lap.',
      o: [{ t: '“I thought the bird was a nice surprise”', r: [{ k: 1, s: '“It was a SIGN,” they tell you, and explain it. You nod. You get cheese for listening.' }, { k: 1, s: '' }] },
        { t: '“I knew what it meant before Mopsos did”', r: [{ k: 3, s: '“So what did it mean?” Love, you say, wisely. Everyone sighs. Well done.' }, { nick: 'Prophet', s: '“Then what does THIS mean?” asks Orpheus, and points at the seagull. You say it means rain. It means it wants your bread.' }] },
        { t: '“I threw the bird”', r: [{ k: 6, s: 'Silence. Then a whisper: “She threw the sign.” Three people move their stools closer. Two move further away.' }, { nick: 'Bird Thrower', s: 'The priest at the next table stands up. You talk about something else for a bit.' }] }],
      why: 'The hawk crashed into the ship’s stern and the dove landed safely on Jason. Mopsos said it was the gods telling them to win Medea’s help, with Aphrodite on their side. Idas was disgusted: he wanted to fight.', src: 'Argonautika, Book 3 (A sign)' },
    { no: 9, t: 'Bulls. On fire', look: '3.6', q: 'This is the big one. Bronze hooves, fire coming out of their mouths, and a field full of teeth. The whole bar has gone quiet.',
      o: [{ t: '“I watched. It was very hot. Medea’s magic did it”', r: [{ k: 1, s: '“Medea did it?” Several women put their cups down and look at their husbands. You get a very large pudding.' }, { k: 1, s: '' }] },
        { t: '“I planted some of the teeth”', r: [{ k: 3, s: '“What grew?” “A dentist,” you say. It’s a terrible joke and they love it.' }, { nick: 'Tooth', s: '“How deep?” says a farmer. “How far apart?” You have never planted anything in your life, and it shows.' }] },
        { t: '“I rode one”', r: [{ k: 6, s: '“Weren’t you burned?” You roll up one sleeve and look at your arm for a long time. You say nothing. Genius.' }, { nick: 'Medium Rare', s: 'Orpheus puts his head on the table. His shoulders are shaking. He’s either laughing or crying.' }] }],
      why: 'Medea’s charm protected Jason and his weapons. He yoked Aietes’ bronze-hoofed, fire-breathing bulls, ploughed the field, sowed a serpent’s teeth and cut down the armed men who grew from them.', src: 'Argonautika, Book 3; Section 3.6' },
    { no: 10, t: 'The ship has something to say', look: '4.3', q: 'You tell them that one day the ship spoke. An actual plank, with an actual voice.',
      o: [{ t: '“I thought it was the person behind me”', r: [{ k: 1, s: '“What did it say?” That we were in a lot of trouble, you tell them. It was right, too. They’re quiet for a while. Somebody fills your cup.' }, { k: 1, s: '' }] },
        { t: '“I sat right next to that plank”', r: [{ k: 3, s: 'This one is nearly true. You were next to the bucket, and the bucket was near the plank. They knock on the bar, to see if it answers.' }, { nick: 'Plank', s: '“That’s the middle of the keel,” says Orpheus. “You were at the wet end.” He has drawn a map. Why does he have a map?' }] },
        { t: '“It asked for me by name”', r: [{ k: 6, s: 'You do the voice, very low and woody. A dog barks. Nobody will ever sit on a boat the same way again.' }, { nick: 'Woodworm', s: '“And what name was that?” asks Orpheus. You realise that nobody has ever asked. You realise you’re blushing.' }] }],
      why: 'Athena built a plank of sacred oak into the Argo. It cried out that Zeus was angry about the murder of Apsyrtos, and that there would be terrible storms until Circe had cleansed Jason and Medea.', src: 'Argonautika, Book 4 (Wrath of Zeus)' },
    { no: 11, t: 'The bronze giant', look: '4.5', q: 'Last story. It’s late, the lamps are low, and Talos is standing on the cliff with a rock in each hand.',
      o: [{ t: '“I hid. Medea beat him by looking at him”', r: [{ k: 1, s: '“Her again!” they say. “Why isn’t the poem about her?” You say you’ve been wondering that yourself. Orpheus writes it down.' }, { k: 1, s: '' }] },
        { t: '“I shouted, ‘Mind your ankle!’”', r: [{ k: 3, s: '“And then he looked down!” “And then he looked down,” you agree. What a team.' }, { nick: 'Ankles', s: '“You were under the bench,” says Orpheus. “You had the bucket on your head.” It’s true. It was a very good bucket.' }] },
        { t: '“I unscrewed him”', r: [{ k: 6, s: 'You show them a small bronze screw. It’s from the door. The door will fall off tomorrow, but by then you’ll be a legend.' }, { nick: 'Screw Loose', s: 'The barman looks at the screw. He looks at the door. The door falls off.' }] }],
      why: 'Talos was bronze all over except for one vein at his ankle. Medea put a spell on his eyes, and he scraped his ankle on a sharp rock. The ichor ran out of him like melted lead, and he fell.', src: 'Argonautika, Book 4 (Talos)' }
  ],
  live: st => [{ k: 'Kleos', v: String(st.k) }, { k: 'Known as', v: st.nick.length ? st.nick[st.nick.length - 1] : 'an honest woman, so far' }],
  panel: st => BG.meter('Kleos (what people say about you)', st.k, 66, st.k) + (st.nick.length ? '<h3 style="margin-top:14px">What they call you now</h3>' + BG.tags(st.nick.map(n => [n, 'hot'])) : ''),
  end(st) {
    const why = 'Kleos is fame on the lips of men: it only lasts if somebody tells your story. The poem ends by hoping its songs will be sweeter to sing year after year.';
    if (st.caught >= 5) return { t: 'The Funniest Woman in Pagasai', s: `Nobody believes a word you say. They have ${st.caught} names for you, and every night the bar is full, because everyone wants to hear what you’ll say next. That’s kleos too.`, why };
    if (st.big >= 5) return { t: 'You Are the Hero Now', s: `You have ${st.k} kleos. In this town, the Argonautika is about you, and there’s a man called Jason in it who helps. He came in last week. They asked him to keep his voice down.`, why };
    if (!st.big && !st.caught && st.k <= 14) return { t: 'The Only Honest Argonaut', s: 'When you have finished, Orpheus walks across the room and sits down next to you. “That’s how it was,” he says. He asks what your name is. Then he puts it in the song.', why };
    return { t: 'Free Dinner for Life', s: `You have ${st.k} kleos, a full stomach${st.nick.length ? ` and a nickname (“${st.nick[st.nick.length - 1]}”)` : ''}. Some of it was even true.`, why };
  },
  pic(st, w) {
    const k = '#140e0b', n = Math.min(11, st.n), x = 34 + n * 11;
    return `<svg viewBox="0 0 200 180" width="${w}" height="${Math.round(w * .9)}" aria-hidden="true"><rect width="200" height="180" rx="12" fill="#cfe0e3"/><path d="M96 24h5v88h-5z" fill="#8a4a1c"/><path d="M60 34h76q8 30 0 56H60q8-28 0-56z" fill="#fffaf2" stroke="${k}" stroke-width="2"/><circle cx="98" cy="62" r="13" fill="#e3b423" stroke="${k}"/><path d="M98 52q-9 8 0 19 9-11 0-19z" fill="${k}"/>`
      + `<path d="M8 104q2 48 40 50h104q34-4 40-62-8 2-10 12H20q-4-6-12 0z" fill="#8a4a1c" stroke="${k}" stroke-width="2"/><path d="M22 116h156" stroke="#d8a24a" stroke-width="4"/><path d="M172 116q8-5 14 0-6 6-14 0z" fill="#fff" stroke="${k}"/><circle cx="180" cy="116" r="2.5"/>`
      + [40, 64, 88, 112, 136, 160].map(o => `<path d="M${o} 124l-14 44" stroke="#5a3418" stroke-width="4"/>`).join('') + [30, 52, 74, 96, 118, 140, 162].filter(p => Math.abs(p - x) > 13).map(p => `<circle cx="${p}" cy="97" r="8" fill="#b9a88f" stroke="${k}"/><path d="M${p - 9} 95q9-13 18 0z" fill="#7d7264"/>`).join('')
      + `<g transform="translate(${x} 92)"><circle r="12" fill="#e8b98f" stroke="${k}" stroke-width="2"/><path d="M-12-2q2-13 12-13t12 13q-6-6-12-6t-12 6z" fill="#7b2d1b"/><path d="M12-4q8 4 5 14" fill="none" stroke="#7b2d1b" stroke-width="4"/><circle cx="-4" cy="0" r="1.8"/><circle cx="4" cy="0" r="1.8"/>${st.caught > 2 ? '<path d="M0 2l11 3" stroke="#c9905f" stroke-width="4"/>' : ''}<path d="M-4 6q4 4 8 0" fill="none" stroke="${k}" stroke-width="2"/></g>${n < 2 ? `<path d="M14 88h14l-2 14H16z" fill="#7d7264" stroke="${k}"/>` : ''}<path d="M0 158q12-9 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0v22H0z" fill="#3f7f8c" opacity=".85"/></svg>`;
  }
});
})();
