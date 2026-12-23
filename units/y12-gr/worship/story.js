/* Greek Religion (Year 12): "Worship Me", ALL THE WORDS. The working parts are in game.js. Dec 2026.
   The player decides that she is a goddess and starts a cult: one step for each booklet section 2 to 9, then the ghosts put her on trial (section 10).
   {n} = her name, {t} = her name and title, {o} = her title, {a} = her sacred animal, {s} = the noise it makes.
   SHE is the joke, never the worshippers' faith, and never enslaved people. Deaths are deadpan and off the page: no gore.
   LEAVE OUT (agreed with Nic): suicide, self-harm, poisoning, anything sexual, children being hurt, real modern cults.
   A death is [name, epitaph]; Nic wants lots of them. Every dead cultist joins Philon's rival cult, which takes over at the end. Every quotation (q) is word for word from units/y12-gr/pages.txt (the test checks). */
window.WMS = {
  OPEN: ['You are a goddess', 'You woke up this morning and decided that you were a goddess. So far, nobody has argued. You haven’t told anybody.', 'Now you need a cult. You have three followers: your Auntie Doris, a man called Philon, and somebody who thinks that this is the queue for fish.'],
  ROUNDS: { 2: 'Pick your spot', 3: 'Invent your cult', 4: 'Get them worshipping', 5: 'Fake a miracle', 6: 'Make up your myth', 7: 'Throw a festival', 8: 'Keep a secret', 9: 'Get into their homes', 10: 'The ghosts take over' },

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
  PHILON: 'The sanctuary is finished! There was one small accident. Philon was holding up the temple roof, and somebody told him that he could let go. You have given him a nice grave round the back. There is plenty of room there.',
  BUILDDEAD: { 'altar:gate': ['Straton', 'He walked straight into it.'], 'altar:west': ['Hermon', 'He slept in the tent. So did the altar.'], 'altar:edge': ['Pasion', 'He carried thirty-nine altars.'], 'temple:gate': ['Damon', 'He tried to get in.'], 'temple:middle': ['Hermon', 'He went back in for his lunch.'], 'temple:edge': ['Pasion', 'He said that the roof would stretch.'], 'basin:middle': ['Nikandros', 'He got between a cow and her bath.'], 'stones:gate': ['Damon', 'He respected the boundary, with his head.'], 'stones:middle': ['Straton', 'He breathed out.'] },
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

  // ---------- step 4: who gets what
  SHARE: ['Who gets what?', 'Your first big sacrifice! Auntie Doris is your priestess, because this was her family’s field. She passes you everything, one thing at a time. Where does it go?'],
  BINS: { altar: 'Burn it for me', feast: 'Give it to the crowd', aunt: 'Give it to Auntie Doris', pit: 'Bury it in the sanctuary' },
  THINGS: [
    ['bones', 'The thigh bones, wrapped in fat', 'altar', 'This is what a goddess gets. You ask if there has been a mistake. There hasn’t.', { feast: 'Everybody gets a bone. A dog joins your cult, and four people leave.', aunt: '“Thank you,” says Auntie Doris. She doesn’t mean it.', pit: 'The dogs dig them up during the prayer. Two of the dogs start fighting over your holy leg.' }],
    ['steak', 'A huge, juicy steak', 'feast', 'Everybody has some, except you. You can smell it from here. You are eating smoke.', { altar: 'You burn it all. Two hundred hungry people watch it go. Nobody says anything. That’s the worst part.', aunt: 'She eats the whole thing in front of the whole crowd. It takes an hour. She has never been happier or in more danger.', pit: 'You have buried the dinner. A man starts digging with his hands.' }],
    ['cake', 'A honey cake', 'altar', 'At last, a cake, just for you! Then they set fire to it.', { feast: 'It’s gone in four seconds. You see it go past you. You’ll see it whenever you close your eyes.', aunt: 'She says that she’ll look after it for you. There are crumbs on her chin when she says it.', pit: 'The ants find it. The ants now have a goddess, and she isn’t you.' }],
    ['shoulder', 'A shoulder of beef', 'aunt', 'It’s in the rules: the shoulder goes to the priestess. She wrote the rules down herself, in stone, in case you forgot.', { altar: '“That was my dinner,” says Auntie Doris. She says it quietly. She is holding a very long knife.', feast: 'A hundred people get a crumb of beef each. Auntie Doris gets nothing, and she knows where you sleep.', pit: 'Auntie Doris digs it up. She eats it anyway, and she looks at you the whole time.' }],
    ['cup', 'A broken cup that somebody once gave you', 'pit', 'It was a present, so it still belongs to you, even in bits. It’s next to Philon. He belongs to you in bits too.', { altar: 'It doesn’t burn. It goes off like a firework. A man at the back claps with his good hand.', feast: 'You have served broken pottery to two hundred people. It’s not the worst thing they’ve eaten here.', aunt: '“I’ve got a cup,” says Auntie Doris. She points at it. She keeps pointing.' }]
  ],

  THINGDEAD: { 'bones:feast': ['Phokion', 'He fought the dog for it.'], 'bones:pit': ['Phokion', 'He threw a stick for the holy leg.'], 'steak:altar': ['Bion', 'He went in after the steak.'], 'steak:pit': ['Bion', 'He dug for his dinner.'], 'steak:aunt': ['Bion', 'He asked Auntie Doris if she was going to finish that.'], 'cake:aunt': ['Kallias', 'He mentioned the crumbs.'], 'shoulder:altar': ['Sostratos', 'He told Auntie Doris to calm down.'], 'shoulder:feast': ['Sostratos', 'He ate the priestess’s dinner.'], 'shoulder:pit': ['Sostratos', 'He was standing where she dug.'], 'cup:altar': ['Dexios', 'He stood too close to the crockery.'], 'cup:feast': ['Dexios', 'He finished his cup.'] },

  // ---------- step 5: the miracle
  WHAT: ['A man at the front has a question', '“What are you, exactly?” he says. Everybody goes quiet.', [
    ['“A goddess. I was born immortal.”', 'goddess', 1, 'Nobody can prove it. But nobody can prove that you’re wrong until you’re dead. He sits down again.'],
    ['“A heroine. I died last week.”', 'heroine', 0, '“Then where’s your tomb?” he asks. You point at the nearest hole. They pour milk, honey and warm blood into it, and they wait for you to get in.', ['Pythias', 'He went to see if the tomb was real. It is now.']],
    ['“A woman with a ladder.”', 'woman', 0, 'Everybody laughs. It’s the best joke they have heard all year. But next time they see a ladder, they are going to remember it.']]],
  TRICKS: [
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
    ['Girls had to pretend to be bears, because somebody killed a goddess’s bear.', 1, 'It’s real. The goddess was Artemis, and they did it at Brauron.', 'It’s real! The goddess was Artemis. She has heard you laughing, and she has a bow.', ['Akis', 'He laughed at Artemis.']],
    ['A knife was put on trial for killing an ox. It was found guilty and thrown into the sea.', 1, 'It’s real. The knife didn’t say a word in its own defence.', 'It’s real! It happened every year in Athens. The knife was guilty every single time.', ['Melas', 'He asked the knife if it did it.']],
    ['The first cat fell out of Apollo’s sleeve.', 0, 'Nobody ever said that. The cat isn’t talking.', 'You made that up. A man has been shaking his sleeves for an hour. He’s standing next to the well.', ['Sosias', 'He was looking for a cat.']],
    ['Two gods raced their chariots to win a city.', 1, 'It’s real. Athena beat Poseidon and won Athens. He left a puddle of salt water behind, because he was upset.', 'It’s real! Athena beat Poseidon. He still isn’t ready to laugh about it. The sea has gone very flat.', ['Kapaneus', 'He brought up the race, on a boat.']]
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
  MARCHDEAD: { behind: ['Timon the Official', 'He was important. The bulls weren’t told.'], bulls: ['Euthymides', 'He told the bulls to turn left.'], crowd: ['Korax', 'He took the last pie.'], keeper: ['Hagnon', 'He waited for the procession.'], officials: ['Lysias the Official', 'He went on to his second speech.'] },

  // ---------- step 8: the secret
  DOOR: ['Who gets into your Mysteries?', 'It’s the night of the secret ceremony. Everybody wants to know what’s inside. (Nothing. It’s a shed.) Your rules are on the door: you must speak Greek, you must have washed, you must not have killed anyone, and you must never, ever tell.'],
  INOUT: ['Let them in', 'Send them away'],
  GUESTS: [
    ['A dripping woman with a piglet', '“We’ve both been in the sea,” she says. “He hated it.”', 1, 'In she goes. The piglet looks round at you, once. It knows.', 'She walks home in the dark with a wet pig. They don’t speak.', 'pig'],
    ['A man with a big smile', '“I haven’t killed anyone,” he says. “Today.”', 0, 'He nods. He’s used to it. He asks which way you walk home.', 'He sits down next to Lysis. There is now a free seat next to him.', 'axe', ['Lysis', 'He sat next to the wrong man, but only once.']],
    ['A writer with a notebook', '“What happens in there?” he asks. “And how do you spell it?”', 0, 'He goes home and writes nine pages about the door.', 'He tells everybody. The punishment for telling is death. His last words were “Is that with one L?”', 'pen', ['Aristides the Writer', 'He told.']],
    ['A tourist with a camera', '“Hello! Does anybody here speak English?” she says. “Is there a toilet?”', 0, 'You don’t understand a word. She takes a photo of the shed, and gives it two stars.', 'She claps at the holiest moment, and then she asks if there’s a gift shop. Auntie Doris says yes. It’s down the well.', 'cam', ['A Tourist', 'Two stars.']],
    ['An old man in terrible clothes', '“These are my oldest ones,” he says. “We’re keeping them for the baby afterwards, for luck.”', 1, 'In he goes. He has washed. The clothes haven’t.', 'He has walked fifteen miles with no shoes on. He turns round and walks fifteen more. He nearly gets home.', 'old', ['Geron', 'Thirty miles, no shoes, and no.']]
  ],
  REVEAL: ['The great secret', 'Everybody is sitting in the dark. Nobody breathes. Somebody lights one torch, and you hold up…', [
    ['One ear of wheat', 'wheat', 1, 'Nobody makes a sound. Then a big man at the back starts to cry. You don’t know why that worked. It worked at Eleusis too.'],
    ['{A}', 'beast', 0, '“{S}!” It’s dark, and nobody was ready. Half of them are still running. Xanthos ran the other way, and there wasn’t a door on that side.', ['Xanthos', 'He saw the secret. Then he saw the wall.']],
    ['Nothing', 'nothing', 1, '“We saw it,” they whisper on the way home. “We saw the Nothing.” They have never been so frightened. They all want to come again.']]],

  // ---------- step 9: the home
  ROOMS: { door: 'The front door', yard: 'The courtyard', store: 'The storeroom', hearth: 'The hearth' },
  HOMEGODS: { apollo: ['Apollo of the Street', 'door'], fence: ['Zeus of the Fence', 'yard'], jar: ['Zeus of the Stores', 'store'], hestia: ['Hestia', 'hearth'] },
  TIDY: ['Get into their homes', 'A cult isn’t safe until it’s in the kitchen. In the middle of the night you climb into somebody’s house, and you fall over all four of their gods. The father will be up at dawn to say good morning to every one of them. Put them back, quickly!'],
  TIDYSAY: {
    apollo: ['“I keep evil out,” says Apollo of the Street, from beside the door. “Are you evil? You look a bit evil.”', 'Now nobody is guarding the front door. A burglar walks in and sees you in your nightie.', ['A Burglar', 'He saw the goddess in her nightie.']],
    fence: ['“This is my yard,” says Zeus of the Fence. “That was my fence. You’ve just knocked it down with your bottom.”', '“I’m Zeus of the FENCE,” he says. “Can you see a fence in here?” Outside, the cow has noticed that there’s no fence.', ['Smikros', 'He met the cow.']],
    jar: ['“I look after the food,” says the jar, from inside its woolly scarf. “Put that back.”', '“I’m a jar of food,” says Zeus of the Stores. “Put me in there and somebody will eat me.” Somebody does.', ['Lamachos', 'He ate the god.']],
    hestia: ['“When somebody joins this family, we throw nuts at them,” says the fire. “You’re not in this family.” It throws a nut at you anyway.', 'You have put a fire there. Now there’s a fire there. The man next door leans over to say that he can smell burning.', ['Kephalos from Next Door', 'He could smell burning.']] },

  // ---------- step 10: the trial
  TAKEOVER: ['It has gone very quiet', 'You wake up, and nobody is bowing. There’s nobody there. There are lights in the graveyard, and singing.\nPhilon is sitting on the end of your bed. “We’d like a word,” he says. He has a list. It has {d} names on it, and it starts with his.', 'You wake up in the dark. There’s a desk, with Philon behind it. “You’re early,” he says. “We weren’t expecting you until the roof.”\nHe has a list. It has {d} names on it, and it starts with his.'],
  TRIAL: ['The ghosts put you on trial', 'Two experts have come to speak for you. Both of them are dead, so they have plenty of time. Send each witness to the right expert. If the jury understands what your cult was for, you might get off.'],
  LAWYERS: { F: ['The Functionalist', '“What does it do for the city?”'], S: ['The Symbolic Interactionist', '“What does it mean to them?”'] },
  WITNESS: [
    ['“When I was alive, your festival made the whole town feel like one big family. We couldn’t stand each other, but we came every year.”', 'F', 'Social cohesion: worship ties the whole town together.'],
    ['“When I put on my wreath, I felt like somebody new. I’m nobody now, and it still fits.”', 'S', 'Symbol and identity: the wreath told her who she was.'],
    ['“Everyone had a job at the festival, and everyone knew their place. The city ran like a body. I miss having one.”', 'F', 'Social roles and the organic analogy: every part does a job.'],
    ['“It was a broken cup to you. To me, it was how I said thank you.”', 'S', 'Meaning: a thing is worth whatever it means to the person who gave it.'],
    ['“We were all barefoot in the dark, in the same mud. The rich lady held my hand. It meant everything to me. Then she fell over.”', 'S', 'Communitas: Turner’s word for feeling equal together in the middle of a ritual.']
  ],
  RIGHTLAWYER: ['“Exactly!” says the expert. The jury nods. One of the heads comes off.', '“Exactly!” says the expert. The jury writes it down, through the paper.', '“Exactly!” says the expert. Somebody in the jury says “ooh”. They were going to say it anyway.'],
  WRONGLAWYER: ['“Not my kind of question,” says the expert. The jury starts to howl. It’s a hobby, but it doesn’t help.', 'The expert has never heard of this person. Philon crosses something out. It’s your name.', 'The expert coughs and looks at the floor. The floor has somebody’s hand in it.'],

  // ---------- after each step: {title, facts, theory, quote, who said it, section of the quote}
  BOX: {
    2: ['The altar was the one thing that a cult could not do without. It stood in the open air, so that the smoke could reach the gods. The temple faced the altar and the sunrise. Boundary stones or a low fence marked off the temenos, and people sprinkled themselves with water at the gate.', 'Sacred and profane (Durkheim): the stones turn an ordinary field into a special place, set apart.', 'The altar is an unbreakable shield, stronger than a fortification tower.', 'Aeschylus, Suppliant Women'],
    3: ['A god had a priest and a goddess had a priestess, often from the family that had always owned the land. The statue looked out through the temple doors at the altar. A title (an epithet) said which part of life a god looked after.', 'Social roles: being a priestess gave a family a special place in the community.', 'Priests, as tradition says, are expert in giving gifts through sacrifices from us to the gods as the gods wish them', 'Plato, Politicus'],
    4: ['It really worked like that. The thigh bones, wrapped in fat, were burned for the god, and the people shared the meat. The priest often got the skin, and at Oropus a shoulder too. Broken gifts still belonged to the god, so they were buried inside the sanctuary.', 'Social cohesion: almost every sacrifice ended with everybody eating together.', 'burn them the shining thighbones', 'Hesiod, Works and Days'],
    5: ['Gods were born immortal. Heroes had lived and died, so they were worshipped at their tombs, with offerings poured down into the ground. For gods of the sky (ouranic), people looked up, in daylight. For gods of the earth (chthonic), they looked down, usually at night. The ladder is ours.', 'Meaning: Athena of Victory and Athena of Health were one goddess, but she meant different things in each place.', 'We do not see the gods themselves, but we infer their immortality from the honors which they have', 'Pericles, in Plutarch', '4'],
    6: ['Cult myths explained why a place was holy or why people did something strange there. The Greek word for that reason is aition. Girls at Brauron played the bear for Artemis. At the Bouphonia, the “murder of the ox”, the knife really was put on trial and found guilty.', 'A shared story makes a shared identity: the Athenians said that they were all born from the earth of Athens.', 'Ever since that time the races of mortal men on earth have burned the white bones to the immortals on the smoky altars.', 'Hesiod, Theogony'],
    7: ['The order comes from your booklet’s festival for Poseidon: the priest, the temple keeper, the officials, the bulls and then everybody else. At the Panathenaea, Athena’s birthday, 100 girls carried baskets, up to 300 animals were sacrificed, and Athena got a new robe, the peplos.', 'Collective effervescence (Durkheim): the buzz of a huge crowd makes people feel like one city.', 'May you take pleasure in this and grant that he can dedicate another.', 'Telesinus, on a statue that he gave to Athena'],
    8: ['At Eleusis, people washed in the sea with their piglets, and then perhaps 30,000 walked barefoot from Athens. Murderers and people who didn’t speak Greek were banned. The punishment for telling the secret was death, so we still don’t know exactly what happened. One later writer says that it was an ear of wheat, shown in silence.', 'Communitas (Turner): barefoot and in the dark, everybody was equal for a while.', 'A dream forbade me to write a description of the things within the wall of the sanctuary.', 'Pausanias, who was not going to risk it'],
    9: ['The father was the family’s priest. Every day he greeted Zeus of the Fence (Herkeios) in the courtyard, Zeus of the Stores (Ktesios), who was a jar wrapped in white wool, and Apollo of the Street (Agyieus) by the front door. Hestia was the hearth. New babies, brides and slaves were welcomed there with dried fruit and nuts.', 'Symbol: “Where is your Zeus Herkeios?” was a way to ask “Where is your home?”', 'He did everything himself, but we shared in this sacrifice and joined with him in handling and placing the sacrificial victims', 'Isaeus, about somebody’s grandfather']
  },

  // ---------- funny worship: four of these turn up in each game. [title, text, picture, [choice, cultists %, suspicion, what happens, death] x 3]. Somebody always dies.
  WORSHIP: [
    ['They have written you a hymn', 'It has ninety verses, and the choir only knows one note. They have been going since breakfast. What do you do?', 'sing', [
      ['Join in', 8, 5, 'You don’t know the words, so you sing “me” ninety times. The tenor holds the last note. He goes red. He goes blue. He’s still holding it.', ['Arion the Tenor', 'He held the last note.']],
      ['Fall asleep', 12, 12, 'You snore. They think that it’s a prophecy. They write it all down, and they build a bridge the way it tells them to.', ['Daidalion', 'He was the first one over the bridge.']],
      ['Ask for a shorter one', 0, 2, 'They cut it to one verse. Then they go to look for the man who wrote the other eighty-nine.', ['The Poet', 'He ran out of rhymes, and then of road.']]]],
    ['They won’t stop kneeling', 'They have been kneeling for six hours. You forgot to tell them to stop. It has started to snow. What do you do?', 'kneel', [
      ['See how long they can do it', 12, 12, 'The record is nine hours. It belongs to Leon, and he’s going to keep it.', ['Leon', 'Excellent posture.']],
      ['Tell them to get up', 0, 3, 'Everybody gets up except Leon. You tell them all to be more like Leon. Then somebody pushes him, and he goes over like a chair.', ['Leon', 'He was very good at it.']],
      ['Put candles on them', 8, 6, 'It looks beautiful. It looks even better when you get to the man who sells the hay.', ['Leon the Hay Man', 'He lit up the room.']]]],
    ['They want to kiss your statue', 'Everybody wants to kiss its foot. There’s a queue all the way down the hill. The foot has been a bit loose since Tuesday. What do you do?', 'kiss', [
      ['Let them all kiss it', 10, 9, 'It takes four hundred kisses. It’s the next one that does it.', ['Philemon', 'He kissed her foot. It kissed him back.']],
      ['Move the queue along', 6, 5, 'You tell everybody to take one step back. It’s a long queue, and it’s a short cliff.', ['Klearchos', 'He was at the end of the queue.']],
      ['Offer them the hand', 0, 2, 'They shake its hand. It’s a very firm handshake, and then it’s a very heavy arm.', ['Philemon', 'He had her hand. Then he had all of her.']]]],
    ['They want a prophecy', 'They ask you to tell them the future. You look into a bowl of soup for a long time, because you’re hungry. What do you say?', 'soup', [
      ['“It will rain.”', 0, 3, 'It rains for nine days. People have started to ask if you could look into a different soup.', ['Noemon', 'He was told that it would rain.']],
      ['“You will meet a tall stranger.”', 8, 6, 'It was your statue. It’s very tall, and it was on its way down.', ['Theokles', 'He met a tall stranger.']],
      ['“Beware of the cheese.”', 12, 12, 'Everybody laughs. Then a cart comes loose at the top of the hill. It’s full of cheese.', ['Menon', 'He laughed at the cheese.']]]],
    ['They have found your toenail', 'They have built it a small temple. It has more visitors than you do. What do you do?', 'nail', [
      ['Throw them another nine', 12, 12, 'You throw them off the roof, like a bride. Forty men jump for the big one.', ['Tryphon', 'He caught it.']],
      ['Say that it isn’t yours', 0, 5, '“Then whose is it?” they ask. They look at everybody’s feet. They’re very angry when they get to Kimon.', ['Kimon', 'It was his toenail.']],
      ['Go and take it back', 6, 4, 'It’s guarded by two men with spears. They salute you. One of them forgets that he’s holding the spear.', ['Ariston', 'He was standing next to a salute.']]]],
    ['They have made up a dance', 'It goes round and round the altar, faster and faster. The altar is on fire, and it’s windy. What do you do?', 'dance', [
      ['Shout “Faster!”', 12, 12, 'It’s the best dance that anyone has ever seen. It’s so fast that Lampon leaves it. He goes over the wall, the road and most of the olive trees.', ['Lampon', 'He was the best dancer. Look up.']],
      ['Make them do it backwards', 8, 6, 'They can’t see where they’re going. Neither could the man who dug the well.', ['Hipponax', 'He did it backwards.']],
      ['Stop the music', 0, 2, 'Everybody stops, except for the man at the back.', ['Moschos', 'Everybody else stopped.']]]]
  ],

  // ---------- people who come to join (two of these in each game). [who, what they say, [pitch, 1 = wins them, what happens] x 3]. Wants come from the booklet.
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
  POWERHEAD: ['Being a goddess', 'You can do two things before the next step.'],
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
    ['Phaon', 'You sacrifice Phaon on Tuesday. He’d asked for Wednesday. You’re not made of days.', 'He had plans for Wednesday.'],
    ['Kleisthenes', 'Kleisthenes wants to say a few words first. You sacrifice him at “Firstly”.', 'Firstly.'],
    ['Echion', 'Echion says that his twin brother is the one who believes in you. So you do both, to be fair.', 'It should have been his brother.'],
    ['Philinna', 'Philinna points out that there won’t be any cultists left. She’s right, so there’s one fewer.', 'She was good with numbers.'],
    ['Oinops', 'You have started doing it to pass the time. Oinops passes with it.', 'It was a slow afternoon.']],
  NOKILL: 'Nobody will put their hand up for anything any more.',
  STATUES: ['It’s twice as big now. So is the nose. People come from miles away to stand in the shade.', 'It’s four times as big. When it’s windy, it hums. The man who built it is inside. He says that he’s fine.', 'You can see it from Crete. Crete has asked you to turn it round.'],
  NOSTATUE: 'It can’t get any bigger. The sky is in the way.',
  BRIBES: ['A philosopher tells the crowd that if you didn’t exist, you couldn’t have paid for his lunch. They go home to think about it.', '“What is a ladder, really?” asks the philosopher. Everybody has a headache. Nobody remembers the ladder.', 'He proves that you’re a goddess, using a triangle. Nobody wants to be the one who says that they didn’t follow it.', 'He says that doubt is a kind of worship. The people who doubt you are very annoyed to hear it.', 'He takes your money and says nothing for an hour. The crowd has never been so impressed.'],
  FACTKILL: 'The truth: the Greeks sacrificed animals, not people. Human sacrifice belongs mostly to their myths, such as the story of Iphigenia, and experts still argue about whether it ever really happened. (This part isn’t in your booklet.)',
  FACTSELL: 'The truth: there was nothing funny about slavery. Most Greek families, except for the poorest, probably owned slaves. Your booklet says that some were hired out for “excruciatingly hard and dangerous work in the mills and the mines”. A slave could run to a sanctuary for safety. (Section 9)',
  MOB: ['The mob is here', 'Somebody has found the ladder. Somebody else has found the bush with a seat in it. The whole town comes up the hill with torches, and this time nobody is kneeling.\nYou tell them that you’re immortal. They say that they would like to check.'],

  // ---------- things that come back to bite her: [title, text]
  PIRATES: 'There’s a black ship in the bay, and it’s very well organised. You sold {who}, and now {who} is in charge of the pirates. “I’ve brought my receipt,” says {who}. Half of your coins go off to sea.',
  STRIKE: 'Your cultists are on strike. They have made a sign that says WHAT WAS IN THE HOLE? You offer them a chair. Some of them leave, and they take the chair.',
  STUCK: 'You’ve made them bow so often that nobody can stand up straight. They all come home from the market with the wrong wife. The town has started to ask what goes on up here.',
  OVERTAKEN: 'Philon’s cult is now bigger than yours. He has sent you a card. It says: THINKING OF YOU. It’s damp.',

  // ---------- the rival cult. Philon was the first to die, so he runs it.
  GHOSTS: [
    ['A meeting in the graveyard', 'It’s midnight, and there are lights behind the temple. The ghosts have started their own cult, and Philon is in the chair. He goes through it a bit.\n“Welcome to the Cult of the Late Philon,” he says. “No chores. No ladders. Bring your grandparents, they’re not doing anything.” The grandparents have come. So have theirs.'],
    ['The ghosts have a festival', 'It’s on the same night as yours. They don’t need torches, because they glow. There are posters everywhere: YOU ONLY DIE ONCE. Your own cultists are leaning over the wall to listen to the singing, and some of them have brought a chair.']],
  COMPLAINTS: ['“I was told that it was an honour. I’ve asked around. It wasn’t.”', '“I’d like it written down that I had a ticket for the wrestling.”', '“She got my name wrong. During.”', '“I’m not angry. I’m just cold, and I’m always going to be.”', '“Has anybody seen my other half? The bottom one.”', '“I left a pie in the oven. That was in March.”', '“My wife has married the man who sold us the coffin.”', '“I can walk through walls now, and nobody will let me in.”', '“She told my mother that I had gone to live on a farm.”', '“I would do it again. No, I wouldn’t. Can you cross that out?”', '“It’s the damp.”', '“She sent my family a bill.”'],
  GHOSTASK: 'What will you do about them?',
  GHOSTDO: {
    pour: ['Pour them some milk and honey', 'You pour it into the ground, in the dark, and you say sorry to a field. There’s a long silence, and then a small burp. They’ll leave you alone for now.'],
    ignore: ['Ignore them', 'You put a cushion over your head. In the morning some of your cultists have gone. There’s a list of new members on the graveyard gate, and it’s in their handwriting.'],
    shout: ['Go out there and shout at them', 'You shout at the graves until the sun comes up. From the road, it’s a woman in a nightie telling a field that it’s fired. Quite a lot of people use that road.'] },
  GHOSTFACT: 'The Greeks really did look after the dead. They poured milk, honey and wine down into the graves of heroes, and they thought that a hero could do harm if you forgot him. (Section 5)',

  // ---------- the end
  VERDICT: {
    free: ['Not guilty, somehow', '“You were a terrible goddess,” says Philon. “But you held the town together, and you meant something to us. The experts were very clear about it.” The jury votes to let you join the cult. You start on Monday. You’ll be polishing.'],
    guilty: ['Guilty', '“Nobody understood a word of that,” says Philon. The jury finds you guilty of everything, including some things that you hadn’t thought of. The sentence is chores, for ever. Monday: polish the dead. Tuesday: dig a hole. Wednesday: get in the hole.'] },
  ROOF: '“There’s only one problem,” says Philon. “This is a members’ club, and you’re alive.”\nHe looks up. You look up. You’re both standing in your temple. “Philon,” you say, “who’s holding up the roof?”\n“I am,” says Philon. He lets go.',
  NOROOF: '“You’re already dead,” says Philon, “so that saves us a roof.” He looks a little disappointed. He had been practising.',
  AFTER: { ghosts: 'Nobody comes to your funeral. They’re all at Philon’s. He has {g} members now, and you have {a}. It’s only staying for the bread.', mine: 'Your cult goes on without you. {n} cultists come to your grave every year, and they pour milk, honey and blood down a hole, right onto your head. You’re a heroine now. “There’s no hurry,” says Philon. He only has {g}. “Everybody joins in the end.”' },
  YOURGRAVE: ['She asked who was holding up the roof.', 'They did have some questions.'],
  THEORY: [['Functionalism', 'Your cult gave the city a festival, a feast, some rules and somewhere to bury people. A functionalist would say that the people were really celebrating themselves.', '0'], ['Symbolic interactionism', 'You were a fraud, but the old lady still had hope, and the broken cup still meant thank you. What it meant to them was real.', '0'], ['Both together', 'The same festival did a job for the city and meant something different to every person in it. You need both theories to see all of it.', '10']],
  GLYKON: ['Somebody really did this', 'A man called Alexander started his own cult in the town of Abonoteichus, in the time of the Roman empire. His god was a snake called Glykon. It was a big tame snake with a painted linen head that looked a bit human, and horsehairs made its mouth open and shut. He “found” the god as a baby snake in a goose egg, which he had buried in the mud the night before. To make it talk, he fixed cranes’ windpipes together into a tube, and a helper spoke into the other end. A question cost one drachma and two obols. He even had his own Mysteries, with torches.\nIt worked. There were coins with Glykon on them.', 'This isn’t in your booklet, and it’s hundreds of years after the rest of this unit. It comes from Lucian, who wrote Alexander the False Prophet, and Lucian hated him, so be careful how much you believe.']
};
