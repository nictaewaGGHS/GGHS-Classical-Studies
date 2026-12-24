/* Spartan Society (Year 11): "With It or On It", the Spartan mother game. Dec 2026.
   The student is a Spartan mother with one son. Fourteen stages, from birth to battle, two for each topic quiz. At each stage:
   two bare choices (with no hint of which is Spartan) > a teasing comment > the coin of fate, 50/50, glory or shame > one of that
   side's fates at random, with its points and the true story behind it. Two separate bars, Glory and Shame, each with its own levels.
   Each topic quiz passed (8 out of 10: units/topic-quiz.js, quizzes.txt) opens two stages. That is the only way on (Nic, 23 Dec 2026).
   Material and sources: /mnt/project-files/spartan-mother/plutarch-list.md in the Claude project (52 things from Plutarch and others).
   Saved: on this device, and on the server ('sparta' and 'spartasave' in server/Code.gs) once it has them. The first result saved is final.
   Pages: mother/ (the game), sparta/ (the class page: most glory on top, most shame below). The teacher page also loads this file, for
   the names behind each family. Loaded on every Spartan Society page by tools/unit-pages/build.py because this file exists.
   Sources for the jokes: Plutarch, Life of Lykourgos, Agesilaos, Sayings of Spartan Women; Xenophon, Constitution of the Spartans. */
