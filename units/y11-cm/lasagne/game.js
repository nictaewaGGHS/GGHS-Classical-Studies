/* Creation Myths (Year 11): "In the Beginning, There Was Lasagne", a click-only pick-a-path story. You are the creator. Dec 2026.
   NODES = the choices, in order, two for each of the six CHAPTERS. Each has ask(f) and three opts: [button words, result].
   A result is an outcome, or a list of outcomes (fate picks one). An outcome has:
     t title, x what happens, m the line it adds to the student's own myth, set: things later chapters remember (f),
     dead: a dead end (the universe stops; go back one step and choose again), end: an ENDINGS id.
   pasta: 1 counts towards the secret ending: the pasta choice in all six chapters, then the Flying Spaghetti Monster.
   REAL = the true Greek and Norse stories shown at the end of each chapter (reals() picks which). Checked against pages.txt.
   RANKS go up with endings found; BADGES has five. SIDE says which boxes are Greek (G) or Norse (N): a universe is all Greek, or all
   Norse, when every box in it is. Q = one question on each true story, for the True Believer badge (the secret ending has none).
   Saved on this device only: the story in progress, endings found, stories met and answered. No server, no marking. */
(() => {
  const $ = id => document.getElementById(id), me = document.currentScript;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KEY = () => 'lz_' + ((window.SP && SP.who && SP.who()) || 'guest');
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY())) || {}; } catch (e) { return {}; } };

  const CHAPTERS = ['The Beginning', 'The First Beings', 'Making the World', 'The Family Problem', 'Evil Arrives', 'The Great Battle'];

  // The ones you can collect. The last is secret.
  const ENDINGS = {
    zeus: 'Zeus Would Be Proud',
    shoe: 'Saved by a Shoe',
    nobody: 'Nobody Was There to See It',
    ragnarok: 'Ragnarok, But Worse',
    lunch: 'Overthrown by Your Own Lunch',
    sickle: 'Cut Down by the Children',
    plant: 'Beaten by a Small Plant',
    parking: 'Evil Got Promoted',
    mould: 'The Mould Is in Charge Now',
    volcano: 'The Volcano Went Off',
    dinner: 'Everyone Stayed for Dinner',
    ate: 'You Ate the Universe',
    tree: 'You Hid in a Tree',
    fsm: 'Touched by His Noodly Appendage'
  };
  const ends = id => ({ end: id, t: ENDINGS[id] });

  // What the last battle is like, worked out from everything the student did
  const strength = f => (f.hands ? 1 : 0) + (f.shoe ? 1 : 0) + (f.athena ? 1 : 0) + (f.strong ? 1 : 0) + (f.evil === 'tied' ? 1 : 0) + (f.kids === 'peace' ? 1 : 0);
  const chance = f => Math.min(.85, .25 + .15 * strength(f));
  const WIN = f => f.people === 'none' ? Object.assign(ends('nobody'), { x: 'You win! It is the greatest victory there has ever been. You turn round to take a bow. There is nobody there. You never made any people. You clap for yourself for a bit, and then you go home.', m: 'The Creator won the greatest battle of all time, and nobody saw it, because there was nobody.' })
    : f.shoe ? Object.assign(ends('shoe'), { x: 'Something with an enormous mouth comes to swallow you. You put your enormous shoe in it. The mouth can’t shut. Everyone who laughed at the shoe says that they always liked the shoe.', m: 'The Creator won the last battle with one very large shoe, and that is why people respect shoes.' })
    : Object.assign(ends('zeus'), { x: 'You throw lightning until your arm hurts. Your enemies fall into a pit and you put a lid on it. Now you are the king of everything, and you get to write down what happened. In your version you are much taller.', m: 'The Creator won, locked everyone in a pit, and ruled forever. This story was written by the Creator.' });
  const LOSE = f => [
    f.ate && Object.assign(ends('lunch'), { x: 'You raise your arm to throw the lightning. Your stomach says, “Now!” Every child you ever ate climbs out at once. They have been in there for years. They have been planning.', m: 'Then everyone the Creator had ever eaten came back out, and the Creator was overthrown by lunch.' }),
    f.kids === 'sickle' && Object.assign(ends('sickle'), { x: 'You are so busy with the monsters that you forget to look behind you. Your youngest is there with a very large sickle. It is all over quickly. The prophecy says, “Well, I did tell you.”', m: 'The youngest child crept up with a sickle, and that was the end of the Creator’s time in charge.' }),
    f.evil === 'plant' && Object.assign(ends('plant'), { x: 'Swords bounce off you. Rocks bounce off you. A whole bear bounces off you. Then somebody throws a small plant. You had one job, and it was asking that plant.', m: 'Nothing in the world could hurt the Creator, except for one small plant that nobody had asked.' }),
    f.evil === 'job' && Object.assign(ends('parking'), { x: 'Evil turns up to the battle in a tie. It has been very good at parking. While you were fighting, it was promoted eleven times. Now it is your boss. It would like a word.', m: 'Evil worked hard, was promoted eleven times, and became the Creator’s boss.' }),
    f.bad === 'mould' && Object.assign(ends('mould'), { x: 'The mould doesn’t fight you. It just waits. It has been growing the whole time. By teatime it has covered both armies, and it is making a speech.', m: 'The mould covered everything, and made a speech, and has been in charge ever since.' }),
    (!f.ate && f.kids !== 'sickle' && f.bad !== 'mould' && !['plant', 'job'].includes(f.evil) || f.evil === 'loose') && Object.assign(ends('ragnarok'), { x: 'A wolf swallows the sun. Another wolf swallows the moon. The sea comes in without wiping its feet. You fight very bravely, and you lose. Everything sinks. There is nothing left. You are bored.', m: 'The sun was eaten, the world sank into the sea, and there was nothing again.' })
  ].filter(Boolean);

  const WORLD = f => ({ gap: 'the gap', ice: 'the puddle', pasta: 'the lasagne' }[f.world]);
  const FIRST = f => ({ cow: 'the cow', giant: 'the giants', meatball: 'the meatball' }[f.first]);

  const NODES = [
    // 1 The Beginning
    { ch: 0, id: 'nothing', ask: () => ['There is nothing.', 'There has never been anything. You are bored.'], opts: [
      ['Open a yawning gap', { t: 'You open a gap', x: 'It yawns. That makes you yawn too. There is still nothing, but now the nothing has an edge, and you nearly fall off it.', m: 'In the beginning there was a great yawning Gap, because the Creator was bored.', set: { world: 'gap' } }],
      ['Mix some fire with some ice', { t: 'It drips', x: 'It hisses. It steams. It goes all over the floor, and there wasn’t a floor. One of the drips has eyebrows.', m: 'In the beginning fire met ice, and it made a puddle, and the puddle had eyebrows.', set: { world: 'ice' } }],
      ['Make lasagne', { pasta: 1, t: 'You make lasagne', x: 'First you have to invent the oven, the pasta and the cheese. It takes ages. You turn your back for one minute and the lasagne starts to spread. It doesn’t stop.', m: 'In the beginning there was lasagne, and it spread.', set: { world: 'pasta' } }]] },
    { ch: 0, id: 'dark', ask: f => ['It is very dark.', `You have just walked into ${WORLD(f)}.`], opts: [
      ['Stay in the dark', { dead: 1, t: 'It stays dark', x: 'You sit in the dark forever. The end. It is a very short myth, and nobody wants to act it out in assembly.' }],
      ['Set fire to something', [
        { t: 'You make the sun', x: 'It is beautiful. It is also stuck to your hand. You throw it as far as you can, and it goes round and round. You decide that this was the plan.', m: 'The Creator threw a burning thing into the sky. That is the sun, and it was not an accident.', set: { light: 'sun' } },
        { dead: 1, t: 'You were the only something', x: 'You look around for something to set fire to. The only thing here is you.' }]],
      ['Ask Night and Day to take turns', [
        { t: 'They hate each other', x: 'Night and Day agree to share, as long as they never have to be in the room together. One comes in as the other goes out. They slam the door every time.', m: 'Night and Day agreed to take turns, and they have not spoken since.', set: { light: 'turns' } },
        { t: 'Night does not want to stop', x: 'It is Day’s turn. Night says, “Five more minutes.” That is how winter starts.', m: 'Night would not get out of bed, and that is why there is winter.', set: { light: 'turns' } }]]] },
    // 2 The First Beings
    { ch: 1, id: 'first', ask: f => ['You are lonely.', `You have tried talking to ${WORLD(f)}. It is not a good listener. You decide to make somebody.`], opts: [
      ['Make a meatball', { pasta: 1, t: 'It rolls away', x: 'You make a meatball. It opens one eye, looks at you, and rolls away. An hour later it comes back with friends.', m: 'The first living thing was a meatball. It had one eye and a lot of friends.', set: { first: 'meatball' } }],
      ['Make a cow', { t: 'You make a cow', x: 'You forgot to make grass first, so she licks {world}. On the third day she finds a man in it. He asks if you are the manager.', m: 'The Creator made a cow, and the cow licked the world until a man came out.', set: { first: 'cow' } }],
      ['Lift your arm and see what falls out', [
        { t: 'Two giants fall out', x: 'Two giants climb out of your armpit. They call you Mum. They are hungry. Nobody is ever going to believe this one.', m: 'The first giants came out of the Creator’s armpit, and they were hungry.', set: { first: 'giant' } },
        { dead: 1, t: 'You should have washed', x: 'The first living thing looks out of your armpit. It takes its first breath. It is also its last breath. You decide to start again, after a shower.' }]]] },
    { ch: 1, id: 'boss', ask: f => ['There are quite a lot of them now.', `${{ cow: 'The man from the cow has brought his family.', giant: 'The giants have had more giants.', meatball: 'The meatball has invited everyone.' }[f.first]} They want to know why you are in charge.`], opts: [
      ['“Because I said so.”', { t: 'They write it down', x: 'They write it down. They call it a law. By lunchtime there are four hundred laws, and you have broken three.', m: 'The Creator said, “Because I said so,” and that was the first law.', set: { rule: 'law' } }],
      ['Marry one of them', { t: 'You get married', x: 'You marry the most sensible one. It is a lovely wedding. There are six children by Tuesday.', m: 'The Creator got married, and there were six children by Tuesday.', set: { rule: 'wed' } }],
      ['Fight them all for it', [
        { t: 'You win', x: 'You win, because you made them and you know where they come apart. They give you a hat.', m: 'The Creator fought everyone, and won, and was given a hat.', set: { rule: 'strong', strong: 1 } },
        { dead: 1, t: 'You come second', x: 'You come second. You hand over the universe and go to live in a shed. Nobody writes a myth about who came second.' }]]] },
    // 3 Making the World
    { ch: 2, id: 'make', ask: f => ['Everybody needs somewhere to stand.', `Nobody likes living in ${WORLD(f)}. They would like a world, please.`], opts: [
      ['Make it out of the biggest one', [
        { t: 'The biggest one says yes', x: 'That is how you remember it, anyway. You use the blood for the sea, the bones for the rocks and the skull for the sky. The brains become clouds. When it rains, everybody goes a bit quiet.', m: 'The world was made out of the biggest one, who had said yes. The sky is a skull. Try not to look up.', set: { ground: 'body' } },
        { dead: 1, t: 'The biggest one says no', x: 'You explain your idea. The biggest one listens very carefully. Then the world is made out of you.' }]],
      ['Make it in layers, with cheese on top', { pasta: 1, t: 'You make it in layers', x: 'Pasta for the ground. Sauce for the sea. You put a volcano in the middle, because it needs something in the middle. It is full of beer. You didn’t plan that, but you don’t change it either.', m: 'The world was made in layers, with cheese on top and a beer volcano in the middle.', set: { ground: 'layers', volcano: 1 } }],
      ['Ask the ground to sort itself out', { t: 'The ground has a baby', x: 'The ground thinks about it, and has a baby. It’s a mountain. Then she has the sea, which comes out screaming. Then she has the sky. He lies down on top of everyone and won’t get up.', m: 'The Earth gave birth to the mountains, the sea and the sky, and she was very tired.', set: { ground: 'earth' } }]] },
    { ch: 2, id: 'people', ask: () => ['It’s a nice world.', 'It looks a bit empty. What about some people?'], opts: [
      ['Make them out of trees', { t: 'You make tree people', x: 'You find two tree trunks and give them legs. They are very grateful. They ask you what that thing over there is. It’s a fireplace. They stop being grateful.', m: 'The first people were made from two trees, and they have never liked fireplaces.', set: { people: 'trees' } }],
      ['No people. They only make a mess', { t: 'It is very tidy', x: 'It is very tidy. Nobody drops anything. Nobody builds you a temple, either. You write yourself a birthday card.', m: 'The Creator did not make any people, and it was very tidy, and nobody came.', set: { people: 'none' } }],
      ['Make one out of clay', { t: 'You make her out of clay', x: 'You ask everyone to give her a present. She gets a nice dress, a good voice and a jar. You ask what is in the jar. Everyone suddenly has to be somewhere else.', m: 'The first person was made from clay, and somebody gave her a jar, and nobody would say what was in it.', set: { people: 'clay' } }]] },
    // 4 The Family Problem
    { ch: 3, id: 'kids', ask: f => ['Your youngest is looking at you strangely.', `${f.rule === 'wed' ? 'All six children have grown up.' : 'You have children now. In a myth, nobody asks how.'} A voice from nowhere says that one of them will overthrow you.`], opts: [
      ['Eat them', [
        { t: 'The sixth one is crunchy', x: 'You eat the first one. It goes well. It goes so well that you eat the next four. The sixth one is crunchy, and tastes a lot like a rock. You decide not to think about it.', m: 'The Creator ate the children. The last one was crunchy, and tasted like a rock.', set: { kids: 'eaten', ate: 1, rock: 1 } },
        { t: 'You eat them all', x: 'You eat all of them. That night you can hear singing. They have started a band in there. They are not good, and they only know one song.', m: 'The Creator ate the children, and they started a band in there.', set: { kids: 'eaten', ate: 1 } }]],
      ['Push them all back underground', { t: 'You push them underground', x: 'You push them down and put a mountain on top. It’s lovely and quiet. The ground is not happy with you. She has started making something sharp.', m: 'The Creator pushed the children underground. The Earth was angry, and she made something sharp.', set: { kids: 'sickle' } }],
      ['Have a family meeting', [
        { t: 'Everyone feels heard', x: 'Everyone sits in a circle and says how they feel. There is a talking stick. It works. The prophecy is furious. It has never been so embarrassed.', m: 'The Creator held a family meeting, and it worked, and the prophecy was furious.', set: { kids: 'peace' } },
        { t: 'It lasts nine years', x: 'The meeting lasts nine years. Nobody can agree whose turn it is to talk. Then somebody brings a sickle, and says that it’s for the garden. There is no garden.', m: 'The Creator held a family meeting. It lasted nine years, and somebody brought a sickle.', set: { kids: 'sickle' } }]]] },
    { ch: 3, id: 'dinner', ask: f => ['Dinner is very quiet.', { eaten: 'That’s mostly because you ate everyone. The prophecy has pulled up a chair.', sickle: 'Somebody is sharpening something under the table. The prophecy winks at you.', peace: 'Everyone is being very polite. The prophecy won’t look at you.' }[f.kids]], opts: [
      ['Make everybody spaghetti', { pasta: 1, t: 'Everybody has spaghetti', x: 'It’s one bowl and one very long piece of spaghetti. Everybody starts at a different end. For one whole evening nobody overthrows anybody.', m: 'There was one night of peace, because there was spaghetti.', set: { spag: 1 } }],
      ['Swallow your cleverest friend, to be safe', { t: 'You get a headache', x: 'She goes down arguing. Now she lives in your head and gives you advice. By Thursday the headache is terrible. Then your head opens, and a woman in full armour climbs out and asks who is winning.', m: 'The Creator swallowed a clever friend, and a woman in armour climbed out of the Creator’s head.', set: { athena: 1 } }],
      ['Go to bed early', f => f.kids === 'sickle'
        ? { dead: 1, t: 'You are overthrown in your pyjamas', x: 'You forgot about the sickle. It’s a very sharp sickle. You are overthrown in your pyjamas, and everyone sees the pyjamas.' }
        : { t: 'Nothing happens', x: 'You lie awake and wait for something terrible to happen. Nothing does. In the morning you are so tired that you put the moon in upside down.', m: 'The Creator did not sleep, and in the morning put the moon in upside down.', set: { tired: 1 } }]] },
    // 5 Evil Arrives
    { ch: 4, id: 'evil', ask: () => ['Everything is going really well.', 'Everybody is happy. This can’t last.'], opts: [
      [f => f.people === 'clay' ? 'Open that jar' : 'Open the jar marked DO NOT OPEN', { t: 'You open the jar', x: 'Out come sickness, old age and group projects. You slam the lid back on. Something small is still in there, knocking. It says that its name is Hope. You are not falling for that.', m: 'The jar was opened, and out came sickness, old age and group projects. Only Hope stayed in the jar.', set: { bad: 'jar' } }],
      ['Ask the charming stranger to stay', [
        { t: 'He’s so funny', x: 'He is so funny. Everybody loves him. He tells jokes, he turns into a fish, and he asks if there’s anything in the world that could hurt you. Just out of interest.', m: 'A charming stranger came to stay. He was very funny, and he asked a lot of questions.', set: { bad: 'trickster' } },
        { dead: 1, t: 'He knows a game', x: 'He says that he knows a really good game. Everybody throws things at you and you see what happens. This is what happens.' }]],
      ['Look at what’s left from dinner', { pasta: 1, t: 'The leftovers look back', x: 'You forgot about them. They have gone mouldy. The mould has opinions. It has a list of opinions, and it would like to start with you.', m: 'Evil grew at the back of the fridge. It was mould, and it had opinions.', set: { bad: 'mould' } }]] },
    { ch: 4, id: 'deal', ask: f => ['Evil has moved in.', { jar: 'Everybody has a cold. The group project is due tomorrow.', trickster: 'The charming stranger has sold your chair, and you were sitting on it.', mould: 'The mould has started a school newspaper. You are on the front page.' }[f.bad]], opts: [
      ['Tie it up', [
        { t: 'The knot holds', x: 'You tie evil to a rock. It is very cross. Whenever it wriggles, the whole world shakes and somebody drops a plate.', m: 'Evil was tied to a rock. When it wriggles, there are earthquakes.', set: { evil: 'tied' } },
        { t: 'It was not a good knot', x: 'You tie evil to a rock. You are quite proud of the knot. In the morning there’s no evil. There’s no rock, either.', m: 'Evil was tied to a rock, and then it left, and it took the rock.', set: { evil: 'loose' } }]],
      ['Give it a job', { t: 'You put evil in charge of parking', x: 'It’s a natural. There are no parking spaces now, only fines. Nobody has even invented the car.', m: 'The Creator put evil in charge of parking, and it was very good at it.', set: { evil: 'job' } }],
      ['Make everything promise not to hurt you', { t: 'Everything promises', x: 'You ask fire. You ask iron. You ask every single bear. They all promise. There’s one small plant that you don’t bother with. It looks at you. It is only a plant.', m: 'Everything in the world promised not to hurt the Creator, except for one small plant.', set: { evil: 'plant' } }]] },
    // 6 The Great Battle
    { ch: 5, id: 'ready', ask: f => ['Far away, somebody blows a horn.', `Everybody you have ever annoyed is coming. It’s quite a long line. ${f.tired ? 'You wish you’d slept.' : 'You have one night to get ready.'}`], opts: [
      ['Make one enormous shoe', { t: 'You make a shoe', x: 'You sit up all night and make one enormous shoe. Everyone is very kind about it. Nobody asks where the other one is.', m: 'On the night before the battle, the Creator made one enormous shoe.', set: { shoe: 1 } }],
      ['Hide in a tree', [
        Object.assign(ends('tree'), { x: 'You climb inside a tree and shut your eyes. There’s a lot of noise. Then there isn’t. When you come out, everyone has gone, the grass is very green and it’s all yours. You did nothing, and you won.', m: 'There was a terrible battle, and the Creator hid in a tree until it was over. Then there was a new green world.' }),
        { t: 'The tree is full', x: 'There are already forty people in the tree. They all had the same idea. They tell you that you can’t come in, because you’re the one who has to do the battle.', m: 'The Creator tried to hide in a tree, but the tree was full.', set: { hid: 1 } }]],
      ['Let some prisoners out to help you', { t: 'Three giants, three hundred hands', x: 'You find three giants in the basement. They have a hundred hands each. They will help you if you say sorry, so you say sorry. Then you have to shake hands. It takes until morning.', m: 'The Creator let out three giants with a hundred hands each, and shook every hand.', set: { hands: 1 } }]] },
    { ch: 5, id: 'battle', ask: f => ['They are here.', `${[
        f.rock && 'The “rock” you ate has turned up, all grown up, and it wasn’t a rock.', f.ate && !f.rock && 'Your stomach is singing its one song.', f.kids === 'sickle' && 'Your children have brought the sickle.',
        { jar: 'Sickness, old age and the group project have come together.', trickster: 'The charming stranger is steering a ship made of toenails.', mould: 'The mould has brought flags.' }[f.bad],
        f.evil === 'tied' && 'Luckily, the worst one is still tied to a rock.', f.evil === 'loose' && 'The evil that you tied to a rock has brought the rock.', f.evil === 'job' && 'Everybody has a parking ticket.', f.evil === 'plant' && 'Somebody is holding a small plant.'].filter(Boolean).join(' ')}\n${[f.athena && 'The woman from your head is on your side.', f.hands && 'You have three hundred helping hands.', f.kids === 'peace' && 'Your children have come to help, and brought the talking stick.', f.shoe && 'You have a shoe.'].filter(Boolean).join(' ')}`.trim()], opts: [
      [f => f.ate ? 'Eat somebody. It worked last time' : 'Eat somebody', f => f.ate ? LOSE(f)[0] : Object.assign(ends('ate'), { x: 'You eat the one at the front. Then you eat the next one. You can’t stop. You eat both armies, the sea, the sky and {world}. Now there is nothing. You are bored.', m: 'The Creator ate the whole universe, and then there was nothing, and the Creator was bored.' })],
      ['Fight', f => Math.random() < chance(f) ? WIN(f) : LOSE(f)],
      ['Put the big pot on', f => ({ pasta: 1, ...(f.pasta >= 5
        ? Object.assign(ends('fsm'), { x: 'The water boils. The clouds open. Something enormous comes down, with two eyes on stalks, two meatballs and a great many noodles. One of them touches you gently on the head. The universe is al dente. All is well.', m: 'Then the Flying Spaghetti Monster came down and touched the Creator with His Noodly Appendage. The universe was al dente, and all was well.' })
        : f.volcano ? Object.assign(ends('volcano'), { x: 'You put the pot on the only hot thing you can find. It’s the volcano. It goes off. It rains beer for nine days. Everybody puts down their swords and looks for a cup.', m: 'The volcano went off in the middle of the battle. It rained beer for nine days, and nobody could remember what the battle was about.' })
        : f.bad === 'mould' ? LOSE(f).find(o => o.end === 'mould')
        : Object.assign(ends('dinner'), { x: 'Both armies stop. They can smell garlic. It’s hard to have the end of the world on an empty stomach. Everybody sits down. The prophecy does the dishes.', m: 'Both armies smelled the garlic and sat down, and the end of the world was put off until after dinner.' })) })]] }
  ];

  // ---------- Someone really believed this. s = where it comes from; p = [booklet section, its folder]
  const B = 'Someone really believed this', N = 'Nobody believed this one, but…';
  const REAL = {
    gap: { h: B, r: 'The Greeks. Hesiod says that the first thing of all was Chaos, which means a gap. Then came the Earth, and then Love.', s: 'Hesiod, Theogony 116–120', p: ['1.3', '1-3'] },
    ice: { h: B, r: 'The Norse. Ice from the north met hot air from the south in a huge gap called Ginnungagap. The ice melted, and the drops turned into Ymir, the first giant.', s: 'Snorri Sturluson, Prose Edda 5', p: ['2.2', '2-2'] },
    lasagne: { h: N, r: 'In the Norse story something runny does come first, and then there is food. The first giant, Ymir, came from melting ice, and he lived on milk from a cow called Audhumla.', s: 'Snorri Sturluson, Prose Edda 5–6', p: ['2.2', '2-2'] },
    cow: { h: B, r: 'The Norse. A cow called Audhumla licked the salty ice. On the first day a man’s hair came out, on the second day his head, and on the third day all of him. He was Buri, Odin’s grandfather.', s: 'Snorri Sturluson, Prose Edda 6', p: ['2.2', '2-2'] },
    armpit: { h: B, r: 'The Norse. Ymir fell asleep and began to sweat. A man and a woman grew under his left arm, and one of his feet had a son with the other foot.', s: 'Snorri Sturluson, Prose Edda 5', p: ['2.2', '2-2'] },
    meatball: { h: N, r: 'Greek gods could make somebody all alone too. Hesiod says that Gaia, the Earth, had the sky, the mountains and the sea all by herself.', s: 'Hesiod, Theogony 126–132', p: ['1.3', '1-3'] },
    body: { h: B, r: 'The Norse. Odin and his brothers killed the giant Ymir and made the world from him: blood for the sea, bones for the rocks, his skull for the sky and his brains for the clouds. His eyebrows became the wall around us.', s: 'Snorri Sturluson, Prose Edda 8', p: ['2.3', '2-3'] },
    earth: { h: B, r: 'The Greeks. Gaia, the Earth, gave birth to the sky, the mountains and the sea. The sky, Ouranos, covered her completely, and he would not let their children come out into the light.', s: 'Hesiod, Theogony 126–158', p: ['1.3', '1-3'] },
    layers: { h: N, r: 'No Greek or Viking had a beer volcano. The Norse gods did have parties where the drink never ran out. As for the beer volcano, somebody somewhere may have written that down. Keep looking.', s: 'Your booklet, section 2.5', p: ['2.5', '2-5'] },
    ate: { h: B, r: 'The Greeks. Kronos was told that his own child would overthrow him, so he swallowed them all. For the last one, his wife Rhea gave him a stone in baby clothes. He swallowed that too. The real baby was Zeus.', s: 'Hesiod, Theogony 459–491', p: ['1.8', '1-8'] },
    sickle: { h: B, r: 'The Greeks. Ouranos pushed his children back into the Earth. She made a huge sickle and asked who would help her. Only Kronos, the youngest, was brave enough, and he attacked his father with it.', s: 'Hesiod, Theogony 156–182', p: ['1.8', '1-8'] },
    talk: { h: N, r: 'The Norse gods had this problem too. They were warned that Loki’s three children would bring disaster. Nobody held a meeting. They threw the serpent into the sea, sent Hel down to rule the dead, and brought up the wolf at home until he got too big. Then they chained him up.', s: 'Snorri Sturluson, Prose Edda 34–35', p: ['2.5', '2-5'] },
    metis: { h: B, r: 'The Greeks. Zeus swallowed his clever wife, Metis, so that no child of hers could overthrow him. Then their daughter Athena came out of his head.', s: 'Your booklet, section 1.8; Hesiod, Theogony 886–926', p: ['1.8', '1-8'] },
    jar: { h: B, r: 'The Greeks. Pandora, the first woman, was made out of earth. When she opened her jar, all the evils flew out into the world, and only Hope stayed inside. People still argue about what that means.', s: 'Your booklet, section 1.6; Hesiod, Works and Days', p: ['1.6', '1-6'] },
    trickster: { h: B, r: 'The Norse. Loki was good-looking, clever and full of tricks, and he lived with the gods. He was the one who brought evil to them.', s: 'Snorri Sturluson, Prose Edda 33', p: ['2.5', '2-5'] },
    mould: { h: N, r: 'In both stories evil comes from inside the house. For the Greeks it was in a jar at home. For the Norse it was Loki, who sat at the gods’ own table.', s: 'Your booklet, sections 1.6 and 2.5', p: ['1.6', '1-6'] },
    tied: { h: B, r: 'The Norse. The gods tied Loki up in a cave, with a snake dripping poison on him. His wife catches it in a bowl. When she goes to empty the bowl, the poison hits him and he shakes. That is an earthquake.', s: 'Snorri Sturluson, Prose Edda 54', p: ['2.7', '2-7'] },
    plant: { h: B, r: 'The Norse. Frigg made everything promise not to hurt her son Baldur. She didn’t ask the mistletoe, because it seemed too young. Loki found out, and that is how Baldur died.', s: 'Snorri Sturluson, Prose Edda 50', p: ['2.6', '2-6'] },
    zeus: { h: B, r: 'The Greeks. Zeus fought the Titans for ten years. He won with lightning, and with help from three giants who had a hundred hands each. Then he locked the Titans away in Tartaros.', s: 'Hesiod, Theogony 617–735', p: ['1.9', '1-9'] },
    shoe: { h: B, r: 'The Norse. At Ragnarok, Odin’s son Vidar will put one huge shoe in the wolf Fenrir’s mouth and tear it open. The shoe is made from all the scraps of leather that people have ever thrown away.', s: 'Snorri Sturluson, Prose Edda 56', p: ['2.9', '2-9'] },
    ragnarok: { h: B, r: 'The Norse. Ragnarok is the end of the world. Wolves swallow the sun and the moon, a ship made of dead people’s fingernails and toenails sets sail, and nearly all the gods die. They know that they will lose, and they fight anyway.', s: 'Your booklet, section 2.9; Snorri Sturluson, Prose Edda 55–56', p: ['2.9', '2-9'] },
    tree: { h: B, r: 'The Norse. In one version of Ragnarok, a man and a woman called Lif and Lifthrasir hide in a wood. When it’s over they come out into a new green world. That part may have been added later, under Christian influence.', s: 'Your booklet, section 2.11', p: ['2.11', '2-11'] },
    vomit: { h: B, r: 'The Greeks. Kronos had to bring his children back up. The stone came first, because he had swallowed it last. Then Zeus and the others went to war with him, and won.', s: 'Hesiod, Theogony 491–506', p: ['1.8', '1-8'] },
    void: { h: B, r: 'The Norse. In one version of Ragnarok, the whole world sinks into the sea and nothing is left but a dark, empty gap, just like at the start.', s: 'Your booklet, sections 2.9 and 2.11', p: ['2.11', '2-11'] },
    dinner: { h: N, r: 'For the Greeks and the Norse, the last battle had to be fought. Zeus only became king of the gods because he won his. The Norse gods go out to theirs even though they know that they will lose.', s: 'Your booklet, sections 1.10 and 2.11', p: ['1.10', '1-10'] },
    fsm: { h: 'Someone really believed this. Or did they?', r: 'In 2005 an American called Bobby Henderson wrote to the school board in Kansas. They were arguing about what to teach in science about how life began. He asked them to teach that a Flying Spaghetti Monster made the universe. He was making a point, and people loved it. His followers are called Pastafarians, and yes, their heaven has a beer volcano. In 2016 New Zealand had the first legal Pastafarian wedding, in Akaroa. The rings were made of pasta.',
      q: ['Why would somebody invent a creation story on purpose?', 'What does a story need before people call it a religion?'], s: 'Bobby Henderson’s open letter, 2005; RNZ News, April 2016' }
  };
  const ENDREAL = { zeus: 'zeus', nobody: 'zeus', shoe: 'shoe', ragnarok: 'ragnarok', lunch: 'vomit', sickle: 'sickle', plant: 'plant', parking: 'ragnarok', mould: 'ragnarok', volcano: 'dinner', dinner: 'dinner', ate: 'void', tree: 'tree', fsm: 'fsm' };
  const reals = (ch, f, end) => (end ? [ENDREAL[end]] : [
    () => [{ gap: 'gap', ice: 'ice', pasta: 'lasagne' }[f.world]],
    () => [{ cow: 'cow', giant: 'armpit', meatball: 'meatball' }[f.first]],
    () => [f.ground],
    () => [f.ate ? 'ate' : f.kids === 'sickle' ? 'sickle' : 'talk', f.athena && 'metis'],
    () => [f.bad, f.evil === 'tied' || f.evil === 'loose' ? 'tied' : f.evil === 'plant' && 'plant']
  ][ch]()).filter(Boolean);

  // ---------- ranks, badges and the True Believer questions
  const RANKS = [[1, 'Mortal'], [3, 'Titan'], [6, 'Olympian'], [10, 'All-Father'], [14, 'Creator of Everything']];
  const SIDE = { gap: 'G', meatball: 'G', earth: 'G', ate: 'G', sickle: 'G', metis: 'G', jar: 'G', zeus: 'G', vomit: 'G',
    ice: 'N', cow: 'N', armpit: 'N', body: 'N', talk: 'N', trickster: 'N', tied: 'N', plant: 'N', shoe: 'N', ragnarok: 'N', tree: 'N', void: 'N' };
  // story: [name on its button, question, right answer, two wrong ones]. The answers are shuffled on the page.
  const Q = {
    gap: ['The first thing of all', 'What does the word Chaos mean in Hesiod’s story?', 'A gap', 'A storm', 'A terrible mess'],
    ice: ['The first giant', 'What did Ymir come from?', 'Drops of melting ice', 'A crack in a mountain', 'A very large egg'],
    cow: ['The cow', 'What was Audhumla the cow licking when she found Buri?', 'Salty ice', 'Green grass', 'A giant’s foot'],
    armpit: ['Ymir’s bad night', 'Where did a man and a woman grow while Ymir was asleep?', 'Under his left arm', 'Inside his skull', 'Between his toes'],
    body: ['The world made from a giant', 'What did Odin and his brothers use for the sky?', 'Ymir’s skull', 'Ymir’s eyebrows', 'Ymir’s blood'],
    earth: ['Gaia’s children', 'What was Ouranos?', 'The sky', 'The sea', 'The sun'],
    ate: ['Kronos and the stone', 'Why did Kronos swallow his children?', 'He was told that one would overthrow him', 'He was told that they were made of food', 'He was hiding them from the giants'],
    sickle: ['The sickle', 'Who made the huge sickle?', 'The Earth, Gaia', 'The sky, Ouranos', 'The youngest, Kronos'],
    talk: ['Loki’s children', 'What did the gods do with the serpent?', 'They threw it into the sea', 'They chained it to a rock', 'They sent it to rule the dead'],
    metis: ['Zeus and Metis', 'Where did Athena come from?', 'Zeus’s head', 'Zeus’s stomach', 'The sea'],
    jar: ['Pandora’s jar', 'What stayed inside the jar?', 'Hope', 'Old age', 'Fire'],
    trickster: ['The trickster', 'Who brought evil to the Norse gods?', 'Loki', 'Baldur', 'Buri'],
    tied: ['Loki tied up', 'What happens when the poison hits Loki?', 'There is an earthquake', 'There is a flood', 'The sun goes out'],
    plant: ['The small plant', 'Why didn’t Frigg ask the mistletoe to promise?', 'She thought it was too young', 'She thought it was dead', 'It ran away'],
    zeus: ['The war with the Titans', 'Who helped Zeus to win?', 'Giants with a hundred hands each', 'Wolves that could swallow the sun', 'His father, Kronos'],
    shoe: ['Vidar’s shoe', 'What is Vidar’s shoe made from?', 'Scraps of leather that people threw away', 'Dead people’s fingernails', 'The skin of a giant'],
    ragnarok: ['Ragnarok', 'The Norse gods know that they will lose. What do they do?', 'They fight anyway', 'They hide in a wood', 'They ask the giants for peace'],
    tree: ['Lif and Lifthrasir', 'Who were Lif and Lifthrasir?', 'Two people who live through Ragnarok', 'Two wolves who chase the sun and moon', 'Two of Odin’s brothers'],
    vomit: ['Kronos brings them back', 'What did Kronos bring up first?', 'The stone', 'Zeus', 'All five children at once'],
    void: ['Nothing again', 'In one version, what is left after Ragnarok?', 'A dark, empty gap', 'A huge wall of ice', 'Odin, all by himself']
  };
  const QS = Object.keys(Q), has = (s, k, x) => (s[k] || []).includes(x);
  const answered = s => QS.filter(k => has(s, 'right', k)).length;
  const rank = s => RANKS.filter(r => (s.found || []).length >= r[0]).map(r => r[1]).pop() || 'Nobody yet';
  const BADGES = [
    { i: '🏛', n: 'Very Greek', d: 'Make a universe where every true story you meet is Greek.', got: s => s.greek },
    { i: '🪓', n: 'Proper Viking', d: 'Make a universe where every true story you meet is Norse.', got: s => s.norse },
    { i: '🍝', n: ENDINGS.fsm, d: 'You found the secret ending.', secret: 1, got: s => has(s, 'found', 'fsm') },
    { i: '💥', n: 'Oops', d: 'End the universe by accident five times.', got: s => s.oops >= 5, far: s => Math.min(5, s.oops || 0) + ' of 5' },
    { i: '📜', n: 'True Believer', d: 'Meet every true story and answer a question on each one.', gold: 1, got: s => answered(s) === QS.length, far: s => answered(s) + ' of ' + QS.length }
  ];
  const badges = s => BADGES.filter(b => b.got(s)).map(b => b.n);

  (window.GAMES = window.GAMES || {})['y11-cm'] = { live: () => { const s = load(); return [{ k: 'Rank', v: rank(s) },
    { k: 'Endings found', v: (s.found || []).length + ' of ' + Object.keys(ENDINGS).length }, { k: 'Badges', v: badges(s).length + ' of ' + BADGES.length }]; } };
  if (me && me.hasAttribute('data-live')) return;   // on the year page: only the lines on the game button

  document.head.insertAdjacentHTML('beforeend', `<style>
  .lz-wrap{max-width:900px;margin:0 auto;padding:16px max(4vw,16px) 50px}.lz-wrap h1{font-size:clamp(30px,4.3vw,44px);margin-bottom:8px}
  .lz-bar{display:flex;flex-wrap:wrap;gap:6px 22px;background:#140e0b;color:#f3ecdc;border-radius:14px 14px 0 0;padding:11px 20px;font-size:17px}.lz-bar b{color:#e08a4c}
  .lz-card{background:#fffaf2;border:2px solid #d9c9b0;border-radius:14px;padding:18px 20px;margin:0 0 16px}.lz-bar+.lz-card{border-radius:0 0 14px 14px;border-top:0}
  .lz-card h2{font:30px/1.15 Georgia,serif;margin:0 0 8px;outline:0}.lz-card p{margin:0 0 12px}
  .lz-top{display:flex;gap:20px;align-items:flex-start;margin-bottom:12px}.lz-top>div{flex:1;min-width:0}.lz-top>svg{flex:none;width:290px;height:auto;border-radius:12px;border:3px solid #140e0b;background:#140e0b}
  .lz-tell{font:21px/1.45 Georgia,serif}
  .lz-btns{display:grid;gap:10px;margin-top:4px}
  .lz-btns button{font:700 18px/1.3 Arial,sans-serif;text-align:left;padding:13px 16px;min-height:52px;border-radius:12px;border:2px solid #140e0b;background:#fff;color:#140e0b;cursor:pointer}
  .lz-moved .lz-btns button:hover{background:#f3ecdc;border-color:#cf7a3c}
  .lz-go{display:inline-block;font:700 20px Arial,sans-serif;background:#cf7a3c;color:#140e0b;border:0;border-radius:999px;padding:13px 30px;cursor:pointer;margin:4px 8px 4px 0}.lz-go:hover{background:#e08a4c}.lz-go.alt{background:#fff;border:2px solid #140e0b;font-size:17px;padding:12px 22px}.lz-go.alt:hover{background:#f3ecdc}
  .lz-wrap button:focus-visible{outline:3px solid #140e0b;outline-offset:2px}
  .lz-fate{font-size:16px;color:#5a4636;font-style:italic}
  .lz-real{background:#f3ecdc;border-left:5px solid #cf7a3c;border-radius:10px;padding:12px 16px;font-size:17px;margin:0 0 12px}.lz-real b{display:block;margin-bottom:3px}.lz-real small{display:block;color:#5a4636;font-size:14px;margin-top:4px}.lz-real ul{margin:8px 0 0;padding-left:22px}
  .lz-myth{font:20px/1.6 Georgia,serif}.lz-myth h2{text-align:center;font-size:32px}
  .lz-ends{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;list-style:none;margin:8px 0 0;padding:0}.lz-ends li{padding:10px 12px;border-radius:10px;background:#f3ecdc;border:2px solid #cf7a3c;font-weight:700;font-size:16px}.lz-ends li.no{background:none;border:2px dashed #d9c9b0;color:#6d5a4a;font-weight:400}
  .lz-news{background:#140e0b;color:#f3ecdc;border-radius:10px;padding:10px 14px;font-weight:700}
  .lz-ranks{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0 0 14px;padding:0}.lz-ranks li{padding:8px 14px;border-radius:999px;border:2px dashed #d9c9b0;color:#6d5a4a;font-size:16px}.lz-ranks li.on{border:2px solid #cf7a3c;background:#f3ecdc;color:#140e0b}.lz-ranks li.me{background:#cf7a3c;font-weight:700}
  .lz-badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;list-style:none;margin:0;padding:0}.lz-badges li{border:2px dashed #d9c9b0;border-radius:12px;padding:12px 14px;color:#6d5a4a;font-size:16px}.lz-badges li b,.lz-badges li i{display:block;font-style:normal}.lz-badges li i{font-size:30px;line-height:1.2;filter:grayscale(1);opacity:.45}.lz-badges li.on{border:2px solid #cf7a3c;background:#f3ecdc;color:#140e0b}.lz-badges li.on.gold{background:#f7d774;border-color:#a87a10}.lz-badges li.on i{filter:none;opacity:1}.lz-badges small{display:block;font-size:14px;font-weight:700;margin-top:4px}
  .lz-truth{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px;margin-top:8px}.lz-truth button,.lz-truth span{font:700 16px/1.3 Arial,sans-serif;text-align:left;padding:10px 12px;border-radius:10px;border:2px solid #140e0b;background:#fff;color:#140e0b}.lz-truth button{cursor:pointer}.lz-truth button:hover{background:#f3ecdc}.lz-truth span{border:2px solid #cf7a3c;background:#f3ecdc}.lz-truth span.no{border:2px dashed #d9c9b0;background:none;color:#6d5a4a;font-weight:400}
  .lz-quiz{border:2px solid #cf7a3c;border-radius:12px;padding:14px 16px;margin:0 0 12px}.lz-quiz h3{font:23px/1.25 Georgia,serif;margin:0 0 10px;outline:0}
  .lz-small{font-size:15px;color:#5a4636}.lz-link{background:none;border:0;padding:0;font:15px Arial,sans-serif;color:#8a3d18;text-decoration:underline;cursor:pointer}
  @media(max-width:700px){.lz-top{flex-direction:column;gap:10px}.lz-top>svg{width:min(210px,70%);align-self:center}}
  @media print{header.top,.lz-back,.lz-wrap>h1,.lz-wrap>.eyebrow,.lz-bar,.lz-card:not(.lz-myth),.noprint{display:none!important}body,.lz-myth{background:#fff!important;border:0}}
  </style>`);

  // ---------- the picture: the universe so far, drawn from what the student has chosen
  const eyes = (x, y, g = 7, r = 4.5) => `<circle cx="${x - g}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x + g}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x - g + 1}" cy="${y + 1}" r="1.8" fill="#140e0b" stroke="none"/><circle cx="${x + g + 1}" cy="${y + 1}" r="1.8" fill="#140e0b" stroke="none"/>`;
  const wave = (y, c, d = 9) => `<path fill="${c}" d="M-5 ${y}${Array.from({ length: 11 }, (_, i) => `q15 ${i % 2 ? d : -d} 30 0`).join('')}V250H-5Z"/>`;
  function picture(f, end) {
    const p = [], add = s => p.push(s), g = !!f.ground;
    if (end === 'ate') return `<svg viewBox="0 0 320 240" role="img" aria-label="Nothing at all"><rect width="320" height="240" fill="#140e0b"/><text x="160" y="126" text-anchor="middle" fill="#8d8074" font-family="Georgia,serif" font-style="italic" font-size="17">(nothing, again)</text></svg>`;
    // sky, or whatever there was before there was a sky
    add(`<rect width="320" height="240" stroke="none" fill="${g ? (f.ground === 'body' ? '#b9b2a4' : f.ground === 'layers' ? '#f0c667' : '#a9c4cf') : f.light ? '#3a2c25' : '#140e0b'}"/>`);
    if (!g && f.world === 'gap') add('<path fill="#000" stroke="#f3ecdc" d="M40 120Q160 20 280 120Q160 225 40 120Z"/><path fill="#fffaf2" d="M92 86l12 20 12-31zM150 72l10 22 12-22zM206 76l10 28 14-17z"/>');
    if (!g && f.world === 'ice') add('<path fill="#cfe3ea" d="M0 0H160L140 50 150 90 128 130 140 175 120 240H0Z"/><path fill="#cf5a2c" d="M320 0H200L222 50 204 95 226 140 208 190 220 240H320Z"/><path fill="#8fbccb" d="M172 96q-20 34 0 44q20-10 0-44z"/><path fill="none" stroke-width="4" d="M161 116l8 3M184 116l-8 3"/><circle cx="167" cy="126" r="2"/><circle cx="178" cy="126" r="2"/>');
    if (!g && f.world === 'pasta') add(wave(60, '#f0c667') + wave(95, '#b5402a') + wave(122, '#f6dfa4') + wave(152, '#b5402a') + wave(182, '#f6dfa4') + wave(212, '#b5402a'));
    if (f.ground === 'body') add('<path fill="#efe7d6" d="M20 150Q0 8 160 6Q320 8 300 150Q280 60 160 56Q40 60 20 150Z"/><ellipse cx="118" cy="32" rx="16" ry="11" fill="#140e0b"/><ellipse cx="202" cy="32" rx="16" ry="11" fill="#140e0b"/><path fill="#e8b9b0" d="M60 82q-4-16 14-16q8-12 20-2q16-4 16 10q8 14-10 14H68q-10 0-8-6z"/>');
    if (f.light === 'sun') add('<circle cx="270" cy="46" r="19" fill="#f0a030"/><path fill="none" stroke="#f0a030" d="M270 16v-10M300 46h10M292 24l7-7M248 24l-7-7M240 46h-10"/>');
    if (f.light === 'turns') add('<path fill="#f0a030" d="M270 27a19 19 0 0 1 0 38z"/><path fill="#2a2540" d="M270 27a19 19 0 0 0 0 38z"/>');
    if (f.tired) add('<path fill="#f3ecdc" d="M30 34q14 14 28 0q-2 22-14 22t-14-22z"/>');
    if (!g && !f.world) add('<text x="160" y="126" text-anchor="middle" fill="#8d8074" stroke="none" font-family="Georgia,serif" font-style="italic" font-size="17">(nothing)</text>');
    // ground
    if (f.ground === 'body') add('<path fill="#8a4a1c" d="M-5 178Q80 150 160 172T325 168V250H-5Z"/><path fill="#a33a2a" d="M-5 222Q80 208 160 220T325 214V250H-5Z"/>');
    if (f.ground === 'earth') add('<path fill="#6f7d5a" d="M-5 180L60 104L104 160L150 116L210 178L325 172V250H-5Z"/><path fill="#fffaf2" d="M60 104l-14 17 12 5 8-6 8 8zM150 116l-11 11 10 6 13-4z"/>' + eyes(60, 146) + '<path fill="none" d="M52 160q8 5 16 0"/>' + wave(222, '#3f7285', 6));
    if (f.ground === 'layers') add('<path fill="#8a4a1c" d="M112 186L146 104H176L210 186Z"/><path fill="#f0b83c" d="M146 104q-6-20 6-26q2-14 12-6q14-2 10 14q8 8 2 18z"/><path fill="#fffaf2" d="M142 102q-6-10 6-12q6-10 16-3q16-4 16 8q4 9-6 9q-6 8-12 0q-12 6-20-2z"/>' + wave(180, '#f6dfa4') + wave(200, '#b5402a') + wave(220, '#f6dfa4'));
    // the first beings
    const G = g ? 0 : 6;
    if (f.first === 'cow') add(`<g transform="translate(0 ${G})"><path fill="#fffaf2" d="M216 152h52q8 0 8 10v18h-68v-18q0-10 8-10z"/><path fill="#140e0b" d="M232 154q14-2 14 10t-14 6q-8-8 0-16z"/><path d="M216 180v18M228 180v18M258 180v18M270 180v18" fill="none" stroke-width="5"/><path fill="#fffaf2" d="M190 140h26v26q-13 12-26 0z"/><path fill="#e3b795" d="M190 158h26v8q-13 12-26 0z"/><path fill="none" d="M190 140l-8-7M216 140l8-7"/><circle cx="198" cy="150" r="2.2"/><circle cx="208" cy="150" r="2.2"/></g>`);
    if (f.first === 'giant') add(`<g transform="translate(0 ${G})">${[218, 262].map((x, i) => `<path fill="${i ? '#8fa58a' : '#7f9aa8'}" d="M${x - 19} 200V${142 - i * 10}q19-28 38 0V200Z"/>${eyes(x, 152 - i * 10)}<path fill="none" d="M${x - 6} ${168 - i * 10}h12"/>`).join('')}</g>`);
    if (f.first === 'meatball') add(`<g transform="translate(0 ${G})"><circle cx="232" cy="176" r="24" fill="#8a4a26"/><circle cx="232" cy="172" r="9" fill="#fff"/><circle cx="234" cy="173" r="4" fill="#140e0b"/><path fill="none" d="M222 189q10 6 20 0"/><path fill="#5b7d3a" d="M224 152q8-16 16 0z"/><circle cx="274" cy="190" r="12" fill="#a05a30"/><circle cx="274" cy="188" r="4.5" fill="#fff"/><circle cx="275" cy="189" r="2"/><circle cx="196" cy="193" r="9" fill="#a05a30"/><circle cx="196" cy="191" r="3.6" fill="#fff"/><circle cx="197" cy="192" r="1.6"/></g>`);
    // people
    if (f.people === 'trees') add([100, 128].map(x => `<path fill="#8a5a30" d="M${x - 7} 206v-34h14v34M${x - 7} 206v10M${x + 7} 206v10"/><circle cx="${x}" cy="164" r="13" fill="#5b7d3a"/><circle cx="${x - 3}" cy="180" r="1.6"/><circle cx="${x + 3}" cy="180" r="1.6"/>`).join(''));
    if (f.people === 'clay') add('<path fill="#cf7a3c" d="M94 214l10-34h12l10 34z"/><circle cx="110" cy="171" r="9" fill="#cf7a3c"/><path fill="none" d="M103 170q7-14 15 0"/>' + (f.bad === 'jar' ? '' : '<path fill="#e6c9a0" d="M128 214q-8-16 2-22h12q10 6 2 22z"/><path d="M127 190h18" stroke-width="5"/>'));
    if (f.athena) add('<path fill="#cf7a3c" d="M154 216l9-32h12l9 32z"/><circle cx="169" cy="174" r="9" fill="#efd2b4"/><path fill="#e0b040" d="M159 173q2-15 20-9v9h-5l-3-4z"/><path fill="#a33a2a" d="M156 166q10-18 26-4q-12-5-26 4z"/><path fill="none" d="M190 150v66"/><circle cx="150" cy="198" r="10" fill="#e0b040"/>');
    if (f.kids === 'sickle') add('<path fill="none" stroke="#5a4636" stroke-width="6" d="M34 224v-26"/><path fill="#d5dade" d="M34 200q-26-22 4-44q22-6 34 12q-24-8-32 6q-4 14 0 24z"/>');
    if (f.rock) add('<path fill="#8d8a84" d="M22 222q-4-24 16-28q22 0 20 28z"/><path fill="#fffaf2" d="M20 210l40 6v12H20z"/>');
    if (f.kids === 'eaten' && !f.rock) add('<g fill="none" stroke-width="3"><path d="M30 208v-24l16-4v24"/><circle cx="26" cy="208" r="4" fill="#140e0b"/><circle cx="42" cy="204" r="4" fill="#140e0b"/></g>');
    if (f.kids === 'peace') add([26, 42, 58].map((x, i) => `<circle cx="${x}" cy="${200 - (i % 2) * 4}" r="7" fill="${['#cf7a3c', '#e8b9b0', '#8fa58a'][i]}"/><path fill="none" d="M${x} ${208 - (i % 2) * 4}v14"/>`).join(''));
    // evil
    if (f.bad === 'jar') add('<path fill="#cf7a3c" d="M76 216q-12-20 2-28h16q14 8 2 28z"/><path fill="none" d="M70 180l14-6"/><g fill="#4b3a5a"><path d="M66 150q8-14 14 0q8-12 12 0q-6 12-12 6q-8 6-14-6z"/><path d="M104 132q8-14 14 0q8-12 12 0q-6 12-12 6q-8 6-14-6z"/><path d="M40 118q8-14 14 0q8-12 12 0q-6 12-12 6q-8 6-14-6z"/></g>');
    if (f.bad === 'trickster') add('<path fill="#3f6b4a" d="M66 218l10-44h18l10 44z"/><circle cx="85" cy="162" r="12" fill="#efd2b4"/><path fill="#c0562c" d="M71 162q0-22 16-18q14 0 12 16q-14-10-28 2z"/><path fill="none" d="M78 167q8 8 14-3M80 160h2M90 159h2"/>');
    if (f.bad === 'mould') add('<path fill="#6fa08a" d="M56 220q-12-26 10-32q2-22 24-18q22-6 24 18q20 8 8 32z"/><g fill="#4d7d68" stroke="none"><circle cx="70" cy="204" r="4"/><circle cx="108" cy="208" r="5"/><circle cx="96" cy="180" r="3"/></g>' + eyes(88, 192, 8, 6) + '<path fill="none" d="M76 184l9 3M101 184l-9 3M80 208q8-6 17 0"/>');
    if (f.evil === 'tied') add('<path fill="none" stroke="#e6c9a0" stroke-width="5" d="M58 196q30 10 58 0M60 208q28 10 56 0"/>');
    if (f.evil === 'plant') add('<path fill="none" stroke="#3f6b2a" d="M298 224v-18"/><path fill="#7fae4a" d="M298 210q-16-2-14-14q12 0 14 14q2-14 14-14q2 12-14 14z"/><circle cx="298" cy="199" r="3" fill="#fff"/>');
    if (f.evil === 'job') add('<path fill="none" d="M46 226v-56"/><rect x="32" y="140" width="28" height="30" rx="4" fill="#2f5f8a"/><path fill="none" stroke="#fff" stroke-width="4" d="M42 163v-16h5q6 0 6 5t-6 5h-5"/>');
    if (f.shoe) add('<path fill="#5a3a24" d="M236 226v-30h20l8 12q26 2 26 18z"/><path d="M234 228h58" stroke-width="5"/>');
    if (f.hands) add('<g stroke="#140e0b" stroke-width="7" fill="none">' + Array.from({ length: 9 }, (_, i) => `<path d="M${150 + i * 18} 244v-${22 + (i * 7) % 13}"/><circle stroke-width="2.5" fill="#efd2b4" cx="${150 + i * 18}" cy="${220 - (i * 7) % 13}" r="6"/>`).join('') + '</g>');
    if (end === 'fsm') add('<g fill="none" stroke="#f0d58a" stroke-width="8">' + ['M150 92Q90 110 70 70', 'M150 100Q80 150 60 128', 'M170 102Q180 160 130 178', 'M180 98Q240 150 214 186', 'M190 92Q260 100 270 140', 'M160 100Q130 140 100 190'].map(d => `<path stroke="#140e0b" stroke-width="13" d="${d}"/><path d="${d}"/>`).join('') + '</g><path fill="#f0d58a" d="M110 86q-6-28 24-30q30-16 58 2q26 6 18 30q-14 24-50 22t-50-24z"/><path fill="none" d="M122 80q20-18 40 0t40-4M126 94q20-14 36 0t34-6"/><circle cx="124" cy="88" r="17" fill="#8a4a26"/><circle cx="198" cy="88" r="17" fill="#8a4a26"/><path fill="none" stroke="#f0d58a" stroke-width="5" d="M148 60V34M174 60V34"/>' + eyes(161, 28, 13, 10));
    if (end === 'ragnarok') add('<rect width="320" height="240" fill="#140e0b" opacity=".55" stroke="none"/>' + wave(128, '#3f7285', 12));
    if (end === 'mould') add('<path fill="#6fa08a" opacity=".85" d="M-5 90q30-30 60 0q30-34 66 0q30-30 66 0q34-34 66 0q30-24 72 0V250H-5Z"/>' + eyes(160, 140, 24, 16) + '<path fill="none" stroke-width="5" d="M134 184q26 18 54 0M120 116l24 10M200 116l-24 10"/>');
    if (end === 'volcano') add('<g stroke="#f0b83c" stroke-width="4">' + Array.from({ length: 34 }, (_, i) => `<path d="M${(i * 53) % 320} ${(i * 37) % 200}v11"/>`).join('') + '</g>');
    if (end === 'zeus') add('<path fill="#f7d23e" d="M150 0l34 60h-20l30 62-62-76h22l-26-46z"/>');
    return `<svg viewBox="0 0 320 240" role="img" aria-label="Your universe so far"><g stroke="#140e0b" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${p.join('')}</g></svg>`;
  }

  // ---------- the story in progress: S.at = which choice, S.f = what the story remembers, S.log = [chapter, line], S.now = the outcome on screen
  let saved, S, focusNext = false, view = false, quiz = null;   // view = looking at the badges in the middle of a story; quiz = the question that is open
  const save = () => { saved.run = S; try { localStorage.setItem(KEY(), JSON.stringify(saved)); } catch (e) {} };
  const begin = () => { S = { at: 0, f: { pasta: 0 }, log: [], now: null, open: true }; };
  const pick = l => { const fresh = l.every(o => o.end) ? l.filter(o => !(saved.found || []).includes(o.end)) : []; l = fresh.length ? fresh : l; return l[Math.floor(Math.random() * l.length)]; };   // when every result is an ending, ones not found yet come first
  const fill = t => t.replace(/\{world\}/g, WORLD(S.f)).replace(/\{first\}/g, FIRST(S.f));

  function choose(i) {
    let r = NODES[S.at].opts[i][1]; if (typeof r === 'function') r = r(S.f);
    const luck = Array.isArray(r) && r.length > 1 || NODES[S.at].opts[i][0] === 'Fight'; if (Array.isArray(r)) r = pick(r);
    const now = { t: r.t, x: fill(r.x), luck, dead: r.dead, end: r.end };
    if (r.dead) saved.oops = (saved.oops || 0) + 1;
    else {
      Object.assign(S.f, r.set || {}); if (r.pasta) S.f.pasta++;
      S.log.push([NODES[S.at].ch, r.m]);
      const nx = NODES[S.at + 1];
      if (r.end) { now.isNew = !(saved.found || []).includes(r.end); saved.found = [...new Set((saved.found || []).concat(r.end))]; }
      if (r.end || nx.ch !== NODES[S.at].ch) now.real = reals(NODES[S.at].ch, S.f, r.end);
    }
    S.now = now;
  }

  // every box in the story so far (the ending's too, once there is one)
  const met = () => { const last = S.now && S.now.end, done = last || (S.now && S.now.real) ? NODES[S.at].ch + (last ? 0 : 1) : NODES[S.at].ch;
    return [0, 1, 2, 3, 4].filter(c => c < done).flatMap(c => reals(c, S.f)).concat(last ? reals(5, S.f, last) : []); };
  function tally() {
    const m = met(); saved.seen = [...new Set((saved.seen || []).concat(m, (saved.found || []).map(e => ENDREAL[e])))];
    if (S.now && S.now.end) { if (m.every(k => SIDE[k] === 'G')) saved.greek = 1; if (m.every(k => SIDE[k] === 'N')) saved.norse = 1; }
  }
  // do something, then say which rank or badges it earned
  const earn = fn => { const b0 = badges(saved), r0 = rank(saved); fn(); tally();
    return [rank(saved) !== r0 && 'Your new rank: ' + rank(saved)].concat(badges(saved).filter(b => !b0.includes(b)).map(b => 'New badge: ' + BADGES.find(x => x.n === b).i + ' ' + b)).filter(Boolean); };
  const mix = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const ask = k => { quiz = { k, mix: mix([2, 3, 4]), said: '', done: false, show: false, news: [] }; };
  const waiting = () => QS.filter(k => has(saved, 'seen', k) && !has(saved, 'right', k));

  const total = Object.keys(ENDINGS).length;
  const title = () => ({ gap: 'In the Beginning, There Was a Gap', ice: 'In the Beginning, There Was a Puddle', pasta: 'In the Beginning, There Was Lasagne' }[S.f.world]);
  const paras = () => CHAPTERS.map((_, c) => S.log.filter(l => l[0] === c).map(l => l[1]).join(' ')).filter(Boolean);
  const realBox = k => { const r = REAL[k]; return `<div class="lz-real"><b>${esc(r.h)}</b>${esc(r.r)}${r.q ? `<ul>${r.q.map(q => `<li>${esc(q)}</li>`).join('')}</ul>` : ''}<small>${esc(r.s)}${r.p ? ` · <a href="../${r.p[1]}/" target="_blank">Read section ${r.p[0]}</a>` : ''}</small></div>`; };
  const bar = () => `<div class="lz-bar"><span>Chapter <b>${NODES[S.at].ch + 1}</b> of 6: ${CHAPTERS[NODES[S.at].ch]}</span><span>Rank: <b>${rank(saved)}</b></span><span>Endings found: <b>${(saved.found || []).length}</b> of ${total}</span><span>Accidents: <b>${saved.oops || 0}</b></span></div>`;
  const shelf = () => `<section class="lz-card"><h2>Your endings</h2><ul class="lz-ends">${Object.keys(ENDINGS).map(k => (saved.found || []).includes(k) ? `<li>${esc(ENDINGS[k])}</li>` : `<li class="no">${k === 'fsm' ? 'A secret one. It smells of garlic.' : 'Not found yet'}</li>`).join('')}</ul></section>`;
  const newsBox = l => (l || []).map(x => `<p class="lz-news">${esc(x)}</p>`).join('');
  function quizBox() {
    if (!quiz) return '';
    const q = Q[quiz.k], next = waiting()[0];
    return `<div class="lz-quiz" id="lz-quiz"><h3 tabindex="-1">${esc(q[1])}</h3>${quiz.done
      ? `<p><b>Yes: ${esc(q[2])}.</b></p>${newsBox(quiz.news)}${next ? `<button class="lz-go" data-q="${next}">Next question</button>` : ''}<button class="lz-go alt" data-do="shut">Close</button>`
      : `${quiz.said ? `<p aria-live="polite">${esc(quiz.said)}</p>` : ''}<div class="lz-btns">${quiz.mix.map(i => `<button data-ans="${i}">${esc(q[i])}</button>`).join('')}</div><p style="margin:12px 0 0">${quiz.show ? '' : '<button class="lz-link" data-do="again">Show me the story again</button> · '}<button class="lz-link" data-do="shut">Close</button></p>`}</div>${quiz.show && !quiz.done ? realBox(quiz.k) : ''}`;
  }
  function trophies() {
    const n = (saved.found || []).length, r = rank(saved), up = RANKS.find(x => x[0] > n);
    return `<section class="lz-card" id="lz-prizes"><h2 tabindex="-1">Your rank: ${esc(r)}</h2>
      <ul class="lz-ranks">${RANKS.map(x => `<li class="${x[1] === r ? 'on me' : n >= x[0] ? 'on' : ''}">${esc(x[1])} · ${x[0]}</li>`).join('')}</ul>
      <p>${up ? `You have found ${n} of ${total} endings. ${up[0] - n} more and you will be ${up[1] === 'Creator of Everything' ? 'the' : up[1] === 'Olympian' || up[1] === 'All-Father' ? 'an' : 'a'} ${esc(up[1])}.` : 'You have found every ending there is.'}</p>
      <ul class="lz-badges">${BADGES.map(b => { const on = b.got(saved); return b.secret && !on ? '<li><i>❔</i><b>???</b>A secret badge.</li>' : `<li class="${on ? 'on' : ''}${b.gold ? ' gold' : ''}"><i>${b.i}</i><b>${esc(b.n)}</b>${esc(b.d)}${!on && b.far ? `<small>${b.far(saved)}</small>` : ''}</li>`; }).join('')}</ul></section>
      <section class="lz-card" id="lz-truth"><h2>True stories</h2><p>These are the ones that people really told. When you have met one in the game, answer its question. Get all ${QS.length} for the gold badge.</p>${quizBox()}
      <div class="lz-truth">${QS.map(k => has(saved, 'right', k) ? `<span>✓ ${esc(Q[k][0])}</span>` : has(saved, 'seen', k) ? `<button data-q="${k}">${esc(Q[k][0])}</button>` : '<span class="no">Not met yet</span>').join('')}</div></section>` + shelf();
  }
  const prizeLink = () => `<button class="lz-link" data-do="prizes">My rank and badges${waiting().length ? ' (' + waiting().length + (waiting().length === 1 ? ' question' : ' questions') + ' waiting)' : ''}</button>`;
  const soFar = () => `<section class="lz-card">${S.log.length ? `<h2>Your myth so far</h2>${paras().map(p => `<p class="lz-tell">${esc(p)}</p>`).join('')}` : ''}${prizeLink()}${S.log.length ? ' · <button class="lz-link" data-do="restart">Start a new universe</button>' : ''}</section>`;

  function paint() {
    const el = $('lz-game'), n = NODES[S.at], w = S.now; let h;
    if (view) h = `<p><button class="lz-go" data-do="back">Back to the story</button></p>` + trophies();
    else if (S.open) h = `<section class="lz-card"><div class="lz-top"><div><h2 tabindex="-1">You are about to create the universe</h2><p class="lz-tell">Nobody has shown you how. Choose what happens. The story remembers what you did, and so do your children.</p><p>Six chapters, ${total} endings. Sometimes fate decides.</p><button class="lz-go" data-do="open">Begin</button></div>${picture({})}</div></section>` + ((saved.found || []).length || saved.oops ? trophies() : '');
    else if (w && w.end) h = bar() + `<section class="lz-card"><div class="lz-top"><div><p class="lz-small"><b>${w.end === 'fsm' ? 'The secret ending' : 'The end'}${w.isNew ? ' · new!' : ''}</b></p><h2 tabindex="-1">${esc(w.t)}</h2><p class="lz-tell">${esc(w.x)}</p>${w.luck ? '<p class="lz-fate">Fate decided that. It could have gone another way.</p>' : ''}${newsBox(w.news)}<button class="lz-go" data-do="restart">Make another universe</button></div>${picture(S.f, w.end)}</div>${w.real.map(realBox).join('')}</section>
      <section class="lz-card lz-myth"><h2>${esc(title())}</h2>${paras().map(p => `<p>${esc(p)}</p>`).join('')}<p style="text-align:center">The End</p><div class="noprint"><button class="lz-go alt" data-do="print">Print my myth</button><button class="lz-go alt" data-do="copy">Copy my myth</button> <span id="lz-said" aria-live="polite"></span></div></section>` + trophies();
    else if (w) h = bar() + `<section class="lz-card"><div class="lz-top"><div><h2 tabindex="-1">${esc(w.t)}</h2><p class="lz-tell">${esc(w.x)}</p>${w.luck ? '<p class="lz-fate">Fate decided that. It could have gone another way.</p>' : ''}${w.dead ? '<p><b>That universe is over. Go back one step.</b></p>' : ''}${newsBox(w.news)}${w.real ? '' : `<button class="lz-go" data-do="next">${w.dead ? 'Go back' : 'Next'}</button>`}</div>${picture(S.f)}</div>${w.real ? w.real.map(realBox).join('') + `<button class="lz-go" data-do="next">On to chapter ${n.ch + 2}</button>` : ''}</section>` + soFar();
    else { const a = n.ask(S.f);
      h = bar() + `<section class="lz-card"><div class="lz-top"><div><h2 tabindex="-1">${esc(a[0])}</h2>${a[1].split('\n').map(x => `<p class="lz-tell">${esc(x)}</p>`).join('')}<div class="lz-btns">${n.opts.map((o, i) => `<button data-a="${i}">${esc(typeof o[0] === 'function' ? o[0](S.f) : o[0])}</button>`).join('')}</div></div>${picture(S.f)}</div></section>` + soFar(); }
    el.classList.remove('lz-moved'); el.innerHTML = h;
    if (focusNext === 'quiz') { const q = el.querySelector('#lz-quiz h3') || el.querySelector('#lz-truth'); if (q.tabIndex === -1 && q.tagName === 'H3') q.focus({ preventScroll: true }); const y = q.getBoundingClientRect(); if (y.top < 0 || y.top > innerHeight - 260) q.scrollIntoView({ block: 'center' }); }
    else if (focusNext) { el.querySelector('h2').focus({ preventScroll: true }); if (el.getBoundingClientRect().top < 0) el.scrollIntoView(); }
  }

  // No choice may look different before a click, so the hover colour only comes on once the mouse has really moved.
  let mx = null, my = null;
  document.addEventListener('mousemove', e => { if (mx !== null && (e.clientX !== mx || e.clientY !== my)) $('lz-game').classList.add('lz-moved'); mx = e.clientX; my = e.clientY; });

  $('lz-game').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset.do;
    let where = true;
    if (b.dataset.q) { ask(b.dataset.q); where = 'quiz'; }
    else if (b.dataset.ans && quiz) { where = 'quiz';
      if (b.dataset.ans === '2') { quiz.done = true; quiz.news = earn(() => { saved.right = [...new Set((saved.right || []).concat(quiz.k))]; }); }
      else quiz.said = `Not “${Q[quiz.k][+b.dataset.ans]}”. Have another go.`; }
    else if (d === 'shut') { quiz = null; where = 'quiz'; }
    else if (d === 'again') { quiz.show = true; where = 'quiz'; }
    else if (d === 'prizes') { view = true; quiz = null; }
    else if (d === 'back') { view = false; quiz = null; }
    else if (b.dataset.a != null && !S.now && !S.open) { const news = earn(() => choose(+b.dataset.a)); S.now.news = news; }
    else if (d === 'open') S.open = false;
    else if (d === 'next') { if (!S.now.dead) S.at++; S.now = null; }
    else if (d === 'restart') { begin(); S.open = false; quiz = null; }
    else if (d === 'print') { window.print(); return; }
    else if (d === 'copy') { const t = title() + '\n\n' + paras().join('\n\n') + '\n\nThe End';
      const old = () => { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok ? Promise.resolve() : Promise.reject(); };
      (navigator.clipboard ? navigator.clipboard.writeText(t).catch(old) : old()).then(() => { $('lz-said').textContent = 'Copied. Paste it anywhere.'; }, () => { $('lz-said').textContent = 'That didn’t work. Select the story and copy it.'; }); return; }
    else return;
    save(); focusNext = where; paint();
  });

  let owner = null;
  function open() { owner = KEY(); saved = load(); if (saved.run && NODES[saved.run.at] && saved.run.f) S = saved.run; else begin(); view = false; quiz = null; tally(); focusNext = false; paint(); }
  open();
  if (window.SP && SP.ready) SP.ready.push(() => { if (KEY() !== owner) open(); });   // signed in as someone else
  window.LZ = { picture, Q, SIDE, BADGES, NODES, ENDINGS, REAL, ENDREAL, reals, LOSE, WIN, chance };   // for the test
})();
