/* Iliad (Year 12): "The Real Heroes of Troy", ALL THE WORDS. The working parts are in game.js. Dec 2026.
   You are Zeus, on the couch, with the remote. The Trojan War is a reality show, and the dead are the audience.
   A SCENE: say = what is on the telly. fog / dream / bolt / swap / watch = what each button does:
     [the words, ratings up or down, who gets angrier (H Hera, A Athena, R Ares, P Aphrodite; a minus sign calms them), how many die]
   real = the button that is what really happens in Homer, ref = where. (Checked against Murray's translation, PerseusDL.)
   SEG = the order of each episode. CAPS = confession cams: pick the right caption. WOMEN = [name, first half, second half, where it comes from]:
   "Cut" hides the second half until the credits. ADS = [name, words, L loud or S soothing].
   TRUE = what really happens, with a quotation that is word for word from pages.txt (the test checks).
   LIMITS: Briseis, Helen, Andromache and Hecuba are never the joke, and nobody jokes about women being captured. Episode 6 stops being
   funny at the river. Priam and Achilles are told straight. The women's words are made up, but every fact in them is in Homer. */
window.TRY = {
  TITLE: 'The Real Heroes of Troy',
  OPEN: ['The Real Heroes of Troy', 'You’re Zeus. You’re on the couch, on Olympus, with your family and your remote.\nThe Trojan War’s on the telly. It’s season ten. Everybody’s in it because of you, and nobody’s allowed to leave.\nWho’s watching? The dead. They’ve got nothing else on, and every man who dies is a new viewer.', 'Keep the **ratings** up, or the show’s cancelled. Killing people works very well.', 'Keep the **couch** calm. When a god gets too angry, they climb into the telly, and they take one of your buttons with them.', 'One button in every scene is **what really happens in Homer**. See how many you can find.'],

  BTN: { fog: ['Fog', 'Hide somebody'], dream: ['Bad dream', 'Put an idea in a head'], bolt: ['Thunderbolt', 'You know what this does'], swap: ['Disguise', 'Turn someone into someone else'], watch: ['Just watch', 'Touch nothing'] },
  GODS: { H: ['Hera', 'Wants the Greeks to win'], A: ['Athena', 'Wants the Greeks to win'], R: ['Ares', 'Wants a fight'], P: ['Aphrodite', 'Wants the Trojans to win'] },
  TAKES: { H: 'dream', A: 'swap', R: 'bolt', P: 'fog' },
  CLIMB: {
    H: 'Hera puts down her drink, takes off her earrings and climbs into the telly. She’s taken the **Bad dream** button. She says that she won’t be long.',
    A: 'Athena climbs into the telly in full armour. She’d been wearing it under her dressing gown. She’s taken the **Disguise** button, and you’ve no idea who she is now.',
    R: 'Ares runs at the telly, shouting. He misses. He runs at it again. He’s in, and he’s taken the **Thunderbolt** button. He’s chewing it.',
    P: 'Aphrodite climbs into the telly in the wrong shoes. She’s taken the **Fog** button. She says that it’s good for her skin.'
  },
  WOUND: 'It looks like much more fun in there. Everybody who’s still on the couch is getting crosser.',
  // what somebody on the couch says after a scene: [cross, calm]
  SAYS: {
    H: [['“I see,” says Hera. She doesn’t say what she sees.', '“No, you go ahead,” says Hera. “It’s only a war.”', 'Hera’s writing something down. It’s a long list, and you’re all of it.', '“I wore out two horses getting that army together,” says Hera.'], ['Hera passes you an olive. It’s a trap.', '“Hm,” says Hera. That’s the nicest thing she’s said since spring.']],
    A: [['Athena’s sharpening something, and looking at you.', '“That was one of mine,” says Athena. “I’d only just finished him.”', '“I’m not angry,” says Athena. “I’m making a plan.”', 'Athena’s owl has turned its back on you.'], ['Athena nods. The owl nods.', '“Sensible,” says Athena. She sounds surprised.']],
    R: [['Ares has bitten the cushion.', '“BORING,” says Ares, and throws a grape at the telly.', 'Ares is crying, and he wants everybody to know it’s rage.', '“That’s not FAIR,” says Ares, who’s a god, and four thousand years old.'], ['“AGAIN,” says Ares. “DO IT AGAIN.”', 'Ares is happy. It’s much worse.']],
    P: [['Aphrodite has gone very quiet and very pretty.', '“He had such nice arms,” says Aphrodite. “Had.”', '“Well, I think you’re all horrible,” says Aphrodite, who started it.', 'Aphrodite’s put her sunglasses on. We’re indoors.'], ['Aphrodite’s doing her nails. All’s well.', '“Aw,” says Aphrodite, at a massacre.']]
  },
  DAD: ['You use your **Dad Voice**. “I could hang the lot of you off the end of a gold chain,” you say, “with the land and the sea as well.” They all sit down.', '“Don’t make me get the chain,” you say. They remember the chain.', '“I’ll turn this mountain round,” you say. Everybody’s very quiet.', '“Who’s the strongest?” you say. “You are,” they say. They hate this bit.', '“Tartarus,” you say. It’s only one word, but it’s got no windows.'],
  DADREF: 'He really says this one. It’s in Book 8, and the chain’s gold.',

  DROP: ['The show’s been cancelled', 'The ratings have hit the floor. Hades has given your slot to a programme about soil.\nWith nobody watching, there’s no reason to go on fighting. The Greeks go home. The Trojans open the gates, and let the children out to play. Thousands of people are alive tonight, and it’s all your fault.\nYou’re furious.', 'Start the war again'],
  LOW: ['The show’s been cancelled', 'You needed {t}, and you got {r}. The dead have switched over. They’re watching a programme about soil.\nWith nobody watching, everybody goes home. There’s a wedding. Somebody plants some beans. It’s peace, and it’s disgusting.', 'Start the war again'],
  EMPTY: ['There’s nobody left on the couch', 'All four of them are in the telly, and they’ve got all your buttons. You can see them. They’re waving.\nIt’s their show now. You’re in the credits, under “with thanks to”.', 'Get them out, and try again'],

  EPS: {
    1: { name: 'Somebody Took My Prize', target: 50, say: 'The king, Agamemnon, has had to give back his prize. So he’s taking somebody else’s. He’s picked Achilles, who’s the best killer in the world, and who’s standing right there with a sword.\nThe prize is a woman called Briseis. Nobody’s asked her.' },
    2: { name: 'The Duel That Nobody Finished', target: 54, say: 'Paris once stayed at Menelaus’s house. He ate his food, slept in his spare room, and left with his wife. That’s why we’re all here.\nToday the two of them will fight, and whoever’s left can have Helen. Then everybody goes home.\nYou can see the problem. If everybody goes home, there’s no show.' },
    3: { name: 'The Man in the Frightening Hat', target: 58, say: 'This is Hector. He’s Paris’s brother, and he’s everything that Paris isn’t. He’s got a wife, a baby, and a whole city that expects him to save it.\nThe viewers love him. That’s a very bad sign, on this show.' },
    4: { name: 'Know Your Limits', target: 62, say: 'Some of this one was filmed earlier. It was too good to cut.\nDiomedes is having the best day of his life. Athena’s cleaned his eyes for him, so he can see which people on the battlefield are gods. She’s told him which ones he’s allowed to stab.' },
    5: { name: 'Don’t Fall Asleep', target: 66, say: 'You promised Achilles’s mum that the Greeks would lose until they were sorry. They’re losing. It’s going beautifully.\nHera’s just come in. She’s wearing perfume.' },
    6: { name: 'The Last Episode', target: 0, say: 'Patroclus is dead, and Achilles has stopped sulking.\nHe’s got new armour. He won’t eat. He doesn’t want his prize, or an apology, or to go home. He wants Hector.\nThe ratings are the best that you’ve ever had.' }
  },
  SEG: {
    1: ['s:sword', 'c:achilles', 's:tent', 'ad', 's:beach', 'w:briseis', 'true'],
    2: ['s:strap', 'c:paris', 's:truce', 'ad', 's:swapshop', 'w:helen', 'true'],
    3: ['s:baby', 'w:andromache', 's:vultures', 'ad', 'c:sarpedon', 's:wall', 'true'],
    4: ['s:wrist', 's:ares', 'c:diomedes', 'ad', 's:sorry', 'true'],
    5: ['s:hera', 'c:agamemnon', 's:armour', 'ad', 'son', 's:slap', 'true'],
    6: ['s:brawl', 'river', 'scales', 'w:hecuba', 'quiet', 'tent', 'credits']
  },

  SCENES: {
    sword: { say: 'Achilles has got his hand on his sword. He’s going to kill Agamemnon in front of everybody. That’d finish the show in the first five minutes.', real: 'swap', ref: 'Book 1',
      fog: ['Nobody can see anything. Achilles stabs a tent. It’s survived by two smaller tents.', -2, 'R1', 0],
      dream: ['Agamemnon nods off on his feet, and dreams that he’s wise. He wakes up and makes a speech. Eleven men die of natural causes.', 7, 'H1A1', 11],
      bolt: ['You miss Achilles. You miss Agamemnon. You hit lunch. The two halves of the army blame each other, and forty men die over a sausage.', 13, 'H2A2', 40],
      swap: ['Athena goes down as nobody at all. She grabs Achilles by the hair, from behind, and only he can see her. To everybody else, he’s losing a fight with his own head. He puts the sword away.', 9, 'R1', 0],
      watch: ['He pulls the sword halfway out. Everybody waits. An old man called Nestor starts a story. By the end, nobody can remember who was angry.', -9, 'R1H-1', 0] },
    tent: { say: 'It’s night. Agamemnon’s asleep, in a very large tent. He’s snoring. That’s the whole scene. The viewers are starting to look at each other.', real: 'dream', ref: 'Book 2',
      fog: ['You fill the tent with fog. Agamemnon wakes up, can’t find his feet, and has four men punished for stealing them.', 5, 'H1', 0],
      dream: ['You send him a bad dream, dressed as somebody he trusts. “You’ll take Troy tomorrow!” it says. He believes it. Then, to test his army, he tells them all to go home. They do. They’re very fast.', 11, 'H2A1', 0],
      bolt: ['He wakes up in the next field, on fire, still giving orders. People are still following them. That’s the frightening part.', 12, 'H2A1', 6],
      swap: ['You turn Ares into Agamemnon’s pillow. Nobody had asked Ares. He bites.', 8, 'R2', 0],
      watch: ['He turns over. That’s the best bit. You’ve lost four hundred viewers, and they’re dead. They had nowhere to go.', -10, 'A-1H-1', 0] },
    beach: { say: 'Achilles won’t fight any more. He’s down by the sea, crying to his mum. You’ve promised her that the Trojans will win until the Greeks say sorry. Here come the Trojans.', real: 'bolt', ref: 'Book 8',
      fog: ['You hide the whole Greek army. The Trojans march straight past it, conquer some sheep, and go home delighted.', -4, 'R1', 0],
      dream: ['You give every Greek the same idea: that he’s left the gate open at home. Nine hundred men run for the boats. Thirty of them are flat now.', 9, 'H2', 30],
      bolt: ['You thunder from the mountain, and drop one right in front of the Greeks. They all turn green, and run.', 15, 'H2A2', 300],
      swap: ['You turn Hera into a cheerful Trojan, to lead the charge. She comes home with nine Trojan hats. She says that she doesn’t want to talk about it.', 10, 'H1P2', 9],
      watch: ['The two armies walk up to each other and stop. Without Achilles, nobody’s quite sure who goes first.', -8, 'R1', 0] },

    strap: { say: 'Menelaus has got Paris by the helmet, and he’s dragging him off by the head. Paris is being strangled by his own chin strap. It’s over. He’s lost.', real: 'fog', ref: 'Book 3',
      fog: ['The strap snaps. Aphrodite wraps Paris in a mist, and drops him in his own bedroom, smelling lovely. Menelaus has won an empty hat.', 12, 'H2A1', 0],
      dream: ['You put lunch into Menelaus’s head. He stops to think about it. Paris crawls away, finds it, and eats it. He always was a terrible guest.', 7, 'A1H1', 0],
      bolt: ['You hit Paris’s hair. It was the only part of him that was ready for war. Troy goes into mourning.', 11, 'P3', 0],
      swap: ['You turn Paris into Menelaus. Now there are two of them. They both say that Paris is a coward, and they’re both right.', 9, 'P1A1', 0],
      watch: ['Paris goes blue. It suits him. Aphrodite screams until you look the other way, and when you look back he’s gone.', -5, 'P2', 0] },
    truce: { say: 'Both armies have sworn, by you, that the war’s over. Men are sitting down, and taking their boots off. Somebody’s singing. The ratings are falling through the floor.', real: 'swap', ref: 'Book 4',
      fog: ['They go on singing in the fog. It’s quite beautiful. Nobody dies. It’s a disaster.', -12, 'H-1A-1P-1', 0],
      dream: ['Every man there dreams that the other side has stolen his boots. The war starts again, over boots. It makes about as much sense.', 11, 'P1A1', 150],
      bolt: ['You’re the god of promises, and you’ve just thrown a thunderbolt at one. Both sides look up. Then they look at each other. Then they blame the priest.', 13, 'H1A2', 60],
      swap: ['Athena goes down as a Trojan soldier. She finds Pandarus, who’s a very good shot, and not a very good thinker. He shoots Menelaus. That’s the end of the peace.', 16, 'P2R-1', 200],
      watch: ['Two men swap boots. One of them shows the other a drawing by his daughter. You feel sick.', -12, 'R1H1', 0] },
    swapshop: { say: 'Glaucus and Diomedes are meant to be killing each other. They’ve started talking about their families. It turns out that their grandfathers had dinner once. They’ve put their spears down.', real: 'dream', ref: 'Book 6',
      fog: ['You hide them from the war. They sit in the fog, and tell each other about their grandfathers. It’s all they ever wanted.', -7, 'H-1A-1', 0],
      dream: ['You take Glaucus’s brains away for a minute. He’s so pleased with his new friend that he swaps his gold armour for a bronze set. That’s a hundred cows’ worth, for nine.', 9, 'P1', 0],
      bolt: ['You’re the god who looks after guests. You’ve just thrown a thunderbolt at two of them. Hera asks you to say that again, slowly.', 11, 'H2A2', 0],
      swap: ['You turn Ares into somebody’s grandfather. He says that he’s never had dinner with anyone, and starts hitting people.', 14, 'A2H1R-1', 40],
      watch: ['They swap addresses. “You must come and stay,” says Diomedes. They agree to kill other people instead.', -5, 'R1', 0] },

    vultures: { say: 'Hector wants a fight, one against one. The Greeks are all looking at their feet. In the end, they send Ajax, who’s about the size of a barn. Athena and Apollo would like to watch, without being noticed.', real: 'swap', ref: 'Book 7',
      fog: ['Hector fights the fog. The fog does quite well. It’s called a draw.', 4, 'R1', 0],
      dream: ['Every Greek dreams that somebody else has volunteered. So does Ajax. Hector stands there until it gets dark, feeling silly.', -4, 'R1', 0],
      bolt: ['You hit the tree next to them, for the drama. There were two vultures in it, and they were both your children.', 13, 'A3', 0],
      swap: ['Athena and Apollo turn into vultures, and sit in a tree. They have a lovely time. After that, Hector and Ajax give each other presents, and go home.', 9, 'R1', 0],
      watch: ['They hit each other with bigger and bigger rocks. Then somebody says that it’s bedtime, and they stop. It’s a very odd war.', 3, 'R1', 2] },
    baby: { say: 'Hector’s come home for ten minutes. He holds out his arms to his baby son. The baby sees the helmet, with the horsehair nodding on the top, and screams.', real: 'watch', ref: 'Book 6',
      fog: ['You hide the helmet. The baby stops crying. Now Hector’s late for the war, because he can’t find his hat.', 5, 'A1', 0],
      dream: ['You show Hector the future, just for a second. He doesn’t jump. He knew it already.', 3, 'P1', 0],
      bolt: ['You put your finger on the button. Everybody on the couch turns round, and looks at you. You put your finger somewhere else.', -6, 'H1A1P1', 0],
      swap: ['You turn the helmet into a duck. The baby loves the duck. Hector will have to go out and face the Greeks in the duck.', 11, 'P1R1', 0],
      watch: ['His mum and dad both laugh. Hector takes the helmet off, puts it on the ground, and kisses him. That’s all. Nobody dies for a whole minute.', -7, 'H-1A-1P-1R1', 0] },
    wall: { say: 'The Trojans have got to the Greek wall. An eagle drops a live snake on them. “That’s a sign,” says Polydamas. “We should stop.” “I don’t care about birds,” says Hector.', real: 'fog', ref: 'Book 12',
      fog: ['You blow a great cloud of dust into the Greeks’ faces. Hector picks up a rock that two men couldn’t lift, and goes in through the gate. He doesn’t open it first.', 17, 'H2A2', 400],
      dream: ['You make Polydamas dream that he’s in charge. He sends everybody home, to be sensible. The viewers have started watching a bowl of fruit.', -10, 'R2H-1', 0],
      bolt: ['You hit the eagle. It was your eagle. You’d sent it.', 9, 'P1H1', 1],
      swap: ['You turn the snake into Poseidon. He’s been thrown at an army by a bird, and he’d like to know whose idea it was.', 12, 'H2P1', 30],
      watch: ['Hector goes for the wall anyway. It takes all afternoon, and there’s a lot of grunting.', 4, 'H1', 90] },

    wrist: { say: 'Aphrodite’s gone down to carry her son off the battlefield. Diomedes has seen her. He knows exactly who she is, and he’s running.', real: 'watch', ref: 'Book 5',
      fog: ['You hide her in a cloud. It’s a pink cloud, and it’s shrieking. Diomedes finds it very quickly.', 11, 'P2', 0],
      dream: ['You remind Diomedes that he’s only human. “Yes,” he says, “I know.” He’s the only one down there who does.', -3, 'A-1P1', 0],
      bolt: ['You aim at Diomedes. Athena nudges your elbow. You’ve hit some Trojans who were having a sit-down.', 13, 'P2A1', 70],
      swap: ['You turn Aphrodite into an enormous soldier. Diomedes loves fighting enormous soldiers.', 12, 'P3', 0],
      watch: ['He stabs her in the wrist. She screams, drops her son, and comes home crying. You tell her, kindly, that she should stick to weddings.', 13, 'P2', 0] },
    ares: { say: 'Now Ares is in the battle himself. He’s killing people with his own hands, and he’s taking their armour. Gods aren’t meant to do that. It looks greedy.', real: 'swap', ref: 'Book 5',
      fog: ['You hide Ares. He kills a great many people in the fog. Some of them were on his side.', 13, 'A2H2', 160],
      dream: ['You give Ares a nice dream about a garden. He wakes up crying, and kills the garden.', 8, 'R2', 0],
      bolt: ['You hit your own son in the bottom. The viewers ask to see it again. You show it again.', 15, 'R3', 0],
      swap: ['Athena puts on a cap that makes her invisible. She gets into Diomedes’s chariot, and helps his spear into Ares’s tummy. He screams as loudly as ten thousand men, and runs home to tell you.', 16, 'R3', 20],
      watch: ['Diomedes sees that it’s a god. He tells everybody to walk backwards, facing the front. Good manners are terrible telly.', -6, 'A1', 15] },
    sorry: { say: 'The Greeks are losing so badly that Agamemnon’s trying to buy Achilles back. He’s sent a list: gold, horses, seven cities. Everybody’s noticed that “sorry” isn’t on it.', real: 'watch', ref: 'Book 9',
      fog: ['You hide the presents. Now they’ve got nothing to talk about but their feelings. It’s unbearable.', -9, 'R1H-1A-1', 0],
      dream: ['You put the word “sorry” into Agamemnon’s head. He doesn’t know what it is. He sends somebody to kill it.', 10, 'H1A1', 1],
      bolt: ['You hit the gold. It’s all one piece now. It looks like a horse who’s had some news.', 9, 'H2', 0],
      swap: ['You turn Ares into an apology. Achilles looks him up and down. “That’s the worst one yet,” he says, and throws him in the sea.', 12, 'R2', 0],
      watch: ['Achilles says that he wouldn’t come back for as many presents as there are grains of sand. Then he gives everybody dinner, because he’s got lovely manners.', 6, 'H1A1', 0] },

    hera: { say: 'Hera’s borrowed a belt from Aphrodite. It makes people fall in love. She says that she’s only popping in. She’s never popped in. There’s an odd bird in the tree outside, and it’s yawning.', real: 'fog', ref: 'Book 14',
      fog: ['You wrap the two of you in a golden cloud, so that nobody can see. The bird was Sleep. When you wake up, the Greeks are winning, and somebody’s moved the remote.', 13, 'P2R1', 250],
      dream: ['You try to send Hera a dream. She sends it back. You wake up an hour later with a moustache drawn on.', 9, 'P1', 60],
      bolt: ['You reach for the thunderbolt. Hera’s sitting on it.', 5, 'H2', 0],
      swap: ['You disguise yourself as a cushion. Hera sits down, and tells the cushion everything that she’s ever thought about you. It takes until Thursday.', 10, 'H-2A1', 0],
      watch: ['You go on looking at the telly, and not at Hera. She’s so surprised that she sits down and watches it with you. The bird goes home.', -5, 'H1', 0] },
    armour: { say: 'Achilles is back! No, he isn’t. It’s his best friend, Patroclus, wearing Achilles’s armour. He’s the nicest man in the army. The Trojans are running away from an outfit.', real: 'swap', ref: 'Book 16',
      fog: ['You hide the man, and leave the armour. An empty suit chases eight hundred Trojans into a ditch.', 14, 'P2R1', 80],
      dream: ['You tell the Trojans that it’s only Patroclus. They stop running, and turn round. They look a bit hurt.', 6, 'H1A1', 40],
      bolt: ['You hit the armour. It’s very good armour. Patroclus hums for the rest of the day.', 10, 'H1A2', 12],
      swap: ['You press Disguise. It’s already on. Patroclus **is** the disguise, and it’s working. He’s chased them all off the ships.', 13, 'P2R1', 300],
      watch: ['The armour does all the work. Patroclus is starting to think that it’s him.', 5, 'P1', 120] },
    slap: { say: 'Patroclus was told to save the ships, and then come straight home. He hasn’t come straight home. He’s attacking Troy, all by himself. Apollo’s pushed him off three times. That’s the man who was fighting your son.', real: 'fog', ref: 'Book 16',
      fog: ['Apollo walks up behind him in a thick mist, and hits him on the back with a flat hand. His helmet comes off. It doesn’t take long, after that. He’d been kind to everybody.', 17, 'H2A2', 28],
      dream: ['“Remember what Achilles told you,” you say, inside his head. “Just one more go,” says Patroclus. It hardly needed a god.', 9, 'A1H1', 9],
      bolt: ['You drop one right in front of him, as a warning. He thinks that it’s applause. He bows, and that’s how Hector gets him.', 13, 'A2', 9],
      swap: ['Athena goes down as Achilles, to shout at him to come back. Now there are two Achilleses, and he wants to impress both of them.', 11, 'P1R1', 19],
      watch: ['He runs at the wall a fourth time. He’s forgotten that he isn’t a god. Apollo hasn’t.', 8, 'A2', 10] },

    brawl: { say: 'The gods have all climbed into the telly now, every one of them, and they’re hitting each other. Athena’s got Ares with a rock. Hera’s boxing Artemis’s ears, with Artemis’s own bow.', real: 'watch', ref: 'Book 21',
      fog: ['The fog’s full of people saying “Ow”, in very old Greek.', 9, '', 0],
      dream: ['You send them all to sleep. They carry on fighting. It’s a family.', 9, '', 0],
      bolt: ['You throw one in. Nobody notices. Somebody throws it back.', 9, '', 0],
      swap: ['You disguise them all as each other. Ares finally wins a fight. It was against himself.', 9, '', 0],
      watch: ['You sit back, and laugh until your crown falls off. Nobody’s really hurt. Nobody up here can be.', 9, '', 0] }
  },

  CAPS: {
    achilles: { who: 'Achilles', say: 'I’m not sulking. Write down that I’m not sulking. The whole army gave me that prize, and he took it, and everybody was looking. So I’m just going to sit over here until a lot of my friends are dead.', ok: 'time',
      o: { time: ['Timē', 'His honour’s a thing that you can hold, so it’s a thing that you can take'], xenia: ['Xenia', 'He’s been a rude guest'], soph: ['Sōphrosynē', 'He’s staying calm'] },
      yes: 'Good caption. Timē is honour that people can see, and count. Take the prize, and you’ve told the whole army that he’s worth less.',
      no: { xenia: 'He isn’t anybody’s guest. He’s in his own tent, with his own army, and he’s not coming out.', soph: 'Achilles throws the camera into the sea. He does it calmly.' } },
    paris: { who: 'Paris', say: 'Honestly? I’d do it all again. He gave me a bed, and he gave me dinner, and I said thank you. I don’t know what more he wants.', ok: 'xenia',
      o: { kleos: ['Kleos', 'He’ll be famous for his courage'], xenia: ['Xenia', 'There are rules for guests, and he’s broken all of them'], menis: ['Mēnis', 'He’s burning with holy rage'] },
      yes: 'Good caption. Hosts and guests look after each other, and it’s Zeus who punishes the ones who don’t. That’s you, by the way.',
      no: { kleos: 'He’ll be famous. It won’t be for that.', menis: 'He’s never been cross in his life. It gives you lines.' } },
    sarpedon: { who: 'Sarpedon', say: 'Back home, Glaucus and I get the best seats, the best meat and the best land. So now we’ve got to stand at the front. That’s the bill. If we could live for ever, I wouldn’t bother. But we can’t, so come on.', ok: 'kleos',
      o: { ate: ['Atē', 'A god’s made him stupid'], kleos: ['Kleos', 'You die anyway, so win something that doesn’t'], xenia: ['Xenia', 'He’d like a better seat'] },
      yes: 'Good caption. Kleos is what people say about you when you’re dead. “That’s my boy,” you say, to nobody. He really is your son.',
      no: { ate: 'He’s the most sensible person on the programme. Nobody’s been near him.', xenia: 'He’s already got the best seat. That’s his whole point.' } },
    diomedes: { who: 'Diomedes', say: 'I’ve stabbed two gods this week. Then I went for Apollo, and he told me to stop. So I stopped. All right, it was my fourth go. But I did stop.', ok: 'soph',
      o: { hybris: ['Hybris', 'He thinks that he’s as good as a god'], time: ['Timē', 'He wants a prize for it'], soph: ['Sōphrosynē', 'He knows where the edge is, and he stays on the right side'] },
      yes: 'Good caption. Sōphrosynē is knowing your limits. Remember the fourth go. Somebody else is going to have one.',
      no: { hybris: 'That’d be the man who doesn’t stop. You’ll meet him next week.', time: 'He’s already got Ares’s blood on his spear. Where would he put a prize?' } },
    agamemnon: { who: 'Agamemnon', say: '(Filmed later.) It wasn’t me. It was Zeus. And Fate. And a Fury, who walks about in the dark. I was blinded. Anyway, that’s all behind us, and who’d like some horses?', ok: 'ate',
      o: { ate: ['Atē', 'He was blinded by a god, or so he says'], aidos: ['Aidōs', 'He’s too ashamed to look at us'], kleos: ['Kleos', 'What a hero'] },
      yes: 'Good caption. Atē is the blindness that a god sends. He still pays for what he did, though. Everybody on the couch looks at you. You look at the ceiling.',
      no: { aidos: 'He’s looking straight at the camera. He’s found his good side.', kleos: 'Agamemnon asks for a copy of that caption. He asks for forty.' } }
  },

  WOMEN: {
    briseis: ['Briseis', 'I’m the prize. My name’s Briseis. Achilles killed my husband, and he killed my three brothers.', 'Now two men are shouting, in front of a whole army, about which of them has been treated badly. Neither of them means me.', 'Books 1 and 19'],
    helen: ['Helen', 'I’m weaving the war. There’s a lot of it. I left a daughter at home, and all my friends. I wish that I’d died before I came.', 'I told Aphrodite that I wouldn’t go back to him today. She told me what would happen to me if I didn’t. I think you’ve done all this so that we’ll be a song, for people who haven’t been born yet. So you’re listening, then. Hello.', 'Books 3 and 6'],
    andromache: ['Andromache', 'Achilles killed my father. He killed my seven brothers, all on the same day. My mother’s dead too. So Hector’s my father now, and my mother, and my brother, and my husband.', 'I asked him to stay up here on the wall. I even told him where the wall’s weak. He said that he’d be ashamed. He said that it’s me he worries about the most. Then he put his helmet on, and went. We’re all at home now, crying for him. He isn’t dead yet.', 'Book 6'],
    hecuba: ['Hecuba, Hector’s mother', 'I stood on the wall, and I called to him to come inside. I told him to remember that I’d fed him when he was a baby. Everybody heard me. So did he.', 'I loved him the most. When Achilles caught my other sons, he sold them, over the sea. This one, he tied to a chariot, and dragged round his friend’s grave. It didn’t bring his friend back.', 'Books 22 and 24']
  },
  WASK: ['{n} would like to say something. The viewers are getting up to make a snack.', 'Let her finish', 'Cut back to the fighting'],
  WDONE: ['You let her finish. Nobody on the couch says anything. Some of the viewers have gone.', 'You cut to a man falling off a wall. The viewers cheer. Her microphone’s still on.'],

  ADASK: ['We’ll be right back', 'Two sponsors want the slot. Whose gold do you take?', 'Loud. Good for the ratings.', 'Soothing. Good for the couch.'],
  ADS: {
    1: { L: ['Hephaestus Armour', 'This spear through the neck was brought to you by **Hephaestus Armour**.\nHephaestus Armour. It covers nearly all of you.'], S: ['Nestor’s Bedtime Stories', 'Can’t sleep? Try **Nestor**. He’s old, he was there, and he’ll tell you about it.\nMay cause dawn.'] },
    2: { L: ['Paris’s Hair Oil', '**Paris’s Hair Oil**. For the man who’s just leaving, by the window, with your wife.\nNow in a travel size.'], S: ['Olympus Life Insurance', '**Olympus Life**. We’ve got you covered, in fog.\nActs of gods aren’t covered. They’re all acts of gods.'] },
    3: { L: ['Trojan Homes', 'City living, by the sea! Strong walls, friendly neighbours, lovely big gates.\n**Trojan Homes**. A lot of them will be free quite soon.'], S: ['Ajax Shields', 'Are you hiding behind something smaller than a cow? Hide behind seven.\n**Ajax Shields**. The cows weren’t asked.'] },
    4: { L: ['Have you been injured in a war that wasn’t your fault?', 'Have you been injured in a war that wasn’t your fault? Call **Pandarus and Sons**.\nPandarus can’t come to the phone. He’s been hit in the mouth.'], S: ['Ambrosia', '**Ambrosia**. The only breakfast that stops you being dead.\nNot available to you.'] },
    5: { L: ['Styx Ferries', 'One coin. One way. **Styx Ferries**.\nAsk about our group bookings. We do armies.'], S: ['Sleep', 'He’s a god, and he’ll knock out anybody. **Sleep**. Ask his brother, Death. They’re twins.\nFrom the makers of last night.'] }
  },
  ADDONE: { L: 'The dead love it. The couch talked all the way through.', S: 'Everybody on the couch has stopped shouting, and gone to get a drink.' },

  SON: { h: 'That’s your son', say: 'Sarpedon’s walked into shot. He’s the one who said that if you get the best seat, you’ve got to stand at the front. He’s about to fight Patroclus, and he’s going to lose.\nThere’s a button on the remote that you’ve never noticed before.\n“Do it, if you like,” says Hera. She isn’t shouting. “But we won’t all clap. There are a lot of gods’ sons on that field.”',
    b: ['Save him', 'Let it happen'],
    let: 'You take your finger off the button.\nIt rains, all over Troy, and the rain’s red. That’s you. When it’s over, you send Sleep and Death to carry him home, very gently, to the people who knew him.\nThe ratings go up. “What’s the score?” says Ares.',
    save: 'You press it. Sarpedon’s at home in Lycia, in the sun, holding a spear, and wondering where everybody’s gone.\nThen Aphrodite leans over, and presses it for her son. Ares presses it for his. Thetis comes all the way up from the sea, and presses it for Achilles.\nBy tea time, the only men left on the battlefield are the ones with nobody on the couch. They go on dying. Nobody’s watching.',
    b2: ['Put him back', 'Leave him at home'],
    back: 'You put him back. He doesn’t look surprised.\nIt rains, all over Troy, and the rain’s red. That’s you. You send Sleep and Death to carry him home.\nThe ratings go up. “What’s the score?” says Ares.',
    keep: 'You leave him at home. The rest of the sons come back, one by one, because the viewers want them. You don’t look at Hera.\nIn Homer, Zeus thinks about it. Then he lets his son die, and it rains blood.' },

  RIVER: { h: 'The river', say: 'The jokes stop here.\nThe river’s so full of dead men that it can’t get to the sea. A young man called Lycaon has got his arms round Achilles’s knees. He’s Hector’s brother. Achilles caught him once before, and let his family buy him back.\n“Friend,” says Achilles, “you die too. Why cry about it? Patroclus is dead, and he was better than you.”', after: ['You press it. Nothing happens. The picture goes on.', 'You press that one. Nothing happens.', 'Nothing happens.', 'Nothing happens.', 'You can’t turn it off, either.'], next: 'Go on' },
  SCALES: { h: 'Hector’s outside the wall', say: 'All the Trojans have run inside. Hector’s still out there, on his own, because he’d be ashamed to come in. Then he sees Achilles’s face, and he runs. They go round the city three times.\nHe’s always been good to you. You say so. “Shall we save him?” you say.\n“Do it, if you like,” says Athena. “But we won’t all clap.”', b: ['Save him', 'Get out the scales'], saveSay: 'The button’s stopped working. You get out the gold scales instead.', done: 'You put Hector’s death on one side of the scales, and Achilles’s on the other. Hector’s side goes down.\nHe asks for one thing. Whoever wins, let the other one be buried. “Lions don’t make promises to men,” says Achilles.\nThe dead have never watched anything like it. You’ve got every viewer that there is.' },
  QUIET: { h: 'The telly’s gone quiet', say: 'It’s night. An old man’s driving a cart across the battlefield, in the dark, to the tent of the man who killed his son.\nThe others have all come back to the couch. Nobody’s eating.\nThe remote’s in your hand.', b: 'Put the remote down' },
  TENT: { h: 'Priam and Achilles', say: 'Priam goes in. He kneels down, and holds Achilles’s knees, and kisses his hands. They’re the hands that killed his sons.\n“Remember your father,” he says.\nThey both cry. Priam cries for Hector. Achilles cries for his own father, who’ll never see him again, and then he cries for Patroclus.\nThen Achilles gets up, and helps the old man to his feet. He gives him back his son. He makes him some dinner.', q: ['I have lifted to my lips the hand of the man who killed my sons.', 'Priam to Achilles, Iliad 24, Kline translation'], after: 'Nobody on the couch asks what the score is.' },

  TRUE: {
    1: ['What really happened', 'Achilles’s anger is the first word of the poem: **mēnis**, a rage so big that usually only gods have it. He’s lost his **timē**, the honour that everybody can see, so he stops fighting, and he asks for his own side to lose. Zeus nods, and thousands of men die of it.', 'It is not so: he has not honoured me. Agamemnon, son of Atreus, has done me dishonour, and has robbed me of my prize [geras] by force.', 'Achilles to his mother, Iliad 1, your booklet translation', ['1.0', '1.1', '2.1']],
    2: ['What really happened', 'Paris broke **xenia**, the promise between a guest and a host, and Zeus looks after that promise. So the Greeks are sure that Troy will pay for it. That’s **dikē**, justice. But the truce is broken by a Trojan, because a goddess asked him to, and Zeus had said that she could. Whose fault is it now?', 'let my hand strike him down, so that future generations shall shudder at harming a host who shows them friendship.', 'Menelaus, about Paris, Iliad 3, Kline translation', ['3.1', '3.2', '3.3']],
    3: ['What really happened', 'Hector knows that Troy will fall. He goes back out because of **aidōs**: he couldn’t look people in the face if he didn’t. He wants **kleos** too, for his father and for himself. It’s what makes him wonderful, and it’s what makes him leave.', 'if I hid from the fighting like a coward, I would be shamed before all the Trojans and their wives in their trailing robes.', 'Hector to Andromache, Iliad 6, Kline translation', ['4.1', '4.2']],
    4: ['What really happened', 'Diomedes hurts two gods, but when Apollo tells him to stop, he steps back. That’s **sōphrosynē**. Achilles won’t step back. He’s offered everything, and he says no, because it’s a payment and not an apology. The Greeks go on dying while he plays his lyre.', 'Don’t think yourself equal to the gods: the immortals are of a different race than those who walk the earth.', 'Apollo to Diomedes, Iliad 5, Kline translation', ['5.1', '6.1']],
    5: ['What really happened', 'Patroclus is told where to stop, and he doesn’t. That’s **hybris**: going past the edge of what a human being is allowed. Apollo hits him, a man called Euphorbus wounds him, and Hector finishes it. Then everybody asks the big question. Was it the gods, or was it **atē**, or was it the men?', 'the fault was not mine. Zeus, Fate, and the Fury who walks in darkness are to blame, for blinding my judgement that day', 'Agamemnon, Iliad 19, Kline translation', ['5.2', '7.1', '7.2', '7.3']]
  },

  CRED: { h: 'The Real Heroes of Troy', num: 'All through the show, the dead were a number in the corner: **{d}**. They had names.',
    names: ['Pandarus', 'Adrastus', 'Peisander', 'Ascalaphus', 'Sarpedon', 'Patroclus', 'Lycaon', 'Hector'], alive: 'Sarpedon’s alive in your version. He isn’t in Homer’s.',
    cut: ['On the cutting room floor', 'You cut these women off, because the ratings were dropping. This is what they said.'], uncut: ['Nothing on the cutting room floor', 'You let every one of them finish, and it cost you every time.'],
    missed: ['What you missed', 'You came in late. These women had already been on.'],
    homer: 'You found **{n}** of the {t} things that really happen in Homer.', none: 'Watch it again',
    the: [['Mēnis', 'Why does the poem start with one man’s anger, and end with him feeling sorry for somebody?', '1.0'], ['Timē', 'If honour’s a thing that can be taken away, was it ever worth having?', '1.1'], ['Xenia', 'Two strangers stop a fight because of a dinner. One guest starts a war.', '3.3'], ['Aidōs', 'Does Hector owe more to his city, or to his son?', '4.1'], ['Hybris', 'Diomedes stops, and Patroclus doesn’t. What’s the difference?', '5.2'], ['The gods', 'They can’t die, so nothing matters to them. Is that why they’re funny?', '7.2'], ['Atē', 'Who’s to blame? The gods, the men, or the one with the remote?', '7.3'], ['The women', 'They see the war more clearly than anybody. Who’s listening?', '10.1'], ['Pity', 'What does Priam do that all those gods couldn’t?', '9.1']],
    q: ['so they buried Hektor, tamer of horses', 'The last line of the Iliad, from your booklet'],
    made: ['What’s made up', 'The telly, the ratings, the ads, the numbers and most of the jokes. When a scene says **This really happens**, it does, though Homer’s gods didn’t have a couch.\nThe confession cams are in our words. What the women tell you comes from what they say and do in the Iliad: Briseis in Books 1 and 19, Helen in 3 and 6, Andromache in 6, and Hecuba in 22 and 24.\nGlaucus and Diomedes, Hector and the baby, and Priam and Achilles are all there. Go and read them.'] }
};
