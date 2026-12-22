/* Roman Religion (Year 11): "The Next Pontifex Maximus", eight short click-only mini-games, one for each booklet section, then a final one. Dec 2026.
   Score = deaths, and fewer is better (Nic). When a priest dies, his next brother takes over the same job; the dead go in the family tomb.
   After the eighth he is elected Pontifex Maximus and gets the final game: an emergency and the Sibylline Books. There a wrong answer
   destroys Rome (rome: 1), not the priest; Rome is rebuilt and he tries again. So there are two tallies: siblings lost, Rome destroyed.
   JOBS = the games, in section order, then the final one. Four simple kinds (KINDS): 'pick' = one of three; 'order' = click the steps in order;
   'stopgo' = push your luck; 'count' = stop at exactly the right number. To add a question to a 'pick' game, add a line to its rounds.
   take: n on a 'pick' game asks only n of its rounds, chosen at random. Every outcome (OUT) has: die, t title, x what happens, e epitaph (if die), r what really happened, s source, art (a picture in ART).
   {ghost} is filled in with the last dead brother. Step orders follow the booklet. Sources were checked against the ancient texts.
   The game opens as the whole journey; an address ending in #rock, #gods ... #beans (JOBS ids) plays that one alone, from its section page.
   Saved on this device only: the journey in progress, the best score and the outcomes found. No server, no marking. */
