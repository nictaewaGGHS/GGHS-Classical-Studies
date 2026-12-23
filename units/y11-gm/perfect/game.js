/* Gender and Myth (Year 11): "The Perfect Woman (by a Man)", a click-only comedy in six rounds, in booklet order. Dec 2026.
   The player is Misogynes of Athens, who keeps ordering the perfect wife. HE is always the joke, never the women.
   STEPS = every screen, in order. r = round (0 to 5). Kinds:
     ask: a choice. ask(f) gives [title, text]; opts = [button words, id, title, what happens]. The pick is kept in f[key].
          quick: no result screen; the 4th item is Hephaestus' remark, shown on top of the next question.
     tell: a screen with no choice, tell(f) gives [title, text].     catch: Pandora's evils, catch three of six.
     end: the reviews.     box: the step closes its round, so BOX[r] is shown under it.
   The three evils that get away (f.loose) turn up again, one in each of rounds 4 to 6 (VISIT).
   BOX = the theory and the true story, from units/y11-gm/pages.txt. Every quotation (q) is word for word from there.
   Every wife does something horrible to him, always because of what he said or chose, and it stays on his picture (man(), o.hurt).
   In round 6 HE is torn limb from limb (Nic's wish): over the top, but no blood.
   KEEP SERIOUS: Iphigenia, Medea's children, Pentheus and Agave are never joked about.
   perfect/#1 to #6 opens one round (from the section pages); earlier choices that are missing are filled in at random.
   Saved on this device only. No server, no marking. */