(() => {
  const UNIT = 'y11-ss', $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const root = (document.currentScript && document.currentScript.src || '').replace(/game\.js.*$/, '');  // .../units/y11-ss/
  const ME_LIVE = !!(document.currentScript && document.currentScript.hasAttribute('data-live'));
  // Names to pick from. The server keeps the same two lists (SPARTA_NAMES in Code.gs): change both together.
  // 40 of each, so a class never shares one in a year. The mothers are all women known from Sparta: from Plutarch, Herodotus, Pausanias,
  // Athenaios and Iamblichos, the chorus girls in Alkman's poems, and a few from legend (Leda, Argeia, Lathria, Anaxandra).
  const MOTHERS = ['Agesistrata', 'Agiatis', 'Ainesimbrota', 'Anaxandra', 'Archidamia', 'Areta', 'Argeia', 'Argileonis', 'Astaphis', 'Astymeloisa', 'Chilonis', 'Chryse', 'Damareta', 'Damatria', 'Deinicha', 'Eupolia', 'Eurydame', 'Euryleonis', 'Gorgo', 'Gyrtias', 'Hagesichora', 'Ianthemis', 'Kleaichma', 'Kleesithera', 'Kleora', 'Kratesikleia', 'Kyniska', 'Lampito', 'Lathria', 'Leda', 'Megalostrata', 'Nanno', 'Perkalos', 'Philylla', 'Proauga', 'Teleutia', 'Thylakis', 'Timaia', 'Timycha', 'Xenopeitheia'];
  const SONS = ['Agesilaos', 'Agesipolis', 'Agis', 'Akrotatos', 'Alkamenes', 'Alpheos', 'Antalkidas', 'Archidamos', 'Areus', 'Aristodemos', 'Ariston', 'Astyochos', 'Brasidas', 'Chilon', 'Chionis', 'Demaratos', 'Derkylidas', 'Dienekes', 'Dorieus', 'Eudamidas', 'Eurybiades', 'Gylippos', 'Kallikratidas', 'Kleandridas', 'Kleombrotos', 'Kleomenes', 'Leonidas', 'Lichas', 'Lysandros', 'Maron', 'Mindaros', 'Nabis', 'Othryades', 'Pausanias', 'Pedaritos', 'Phoibidas', 'Sthenelaidas', 'Teleklos', 'Theopompos', 'Xanthippos'];

  // Each stage has two bare choices: a = what a Spartan would do, b = the other. The page never says which is which, and shuffles them.
  // tease: what she is told once she has chosen. g / s: the fates if the coin lands on glory / shame, as [points, what happens, one line
  // for the class page, the true story behind this fate if it has its own]; one of them is picked at random. Points (Nic, 22 Dec): a's glory is 8 to 10
  // and b's is always 3; a's shame is 4 to 5 and b's is 8 to 10. {son} is filled in with his name.
  const STAGES = [
    { age: 'Birth', pic: 'baby', title: 'Bath time', look: ['2-5', '2.5'],
      ask: 'Your baby has arrived, and the elders are coming to inspect him. How do you wash him?',
      a: { t: 'Bathe him in wine', tease: 'Straight into the wine, like a proper Spartan mother. He smells like a wedding.',
        g: [[10, 'He doesn’t even blink. “Tempered like steel,” say the women. The neighbours are sick with envy.', 'Bathed in wine. Didn’t blink.'],
          [8, 'He burps and makes a fist. An elder says “sturdy”, which for him is a long speech.', 'Called “sturdy” by an elder. As a baby.'],
          [9, 'He wriggles out of your hands, waves both arms and punches an elder on the nose. They pass him twice.', 'Punched an elder on the nose. Passed twice.', 'Spartan babies were never wrapped up tight, so that they could wave their arms and legs about (Lykourgos 16).']],
        s: [[5, 'He goes pale, sneezes and has a weak constitution for life. The neighbours bring soup.', 'Sneezed. Has been sneezing ever since.'],
          [4, 'He smells like a party at his own inspection. One of the elders says “hm”. You will hear about that “hm” for years.', 'Smelled like a party at his own inspection.']] },
      b: { t: 'Bathe him in warm water', tease: 'You chose the soft path and bathed your baby like an Athenian. You even checked the temperature.',
        g: [[3, 'He is enormous anyway. You tell everyone it was wine.', 'Enormous. His mother says it was the wine.'],
          [3, 'He sleeps through the whole inspection. The elders decide that nothing frightens him.', 'Slept through his own inspection. Fearless.']],
        s: [[10, 'He likes it. He asks for a towel.', 'Asked for a towel.'],
          [8, 'He comes out clean, warm and smiling. The elders have never seen this before, and they don’t care for it.', 'Smiled at the elders.']] },
      next: 'Next door, Agido says her son Polydoros asked for the wine himself.',
      why: 'Spartan women bathed newborn babies in wine, not water, to test how strong they were. Then the elders inspected them.', src: 'Plutarch, Lykourgos 16' },
    { age: 'Three', pic: 'tot', title: 'Something in the dark', look: ['2-3', '2.3'],
      ask: 'It is bedtime. {son} says there is something in the dark.',
      a: { t: 'Leave him in the dark', tease: 'You shut the door. Somewhere, a Spartan nurse wipes away a tear of pride. Just the one.',
        g: [[10, 'Silence. In the morning he is asleep on top of the thing he was scared of. It was a goat.', 'Defeated a goat in the dark, aged three.'],
          [8, 'He says goodnight to the dark. The dark does not dare answer.', 'The dark is afraid of him.']],
        s: [[5, 'He is not afraid. He is wide awake. He sings until dawn, and now the whole street knows the words.', 'Sang all night. The street has not forgiven him.'],
          [4, 'He makes friends with it. In the morning you own a goat.', 'Brought a goat to breakfast.']] },
      b: { t: 'Light him a lamp', tease: 'A lamp! Grown Spartans walk home in the pitch black, and your boy has mood lighting.',
        g: [[3, 'He blows it out himself and says, “No.” It is his first speech.', 'First word: “No.” To a lamp.'],
          [3, 'He uses it to look for something bigger to fight.', 'Used a lamp to look for a fight.']],
        s: [[10, 'The whole street can see it. That is the trouble with lamps.', 'Slept with a lamp on. The whole street saw.'],
          [8, 'He names the lamp. He says goodnight to it. He asks if it is cold.', 'Named his lamp.']] },
      next: 'Agido says Polydoros has never seen a lamp and would try to fight it.',
      why: 'Spartan nurses taught children not to fear the dark or fuss about food, and foreigners paid to have them. Grown men walked home from dinner without a torch.', src: 'Plutarch, Lykourgos 12 and 16' },
    { age: 'Six', pic: 'boy', title: 'Leaving home', look: ['2-1', '2.1'],
      ask: 'Today {son} leaves home for the agoge. The whole street has come out to watch. What do you send him with?',
      a: { t: 'Send him with nothing', tease: 'Nothing. Not a sandal, not a sandwich. You gave him a nod, and the street thought even that was a bit much.',
        g: [[10, 'He nods back and walks off without turning round. Agido says you were “very emotional”.', 'Left home with one nod.'],
          [8, 'By lunchtime he has stolen a lunch. By dinner he is captain of his pack.', 'Captain of his pack by dinner time.']],
        s: [[5, 'He nods back, walks into a post, and nods at the post.', 'Said goodbye to a post.'],
          [4, 'He comes back to ask which way it is. Then he comes back again.', 'Got lost on the way to the agoge. Twice.'],
          [5, 'He gets all the way there, looks around and asks where the baths are.', 'Asked where the baths were.', 'Boys in the agoge were allowed a bath only a few days a year (Lykourgos 16).']] },
      b: { t: 'Send him with sandals, a cloak and lunch', tease: 'You packed him a bag, like the mother of a poet. There is a little note in with the lunch, isn’t there?',
        g: [[3, 'He swaps the lot for the best place to sleep. The older boys are impressed. He may be a general.', 'Traded his lunch for power.'],
          [3, 'He gives it all away before he reaches the corner. You act as if that was the plan.', 'Gave away everything he owned, aged six.']],
        s: [[10, 'It all comes back that afternoon. Sandals: not allowed. Extra cloak: one a year. Lunch: he is meant to steal it.', 'Arrived at the agoge with a packed lunch.'],
          [8, 'He reads out the little note. To everyone. It says “be good”.', 'Has a note from his mother.']] },
      next: 'Agido did not say goodbye to Polydoros at all. She sent a slave to do the nod.',
      why: 'Boys in the agoge went barefoot, wore one garment all year, and were kept hungry so that they would learn to steal food.', src: 'Xenophon, Constitution of the Spartans 2; Plutarch, Lykourgos 16–17' },
    { age: 'Eight', pic: 'boy', title: 'A letter from the reeds', look: ['2-2', '2.2'],
      ask: 'A letter arrives: “Mother. It is cold. My bed is made of reeds.” What do you send back?',
      a: { t: 'Send one word: “Good.”', tease: 'One word. Spartans call that a letter. If you had really let yourself go, it might have been two.',
        g: [[10, 'He shows it to the other boys. They agree it is the most beautiful letter they have ever heard.', 'His mother writes one-word letters.'],
          [8, 'He writes back: “Yes.” You keep it for ever.', 'Wrote his mother a whole word.'],
          [9, 'It cheers him up so much that he joins the boys’ choir. They sing to the old men, “One day we’ll be better than all of you.” He points.', 'Pointed at the old men while singing.', 'Spartan choirs sang in turn: the old men (“we were strong”), the young men (“we are”), then the boys (“we’ll be far better”) (Lykourgos 21).']],
        s: [[5, 'He writes back, “Pardon?” Everyone reads it. You are now the mother of a boy who says “Pardon?”', 'Said “Pardon?” In writing.'],
          [4, 'An older boy asks him what the letter means. He takes too long to answer and gets bitten on the thumb.', 'Bitten on the thumb for a slow answer.']] },
      b: { t: 'Send a blanket', tease: 'A blanket. You wove it yourself and there is a duck on it. In Athens they would say it was lovely.',
        g: [[3, 'He gives it to the smallest boy and says he was too hot anyway. It is a lie. It is a very good lie.', 'Gave away his blanket. Claimed to be too hot.'],
          [3, 'He uses it to smuggle out a whole roast pig. You have never been so proud of a duck.', 'Smuggled a pig in a blanket.'],
          [3, 'He pulls out all the wool, stuffs it in his bed and says it is thistledown. Nobody can prove it isn’t.', 'Says it is thistledown. It is not thistledown.', 'In winter the boys were allowed to add thistledown to their reeds, because it was thought to be warm (Lykourgos 16).']],
        s: [[10, 'He wears it. To training. With the duck facing out.', 'Wore a duck blanket to training.'],
          [8, 'Everyone wants to know who taught a Spartan woman to weave. You say it was a gift. From Athens. That is worse.', 'Owns a blanket. His mother made it.']] },
      next: 'Polydoros sent Agido a letter too. It was blank. She has it on the wall.',
      why: 'Boys pulled up reeds with their bare hands to make their own beds. An older boy would ask them questions, and a slow or silly answer got a bite on the thumb.', src: 'Plutarch, Lykourgos 16 and 18' },
    { age: 'Ten', pic: 'boy', title: 'Told off by a neighbour', look: ['2-2', '2.2'],
      ask: '{son} says a man down the road has punished him for being cheeky. What do you do about it?',
      a: { t: 'Punish him again', tease: 'Once from the neighbour and once from you. In Sparta that is called good manners.',
        g: [[10, 'He thanks you. Then he goes back and thanks the neighbour. The neighbour has to sit down.', 'Said thank you for being told off. Twice.'],
          [8, 'He never mentions it again. He never mentions anything again. He is the perfect Spartan.', 'Has not complained since he was ten.'],
          [9, 'It turns out he saw a rich visitor having his shoes put on for him, and said, “Look, that man has no hands.” You punish him, and then you give him a fig.', 'Told a rich visitor that he had no hands.', 'Gorgo, who became queen, said this about a visitor when she was a girl (Sayings of Spartan Women: Gorgo 3).']],
        s: [[5, 'He tells your other neighbour about it. Now you all have to start again.', 'Punished by the entire street.'],
          [4, 'You forget what it was for. So does he. You both stand there.', 'Told off for something. Nobody remembers what.']] },
      b: { t: 'Go and complain to the neighbour', tease: 'You marched down the road to complain. “My son would never,” you said. In Athens they have a whole law court for people like you.',
        g: [[3, 'You complain in four words. The neighbour says it is the best telling-off he has ever had, and asks for lessons.', 'His mother told off a grown man in four words.'],
          [3, 'He gets there first, says sorry, and leaves with the man’s lunch.', 'Apologised. Left with the man’s lunch.']],
        s: [[10, 'The neighbour looks at {son}. {son} looks at the ground. The ground looks embarrassed.', 'His mother went round to complain.'],
          [8, 'The neighbour punishes him again, for having a mother who complains.', 'Punished for having a mother who complains.'],
          [9, 'You tell the neighbour that your son always walks quietly with his eyes on the ground. {son} waves from the neighbour’s roof.', 'His mother said he was quiet. He was on the roof.', 'Older boys had to walk in silence, hands under their cloaks, eyes on the ground. Xenophon says you would sooner get a word out of a statue (Constitution of the Spartans 3).']] },
      next: 'Agido punishes Polydoros before he leaves the house, to save time.',
      why: 'Any grown man could punish any boy. If the boy told his own father, it was a disgrace not to punish him all over again.', src: 'Xenophon, Constitution of the Spartans 6; Plutarch, Customs of the Spartans 11' },
    { age: 'Twelve', pic: 'boy', title: 'The cheese', look: ['2-2', '2.2'],
      ask: 'There is a farmer at the door. He has {son} in one hand and half a cheese in the other. What do you tell {son} off for?',
      a: { t: 'Tell him off for getting caught', tease: 'Quite right. Anyone can steal a cheese. It takes a real disappointment to be found holding it.',
        g: [[10, 'That night he goes back and takes the rest of the cheese, the plate and the farmer’s hat. Nobody sees a thing.', 'Stole a cheese, a plate and a hat. Not caught.'],
          [8, 'He bows his head. While he is down there, he takes the farmer’s sandals.', 'Stole the sandals off a farmer’s feet.'],
          [9, 'He practises. At the altar of Artemis he gets away with eleven cheeses while the big boys chase him with sticks. He waves.', 'Eleven cheeses from the altar of Artemis.', 'Boys won honour by stealing as many cheeses as they could from the altar of Artemis Orthia, past people with whips (Xenophon, Constitution of the Spartans 2).']],
        s: [[5, 'He promises to do better. The next day he is caught again. It is the same cheese.', 'Caught twice with the same cheese.'],
          [4, 'He says sorry to the cheese.', 'Apologised to a cheese.']] },
      b: { t: 'Tell him off for stealing', tease: 'Stealing is wrong, you said. Out loud. In Sparta. That was his homework.',
        g: [[3, '“Stealing what?” says {son}, with his mouth full. The farmer can’t prove a thing and goes home impressed.', 'Denied everything with his mouth full.'],
          [3, 'He gives the cheese back. An hour later the farmer finds it is a painted rock.', 'Swapped a cheese for a painted rock.'],
          [3, 'It turns out he borrowed the farmer’s own horse to carry the cheese. That part is allowed. The farmer has to say thank you for bringing it back.', 'Borrowed the farmer’s horse to steal the farmer’s cheese.', 'Spartans could borrow each other’s horses and dogs without asking, as long as they brought them back (Customs of the Spartans 23).']],
        s: [[10, 'He says sorry, pays for the cheese and offers to wash the plate. A flute player stops playing.', 'Paid for a cheese.'],
          [8, 'The farmer pats you on the arm and says, “It must be hard for you.”', 'A farmer felt sorry for his mother.']] },
      next: 'Agido has not seen a cheese since Polydoros turned seven. She is so proud.',
      why: 'Boys were beaten for getting caught, not for stealing. Plutarch says it made a boy “a careless and unskilful thief”.', src: 'Plutarch, Lykourgos 17' },
    { age: 'Fourteen', pic: 'teen', title: 'Something under his cloak', look: ['2-6', '2.6'],
      ask: '{son} has come to see you. He is standing very still. His cloak is not. What do you say about it?',
      a: { t: 'Say nothing', tease: 'You said nothing. He said nothing. The cloak said “yip”. A perfect Spartan conversation.',
        g: [[10, 'He stands there through a whole visit from Agido without a squeak. The fox gives up first and goes home.', 'Out-waited a fox.'],
          [8, 'He says goodbye, walks out slowly, and only then runs. You have never seen a fox look so embarrassed.', 'Had a fox under his cloak. Didn’t mention it.']],
        s: [[5, 'He says nothing. The fox says plenty.', 'Given away by his own fox.'],
          [4, 'He stands up to give his seat to an old man, as he should. The fox gets there first.', 'His fox took an old man’s seat.']] },
      b: { t: 'Tell him to let it go', tease: 'You cracked. It has been four seconds. An Athenian mother would have lasted three.',
        g: [[3, '“Let what go?” he says, without blinking. You almost believe him. So does the fox.', 'Said “What fox?” while holding a fox.'],
          [3, 'He lets it go next door. It is Agido’s problem now.', 'Released a fox into the neighbours.']],
        s: [[10, 'He lets it go. Indoors. During dinner. With guests.', 'Released a fox at a dinner party.'],
          [8, 'He cries when it leaves. The fox looks back. They wave.', 'Waved goodbye to a fox.']] },
      next: 'Agido says Polydoros has had a fox for years, and nobody likes to ask.',
      why: 'Plutarch tells of a boy who hid a stolen fox under his cloak and died rather than be found out. {son} has heard that story and stands well away from the teeth.', src: 'Plutarch, Lykourgos 18' },
    { age: 'Sixteen', pic: 'jump', title: 'Festival day', look: ['3-3', '3.3'],
      ask: 'The women are having a jumping contest: kick your own behind with your heels, and somebody counts. Agido says she once did a thousand. {son} is watching you. What do you do?',
      a: { t: 'Join in', tease: 'You tied up your hair and joined in. Spartan women jump, wrestle and throw things. Agido has stopped smiling.',
        g: [[10, 'A thousand and one. They are carving it on a stone. Agido is looking at her feet.', 'His mother did a thousand and one.'],
          [8, 'You win, and then you win the wrestling, and then somebody hands you a javelin. {son} tells people you are his mother.', 'His mother won everything at the festival.'],
          [9, 'A visitor asks why Spartan women are the only ones who boss their men about. “Because we are the only ones who give birth to men,” you say, without losing count.', 'His mother won an argument in the middle of a jump.', 'That was Gorgo’s answer to a woman from Athens (Sayings of Spartan Women: Gorgo 5).']],
        s: [[5, 'You get to nine hundred and land on a priest.', 'His mother landed on a priest.'],
          [4, 'You kick so high that you knock yourself over. The counter says it still counts. It counts as one.', 'His mother knocked herself out with her own foot.']] },
      b: { t: 'Stay in and spin wool', tease: 'You stayed in with some wool, like a nice Athenian lady. It is a lovely day out there. Everyone can hear you spinning.',
        g: [[3, 'Everyone thinks it is a joke, and the driest one they have ever heard. You are now the funniest woman in Sparta.', 'Son of the funniest woman in Sparta.'],
          [3, 'You come out with a very strong rope. The women win the tug of war with it.', 'His mother made the winning rope.']],
        s: [[10, '{son} tells his friends that you are ill. Then he tells them you are away. Then he tells them he has no mother.', 'Says he has no mother. She was in, with wool.'],
          [8, 'You make him a hat. He has to wear it.', 'Owns a hat. It has a bobble.'],
          [9, 'You come out at the end, smelling of perfume. The whole festival stops. “What a waste of good olive oil,” says Agido.', 'His mother wore perfume to the wrestling.', 'Lykourgos banned perfume because it ruined perfectly good olive oil (Sayings of Spartans: Lykourgos).']] },
      next: 'Agido would like everyone to know that her thousand was uphill.',
      why: 'This was the bibasis, and an inscription really honoured a girl who “once did a thousand”. Other Greek girls were expected to sit quietly and work wool.', src: 'Pollux 4.102; Xenophon, Constitution of the Spartans 1; Plutarch, Lykourgos 14' },
    { age: 'Twenty', pic: 'man', title: 'The dining club', look: ['2-3', '2.3'],
      ask: '{son} wants to join a dining club, and every member must vote yes. Tonight he meets them. What do you tell him to say?',
      a: { t: 'Tell him to say two words', tease: 'Two words. “Nice soup.” The soup is black broth, made with blood and vinegar. He is going to need his best face.',
        g: [[10, 'Nobody has ever said that about the soup before. Every single member votes yes.', 'Said the soup was nice. Voted in at once.'],
          [8, 'He only uses one of them. They make him a member before he can sit down.', 'Joined his dining club with one word.'],
          [9, 'A man offers to do his nightingale impression. “I have heard the nightingale,” says {son}. The whole club thumps the table. The man sits down.', 'Has heard the nightingale, thank you.', 'A Spartan really said this. More than one, in fact (Lykourgos 20).'],
          [9, 'A visiting king tries the soup and spits it out. {son} finishes the king’s bowl as well.', 'Finished a king’s soup for him.', 'A king bought a Spartan cook just to try the black broth, and hated it. The cook said you had to bathe in a Spartan river first (Lykourgos 12).']],
        s: [[5, 'He says it. Then he tastes the soup. His face says something else.', 'Pulled a face at the soup.'],
          [4, 'He says, “Soup nice.” They let him in, but they do the voice for years.', 'Said “Soup nice.” They still do the voice.'],
          [5, 'He gets in, and comes straight home to tell you everything they said. The one rule is that you never tell anyone what they said.', 'Repeated everything he heard at dinner.', 'The oldest man pointed at the door and told everyone, “Through that door no word goes out” (Lykourgos 12).']] },
      b: { t: 'Tell him to tell his best story', tease: 'His best story is the one about the goat. It has eleven parts. Spartans think a sentence is a long story.',
        g: [[3, 'He forgets the middle and the end. “Goat,” he says, and sits down. They love it.', 'Told a one-word story. They loved it.'],
          [3, 'At part two an old man falls asleep. The others have been trying to make him do that for years. He’s in.', 'His story put an old man to sleep. Voted in.'],
          [3, 'He acts it out. None of them has ever seen a play. They think a real goat has got in.', 'Acted a goat so well that they looked for the goat.', 'Spartans did not go to plays, funny or sad, in case they heard somebody argue with the laws (Customs of the Spartans 33).']],
        s: [[10, 'They vote by dropping bread in a bowl, and squashed bread means no. The bread is as flat as a plate. He has been “caddished”.', 'Caddished. It was the goat story.'],
          [8, 'He does all the voices. He does the goat’s voice. A less fussy club takes him.', 'Did the goat’s voice at dinner.'],
          [10, '“We have forgotten the first half,” says an old man, “so we didn’t understand the second half.”', 'His story was so long that they forgot the start.', 'That is what the Spartans told some visitors from Samos who made a very long speech (Sayings of Spartans: Unknown 1).'],
          [9, 'He tells them he could talk about goats all day. They show him the door, the road and the border.', 'Said he could talk about goats all day.', 'A man called Kephisophon said he could talk all day about anything. The Spartans threw him out of the country (Customs of the Spartans 39).'],
          [8, 'He brings a lyre for the exciting bits. It has too many strings. One of the ephors asks for a knife.', 'Had his lyre confiscated.', 'An ephor went up to a famous musician with a knife and asked which side to cut the extra strings from (Customs of the Spartans 17).'],
          [8, 'Nobody is listening, so he stands on one leg for an hour. “Any goose can do that,” says an old man.', 'Beaten at standing on one leg by a goose.', 'A visitor to Sparta showed off how long he could stand on one foot, and got exactly that answer (Sayings of Spartans: Unknown 18).']] },
      next: 'Polydoros got in without speaking. They voted for the way he sat down.',
      why: 'One squashed piece of bread was enough to keep a man out. The bowl was called a kaddichos, so a man who was turned down was “caddished”. And they loved the black broth.', src: 'Plutarch, Lykourgos 12' },
    { age: 'Twenty-five', pic: 'man', title: 'Find him a wife', look: ['3-2', '3.2'],
      ask: 'It is time {son} was married. Two families have come to see you. Who do you choose?',
      a: { t: 'The girl who wrestles', tease: 'The wrestler! She shook your hand and you may not get it back. Strong mothers have strong sons.',
        g: [[10, 'She throws him over a fence at the wedding. Everyone claps.', 'Married a woman who can throw him over a fence.'],
          [8, 'He has to creep out at night to see her so that nobody notices. He is very good at it. She thinks she married a ghost.', 'So sneaky that his wife has never seen him by daylight.'],
          [9, 'They wrestle. He is losing, so he bites her. “You bite like a girl,” she says. “Like a lion,” he says. It is love.', 'Bit his wife. Like a lion.', 'A Spartan wrestler who was losing bit the other man, and gave the same answer (Sayings of Spartans: Unknown 44).'],
          [8, 'She arrives with her hair cut short, in a man’s cloak and sandals. He is very impressed. He thinks she has joined the army.', 'Thought his bride had joined the army.', 'Spartan brides really had their hair cut off and were dressed in a man’s cloak and sandals (Lykourgos 15).']],
        s: [[5, 'She throws him over a fence. He asks her, politely, not to do it again.', 'Asked his wife to stop throwing him.'],
          [4, 'He creeps out at night to visit her and climbs in the wrong window. It is Agido’s.', 'Climbed in the wrong window.'],
          [4, 'She takes a year to think about it. He has to march round the market in winter with the other bachelors, singing about how it is all his own fault. She brings friends to watch.', 'Sang about being single. In winter. In public.', 'Unmarried men were made to do this. The song said that they deserved it (Lykourgos 15).']] },
      b: { t: 'The girl who weaves', tease: 'The weaver. She sits indoors and makes cushions. In Athens there would be a queue for her.',
        g: [[3, 'It turns out she weaves with one hand and trains racehorses with the other. She also owns two valleys.', 'Married into two valleys and a racing team.'],
          [3, 'It was a disguise. She out-wrestles the wrestler at the wedding.', 'His wife was a wrestler in disguise.']],
        s: [[10, 'She makes him a matching set of cushions for the army. He takes them.', 'Took cushions to the army.'],
          [8, 'She is lovely. She would like to move to Athens, and she says so every day.', 'His wife would like to move to Athens.']] },
      next: 'Polydoros’ wife once wrestled a bull. Agido says the bull started it.',
      why: 'Spartan girls ran and wrestled so that their children would be strong. A new husband had to visit his wife in secret, and Plutarch says some were fathers before they saw their wives by daylight.', src: 'Plutarch, Lykourgos 14–15' },
    { age: 'Twenty-eight', pic: 'fly', title: 'His new shield', look: ['2-5', '2.5'],
      ask: '{son} has a new shield, and it needs a picture on it. What do you tell him to paint?',
      a: { t: 'A fly', tease: 'A fly, and life-size too. It is the size of a fly. Either you are a genius or you have never seen a shield before.',
        g: [[10, '“They will never see it,” says Agido. “They will,” says {son}. “I get that close.” Agido has to go and lie down.', 'Fights so close that you can see the fly on his shield.'],
          [8, 'The enemy lean in to see what it is. That is the last thing they do that day.', 'Has a fly on his shield. The enemy leaned in.']],
        s: [[5, 'His captain tries to swat it. In front of everybody. Twice.', 'His captain swatted his shield.'],
          [4, 'He paints it so well that a frog follows him to war.', 'Followed to war by a frog.']] },
      b: { t: 'A huge lion', tease: 'A huge lion, with teeth, and possibly flames. An Athenian would love it. You can see it from Athens.',
        g: [[3, 'The lion comes out cross-eyed. The enemy have never been so frightened of anything.', 'Has a cross-eyed lion on his shield. It works.'],
          [3, 'A real lion sees it and backs away.', 'His shield frightened a lion.']],
        s: [[10, 'It looks like a sheep. The enemy say “baa” for the whole battle.', 'Has a lion on his shield. It looks like a sheep.'],
          [8, 'He will not let anyone hit it, because it took him ages.', 'Won’t let anyone hit his shield.']] },
      next: 'Agido says Polydoros’ shield is blank. The enemy have to imagine it.',
      why: 'One Spartan really had a life-size fly on his shield. People said he was trying not to be noticed. He said he got so close to the enemy that they could see it perfectly well.', src: 'Plutarch, Sayings of Spartans: Unknown Spartans 41' },
    { age: 'Thirty', pic: 'cloak', title: 'The night before battle', look: ['2-5', '2.5'],
      ask: 'There is a battle tomorrow, and {son} wants to look right. What do you do about his hair?',
      a: { t: 'Comb it until it shines', tease: 'You combed it until it shone. An hour before a battle, Spartans are at their most dangerous and their most beautiful.',
        g: [[10, 'Long hair makes a handsome man better-looking and an ugly man more terrifying. You do not tell him which one he is.', 'Excellent hair. Terrifying.'],
          [8, 'The enemy see three hundred men calmly doing their hair, and go home.', 'Won a battle by combing his hair.'],
          [9, 'He puts on his red cloak to match. He is wounded twice and nobody can tell. He mentions it a week later.', 'Wounded twice. Mentioned it a week later.', 'Spartans wore red in battle because it looked frightening and the blood didn’t show (Customs of the Spartans 24).']],
        s: [[5, 'He takes so long over it that he misses the battle.', 'Missed a battle. Was doing his hair.'],
          [4, 'It gets caught in his helmet. He fights the whole battle sideways.', 'Fought a battle sideways. Hair in helmet.']] },
      b: { t: 'Cut it short', tease: 'Snip. Very neat and very sensible. He looks like somebody who sells olives.',
        g: [[3, 'The enemy don’t notice him until he is standing behind them. The generals call it cunning.', 'Sneaked up on an army by looking ordinary.'],
          [3, 'He tells everyone the enemy pulled the rest out. All of it. At once.', 'Says the enemy pulled his hair out.']],
        s: [[10, 'He is mistaken for a farmer and given a goat to hold.', 'Went to war. Was given a goat to hold.'],
          [8, 'You left one side longer. You say it is the fashion. It is not.', 'Has a fashionable haircut. It is not the fashion.']] },
      next: 'Agido says Polydoros’ hair has its own shield.',
      why: 'Spartans combed their long hair before a battle. Lykourgos said it made the handsome more handsome and the ugly more terrifying.', src: 'Plutarch, Lykourgos 22' },
    { age: 'War', pic: 'hoplite', title: 'The shield', look: ['3-4', '3.4'],
      ask: '{son} marches at dawn. You hand him his shield, and the whole street goes quiet. What do you say?',
      a: { t: '“Either this or upon this.”', tease: 'Come back with it, or carried home on it. Agido has dropped a pot. She wishes she had thought of that.',
        g: [[10, 'He nods. You nod. It is the longest talk the two of you have ever had.', 'Sent to war with five words.'],
          [8, 'He says his sword is a bit short. “Then add a step,” you say. People are writing this down.', 'Told to add a step to his short sword.'],
          [9, 'On the road, someone tells him he is lucky, because the robbers have just left. “No,” says {son}, “they are.”', 'The robbers were lucky to miss him.', 'Some Spartans really gave this answer on the road (Sayings of Spartans: Unknown 36).']],
        s: [[5, '“Upon what?” he says. You explain. He asks if you could draw it.', 'Had to have the shield thing explained.'],
          [4, 'He nods, turns to go and drops the shield on his foot.', 'Dropped his shield on his foot.']] },
      b: { t: '“Come home safe.”', tease: '“Come home safe,” you said, like the mother of a man who paints vases. Somewhere, a gravestone sighed.',
        g: [[3, 'He thinks you are joking and laughs all the way to the front. The army has never been so cheerful.', 'Marched to war laughing. Nobody knows why.'],
          [3, 'He is so insulted that he fights like ten men.', 'Fought like ten men. Was cross with his mother.']],
        s: [[10, 'He sends you a message. It is read out to the whole army. It says, “Got here safe, Mum.”', 'Sent a message: “Got here safe, Mum.”'],
          [8, '“I’ll try,” he says, and gives you a hug. In the street. In daylight.', 'Hugged his mother in daylight.']] },
      next: 'Agido handed Polydoros his shield without a word. He said, “Too chatty, Mother.”',
      why: 'A real Spartan mother is said to have handed over the shield with those words. Another heard her son complain that his sword was short, and told him to add a step to it.', src: 'Plutarch, Sayings of Spartan Women 16 and 18' },
    { age: 'After the battle', pic: 'runner', title: 'The messenger', look: ['3-4', '3.4'],
      ask: 'A runner comes up the road, out of breath. Every door in the street opens. What do you ask him?',
      a: { t: '“Did we win?”', tease: 'You asked about Sparta first. The street breathes out. Two old men nod, and one of them has not nodded since the war before last.',
        g: [[10, '“Yes,” he says, “and about your son…” You hold up one hand. “I did not ask about that.” The street sighs with admiration.', 'His mother asked about Sparta first.'],
          [8, '“Yes,” he says, “and your son was the best of them all.” “He was good,” you say. “Sparta has many better.”', 'Good, says his mother. Sparta has better.']],
        s: [[5, '“Yes,” he says. “Good,” you say, and shut the door on his foot.', 'His mother shut the door on a messenger.'],
          [4, '“Which battle?” says the runner. He is selling fish.', 'His mother interviewed a fish seller.']] },
      b: { t: '“Is my boy all right?”', tease: 'You asked about your boy. Your own boy! Agido has fainted, but only so that people would see her do it.',
        g: [[3, '“The one right out in front of everybody?” says the runner. You say you were only being polite.', 'Last seen right out in front of everybody.'],
          [3, '“All right?” says the runner. “He told the enemy to keep their voices down.”', 'Told the enemy to keep their voices down.']],
        s: [[10, 'The whole street hears you. Then you ask if he is eating.', 'His mother asked if he was eating.'],
          [8, '“Who?” says the runner.', 'The army had not noticed him.']] },
      next: 'And Polydoros? Agido says she has not asked. She has told everyone so, twice.',
      why: 'A mother with five sons at war was told that they had all been killed. She said that was not what she had asked: how was her country? When she heard that Sparta had won, she was glad.', src: 'Plutarch, Sayings of Spartan Women: Argileonis, and no. 7' }
  ];
  // How it ends. Decided by the two bars after the last stage. g and s are added to the bars.
  const ENDS = {
    glory: { name: 'A glorious death', pic: 'grave', g: 15, s: 0, line: 'Fell in the front row. His mother smiled all over town.',
      text: '{son} fell in the front row, facing the enemy, with his shield still on his arm. He is wrapped in a red cloak and olive leaves, and he gets his name on a gravestone, which in Sparta you only get for dying in war. You put on your best dress and smile all over town.',
      next: 'Polydoros came home. He is very well, thank you. Agido has moved house.',
      why: 'After the battle of Leuktra, mothers whose sons had died went round to see each other, looking glad and proud. Mothers whose sons had lived stayed indoors.', src: 'Plutarch, Lykourgos 27 and Agesilaos 29' },
    both: { name: 'Crowned and fined', pic: 'crown', g: 10, s: 10, line: 'Crowned for bravery. Fined for forgetting his armour.',
      text: '{son} was so keen to fight that he ran out without his armour. He charged up and down the enemy lines and did not get a scratch. The ephors crowned him with a garland. Then they fined him a thousand drachmas for turning up without a shield. You are extremely proud and extremely embarrassed.',
      next: 'Agido does not know whether to congratulate you. She has been standing at your door for an hour.',
      why: 'This really happened, to a young Spartan called Isidas. He got the garland and the fine for the same fight.', src: 'Plutarch, Agesilaos 34' },
    elder: { name: 'Shouted into office', pic: 'elder', g: 6, s: 0, line: 'Lived to sixty. Shouted into the Gerousia. Respectable.',
      text: '{son} lived to sixty and stood for the Gerousia. The people voted by shouting, and he got the loudest shout. At the feast he was given a second helping, and he saved it for the woman he admired most. It was you. It was black broth. It is a good life, just not a glorious death.',
      next: 'Polydoros died at the front, naturally. Agido mentions it most days.',
      why: 'Judges sat in a closed room, listened to the shouting for each man, and picked the loudest. The winner gave his extra helping to the woman he most respected.', src: 'Plutarch, Lykourgos 26' },
    trembler: { name: 'The trembler', pic: 'trembler', g: 0, s: 12, line: 'Came home without his shield. Says a goat took it.',
      text: '{son} came home. His shield did not. He says a goat took it. He has a lovely explanation, with drawings. Now he has to wear a patched cloak and shave off half of his beard, and nobody will sit with him at dinner, and when they pick teams for a ball game he is the one left over. When people ask, you say, “No, he was not mine.”',
      next: 'Agido has never been so kind to you. It is unbearable.',
      why: 'Spartans who ran away were called “tremblers”. They wore patched cloaks, had half their beard shaved off, and were left over when teams were picked.', src: 'Plutarch, Agesilaos 30; Xenophon, Constitution of the Spartans 9; Sayings of Spartan Women 19' },
    athens: { name: 'He lives in Athens now', pic: 'athens', g: 0, s: 15, line: 'Ran all the way to Athens. Collects vases. Seems happy.',
      text: '{son} ran from the battle and did not stop until he got to Athens. He likes it there. He has opinions about vases. He writes you long letters, with adjectives. In Sparta nobody says his name, so at home you call him “the draught”.',
      next: 'Agido has put up a wall. Polydoros built it. With one hand.',
      why: 'When one son ran away from battle, his mother wrote to him: clear your name, or stop living. The Spartans did not think much of long letters either.', src: 'Plutarch, Sayings of Spartan Women 3; Lykourgos 19–20' }
  };
  // The names of the two bars. Change them here and they change everywhere (kleos = glory, atimia = dishonour).
  const KLEOS = 'Kleos (glory)', ATIMIA = 'Atimia (shame)';
  const GL = [[0, 'Nobody Yet'], [8, 'Nodded At'], [24, 'Mentioned at Dinner'], [42, 'Talk of the Agora'], [62, 'Song Written About Him'], [85, 'Legend of Sparta']];
  const SL = [[0, 'Spotless'], [8, 'Raised Eyebrow'], [24, 'Neighbours Whispering'], [42, 'Half a Beard'], [62, 'Nobody Sits With Him'], [85, 'Never Speak His Name']];
  const TOP = 110;  // the full length of a bar
  const levelOf = (L, n) => L.reduce((r, x, i) => n >= x[0] ? i : r, 0);

  // Everything about a son is worked out from his mother's results: p = { s1: 'a10', s2: 'b01', … }: choice, coin (1 glory, 0 shame), which fate.
  // Just 'a' or 'b' means she has chosen but not flipped the coin yet.
  const DONE = /^[ab][01]\d$/;
  const fateOf = (i, v) => { const L = STAGES[i][v[0]][v[1] === '1' ? 'g' : 's']; return L[+v[2]] || L[0]; };
  function endOf(g, s) {
    const d = g - s;
    return d >= 28 ? 'glory' : d >= 8 ? 'elder' : d > -8 ? 'both' : d > -28 ? 'trembler' : 'athens';
  }
  function tally(p) {
    let g = 0, s = 0, n = 0, bg = null, bs = null;
    for (let i = 0; i < STAGES.length; i++) {
      const v = (p || {})['s' + (i + 1)]; if (!DONE.test(v || '')) break;
      const o = fateOf(i, v); n++;
      if (v[1] === '1') { g += o[0]; if (!bg || o[0] >= bg[0]) bg = o; } else { s += o[0]; if (!bs || o[0] >= bs[0]) bs = o; }
    }
    const end = n === STAGES.length ? endOf(g, s) : '', E = ENDS[end];
    if (E) { g += E.g; s += E.s; }
    return { n, g, s, end, gl: GL[levelOf(GL, g)][1], sl: SL[levelOf(SL, s)][1], gline: E && E.g ? E.line : bg ? bg[2] : '', sline: E && E.s ? E.line : bs ? bs[2] : '' };
  }
  window.SPARTA = { KLEOS, ATIMIA, tally, STAGES, ENDS, GL, SL, endOf };

  const css = `
.sg-strip{display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:#140e0b;color:#f3ecdc;border-radius:14px;padding:10px 16px;margin:14px 0 6px;border:2px solid #cf7a3c;font:16px/1.4 Arial,sans-serif}
.sg-strip b{font:400 20px Georgia,serif;color:#e08a4c}.sg-strip .pic{background:#f3ecdc;border-radius:10px;line-height:0;padding:2px}
.sg-strip .bars{flex:1;min-width:230px;display:grid;gap:5px;font-size:14px}.sg-strip a{color:#140e0b;background:#cf7a3c;border-radius:999px;padding:6px 14px;font-weight:700;text-decoration:none}
.sg-bar{display:grid;grid-template-columns:102px 1fr 30px;gap:8px;align-items:center}.sg-bar .tr{height:10px;border-radius:99px;background:#3a2e26;overflow:hidden}.sg-bar i{display:block;height:100%;border-radius:99px}
.sg-bar.gl i{background:#e0a94c}.sg-bar.dn i{background:#c0503c}
.sg-wrap{max-width:980px;margin:0 auto;padding:10px 20px 60px;font:18px/1.5 Arial,sans-serif;color:#140e0b}
.sg-wrap h1{font:400 40px Georgia,serif;margin:10px 0 4px}.sg-wrap h2{font:400 28px Georgia,serif;margin:0 0 6px}.sg-wrap h3{font:400 22px Georgia,serif;margin:0 0 4px}
.sg-card{background:#fffaf2;border:2px solid #d9c9b0;border-radius:14px;padding:18px 22px;margin:16px 0}
.sg-msg{font-size:16px;color:#5a4636}.sg-row{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
.sg-now{display:flex;gap:22px;align-items:center;flex-wrap:wrap}.sg-now>.pic{background:#f3ecdc;border-radius:14px;border:2px solid #d9c9b0;line-height:0;padding:6px}.sg-now>div:last-child{flex:1;min-width:250px}
.sg-big{margin:10px 0 0}.sg-big .hd{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}.sg-big .hd b{font:400 21px Georgia,serif}
.sg-big .tr{position:relative;height:22px;background:#e8dcc6;border-radius:99px;overflow:hidden;margin-top:4px}.sg-big .tr i{display:block;height:100%;transition:width .8s}.sg-big .tr u{position:absolute;top:0;bottom:0;width:2px;background:#fffaf2}
.sg-big.gl .tr i{background:linear-gradient(90deg,#cf9a3c,#f0c25a)}.sg-big.dn .tr i{background:linear-gradient(90deg,#8a3d18,#c0392b)}
.sg-ask{font:400 23px/1.4 Georgia,serif;margin:6px 0 14px}.sg-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px}
.sg-two button{font:700 19px/1.35 Arial,sans-serif;text-align:left;background:#fff;color:#140e0b;border:3px solid #140e0b;border-radius:14px;padding:18px 20px;cursor:pointer;min-height:96px}
.sg-two button:hover,.sg-two button:focus-visible{border-color:#cf7a3c;background:#fff3e2;outline:0;box-shadow:0 0 0 3px #cf7a3c}
.sg-tease{font:400 23px/1.45 Georgia,serif;margin:8px 0 4px}
.sg-coin{display:block;width:170px;height:170px;margin:16px auto 10px;padding:0;border:0;border-radius:50%;background:none;cursor:pointer;perspective:900px}.sg-coin:focus-visible{outline:4px solid #cf7a3c;outline-offset:6px}
.sg-coin .in{display:block;position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .2s}.sg-coin:hover .in{transform:translateY(-5px) rotateX(12deg)}
.sg-coin svg{position:absolute;inset:0;width:100%;height:100%;backface-visibility:hidden;-webkit-backface-visibility:hidden}.sg-coin svg+svg{transform:rotateX(180deg)}
.sg-coin.up .in{animation:sgup 1.9s cubic-bezier(.3,.1,.4,1) forwards}.sg-coin.down .in{animation:sgdown 1.9s cubic-bezier(.3,.1,.4,1) forwards}.sg-coin[disabled]{cursor:default}
@keyframes sgup{0%{transform:translateY(0) rotateX(0)}45%{transform:translateY(-120px) rotateX(1080deg)}100%{transform:translateY(0) rotateX(2160deg)}}
@keyframes sgdown{0%{transform:translateY(0) rotateX(0)}45%{transform:translateY(-120px) rotateX(1080deg)}100%{transform:translateY(0) rotateX(2340deg)}}
.sg-next{display:block;width:100%;margin-top:16px;padding:16px 20px;font-size:21px}.sg-wait{margin-top:16px;padding:14px 18px;border:2px solid #cf7a3c;border-radius:12px;background:#fff}.sg-wait h3{margin:0 0 6px}#sg-stage h2:focus,.sg-end h2:focus{outline:0}
.sg-flipcard{text-align:center;overflow:hidden}.sg-land{font:700 22px Arial,sans-serif;min-height:32px;margin:0}
.sg-res{border-radius:14px;padding:16px 20px;border:3px solid;background:#fff}.sg-res.gl{border-color:#cf9a3c;background:#fff8e6}.sg-res.dn{border-color:#b5432f;background:#fdeeea}.sg-res .tag{font-weight:700;font-size:16px}.sg-res.gl .tag{color:#7a5200}.sg-res.dn .tag{color:#8f2a18}
.sg-res p{margin:6px 0 0}.sg-res .say{font:400 21px/1.45 Georgia,serif}
.sg-res.flip{animation:sgflip .6s ease both}@keyframes sgflip{from{transform:perspective(800px) rotateY(90deg)}to{transform:perspective(800px) rotateY(0)}}
.sg-nb{display:flex;gap:12px;align-items:center;background:#f3ecdc;border-radius:12px;padding:10px 14px;margin-top:12px;font-size:17px}.sg-nb span:first-child{line-height:0;flex:none}
.sg-why{border-left:4px solid #cf7a3c;background:#fff3e2;padding:10px 14px;margin-top:12px;font-size:16px}.sg-why small{color:#5a4636}
.sg-life{list-style:none;margin:8px 0 0;padding:0}.sg-life li{display:grid;grid-template-columns:120px 1fr auto;gap:12px;padding:9px 0;border-top:1px solid #e3d6c2;font-size:16px}.sg-life li>b:last-child.gl{color:#7a5200}.sg-life li>b:last-child.dn{color:#8f2a18}
.sg-names{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin:10px 0 14px}.sg-names select{width:100%;font:18px Arial,sans-serif;padding:10px;border:2px solid #7a6a5a;border-radius:10px;background:#fff}
.sg-try{border-style:dashed;border-color:#cf7a3c;background:#fdf3e4}
.sg-end{text-align:center}.sg-end .pic{display:inline-block;background:#f3ecdc;border-radius:14px;padding:8px;line-height:0}.sg-end .sg-nb,.sg-end .sg-why{text-align:left}
.sg-list{list-style:none;margin:6px 0 0;padding:0}.sg-lev{font:700 15px Arial,sans-serif;margin:18px 0 6px;padding:5px 14px;border-radius:999px;display:inline-block}.sg-half.gl .sg-lev{background:#f0c25a;color:#140e0b}.sg-half.dn .sg-lev{background:#8f2a18;color:#fff}
.sg-son{display:grid;grid-template-columns:56px 1fr 150px;gap:14px;align-items:center;padding:10px 14px;border-radius:12px;background:#fff;border:2px solid #e3d6c2;margin:6px 0}.sg-son .pic{line-height:0}.sg-son b{font:400 21px Georgia,serif}.sg-son p{margin:0;font-size:16px;color:#3a2e26}
.sg-son.me{border-color:#cf7a3c;box-shadow:0 0 0 2px #cf7a3c}.sg-son .yo{font:700 13px Arial;background:#cf7a3c;border-radius:99px;padding:2px 9px;margin-left:8px;vertical-align:middle}
.sg-son .tr{height:12px;background:#e8dcc6;border-radius:99px;overflow:hidden}.sg-son .tr i{display:block;height:100%}.sg-half.gl .tr i{background:#cf9a3c}.sg-half.dn .tr i{background:#b5432f}
.sg-half{border-radius:16px;padding:20px 22px;margin:18px 0;border:3px solid}.sg-half.gl{background:#fff8e6;border-color:#cf9a3c}.sg-half.dn{background:#f6e3dd;border-color:#8f2a18}
.sg-made{background:#140e0b;color:#f3ecdc;border-radius:12px;padding:10px 16px;font-size:16px}
@media(max-width:640px){.sg-son{grid-template-columns:44px 1fr}.sg-son .tr{grid-column:1/-1}.sg-life li{grid-template-columns:1fr auto}.sg-life li>span:nth-child(2){grid-column:1/-1;grid-row:2}}
@media(prefers-reduced-motion:reduce){.sg-res.flip{animation:none}.sg-big .tr i{transition:none}.sg-coin:hover .in{transform:none}}`;

  // ---- drawings (original; one figure that grows up)
  function pic(kind, w) {
    const L = '#4a3a2e', K = '#e3b68c', R = '#a83a2a', H = '#5b3a22', B = '#c98a3a';
    const eyes = (x, y, d, r) => `<circle cx="${x - d}" cy="${y}" r="${r || 1.8}" fill="${L}"/><circle cx="${x + d}" cy="${y}" r="${r || 1.8}" fill="${L}"/>`;
    const mouth = (x, y, c) => `<path d="M${x - 5} ${y}q5 ${c} 10 0" fill="none" stroke="${L}" stroke-width="1.8" stroke-linecap="round"/>`;
    const legs = (x, y, h) => `<path d="M${x - 6} ${y}v${h}h-5M${x + 6} ${y}v${h}h5" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
    const body = (x, y, wd, h, c) => `<path d="M${x - wd * .55} ${y}h${wd * 1.1}l${wd * .35} ${h}h${-wd * 1.8}z" fill="${c}" stroke="${L}" stroke-width="1.5" stroke-linejoin="round"/>`;
    const head = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}" stroke="${L}" stroke-width="1.5"/>`;
    const shield = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${B}" stroke="${L}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r - 4}" fill="none" stroke="#f3ecdc" stroke-width="1.2"/><path d="M${x - r * .42} ${y + r * .45}L${x} ${y - r * .5}L${x + r * .42} ${y + r * .45}" fill="none" stroke="${R}" stroke-width="4.5"/>`;
    const longhair = `<path d="M35 34q-4 24-1 32h8V34zM65 34q4 24 1 32h-8V34z" fill="${H}" stroke="${L}"/>`;
    const cap = (x, y, r) => `<path d="M${x - r} ${y}a${r} ${r} 0 0 1 ${2 * r} 0q${-r} ${-r * .7} ${-2 * r} 0z" fill="${H}" stroke="${L}"/>`;
    const beard = `<path d="M36 41q2 19 14 19t14-19q-5 6-14 6t-14-6z" fill="${H}" stroke="${L}"/>`;
    const goat = (x, y) => `<g transform="translate(${x} ${y})"><path d="M2 12h20v10H2zM4 22v8M20 22v8" fill="#efe9df" stroke="${L}" stroke-width="2"/><path d="M20 4h11l3 6-6 4h-8z" fill="#efe9df" stroke="${L}" stroke-width="1.6"/><path d="M22 4q-2-7-7-7M26 4q0-6-4-8" fill="none" stroke="${L}" stroke-width="2"/><path d="M29 14v6" stroke="${L}" stroke-width="2"/><circle cx="27" cy="8" r="1.2" fill="${L}"/></g>`;
    const man = c => longhair + legs(50, 88, 22) + body(50, 58, 26, 36, c) + head(50, 38, 15) + cap(50, 35, 16) + eyes(50, 38, 5) + mouth(50, 46, 0);
    const D = {
      baby: `<path d="M22 72q28-26 56 0l-6 26q-22 10-44 0z" fill="#d9c39c" stroke="${L}" stroke-width="2"/>` + head(50, 56, 19) + `<path d="M50 37q6-7 1-10" fill="none" stroke="${H}" stroke-width="3" stroke-linecap="round"/>` + eyes(50, 55, 7) + mouth(50, 64, 5),
      tot: legs(50, 92, 14) + body(50, 70, 20, 26, '#d9c39c') + head(50, 52, 18) + cap(50, 48, 18) + eyes(50, 53, 6, 2.4) + `<circle cx="50" cy="62" r="3" fill="${L}"/>` + goat(68, 82),
      boy: legs(50, 88, 20) + body(50, 60, 22, 32, '#b08a5a') + head(50, 42, 16) + cap(50, 38, 16) + eyes(50, 43, 5.5) + mouth(50, 51, -3),
      teen: legs(50, 88, 22) + body(50, 58, 26, 36, R) + head(50, 40, 15) + cap(50, 37, 15) + eyes(50, 40, 5) + mouth(50, 48, 0) + `<path d="M66 74q16-4 18 8-4 8-12 5" fill="#c8642a" stroke="${L}" stroke-width="1.5"/><path d="M84 82l5 2-4 4z" fill="#fff" stroke="${L}"/>`,
      jump: `<path d="M44 74l-12 8 8 10M56 74l14 6-6 11" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` + `<path d="M40 48L24 32M60 48L76 32" stroke="${K}" stroke-width="5" stroke-linecap="round"/>` + body(50, 46, 22, 28, '#cf7a3c') + head(50, 30, 14) + `<path d="M36 28q0-14 14-14t14 14q-14-9-28 0z" fill="${H}" stroke="${L}"/><circle cx="66" cy="18" r="6" fill="${H}" stroke="${L}"/>` + eyes(50, 31, 5) + mouth(50, 37, 5) + `<path d="M30 106h40" stroke="${L}" stroke-width="2" stroke-dasharray="4 5"/>`,
      man: man('#b08a5a'),
      cloak: `<path d="M32 58q-12 26-10 48h56q2-22-10-48z" fill="${R}" stroke="${L}" stroke-width="1.5"/>` + man('#e8dcc6') + beard + `<path d="M74 40l10-10M80 44l10-10M77 35l7 6" stroke="${L}" stroke-width="2"/>`,
      hoplite: `<path d="M86 12v96" stroke="${H}" stroke-width="3"/><path d="M86 4l4 12h-8z" fill="#8f8a80" stroke="${L}"/>` + legs(50, 88, 20) + `<path d="M32 56q-8 22-6 40h48q2-18-6-40z" fill="${R}" stroke="${L}" stroke-width="1.5"/>` + `<path d="M34 46V34q0-17 16-17t16 17v12l-8 8V42h-5v12h-6V42h-5v12z" fill="${B}" stroke="${L}" stroke-width="1.8"/><path d="M32 22Q50-2 68 22 50 10 32 22z" fill="${R}" stroke="${L}"/>` + shield(44, 78, 21),
      fly: legs(50, 90, 18) + `<path d="M44 36V26q0-14 14-14t14 14v10z" fill="${B}" stroke="${L}" stroke-width="1.8"/>` + head(58, 34, 12) + eyes(58, 35, 4.5) + `<circle cx="48" cy="72" r="30" fill="${B}" stroke="${L}" stroke-width="2.5"/><circle cx="48" cy="72" r="25" fill="none" stroke="#f3ecdc" stroke-width="1.5"/><text x="48" y="83" text-anchor="middle" font-family="Georgia,serif" font-size="32" fill="#f3ecdc">?</text>`,
      runner: `<path d="M44 78l-14 14-10-4M54 78l12 12-2 16" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 54l16 8M40 54L26 66" stroke="${K}" stroke-width="5" stroke-linecap="round"/>` + body(49, 48, 22, 32, '#b08a5a') + head(54, 34, 14) + cap(54, 31, 14) + eyes(56, 34, 4.5) + `<circle cx="57" cy="42" r="3" fill="${L}"/><path d="M12 50h12M8 60h12M12 40h9" stroke="#b9a88f" stroke-width="2.5"/>`,
      grave: `<path d="M24 108V40l26-20 26 20v68z" fill="#e8e0d0" stroke="${L}" stroke-width="2"/><path d="M24 44h52" stroke="${L}" stroke-width="1.5"/>` + shield(50, 72, 18) + `<path d="M34 100h32" stroke="${L}" stroke-width="2"/><path d="M14 108h72" stroke="#6f7f45" stroke-width="5"/><path d="M20 104q-4-10 2-14M80 104q4-10-2-14" fill="none" stroke="#6f7f45" stroke-width="3"/>`,
      crown: man('#e8dcc6') + beard + `<g fill="#8fa05a" stroke="#4f5a2e">${[36, 42, 50, 58, 64].map((x, i) => `<ellipse cx="${x}" cy="${[27, 23, 21, 23, 27][i]}" rx="5" ry="3" transform="rotate(${(i - 2) * 22} ${x} 24)"/>`).join('')}</g><path d="M74 62h20v24H74z" fill="#fffaf2" stroke="${L}"/><path d="M77 68h14M77 73h14M77 78h8" stroke="${R}" stroke-width="2"/>`,
      elder: `<path d="M80 40v68M80 40q0-8 7-6" fill="none" stroke="${H}" stroke-width="3.5"/>` + legs(50, 88, 20) + body(50, 58, 26, 36, '#d9c9b0') + head(50, 38, 15) + `<path d="M36 40q0 26 14 28 14-2 14-28-5 8-14 8t-14-8z" fill="#efeae0" stroke="${L}"/>` + eyes(50, 37, 5) + `<path d="M42 32h6M52 32h6" stroke="${L}" stroke-width="1.6"/>`,
      trembler: man('#a9987c') + `<path d="M38 74h10v9H38zM54 80h9v8h-9z" fill="#7f8f6a" stroke="${L}" stroke-dasharray="2 2"/><path d="M36 41q2 19 14 19V47q-9 0-14-6z" fill="${H}" stroke="${L}"/>` + goat(68, 82) + `<path d="M26 60l-6 4 6 5-6 4M82 56l6 4-6 5 6 4" fill="none" stroke="${L}" stroke-width="1.6"/>`,
      athens: man('#7fa0b8') + mouth(50, 46, 6) + `<path d="M74 66h14l-3 6q6 8 0 20l-4 6h-8l-4-6q-6-12 0-20z" fill="#cf7a3c" stroke="${L}" stroke-width="1.8"/><path d="M68 80h26" stroke="${L}" stroke-width="3"/>`,
      nosy: `<path d="M30 44q-6-28 20-28t20 28v16H30z" fill="#8a5a78" stroke="${L}" stroke-width="1.5"/>` + head(50, 42, 16) + `<path d="M40 36l8 2M60 36l-8 2" stroke="${L}" stroke-width="2"/>` + eyes(50, 43, 6, 2.2) + `<path d="M46 52h8" stroke="${L}" stroke-width="2"/><path d="M0 60h100v50H0z" fill="#cbb999" stroke="${L}" stroke-width="2"/><path d="M0 76h100M0 93h100M25 60v16M62 60v16M44 76v17M82 76v17M25 93v17M62 93v17" stroke="${L}" stroke-width="1.2"/><path d="M28 58q4-5 9 1M63 59q5-6 9-1" fill="${K}" stroke="${L}" stroke-width="1.5"/>`
    };
    const W = w || 110;
    return `<svg viewBox="0 0 104 114" width="${W}" height="${Math.round(W * 1.096)}" aria-hidden="true">${D[kind] || D.boy}</svg>`;
  }
  // The iron coin: a Spartan shield for glory, half a beard for shame.
  const COIN = (() => { const L = '#23262a', rim = `<circle cx="60" cy="60" r="57" fill="#5d646b" stroke="${L}" stroke-width="3"/><circle cx="60" cy="60" r="49" fill="#7d868e" stroke="#aab2b9" stroke-width="2"/>`;
    return `<svg viewBox="0 0 120 120" aria-hidden="true">${rim}<circle cx="60" cy="56" r="30" fill="#e0a94c" stroke="${L}" stroke-width="3"/><path d="M44 72L60 34l16 38" fill="none" stroke="#a83a2a" stroke-width="8"/><text x="60" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="700" fill="#fff">GLORY</text></svg>`
      + `<svg viewBox="0 0 120 120" aria-hidden="true">${rim}<circle cx="60" cy="50" r="27" fill="#e3b68c" stroke="${L}" stroke-width="2.5"/><path d="M34 44a26 26 0 0 1 52 0q-26-18-52 0z" fill="#5b3a22" stroke="${L}"/><path d="M34 54q2 32 26 32V66q-14 0-26-12z" fill="#5b3a22" stroke="${L}" stroke-width="1.5"/><circle cx="51" cy="50" r="2.6" fill="${L}"/><circle cx="69" cy="50" r="2.6" fill="${L}"/><path d="M53 64q7-6 14 0" fill="none" stroke="${L}" stroke-width="2.4"/><text x="60" y="103" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="700" fill="#fff">SHAME</text></svg>`; })();
  const picOf = t => t.end ? ENDS[t.end].pic : t.n ? (STAGES[t.n - 1].pic === 'jump' ? 'teen' : /runner|fly/.test(STAGES[t.n - 1].pic) ? 'hoplite' : STAGES[t.n - 1].pic) : 'baby';
  const pct = n => Math.min(100, Math.round(100 * n / TOP));

  // ---- what is saved: { mother, son, picks }. Try it is kept in memory only, so each visit starts fresh.
  let real = null, trial = null, sent = 0 /* choices open */, account = '', serverHas = null, saveNote = '', portalErr = '', fresh = '';   // fresh: the stage whose fate has just been shown
  let isTeacher = '';   // the teacher's email, once the server has said so
  let flipping = '';  // the stage whose coin is in the air: its fate is already decided and saved
  const order = {};   // which choice is shown first at each stage: shuffled, so the place gives nothing away
  const KEY = () => 'sg_' + UNIT + '_' + ((window.SP && SP.who && SP.who()) || 'guest');
  const read = () => { try { const o = JSON.parse(localStorage.getItem(KEY()) || 'null'); return o && o.son ? o : null; } catch (e) { return null; } };
  const keep = o => { try { if (o) localStorage.setItem(KEY(), JSON.stringify(o)); else localStorage.removeItem(KEY()); } catch (e) {} };
  const cur = () => trial || real;
  const oldServer = e => /Unknown action/.test(e.message);
  const take = m => { const same = real && real.son === m.son && real.mother === m.mother, p = same ? newer(real.picks, m.picks || {}) : m.picks || {};
    if (same) { real.picks = p; real.synced = 1; } else real = { mother: m.mother, son: m.son, picks: p, synced: 1 }; keep(real); };
  // What the server sends back may be older than a choice made in the meantime: never drop a newer one.
  const newer = (a, b) => { const o = Object.assign({}, b); Object.keys(a || {}).forEach(k => { if (!o[k] || (o[k].length === 1 && a[k][0] === o[k])) o[k] = a[k]; }); return o; };
  // Get this student's family from the server. What the server has always wins, so a result can't be rolled again on another computer.
  let taken = [];   // names already used this year: not offered again
  async function sync() {
    real = read();
    try {
      const j = await SP.call('sparta'); serverHas = true; taken = (j.sons || []).flatMap(x => [x.mother, x.son]); if (j.teacher) isTeacher = SP.user.email;
      if (j.mine) { take(j.mine); if (JSON.stringify(real.picks) !== JSON.stringify(j.mine.picks || {})) await push(); }
      else if (real && real.synced) { real = null; keep(null); }   // the teacher has started this student again
      else if (real) await push();
      return j;
    } catch (e) {
      if (oldServer(e)) { serverHas = false; if (isGame) try { if ((await SP.call('hello', {})).teacher) isTeacher = SP.user.email; } catch (x) {} }
      return null;
    }
  }
  async function push() {
    if (serverHas === false || !real) return;
    try { const j = await SP.call('spartasave', { mother: real.mother, son: real.son, picks: real.picks }); serverHas = true; take(j.mine); saveNote = ''; }
    catch (e) {
      if (oldServer(e)) { serverHas = false; return; }
      if (/already taken/.test(e.message)) { taken.push(/son’s/.test(e.message) ? real.son : real.mother); real = null; keep(null); saveNote = e.message; }
      else saveNote = 'Saved on this computer. It will go on the class page next time you open the game.';
    }
  }
  async function quizzesPassed() {
    try { if (TQ.waiting()) await TQ.flush(); res = TQ.results(UNIT, await SP.portal()); passed = Math.min(QUIZZES, TQ.passed(res)); sent = passed * STAGES.length / QUIZZES; portalErr = ''; }
    catch (e) { portalErr = e.message; }
  }

  // ---- the strip on every Spartan Society page
  function strip() {
    const hero = document.querySelector('main section.hero'); if (!hero) return;
    let el = $('sg-strip'); if (!el) { el = document.createElement('div'); el.id = 'sg-strip'; el.className = 'sg-strip'; hero.insertAdjacentElement('beforebegin', el); }
    const on = window.SP && SP.user, t = on && real ? tally(real.picks) : null;
    const small = (c, n, v) => `<span class="sg-bar ${c}"><span>${n}</span><span class="tr"><i style="width:${pct(v)}%"></i></span><span>${v}</span></span>`;
    let say, link = 'Play →';
    if (!on) say = 'Sign in with your school Google account to raise your son.';
    else if (portalErr) say = 'Couldn’t load your quizzes just now: ' + portalErr;
    else if (!t) say = sent ? 'Your son has arrived. Come and name him.' : 'Pass the first rank quiz and your son will be born.';
    else if (t.end) { say = ENDS[t.end].name; link = 'See how it ended →'; }
    else if (sent > t.n) { say = 'You have a choice to make.'; link = 'Choose →'; }
    else { say = `Pass rank quiz ${passed + 1}${window.UP && UP.topics ? ', ' + UP.topics[passed] : ''}, and he gets older.`; link = 'Take the rank quiz →'; }
    el.innerHTML = `<span class="pic">${pic(t ? picOf(t) : 'baby', 46)}</span><span><b>${t ? esc(real.son) + ', son of ' + esc(real.mother) : 'With It or On It'}</b><br><span style="font-size:15px">${esc(say)}</span></span>`
      + `<span class="bars">${small('gl', KLEOS, t ? t.g : 0)}${small('dn', ATIMIA, t ? t.s : 0)}</span><a href="${root}mother/">${link}</a>`;
  }

  // ---- the game page
  const fill = s => esc(s).replace(/\{son\}/g, esc(cur().son));
  const bigBar = (c, name, n, L) => { const i = levelOf(L, n), nx = L[i + 1];
    return `<div class="sg-big ${c}"><div class="hd"><span><b>${name}: ${n}</b> · ${esc(L[i][1])}</span><span class="sg-msg">${nx ? `${nx[0] - n} to ${esc(nx[1])}` : 'as far as it goes'}</span></div><div class="tr" role="img" aria-label="${name} ${n}, ${esc(L[i][1])}"><i style="width:${pct(n)}%"></i>${L.slice(1).map(x => `<u style="left:${pct(x[0])}%"></u>`).join('')}</div></div>`; };
  const nosy = t => `<div class="sg-nb"><span>${pic('nosy', 52)}</span><span>${fill(t)}</span></div>`;
  const whyBox = (x, look) => `<div class="sg-why"><b>What the Spartans really did:</b> ${fill(x.why)} <small>(${esc(x.src)})</small>${look ? ` <a href="${root}${look[0]}/">Section ${look[1]}</a>` : ''}</div>`;
  function result(i, v) {
    const S = STAGES[i], o = fateOf(i, v), c = v[1] === '1' ? 'gl' : 'dn';
    return `<div class="sg-res ${c} flip" id="sg-res" tabindex="-1"><span class="tag">${(c === 'gl' ? KLEOS : ATIMIA) + ' +'}${o[0]}</span><p class="sg-msg">You chose: ${esc(S[v[0]].t)}</p><p class="say">${fill(o[1])}</p></div>${o[3] ? `<div class="sg-why"><b>This one is true:</b> ${fill(o[3])}</div>` : ''}${nosy(S.next)}${whyBox(S, S.look)}`;
  }
  function namesForm() {
    const opts = L => '<option value="">Choose a name</option>' + L.filter(n => trial || taken.indexOf(n) < 0).map(n => `<option>${n}</option>`).join('');
    return `<section class="sg-card"><div class="sg-now"><span class="pic">${pic('baby', 120)}</span><div><h2>It’s a boy</h2><p style="margin:0">You are a Spartan mother with one son and very high standards. Pick your names. The class sees only these, never your real name.</p></div></div>
      ${saveNote ? `<p role="alert"><b>${esc(saveNote)}</b></p>` : ''}<div class="sg-names"><label>Your name<select id="sg-m">${opts(MOTHERS)}</select></label><label>Your son’s name<select id="sg-s">${opts(SONS)}</select></label></div>
      <button type="button" class="btn go" id="sg-start">Begin</button> <span class="sg-msg" id="sg-st" role="status"></span></section>`;
  }
  // Teacher only: every choice, comment, fate and ending on one page, to check or enjoy.
  let showAll = false;
  const teacher = () => !!(window.SP && SP.user && isTeacher === SP.user.email);
  function allFates() {
    const f = s => esc(s).replace(/\{son\}/g, 'Leonidas');
    const fates = (L, c) => `<p style="margin:12px 0 4px"><b>${c === 'gl' ? 'Coin lands on glory' : 'Coin lands on shame'}</b></p><ul style="margin:0;padding-left:22px">${L.map(o => `<li style="margin:6px 0"><b>+${o[0]}</b> ${f(o[1])}${o[3] ? `<br><small class="sg-msg">True: ${f(o[3])}</small>` : ''}</li>`).join('')}</ul>`;
    const n = STAGES.reduce((a, S) => a + S.a.g.length + S.a.s.length + S.b.g.length + S.b.s.length, 0);
    return `<section class="sg-card sg-try"><h2>Every fate</h2><p>${STAGES.length} choices, ${n} fates and ${Object.keys(ENDS).length} endings. Only you can see this list. When the coin has landed, one of the fates on that side is picked at random.</p><button type="button" class="btn ghost" id="sg-hide">Back to Try it</button></section>`
      + STAGES.map((S, i) => `<section class="sg-card"><p class="eyebrow">${i + 1} · ${esc(S.age)}</p><h2>${esc(S.title)}</h2><p>${f(S.ask)}</p>${['a', 'b'].map(k => `<div class="sg-res" style="border-color:#d9c9b0;margin-top:12px"><h3>${esc(S[k].t)} <span class="sg-msg">${k === 'a' ? '(the Spartan choice)' : ''}</span></h3><p style="margin:0"><i>${f(S[k].tease)}</i></p>${fates(S[k].g, 'gl')}${fates(S[k].s, 'dn')}</div>`).join('')}<div class="sg-nb"><span>${pic('nosy', 52)}</span><span>${f(S.next)}</span></div><div class="sg-why"><b>What the Spartans really did:</b> ${f(S.why)} <small>(${esc(S.src)})</small></div></section>`).join('')
      + Object.values(ENDS).map(E => `<section class="sg-card"><p class="eyebrow">Ending</p><h2>${esc(E.name)}</h2><p>${f(E.text)}</p><p class="sg-msg">${f(E.next)}</p><div class="sg-why"><b>What the Spartans really did:</b> ${f(E.why)} <small>(${esc(E.src)})</small></div></section>`).join('');
  }
  // ---- topic quizzes: seven, and each one passed opens two choices
  const TQ = window.TQ, QUIZZES = 7;
  let topics = null, topicErr = '', res = [], passed = 0, quiz = -1;
  const nextCard = () => passed >= QUIZZES ? '' : `<section class="sg-card" style="border:3px solid #cf7a3c">${topics ? TQ.next(topics, passed, passed ? 'open two more choices' : 'have a son') : esc(topicErr || 'Loading the quizzes…')}</section>`;
  function takeQuiz(k) {
    quiz = k; fresh = ''; const box = $('sg-game'), was = passed, t = !!trial;
    box.innerHTML = '<section class="sg-card" style="border:3px solid #cf7a3c" id="sg-quiz"></section>';
    TQ.run($('sg-quiz'), { unit: UNIT, k, topic: topics[k], trial: t, win: n => n >= TQ.PASS && !t && k === was ? (k ? 'Two more choices are open.' : 'It’s a boy!') : '',
      done: async () => { quiz = -1; if (!t) { box.innerHTML = '<section class="sg-card"><p>Loading…</p></section>'; await TQ.flush(); await quizzesPassed(); } game(); strip(); window.scrollTo(0, 0); } });
    window.scrollTo(0, 0);
  }
  // One certificate for each quiz passed once he has a name: a Spartan mother's rank is her son.
  const RANK = ['Mother of a Sturdy Baby', 'Mother of a Barefoot Boy', 'Mother of a Thief (a Good One)', 'Mother of a Young Warrior', 'Mother of a Dinner Guest', 'Mother of a Shield in the Line', 'Mother of Sparta'];
  const certs = (n, R, o) => !o || !o.son ? [] : RANK.slice(0, n).map((x, i) => { const p = {}; for (let k = 1; k <= 2 * i + 2; k++) if (/^[ab][01]/.test(o.picks['s' + k] || '')) p['s' + k] = o.picks['s' + k]; const t = tally(p);
    return { name: TQ.name(), year: 'Year 11', unit: 'Spartan Society', game: 'With It or On It', rank: x, about: `${o.mother}, mother of ${o.son}. ${KLEOS}: ${t.g}, ${t.gl}. ${ATIMIA}: ${t.s}, ${t.sl}.`, n: i + 1, of: QUIZZES, at: (R[i] || {}).at, pic: pic(picOf(t), 130) }; });
  function game() {
    const box = $('sg-game'); if (!box || quiz >= 0) return;
    if (showAll && trial && teacher()) { box.innerHTML = allFates(); $('sg-hide').addEventListener('click', () => { showAll = false; game(); window.scrollTo(0, 0); }); return; }
    const on = window.SP && SP.user, me = cur(), pages = trial ? 99 : sent;
    let h = '';
    if (trial) h += `<section class="sg-card sg-try"><div class="sg-row"><b>Try it</b><span class="sg-msg" style="flex:1;min-width:220px">Only you, the teacher, get this. Every choice is open and nothing is saved.</span>${me.son && Object.keys(me.picks).length ? '<button type="button" class="btn ghost" id="sg-undo">Undo last choice</button>' : ''}<button type="button" class="btn alt" id="sg-all">See every fate</button><button type="button" class="btn ghost" id="sg-again">Start again</button>${on && real ? '<button type="button" class="btn ghost" id="sg-real">Back to my real son</button>' : ''}</div></section>`;
    if (!trial && !on) h += '<section class="sg-card"><p style="margin:0"><b>Sign in</b> with your school Google account (top right) to raise your own son.</p></section>';
    else if (!trial && portalErr) h += `<section class="sg-card"><p style="margin:0">Couldn’t load your quizzes just now: ${esc(portalErr)}</p></section>`;
    else if (!me || !me.son) h += !trial && !sent ? `<section class="sg-card"><h2>Not born yet</h2><p style="margin:0">Pass the first rank quiz and your son will arrive.</p></section>${nextCard()}` : namesForm();
    else {
      // While the coin is in the air its result is saved but not counted on the page yet.
      const shown = Object.assign({}, me.picks); if (flipping) shown[flipping] = shown[flipping][0];
      const v = tally(shown), i = v.n, S = STAGES[i], chosen = S && shown['s' + (i + 1)];
      const now = `<section class="sg-card"><div class="sg-now"><span class="pic">${pic(picOf(v), 130)}</span><div><h2>${esc(me.son)}, son of ${esc(me.mother)}</h2>${bigBar('gl', KLEOS, v.g, GL)}${bigBar('dn', ATIMIA, v.s, SL)}</div></div>${trial || passed ? `<p style="margin:12px 0 0"><button type="button" class="tq-b g" id="sg-cert">Print my certificate</button> <a href="${root}../../certificates/">My Hall of Certificates</a></p>` : ''}${saveNote ? `<p class="sg-msg" role="status">${esc(saveNote)}</p>` : ''}</section>`;
      // One thing at a time, always at the top: the fate with a button to go on, the ending, the coin, the wait for the next page, or the choice.
      const next = 'choice ' + (i + 1) + ' of ' + STAGES.length, open = pages > i;
      const wait = `<p style="margin:0">Each rank quiz you pass opens two choices, and you have used both. Pass <b>rank quiz ${passed + 1}</b> to open ${next}.</p>`;
      if (fresh) { const f = +fresh.slice(1) - 1;
        h += `<section class="sg-card"><p class="eyebrow">${esc(STAGES[f].age)}</p><h2>${esc(STAGES[f].title)}</h2>${result(f, me.picks[fresh])}
          ${v.end || open ? `<button type="button" class="btn sg-next" id="sg-next">${v.end ? 'See how it ended →' : `Next: ${next} →`}</button>` : `<div class="sg-wait"><h3>What next?</h3>${wait}</div>`}</section>${v.end || open ? '' : nextCard()}`; }
      else if (v.end) { const E = ENDS[v.end];
        h += `<section class="sg-card sg-end"><p class="eyebrow">How it ended</p><h2 style="font-size:36px">${esc(E.name)}</h2><span class="pic">${pic(E.pic, 170)}</span><p style="font:400 21px/1.5 Georgia,serif;text-align:left">${fill(E.text)}</p>
          <p><b>${[E.g ? KLEOS + ' +' + E.g : '', E.s ? ATIMIA + ' +' + E.s : ''].filter(Boolean).join(' · ')}</b></p>${nosy(E.next)}${whyBox(E)}</section>`; }
      else if (chosen) h += `<section class="sg-card sg-flipcard" id="sg-flip"><p class="eyebrow">${esc(S.age)} · ${esc(S.title)}</p><p class="sg-msg" style="margin:0">You chose: <b>${esc(S[chosen[0]].t)}</b></p><p class="sg-tease">${fill(S[chosen[0]].tease)}</p>
          <button type="button" class="sg-coin" id="sg-coin" aria-label="Flip the coin of fate"><span class="in">${COIN}</span></button><p class="sg-land" id="sg-land" role="status">Flip the coin of fate</p>
          <p class="sg-msg" style="margin:6px 0 0">Real Spartan money was iron, and so heavy that you needed oxen to move it. This is the travel size.</p></section>`;
      else if (!open) h += `<section class="sg-card"><p class="eyebrow">Next: ${esc(S.age)} · ${next}</p><h2>${esc(me.son)} is still growing</h2>${wait}</section>${nextCard()}`;
      else { const ks = order[i] || (order[i] = Math.random() < 0.5 ? ['a', 'b'] : ['b', 'a']);
        h += `<section class="sg-card" id="sg-stage"><p class="eyebrow">${esc(S.age)} · ${next}</p><h2>${esc(S.title)}</h2><p class="sg-ask">${fill(S.ask)}</p><div class="sg-two">${ks.map(k => `<button type="button" data-k="${k}">${esc(S[k].t)}</button>`).join('')}</div>
          ${trial ? '' : '<p class="sg-msg" style="margin:14px 0 0">Once you choose, it is final.</p>'}</section>`; }
      h += now;
      if (v.n) h += `<section class="sg-card"><h2>His life so far</h2><ul class="sg-life">${STAGES.slice(0, v.n).map((x, n) => { const p = me.picks['s' + (n + 1)], c = p[1] === '1', o = fateOf(n, p); return `<li><b>${esc(x.age)}</b><span>${esc(x[p[0]].t)}. ${fill(o[1])}</span><b class="${c ? 'gl' : 'dn'}">${c ? KLEOS : ATIMIA} +${o[0]}</b></li>`; }).join('')}</ul></section>`;
    }
    if (on && topics) h += `<section class="sg-card" id="sg-quizzes"><h2>My badges</h2><p class="sg-msg">${trial ? 'You can open any quiz, and nothing is saved.' : 'One for every rank quiz you pass. Practice quizzes on the booklet pages don’t count. Get 10 out of 10 and it turns gold.'}</p>${TQ.list(topics, trial ? [] : res, trial ? 0 : passed, { trial: !!trial })}${trial ? '<p style="margin:12px 0 0"><button type="button" class="tq-b g" id="sg-allq">See every quiz question</button></p>' : ''}<p class="sg-msg" style="margin:12px 0 0">This is not an assessment: you can have as many tries as you like, and you never lose a badge. Your teacher can see your scores.</p></section>`;
    h += `<p class="sg-row"><a class="btn alt" href="${root}sparta/">See the class page: Sparta ${season()}</a>${trial || !teacher() ? '' : '<button type="button" class="btn ghost" id="sg-try">Try it without saving</button>'}</p>`;
    h += '<p class="sg-msg">These stories come from Plutarch, who wrote about 500 years after Sparta’s great days and loved a good story. Agido, Polydoros, the goat and most of the fates are made up.</p>';
    box.innerHTML = h; drawn = performance.now(); wire(box);
  }
  let drawn = 0;   // a double click must not also press whatever has just been drawn under the mouse
  const tooSoon = () => performance.now() - drawn < 350;
  function wire(box) {
    const on = (id, f) => { const b = $(id); if (b) b.addEventListener('click', f); };
    const blank = () => ({ mother: 'Gorgo', son: 'Demaratos', picks: {} });
    const startTry = () => { trial = blank(); flipping = fresh = ''; game(); };
    box.querySelectorAll('[data-tq]').forEach(b => b.addEventListener('click', () => { if (!tooSoon()) takeQuiz(+b.dataset.tq); }));
    on('sg-cert', () => TQ.certificate(certs(trial ? QUIZZES : passed, trial ? [] : res, cur()).pop()));
    on('sg-allq', () => { box.innerHTML = '<section class="sg-card"><h2>Every quiz question</h2><p>The right answer comes first here (✓). Students see the answers in a different order each time. Questions marked “new” were written for these quizzes; the rest are also in the practice quizzes on the booklet pages. The final quiz draws from all of them.</p><button type="button" class="tq-b g" id="sg-back">Back to Try it</button></section>' + TQ.all(topics).replace(/bg-card/g, 'sg-card'); $('sg-back').addEventListener('click', () => { game(); window.scrollTo(0, 0); }); window.scrollTo(0, 0); });
    on('sg-all', () => { showAll = true; game(); window.scrollTo(0, 0); });
    on('sg-try', startTry); on('sg-again', () => { trial = { picks: {} }; flipping = fresh = ''; game(); });
    on('sg-real', () => { trial = null; flipping = fresh = ''; game(); });
    on('sg-next', () => { if (tooSoon()) return; fresh = ''; game(); const c = $('sg-stage') || box.querySelector('.sg-end'), h2 = c && c.querySelector('h2');
      if (c) c.scrollIntoView({ block: 'start' }); if (h2) { h2.tabIndex = -1; h2.focus({ preventScroll: true }); } });
    on('sg-undo', () => { if (flipping) return; const n = Object.keys(trial.picks).length; delete order[n - 1]; delete trial.picks['s' + n]; flipping = fresh = ''; game(); });
    on('sg-start', async () => {
      const m = $('sg-m').value, s = $('sg-s').value; if (!m || !s) { $('sg-st').textContent = 'Pick both names first.'; return; }
      if (trial) { trial = { mother: m, son: s, picks: {} }; game(); return; }
      $('sg-start').disabled = true; $('sg-st').textContent = 'Saving…'; saveNote = '';
      real = { mother: m, son: s, picks: {} }; keep(real); await push(); game();
    });
    const lost = () => { if (!real && !trial) { flipping = fresh = ''; game(); } };   // the server said these names were taken
    box.querySelectorAll('button[data-k]').forEach(b => b.addEventListener('click', () => {
      const me = cur(), id = 's' + (tally(me.picks).n + 1); if (tooSoon() || me.picks[id]) return;
      me.picks[id] = b.dataset.k; fresh = ''; if (!trial) { keep(real); push().then(lost); }
      game(); const c = $('sg-coin'); if (c) { $('sg-flip').scrollIntoView({ block: 'center' }); c.focus({ preventScroll: true }); }
    }));
    on('sg-coin', () => {
      const me = cur(), id = 's' + (tally(me.picks).n + 1), c = $('sg-coin'); if (tooSoon() || flipping || !/^[ab]$/.test(me.picks[id] || '')) return;
      // Fate is decided and saved before the coin spins, so leaving the page can't give a second go.
      const up = Math.random() < 0.5, side = STAGES[+id.slice(1) - 1][me.picks[id]][up ? 'g' : 's'];
      me.picks[id] += (up ? '1' : '0') + Math.floor(Math.random() * side.length); flipping = id; const mine = me;
      if (!trial) { keep(real); push().then(lost); }
      const still = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
      const show = () => { if (flipping !== id || !cur() || (cur() !== mine && trial)) return; flipping = ''; fresh = id; game(); const r = $('sg-res'); if (r) { r.closest('section').scrollIntoView({ block: 'start' }); r.focus({ preventScroll: true }); } };
      if (still) return show();
      c.disabled = true; c.classList.add(up ? 'up' : 'down'); $('sg-land').textContent = 'Round and round it goes…';
      setTimeout(() => { const l = $('sg-land'); if (l) l.textContent = up ? 'Glory!' : 'Shame!'; }, 1900); setTimeout(show, 2700);
    });
  }

  // ---- the class page
  const season = () => { const d = new Date(); return d.getFullYear() + (d.getMonth() === 11 ? 1 : 0); };   // from December, the next school year
  let wall = null, made = false, wallErr = '';
  function madeUp() {   // a pretend class, so the page can be seen before anyone has played
    let x = 7; const rnd = () => (x = (x * 16807) % 2147483647) / 2147483647, out = [];
    for (let i = 0; i < 14; i++) { const picks = {}, n = i < 9 ? 14 : 3 + Math.floor(rnd() * 9), skill = rnd();
      for (let k = 1; k <= n; k++) { const c = rnd() < skill ? 'a' : 'b'; picks['s' + k] = c + (rnd() < 0.5 ? '1' : '0') + (rnd() < 0.5 ? '1' : '0'); }
      out.push({ mother: MOTHERS[(i * 3) % MOTHERS.length], son: SONS[(i * 7 + 3) % SONS.length], picks }); }
    return out;
  }
  function wallPage() {
    const box = $('sg-wall'); if (!box) return;
    const yr = (wall && wall.year) || season(); const h1 = $('sg-title'); if (h1) h1.textContent = 'Sparta ' + yr; document.title = 'Sparta ' + yr + ' · Spartan Society';
    const list = (made ? madeUp() : (wall && wall.sons) || []).map(x => Object.assign({ t: tally(x.picks) }, x));
    const half = (c, L, key, line) => {
      const r = list.filter(x => x.t[key] > 0).sort((a, b) => b.t[key] - a.t[key] || a.son.localeCompare(b.son)); let last = -1, h = '';
      r.forEach(x => { const lv = levelOf(L, x.t[key]); if (lv !== last) { h += `<li><span class="sg-lev">${esc(L[lv][1])}</span></li>`; last = lv; }
        h += `<li class="sg-son${x.me ? ' me' : ''}"><span class="pic">${pic(picOf(x.t), 52)}</span><div><b>${esc(x.son)}, son of ${esc(x.mother)}</b>${x.me ? '<span class="yo">Yours</span>' : ''}<p>${esc(x.t[line])}</p></div><div><span class="sg-msg">${c === 'gl' ? KLEOS : ATIMIA} ${x.t[key]}</span><div class="tr"><i style="width:${pct(x.t[key])}%"></i></div></div></li>`; });
      return r.length ? `<ol class="sg-list">${h}</ol>` : `<p>${c === 'gl' ? 'Nobody yet. Sparta is waiting.' : 'Nobody yet. Give it time.'}</p>`; };
    const tabs = wall && (wall.years || []).length > 1 && !made ? `<p class="sg-row">${wall.years.map(y => `<button type="button" class="btn ${y === yr ? 'alt' : 'ghost'}" data-yr="${y}">Sparta ${y}</button>`).join('')}</p>` : '';
    box.innerHTML = (made ? '<p class="sg-made"><b>This is a made-up class</b>, to show how the page works.</p>' : '') + (wallErr && !made ? `<section class="sg-card"><p style="margin:0">${esc(wallErr)}</p></section>` : '') + tabs
      + `<section class="sg-half gl"><h2>${KLEOS}</h2><p class="sg-msg" style="margin:0">The most glorious sons in Sparta, best first.</p>${half('gl', GL, 'g', 'gline')}</section>`
      + `<section class="sg-half dn"><h2>${ATIMIA}</h2><p class="sg-msg" style="margin:0">The most embarrassing sons in Sparta, worst first. Some sons are in both.</p>${half('dn', SL, 's', 'sline')}</section>`
      + `<p class="sg-row"><a class="btn alt" href="${root}mother/">Back to my son</a><button type="button" class="btn ghost" id="sg-made">${made ? 'Show the real class' : 'Show a made-up class'}</button></p>`;
    $('sg-made').addEventListener('click', () => { made = !made; wallPage(); window.scrollTo(0, 0); });
    box.querySelectorAll('[data-yr]').forEach(b => b.addEventListener('click', () => loadWall(+b.dataset.yr)));
  }
  async function loadWall(year) {
    if (!window.SP || !SP.user) { wall = null; wallErr = 'Sign in with your school Google account (top right) to see the class.'; return wallPage(); }
    try { await sync(); wall = await SP.call('sparta', year ? { year } : {}); wallErr = ''; }
    catch (e) { wall = null; wallErr = oldServer(e) ? 'The class page is not switched on yet. Your son is safe on this computer and will appear here when it is.' : 'Couldn’t load the class just now: ' + e.message; }
    wallPage();
  }

  const isGame = $('sg-game'), isWall = $('sg-wall');
  // Live standing for the Games Overview on the year page (year.js calls GAMES[id].live(portal) and shows the lines).
  // There this file is loaded with data-live, so it only registers this and draws nothing itself.
  let asked = '';
  const standing = j => {
    real = read(); const n = Math.min(QUIZZES, TQ.passed(TQ.results(UNIT, j))), q = { k: 'Topic quizzes', v: n + ' of ' + QUIZZES };
    if (!real) return [{ k: 'My Spartan baby', v: n ? 'waiting for you to name him' : 'not born yet: pass the first topic quiz' }, q];
    const t = tally(real.picks);
    return [{ k: 'My Spartan baby', v: real.son + ', son of ' + real.mother }, q, { k: KLEOS, v: t.g + ', ' + t.gl }, { k: ATIMIA, v: t.s + ', ' + t.sl }];
  };
  (window.GAMES = window.GAMES || {})[UNIT] = { live: j => {
    if (asked !== KEY()) {   // once per sign-in: he may have been raised on another computer
      asked = KEY();
      sync().then(() => { const el = document.querySelector('#games a[href*="' + UNIT + '/mother"] .gl'); if (el) el.innerHTML = standing(j).map(x => esc(x.k) + ': <b>' + esc(x.v) + '</b>').join('<br>'); });
    }
    return standing(j);
  }, certs: async (j, example) => { await sync(); const R = TQ.results(UNIT, j); return certs(Math.min(QUIZZES, TQ.passed(R)), R, example ? { mother: 'Gyrtias', son: 'Akrotatos', picks: {} } : real); } };
  if (ME_LIVE) return;
  if (!isGame && !isWall && !document.querySelector('main section.hero')) return;   // teacher page: only the sums above are needed
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  let run = 0, loaded = false;
  // A teacher always starts in Try it, with every choice open.
  const offerTry = () => { if (!teacher() || trial || flipping) return; trial = { mother: 'Gorgo', son: 'Demaratos', picks: {} }; game(); };
  async function start(again) {
    if (isWall) return loadWall();
    const who = (window.SP && SP.user && SP.user.email) || '';
    if (who && who === account && !again) return;   // SP.ready can fire twice for one sign-in, and must not lose a quiz half way through
    quiz = -1; if (isGame) TQ.style();
    const r = ++run; account = who;
    if (!who) { real = null; trial = null; if (isGame) game(); strip(); return; }
    if (isGame && !again) { trial = null; loaded = false; flipping = fresh = ''; }
    real = read(); await Promise.all([quizzesPassed(), !isGame || topics || TQ.load(UNIT).then(t => { topics = t; }, e => { topicErr = e.message; })]); if (r !== run) return;
    if (isGame || !real) await sync();
    if (r !== run) return;
    if (isGame) { loaded = true; game(); offerTry(); } strip();
  }
  if (window.SP) SP.ready.push(() => start());
  start();
})();