(() => {
  const $ = id => document.getElementById(id), me = document.currentScript;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KEY = () => 'px_' + ((window.SP && SP.who && SP.who()) || 'guest');
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY())) || {}; } catch (e) { return {}; } };
  const deaths = n => n + (n === 1 ? ' death' : ' deaths');

  const OUT = {
    // 1 Sacred, Profane or Just a Rock?
    grave: { die: 1, t: 'You sit on the headstone', x: 'You sit down on it to eat your lunch. The family is standing right behind you. They have brought shovels.', e: 'Sat on a headstone. Now has one.', r: 'Durkheim’s example: a rock is profane, but once it is a headstone it means something. It has become sacred.', s: 'Your booklet, section 1' },
    rockgod: { t: 'You worship a rock', x: 'You kneel in front of it for three days. People start to bring it cheese. On the fourth day a farmer moves it out of the way with his foot.', r: 'Durkheim thought this is how religion happens: people take something ordinary and give it a sacred explanation. Nobody had done that to this rock.', s: 'Your booklet, section 1' },
    boundary: { die: 1, t: 'You move the stone', x: 'It is in the way of your picnic, so you roll it into a ditch. It was the boundary stone. It belonged to Jupiter. Now, legally, so do you.', e: 'Moved a rock.', r: 'Boundary stones were sacred to Jupiter. Anyone who moved one was given to the god, which meant that anybody could kill him.', s: 'Dionysius of Halicarnassus 2.74' },
    goose: { die: 1, t: 'Roast goose', x: 'It goes very well with onions. That night the Gauls climb the hill in the dark, and there is no goose to wake anybody up.', e: 'Ate the burglar alarm.', r: 'Juno’s geese were sacred, so the Romans left them alone even when they were starving. The geese heard the Gauls climbing up and saved the Capitol.', s: 'Livy 5.47' },
    gooserock: { t: 'The rock bites you', x: 'You tell everyone it is just a rock. The rock hisses. The rock chases you round the temple twice.', r: 'Juno’s geese were sacred, so the Romans left them alone even when they were starving. The geese heard the Gauls climbing up and saved the Capitol.', s: 'Livy 5.47' },
    lunch: { t: 'The Temple of Lunch', x: 'You bow to your lunch and build a small temple around it. By Thursday the temple has to be closed because of the smell.', r: 'A meal is profane: it is from the ordinary world. Romans did throw a small piece into the fire for the gods, and that piece was sacred.', s: 'Your booklet, sections 1 and 5' },
    lunchrock: { t: 'Your mother heard that', x: '“It’s just a rock,” you say, about her bread. She made that bread. She is standing in the doorway. You go to bed hungry.', r: 'A meal is profane: it is from the ordinary world. Romans did throw a small piece into the fire for the gods, and that piece was sacred.', s: 'Your booklet, sections 1 and 5' },
    mother: { die: 1, t: 'You insult the Mother of the Gods', x: 'You ask who left that rock there. It is the Mother of the Gods. She has come a very long way, she is tired, and she has brought her lions.', e: 'Called the Mother of the Gods a rock.', r: 'In the war with Hannibal, the Romans fetched a sacred stone from Asia because the Sibylline books told them to. The people there said it was the Mother of the Gods.', s: 'Livy 29.10–11' },
    rockwin: { win: 1, t: 'You know your rocks', x: 'Your father is so proud that he tells everyone at dinner. Then he bows to the salt, to be on the safe side.', r: 'Our word religion comes from religio, respect for what is sacred.', s: 'Your booklet, section 1' },
    // 2 There’s a God for That
    sewer: { die: 1, t: 'Nobody answers', x: 'There is no such goddess, so nobody answers. You climb down into the sewer to look for her. The sewer unblocks itself.', e: 'Went down the drain.', r: 'The goddess was Cloacina. A statue was found in Rome’s great sewer. Nobody knew who she was, so she was named after the sewer.', s: 'Lactantius, Divine Institutes 1.20' },
    poopiter: { die: 1, art: 'bolt', t: 'Jupiter has very good hearing', x: '“O mighty Poopiter,” you begin.', e: 'Said “Poopiter”. Once.', r: 'The god was Stercutius. He was said to be the farmer who first thought of putting manure on a field, so he was made a god.', s: 'Augustine, City of God 18.15' },
    dung: { t: 'The manure stays where it is', x: 'Nobody comes. The manure stays where it is. So do you, because you are standing in it.', r: 'The god was Stercutius. He was said to be the farmer who first thought of putting manure on a field, so he was made a god.', s: 'Augustine, City of God 18.15' },
    hinge: { die: 1, t: 'The door comes to you', x: 'Nobody is in charge of the hinges now. The door thinks about this for a moment. Then it falls on you.', e: 'Answered the door.', r: 'Cardea looked after hinges, Forculus looked after doors and Limentinus looked after thresholds. Augustine said that a house only needs one doorman, but the Romans had three gods doing it.', s: 'Augustine, City of God 4.8' },
    mould: { t: 'The crops go orange', x: 'There is no such god. The crops go orange. The farmer goes red. You go home the long way round.', r: 'Robigus was the god of blight. On 25 April he was given a red dog, so that he would leave the crops alone.', s: 'Your booklet, sections 3 and 5' },
    baby: { t: 'The baby laughs at you', x: 'Even the baby knows there is no such god. It laughs at you. Then it starts again. This is day nine.', r: 'Vaticanus was the god of babies’ crying.', s: 'Augustine, City of God 4.8' },
    godswin: { win: 1, t: 'The farm is saved', x: 'The farmer wants to thank every god who helped. By name. He is on the eleventh one. You have been standing here since lunch.', r: 'When Romans prayed about a farm they really did list them: First Plougher, Second Plougher, Harrower, Sower, Top-Dresser, Hoer, Raker, and on and on.', s: 'Your booklet, section 3' },
    // 3 Which God?
    walker: { die: 1, t: 'Here comes the horse', x: 'That god has never heard of Rufus and doesn’t want to. The blind horse arrives to ask for its money back. It walks very carefully, right over you.', e: 'Trodden on by a careful walker.', r: 'Merchants prayed to Mercury to wash away their old lies and to let them enjoy cheating the next customer. Mercury laughed. He was a thief himself.', s: 'Ovid, Fasti 5.673–692' },
    vulcan: { die: 1, t: 'Vulcan is not a midwife', x: 'Vulcan is the god of fire. He has never been asked to a birth before. He brings what he has.', e: 'Called Vulcan to a birth.', r: 'Romans asked Juno Lucina for help with childbirth, which was a dangerous business.', s: 'Your booklet, section 8' },
    neptune: { t: 'Neptune comes in', x: 'Neptune arrives, and so does the sea. The baby is born on the roof. It can already swim.', r: 'Romans asked Juno Lucina for help with childbirth, which was a dangerous business.', s: 'Your booklet, section 8' },
    bacchus: { t: 'It’s wine again', x: 'That makes five. Marcus is still thirsty, but he has started to sing.', r: 'Varro said you must know which god to call, or you are like the comedians who ask Bacchus for water and the Nymphs for wine.', s: 'Your booklet, section 4' },
    vesta: { t: 'She sends fire', x: 'Vesta looks after the fire. She sends some. Marcus isn’t thirsty any more. He is in the river.', r: 'Varro said you must know which god to call, or you are like the comedians who ask Bacchus for water and the Nymphs for wine.', s: 'Your booklet, section 4' },
    marsdoc: { die: 1, t: 'Mars declares war on the fever', x: 'Mars only knows one cure. He declares war on the fever, with horses. You are standing next to the fever.', e: 'Died in the war on fever.', r: 'Apollo was the god for healing. The Romans were so worried about fever that they built a temple to Fever herself.', s: 'Your booklet, section 3; Pliny, Natural History 2' },
    pomona: { t: 'She sends an apple', x: 'Pomona sends an apple and says to take one a day. Livia throws it at you. Her aim is very good for somebody with a fever.', r: 'Apollo was the god for healing. The Romans were so worried about fever that they built a temple to Fever herself.', s: 'Your booklet, section 3; Pliny, Natural History 2' },
    fulgur: { die: 1, art: 'bolt', t: 'He doesn’t do apples', x: 'Jupiter Fulgur sends lightning. That is all he does. You were holding the ladder.', e: 'Held the ladder.', r: 'Jupiter had different names for different jobs: Leucetius for light, Fulgur for lightning and Elicius for rain. Fruit belonged to Pomona.', s: 'Your booklet, section 3' },
    robigus: { t: 'The god of blight is delighted', x: 'Nobody ever invites Robigus anywhere. He is so pleased. He does the apples, the tree and the ladder. Everything is black now.', r: 'Robigus was the god of blight, so the idea was to keep him away. Fruit belonged to Pomona.', s: 'Your booklet, section 3' },
    whichwin: { win: 1, t: 'The queue has gone', x: 'Everyone has gone home with the right god. Rufus has sold you a horse.', r: 'The Romans believed that everything important was made to happen by the gods, and that each god had a different area.', s: 'Your booklet, section 3' },
    // 4 Say It Exactly
    turnips: { t: 'Jupiter doesn’t do turnips', x: 'You haven’t checked the list. You have got the king of the gods out of bed to talk about turnips.', r: 'The priests kept the Indigitamenta, lists of the gods, so that people could call the right one.', s: 'Your booklet, section 4' },
    raven: { t: 'A raven thinks you mean him', x: 'You say all the extra names, but you never said who you were talking to. A raven thinks you mean him. He has moved in.', r: 'A raven landed on a giant Gaul’s helmet and helped Valerius to beat him. Valerius didn’t know who had sent it, so he thanked the god, “whether it be a god or a goddess”.', s: 'Livy 7.26; your booklet, section 4' },
    soranus: { die: 1, t: 'You say the secret name', x: 'You panic and say every name you have ever heard. One of them is the secret name of Rome. Everyone goes very quiet. Somebody shuts the door.', e: 'Said the secret name of Rome.', r: 'Rome had a secret name that nobody was allowed to say. Valerius Soranus said it, and came to a bad end.', s: 'Pliny, Natural History 3.65; Plutarch, Roman Questions 61' },
    everyone: { t: 'They all turn round', x: 'You ask for something without saying who you are asking. Every god in the sky turns round. They all want to know what they get.', r: 'In a really important prayer the Romans named everyone, to be safe: Jupiter, Janus Quirinus, “and all the gods of heaven and earth and of the underworld”.', s: 'Livy 1.32; your booklet, section 4' },
    free: { t: 'Jupiter says thank you', x: 'You hand over the present before you have asked for anything. Jupiter says thank you very much and goes home.', r: 'A Roman prayer was a deal. In Cato’s prayer the farmer tells Mars exactly what he wants, and only then says “be increased by the sacrifice of this offering”.', s: 'Cato, On Agriculture; your booklet, section 4' },
    bolt: { die: 1, art: 'bolt', t: 'Jupiter throws something', x: 'That is three mistakes. Jupiter has been very polite about it. He reaches behind him for something bright.', e: 'Interrupted Jupiter. Briefly.', r: 'Lightning was a sign from Jupiter. When he sent it, he was called Jupiter Fulgur.', s: 'Your booklet, sections 3 and 6' },
    prayerwin: { win: 1, t: 'Word perfect', x: 'Jupiter listens to every word. There is nothing to complain about. It has ruined his evening.', r: 'Romans prayed like lawyers: list all the god’s names, then add “or by whatever other style you wish to be addressed”, in case you missed one.', s: 'Your booklet, section 4' },
    // 7 Difficult Politicians
    laugh: { die: 1, t: 'Caligula laughs too', x: 'You laugh. Caligula laughs too. He laughs for a long time. Then he stops. The horse didn’t laugh at all.', e: 'Laughed at a horse.', r: 'Caligula made himself a god and his horse one of his priests. The horse also had a marble stable and an ivory manger, and people said he was going to be made consul.', s: 'Cassius Dio 59.28; Suetonius, Caligula 55' },
    horseprayer: { t: 'The horse is thinking', x: 'The horse says nothing. Caligula says that he is thinking, and that everybody must wait. It has been two days.', r: 'Caligula made himself a god and his horse one of his priests. The horse also had a marble stable and an ivory manger, and people said he was going to be made consul.', s: 'Cassius Dio 59.28; Suetonius, Caligula 55' },
    saw: { die: 1, t: 'The statue starts to laugh', x: 'You climb up and start to saw. The statue bursts out laughing. The scaffolding falls down. You are the bit in the middle.', e: 'Tried to saw a god in half.', r: 'Caligula wanted famous statues of the gods to have his head. When his men went to move the Jupiter at Olympia, it laughed so loudly that the scaffolding fell and they ran away.', s: 'Suetonius, Caligula 22 and 57' },
    no: { die: 1, t: '“No”', x: '“No,” you say. It is a very short word. Now you are shorter too.', e: 'Said no. Shorter now.', r: 'Caligula wanted famous statues of the gods to have his head. When his men went to move the Jupiter at Olympia, it laughed so loudly that the scaffolding fell and they ran away.', s: 'Suetonius, Caligula 22 and 57' },
    clodius: { t: 'It’s Clodius in a dress', x: 'She is Clodius, the politician. The women scream, cover up the holy things and chase him down the street. Caesar divorces his wife. Everyone blames you.', r: 'Clodius dressed as a lute girl to get into the Good Goddess’s festival, which was for women only. His voice gave him away. Caesar divorced his wife over it.', s: 'Plutarch, Caesar 9–10' },
    rival: { die: 1, t: 'What a pity', x: '“So do I,” you say. Caesar smiles and says what a pity. You don’t notice anybody behind you. That was the mistake.', e: 'Applied for the same job as Caesar.', r: 'Caesar borrowed a fortune to win the job. On the morning of the vote he told his mother that he would come home as Pontifex Maximus or not at all. He won.', s: 'Plutarch, Caesar 7; Suetonius, Julius Caesar 13' },
    bag: { t: 'Everyone has a bag', x: 'You take the bag and run. When you get round the corner, everybody else in the street has a bag too.', r: 'Caesar borrowed a fortune to win the job. On the morning of the vote he told his mother that he would come home as Pontifex Maximus or not at all. He won.', s: 'Plutarch, Caesar 7; Suetonius, Julius Caesar 13' },
    sunny: { t: 'The vote goes ahead', x: 'The vote takes nine hours. Bibulus stares at you for all of them.', r: 'If anyone saw lightning, the day’s business stopped. Whenever Bibulus said he was going to watch the sky, he always saw some. Nobody else ever did.', s: 'Your booklet, section 6' },
    bigchicken: { die: 1, art: 'hens', t: 'It really is a big one', x: '“A chicken,” you say. “A huge one.” Everyone laughs. Then it gets dark.', e: 'Saw a very large chicken.', r: 'If anyone saw lightning, the day’s business stopped. Whenever Bibulus said he was going to watch the sky, he always saw some. Nobody else ever did.', s: 'Your booklet, section 6' },
    polwin: { win: 1, t: 'You are still alive', x: 'The gods are happy. The politicians are happy. The horse has sent you a card.', r: 'Roman priests were elected, and most of them were politicians who wanted the job to help their careers.', s: 'Your booklet, section 7' },
    // 8 Beans at Midnight
    look: { die: 1, art: 'ghost', t: 'You look', x: 'You have a very quick look. It is {ghost}. He is so pleased to see you. He has brought everyone.', e: 'Looked.', r: 'At the Lemuria you threw the beans without looking back. You could only look at the very end, when the ghosts had gone.', s: 'Ovid, Fasti 5.429–444' },
    eatbeans: { die: 1, art: 'ghost', t: 'You eat the beans', x: 'The ghosts were looking forward to those beans. Also, one of them was your great-grandfather.', e: 'Ate Great-Grandfather.', r: 'Some people believed that the souls of the dead were inside beans. Jupiter’s own priest wasn’t allowed to eat them.', s: 'Pliny, Natural History 18.118' },
    hide: { art: 'ghost', t: 'It’s a squash', x: 'You hide under the bed. That is where the ghosts were hiding. Everybody says sorry. You get back up.', r: 'The Lemures were the ghosts of people who had died before their time. In May they came back to haunt their own houses.', s: 'Your booklet, section 7' },
    starter: { die: 1, art: 'ghost', t: 'That was only the starter', x: 'You bang the gong. The ghosts have hardly started eating. They look at the beans. They look at you. You are bigger.', e: 'Didn’t bring enough beans.', r: 'Nine beans, and with each one you said “with these I ransom me and mine”. The ghosts ate them while your back was turned.', s: 'Your booklet, section 7; Ovid, Fasti 5.429–444' },
    more: { art: 'ghost', t: 'Nearly', x: 'You bang the gong. Nobody leaves. {ghost} coughs politely and holds out his plate.', r: 'Romans liked an exact number. Ovid tells you how many beans you need. So does your booklet, in section 7.', s: 'Your booklet, section 7; Ovid, Fasti 5.429–444' },
    seconds: { art: 'ghost', t: 'One bean too many', x: 'The ghosts think you are starting on second helpings. They sit back down. They send for their friends. You have to begin again.', r: 'Nine beans, and with each one you said “with these I ransom me and mine”. The ghosts ate them while your back was turned.', s: 'Your booklet, section 7; Ovid, Fasti 5.429–444' },
    quiet: { win: 1, art: 'ghost', t: 'They have gone', x: 'Nine beans and a bang on the gong. “Ghosts of my fathers, go!” They go. {ghost} says he will see you next year.', r: 'Ovid says you had to say it nine times. Then you could look round, because it had been done properly.', s: 'Ovid, Fasti 5.429–444' },
    // The final game: the Sibylline Books
    ammon: { rome: 1, art: 'ruin', t: 'The ram arrives', x: 'He sheds wool. There is wool everywhere. On Thursday the whole of Rome sneezes at the same moment, and all the walls fall down.', e: 'Sneezed to pieces.', r: 'In 293 BCE there was a plague, and the Books said to fetch Aesculapius, the god of healing, from Epidaurus in Greece. He came as a snake, and got off the ship at the island in the Tiber.', s: 'Livy 10.47 and the summary of Book 11' },
    isis: { rome: 1, art: 'ruin', t: 'It’s a cobra', x: 'The plague stops straight away. So does everybody else. The cobra is sorry. Nobody told it that it was here to help.', e: 'Cured by a cobra.', r: 'In 293 BCE there was a plague, and the Books said to fetch Aesculapius, the god of healing, from Epidaurus in Greece. He came as a snake, and got off the ship at the island in the Tiber.', s: 'Livy 10.47 and the summary of Book 11' },
    juno: { rome: 1, art: 'ruin', t: 'Juno is still cross', x: 'Juno has always liked Carthage better than Rome. She doesn’t want to leave, so she brings Carthage with her. It lands on top.', e: 'Squashed by Carthage.', r: 'With Hannibal in Italy, the Books said that he would lose if the Mother of the Gods was brought to Rome. The Romans sent to Asia and came home with a sacred stone. Hannibal lost.', s: 'Livy 29.10–11' },
    ceres: { rome: 1, art: 'ruin', t: 'Ceres looks for her daughter', x: 'Ceres has lost her daughter Proserpina, and she never stops looking. She picks Rome up to look underneath it. She doesn’t put it back.', e: 'Picked up and not put back.', r: 'With Hannibal in Italy, the Books said that he would lose if the Mother of the Gods was brought to Rome. The Romans sent to Asia and came home with a sacred stone. Hannibal lost.', s: 'Livy 29.10–11' },
    manes: { rome: 1, art: 'ruin', t: 'The dead come up', x: 'You have invited every Roman who ever died. They all come. There is nowhere to sit. By midnight they have voted to keep the city.', e: 'Outvoted by the dead.', r: 'In 399 BCE the Books said to give six gods a dinner party. Their couches were laid out for eight days. All over Rome people opened their front doors, fed strangers and made up with their enemies.', s: 'Livy 5.13' },
    lares: { rome: 1, art: 'ruin', t: 'The Lares get very fat', x: 'The little gods of the house have never eaten so well. By Friday no house in Rome can hold them. The houses do try.', e: 'Burst by fat little gods.', r: 'In 399 BCE the Books said to give six gods a dinner party. Their couches were laid out for eight days. All over Rome people opened their front doors, fed strangers and made up with their enemies.', s: 'Livy 5.13' },
    penates: { rome: 1, art: 'ruin', t: 'The Penates move out', x: 'The Penates watch over the larder, and you have just emptied it. They are very hurt. They pack their things and go. They take the roofs with them.', e: 'Unroofed by hurt feelings.', r: 'Two cows really were said to have climbed the stairs on to a roof in Rome, and stones fell from the sky. The Books said to hold a fast for the goddess Ceres, every five years.', s: 'Livy 36.37' },
    toast: { rome: 1, art: 'ruin', t: 'You make some toast', x: 'It is a year’s worth of bread, so it is quite a big fire. It smells wonderful. People as far away as Naples say so.', e: 'Toasted.', r: 'Two cows really were said to have climbed the stairs on to a roof in Rome, and stones fell from the sky. The Books said to hold a fast for the goddess Ceres, every five years.', s: 'Livy 36.37' },
    marsraces: { rome: 1, art: 'ruin', t: 'Mars joins in', x: 'Mars enjoys the races so much that he comes down to join in. He brings the war with him. He wins.', e: 'Came second to Mars.', r: 'A prophecy said that to drive out Hannibal the Romans should hold games for Apollo. The Books were checked, and the games went ahead. They were so popular that Rome kept them for ever. The Sibyl was Apollo’s own priestess.', s: 'Livy 25.12; your booklet, section 7' },
    neptune2: { rome: 1, art: 'ruin', t: 'Neptune joins in', x: 'Neptune is the god of horses. He is also the god of the sea, and he has brought it. The chariots do two laps. The ships do five.', e: 'Lost at sea. Thirty kilometres from the sea.', r: 'A prophecy said that to drive out Hannibal the Romans should hold games for Apollo. The Books were checked, and the games went ahead. They were so popular that Rome kept them for ever. The Sibyl was Apollo’s own priestess.', s: 'Livy 25.12; your booklet, section 7' },
    virtus: { rome: 1, art: 'ruin', t: 'Everyone is very brave now', x: 'Everyone in Rome becomes extremely brave. They run out to fight Hannibal with spoons. Nobody stays behind to shut the gate.', e: 'Forgot to shut the gate.', r: 'After Flaminius lost his army in 217 BCE, the Books told Rome to do a long list of things. One was to build a temple to Mens, the goddess of good sense.', s: 'Livy 22.9' },
    fortuna: { rome: 1, art: 'ruin', t: 'Fortune turns her wheel', x: 'Fortune is delighted. She gives her wheel a big turn. Rome was at the top of it.', e: 'Went round with the wheel.', r: 'After Flaminius lost his army in 217 BCE, the Books told Rome to do a long list of things. One was to build a temple to Mens, the goddess of good sense.', s: 'Livy 22.9' },
    lemuria: { rome: 1, art: 'ruin', t: 'You wake the ghosts', x: 'It is December. The ghosts aren’t due until May. They were asleep. They would like to talk to whoever woke them, and you haven’t got enough beans.', e: 'Woke the ghosts five months early.', r: 'In 217 BCE the Books were opened after a long list of terrible signs. That December there was a sacrifice and a public feast for Saturn, and Rome was told to keep the day as a holiday for ever. At the Saturnalia, masters waited on their slaves.', s: 'Livy 22.1; your booklet, section 7' },
    dolls: { rome: 1, art: 'ruin', t: 'The dolls have a meeting', x: 'You hang up a wooden doll for every free person in Rome. In the night, the dolls count themselves. There are more of them than you. They want the city.', e: 'Taken over by dolls.', r: 'In 217 BCE the Books were opened after a long list of terrible signs. That December there was a sacrifice and a public feast for Saturn, and Rome was told to keep the day as a holiday for ever. At the Saturnalia, masters waited on their slaves.', s: 'Livy 22.1; your booklet, section 7' },
    apples: { rome: 1, art: 'ruin', t: 'Pomona sends apples', x: 'The flowers fall off, but Pomona sends apples anyway. The first hundred thousand are lovely. Rome is somewhere underneath.', e: 'Lost under apples.', r: 'The Romans started the Floralia, the games for Flora, because the Sibyl’s Books said so. It was meant to help everything to flower well.', s: 'Pliny, Natural History 18.286; your booklet, section 7' },
    corn: { rome: 1, art: 'ruin', t: 'Ceres makes everything grow', x: 'The corn comes up through the roads. It comes up through the floors. It comes up through a senator. They find Rome again at harvest time, in a loaf.', e: 'Baked.', r: 'The Romans started the Floralia, the games for Flora, because the Sibyl’s Books said so. It was meant to help everything to flower well.', s: 'Pliny, Natural History 18.286; your booklet, section 7' },
    romewin: { win: 1, art: 'temple', t: 'Rome is saved', x: 'Everyone cheers. You shut the Books and hide them somewhere very safe. You have already forgotten where.', r: 'The Pontifex Maximus didn’t really read the Sibylline Books. They had their own special board of priests, who could only open them when the Senate said so.', s: 'Your booklet, section 7' },
    // 5 Perfect Sacrifice
    dog: { t: 'There is a dog', x: 'You are washing your hands when a dog walks in, sits by the altar and waits to be served. This is a sacrifice to Mars. No dogs.', r: 'Dogs were kept away from sacrifices to Hercules and Mars, so the first job was to check for intruders.', s: 'Your booklet, section 5' },
    mouse: { t: 'Squeak', x: 'You call for silence far too soon. In the silence, a mouse squeaks. You are sacked, then hired again, because nobody else wants to stand next to the bull.', r: 'When Minucius the dictator was choosing his deputy, a shrew-mouse squeaked. Both men lost their jobs.', s: 'Plutarch, Marcellus 5' },
    hat: { t: 'You can’t see a thing', x: 'You pull your toga over your head too early and walk about in the dark. You have carefully salted a senator.', r: 'Quintus Sulpicius lost his priesthood because his priest’s cap fell off in the middle of a sacrifice.', s: 'Plutarch, Marcellus 5' },
    thursday: { t: 'It is now Thursday', x: 'You leave out a word and have to start the prayer again. Then you leave out a different word. It was Monday when you began.', r: 'One Roman sacrifice was done thirty times, because something kept going wrong.', s: 'Plutarch, Coriolanus 25' },
    wash: { t: 'Someone has done your bull', x: 'You haven’t washed, so you are sent down to the river. When you come back, another priest has sacrificed your bull and is looking very pleased. You are given a new bull. He has heard about the last one.', r: 'A Sabine man brought a wonderful cow to Diana’s temple. The Roman priest told him to go and wash in the Tiber, and sacrificed the cow himself while he was gone.', s: 'Livy 1.45' },
    flute: { t: 'The flute player walks out', x: 'You didn’t wait for silence, so nobody can hear the flute. The flute player is insulted and leaves for lunch. You hum.', r: 'Rome’s flute players once went on strike and left town, so there was no music for the sacrifices. They were given wine until they passed out, then driven home in wagons.', s: 'Livy 9.30' },
    slip: { die: 1, t: 'You go down the temple steps', x: 'You turn to the right to pray, tread on your own toga and go down the temple steps. All of them. The flute player plays a little tune for each one.', e: 'Turned right. Went down.', r: 'The great general Camillus slipped as he turned to pray. People later said it was a sign that Rome would fall.', s: 'Livy 5.21; your booklet, section 5' },
    agone: { die: 1, bull: 1, t: 'The bull says yes', x: '“Agone?” you call. It means “Do I strike?” The bull thinks you are asking him. He thinks it over. He strikes.', e: 'Asked the bull if he was ready. He was.', r: 'The attendant asked “agone?” and waited for a yes before he used the hammer. The question was not for the bull.', s: 'Your booklet, section 5' },
    caligula: { die: 1, t: 'Caligula wants to help', x: 'You call for the knife before the hammer. Caligula says he will do the hammer. He lifts it, looks at the bull, looks at you, and gets a lovely idea.', e: 'Let Caligula help.', r: 'Caligula dressed up as a sacrifice attendant, raised the axe and killed one of the other attendants instead of the animal.', s: 'Suetonius, Caligula 32' },
    gore: { die: 1, bull: 1, t: 'The bull charges and gores you', x: 'That is three mistakes. The bull has been very patient, and now he isn’t. He charges. You leave Rome by air.', e: 'Gored. The bull is doing well.', r: 'A bull hit with the axe went mad, broke its rope, charged the emperor Galba’s chariot and splashed him with blood. He was dead within the year.', s: 'Suetonius, Galba 18' },
    done: { win: 1, t: 'A perfect sacrifice', x: 'The gods are pleased. The senator is pleased. The bull has no comment. Senator Porkius asks if there is any gravy.', r: 'The god got the insides. The priests, the man who paid and his friends usually ate the rest on the spot.', s: 'Your booklet, section 5' },
    // 6 Sacred Chickens
    sulk: { t: 'They look at the cake', x: 'The chickens look at the cake. They look at you. They look at the cake again. No.', r: 'It was a bad sign if the chickens would not come out and eat, or if they flapped their wings or flew away.', s: 'Your booklet, section 6' },
    honest: { t: 'You tell the truth', x: 'You tell General Ego that the gods say no. He goes to war anyway and loses by teatime. You told the truth, so the gods leave you alone. His brother arrives. He is also called General Ego, and he also wants a battle.', r: 'Flaminius was told that the chickens wouldn’t eat. He said it was silly to fight only when chickens were hungry, and marched off to face Hannibal. It was a disaster.', s: 'Cicero, On Divination 1.77' },
    bang: { t: 'Bang', x: 'One cake too many. A chicken explodes. The Senate votes that it was an omen, but can’t agree what of. A new cage of chickens is sent for.', r: 'The best sign was food dropping from their beaks. Cicero thought this was a cheat: hungry birds in a cage gobble, so of course they drop crumbs.', s: 'Cicero, On Divination 2.72–73' },
    drumstick: { die: 1, t: 'Bang', x: 'One cake too many. A chicken explodes. You are hit by the drumstick.', e: 'Hit by a drumstick at high speed.', r: 'The best sign was food dropping from their beaks. Cicero thought this was a cheat: hungry birds in a cage gobble, so of course they drop crumbs.', s: 'Cicero, On Divination 2.72–73' },
    woods: { t: 'They have gone', x: 'You open the cage. The chickens walk out, thank you for the cake and leave for the woods. You spend the afternoon calling “Here, sacred chickens”. New ones are sent for.', r: 'The chickens of Hostilius Mancinus flew out of their cage into the woods and were never found. He went on to lose his war.', s: 'Valerius Maximus 1.6.7' },
    starve: { die: 1, t: 'The chickens have been talking', x: 'You give them no food for three days, so that they will be nice and hungry. They are. You open the cage. They work as a team. You are the first priest ever defeated in battle by poultry.', e: 'Defeated in battle by poultry.', r: 'Cicero complained that the birds were kept shut in a cage and hungry, so of course they ate. He didn’t think that was a message from Jupiter.', s: 'Cicero, On Divination 2.73' },
    tiber: { die: 1, t: 'Chickens can’t swim', x: 'You throw the sacred chickens into the Tiber. They can’t swim. Jupiter noticed. The general’s whole fleet sinks by lunchtime, and you were standing on it.', e: 'Threw the chickens in. Followed them.', r: 'Claudius Pulcher’s chickens wouldn’t eat, so he threw them into the sea and said, “Let them drink, then.” He lost the battle.', s: 'Suetonius, Tiberius 2; your booklet, section 6' },
    lie: { die: 1, t: 'You say they ate beautifully', x: '“They loved it,” you say. The general is delighted. The chickens tell everyone. He gives you a special place in the battle, right at the front, with a good view of the spears.', e: 'Said the chickens ate. The chickens said otherwise.', r: 'A chicken keeper lied to the general Papirius. He was put in the front line and killed by a stray javelin before the battle began. Then the Romans won.', s: 'Livy 10.40–41' },
    eat: { die: 1, t: 'Delicious', x: 'You eat one. It is delicious, with a little salt. You look up to thank the gods. You are struck by lightning.', e: 'Ate a colleague. Struck by lightning.', r: 'Lightning was a sign from Jupiter, and any place it struck became holy. The chickens were for asking the gods questions. They were not for lunch.', s: 'Your booklet, section 6' },
    lost: { die: 1, t: 'It wasn’t much of a sign', x: 'The general marches off on the strength of a few crumbs. He loses the battle and his favourite horse. He comes back to talk to you about the crumbs. He brings a spear.', e: 'Said it looked promising.', r: 'Generals took chickens to war because wild birds were hard to find when you needed one. The messier the chickens ate, the better the sign.', s: 'Your booklet, section 6; Cicero, On Divination 2.72' },
    won: { win: 1, t: 'The general wins', x: 'Crumbs everywhere. It is the best sign anyone has ever seen. General Ego wins the battle and makes a speech thanking himself.', r: 'Crumbs falling from the chickens’ beaks were the best sign of all. It had its own name: tripudium solistimum.', s: 'Cicero, On Divination 2.72' }
  };

  const JOBS = [
    { id: 'rock', kind: 'pick', name: 'Sacred, Profane or Just a Rock?', boss: 'Your father', says: 'Any fool can tell a god from a rock. Prove it.', art: 'rock', win: 'rockwin',
      how: 'Sacred things belong to the gods. Profane things are ordinary. Which is this?', fixed: true,
      // each round: the question; what is said when it is right; then the answers, as [words, outcome], with null = right
      rounds: [
        ['A headstone. Somebody has left flowers on it.', 'Right. It was only a rock until somebody carved a name on it.', ['Sacred', null], ['Profane', 'grave'], ['Just a rock', 'grave']],
        ['A rock in a field. It is a bit muddy.', 'Right. A rock is ordinary, so it is profane and it is just a rock.', ['Sacred', 'rockgod'], ['Profane', null], ['Just a rock', null]],
        ['A big stone, standing exactly where two farms meet.', 'Right. It marks the boundary, and it belongs to Jupiter. You walk round it.', ['Sacred', null], ['Profane', 'boundary'], ['Just a rock', 'boundary']],
        ['A goose in Juno’s temple. You are quite hungry.', 'Right. It is Juno’s goose. It gives you a very superior look.', ['Sacred', null], ['Profane', 'goose'], ['Just a rock', 'gooserock']],
        ['Your lunch. Bread, cheese and an onion.', 'Right. It is just lunch. You eat it.', ['Sacred', 'lunch'], ['Profane', null], ['Just a rock', 'lunchrock']],
        ['A black stone from Asia. The best man in Rome has come to meet its ship.', 'Right. It is the Mother of the Gods. She had a good trip, thank you.', ['Sacred', null], ['Profane', 'mother'], ['Just a rock', 'mother']]
      ] },
    { id: 'gods', kind: 'pick', name: 'There’s a God for That', boss: 'Farmer Grumio', says: 'Everything has gone wrong. Somebody up there must be in charge of it.', art: 'temple', win: 'godswin',
      how: 'Two of these gods are made up. Click the real one.',
      rounds: [
        ['The sewer is blocked.', 'Yes, Cloacina, goddess of the sewer. She is pleased somebody asked.', ['Cloacina', null], ['Pongia', 'sewer'], ['Drainella', 'sewer']],
        ['The field needs more manure.', 'Yes, Stercutius, god of manure. He arrives quickly. You can tell.', ['Stercutius', null], ['Poopiter', 'poopiter'], ['Dungus Maximus', 'dung']],
        ['The door is squeaking.', 'Yes, Cardea, goddess of hinges. The door itself is somebody else’s job.', ['Cardea', null], ['Squeakus', 'hinge'], ['Hingella', 'hinge']],
        ['There is mould on the crops.', 'Yes, Robigus, god of blight. You ask him, very nicely, to go somewhere else.', ['Robigus', null], ['Fungus Magnus', 'mould'], ['Mouldilocks', 'mould']],
        ['The baby won’t stop crying.', 'Yes, Vaticanus, god of babies’ crying. He says it is a lovely loud one.', ['Vaticanus', null], ['Nappius', 'baby'], ['Wailerus', 'baby']]
      ] },
    { id: 'which', kind: 'pick', name: 'Which God?', boss: 'The queue', says: 'We need a god. Any god. No, not that one.', art: 'roman', win: 'whichwin',
      how: 'Send each Roman to the right god.',
      rounds: [
        ['Rufus sold a blind horse as “a very careful walker”. He wants to be forgiven, so that he can do it again.', 'Mercury, god of business. He laughs. He once stole a whole herd of cows.', ['Mercury', null], ['Ceres', 'walker'], ['Mars', 'walker']],
        ['Claudia is having a baby. Now. In the queue.', 'Juno Lucina. It’s a girl. Everyone in the queue claps and moves up one.', ['Juno Lucina', null], ['Vulcan', 'vulcan'], ['Neptune', 'neptune']],
        ['Marcus only wants a drink of water. He has asked the wrong god four times.', 'The Nymphs, who look after springs. Marcus cries with happiness, and drinks that too.', ['The Nymphs', null], ['Bacchus', 'bacchus'], ['Vesta', 'vesta']],
        ['Livia has a fever. Her doctor has a saw.', 'Apollo, god of healing. The doctor puts the saw away. He looks disappointed.', ['Apollo', null], ['Mars', 'marsdoc'], ['Pomona', 'pomona']],
        ['Gaius wants bigger apples than his brother.', 'Pomona, goddess of fruit. His brother is already in the queue, two places back.', ['Pomona', null], ['Jupiter Fulgur', 'fulgur'], ['Robigus', 'robigus']]
      ] },
    { id: 'prayer', kind: 'order', name: 'Say It Exactly', boss: 'Jupiter', says: 'I’m listening. Get it right.', art: 'jupiter', win: 'prayerwin',
      how: 'Click the parts of the prayer in the right order. Annoy Jupiter three times and he throws something.',
      look: ['Jupiter raises an eyebrow.', 'Jupiter is frowning. One more mistake and he throws something.'],
      steps: [
        ['Find the right god in the priests’ list', 'It is a very long list. You start at the top.'],
        ['“Father Jupiter…”', 'You call him by name. He looks up.'],
        ['“…also called Fulgur, and Leucetius, and Elicius…”', 'You list his other names. He counts them on his fingers.'],
        ['“…or whatever else you like to be called…”', 'That covers everything. He can’t find anything wrong with it. He has tried.'],
        ['“…please be kind to me, my house and my family…”', 'You ask for what you want. He is almost smiling.'],
        ['“…and be increased by this offering.”', '']
      ],
      wrong: k => [[], ['turnips'], ['raven'], ['soranus'], ['everyone'], ['free']][k], third: 'bolt', help: ['4', 'section 4, Prayer'] },
    { id: 'sacrifice', kind: 'order', name: 'Perfect Sacrifice', boss: 'Senator Porkius', says: 'I promised Mars a bull, and I promised my guests beef. Do hurry up.', art: 'bull',
      look: ['The bull gives you a look.', 'The bull is glaring at you. One more mistake and he charges.'],
      how: 'Click the steps in the right order. Upset the bull three times and he charges.', win: 'done',
      steps: [
        ['Check for intruders', 'You remove one dog and a man selling sausages.'],
        ['Wash your hands and shout “Procul, o procul, este profani!”', 'You tell everyone with unclean hands to go away. Half the crowd leaves.'],
        ['Order silence, except for the flute', 'Silence. The flute player knows one song. Here it comes again.'],
        ['Cover your head and sprinkle flour and salt on the bull', 'Flour and salt between the horns. The bull notices that he is being seasoned.'],
        ['Draw the knife from head to tail, then say the prayer', 'You get every word right. Even Jupiter is surprised.'],
        ['“Agone?” The popa swings his hammer', '“Do I strike?” “Yes.” Bonk.'],
        ['The knife man does his job', '']
      ],
      // what can go wrong when step number k is clicked too early (now = the step it should have been)
      wrong: (k, now) => [[], ['dog'], ['mouse'], ['hat'], ['thursday', 'slip'], ['agone'], ['caligula']][k]
        .concat(k > 1 && now === 1 ? ['wash'] : [], k > 2 && now === 2 ? ['flute'] : []),
      third: 'gore', help: ['5', 'section 5, Part 2: the sacrifice process'] },
    { id: 'chickens', kind: 'stopgo', name: 'Sacred Chickens', boss: 'General Ego', says: 'I want a battle before lunch. Get those chickens to say yes.',
      how: 'Crumbs are a good sign. Feed the chickens until the sign is good enough, but don’t overdo it.', win: 'won',
      go: 'Throw in some cake', stop: 'Stop and tell the general to attack', none: 'Tell the general they haven’t eaten',
      signs: ['No sign yet', 'Poor: one crumb', 'Fair: some crumbs', 'Good: lots of crumbs', 'Perfect: crumbs everywhere'],
      wins: [0, .3, .6, .85, 1], burst: [0, .05, .15, .35, 1],
      ate: ['', 'One chicken eats a bit. It drops a crumb, on purpose.', 'They are eating now. The general does a small dance.', 'They are eating like senators.', 'You can’t see the floor. One of the chickens has undone its belt.'],
      other: [['starve', 'Starve them for three days first'], ['tiber', 'Throw them in the Tiber'], ['lie', 'Just say they ate'], ['eat', 'Eat one yourself']] },
    { id: 'politicians', kind: 'pick', name: 'Difficult Politicians', boss: 'Your father', says: 'Never say no to an emperor. Be careful with yes, too.', art: 'horse', win: 'polwin',
      how: 'Keep the gods happy and the politicians calm. What do you do?',
      rounds: [
        ['Caligula says his horse is a priest now. The horse is standing next to you. He is wearing the hat.', 'You bow. The horse nods. He is better at this than most of the other priests.', ['Bow to the horse', null], ['Laugh', 'laugh'], ['Ask the horse to say a prayer', 'horseprayer']],
        ['Caligula wants his own head on Jupiter’s statue. He has brought a saw.', '“It laughed?” Caligula goes pale and takes his saw home.', ['Say the statue just laughed', null], ['Start sawing', 'saw'], ['Say no', 'no']],
        ['A lady arrives for a festival that is for women only. She has a lute and a very deep voice.', 'She sings like a bull. It is Clodius, the politician, in a dress. Out he goes.', ['Ask her to sing', null], ['Let her in', 'clodius'], ['Carry her lute for her', 'clodius']],
        ['Julius Caesar wants to be Pontifex Maximus. He has brought a very heavy bag.', 'Caesar gets the job. You say well done. You can wait. You have more brothers than he does.', ['Let him go first', null], ['Say that you want the job too', 'rival'], ['Take the bag and run', 'bag']],
        ['Consul Bibulus doesn’t want anyone to vote today. He asks what you can see in the sky.', 'Everyone has to go home. It is a beautiful sunny day.', ['Lightning! Lots of it!', null], ['Nothing. It’s sunny.', 'sunny'], ['A huge chicken', 'bigchicken']]
      ] },
    { id: 'beans', kind: 'count', name: 'Beans at Midnight', boss: '{ghost}’s ghost', says: 'It’s only me. Turn round so I can see you.', art: 'ghost', win: 'quiet',
      how: 'Spit out black beans until the ghosts have had enough, then bang the gong. Don’t look behind you.',
      right: 9, near: 5, few: 'starter', almost: 'more', over: 'seconds', go: 'Spit out a bean', stop: 'Bang the gong',
      told: ['', '“With these I ransom me and mine.” Something behind you goes crunch.', 'Crunch. Somebody says they need salt.', 'A cold hand pats you on the shoulder. It is being friendly.', '“You’ve got something on your back,” says {ghost}.', '“Look, a chicken,” says {ghost}. You don’t look.', '“I left you some money,” says {ghost}. “It’s just behind you.”', 'Something is breathing on your neck. It smells of beans.', '“Your toga is tucked in at the back,” says {ghost}.', 'Crunch. It has gone very quiet.'],
      other: [['look', 'Have a quick look behind you'], ['eatbeans', 'Eat the beans yourself'], ['hide', 'Hide under the bed']] },
    { id: 'books', kind: 'pick', final: true, name: 'Open the Sibylline Books', boss: 'The Senate', says: 'It’s an emergency. Open the Books. Quickly, please.', art: 'books', win: 'romewin',
      how: 'Read what the Books say and work out what they mean. If you get it wrong, Rome is destroyed.', take: 5,   // five at random each time
      // All three answers are things Romans might do. The clue is in the Books' words, for a reader who knows the unit. The jokes come after.
      rounds: [
        // healing > Aesculapius
        ['A plague is killing people in the city and the country. The Books say: “Send across the sea for the one who sheds his coat.”', 'Aesculapius, god of healing, comes as a snake. Everyone feels better, but nobody will sit next to him.', ['Fetch the snake of Aesculapius from Greece', null], ['Fetch the ram of Ammon from Libya', 'ammon'], ['Fetch the cobra of Isis from Egypt', 'isis']],
        // “of them all” > the Mother of the Gods (game 1)
        ['Hannibal has been in Italy for thirteen years. The Books say: “The Mother of them all is far from here. Bring her to Rome.”', 'She is the Mother of the Gods, and she is a rock. You have learned not to say that to her face.', ['Fetch the black stone from Asia', null], ['Fetch the statue of Juno from Carthage', 'juno'], ['Fetch the statue of Ceres from Sicily', 'ceres']],
        // “above” > not the dead in their tombs, or the Lares at home
        ['After a terrible winter, people and animals are dying. The Books say: “Spread a feast for those above.”', 'Six gods come to dinner and stay for eight days. Nobody dares to ask when they are leaving.', ['Lay a feast for Apollo and five other gods', null], ['Lay a feast at the tombs for the Manes', 'manes'], ['Lay a feast in every house for the Lares', 'lares']],
        // “her who fills them” > Ceres, growth (the Penates are more than one; Vesta is the hearth)
        ['Two cows have climbed the stairs on to a roof, and it is raining stones. The Books say: “Empty the tables, for her who fills them.”', 'Everyone goes without lunch for Ceres. The stones stop. The cows want to know how to get down.', ['Hold a day without food for Ceres', null], ['Clear out the larders for the Penates', 'penates'], ['Burn a year’s bread for Vesta', 'toast']],
        // the Sibyl speaks for Apollo
        ['Hannibal has beaten us again. The Books say: “Let them race, for the one whose words these are.”', 'You hold games for Apollo, because the Sibyl is his priestess. Everyone has a lovely time. Hannibal wasn’t invited.', ['Hold games for Apollo', null], ['Hold games for Mars', 'marsraces'], ['Hold games for Neptune', 'neptune2']],
        // he ignored the signs: not a lack of courage
        ['General Flaminius laughed at the sacred chickens, marched straight at Hannibal and lost his whole army. The Books say: “Build a house for what he did not take with him.”', 'It is a temple to good sense. The generals all say it is a lovely idea, for the other generals.', ['Build a temple to Mens, goddess of good sense', null], ['Build a temple to Virtus, god of courage', 'virtus'], ['Build a temple to Fortuna, goddess of luck', 'fortuna']],
        // upside down > masters serve slaves
        ['Shields are sweating blood and there are two moons in the sky. The Books say: “For one day, turn every house upside down.”', 'It is the Saturnalia, so the masters serve the slaves. Your slave sends the soup back twice.', ['Tell everyone to keep the Saturnalia', null], ['Tell everyone to keep the Lemuria', 'lemuria'], ['Tell everyone to keep the Compitalia', 'dolls']],
        // flowers come before fruit and corn
        ['Nothing is growing well, and everyone is worried about the harvest. The Books say: “Please the one who comes first.”', 'Flowers come before the fruit and before the corn, so it is Flora. Rome smells nice for the first time ever.', ['Hold games for Flora', null], ['Hold games for Pomona', 'apples'], ['Hold games for Ceres', 'corn']]
      ] }
  ];
  const LAST = JOBS.length - 1;   // the final game: after winning the one before it, he is elected


  // The father's name: change it here only. FAMILY goes after each brother's name.
  const FATHER = 'Lucius Calamitus Maximus', FAMILY = 'Calamitus';
  // Nic's own words (22 Dec 2026)
  const OPENING = [`Your paterfamilias, ${FATHER}, has seen the family achieve every honour in Roman politics, except one… <b>Pontifex Maximus</b>.`,
    'You are charged with becoming the next Pontifex Maximus.', 'Fail and die.', 'It’s okay… you have siblings to carry on the family name.'];
  const NAMES = ['Primus', 'Secundus', 'Tertius', 'Quartus', 'Quintus', 'Sextus', 'Septimus', 'Octavus', 'Nonus', 'Decimus', 'Undecimus', 'Duodecimus'];
  const MEANS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
  const name = i => NAMES[i] || 'Cousin ' + (i + 1);
  const full = i => name(i) + (NAMES[i] ? ' ' + FAMILY : '');
  const NEXT = ['He has your job, your bedroom and your sandals.', 'He says he always knew this would happen.', 'He was at the funeral when they told him.', 'He has asked if there is any other work.', 'Your father says to be more careful with this one.', 'He has already written his will.'];
  const REBUILT = ['Rome is rebuilt. It takes more than a day, so please be careful.', 'Rome is rebuilt again. The builders would like a word with you.', 'Rome is rebuilt. They have used cheaper bricks this time.', 'Rome is rebuilt. The builders have moved in with you, to save time.'];
  const heir = i => `Your brother <b>${full(i)}</b>${MEANS[i] ? ` (“${MEANS[i]}”)` : ''} takes over. ${i === 12 ? 'You have run out of brothers. Cousins, then.' : NEXT[(i - 1) % NEXT.length]}`.replace('Your brother <b>Cousin', 'Your <b>cousin');
  // The last line, by number of deaths
  const ENDS = [[0, 'Nobody died at all. Your father has nothing to be sad about and doesn’t know what to do.'], [3, 'It hardly cost any sons at all. Your father calls it a bargain.'], [7, 'Your father is very proud. He has had to learn your name.'], [13, 'Your father is proud of all of you. Mostly he is proud in the direction of the tomb.'], [Infinity, 'There was nobody left to argue. The family tomb now has its own family tomb.']];
  const end = n => ENDS.find(r => n <= r[0])[1];

  (window.GAMES = window.GAMES || {})['y11-rr'] = { live: () => { const s = load(), r = s.v === 2 && s.run;
    return [{ k: 'Siblings lost', v: r ? r.dead.length : 0 }, { k: 'Rome destroyed', v: times(r ? r.fallen.length : 0) }]
      .concat(s.v === 2 && s.best ? [{ k: 'Best finish', v: score(s.best) }] : []); } };
  const score = b => deaths(b.d) + ', Rome destroyed ' + times(b.r);
  const FATAL = Object.values(OUT).filter(o => o.die).length, RUINS = Object.values(OUT).filter(o => o.rome).length;
  const times = n => n === 0 ? 'never' : n === 1 ? 'once' : n === 2 ? 'twice' : n + ' times';
  const found = (s, k) => (s.found || []).filter(x => OUT[x] && OUT[x][k]).length;
  if (me && me.hasAttribute('data-live')) return;   // on the year page: only the lines on the game button

  document.head.insertAdjacentHTML('beforeend', `<style>
  .px-wrap{max-width:860px;margin:0 auto;padding:16px max(4vw,16px) 50px}.px-wrap h1{font-size:clamp(32px,4.5vw,46px);margin-bottom:8px}
  .px-bar{display:flex;flex-wrap:wrap;gap:6px 22px;background:#140e0b;color:#f3ecdc;border-radius:14px 14px 0 0;padding:11px 20px;font-size:17px}.px-bar b{color:#e08a4c}
  .px-card{background:#fffaf2;border:2px solid #d9c9b0;border-radius:14px;padding:16px 20px;margin:0 0 16px}.px-bar+.px-card{border-radius:0 0 14px 14px;border-top:0}
  .px-card h2{font:30px/1.15 Georgia,serif;margin:0 0 6px;outline:0}.px-card p{margin:0 0 10px}
  .px-top{display:flex;gap:18px;align-items:center}.px-top>div{flex:1}.px-top svg{flex:none;width:210px;height:auto}
  .px-how{font-weight:700}.px-quip{background:#f8efe0;border-left:5px solid #cf7a3c;padding:8px 12px;border-radius:6px}
  .px-btns{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:10px}
  .px-btns button{font:700 17px/1.3 Arial,sans-serif;text-align:left;padding:12px 14px;min-height:52px;border-radius:12px;border:2px solid #140e0b;background:#fff;color:#140e0b;cursor:pointer}
  .px-moved .px-btns button:hover{background:#f3ecdc;border-color:#cf7a3c}.px-btns button.big{background:#cf7a3c;text-align:center;font-size:19px}.px-moved .px-btns button.big:hover{background:#e08a4c}
  .px-go{display:inline-block;font:700 20px Arial,sans-serif;background:#cf7a3c;color:#140e0b;border:0;border-radius:999px;padding:13px 30px;cursor:pointer;margin-top:4px}.px-go:hover{background:#e08a4c}.px-go.alt{background:#fff;border:2px solid #140e0b;font-size:17px;padding:12px 22px}.px-go.alt:hover{background:#f3ecdc}
  .px-wrap button:focus-visible{outline:3px solid #140e0b;outline-offset:2px}
  .px-done{margin:0 0 12px;padding-left:26px;font-size:16px;color:#5a4636}
  .px-real{background:#f3ecdc;border-radius:10px;padding:10px 14px;font-size:17px}.px-real small{display:block;color:#5a4636;font-size:14px;margin-top:2px}
  .px-meter{display:flex;gap:6px;margin:0 0 10px;align-items:center}.px-meter i{width:34px;height:12px;border-radius:6px;background:#e3d6c2}.px-meter i.on{background:#cf7a3c}
  .px-sub{font-size:16px;color:#5a4636;margin:14px 0 6px!important}
  .px-tomb{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;padding:0;margin:8px 0 0;list-style:none}
  .px-tomb li{background:#d8d2c6;border:2px solid #a59c8c;border-radius:70px 70px 6px 6px;padding:22px 12px 12px;text-align:center;font-size:15px;line-height:1.3}.px-tomb b{display:block;font:20px Georgia,serif;letter-spacing:1px;text-transform:uppercase;margin-bottom:4px;font-size:16px}
  .px-open p{font:22px/1.45 Georgia,serif}.px-btns.three{grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}.px-ask{font:24px/1.35 Georgia,serif}.px-ask small{display:block;font:14px Arial,sans-serif;color:#5a4636}.px-meter u{width:16px;height:11px;border-radius:50%;background:#140e0b}.px-meter{flex-wrap:wrap}.px-ruins{margin:0;padding-left:28px}.px-small{font-size:15px;color:#5a4636}.px-link{background:none;border:0;padding:0;font:15px Arial,sans-serif;color:#8a3d18;text-decoration:underline;cursor:pointer}
  @media(prefers-reduced-motion:no-preference){.px-out svg{animation:pxs .45s}@keyframes pxs{25%{transform:translateX(-9px) rotate(-3deg)}60%{transform:translateX(9px) rotate(3deg)}}}
  @media(max-width:600px){.px-top{flex-direction:column-reverse;align-items:stretch;gap:6px}.px-top svg{width:150px;align-self:center}}
  </style>`);

  // ---------- pictures (own drawings)
  const svg = (label, b) => `<svg viewBox="0 0 220 170" role="img" aria-label="${label}"><g stroke="#140e0b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`;
  const legs = '<path fill="#d9a77c" d="M150 60v-34m24 34V22"/><path fill="#8a4a1c" d="M142 26h16v-9h-8zM166 22h16v-9h-8z"/>';
  const BULL = (m, extra = '') => svg(['A calm bull', 'A bull giving you a look', 'A very cross bull', 'The bull has charged'][m], `
    <path fill="#8a4a1c" d="M66 72Q48 74 34 58Q30 42 38 30Q46 52 72 54M154 72Q172 74 186 58Q190 42 182 30Q174 52 148 54" style="fill:#f3ecdc"/>
    <path fill="#7a4426" d="M62 74L36 86Q46 100 66 94M158 74L184 86Q174 100 154 94"/>
    <path fill="#8a4f2d" d="M66 58Q110 34 154 58Q160 96 144 120Q134 148 110 150Q86 148 76 120Q60 96 66 58Z"/>
    <path fill="#5f331b" d="M92 48Q110 62 128 48Q120 34 110 40Q98 34 92 48Z"/>
    <ellipse cx="110" cy="130" rx="32" ry="20" fill="#e3b795"/><ellipse cx="99" cy="129" rx="4" ry="5" fill="#140e0b"/><ellipse cx="121" cy="129" rx="4" ry="5" fill="#140e0b"/>
    <circle cx="90" cy="86" r="10" fill="${m > 1 ? '#f2b5a0' : '#fff'}"/><circle cx="130" cy="86" r="10" fill="${m > 1 ? '#f2b5a0' : '#fff'}"/><circle cx="${m ? 92 : 90}" cy="88" r="3.5" fill="#140e0b"/><circle cx="${m ? 128 : 130}" cy="88" r="3.5" fill="#140e0b"/>
    ${m === 0 ? '<path fill="none" d="M80 72q10-5 18 0M122 72q8-5 18 0M100 143q10 5 20 0"/>' : m === 1 ? '<path fill="none" stroke-width="5" d="M78 72h22M120 72h22"/><path fill="none" d="M100 144h20"/>' : '<path fill="none" stroke-width="6" d="M76 68l26 12M144 68l-26 12"/><path fill="none" d="M100 146q10-7 20 0M66 128q-14-6-22 2q-8 6-14-2M154 128q14-6 22 2q8 6 14-2"/>'}${extra}`);
  const GORED = () => BULL(3, legs.replace('d="M150', 'transform="translate(-4 4)" d="M150') + '<path fill="#fffaf2" d="M136 62q26-14 48 0l-4 16q-20 8-40 0z"/>');
  const HEN = (x, y, fat, cross) => `<g transform="translate(${x} ${y})"><path fill="#fffaf2" d="M${-14 - fat} 0Q${-20 - fat} -22 -8 -20Q-4 -40 8 -40Q20 -40 18 -22Q${26 + fat} ${6 + fat / 2} 6 ${14 + fat / 2}Q${-14 - fat} ${14 + fat / 2} ${-14 - fat} 0Z"/><path fill="#c0392b" d="M2 -40q0-9 5-6q4-7 7 0q6-1 3 8z"/><path fill="#e0a030" d="M18 -31l11 4l-11 4z"/><circle cx="11" cy="-31" r="2" fill="#140e0b"/>${cross ? '<path d="M5 -38l9 4" fill="none"/>' : ''}<path fill="none" d="M0 ${14 + fat / 2}v9m9-9v9"/></g>`;
  const HENS = (n, cross) => svg(cross ? 'Three furious chickens' : 'Three sacred chickens in a cage', (cross ? '<g transform="translate(-22 -26) scale(1.22)">' : '') + HEN(52, 112, n * 2, cross) + HEN(108, 106, n * 3, cross) + HEN(164, 112, n * 2, cross) + (cross ? '</g>' : '')
    + (cross ? '' : '<path fill="none" stroke="#7a6a5a" d="M14 150V52Q110 8 206 52V150ZM46 150V41M78 150V33M142 150V33M174 150V41"/>')
    + Array.from({ length: n * 5 }, (_, i) => `<circle cx="${24 + (i * 47) % 172}" cy="${155 + (i * 7) % 11}" r="2.5" fill="#cf7a3c" stroke-width="1"/>`).join(''));
  const SPLAT = lab => svg(lab, '<path fill="#cf7a3c" d="M110 14l16 32 32-20-8 36 42 0-32 24 28 26-40-2 2 36-28-24-24 32-10-36-38 14 16-36-40-6 34-22-24-30 40 6z"/><path fill="#fffaf2" d="M92 78q18-30 34 0t-34 0zM62 40q-10-10 2-18M160 128q14 4 12 20M54 120q-14 2-14 16"/>');
  const RIP = lab => svg(lab, '<path fill="#d8d2c6" d="M66 152V66Q66 24 110 24T154 66V152Z"/><path fill="none" d="M46 152H174M84 74h52M90 92h40"/><path fill="none" stroke="#5f8a3a" d="M56 152q-2-14-10-18m10 18q2-12 10-16M164 152q-2-14-8-18m8 18q2-12 10-16"/>');
  const JUP = m => svg(['Jupiter, listening', 'Jupiter, raising an eyebrow', 'Jupiter, frowning'][m], `
    <path fill="#f3ecdc" d="M62 70Q50 20 110 16Q170 20 158 70Q176 110 146 138Q128 162 110 154Q92 162 74 138Q44 110 62 70Z"/><path fill="#d9a77c" d="M74 62Q110 44 146 62V92Q146 112 110 114Q74 112 74 92Z"/>
    <path fill="#e0a030" d="M64 52Q110 20 156 52L150 40 140 44 136 28 122 34 110 20 98 34 84 28 80 44 70 40Z"/><circle cx="94" cy="80" r="6" fill="#fff"/><circle cx="126" cy="80" r="6" fill="#fff"/><circle cx="94" cy="80" r="2" fill="#140e0b"/><circle cx="126" cy="80" r="2" fill="#140e0b"/>
    <path fill="none" stroke-width="5" d="${['M84 68h20M116 68h20', 'M84 68h20M116 58q10-6 20 2', 'M82 62l22 10M138 62l-22 10'][m]}"/><path fill="#fffaf2" d="M80 104Q94 94 110 104Q126 94 140 104Q126 116 110 110Q94 116 80 104Z"/><path fill="none" d="${m > 1 ? 'M102 124q8-6 16 0' : 'M102 122h16'}"/>`);
  const BOLT = () => svg('A bolt of lightning', '<path fill="#d9d2c4" d="M46 62Q20 60 30 38Q40 20 64 28Q80 4 112 16Q146 4 156 30Q190 26 190 48Q188 64 166 62Z"/><path fill="#e0a030" d="M116 62L82 108H106L92 156L144 94H118L140 62Z"/>');
  const GHOST = () => svg('A ghost holding a plate', '<path fill="#fffaf2" d="M66 150V70Q66 18 110 18T154 70V150L139 136 125 150 110 136 95 150 81 136Z"/><circle cx="96" cy="66" r="6" fill="#140e0b"/><circle cx="126" cy="66" r="6" fill="#140e0b"/><ellipse cx="111" cy="88" rx="8" ry="11" fill="#140e0b"/><path fill="#cf7a3c" d="M134 112H196Q190 128 165 128Q140 128 134 112Z"/><circle cx="156" cy="106" r="4" fill="#140e0b"/><circle cx="170" cy="105" r="4" fill="#140e0b"/>');
  const ART = {
    ruin: () => svg('Rome, destroyed', '<path fill="#d9d2c4" d="M20 70Q10 42 40 40Q50 14 82 26Q110 6 132 28Q166 16 172 44Q204 46 194 72Z"/><path fill="#fffaf2" d="M34 146V96H52V146ZM88 146V110L100 104 106 112V146ZM150 146V88H168V146Z"/><path fill="#f3ecdc" d="M28 96L58 88 60 96ZM112 146L176 124 182 138 160 146ZM56 146L70 128 84 146Z"/><path fill="#cf7a3c" d="M12 146H208V158H12Z"/><path fill="none" d="M72 84q-6-8 2-14M128 88q-6-8 2-14"/>'),
    books: () => svg('The Sibylline Books, smoking slightly', '<path fill="#8a4f2d" d="M30 128H190V150H30Z"/><path fill="#cf7a3c" d="M42 104H182V128H42Z"/><path fill="#fffaf2" d="M110 100Q80 84 40 96V48Q80 38 110 54Q140 38 180 48V96Q140 84 110 100Z"/><path fill="none" d="M110 54V100M54 62q22-6 42 2M54 76q22-6 42 2M124 64q20-8 42-2M124 78q20-8 42-2M150 34q-8-8 0-14t0-14M168 34q-8-8 0-14"/>'),
    bull: m => BULL(m), jupiter: m => JUP(m), hens: () => HENS(0, true), bolt: BOLT, ghost: GHOST,
    rock: () => svg('A rock. Or is it?', '<path fill="#b9b0a0" d="M36 146Q28 96 72 70Q112 40 156 74Q196 104 184 146Z"/><path fill="none" d="M72 70q10 22-6 40M156 74q-12 16 2 34M30 146H192"/><path fill="none" stroke="#cf7a3c" stroke-width="7" d="M94 94q2-18 18-17t14 16q-2 10-14 16v10M112 132v1"/>'),
    temple: () => svg('A temple', '<path fill="#fffaf2" d="M30 62L110 18L190 62ZM36 62H184V76H36Z"/><path fill="#f3ecdc" d="M46 76H62V138H46ZM82 76H98V138H82ZM122 76H138V138H122ZM158 76H174V138H158Z"/><path fill="#cf7a3c" d="M30 138H190V152H30Z"/><circle cx="110" cy="48" r="7" fill="#cf7a3c"/>'),
    roman: () => svg('A worried Roman', '<path fill="#fffaf2" d="M44 160Q46 112 110 112T176 160Z"/><path fill="#cf7a3c" d="M84 114Q128 128 150 160H128Q114 134 76 118Z"/><circle cx="110" cy="70" r="42" fill="#d9a77c"/><path fill="#5f331b" d="M68 62Q70 22 110 22T152 62Q140 44 128 50Q118 40 108 50Q96 40 88 52Q78 46 68 62Z"/><circle cx="95" cy="72" r="6" fill="#fff"/><circle cx="125" cy="72" r="6" fill="#fff"/><circle cx="97" cy="73" r="2" fill="#140e0b"/><circle cx="127" cy="73" r="2" fill="#140e0b"/><path fill="none" d="M86 60l14-5M134 60l-14-5M98 95q12-9 24 0M110 76v8"/>'),
    horse: () => svg('A horse in a priest’s hat', '<path fill="#8a4f2d" d="M70 160Q64 104 92 76L88 48L106 60Q132 62 144 92L172 116Q178 134 160 138Q146 142 132 126Q124 124 122 134L130 160Z"/><path fill="#5f331b" d="M92 76Q66 92 58 150L72 156Q68 112 92 76Z"/><path fill="#fffaf2" d="M92 58Q94 26 118 24Q138 30 130 64Q112 54 92 58Z"/><path fill="none" d="M118 24V8"/><circle cx="126" cy="86" r="5" fill="#fff"/><circle cx="127" cy="87" r="2" fill="#140e0b"/><circle cx="164" cy="124" r="2.5" fill="#140e0b"/><path fill="none" d="M146 132q8 0 14-4"/>')
  };
  const artFor = k => OUT[k].art ? ART[OUT[k].art](0) : !['sacrifice', 'chickens'].includes(J().id) ? (OUT[k].die ? RIP('A tombstone') : ART[J().art](OUT[k].win ? 0 : Math.min(2, S.st.slips || 0))) : OUT[k].bull ? GORED() : k === 'starve' ? HENS(0, true) : k === 'bang' || k === 'drumstick' ? SPLAT('A chicken has exploded') : k === 'won' ? HENS(4) : k === 'sulk' || k === 'honest' ? HENS(0) : k === 'woods' ? svg('An empty cage', '<path fill="none" stroke="#7a6a5a" d="M14 150V52Q110 8 206 52V150ZM46 150V41M78 150V33M174 150V41"/><path fill="none" stroke="#cf7a3c" d="M104 130l6-8 6 8m-6-8v14M122 112l6-8 6 8m-6-8v14"/>') : OUT[k].die ? RIP('A tombstone') : BULL(OUT[k].win ? 0 : Math.min(2, S.st.slips || 1));

  // ---------- the game
  let S, note = '', shown = null, jump = false, saved = {};
  const J = () => JOBS[S.job];
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const newest = l => rnd(l.filter(k => !(saved.found || []).includes(k)).length ? l.filter(k => !(saved.found || []).includes(k)) : l);   // new outcomes first
  const ghost = () => { const n = S.dead.length - (shown && OUT[shown].die ? 1 : 0); return n > 0 ? name(n - 1) : 'Grandfather'; };
  const say = t => esc(t).replace(/\{ghost\}/g, ghost());
  // ready for the next job, or finished (a game played alone finishes straight away)
  const onward = () => { S.won = false;
    if (!jump && S.job < LAST) { S.job++; S.st = KINDS[J().kind].start(); S.crown = S.job === LAST; }
    else { S.over = true; const b = { d: S.dead.length, r: S.fallen.length };
      if (!jump && (!saved.best || b.d + b.r < saved.best.d + saved.best.r)) saved.best = b; } };
  const save = () => { if (!jump) saved.run = S; try { localStorage.setItem(KEY(), JSON.stringify(saved)); } catch (e) {} };
  const begin = job => { S = { job, dead: [], fallen: [], over: false, intro: !jump }; S.st = KINDS[J().kind].start(); note = ''; };

  const KINDS = {
    order: {
      start: () => ({ at: 0, slips: 0, mix: shuffle(J().steps.map((_, i) => i)) }),
      draw: j => { const st = S.st;
        return { art: ART[j.art](Math.min(2, st.slips)),
          body: (st.at ? `<ol class="px-done">${j.steps.slice(0, st.at).map(s => `<li>${esc(s[0])}</li>`).join('')}</ol>` : '')
            + `<div class="px-btns">${st.mix.filter(i => i >= st.at).map(i => `<button data-a="${i}">${esc(j.steps[i][0])}</button>`).join('')}</div>`
            + (S.dead.length > 1 ? `<p class="px-sub">The flute player has seen enough funerals. He whispers that it is all in <a href="../${j.help[0]}/" target="_blank">${esc(j.help[1])}</a>.</p>` : '') }; },
      click: (j, a) => { const st = S.st, k = +a;
        if (k === st.at) { st.at++; note = j.steps[k][1]; return st.at === j.steps.length ? j.win : null; }
        st.slips++; return st.slips >= 3 ? j.third : newest(j.wrong(k, st.at)); }
    },
    pick: {
      start: () => ({ at: 0, mix: shuffle(J().rounds.map((_, i) => i)).slice(0, J().take || 99), opts: J().rounds.map(() => J().fixed ? [0, 1, 2] : shuffle([0, 1, 2])) }),
      again: st => st,   // the next brother carries on at the same question
      draw: j => { const st = S.st, q = j.rounds[st.mix[st.at]];
        return { art: ART[j.art](0),
          body: `<p class="px-ask"><small>${st.at + 1} of ${st.mix.length}</small> ${say(q[0])}</p><div class="px-btns three">${st.opts[st.at].map(i => `<button data-a="${i}">${esc(q[2 + i][0])}</button>`).join('')}</div>` }; },
      click: (j, a) => { const st = S.st, q = j.rounds[st.mix[st.at]], out = q[2 + +a][1];
        if (out) return out;
        st.at++; note = q[1]; return st.at === st.mix.length ? j.win : null; }
    },
    count: {
      start: () => ({ n: 0 }),
      draw: j => { const n = S.st.n;
        return { art: ART[j.art](0),
          body: `<div class="px-meter"><b>Beans:</b> <span>${n}</span> ${'<u></u>'.repeat(n)}</div>
            <div class="px-btns"><button class="big" data-a="go">${esc(j.go)}</button><button class="big" data-a="stop">${esc(j.stop)}</button></div>
            <p class="px-sub">Or do something cleverer:</p><div class="px-btns three">${j.other.map(o => `<button data-a="${o[0]}">${esc(o[1])}</button>`).join('')}</div>` }; },
      click: (j, a) => { const st = S.st;
        if (a === 'stop') return st.n === j.right ? j.win : st.n < j.near ? j.few : j.almost;
        if (a !== 'go') return a;
        if (st.n === j.right) { st.n = 0; return j.over; }
        st.n++; note = j.told[st.n]; return null; }
    },
    stopgo: {
      start: () => ({ n: 0, no: 0 }),
      draw: j => { const n = S.st.n;
        return { art: HENS(n),
          body: `<div class="px-meter"><b>The sign:</b> ${[1, 2, 3, 4].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')} <span>${esc(j.signs[n])}</span></div>
            <div class="px-btns"><button class="big" data-a="go">${esc(j.go)}</button><button class="big" data-a="stop">${esc(n ? j.stop : j.none)}</button></div>
            <p class="px-sub">Or do something cleverer:</p><div class="px-btns">${j.other.map(o => `<button data-a="${o[0]}">${esc(o[1])}</button>`).join('')}</div>` }; },
      click: (j, a) => { const st = S.st;
        if (a === 'stop') return !st.n ? 'honest' : Math.random() < j.wins[st.n] ? j.win : 'lost';
        if (a !== 'go') return a;
        if (!st.n && st.no < 2 && Math.random() < .35) { st.no++; return 'sulk'; }
        if (Math.random() < j.burst[st.n]) { st.n = 0; return newest(['bang', 'drumstick']); }
        if (st.n && Math.random() < .08) { st.n = 0; return 'woods'; }
        st.n++; note = j.ate[st.n]; return null; }
    }
  };

  const tomb = () => `<section class="px-card"><h2>The family tomb</h2>${S.dead.length ? `<ul class="px-tomb">${S.dead.map((k, i) => `<li><b>${name(i)}</b>${esc(OUT[k].e)}</li>`).join('')}</ul>` : '<p>Empty. Your father has bought a big one, to be on the safe side.</p>'}
    ${S.fallen.length ? `<h2 style="margin-top:20px">The ruins of Rome</h2><ol class="px-ruins">${S.fallen.map(k => `<li>${esc((OUT[k] || { e: 'Nobody can remember. It was very quick.' }).e)}</li>`).join('')}</ol>` : ''}<p class="px-small" style="margin-top:12px">Ways to die found: <b>${found(saved, 'die')} of ${FATAL}</b> · Ways to destroy Rome found: <b>${found(saved, 'rome')} of ${RUINS}</b>${saved.best ? ` · Your best finish: <b>${score(saved.best)}</b>` : ''} · <button class="px-link" id="px-new">${jump ? 'Start this game again' : 'Start again with a new family'}</button></p></section>`;
  const tallies = () => `<span>Siblings lost: <b>${S.dead.length}</b></span><span>Rome destroyed: <b>${times(S.fallen.length)}</b></span>`;
  const bar = () => `<div class="px-bar"><span>You are <b>${full(S.dead.length)}</b></span>${tallies()}<span>${J().final ? 'Final job' : jump ? 'Section ' + (S.job + 1) : `Job ${S.job + 1} of ${JOBS.length}`}: <b>${esc(J().name)}</b></span></div>`;
  const real = o => `<p class="px-real"><b>What really happened:</b> ${esc(o.r)}<small>${esc(o.s)}</small></p>`;

  function paint(focus) {
    const el = $('px-game'); let h;
    if (S.over) {
      const n = S.dead.length;
      h = jump ? `<section class="px-card"><div class="px-top"><div><h2 tabindex="-1">${esc(J().name)}: done</h2><p><b>Siblings lost: ${n}.${J().final ? ` Rome destroyed: ${times(S.fallen.length)}.` : ''}</b> ${n || S.fallen.length ? 'Your father says that is about what he expected.' : 'Your father has asked if you are feeling all right.'}</p><button class="px-go" id="px-again">Play it again</button> <button class="px-go alt" id="px-all">Play the whole story</button></div>${n ? RIP('A tombstone') : ART[J().art || 'hens'](0)}</div></section>`
        : `<section class="px-card"><div class="px-top"><div><h2 tabindex="-1">You did it, Pontifex Maximus</h2><p>${full(n)} has saved Rome. He would like to lie down now.</p><p><b>Siblings lost: ${n}.</b> ${esc(end(n))}</p><p><b>Rome destroyed: ${times(S.fallen.length)}.</b> ${S.fallen.length ? 'It looks nearly the same as before, if you don’t lean on anything.' : 'Not even a little bit. The builders are very disappointed.'}</p><button class="px-go" id="px-again">Try to do better</button></div>${n ? RIP('The family tomb') : BULL(0)}</div></section>`;
    } else if (S.intro) {
      h = `<section class="px-card px-open"><h2 tabindex="-1">Your family needs you</h2>${OPENING.map(t => `<p>${t}</p>`).join('')}<button class="px-go" id="px-start">I am ${full(0)}. I’m ready.</button></section>`;
    } else if (S.crown) {
      h = `<section class="px-card"><div class="px-top"><div><h2 tabindex="-1">${full(S.dead.length)} is Pontifex Maximus!</h2><p>The people have voted. Your father cries with joy. ${S.dead.length ? `You wave at the tomb. It has taken ${S.dead.length === 1 ? 'one brother' : S.dead.length + ' brothers'}, but the family has every honour in Rome.` : 'Not one son was lost, and the family has every honour in Rome.'}</p><p><b>Then the door bursts open. It is the Senate. There is an emergency.</b></p></div>${ART.temple()}</div>${real({ r: 'The people elected the Pontifex Maximus, until the emperors kept the job for themselves, starting with Augustus. Enjoy it while it lasts.', s: 'Augustus, Res Gestae 10' })}<button class="px-go" id="px-crown">Open the Sibylline Books</button></section>`;
    } else if (shown) {
      const o = OUT[shown];   // a dead priest is already in S.dead, so the bar would show his brother: use the dead one's name
      const i = S.dead.length;
      h = `<div class="px-bar"><span>${o.die ? `<b>${full(i - 1)}</b> has died` : `You are <b>${full(i)}</b>`}</span>${tallies()}<span>${J().final ? 'Final job' : jump ? 'Section ' + (S.job + 1) : `Job ${S.job + 1} of ${JOBS.length}`}: <b>${esc(J().name)}</b></span></div>
        <section class="px-card px-out"><div class="px-top"><div><h2 tabindex="-1">${esc(o.t)}</h2><p>${say(o.x)}</p></div>${artFor(shown)}</div>${real(o)}${o.die ? `<p>${heir(i)}</p>` : o.rome ? `<p>${REBUILT[(S.fallen.length - 1) % REBUILT.length]}</p>` : J().look && !o.win ? `<p><b>${J().look[S.st.slips === 1 ? 0 : 1]}</b></p>` : ''}
        <button class="px-go" id="px-next">${o.die ? 'Carry on as ' + name(i) : o.rome ? 'Open the Books again' : o.win ? (!jump && S.job + 1 === LAST ? 'And now, the election' : !jump && S.job < LAST ? 'Next job: ' + esc(JOBS[S.job + 1].name) : 'See how you did') : 'Try again'}</button></section>`;
    } else {
      const j = J(), d = KINDS[j.kind].draw(j);
      h = bar() + `<section class="px-card"><div class="px-top"><div><h2 tabindex="-1">${esc(j.name)}</h2><p class="px-quip" aria-live="polite">${note ? say(note) : `<b>${say(j.boss)}:</b> “${esc(j.says)}”`}</p><p class="px-how">${esc(j.how)}</p></div>${d.art}</div>${d.body}</section>`;
    }
    el.classList.remove('px-moved');
    el.innerHTML = h + (S.intro && !(saved.found || []).length ? '' : tomb());
    if (focus) { const t = el.querySelector('h2'); t.focus({ preventScroll: true }); if (el.getBoundingClientRect().top < 0) el.scrollIntoView(); }
  }

  // Before a click no answer may look different from the others (Nic). A new question often appears under a still mouse, so
  // the hover colour only comes on once the mouse has really moved.
  let mx = null, my = null;
  document.addEventListener('mousemove', e => { if (mx !== null && (e.clientX !== mx || e.clientY !== my)) $('px-game').classList.add('px-moved'); mx = e.clientX; my = e.clientY; });

  $('px-game').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a != null && !shown && !S.over && !S.intro && !S.crown) {
      shown = KINDS[J().kind].click(J(), b.dataset.a);
      if (shown) { note = ''; saved.found = [...new Set((saved.found || []).concat(shown))];
        if (OUT[shown].die) { S.dead.push(shown); const K = KINDS[J().kind]; S.st = K.again ? K.again(S.st) : K.start(); }
        if (OUT[shown].rome) S.fallen.push(shown);
        if (OUT[shown].win) S.won = true; }
    } else if (b.id === 'px-start') { S.intro = false;
    } else if (b.id === 'px-crown') { S.crown = false;
    } else if (b.id === 'px-next') {
      shown = null;
      if (S.won) onward();
    } else if (b.id === 'px-again' || b.id === 'px-new') { shown = null; begin(jump ? S.job : 0); }
    else if (b.id === 'px-all') { location.hash = ''; return; }   // hashchange opens the journey
    else return;
    save(); paint(true);
  });

  let owner = null;
  function open() {
    owner = KEY();
    saved = load(); shown = null; note = '';
    if (saved.v !== 2) { delete saved.run; delete saved.best; saved.v = 2; }   // from the two-game sample
    const at = JOBS.findIndex(j => '#' + j.id === location.hash); jump = at >= 0;
    if (jump) begin(at);
    else if (saved.run && saved.run.st && saved.run.fallen && JOBS[saved.run.job]) { S = saved.run; if (S.won) onward(); }
    else begin(0);
    paint();
  }
  window.addEventListener('hashchange', open);
  open();
  if (window.SP && SP.ready) SP.ready.push(() => { if (KEY() !== owner) open(); });   // signed in as someone else
  window.PX = { OUT, JOBS };   // for the test
})();
