/* Greek Religion (Year 12): "Worship Me", ALL THE WORDS. The working parts are in game.js. Dec 2026.
   The player decides that she is a goddess and starts a cult: one step for each booklet section 2 to 9, then a trial (section 10).
   {n} = her name, {t} = her name and title, {o} = her title, {a} = her sacred animal, {s} = the noise it makes.
   SHE is the joke, never the worshippers' faith, and never enslaved people. Deaths are deadpan and off the page: no gore.
   LEAVE OUT (agreed with Nic): suicide, self-harm, poisoning, anything sexual, children being hurt, real modern cults.
   A death is [name, epitaph]. Every quotation (q) is word for word from units/y12-gr/pages.txt (the test checks). */
window.WMS = {
  OPEN: ['You are a goddess', 'You woke up this morning and decided that you were a goddess. So far, nobody has argued. You haven’t told anybody.', 'Now you need a cult. You have three followers: your Auntie Doris, a man called Philon, and somebody who thinks that this is the queue for fish.'],
  ROUNDS: { 2: 'Pick your spot', 3: 'Invent your cult', 4: 'Get them worshipping', 5: 'Fake a miracle', 6: 'Make up your myth', 7: 'Throw a festival', 8: 'Keep a secret', 9: 'Get into their homes', 10: 'The gods notice' },

  // ---------- step 2: the sanctuary
  SPOT: ['Where will they worship you?', 'Every goddess needs a piece of land. Here is what you can afford.', [
    ['A cliff above the sea', 'cliff', 1, 'The view is wonderful. Poseidon has one just like it across the bay, and now he can see into yours.'],
    ['A spring in the woods', 'spring', 1, 'It’s cool and quiet, and it’s full of nymphs. They were here first. They would like to talk to you about the noise.'],
    ['Behind the fish market', 'market', 0, 'Nobody has ever put a goddess here before. Then the wind changes, and everybody finds out why.']]],
  BUILD: ['Build your sanctuary', 'Drag each piece to its place. (Or click the piece, then click the place.)'],
  PIECES: { altar: 'The altar', temple: 'The temple', basin: 'The water basin', stones: 'The boundary stones' },
  PLACES: { west: 'At the end, facing the sunrise', middle: 'In the middle, in the open air', gate: 'By the gate', edge: 'All round the edge' },
  BUILDRIGHT: { altar: 'middle', temple: 'west', basin: 'gate', stones: 'edge' },
  BUILDSAY: {
    'altar:middle': 'It’s out in the open, so that the smoke can rise up to you in the sky. You are not in the sky. You are behind the shed. The smoke finds you anyway.',
    'altar:gate': 'The first worshipper walks straight into it. So does the second. There is now a queue to walk into it.',
    'altar:west': 'Now there is no room for your temple. You are a goddess, and you live in a tent.',
    'altar:edge': 'You would need forty altars. Auntie Doris has one, and she wants it back.',
    'temple:west': 'Every morning the doors open, and the rising sun lights you up. You are not a morning person. Somebody screams.',
    'temple:gate': 'Nobody can get in. A goddess that nobody can visit is just a woman in a shed.',
    'temple:middle': 'Now the altar has to go inside. You light the first fire. You don’t have a roof any more.',
    'temple:edge': 'It’s one temple. You can’t put it all round the edge. The builder sits down and stares at the sea.',
    'basin:gate': 'Everybody washes before they come in. It shows respect. It also shows what colour they are.',
    'basin:middle': 'The cows think that it’s for them. The cows are now very clean and very holy.',
    'basin:west': 'They have to walk all the way past you before they can wash. You will remember that summer.',
    'basin:edge': 'It’s one bowl. You ask the builder to make it longer.',
    'stones:edge': 'Everything inside the stones is yours now. That includes a cow, a rake and a man who was having his lunch.',
    'stones:gate': 'That isn’t a boundary. That is a pile of stones in a doorway. Three people have fallen over it, and one of them is your priestess.',
    'stones:middle': 'You have made a very small sanctuary. You can stand in it, if you breathe in.',
    'stones:west': 'You fall over them every morning. You tell people that it’s a dance.'
  },
  PHILON: ['One small accident', 'The sanctuary is finished! There was one small accident. Philon was holding up the temple roof, and somebody told him that he could let go.\nHe was your second follower. You have given him a nice grave round the back. There is plenty of room there.'],
  PHILONEPITAPH: ['Philon', 'He held up the roof. Then he didn’t.'],

  // ---------- step 3: the cult
  NAME: ['What will they call you?', 'It has to sound good when a crowd is shouting it.', [
    ['Megalomania', 'It means “great madness”. Nobody asks. People don’t like to.'],
    ['Sandrodite', 'Aphrodite would like to know if you think that’s funny.'],
    ['Glorianassa', 'It takes so long to say that most prayers stop there.'],
    ['Brenda', 'It isn’t Greek. It isn’t anything. But nobody else has got it.']]],
  TITLE: ['Goddess of what?', 'All the good jobs have gone. Zeus has the sky, and Poseidon has the sea. This is what’s left.', [
    ['Of the Lost Sandal', 'sandal', 'By lunchtime you have had four hundred prayers. They are all about the left one.', 'my left sandal'],
    ['Of the Last Slice of Cake', 'cake', 'People pray to you in the kitchen, in the dark, when they think that nobody can see them.', 'the last slice'],
    ['Of Being Right', 'right', 'Married couples come to you in pairs. Only one of them leaves happy.', 'being right about my brother']]],
  STATUE: ['Design your statue', 'This is what they will bow to for the next four hundred years. Make it look like you, but better.'],
  LOOK: {
    crown: ['On your head', [['leaf', 'Gold leaves', 'Very tasteful. Every other god has one too.'], ['nest', 'A bird’s nest', 'There is an egg in it. You’re not allowed to move until spring.'], ['sun', 'The sun', 'It’s the actual sun, as far as anybody knows. Don’t stand near the curtains.'], ['cake', 'A wedding cake', 'Three layers. There used to be four.']]],
    robe: ['Your robe', [['saffron', 'Saffron yellow', 'It costs more than the temple did.'], ['purple', 'Royal purple', 'It’s made from ten thousand sea snails. They are not coming to the festival.'], ['sea', 'Sea green', 'It goes with your eyes, and with the fish market.'], ['cow', 'Cow print', 'The cow from the sanctuary is looking at you.']]],
    hand: ['In your hand', [['spear', 'A spear', 'It says “I protect this city”. It also says “I’m Athena”.'], ['cake', 'A cake', 'At last, a goddess who knows what she wants.'], ['torch', 'A flaming torch', 'It lights the way. It has already lit the curtains.'], ['ladle', 'A ladle', 'Nobody knows what it means. Everybody is afraid of it.']]],
    beast: ['Your sacred animal', [['goose', 'A goose', 'It bites everyone. They say that this is a blessing.'], ['owl', 'An owl', 'It used to work for Athena. It won’t say why it left.'], ['hog', 'A hedgehog', 'It’s sacred, so nobody is allowed to touch it. Nobody was going to.'], ['snake', 'A snake in a wig', 'You put the wig on so that it would look wise. It looks like Uncle Nikos.']]]
  },
  ATHENA: 'An owl and a spear! Everybody loves your new statue of Athena. They leave her some lovely presents.',
  STATUEOK: 'A crowd comes to look at it. They look at the statue, then at you, and then at the statue again. “It’s very good,” they say, and they talk to the statue.',
  RUNS: ['Who will run the place?', 'Somebody has to say the prayers, look after the offerings and find you when you wander off.', [
    ['Auntie Doris', 'aunt', 1, 'It’s her family’s field, so it’s her family’s job, for life. She only has to work a few days a year. She tells everyone that it’s killing her.'],
    ['A man with a very big beard', 'beard', 0, 'He looks extremely holy. But a goddess has a priestess, and everybody knows it. He goes off to work for Poseidon, and he takes the good bucket.'],
    ['I’ll do it myself', 'self', 0, 'You do the sweeping and the singing. Then you kneel down and pray to yourself. You weren’t listening.']]],

  // ---------- step 4: who gets what
  SHARE: ['Who gets what?', 'Your first big sacrifice! Auntie Doris passes you everything, one thing at a time. Where does it go?'],
  BINS: { altar: 'Burn it for me', feast: 'Give it to the crowd', aunt: 'Give it to Auntie Doris', pit: 'Bury it in the sanctuary' },
  THINGS: [
    ['bones', 'The thigh bones, wrapped in fat', 'altar', 'This is what a goddess gets. You ask if there has been a mistake. There hasn’t.', { feast: 'Everybody gets a bone. A dog joins your cult, and four people leave.', aunt: '“Thank you,” says Auntie Doris. She doesn’t mean it.', pit: 'The dogs dig them up during the prayer. Two of the dogs start fighting over your holy leg.' }],
    ['steak', 'A huge, juicy steak', 'feast', 'Everybody has some, except you. You can smell it from here. You are eating smoke.', { altar: 'You burn it all. Two hundred hungry people watch it go. Nobody says anything. That’s the worst part.', aunt: 'She eats the whole thing in front of the whole crowd. It takes an hour. She has never been happier or in more danger.', pit: 'You have buried the dinner. A man starts digging with his hands.' }],
    ['skin', 'The skin', 'aunt', 'That’s her wages. She now has nine rugs, two coats and a cow-shaped curtain.', { altar: 'You have set fire to some hair. The whole festival moves to the next hill.', feast: 'It’s very chewy. One man is still going.', pit: 'Now there is a cow-shaped lump in the garden. People step round it, and lower their voices.' }],
    ['cake', 'A honey cake', 'altar', 'At last, a cake, just for you! Then they set fire to it.', { feast: 'It’s gone in four seconds. You see it go past you. You’ll see it whenever you close your eyes.', aunt: 'She says that she’ll look after it for you. There are crumbs on her chin when she says it.', pit: 'The ants find it. The ants now have a goddess, and she isn’t you.' }],
    ['shoulder', 'A shoulder of beef', 'aunt', 'It’s in the rules: the shoulder goes to the priestess. She wrote the rules down herself, in stone, in case you forgot.', { altar: '“That was my dinner,” says Auntie Doris. She says it quietly. She is holding a very long knife.', feast: 'A hundred people get a crumb of beef each. Auntie Doris gets nothing, and she knows where you sleep.', pit: 'Auntie Doris digs it up. She eats it anyway, and she looks at you the whole time.' }],
    ['cup', 'A broken cup that somebody once gave you', 'pit', 'It was a present, so it still belongs to you, even in bits. It’s next to Philon. He belongs to you in bits too.', { altar: 'It doesn’t burn. It goes off like a firework. A man at the back claps with his good hand.', feast: 'You have served broken pottery to two hundred people. It’s not the worst thing they’ve eaten here.', aunt: '“I’ve got a cup,” says Auntie Doris. She points at it. She keeps pointing.' }]
  ],

  // ---------- step 5: the miracle
  WHAT: ['A man at the front has a question', '“What are you, exactly?” he says. Everybody goes quiet.', [
    ['“A goddess. I was born immortal.”', 'goddess', 1, 'Nobody can prove it. But nobody can prove that you’re wrong until you’re dead. He sits down again.'],
    ['“A heroine. I died last week.”', 'heroine', 0, '“Then where’s your tomb?” he asks. You point at the nearest hole. They pour milk, honey and warm blood into it, and they wait for you to get in.'],
    ['“A woman with a ladder.”', 'woman', 0, 'Everybody laughs. It’s the best joke they have heard all year. But next time they see a ladder, they are going to remember it.']]],
  TRICKS: [
    ['smoke', 'Appear in a puff of smoke', 'Click the button when the smoke is big enough to hide you.', 'Appear!',
      'You weren’t there, and now you are! An old man faints. You can’t see anything at all, and you walk into the altar, but you do it like a goddess.',
      'There’s no smoke. There’s just you, in your nightie, holding a bucket. Then the smoke comes, all at once, and it hides the well from Hippias.', ['Hippias', 'He came for the smoke. He left through it.']],
    ['ladder', 'Come down from the sky', 'Click the button when the cloud is in front of the ladder.', 'Climb down!',
      'You float down out of a cloud with your arms out. A woman cries. Behind the cloud, Nikias is holding the ladder with his teeth.',
      'They can all see the ladder. They can all see Nikias underneath it, too. You land on him. Nikias has seen the gods. He’s staying with them.', ['Nikias', 'He held the ladder.']],
    ['voice', 'Make {a} talk', 'You are hiding in a bush. Click the button when {a} opens its mouth.', 'Do the voice!',
      '“KNEEL,” says {a}. Everybody kneels. Nobody is more surprised than {a}.',
      '{A} says “KNEEL” with its mouth shut. “The bush did that,” says somebody. Kleitos goes to look in the bush. That’s when {a} shows everyone a real miracle: how fast it is.', ['Kleitos', 'He looked in the bush.']]
  ],

  // ---------- step 6: the myth
  REELS: ['The Myth Machine', 'Every goddess needs a story that explains why people do odd things for her. Pull the lever! Click a wheel to hold it still.'],
  DAD: ['Zeus', 'also Zeus', 'Poseidon', 'Uncle Nikos'],
  BORN: ['out of the ground', 'out of somebody’s head', 'out of an egg', 'behind the fish market'],
  WHY: ['dress up as bears', 'put a knife on trial', 'walk backwards past the bakery', 'apologise to a cow'],
  DADSAY: { 'Zeus': 'Zeus doesn’t remember. He says that it sounds like him.', 'also Zeus': 'Zeus has asked you to stop.', 'Poseidon': 'Poseidon says that he’ll pay for one birthday, and that’s it.', 'Uncle Nikos': 'Uncle Nikos would like it known that he was holding a ladder that year.' },
  LINE: (n, d, b, w) => `${n} is the daughter of ${d}. She was born ${b}. And that is why, once a year, everybody has to ${w}.`,
  TRUTH: ['“That’s ridiculous!”', 'A man in the crowd says that no real myth is as silly as yours. Is he right? Did the Greeks really say it, or did you make it up?'],
  CLAIMS: [
    ['Girls had to pretend to be bears, because somebody killed a goddess’s bear.', 1, 'It’s real. The goddess was Artemis, and they did it at Brauron.', 'It’s real! The goddess was Artemis. She has heard you laughing, and she has a bow.'],
    ['Nobody in Corinth may eat soup, because a goddess lost a bet with a turnip.', 0, 'You made that one up in the bath. You’re still proud of it.', 'You made that one up in the bath. Now you believe it. Corinth is very hungry, and very angry.'],
    ['A knife was put on trial for killing an ox. It was found guilty and thrown into the sea.', 1, 'It’s real. The knife didn’t say a word in its own defence.', 'It’s real! It happened every year in Athens. The knife was guilty every single time.'],
    ['The first cat fell out of Apollo’s sleeve.', 0, 'Nobody ever said that. The cat isn’t talking.', 'You made that up. A man has been shaking his sleeves for an hour.'],
    ['A king was born out of the ground, so his people said that they came from the earth.', 1, 'It’s real. He was Erechtheus, and the people were the Athenians. They never stopped talking about it.', 'It’s real! He was Erechtheus. There are Athenians in the crowd, and they’re going to tell you about it now, for four hours.'],
    ['Two gods raced their chariots to win a city.', 1, 'It’s real. Athena beat Poseidon and won Athens. He left a puddle of salt water behind, because he was upset.', 'It’s real! Athena beat Poseidon. He still isn’t ready to laugh about it. The sea has gone very flat.']
  ],

  // ---------- step 7: the festival
  LINEUP: ['Line up your procession', 'It’s your birthday! Everybody is going to walk up the hill to your altar. Put them in order, with the leader on the right. Drag one onto another to swap them. (Or click one, then the other.)'],
  WHO: { aunt: 'Auntie Doris, the priestess', keeper: 'The temple keeper', officials: 'The city officials', bulls: 'The bulls', crowd: 'Everybody else' },
  ORDER: ['aunt', 'keeper', 'officials', 'bulls', 'crowd'],
  MARCHOK: 'It’s perfect. Everybody can see who matters, and that’s the point. The crowd walks behind the bulls and looks down the whole way.',
  MARCH: {
    bulls: 'The bulls are in front. Nobody told them where to go. Your holy procession has gone round the fish market twice, and it is now in the sea.',
    crowd: 'Everybody else is in front. They get to the altar first, and they eat the festival before it starts.',
    keeper: 'The temple keeper is in front. He sweeps the road as he goes. You will be there by Thursday.',
    officials: 'The city officials are in front. They stop to give a speech about who should be in front.',
    behind: 'The city officials are walking behind the bulls. They have ruined eight pairs of sandals. One of them slipped, and the bulls walked back to see what the noise was.' },
  MARCHDEAD: ['Timon the Official', 'He was important. The bulls weren’t told.'],
  ROBE: ['Your birthday present', 'Four small girls have spent the whole year weaving you a new robe. It has three sleeves. What do you say?', [
    ['“Is the third one for {a}?”', 'beast', 1, 'It is! {A} has never had a sleeve before. It bites the high priest of Zeus, who had come all this way.'],
    ['“I love it. I shall grow another arm.”', 'arm', 1, 'The girls are delighted. They will be back next week to check.'],
    ['“Which one of you did this?”', 'who', 0, 'All four of them start to cry. Then all four mothers stand up. You are immortal, but you still run.']]],

  // ---------- step 8: the secret
  DOOR: ['Who gets into your Mysteries?', 'It’s the night of the secret ceremony. Everybody wants to know what’s inside. (Nothing. It’s a shed.) Your rules are on the door: you must speak Greek, you must have washed, you must not have killed anyone, and you must never, ever tell.'],
  INOUT: ['Let them in', 'Send them away'],
  GUESTS: [
    ['A dripping woman with a piglet', '“We’ve both been in the sea,” she says. “He hated it.”', 1, 'In she goes. The piglet looks round at you, once. It knows.', 'She walks home in the dark with a wet pig. They don’t speak.', 'pig'],
    ['A man with a big smile', '“I haven’t killed anyone,” he says. “Today.”', 0, 'He nods. He’s used to it. He asks which way you walk home.', 'He sits down next to Lysis. There is now a free seat next to him.', 'axe', ['Lysis', 'He sat next to the wrong man, but only once.']],
    ['A writer with a notebook', '“What happens in there?” he asks. “And how do you spell it?”', 0, 'He goes home and writes nine pages about the door.', 'He tells everybody. The punishment for telling is death. His last words were “Is that with one L?”', 'pen', ['Aristides the Writer', 'He told.']],
    ['A tourist with a camera', '“Hello! Does anybody here speak English?” she says. “Is there a toilet?”', 0, 'You don’t understand a word. She takes a photo of the shed, and gives it two stars.', 'She claps at the holiest moment, and then she asks if there’s a gift shop. Auntie Doris thinks about it for a week.', 'cam'],
    ['An old man in terrible clothes', '“These are my oldest ones,” he says. “We’re keeping them for the baby afterwards, for luck.”', 1, 'In he goes. He has washed. The clothes haven’t.', 'He has walked fifteen miles with no shoes on. He turns round and walks fifteen more. He tells everyone that he meets.', 'old'],
    ['A man who smells of cheese', '“I don’t need to wash,” he says. “I had one last year.”', 0, 'He goes away. The smell stays, and it takes a seat.', 'Everybody moves over. Then everybody moves out. In the end it’s just him, in the dark, having a wonderful time.', 'cheese']
  ],
  REVEAL: ['The great secret', 'Everybody is sitting in the dark. Nobody breathes. Somebody lights one torch, and you hold up…', [
    ['One ear of wheat', 'wheat', 1, 'Nobody makes a sound. Then a big man at the back starts to cry. You don’t know why that worked. It worked at Eleusis too.'],
    ['{A}', 'beast', 0, '“{S}!” It’s dark, and nobody was ready. Half of them are still running. Xanthos ran the other way, and there wasn’t a door on that side.', ['Xanthos', 'He saw the secret. Then he saw the wall.']],
    ['Nothing', 'nothing', 1, '“We saw it,” they whisper on the way home. “We saw the Nothing.” They have never been so frightened. They all want to come again.']]],

  // ---------- step 9: the home
  HOUSE: ['Get into their homes', 'A cult isn’t safe until it’s in the kitchen. You climb over a wall in the middle of the night, to find a place for your statue. Click the four places to look round.'],
  ROOMS: { door: 'The front door', yard: 'The courtyard', store: 'The storeroom', hearth: 'The hearth' },
  HOMEGODS: { apollo: ['Apollo of the Street', 'door'], fence: ['Zeus of the Fence', 'yard'], jar: ['Zeus of the Stores', 'store'], hestia: ['Hestia', 'hearth'] },
  MEET: {
    door: 'A small stone pillar is watching the street. “I’m Apollo of the Street,” it says. “I keep evil out. Are you evil? You look a bit evil.”',
    yard: '“I’m Zeus of the Fence,” says an altar. “This is my yard. That was my fence. You’ve just knocked it down with your bottom.”',
    store: 'There’s a jar in a woolly scarf. “I’m Zeus of the Stores,” says the jar. “I look after the food. Put that back.”',
    hearth: 'The fire looks up at you. “I’m Hestia,” it says. “When somebody joins this family, we throw nuts at them. You’re not in this family.” It throws a nut at you anyway, and it hurts.' },
  TIDY: ['You have knocked them all over', 'On your way out, in the dark, you fall over all four gods. The father will be up at dawn to say good morning to every one of them. Put them back, quickly!'],
  TIDYSAY: {
    apollo: ['There he is, by the door, glaring at the milkman.', 'Now nobody is guarding the front door. A burglar walks in, sees you, screams and walks out again.'],
    fence: ['He’s back in his courtyard. He wants to talk about the fence.', '“I’m Zeus of the FENCE,” he says. “Can you see a fence in here?”'],
    jar: ['He’s safe with the onions. He’s counting them.', '“I’m a jar of food,” says Zeus of the Stores. “Put me in there and somebody will eat me. It’s happened before.”'],
    hestia: ['The fire is back in the middle of the house, where it should be.', 'You have put a fire there. Now there’s a fire there. This is how the last house went.'] },

  // ---------- step 10: the trial
  TRIAL: ['Zeus is at the door', '“I hear that there’s a new goddess,” says Zeus. He has six thunderbolts under his arm. You get a trial first, because he’s in a good mood.\nTwo experts will speak for you. Send each witness to the right expert, and Zeus will put down a thunderbolt.'],
  LAWYERS: { F: ['The Functionalist', '“What does it do for the city?”'], S: ['The Symbolic Interactionist', '“What does it mean to them?”'] },
  WITNESS: [
    ['“Since the festival, the whole town feels like one big family. We can’t stand each other, but we come every year.”', 'F', 'Social cohesion: worship ties the whole town together.'],
    ['“When I put on my wreath, I feel like somebody new.”', 'S', 'Symbol and identity: the wreath tells her who she is.'],
    ['“Everybody in the city follows the same rules now. Even my brother.”', 'F', 'Collective conscience: the beliefs and rules that a whole society shares.'],
    ['“It’s a broken cup to you. To me, it’s how I said thank you.”', 'S', 'Meaning: a thing is worth whatever it means to the person who gave it.'],
    ['“There’s a job for everyone at the festival, and everyone knows their place. The city runs like a body.”', 'F', 'Social roles and the organic analogy: every part does a job.'],
    ['“We were all barefoot, in the dark, in the same mud. The rich lady held my hand. It meant everything to me.”', 'S', 'Communitas: Turner’s word for feeling equal together in the middle of a ritual.']
  ],
  WRONGLAWYER: ['The expert has never heard of this person. Zeus picks up the thunderbolt again and gives it a polish.', '“Not my kind of question,” says the expert. There’s a flash. The shed was behind you. It isn’t now.', 'The expert coughs and looks at the floor. Somebody at the back is taking bets on you.'],

  // ---------- after each step: {title, facts, theory, quote, who said it, section of the quote}
  BOX: {
    2: ['Temples were the extra. The altar was the one thing a cult could not do without, and it stood in the open air, so that the smoke could reach the gods in the sky. The temple faced the altar and the sunrise. Boundary stones or a low fence marked off the temenos, and people sprinkled themselves with water at the gate. Mountain tops often went to Zeus, and springs to nymphs. Nobody is known to have picked the fish market.', 'Sacred and profane (Durkheim): the boundary stones turn an ordinary field into a special place, set apart.', 'The altar is an unbreakable shield, stronger than a fortification tower.', 'Aeschylus, Suppliant Women'],
    3: ['A god had a priest and a goddess had a priestess, often from the family that had always owned the land. It was a part-time job, and it brought respect. The statue stood in the temple and looked out through the open doors at the altar. A title (an epithet) said which part of life a god looked after, and you could tell gods by what they carried, such as Poseidon’s trident.', 'Social roles: being a priest or priestess gave a family a special place in the community.', 'Priests, as tradition says, are expert in giving gifts through sacrifices from us to the gods as the gods wish them', 'Plato, Politicus'],
    4: ['It really worked like that. The thigh bones, wrapped in fat, were burned for the god, and the people shared the meat. The priest often got the skin, and at Oropus he got a shoulder as well. Cakes, fruit and wine were offered too. Old or broken gifts still belonged to the god, so they were buried inside the sanctuary.', 'Social cohesion: almost every sacrifice ended with everybody eating together.', 'burn them the shining thighbones', 'Hesiod, Works and Days'],
    5: ['Gods were born immortal and could be worshipped in many places. Heroes had lived and died, so they were worshipped at their tombs, with offerings poured down into the ground. For gods of the sky (ouranic), people looked up, in daylight. For gods of the earth (chthonic), they looked down, usually at night. The ladder, the bucket and the bush are ours.', 'Meaning: Athena of Victory and Athena of Health were one goddess, but she meant different things in each place.', 'We do not see the gods themselves, but we infer their immortality from the honors which they have', 'Pericles, in Plutarch', '4'],
    6: ['Cult myths explained why a place was holy or why people did something strange there. The Greek word for that reason is aition. Girls at Brauron played the bear for Artemis. At the Bouphonia, the “murder of the ox”, there was a real trial, and the knife was found guilty. The Prometheus myth explained why the gods got the bones.', 'A shared story makes a shared identity: the Athenians said that they were all born from the earth of Athens.', 'Ever since that time the races of mortal men on earth have burned the white bones to the immortals on the smoky altars.', 'Hesiod, Theogony'],
    7: ['The order of the procession comes from your booklet’s festival for Poseidon: the priest, the temple keeper, the officials, the bulls and then everybody else. At the Panathenaea in Athens, on Athena’s birthday, 100 girls carried baskets, and as many as 300 animals were sacrificed in a good year. Four girls aged 7 to 10 helped to weave Athena’s new robe, the peplos. It had the usual number of sleeves.', 'Collective effervescence (Durkheim): the buzz of a huge crowd makes people feel like one city.', 'May you take pleasure in this and grant that he can dedicate another.', 'Telesinus, on a statue that he gave to Athena', '7'],
    8: ['At Eleusis, people washed in the sea with their piglets, and then perhaps 30,000 walked barefoot from Athens. Murderers and people who didn’t speak Greek were banned. The punishment for telling the secret was death, so we still don’t know exactly what happened. One later writer says that the great secret was an ear of wheat, shown in silence. People really did keep the clothes they wore as lucky blankets for their children.', 'Communitas (Turner): barefoot and in the dark, everybody was equal for a while.', 'A dream forbade me to write a description of the things within the wall of the sanctuary.', 'Pausanias, who was not going to risk it'],
    9: ['Religion was at home every day. The father was the family’s priest. He greeted Zeus of the Fence (Herkeios) in the courtyard, Zeus of the Stores (Ktesios), who was a jar wrapped in white wool, and Apollo of the Street (Agyieus) by the front door. Hestia was the hearth. New babies, brides and slaves were welcomed there with a shower of dried fruit and nuts.', 'Symbol: “Where is your Zeus Herkeios?” was a way to ask “Where is your home?”', 'He did everything himself, but we shared in this sacrifice and joined with him in handling and placing the sacrificial victims', 'Isaeus, about somebody’s grandfather']
  },

  // ---------- people who come to join. [who, what they say, [pitch, 1 = wins them, what happens] x 3]. Wants come from the booklet.
  RECRUITS: [
    ['A sailor', '“I sail in the morning,” he says. “I’ve seen the sea. It’s enormous, and I can’t swim.”', [
      ['“Have you thought about not going?”', 0, 'He hadn’t. He stays at home and tells the whole harbour that the new goddess is frightened of water.'],
      ['“Come home safe, and give me a tenth of what you make.”', 1, 'He shakes your hand. If he drowns, it costs you nothing. He hasn’t noticed that.'],
      ['“I’ll carry the boat myself.”', 0, 'He would love to see that. So would his forty friends. You say that you have a bad back.']]],
    ['A farmer', '“It hasn’t rained since spring,” he says. “My beans are dead.”', [
      ['“The first beans you pick are mine. I’ll talk to the clouds.”', 1, 'It rains on Thursday. It was always going to rain on Thursday. He names a goat after you.'],
      ['“Beans die. So will you.”', 0, 'It’s true, but it isn’t what he came for. He doesn’t join, and he looks at his beans differently.'],
      ['“I’m more of a cake goddess.”', 0, 'He looks at you for a while. Then he goes to Demeter, who is more of a dead beans goddess.']]],
    ['A man with a bad foot', '“I’ve seen nine doctors,” he says. “The last one hit it with a pigeon.”', [
      ['“I could take it off.”', 0, 'He leaves faster than you’d think, on that foot.'],
      ['“What’s a foot?”', 0, 'You were trying to sound immortal. Now everybody is looking at yours.'],
      ['“Sleep in my temple, and tell me what you dream.”', 1, 'He dreams that {a} is wearing his shoe. In the morning he shakes out the shoe, and there’s a stone in it. It’s a miracle!']]],
    ['A very old lady', '“I’m ninety-one,” she says. “I’d like to know what comes next.”', [
      ['“There’s a secret. I can only show you in the dark.”', 1, 'She hasn’t had an offer like that for years. She brings her whole street.'],
      ['“Ask Philon. He says it’s lovely.”', 0, 'Behind you, Philon’s ghost is shaking his head. She can see him. At ninety-one, you can.'],
      ['“You die.”', 0, '“I’d got that far by myself, dear,” she says.']]],
    ['A soldier', '“We fight the Spartans tomorrow,” he says. His spear is shaking. So is the rest of him.', [
      ['“Stand at the back.”', 0, 'Everybody had the same idea. The army is now all at the back. It has gone right round and is facing Athens.'],
      ['“I’ll send {a} with you.”', 0, '{A} has heard about the Spartans. {A} has gone to live with its mother.'],
      ['“Win, and hang a shield in my temple to say thank you.”', 1, 'He likes that. If he loses, he won’t be able to complain. You have thought of everything.']]],
    ['A man with a big hat', '“I want to be rich,” he says.', [
      ['“So do I.”', 0, 'You look at each other. He puts a hand over his purse and walks away backwards.'],
      ['“You give me something, so that I give you something back.”', 1, 'He thinks about it. He gives you a cake. You give him a wave. It’s a very old system, and it has always worked for one of you.'],
      ['“Money won’t make you happy.”', 0, 'He looks at your crown. He looks at your cushions. He looks at the man who is peeling your grape.']]],
    ['A woman with an owl badge', '“I’ve already got a goddess,” she says. “Athena.”', [
      ['“Athena is dead.”', 0, 'An owl lands on the wall. It looks at you for a long time. It’s writing something down.'],
      ['“I’m her sister. The quiet one.”', 0, '“Athena came out of Zeus’s head,” she says. “Was there a queue?”'],
      ['“Keep her! Have both.”', 1, '“I suppose I’ve got thirty-four already,” she says. One more is no trouble. Nobody says that about you often enough.']]],
    ['A lonely man', '“Nobody ever asks me to anything,” he says.', [
      ['“I can see why.”', 0, 'He goes away. He joins the ghosts. He isn’t dead, but they’ve saved him a seat.'],
      ['“There’s a feast on the eighth. You’re next to Auntie Doris.”', 1, 'He has to go and stand outside for a minute. He has never been next to anybody.'],
      ['“Come and polish my feet.”', 0, 'He does it for an hour. Then a ghost tells him that there are cults with no feet in them at all.']]]
  ],

  // ---------- goddess powers, between the steps
  POWERHEAD: ['Being a goddess', 'You have a little time before the next step. You can do two things.'],
  POWERS: { bow: 'Make them bow', chores: 'Give them chores', sell: 'Sell a cultist', kill: 'Sacrifice a cultist', statue: 'Buy a bigger statue', bribe: 'Bribe a philosopher' },
  BOW: ['They bow. You say “lower”. They bow lower. One of them has found a coin down there.', 'They bow so low that nobody can see you. You wave anyway.', 'You make them bow to your sandals. Then you make them bow to where your sandals were yesterday.', 'Everybody bows. A shepherd has bowed on a hedgehog. He doesn’t make a sound. He really believes.', 'They bow when you walk past. They bow when you sneeze. They can’t stop, and it’s getting hard to buy bread.', 'You tell them to bow until you say stop. Then you go to lunch.'],
  CHORES: ['This week’s jobs. Monday: polish the goddess. Tuesday: dig a hole. Wednesday: don’t ask about the hole.', 'You make them peel your grapes. Then you make them put the skins back on. You sell the grapes.', 'They count the sand on the beach. When they finish, you say, “Are you sure?” Tourists pay to watch.', 'They wash all your cushions by hand, in the sea, in January. Two of the cushions get home.', 'One man has to hold your umbrella. It isn’t raining. You rent him out as a tree.', 'They knit a jumper for {a}. {A} eats the jumper. {A} looks at the knitters.', 'They fill in the hole. They ask what was in it. You ask who’s asking.', 'Today’s job is to stand very still and be furniture. You sell the chairs.'],
  SELL: [
    ['Kleon', 'You sell Kleon to some passing pirates for a bag of coins. “What does he do?” they ask. “He organises things,” you say. You laugh about it all afternoon. He was the one who did your laundry.'],
    ['Zenon', 'You sell Zenon to a king on a very small island. There’s only room for one of them. They take turns to stand on it.'],
    ['Gorgo', 'You sell Gorgo to a circus, as a bear. She’s very good. The other bears are worried about their jobs.'],
    ['Stratos', 'You sell Stratos, and he’s back by teatime. He has told them that you have a sale on.'],
    ['Polyxenos', 'You sell Polyxenos by weight. You wet him first.'],
    ['Diokles', 'You sell Diokles. Then you find out that he was only here to deliver the olives. A man with no olives is waiting at the gate.']],
  KILL: [
    ['Myrto', 'You sacrifice Myrto. Suspicion is down. So is Myrto.', 'She asked to see the goddess’s birth certificate.'],
    ['Philippos', 'You ask for a volunteer. Everybody takes one step back, except for Philippos. He was doing up his sandal.', 'He was doing up his sandal.'],
    ['Agathe', 'You sacrifice Agathe. She says that it’s an honour. She says it in the voice that people use for soup.', 'It was an honour, she said.'],
    ['Demetrios', 'Demetrios says that he has never felt more alive. You have to stop him there.', 'He had never felt more alive.'],
    ['Eupraxia', 'You sacrifice Eupraxia for asking what happened to Myrto. Now nobody asks what happened to Eupraxia.', 'She had one more question.'],
    ['Lykos', 'The knife is blunt. It takes all afternoon. Lykos is very polite about it, and he keeps saying, “No, no, you’re doing fine.”', 'He said that you were doing fine.'],
    ['Baukis', 'You trip on your robe, and you sacrifice the wrong one. You tell everyone that you meant Baukis. Baukis is very surprised.', 'It should have been Theron.'],
    ['Theron', 'Theron thought that he had got away with it.', 'It was Theron in the end.'],
    ['Nikostratos', 'His name wouldn’t fit on the stone. You had already started.', 'Nikostr'],
    ['Phaon', 'You sacrifice Phaon on Tuesday. He’d asked for Wednesday. You’re not made of days.', 'He had plans for Wednesday.']],
  NOKILL: 'Nobody will put their hand up for anything any more.',
  STATUES: ['It’s twice as big now. So is the nose. People come from miles away to stand in the shade.', 'It’s four times as big. When it’s windy, it hums. The man who built it is inside. He says that he’s fine.', 'You can see it from Crete. Crete has asked you to turn it round.'],
  NOSTATUE: 'It can’t get any bigger. The sky is in the way.',
  BRIBES: ['A philosopher tells the crowd that if you didn’t exist, you couldn’t have paid for his lunch. They go home to think about it.', '“What is a ladder, really?” asks the philosopher. Everybody has a headache. Nobody remembers the ladder.', 'He proves that you’re a goddess, using a triangle. Nobody wants to be the one who says that they didn’t follow it.', 'He says that doubt is a kind of worship. The people who doubt you are very annoyed to hear it.', 'He takes your money and says nothing for an hour. The crowd has never been so impressed.'],
  FACTKILL: 'The truth: the Greeks sacrificed animals, not people. Human sacrifice belongs mostly to their myths, such as the story of Iphigenia, and experts still argue about whether it ever really happened. (This part isn’t in your booklet.)',
  FACTSELL: 'The truth: there was nothing funny about slavery. Most Greek families, except for the poorest, probably owned slaves. Your booklet says that some were hired out for “excruciatingly hard and dangerous work in the mills and the mines”. A slave could run to a sanctuary for safety. (Section 9)',
  MOB: 'They have had enough of you. A crowd comes up the hill with torches. You hide under the altar for two days and tell everyone that you were in the sky. Half of them have gone home for good.',

  // ---------- things that come back to bite her: [title, text]
  PIRATES: ['The pirates are here', 'There’s a black ship in the bay. It’s very well organised. {who} gets off it. {who} is in charge of the pirates now, and it only took a week.\n“I’ve brought my receipt,” says {who}. “I’d like my money back. I’d like yours as well.” Half of your coins go off to sea.'],
  STRIKE: ['The cultists are on strike', 'They have made a sign. It says: WHAT WAS IN THE HOLE?\nThey want a day off, a chair, and somebody to say sorry to the grapes. You offer them a chair. Some of them leave, and they take the chair.'],
  STUCK: ['They can’t get up again', 'You made them bow so often that nobody can stand up straight. They came home from the market with somebody else’s children, and nobody has seen a face since Tuesday. Their families have started to ask what goes on up here.'],

  // ---------- the rival cult. Philon was the first to die, so he runs it.
  GHOSTS: [
    ['A meeting in the graveyard', 'It’s midnight. There are lights behind the temple. The ghosts are having a meeting, and Philon is in the chair. He goes through it a bit.\n“Welcome to the Cult of the Late Philon,” he says. “No chores. No ladders. Everyone who runs it is properly dead.” There’s some very quiet clapping.'],
    ['The ghosts want new members', 'Philon’s cult has put up posters. They say: YOU ONLY DIE ONCE. Some of your cultists have been to a meeting “just to look”. They say that the ghosts are better listeners. They say that there are snacks, but that the snacks fall straight through you.'],
    ['The ghosts have a festival', 'It’s on the same night as yours. They don’t need torches, because they glow. Their goddess is a big empty chair, and everybody agrees that she’s kinder than you. Your own cultists are leaning over the wall to listen to the singing.']],
  COMPLAINTS: ['“I was told that it was an honour. I’ve asked around. It wasn’t.”', '“I’d like it written down that I had a ticket for the wrestling.”', '“She got my name wrong. During.”', '“I’m not angry. I’m just cold, and I’m always going to be.”', '“Has anybody seen my other half? The bottom one.”', '“I left a pie in the oven. That was in March.”', '“My wife has married the man who sold us the coffin.”', '“I can walk through walls now, and nobody will let me in.”', '“She told my mother that I had gone to live on a farm.”', '“I would do it again. No, I wouldn’t. Can you cross that out?”', '“It’s the damp.”', '“She sent my family a bill.”'],
  GHOSTASK: 'What will you do about them?',
  GHOSTDO: {
    pour: ['Pour them some milk and honey', 'You pour it into the ground, in the dark, and you say sorry to a field. There’s a long silence, and then a small burp. They’ll leave you alone for now.'],
    ignore: ['Ignore them', 'You put a cushion over your head. In the morning some of your cultists have gone, and there’s a list of new members on the graveyard gate.'],
    shout: ['Go out there and shout at them', 'You shout at the graves until the sun comes up. From the road, it’s a woman in a nightie telling a field that it’s fired. Quite a lot of people use that road.'] },
  GHOSTFACT: 'The Greeks really did look after the dead. They poured milk, honey and wine down into the graves of heroes, and they thought that a hero could do harm if you forgot him. (Section 5)',

  // ---------- the end
  THROW: ['Zeus has decided', '“That was very moving,” says Zeus. He puts down {k}. He looks at the {l} that he has left.', 'He looks at your crown, your cushions and the man who is peeling your grape.', 'Then he throws it anyway.'],
  THROWALL: '“Lovely,” says Zeus. He has put down all six thunderbolts. He pats his pockets. “Oh,” he says. “Here’s another one.”',
  ENDS: {
    fraud: ['They found the ladder', 'The lightning burned down the shed. Behind it they found the ladder, the bucket, the bush with a seat in it, and a list called THINGS TO SAY WHEN THEY ASK. So you were never a goddess.\n{A} was, though. Everybody can see that now. {A} has a temple, a priestess and forty staff. It has never once thought about you.'],
    big: ['You are too big to blow up', 'There’s a smoking hole where you were standing. By lunchtime there’s a fence round it. By evening there’s a queue. You died, and you did it in public, and it’s the best thing that you ever did for your cult.\nYou’re a heroine now. They worship you at the hole. They pour in milk, honey and blood, every single year, right on your head.'],
    aunt: ['Auntie Doris takes over', '“She isn’t dead,” Auntie Doris tells the crowd. “She’s resting.” She sweeps you up and puts you in a nice jar.\nThe cult does much better without you. There’s a proper car park for the donkeys. Once a year somebody dusts the jar.'],
    small: ['It was a nice Tuesday', 'The smoke clears. Two people are left, and one of them is still in the queue for fish. “Was that it?” he asks.\nThey bury what they can find, which is a sandal. It’s the left one.'] },
  UNDER: ['The Underworld', 'You arrive in the dark, still smoking. There’s a desk. Philon is behind it.', '“Name?” he says. You tell him that he knows your name. He writes down “No name”. “Welcome to the Cult of the Late Philon,” he says. “We’ve been so looking forward to this.”', 'Behind him there are {d} ghosts, and they’ve all brought a list of chores. On Monday, you polish Philon. On Tuesday, you dig a hole.', 'You ask him if he isn’t worried. You had {n} cultists at the end, and he only has {d}. Philon smiles. “There’s no hurry,” he says. “Everybody joins in the end.”'],
  YOURGRAVE: 'Goddess {o}. It was a short job.',
  THEORY: [['Functionalism', 'Your cult gave the city a festival, a feast, some rules and something to talk about. A functionalist would say that the people were really celebrating themselves.', '0'], ['Symbolic interactionism', 'You were a fraud, but the old lady still had hope, and the broken cup still meant thank you. What it meant to them was real.', '0'], ['Both together', 'The same festival did a job for the city and meant something different to every person in it. You need both theories to see all of it.', '10']],
  GLYKON: ['Somebody really did this', 'A man called Alexander started his own cult in the town of Abonoteichus, in the time of the Roman empire. His god was a snake called Glykon. It was a big tame snake with a painted linen head that looked a bit human, and horsehairs made its mouth open and shut. He “found” the god as a baby snake in a goose egg, which he had buried in the mud the night before. To make it talk, he fixed cranes’ windpipes together into a tube, and a helper spoke into the other end. A question cost one drachma and two obols. He even had his own Mysteries, with torches.\nIt worked. There were coins with Glykon on them.', 'This isn’t in your booklet, and it’s hundreds of years after the rest of this unit. It comes from Lucian, who wrote Alexander the False Prophet, and Lucian hated him, so be careful how much you believe.']
};