(() => {
  const $ = id => document.getElementById(id), me = document.currentScript;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KEY = () => 'pw_' + ((window.SP && SP.who && SP.who()) || 'guest');
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY())) || {}; } catch (e) { return {}; } };
  const any = l => l[Math.floor(Math.random() * l.length)];

  const ROUNDS = ['The Rule Book', 'The Animal Shop', 'The Gift', 'The Loyal Wife', 'The Helpful Wife', 'No Wives Left'];

  // ---------- round 1: the four rules. [button, id, what it says on the form, Hephaestus' remark, what goes wrong]
  const RULES = {
    looks: ['What should she look like?', [
      ['Covered in gold', 'gold', 'covered in gold', '“All over?” asks Hephaestus. “All over,” you say. He sends out for more gold.', 'She weighs as much as a horse and she clanks. She can’t get through the front door, so you are both having dinner in the street.'],
      ['Like a goddess', 'goddess', 'like a goddess', '“They once had a war about that,” says Hephaestus, and he writes it down very small.', 'The neighbours have started leaving sacrifices on your doorstep. There is a goat in the hall. People keep asking you to move, because you are standing in front of the goddess.'],
      ['Better than my neighbour’s wife', 'neighbour', 'better than the neighbour’s', '“Your neighbour said the same about yours,” says Hephaestus. “I haven’t got one,” you say. “No,” says Hephaestus.', 'Your neighbour came round to look at her, and now he won’t go home. He has brought his mother.']]],
    voice: ['What should she sound like?', [
      ['Silent', 'silent', 'silent', 'Hephaestus waits for you to say something else. You don’t. “Like that?” he says.', 'The house is on fire. She did wonder about mentioning it.'],
      ['She agrees with everything I say', 'agrees', 'agrees with everything', '“Is that wise?” asks Hephaestus. “See?” you say. “That is exactly what I don’t want.”', 'You said, “I might buy a boat.” She agreed. You said, “I might buy ten boats.” She agreed. You now own ten boats. You can’t swim.'],
      ['She only speaks to praise me', 'praise', 'always praising', '“What for?” asks Hephaestus. You can’t think of anything just now.', 'She clapped when you got out of bed. She clapped when you sneezed. It is three in the morning, and she is clapping because you were asleep.']]],
    brains: ['How clever should she be?', [
      ['Not at all, thank you', 'none', 'not clever', '“So you will do all the thinking?” asks Hephaestus. You say that you always do. He puts his head in his hands.', 'You told her a joke. She didn’t get it. You explained it. You have been explaining it since breakfast, and now you don’t get it either.'],
      ['Clever, but she must hide it', 'hide', 'clever, but hides it', '“Then how will you know?” asks Hephaestus. You say that you would know.', 'She hid it so well that you didn’t notice. She has bought your house. You owe her two months’ rent.'],
      ['Just enough to find my sandals', 'sandals', 'good at finding sandals', '“Have you lost them?” asks Hephaestus. You look down. You have come out in one.', 'She has found your sandals. She has found everybody’s sandals. There are four hundred sandals in the kitchen and a crowd outside.']]],
    temper: ['And her temper?', [
      ['Never angry', 'never', 'never angry', '“Whatever you do?” asks Hephaestus. “Whatever I do,” you say. He makes a note to be out when she comes back.', 'You trod on her foot, sold her loom and forgot her name. She isn’t angry. She has just written it all down, with the dates.'],
      ['Always smiling', 'smiling', 'always smiling', '“Always?” asks Hephaestus. “Always,” you say. He shivers a bit.', 'She smiled at your wedding. She smiled at your uncle’s funeral. Tonight you woke up in the dark, and she was still smiling.'],
      ['She worries about me all day', 'worries', 'always worrying about you', '“Is there a lot to worry about?” asks Hephaestus. He looks at you. “Yes,” he says. “I see.”', 'She has wrapped you in eleven blankets in case you catch cold. It is August. You are not allowed soup, because soup is hot.']]]
  };
  const DAYS = [['looks', 'Monday'], ['voice', 'Tuesday'], ['brains', 'Wednesday'], ['temper', 'Thursday']];
  const rule = (k, f) => RULES[k][1].find(o => o[1] === f[k]);
  const STAMP = { aggressive: 'AGGRESSIVE', hysterical: 'HYSTERICAL', man: 'ACTS LIKE A MAN' };

  // ---------- round 2: all of Semonides' types except the bee. id: [button, title, what goes wrong, his words, her review of you, her name]
  const ANIMALS = {
    pig: ['Pig', 'The pig wife', 'She won’t clean the house. You certainly won’t clean the house. It turns out that the house was always this dirty, and somebody used to hide it from you. You complain. She shuts you in the sty, and the pigs eat your lunch, your belt and a bit of your ear.', 'whose house is like a rolling heap of filth', 'And they said that I was the messy one.'],
    fox: ['Fox', 'The fox wife', 'On Monday she found the money you had hidden. On Tuesday she found the money you had lost. By Wednesday she was running your shop, and it made a profit. You tell her to give it back. She thinks about where it would hurt most, and bites you there.', 'This woman misses nothing', 'He tastes as bad as he sounds.'],
    dog: ['Dog', 'The dog wife', 'She barks every time you say something that isn’t true. You tell her that you love the sound. She bites you on the bottom.', 'and stick her nose in everything, and bark', 'Woof. He knows what I mean.'],
    earth: ['Earth', 'The earth wife', 'She sat down by the fire in October and she hasn’t moved. There is a small tree growing on her. You tell her to get up. The floor opens and you fall in. It takes you two days to climb out.', 'She knows no useful skill, except to eat', 'He can climb out by himself.'],
    sea: ['The sea', 'The sea wife', 'On Monday she was calm. On Tuesday there was a fishing boat in the bedroom. You tell her to calm down. The next wave leaves you on the roof, with a crab on your nose.', 'One day she\'s calm and smiling', 'Calm today. Don’t push it.'],
    donkey: ['Donkey', 'The donkey wife', 'She worked all morning without a word. Then you told her to hurry up. She kicks you through the kitchen door. The door was shut.', 'She\'ll do her work all right, and won\'t complain', 'He should have opened the door.'],
    weasel: ['Weasel', 'The weasel wife', 'She has stolen your neighbour’s dinner. She has stolen the sausages from the altar. You shout at her about it. In the morning you can’t find your teeth.', 'And she steals from neighbors, and from sacrificial feasts', 'I have his teeth.'],
    horse: ['Horse', 'The horse wife', 'She will not grind the flour, so you are grinding the flour. You comb her mane, and you pull. She stands on your foot. Then she stands on the rest of you.', 'She avoids all kinds of work and hardship', 'His combing has improved.'],
    monkey: ['Monkey', 'The monkey wife', 'She did an impression of you at dinner. It was very good. You tell her to stop. She sets fire to your beard, and it gets the biggest laugh of the night.', 'and doesn\'t care if people laugh at her', 'Doing him again on Saturday. Tickets still available.']
  };

  // ---------- round 3: the evils. id: [name, what happens when you catch it, its visits in rounds 4, 5 and 6]
  const EVILS = {
    age: ['Old Age', 'Old Age was easy to catch. He had stopped for a sit-down.', ['Old Age has moved into your knees. They creak when you bow.', 'Old Age has taken the hair off your head. It has put it in your ears.', 'Old Age makes you stop for a rest every ten steps. A tortoise goes past.']],
    work: ['Hard Work', 'You didn’t know who it was. You two had never met.', ['Hard Work is waiting at the palace door with a broom. You pretend that you can’t see it.', 'Hard Work has followed you to Corinth. You go to hide behind Jason’s house. Jason is already there.', 'Hard Work has come too. It would like you to know that a mountain is uphill all the way.']],
    cough: ['The Cough', 'You caught the Cough. That is the trouble with the Cough.', ['You bow to the queen, and the Cough goes off in her face.', 'The Cough goes off in the middle of Jason’s speech. Nobody minds. It is better than the speech.', 'You must be absolutely silent. The Cough has other ideas.']],
    itch: ['The Itch', 'It took both hands to hold it. Now you can’t scratch.', ['The Itch is in your beard. Everybody thinks that you are thinking.', 'The Itch has got inside your best tunic. People have started clapping along.', 'The Itch has found your best underwear. It likes it in there.']],
    gossip: ['Gossip', 'It went into the jar still talking. Apparently your neighbour has a nicer jar.', ['Gossip got here first. The whole palace knows about the bees.', 'Gossip has told everyone in Corinth. A small child asks if you are the man with the jar.', 'Gossip has already told the mountain that you are coming.']],
    monday: ['Mondays', 'You got one. There are fifty-one more.', ['It is Monday.', 'It is Monday again.', 'Somehow it is still Monday.']]
  };
  const visit = (f, i) => f.loose && f.loose[i] ? '\n' + EVILS[f.loose[i]][2][i] : '';

  const NAMES = { pig: 'pig', fox: 'fox', dog: 'dog', earth: 'earth', sea: 'sea', donkey: 'donkey', weasel: 'weasel', horse: 'horse', monkey: 'monkey' };
  const formLine = f => ['looks', 'voice', 'brains', 'temper'].map(k => rule(k, f)[2]).join(', ');
  const PERFORM = { silent: 'You asked for silent. She lets you do all the talking.', agrees: 'You asked for a woman who agrees with everything. She says yes to all of it.', praise: 'You asked for praise. She tells you that you are taller than she expected.' };

  const shop = (key, n) => ({ k: 'ask', r: 1, key, gone: 1, ask: f => n
      ? ['Back to the shop', '“Did you keep the receipt?” asks Semonides. You didn’t. What will you try this time?']
      : ['Semonides’ Animal Shop', '“Your mistake,” says the poet Semonides, “was the ingredients. Every woman is made from something.” What would you like yours made from?'],
    opts: f => Object.keys(ANIMALS).filter(a => !n || a !== f.animal1).map(a => { const x = ANIMALS[a]; return [x[0], a, x[1], x[2], { q: x[3], s: 'Semonides really wrote that about her' }]; }) });

  const STEPS = [
    ...Object.keys(RULES).map((k, i) => ({ k: 'ask', r: 0, key: k, quick: 1, ask: () => [RULES[k][0], i ? '' : 'You are in Hephaestus’ workshop. He is the god of making things. He has given you a form: One Woman, Perfect.'],
      opts: () => RULES[k][1].map(o => [o[0], o[1], '', o[3]]) })),
    ...DAYS.map(([k, d], i) => ({ k: 'tell', r: 0, day: k, tell: f => [d, `You ordered: ${rule(k, f)[2]}.\n${rule(k, f)[4]}`], btn: i < 3 ? DAYS[i + 1][1] : 'Friday' })),
    { k: 'ask', r: 0, key: 'stamp', gone: 1, box: 1, ask: () => ['Send her back!', 'This is not what you ordered. (It is exactly what you ordered.) You need a reason, so you get out your stamps. Which one?'],
      opts: () => [
        ['AGGRESSIVE', 'aggressive', 'Stamp!', '“What did she do?” asks Hephaestus. “She followed all my rules,” you say. “At me.” She drops the stamp on your foot as she leaves. It is made of iron.'],
        ['HYSTERICAL', 'hysterical', 'Stamp!', 'She reads the stamp, raises one eyebrow and stamps you back, on the forehead. She is very calm about it. You are the one who is shouting. It won’t wash off.'],
        ['ACTS LIKE A MAN', 'man', 'Stamp!', '“Which man?” asks Hephaestus. You tell him that she made a decision. She makes another one, and punches you on the nose. “Like that?” she asks.']] },
    shop('animal1', 0), shop('animal2', 1),
    { k: 'ask', r: 1, key: 'bee', gone: 1, box: 1, ask: () => ['Something under the counter', '“I do have one more,” says Semonides. He takes out a box. It is humming. It’s a bee.\nYou take her home, and she is wonderful. She does all the work and she never stops. What do you do?'],
      opts: () => [
        ['Lie on the couch', 'couch', 'You lay there until autumn', 'Bees have a word for a male who lies about while everyone else works. He is called a drone. In autumn they throw the drones out. You leave through the window, and thirty thousand bees leave with you.'],
        ['Tell everyone that it was all my idea', 'idea', 'You gave a speech', 'It was about how well you run your house, and it was long. When you got home you sat down in your favourite chair. There were thirty thousand bees in it.'],
        ['Give her some advice', 'advice', 'You explained honey to a bee', 'Your face is now a different shape. She says that thirty thousand of them live there, and she can’t be expected to know which one it was.']] },
    { k: 'ask', r: 2, key: 'gift', ask: () => ['A parcel from Zeus', 'Hermes is at the door with a very large present. The label says: “To men. With love, Zeus.” You have a feeling that somebody once told you never to take a present from Zeus. What do you do?'],
      opts: () => [
        ['Sign for it', 'sign', 'Thank you, sign here', 'You sign in three places, and you don’t read any of it. “Nobody ever does,” says Hermes, and he leaves very fast.'],
        ['Ask if there is a catch', 'trick', 'No catch at all', '“No catch,” says Hermes, who is the god of thieves. That is good enough for you.'],
        ['Ask who else has had one', 'who', 'One careful owner', '“Epimetheus had one,” says Hermes. “He understood afterwards.” You say that you are much cleverer than Epimetheus, and you sign.']] },
    { k: 'ask', r: 2, key: 'jar', ask: () => ['Her name is Pandora', 'She steps out of the box in a gold crown and spring flowers. She is charming. She has also brought a large jar, and it is growling. The label says: DO NOT OPEN. What do you do with it?'],
      opts: () => [
        ['Hide it under the bed', 'bed', 'It rattles. It whispers', 'At midnight it asks for a glass of water. Pandora is worried about it, so she lifts the lid.'],
        ['Sit on it', 'sit', 'You sat on it for six hours', 'Then you needed the toilet. You hadn’t told Pandora what was in it, so she lifts the lid to see.'],
        ['Tell her not to open it, eleven times', 'eleven', 'Eleven times', 'You didn’t once say why. She did ask. You said, “Because I said so.” So she lifts the lid to find out.']] },
    { k: 'catch', r: 2, gone: 1, box: 1 },
    { k: 'ask', r: 3, key: 'queen', ask: f => ['A queen in Argos', `Good news! Queen Clytemnestra needs a new husband. Nobody will tell you what happened to the old one. They just look at the bath.${visit(f, 0)}\nShe has read your form. ${PERFORM[f.voice]} “I’m a mere woman,” she says, and she goes on running the city. What do you notice?`],
      opts: () => [
        ['How modest she is', 'modest', 'So modest!', 'She says it again, more slowly, so that you can follow. Behind her, two generals are waiting for their orders.'],
        ['How well she listens', 'listens', 'She writes down every word', 'You are very flattered. It is a list. It says: “Heavy sleeper. No friends. Likes a bath.”'],
        ['Nothing', 'nothing', 'Nothing at all', 'You didn’t notice the guards, the net or the man behind the curtain either. He gives you a little wave.']] },
    { k: 'ask', r: 3, key: 'bath', gone: 1, box: 1, ask: () => ['“You must be tired”', '“I’ve run you a bath,” says Clytemnestra. She is holding a very big towel. It has a lot of holes in it. What do you do?'],
      opts: () => [
        ['Get in', 'in', 'You get in', 'There is a net over you before you have found the soap. You ask if the water could be a bit warmer. She boils you like an egg. Then she looks at you for a long time. “No,” she says. “You’re not worth mopping the floor for.”'],
        ['Check the bath first', 'check', 'You check the bath', 'There is a net in it, and something sharp. “That’s for the fish,” she says. You ask which fish. You spend three days in the net, hanging over the harbour. The seagulls are very hungry.'],
        ['Tell her that I had one last year', 'year', 'Last year', 'She takes one step closer. She takes six steps back. Not washing has saved your life. “Open a window,” she tells the guards, and they throw you out of it. There are two hundred steps outside. You hit all of them.']] },
    { k: 'ask', r: 4, key: 'angry', ask: f => ['Your friend Jason', `You are in Corinth for a wedding. Jason is leaving his wife, Medea, to marry a princess. “She’ll understand,” says Jason. “Of course she will,” you say.${visit(f, 1)}\nMedea comes in. She doesn’t understand. “You dare come here, to us!” she says. Jason looks at you for help. What do you do?`],
      opts: () => [
        ['Tell her to calm down', 'calm', 'You tell her to calm down', 'Nobody has ever calmed down because a man told them to. Medea makes you a potion to show you how. You are so calm that people start to bury you.'],
        ['Tell her that she’s being emotional', 'emotional', 'You tell her that she’s emotional', '“When a man shouts, he’s a leader,” says Medea. “When I shout, I’m emotional.” “Exactly!” you say. She gives you a drink to say thank you. You spend the night as a toad, and Jason steps on you.'],
        ['Tell her about the time I was angry', 'chair', 'You tell her about the chair', 'You once threw a chair because your soup was cold. That wasn’t being emotional, you explain. That was being in charge. “Like this one?” asks Medea, and she breaks it over your head. You tell her not to be so emotional.']] },
    { k: 'ask', r: 4, key: 'sorry', ask: () => ['The next day', 'Medea is a different woman. She cries. She tells Jason how sensible he is. “It was I who was foolish,” she says. What do you think?'],
      opts: () => [
        ['She has seen sense at last', 'sense', 'You shake hands with Jason', 'You are both very pleased with yourselves. The women of Corinth are watching you. None of them looks pleased at all.'],
        ['I should write a book about this', 'book', 'You start writing', '“How to Handle Women”, by Misogynes of Athens. Chapter one: “They always come round in the end.” You never get to chapter two.'],
        ['Look, real tears!', 'tears', 'Real tears', 'They stop when Jason looks away. They start again when he looks back. You decide that it must be the wind.']] },
    { k: 'tell', r: 4, serious: 1, box: 1, tell: () => ['The jokes stop here', 'Medea was acting. She sent the princess a poisoned crown, and it killed the princess and her father, Creon. Then, to hurt Jason, Medea killed her own two children.\nEuripides doesn’t let it be simple. Before she does it, she talks to them:\n“why do you turn your eyes to me, children? Why smile this final smile?”'] },
    { k: 'ask', r: 5, key: 'disguise', ask: f => ['Where is everybody?', `You go home. The house is empty. So is the street. All the women have gone up the mountain to dance for the god Dionysus, and nobody has left you any dinner.${visit(f, 2)}\nYou decide to spy on them. What will you dress up as?`],
      opts: () => [
        ['A woman', 'dress', 'You dress up as a woman', 'It takes all afternoon. You have to learn how to walk, how to sit, and how to laugh when a man’s joke isn’t funny. “Do they do this every day?” you ask. You need a lie-down.'],
        ['A bush', 'bush', 'You are a very good bush', 'You keep still, you say nothing and you look nice. After an hour you can’t stand it any more. Then you remember that you once told a god that this was the perfect life.'],
        ['A deer', 'deer', 'You make a lovely deer', 'A woman picks you up, sings to you and gives you some grass. Nobody has been this nice to you for years. You are furious.']] },
    { k: 'ask', r: 5, key: 'spy', ask: () => ['On the mountain', 'You creep closer. They are dancing, laughing and asleep under the trees. You listen for an hour. Nobody mentions you once. What do you do?'],
      opts: () => [
        ['Explain dancing to them', 'explain', '“Actually,” you say', 'The music stops. Every woman on the mountain knows that word.'],
        ['Tell them to go home', 'home', '“Who is making my dinner?”', 'You shout it as loudly as you can. An owl leaves. Nine hundred women turn round.'],
        ['Climb a tree for a better view', 'tree', 'You climb to the very top', 'It is not a big tree. It bends over, very slowly, and puts you down in the middle of the dance.']] },
    { k: 'ask', r: 5, key: 'answer', ask: f => ['You know these faces', `There is your first wife. She is wearing her ${STAMP[f.stamp]} stamp as a badge. There are the ${NAMES[f.animal1]} wife, the ${NAMES[f.animal2]} wife, the bee and Pandora. They have your form.\n“We thought we would order one too,” says your first wife. “One Man, Perfect. We copied your rules.” She reads them out: “${formLine(f)}.” What do you say?`],
      opts: () => [
        ['“But nobody could be like that!”', 'nobody', '“No,” she says. “Nobody could.”', 'It goes very quiet on the mountain. They wait for you to hear what you have just said. They wait for quite a long time.'],
        ['“But somebody just made that up!”', 'madeup', '“Yes,” she says. “You did.”', 'She holds up the form. It is your writing. There is some of your breakfast on it.'],
        ['“But I’m not like that!”', 'notme', '“No,” she says. “Nor was I.”', 'She hands you the stamps. “Pick one,” she says. You look at them all. For some reason you don’t want any of them.']] },
    { k: 'ask', r: 5, key: 'torn', ask: f => ['Limb from limb', `They are tired of waiting, and there is not much of you left without a bandage. Your first wife takes your left arm. The ${NAMES[f.animal1]} wife takes your right arm. The ${NAMES[f.animal2]} wife takes one leg, and the bee takes the other.\nThey all pull at once. What do you shout?`],
      opts: () => [
        ['“You’re being hysterical!”', 'calmly', 'You come apart', 'It is your head that says it. Your head is up a tree at the time. Everybody else on the mountain is perfectly calm.'],
        ['“I can explain!”', 'rolling', 'You come apart', 'Your head is still explaining as it rolls down the hill. It explains through two villages and over a bridge. It is lovely and quiet on the mountain.'],
        ['“Put those back!”', 'legs', 'You come apart', 'Nobody does. Your legs run home without you. Your left arm stays behind and helps to tidy up, which is more than you ever did.']] },
    { k: 'end', r: 5, box: 1 }
  ];

  // ---------- after each round: theory (h, x), the true story (t), something a real Greek wrote (q, s), booklet sections
  const BOX = [
    f => ({ h: 'Social construction', x: 'Who made the rules? You did, before breakfast. When enough people agree on rules like these, they start to feel natural. That is social construction. A woman who breaks one gets a label. Edwin Schur says that this “deviance” is a social construct too.' + (f.stamp === 'man' ? ' “Acts like a man” is what he calls an exceptionalism label.' : ''),
      q: 'Always compromising, always accommodating –and that, you see, is how a woman earns her security: never argue with your husband!', s: 'the nurse, in Euripides’ Medea', p: ['1.2', '1.5'] }),
    () => ({ h: 'Language and cultural thinking', x: 'Monique Wittig says that language can keep women down. Call a woman a dog often enough and people start to see one. Sherry Ortner says that a whole culture can think this way, and that its “good woman” is the one who keeps things running for men. That’s the bee.',
      t: 'In Semonides’ poem the bee really is the one good wife. Nobody bites back: the wives’ revenge is ours. And Hesiod did write about lazy drones, but he said that the drones were the women.',
      q: 'For Zeus made this the greatest pain of all and locked us in a shackle hard as iron', s: 'Semonides, on wives', p: ['2.1', '1.3', '1.4'] }),
    () => ({ h: 'The first woman, as told by a man', x: 'Zeus ordered her, the gods made her, and a man wrote it down. Even so, the story blames her for everything, and then it blames every woman after her. Ortner calls this cultural thinking: the story makes it seem natural that women are trouble.',
      t: 'In Hesiod, Pandora lifts the lid, and Hope stays under the rim. Hard work, sickness and growing old are in his story. The Itch, Gossip, Mondays and your squashed fingers are ours.',
      q: 'of her is the deadly race and tribe of women who live amongst mortal men to their great trouble', s: 'Hesiod, Theogony', p: ['2.2', '2.3'] }),
    () => ({ h: 'Gender as a performance', x: 'Clytemnestra plays the perfect wife so well because she knows exactly what men want to see. Judith Butler says that gender is a performance: things people do again and again until they look natural. And when Clytemnestra rules well, men say that she is like a man. That is Schur’s exceptionalism.',
      t: 'You weren’t in the real play. Agamemnon had killed their daughter, Iphigenia, as a sacrifice so that his ships could sail to Troy. Clytemnestra waited ten years, welcomed him home as a faithful wife, and killed him.',
      q: 'he’ll find a faithful wife, a wife being exactly as he left her, like a faithful dog in the palace', s: 'Clytemnestra, in Aeschylus’ Agamemnon', p: ['3.1', '3.3'] }),
    () => ({ h: 'Gendered emotion', x: 'Ute Frevert says that the same feeling gets two different names. A man’s rage can be just. A woman’s rage means that she can’t control herself. Medea knows this. She hides her rage, acts the sorry wife, and the men believe her. At the end Jason calls her “a lioness not a woman”.',
      t: 'You aren’t in the real play. What Medea did to you was a cartoon. What is on this page is what Euripides wrote.',
      q: 'I’d rather stand three times behind a shield than bear a child once!', s: 'Medea, to the women of Corinth, in Euripides’ play', p: ['3.4', '3.6', '3.7'] }),
    () => ({ h: 'The women who left', x: 'The women in the Bacchae leave their looms and go up the mountain. They break every rule on your form, and the men are terrified. To them, women outside the house have gone back to nature: Ortner’s cultural thinking again.',
      t: 'In the real play this happens to Pentheus, the king of Thebes, and it is a tragedy. He dresses as a woman to spy on the maenads. Dionysus has made them mad, and they tear Pentheus apart with their bare hands. His own mother, Agave, starts it. He begs her to stop, but she doesn’t know him. She carries his head home and thinks that it is a lion’s.',
      q: 'Then the Maenads began a war cry and each carried some part of Pentheus’ body.', s: 'the servant who saw it, in Euripides’ Bacchae', p: ['3.8', '3.9'] })
  ];

  // for the end: the whole theory, and where it was in the game
  const THEORY = f => [
    ['Social construction', 'You made up the rules on the form, and then you were cross that nobody could follow them.', '1.2'],
    ['Performance (Butler)', 'Clytemnestra and Medea acted your perfect wife, and you believed them.', '1.3'],
    ['Language (Wittig)', `You called one wife “${ANIMALS[f.animal1][0].toLowerCase()}” and another “${ANIMALS[f.animal2][0].toLowerCase()}”. That was all you ever saw.`, '1.3'],
    ['Cultural thinking (Ortner)', 'A whole shop, a whole poem and a whole jar said that women are trouble.', '1.4'],
    ['Emotion (Frevert)', 'Medea’s anger was a problem. Jason’s and yours never had to be explained.', '1.4'],
    ['Deviance and exceptionalism (Schur)', 'You had the stamps ready before she had done anything.', '1.5']
  ];
  const reviews = f => [
    ['Your first wife', { silent: '…', agrees: 'He is right about everything. He told me to write that.', praise: '(slow clap)' }[f.voice]],
    [ANIMALS[f.animal1][1], ANIMALS[f.animal1][4]], [ANIMALS[f.animal2][1], ANIMALS[f.animal2][4]],
    ['The bee', 'We have changed the locks.'], ['Pandora', 'He could have just told me what was in it.'],
    ['Clytemnestra', 'Not worth the bath.'], ['Medea', 'I told him what he wanted to hear. He never asked if it was true.']];

  // every different disaster, for the counter
  const optsOf = (s, f) => s.opts(f || {});
  const ALL = [...new Set(STEPS.flatMap(s => s.k === 'ask' ? optsOf(s).map(o => (s.key.startsWith('animal') ? 'animal' : s.key) + ':' + o[1]) : s.k === 'catch' ? Object.keys(EVILS).map(e => 'evil:' + e) : []))];
  const idOf = (s, o) => (s.key.startsWith('animal') ? 'animal' : s.key) + ':' + o;

  (window.GAMES = window.GAMES || {})['y11-gm'] = { live: () => { const s = load(); return [{ k: 'Disasters found', v: (s.found || []).length + ' of ' + ALL.length }, { k: 'Times it was his fault', v: '0 (he says)' }]; } };
  if (me && me.hasAttribute('data-live')) return;   // on the year page: only the lines on the game button

  document.head.insertAdjacentHTML('beforeend', `<style>
  .pw-wrap{max-width:900px;margin:0 auto;padding:16px max(4vw,16px) 50px}.pw-wrap h1{font-size:clamp(30px,4.3vw,44px);margin-bottom:8px}
  .pw-bar{display:flex;flex-wrap:wrap;gap:6px 22px;background:#140e0b;color:#f3ecdc;border-radius:14px 14px 0 0;padding:11px 20px;font-size:17px}.pw-bar b{color:#e08a4c}
  .pw-card{background:#fffaf2;border:2px solid #d9c9b0;border-radius:14px;padding:18px 20px;margin:0 0 16px}.pw-bar+.pw-card{border-radius:0 0 14px 14px;border-top:0}
  .pw-card h2{font:30px/1.15 Georgia,serif;margin:0 0 8px;outline:0}.pw-card p{margin:0 0 12px}
  .pw-top{display:flex;gap:20px;align-items:flex-start;margin-bottom:12px}.pw-top>div{flex:1;min-width:0}.pw-top>svg{flex:none;width:300px;height:auto;border-radius:12px;border:3px solid #140e0b}
  .pw-tell{font:20px/1.42 Georgia,serif}.pw-said{font:italic 18px/1.4 Georgia,serif;color:#5a4636}
  .pw-btns{display:grid;gap:10px;margin-top:4px}.pw-btns.many{grid-template-columns:repeat(3,1fr)}
  .pw-btns button{font:700 18px/1.3 Arial,sans-serif;text-align:left;padding:12px 16px;min-height:50px;border-radius:12px;border:2px solid #140e0b;background:#fff;color:#140e0b;cursor:pointer}
  .pw-moved .pw-btns button:hover{background:#f3ecdc;border-color:#cf7a3c}
  .pw-go{display:inline-block;font:700 20px Arial,sans-serif;background:#cf7a3c;color:#140e0b;border:0;border-radius:999px;padding:13px 30px;cursor:pointer;margin:4px 8px 4px 0}.pw-go:hover{background:#e08a4c}
  .pw-wrap button:focus-visible{outline:3px solid #140e0b;outline-offset:2px}
  .pw-real{background:#f3ecdc;border-left:5px solid #cf7a3c;border-radius:10px;padding:12px 16px;font-size:17px;margin:0 0 12px}.pw-real b{display:block;margin-bottom:3px}.pw-real p{margin:0 0 8px}.pw-real p:last-child{margin:0}
  .pw-quote{border-left:5px solid #140e0b;padding:4px 0 4px 16px;margin:0 0 14px;font:italic 19px/1.4 Georgia,serif}.pw-quote small{display:block;font:14px Arial,sans-serif;color:#5a4636;margin-top:4px}
  .pw-sky{position:relative;height:300px;background:#3a2c45;border:3px solid #140e0b;border-radius:12px;overflow:hidden;margin:0 0 12px}.pw-sky>svg{position:absolute;left:50%;bottom:-6px;width:130px;margin-left:-65px}
  .pw-evil{position:absolute;font:700 16px Arial,sans-serif;color:#140e0b;background:#c9b6dc;border:2px solid #140e0b;border-radius:22px;padding:6px 14px 8px;min-height:46px;cursor:pointer;animation:pw-fly 5s ease-in-out infinite alternate}.pw-evil:hover,.pw-evil:focus{animation-play-state:paused}
  .pw-evil svg{display:block;width:76px;margin:0 auto 2px}
  @keyframes pw-fly{0%{transform:translate(0,0) rotate(-4deg)}25%{transform:translate(38px,22px) rotate(5deg)}50%{transform:translate(-14px,40px) rotate(-6deg)}75%{transform:translate(44px,-6px) rotate(4deg)}100%{transform:translate(6px,28px) rotate(-3deg)}}
  @media(prefers-reduced-motion:reduce){.pw-evil{animation:none}}
  .pw-rev{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px;list-style:none;margin:0 0 14px;padding:0}.pw-rev li{background:#fff;border:2px solid #d9c9b0;border-radius:12px;padding:10px 14px;font:18px/1.35 Georgia,serif}.pw-rev li b{display:block;font:700 15px Arial,sans-serif}.pw-rev li span{color:#a8531c;letter-spacing:2px;font-size:16px}
  .pw-the{margin:0;padding:0;list-style:none}.pw-the li{padding:8px 0;border-top:1px solid #d9c9b0;font-size:17px}
  .pw-small{font-size:15px;color:#5a4636}.pw-link{background:none;border:0;padding:0;font:15px Arial,sans-serif;color:#8a3d18;text-decoration:underline;cursor:pointer}
  @media(max-width:700px){.pw-top{flex-direction:column;gap:10px}.pw-top>svg{width:min(230px,75%);align-self:center}.pw-btns.many{grid-template-columns:1fr 1fr}.pw-sky{height:360px}}
  </style>`);

  // ---------- the pictures
  const SK = '#e9c39c', IN = '#140e0b';
  const shut = (x, y) => `<path fill="none" d="M${x - 9} ${y}h6M${x + 3} ${y}h6"/>`, dots = (x, y) => `<circle cx="${x - 6}" cy="${y}" r="1.8" fill="${IN}"/><circle cx="${x + 6}" cy="${y}" r="1.8" fill="${IN}"/>`;
  // Misogynes: a big beard, a small sulk, and what every wife so far has done to him (o.hurt = f, the choices). swell(), mitts() and so on = one injury each
  const lumps = '<circle cx="13" cy="-84" r="8" fill="#d98a7a"/><circle cx="-13" cy="-80" r="6" fill="#d98a7a"/><circle cx="4" cy="-104" r="6" fill="#d98a7a"/>';
  const HANDS = { up: [-36, -84, 36, -84], out: [-52, -54, 52, -54] };
  function man(x, y, o = {}) {
    const h = o.hurt || {}, at = HANDS[o.arms] || [-10, -28, 12, -26], mitts = (h.loose || []).length === 3, skin = h.bath === 'in' ? '#e2806a' : SK;
    const b = o.dress ? '#a86a8c' : '#f6efe0';
    return `<g transform="translate(${x} ${y})"><path fill="${b}" d="M-24 0L-17-62Q0-74 17-62L24 0Z"/><path fill="#cf7a3c" d="M-17-60L17-34 22-12-20-46Z"/><path fill="none" d="M-9 0v8M9 0v8"/>${o.arms === 'out' ? `<path fill="none" stroke="${skin}" stroke-width="7" d="M-18-54H-52M18-54H52"/>` : o.arms === 'up' ? `<path fill="none" stroke="${skin}" stroke-width="7" d="M-18-54L-36-84M18-54L36-84"/>` : `<path fill="none" stroke="${skin}" stroke-width="7" d="M-18-52L-30-30-10-28M18-52L30-30 12-26"/>`}
      ${h.stamp === 'aggressive' ? '<ellipse cx="10" cy="7" rx="9" ry="6" fill="#fff"/>' : ''}${mitts ? `<circle cx="${at[0]}" cy="${at[1]}" r="8" fill="#fff"/><circle cx="${at[2]}" cy="${at[3]}" r="8" fill="#fff"/>` : ''}${h.bath === 'year' ? '<path fill="none" stroke-width="4" stroke="#fff" d="M-16-58L12-24M16-58L-12-24"/>' : ''}
      <circle cy="-86" r="19" fill="${skin}"/><path fill="#4a2f1d" d="M-19-86Q-22-48 0-46Q22-48 19-86Q12-74 0-76Q-12-74-19-86Z"/><path fill="none" stroke="${skin}" d="M-6-64Q0-${o.happy ? 58 : 69} 6-64"/>${dots(0, -90)}<path fill="none" stroke-width="3.5" d="M-13-98l9 ${o.happy ? -2 : 4}M13-98l-9 ${o.happy ? -2 : 4}"/><path fill="#4a2f1d" d="M-19-92Q-20-110 0-108Q20-110 19-92Q10-102 0-101Q-10-102-19-92Z"/>
      ${o.dress ? '<path fill="#a86a8c" d="M-20-90Q-24-116 0-114Q24-116 20-90Q12-104 0-104Q-12-104-20-90Z"/>' : ''}${h.stamp === 'hysterical' ? '<rect x="-9" y="-103" width="18" height="7" rx="1" fill="#fffaf2" stroke="#b5302a"/>' : ''}${h.stamp === 'man' ? '<circle cy="-83" r="5" fill="#c9503e"/>' : ''}${h.animal1 ? '<path fill="#fff" d="M7-82l11 4-2 5-11-4z"/>' : ''}${h.animal2 ? '<path fill="#fff" d="M-20-108l40-6v8l-40 7z"/>' : ''}${h.bee ? lumps : ''}${h.bath === 'check' ? '<path fill="#8fbccb" d="M-14-116q12-10 24 0l9-6v13l-9-6q-12 9-24-1z"/><circle cx="-8" cy="-117" r="1.2"/>' : ''}${h.angry ? '<circle cx="-6" cy="-90" r="6" fill="#6a4a7a"/><circle cx="-6" cy="-90" r="1.6" fill="#fff"/>' : ''}</g>`;
  }
  // his spare parts, for the end of round 6 (a cartoon: no blood, ever)
  const head = (x, y, turn, o) => { const m = man(0, 86, o); return `<g transform="translate(${x} ${y}) rotate(${turn})"><g transform="translate(0 86)">${m.slice(m.indexOf('<circle cy="-86"'))}</g>`; };   // man()'s own closing tag closes the inner group
  const arm = (x, y, turn) => `<g transform="translate(${x} ${y}) rotate(${turn})"><path fill="${SK}" d="M-5 0q0-6 5-6t5 6v32h4v8q-9 8-16 0z"/></g>`;
  const leg = (x, y, turn) => `<g transform="translate(${x} ${y}) rotate(${turn})"><path fill="${SK}" d="M-6 0q0-6 6-6t6 6v34h12v8H-6z"/><path stroke="#8a5a30" stroke-width="4" d="M-8 44h28"/></g>`;
  const tunic = (x, y, turn) => `<g transform="translate(${x} ${y}) rotate(${turn})"><path fill="#f6efe0" d="M-24 0L-17-62Q0-74 17-62L24 0Z"/><path fill="#cf7a3c" d="M-17-60L17-34 22-12-20-46Z"/></g>`;
  const EARS = {
    pig: '<path fill="#e8a9a0" d="M-18-98l-4-16 14 6zM18-98l4-16-14 6z"/><ellipse cy="-82" rx="6" ry="4.5" fill="#e8a9a0"/><circle cx="-2" cy="-82" r=".8"/><circle cx="2" cy="-82" r=".8"/>',
    fox: '<path fill="#cf5a2c" d="M-18-98l-2-22 16 12zM18-98l2-22-16 12z"/><path fill="#cf5a2c" d="M22-10q34 4 30-34q-16 4-34 20z"/><path fill="#fff" d="M52-44q-12 2-18 10l14 4z"/>',
    dog: '<path fill="#7a5230" d="M-16-104q-18 0-16 28q12 0 14-16zM16-104q18 0 16 28q-12 0-14-16z"/><circle cy="-83" r="3" fill="#140e0b"/>',
    horse: '<path fill="#7a4a26" d="M-10-106l-3-16 12 12zM10-106l3-16-12 12z"/><path fill="#7a4a26" d="M12-104q26 10 18 60q-14-10-16-34z"/>',
    monkey: '<circle cx="-21" cy="-88" r="7" fill="#b98455"/><circle cx="21" cy="-88" r="7" fill="#b98455"/><path fill="none" stroke="#7a5230" stroke-width="5" d="M22-14q26 0 24-26t12-12"/>',
    donkey: '<path fill="#8d8a84" d="M-14-104q-14-34-2-34q10 8 8 32zM14-104q14-34 2-34q-10 8-8 32z"/>',
    weasel: '<circle cx="-14" cy="-107" r="6" fill="#a8713c"/><circle cx="14" cy="-107" r="6" fill="#a8713c"/><path fill="none" stroke="#a8713c" stroke-width="7" d="M22-10q22 0 32-16"/>',
    earth: '<path fill="none" stroke="#7a5230" stroke-width="4" d="M0-108v-18"/><circle cy="-134" r="12" fill="#5b7d3a"/><circle cx="-9" cy="-126" r="7" fill="#5b7d3a"/><circle cx="9" cy="-126" r="7" fill="#5b7d3a"/>',
    sea: '<path fill="#3f7285" d="M-24-100q8-18 16-4q8-18 16-2q8-14 16 6q-10 8-24 4t-24-4z"/>',
    bee: '<path fill="none" d="M-6-106q-4-14-12-14M6-106q4-14 12-14"/><circle cx="-18" cy="-120" r="3" fill="#140e0b"/><circle cx="18" cy="-120" r="3" fill="#140e0b"/><g fill="#dfeaf0"><ellipse cx="-30" cy="-54" rx="17" ry="9" transform="rotate(28 -30 -54)"/><ellipse cx="30" cy="-54" rx="17" ry="9" transform="rotate(-28 30 -54)"/></g>'
  };
  function woman(x, y, o = {}) {
    const c = o.c || '#6f8f8a';
    return `<g transform="translate(${x} ${y})">${o.kind === 'bee' ? EARS.bee : ''}<path fill="${o.kind === 'bee' ? '#f0b83c' : c}" d="M-23 2L-14-62Q0-70 14-62L23 2Z"/>${o.kind === 'bee' ? '<path stroke-width="7" d="M-13-46h26M-17-26h34M-20-8h40"/>' : '<path fill="none" d="M-16-40h32M-6-38v36M7-38v36"/>'}
      <path fill="none" stroke="${SK}" stroke-width="6" d="${o.arms === 'up' ? 'M-13-56L-32-84M13-56L32-84' : o.arms === 'hip' ? 'M-13-55L-28-40-15-30M13-55L28-40 15-30' : 'M-13-55L-20-28M13-55L20-28'}"/>
      <path fill="#3a2418" d="M-18-84Q-22-110 0-110Q22-110 18-84Q24-70 16-66H-16Q-24-70-18-84Z"/><circle cy="-86" r="15" fill="${SK}"/><path fill="#3a2418" d="M-15-88Q-12-104 0-103Q12-104 15-88Q4-98-15-88Z"/>${dots(0, -87)}${o.brow ? '<path fill="none" d="M-10-93h7M3-95l8-3"/>' : ''}<path fill="none" d="${o.smile ? 'M-6-79Q0-73 6-79' : 'M-4-77h9'}"/>
      ${o.crown ? '<path fill="#f0c03c" d="M-15-101l-2-14 9 6 8-10 8 10 9-6-2 14z"/>' : ''}${o.flowers ? '<g fill="#e8a0b0"><circle cx="-12" cy="-104" r="4"/><circle cy="-107" r="4"/><circle cx="12" cy="-104" r="4"/></g>' : ''}${o.gold ? '<g fill="#f0c03c"><path d="M-12-66h24v9h-24z"/><path d="M-18-40h36v10h-36zM-21-14h42v10h-42z"/></g>' : ''}${o.kind && o.kind !== 'bee' ? EARS[o.kind] : ''}
      ${o.stamp ? `<g transform="rotate(-9)"><rect x="-46" y="-34" width="92" height="18" rx="3" fill="#fffaf2" stroke="#b5302a"/><text y="-21" text-anchor="middle" fill="#b5302a" stroke="none" font-family="Arial" font-weight="700" font-size="10">${o.stamp}</text></g>` : ''}</g>`;
  }
  const evil = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path fill="#8c74a8" d="M-13 0q-14-14-20 0q8 0 11 8zM13 0q14-14 20 0q-8 0-11 8z"/><circle r="13" fill="#a88fc4"/><path fill="#a88fc4" d="M-9-9l-3-9 9 5zM9-9l3-9-9 5z"/>${dots(0, -2)}<path fill="none" d="M-6 5q6 5 12 0"/></g>`;
  const jar = (x, y, lid) => `<g transform="translate(${x} ${y})"><path fill="#cf7a3c" d="M-15 0Q-34-34-15-52H15Q34-34 15 0Z"/><path fill="none" d="M-27-32H27M-26-24H26"/><path fill="#cf7a3c" d="M-19-58h38v7h-38z"/>${lid ? '<path fill="#a85a24" d="M-20-60q20-14 40 0zM-4-68h8v-6h-8z"/>' : '<ellipse cy="-57" rx="17" ry="4" fill="#140e0b"/>'}</g>`;
  const bee = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="-2" cy="-6" rx="4" ry="6" fill="#dfeaf0"/><ellipse rx="8" ry="5" fill="#f0b83c"/><path d="M-2-5v10M3-4v8"/></g>`;
  const flame = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path fill="#e0602a" d="M-16 0Q-26-26-6-46Q-6-32 4-28Q6-40 0-54Q26-34 16 0Z"/><path fill="#f7c33c" d="M-7 0Q-12-14 0-24Q12-14 7 0Z"/></g>`;
  const sandal = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><path fill="#8a5a30" d="M-12 0q-2-6 6-6h12q8 0 7 6z"/><path fill="none" d="M-4-6q4-8 9 0"/></g>`;
  const tree = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path fill="#7a5230" d="M-5 0V-22H5V0Z"/><path fill="#4d6b3a" d="M0-96L-26-56H-14L-34-18H34L14-56H26Z"/></g>`;
  const text = (x, y, s, z = 13, c = IN) => `<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" stroke="none" font-family="Georgia,serif" font-style="italic" font-size="${z}">${s}</text>`;
  const HOME = '<rect width="320" height="240" fill="#ead9bd"/><path fill="#cf7a3c" d="M0 0h320v20H0z"/><path fill="none" stroke="#f3ecdc" stroke-width="3" d="M4 10h12v6h-6M34 10h12v6h-6M64 10h12v6h-6M94 10h12v6h-6M124 10h12v6h-6M154 10h12v6h-6M184 10h12v6h-6M214 10h12v6h-6M244 10h12v6h-6M274 10h12v6h-6M304 10h12v6h-6"/><path fill="#b98455" d="M0 204h320v36H0z"/>';
  const PALACE = '<rect width="320" height="240" fill="#d9b48f"/><path fill="#a33a2a" d="M0 0h320v26H0z"/><g fill="#f3ecdc"><path d="M14 26h26v178H14zM280 26h26v178h-26zM8 26h38v10H8zM274 26h38v10h-38z"/></g><path fill="#8a5a40" d="M0 204h320v36H0z"/>';
  const HILL = '<rect width="320" height="240" fill="#a9c4cf"/><path fill="#8d9a7a" d="M-5 150L70 60 130 120 200 40 325 150V240H-5Z"/><path fill="#5f7a48" d="M-5 180Q100 150 200 172T325 166V245H-5Z"/>';
  const STREET = '<rect width="320" height="240" fill="#bcd0d4"/><path fill="#f3ecdc" d="M150 60h170v146H150z"/><path fill="#cf7a3c" d="M140 60L235 24 330 60Z"/><path fill="#6b4226" d="M212 122h48v84h-48z"/><path fill="#cdb48c" d="M0 204h320v36H0z"/>';

  function picture(s, f, now) {
    const p = [], add = (...x) => p.push(...x), w = now && now.id, hurt = s ? f : null;
    const M = (x, o = {}) => man(x, 212, { hurt, ...o }), W = (x, o) => woman(x, 212, o);
    const first = { gold: f.looks === 'gold', crown: f.looks === 'goddess', flowers: f.looks === 'neighbour' };
    if (!s) add(HOME, M(92, { happy: 1 }), '<rect x="180" y="60" width="104" height="128" rx="4" fill="#fffaf2"/>', text(232, 84, 'ORDER FORM', 13), text(232, 112, 'One Woman', 15), text(232, 132, '(Perfect)', 15), '<path fill="none" d="M194 152h76M194 168h76"/>');
    else if (s.serious) add('<rect width="320" height="240" fill="#2a211d"/><circle cx="160" cy="86" r="30" fill="#cf7a3c" stroke="none"/><path fill="none" stroke="#cf7a3c" d="M160 40V22M206 86h18M96 86h18M193 53l12-12M127 53l-12-12"/><path fill="#140e0b" stroke="none" d="M0 180Q160 158 320 180V240H0Z"/>');
    else if (s.quick) add('<rect width="320" height="240" fill="#6b4a3a"/><path fill="#3a2a22" d="M200 60h100v144H200z"/>', flame(250, 200, 1.6), '<path fill="#4a3a32" d="M0 204h320v36H0z"/><path fill="#8d8a84" d="M130 204v-20h-16v-16h64v16h-16v20z"/>', M(56, { happy: 1 }), man(196, 212, { hurt: 0 }).replace('#cf7a3c', '#7a3a24'), '<path fill="none" stroke-width="5" stroke="#8a5a30" d="M224 186l16-34"/><path fill="#8d8a84" d="M228 140l22 10-5 11-22-10z"/>');
    else if (s.day) { const k = f[s.day];
      if (k === 'gold') add(STREET, M(80), W(236, { ...first, brow: 1 }), '<path fill="#8a5a30" d="M120 188h56v6h-56zM126 194v14M170 194v14"/>');
      else if (k === 'silent') add(HOME, flame(290, 204, 1.7), flame(150, 204, 1.2), flame(26, 204, 1.4), M(96, { arms: 'up' }), W(222, { ...first, brow: 1 }), flame(180, 22, .7));
      else if (k === 'smiling') add('<rect width="320" height="240" fill="#1d1a2a"/>', '<g fill="#fff"><circle cx="212" cy="104" r="10"/><circle cx="246" cy="104" r="10"/></g><circle cx="209" cy="106" r="4" fill="#140e0b"/><circle cx="243" cy="106" r="4" fill="#140e0b"/><path fill="#fff" d="M196 134Q229 172 262 134Z"/>', M(84, { arms: 'up' }), '<path fill="#6f8f8a" d="M30 168h110v60H30z"/>');
      else { add(HOME);
        if (k === 'goddess') add('<g transform="translate(150 212)"><path fill="#fff" d="M-20-10v-24h34v24zM14-34l12-12 10 8-6 14H14z"/><path fill="none" d="M-14-10V2M8-10V2M26-46q-2-12-12-10"/><circle cx="26" cy="-36" r="1.6"/></g>');
        if (k === 'neighbour') add(man(150, 212, { happy: 1 }).replace('#cf7a3c', '#4d7d68'), woman(284, 212, { c: '#8d8a84', brow: 1 }));
        if (k === 'agrees') add(...[0, 1, 2, 3, 4].map(i => `<g transform="translate(${126 + (i % 3) * 30} ${200 - Math.floor(i / 3) * 34 - (i % 3) * 3})"><path fill="#8a5a30" d="M-18-6h36l-7 12h-22z"/><path fill="#fff" d="M0-30v22h13z"/></g>`));
        if (k === 'praise') add(text(262, 70, 'clap', 18), text(196, 58, 'clap', 15), text(284, 98, 'clap', 14));
        if (k === 'hide') add('<path fill="#fffaf2" d="M130 60h60v72h-60z"/>', text(160, 86, 'RENT', 15), text(160, 108, 'due now', 13));
        if (k === 'none') add('<path fill="#fffaf2" d="M24 32h122v42H88l-6 14-6-14H24z"/>', text(85, 58, 'So the goat says…', 14));
        if (k === 'never') add('<path fill="#fffaf2" d="M264 96h44v106h-44z"/><path fill="none" d="M270 108h32M270 120h32M270 132h32M270 144h32M270 156h32M270 168h32M270 180h32"/>');
        add(M(84, { hurt: f }), W(224, { ...first, smile: k === 'praise', arms: k === 'praise' ? 'up' : '', brow: k !== 'praise' }));
        if (k === 'worries') add(...[0, 1, 2, 3, 4].map(i => `<path fill="${['#6f8f8a', '#cf7a3c', '#a86a8c'][i % 3]}" d="M${50 + i * 2} ${198 - i * 13}h${68 - i * 4}v14h${-68 + i * 4}z"/>`));
        if (k === 'sandals') add(...Array.from({ length: 24 }, (_, i) => sandal(16 + (i * 41) % 292, 232 - (i * 17) % 26, (i * 53) % 60 - 30))); } }
    else if (s.key === 'stamp') add(HOME, M(84, { arms: w ? 'up' : '' }), W(224, { ...first, brow: 1, arms: 'hip', stamp: w && STAMP[w] }));
    else if (/^animal/.test(s.key)) { if (!w) add('<rect width="320" height="240" fill="#c9a87c"/><path fill="#8a5a30" d="M150 74h160v7H150zM150 128h160v7H150zM0 204h320v36H0z"/>', ...['pig', 'fox', 'dog', 'monkey', 'donkey', 'horse'].map((a, i) => `<g transform="translate(${180 + (i % 3) * 50} ${(i > 2 ? 128 : 74) + 50}) scale(.62)"><circle cy="-86" r="16" fill="${['#e8a9a0', '#cf5a2c', '#a87a4c', '#b98455', '#8d8a84', '#7a4a26'][i]}" transform="translate(0 -10)"/><g transform="translate(0 -8)">${EARS[a].split('<path fill="#cf5a2c" d="M22-10')[0].split('<path fill="none" stroke="#7a5230" stroke-width="5"')[0].split('<path fill="#7a4a26" d="M12-104')[0]}</g>${dots(0, -100)}</g>`), text(230, 24, 'NO REFUNDS', 17), M(76, { happy: 1 }));
      else { add(HOME);
        if (w === 'pig') add('<path fill="#7a5a3a" d="M120 212q8-40 36-26q22-18 34 26z"/>', sandal(150, 188, 20));
        if (w === 'fox') add('<g fill="#f0c03c">' + [0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${146 + (i % 2) * 22}" cy="${206 - Math.floor(i / 2) * 9}" rx="11" ry="5"/>`).join('') + '</g>');
        if (w === 'dog') add(text(164, 70, 'WOOF', 24), text(286, 60, 'woof', 15));
        if (w === 'sea') add('<g transform="translate(160 176) rotate(-8)"><path fill="#8a5a30" d="M-34-6h68l-14 20h-40z"/><path fill="#fff" d="M0-52v44h26z"/></g>');
        if (w === 'weasel') add('<path fill="#f3ecdc" d="M128 160h52v14h-6v36h-40v-36h-6z"/>', text(154, 196, 'altar', 13));
        if (w === 'monkey') add('<path fill="none" d="M196 60l6 10M214 54v12M232 60l-6 10"/>');
        add(M(82, { arms: w === 'sea' || w === 'dog' ? 'up' : '' }), W(236, { kind: w, arms: w === 'monkey' ? 'up' : 'hip', brow: 1, smile: w === 'monkey' || w === 'fox' }));
        if (w === 'horse') add('<path fill="#8a5a30" d="M106 176h24v6h-24zM108 182v8M113 182v8M118 182v8M123 182v8"/>');
        if (w === 'sea') add('<path fill="#3f7285" opacity=".85" d="M0 196q20-12 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0V240H0Z"/>'); } }
    else if (s.key === 'bee') { if (w) add(STREET, W(236, { kind: 'bee', arms: 'hip', brow: 1 }), M(74, { arms: w === 'couch' ? '' : 'up' }), w === 'couch' ? '<path fill="#a86a8c" d="M44 206h60q8 14 0 18H44q-8-6 0-18z"/>' : '', ...[[130, 70], [160, 110], [112, 116], [180, 60], [140, 150], [290, 100], [196, 96]].map(b => bee(...b)));
      else add(HOME, W(230, { kind: 'bee', smile: 1 }), M(84, { happy: 1 }), bee(150, 80), bee(168, 116), bee(284, 70)); }
    else if (s.key === 'gift') add(STREET, '<path fill="#fffaf2" d="M172 112h72v96h-72z"/><path fill="#b5302a" d="M202 112h12v96h-12zM172 148h72v11h-72z"/><path fill="#b5302a" d="M208 112q-30-6-20-22q16 0 20 22q4-22 20-22q10 16-20 22z"/>', M(84, { happy: 1 }), man(288, 212, {}).replace('#cf7a3c', '#e0b040'), '<path fill="#e0b040" d="M268 106q20-20 40 0z"/><path fill="#fff" d="M266 102q-16-4-14-18q12 2 18 14zM310 102q16-4 14-18q-12 2-18 14z"/>');
    else if (s.key === 'jar' || s.k === 'catch') { add(HOME, M(76, { arms: w ? 'up' : '', happy: !w }), jar(160, 214, !w), W(244, { crown: 1, flowers: 1, brow: 1, arms: w ? 'hip' : '', c: '#fffaf2' })); if (w === 'done') add(jar(160, 214, 1), text(160, 124, 'knock knock', 14)); else if (w) add(evil(130, 90), evil(176, 60, .9), evil(200, 110, .8), evil(36, 60, .8), evil(290, 60, .8)); }
    else if (s.key === 'queen') add(PALACE, w === 'nothing' ? '<path fill="#6b2a3a" d="M44 40h44v166H44z"/><circle cx="92" cy="86" r="11" fill="#e9c39c"/><path fill="none" stroke="#e9c39c" stroke-width="5" d="M90 124l14-14"/>' + dots(94, 84) : '', w === 'modest' ? [150, 178].map(x => `<g transform="translate(${x} 212)"><path fill="#a33a2a" d="M-12 0l4-52h16l4 52z"/><circle cy="-62" r="10" fill="#e9c39c"/><path fill="#e0b040" d="M-11-62q0-16 11-16t11 16h-5v-5h-12v5z"/></g>`).join('') : '', M(w === 'nothing' ? 150 : 96, { happy: 1 }), W(238, { crown: 1, c: '#7a2a4a', smile: 1 }), w === 'listens' ? '<path fill="#fffaf2" d="M180 140h34v44h-34z"/><path fill="none" d="M185 150h24M185 160h24M185 170h16"/>' : '');
    else if (s.key === 'bath') add(PALACE, w === 'year' ? '<path fill="#bcd0d4" d="M110 50h70v80h-70z"/>' : '', w === 'in' || w === 'check' || !w ? (w === 'in' ? man(130, 204, { hurt, arms: 'up' }) : M(66, { happy: 1 })) + '<path fill="#8fbccb" d="M96 176h84v8H96z"/><path fill="#cf7a3c" d="M88 180h100l-12 40h-76z"/>' : '<g transform="rotate(100 146 100)">' + man(150, 140, { hurt, arms: 'up' }) + '</g>', w === 'in' ? '<g fill="none" stroke="#5a4636" stroke-width="1.5"><path d="M92 96l70 90M112 82l64 84M136 82l46 66M184 96l-74 90M168 82l-74 88M146 80l-54 66"/></g>' : '', W(242, { crown: 1, c: '#7a2a4a', smile: !w, brow: !!w, arms: w ? 'hip' : '' }));
    else if (s.key === 'angry' || s.key === 'sorry') add(PALACE, man(104, 212, {}).replace('#cf7a3c', '#e0b040'), M(60, { happy: s.key === 'sorry' }), W(236, { c: '#4a3a6a', arms: s.key === 'angry' ? 'up' : '', brow: s.key === 'angry', smile: 0 }), s.key === 'sorry' && w !== 'tears' ? '<g fill="#8fbccb" stroke-width="1.5"><path d="M228 130q-4 7 0 8q4-1 0-8zM246 134q-4 7 0 8q4-1 0-8z"/></g>' : '', w === 'chair' ? '<g transform="translate(160 90) rotate(40)"><path fill="#8a5a30" d="M-12 0h26v6h-26zM-12 0v-26h5v26M-10 6v18M12 6v18"/></g>' : '', w === 'book' ? '<path fill="#fffaf2" d="M150 140h44v56h-44z"/>' + text(172, 164, 'Chapter', 11) + text(172, 180, 'One', 11) : '');
    else if (s.key === 'disguise') { if (!w) add(STREET, text(66, 40, '(nobody)', 17), M(90)); else add(HILL, tree(280, 190), tree(40, 184, .8), w === 'bush' ? '<g fill="#5b7d3a"><circle cx="140" cy="180" r="32"/><circle cx="180" cy="176" r="34"/><circle cx="160" cy="146" r="32"/></g>' + dots(160, 150) + '<path fill="#4a2f1d" d="M148 162q12 26 24 0q-12 6-24 0z"/><path fill="none" d="M150 220v10M172 220v10"/>' : w === 'deer' ? man(160, 220, { hurt }) + '<path fill="none" stroke="#8a5a30" stroke-width="5" d="M148 112l-14-26M140 98l-14 0M172 112l14-26M180 98l14 0"/><g fill="#fff" stroke="none"><circle cx="152" cy="204" r="3"/><circle cx="168" cy="198" r="3"/><circle cx="160" cy="210" r="3"/></g>' : man(160, 220, { hurt, dress: 1 })); }
    else if (s.key === 'spy') { add(HILL, tree(290, 180, .9), tree(24, 180, .8)); [[186, 206, '#6f8f8a'], [232, 214, '#cf7a3c'], [276, 220, '#a86a8c']].forEach(([x, y, c]) => add(woman(x, y, { c, arms: w ? 'hip' : 'up', brow: !!w, smile: !w, flowers: 1 }))); add(w === 'tree' ? '<path fill="none" stroke="#7a5230" stroke-width="8" d="M40 226Q50 120 112 150"/>' + man(112, 224, { hurt, arms: 'up' }) : man(76, 222, { hurt, dress: f.disguise === 'dress', arms: w ? 'up' : '' })); }
    else if (s.key === 'answer') add(HILL, woman(296, 200, { kind: 'bee', brow: 1 }), woman(142, 198, { kind: f.animal1, c: '#cf7a3c', brow: 1 }), woman(250, 198, { kind: f.animal2, c: '#a86a8c', brow: 1 }), woman(196, 214, { ...first, brow: 1, arms: 'hip', stamp: STAMP[f.stamp] }), man(56, 222, { hurt, dress: f.disguise === 'dress', arms: w ? '' : 'up' }));
    else if (s.key === 'torn') { add(HILL);
      const W1 = [[46, 216, { ...first, stamp: STAMP[f.stamp] }], [112, 206, { kind: f.animal1, c: '#cf7a3c' }], [214, 206, { kind: f.animal2, c: '#a86a8c' }], [278, 216, { kind: 'bee' }]];
      if (!w) add(...W1.map(([x, y, o], i) => woman([42, 104, 218, 282][i], y, { ...o, brow: 1 })), man(161, 196, { hurt, dress: f.disguise === 'dress', arms: 'out' }));
      else { if (w === 'calmly') add(tree(162, 176, 1.1)); add(...W1.map(([x, y, o]) => woman(x, y, { ...o, arms: 'up', smile: 1 })), arm(16, 98, -20), arm(140, 88, 24), w === 'legs' ? leg(150, 186, 34) + leg(182, 188, -24) : leg(184, 86, -16) + leg(306, 96, 14), tunic(162, w === 'legs' ? 160 : 232, w === 'legs' ? 8 : 86), w === 'calmly' ? head(162, 62, 12, { hurt }) : w === 'rolling' ? '<path fill="none" stroke-dasharray="3 7" d="M128 172q20-18 38-8"/>' + head(182, 186, 100, { hurt }) : head(162, 46, -14, { hurt })); } }
    else add('<rect width="320" height="240" fill="#2a2233"/><path fill="#1a1420" d="M0 0h320v30l-24 26-18-22-30 34-26-36-34 20-28-22-36 32-30-34-34 24-28-22-32 20z"/><path fill="#463a52" d="M0 200q160-16 320 0v40H0z"/>', tunic(70, 216, 80), leg(140, 176, 70), leg(60, 176, -60), arm(112, 178, 40), arm(40, 196, -80), head(92, 152, -8, { hurt }), jar(236, 218, 1), text(236, 112, '“I’m not that sort', 15, '#f3ecdc'), text(236, 130, 'of hope.”', 15, '#f3ecdc'));
    if (s && !s.serious && s.r > 2 && s.k === 'ask' && f.loose && f.loose[s.r - 3] && !w && /queen|angry|disguise/.test(s.key)) add(evil(s.key === 'disguise' ? 40 : 160, 76, .9));   // the evil that turned up
    return `<svg viewBox="0 0 320 240" role="img" aria-label="Misogynes of Athens and his latest problem"><g stroke="#140e0b" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${p.join('')}</g></svg>`;
  }

  // ---------- the game in progress: S.at = step, S.f = the choices, S.now = the result on screen, S.said = Hephaestus' last remark
  let saved, S, focusNext = false;
  const save = () => { saved.run = S; try { localStorage.setItem(KEY(), JSON.stringify(saved)); } catch (e) {} };
  const begin = () => { S = { at: 0, f: {}, now: null, said: '', open: true }; };
  const found = id => { saved.found = [...new Set((saved.found || []).concat(id))]; };
  function startAt(r) {   // open one round: keep the choices already made, fill in the missing ones
    const f = {}, at = STEPS.findIndex(s => s.r === r);
    STEPS.slice(0, at).forEach(s => { const k = s.k === 'catch' ? 'loose' : s.key; if (k && S.f[k]) f[k] = S.f[k]; });
    STEPS.slice(0, at).forEach(s => { if (s.k === 'ask' && !f[s.key]) f[s.key] = any(optsOf(s, f))[1]; if (s.k === 'catch' && (f.loose || []).length !== 3) f.loose = Object.keys(EVILS).sort(() => Math.random() - .5).slice(0, 3); });
    S = { at, f, now: null, said: '', open: false };
  }
  const gone = () => STEPS.filter((s, i) => s.gone && (i < S.at || (i === S.at && S.now && S.now.id !== 'catching'))).length;
  const paras = t => t.split('\n').filter(Boolean).map(x => `<p class="pw-tell">${esc(x)}</p>`).join('');
  const bar = () => `<div class="pw-bar"><span>Round <b>${STEPS[S.at].r + 1}</b> of 6: ${ROUNDS[STEPS[S.at].r]}</span>${STEPS[S.at].serious ? '</div>' : `<span>Wives gone: <b>${gone()}</b></span><span>Times it was your fault: <b>0</b></span><span>Disasters found: <b>${(saved.found || []).length}</b> of ${ALL.length}</span></div>`}`;
  const secs = p => p.map(n => `<a href="../${n.replace('.', '-')}/" target="_blank">${n}</a>`).join(', ');
  function boxes(r) {
    const b = BOX[r](S.f);
    return `<div class="pw-real"><b>${esc(b.h)}</b><p>${esc(b.x)}</p>${b.t ? `<p>${esc(b.t)}</p>` : ''}<p class="pw-small">Read more in section ${secs(b.p)}</p></div>
      <blockquote class="pw-quote">“${esc(b.q)}”<small>A real Greek man wrote this: ${esc(b.s)}.</small></blockquote>`;
  }
  const foot = () => '<p><button class="pw-link" data-do="restart">Start again</button></p>';

  function paint() {
    const el = $('pw-game'), s = STEPS[S.at], w = S.now, f = S.f; let h;
    const card = (left, pic, rest = '') => bar() + `<section class="pw-card"><div class="pw-top"><div>${left}</div>${pic}</div>${rest}</section>`;
    const next = t => `<button class="pw-go" data-do="next">${esc(t || 'Next')}</button>`;
    const on = () => next(s.r < 5 ? 'On to round ' + (s.r + 2) : 'Next');
    if (S.open) h = `<section class="pw-card"><div class="pw-top"><div><h2 tabindex="-1">Congratulations! You are a man</h2><p class="pw-tell">You are Misogynes of Athens. You are right about everything, and for some reason you are not married.</p><p class="pw-tell">So you have decided to order the perfect woman. How hard can it be?</p><button class="pw-go" data-do="open">Order one</button>${(saved.found || []).length ? `<p class="pw-small">Disasters found so far: ${saved.found.length} of ${ALL.length}</p>` : ''}</div>${picture(null, {})}</div></section>`;
    else if (s.k === 'end') h = card(`<h2 tabindex="-1">You arrive in the Underworld</h2><p class="pw-tell">Your head gets there first. The rest of you comes later, in a sack. “It wasn’t my fault,” says your head. “Perhaps the next one will be perfect.”</p><p class="pw-tell">Somebody has put the jar in the sack too. Something knocks inside it. It’s Hope. “No,” she says. “I’m not that sort of hope.”</p><p class="pw-tell">There never was a perfect woman. You made her up. All the others were real.</p><button class="pw-go" data-do="restart">Put yourself back together</button>`, picture(s, f),
        `<h2>Reviews of Misogynes of Athens</h2><ul class="pw-rev">${reviews(f).map(r => `<li><b>${esc(r[0])}</b><span aria-label="one star out of five">★☆☆☆☆</span><br>${esc(r[1])}</li>`).join('')}</ul>${boxes(5)}`)
      + `<section class="pw-card"><h2>The theory was there all along</h2><ul class="pw-the">${THEORY(f).map(t => `<li><b>${esc(t[0])}:</b> ${esc(t[1])} <span class="pw-small">(Section ${secs([t[2]])})</span></li>`).join('')}</ul></section>`;
    else if (s.k === 'tell') { const t = s.tell(f); h = card(`${s.day === 'looks' && S.said ? `<p class="pw-said">${esc(S.said)} She arrives on Monday.</p>` : ''}<h2 tabindex="-1">${esc(t[0])}</h2>${paras(t[1])}${s.box ? '' : next(s.btn)}`, picture(s, f), s.box ? boxes(s.r) + on() : '') + foot(); }
    else if (s.k === 'catch') { const c = f.caught || [];
      if (w && w.id === 'done') h = card(`<h2 tabindex="-1">You slam the lid on</h2><p class="pw-tell">${esc(EVILS[c[2]][1])}</p><p class="pw-tell">Something small is still knocking in there. “I’m Hope,” it says. “I’m the nice one.” You sit on the lid.</p><p class="pw-tell">${esc(f.loose.map(e => EVILS[e][0]).join(', ').replace(/, ([^,]*)$/, ' and $1'))} got away. They live with you now. You tell Pandora that it is all her fault. She shuts your fingers in the jar with the other three, and leaves.</p>`, picture(s, f, w), boxes(2) + on());
      else h = bar() + `<section class="pw-card"><h2 tabindex="-1">The evils are out!</h2><p class="pw-tell" aria-live="polite">${c.length ? esc(EVILS[c[c.length - 1]][1]) + ` ${3 - c.length} more.` : 'You only have time to catch three. The others will follow you home. Click the ones that you want back in the jar.'}</p>
        <div class="pw-sky"><svg viewBox="-40 -80 80 84" aria-hidden="true"><g stroke="#140e0b" stroke-width="2">${jar(0, 0, 0)}</g></svg>${Object.keys(EVILS).map((e, i) => c.includes(e) ? '' : `<button class="pw-evil" data-e="${e}" style="left:${[4, 30, 78, 12, 76, 53][i]}%;top:${[6, 4, 6, 50, 50, 14][i]}%;animation-duration:${[5, 3.6, 4.4, 4, 3.2, 5.6][i]}s;animation-delay:-${i * .9}s"><svg viewBox="-36 -22 72 38" aria-hidden="true"><g stroke="#140e0b" stroke-width="2.2" stroke-linejoin="round">${evil(0, 0)}</g></svg>${esc(EVILS[e][0])}</button>`).join('')}</div></section>`;
      h += foot(); }
    else if (w) { const o = optsOf(s, f).find(x => x[1] === w.id);
      h = card(`<h2 tabindex="-1">${esc(o[2])}</h2>${paras(o[3])}${o[4] ? `<blockquote class="pw-quote">“${esc(o[4].q)}”<small>${esc(o[4].s)}.</small></blockquote>` : ''}${s.box ? '' : next()}`, picture(s, f, w), s.box ? boxes(s.r) + on() : '') + foot(); }
    else { const a = s.ask(f), l = optsOf(s, f), many = l.length > 4, btns = `<div class="pw-btns${many ? ' many' : ''}">${l.map(o => `<button data-a="${o[1]}">${esc(o[0])}</button>`).join('')}</div>`;
      h = card(`${S.said ? `<p class="pw-said">${esc(S.said)}</p>` : ''}<h2 tabindex="-1">${esc(a[0])}</h2>${paras(a[1])}${many ? '' : btns}`, picture(s, f), many ? btns : '') + (S.at ? foot() : ''); }
    el.classList.remove('pw-moved'); el.innerHTML = h;
    if (focusNext) { el.querySelector('h2').focus({ preventScroll: true }); const y = el.getBoundingClientRect().top; if (y < 0 || y > innerHeight / 2) window.scrollTo(0, y + window.scrollY - 10); }
  }

  $('pw-game').addEventListener('mousemove', e => { if (e.movementX || e.movementY) $('pw-game').classList.add('pw-moved'); });
  $('pw-game').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset.do, s = STEPS[S.at];
    if (d === 'open') S.open = false;
    else if (d === 'restart') { begin(); S.open = false; }
    else if (d === 'next') { S.at++; S.now = null; if (s.day || !s.quick) S.said = ''; if (STEPS[S.at].k === 'catch') { S.f.caught = []; S.f.loose = null; S.now = { id: 'catching' }; } }
    else if (b.dataset.e && s.k === 'catch') { const c = S.f.caught = (S.f.caught || []).concat(b.dataset.e); found('evil:' + b.dataset.e);
      if (c.length === 3) { S.f.loose = Object.keys(EVILS).filter(x => !c.includes(x)).sort(() => Math.random() - .5); S.now = { id: 'done' }; } }
    else if (b.dataset.a && s.k === 'ask' && !S.now && !S.open) { const o = optsOf(s, S.f).find(x => x[1] === b.dataset.a); if (!o) return;
      S.f[s.key] = o[1]; found(idOf(s, o[1]));
      if (s.quick) { S.said = o[3]; S.at++; } else S.now = { id: o[1] }; }
    else return;
    save(); focusNext = true; paint();
  });

  let owner = null;
  function open() {
    owner = KEY(); saved = load(); if (saved.run && STEPS[saved.run.at] && saved.run.f) S = saved.run; else begin();
    const r = +location.hash.slice(1) - 1;
    if (ROUNDS[r] && !(STEPS[S.at].r === r && !S.open)) { if (r) startAt(r); else begin(); save(); }
    focusNext = false; paint();
  }
  open();
  window.addEventListener('hashchange', open);
  if (window.SP && SP.ready) SP.ready.push(() => { if (KEY() !== owner) open(); });   // signed in as someone else
  window.PW = { STEPS, ALL, BOX, ANIMALS, EVILS, picture, state: () => S };   // for the test
})();
