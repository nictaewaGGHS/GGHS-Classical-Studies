/* badge-game · Gender and Myth (Year 11): "The Clay Answers Back". The shared part is units/badge-game.js (read its notes first).
   You are the lump of clay on Hephaistos' bench. At every part you can do one thing or its opposite, and you are given a bad label
   either way (l = the label). That is the joke and the point: the labels are about the men (Schur, 1.5). A page's self-check lets you
   peel a label off and stick it on the man it came from. Iphigenia, Medea's children, Pentheus and Agave are never joked about. */
(window.badgeGame || (s => (window.BADGE_STORIES = window.BADGE_STORIES || []).push(s)))({
  unit: 'y11-gm', n: 17, points: 'cracks', name: 'The Clay Answers Back', unitName: 'Gender and Myth', yearName: 'Year 11 · Myth',
  lead: 'You are a lump of clay. Hephaistos is making you into the first woman, and a queue of ancient Greek men have come to tell you what you’re like. Be good and see what they call you. Or be bad and see what they call you.',
  ranks: [
    ['A Lump', 'You are clay. You have no arms, but you do have feelings about this.'],
    ['A Lump with a Face', 'He gave you eyes, so now you can roll them.'],
    ['A Modest Maiden', 'That’s what it says on the order form. You haven’t signed it.'],
    ['A Beautiful Evil', 'Hesiod’s words. You’re keeping “beautiful”.'],
    ['Somebody’s Wife', 'You live in his house, by his rules. You’ve found where he keeps the good jar.'],
    ['A Problem', 'Men have started meetings about you.'],
    ['Not Like Other Women', 'They mean it as a compliment. It isn’t one.'],
    ['A Monster', 'You said what you thought, out loud, twice.'],
    ['A Legend', 'They still tell stories about you. You’re reading them now, with a red pen.'],
    ['A Woman, and That’s All', 'No label. It turns out that you were a person.']
  ],
  start: () => ({ labels: [] }),
  step(st, S, p, o, r) { st.labels.push({ l: r.l, who: S.who, off: p.x != null }); },
  extra: { name: 'Label moved', locked: 'It’s stuck on tight. Tick the self-check on your pages and you can peel it off.',
    label: S => `Peel it off and stick it on ${S.who}`, text: S => S.x },
  said: (S, p, o, r) => `New label: “${r.l}”.`,
  stages: [
    { at: 1, t: 'Pink or blue?', who: 'the pot seller', look: '1.1', q: 'You have been a person for four minutes. A pot seller leans over the bench with two toys: a tiny loom and a tiny sword.',
      o: [{ t: 'Take the loom', r: [{ l: 'Born to Weave', s: '“See?” he says to everyone. “Nobody told her to do that!” He is still holding it out to you.' }] }, { t: 'Take the sword', r: [{ l: 'Unnatural', s: '“Oh no,” he says. “That one’s for boys.” He looks at the sword as though it has let him down.' }] }],
      x: 'He goes home labelled, and nobody will let him use his own spoon. He says it’s hurtful. He says he never chose it. Yes.',
      why: 'Sociologists say that sex is about bodies, but gender is learnt. We pick it up from family, school and stories, and that is called socialisation.', src: 'Section 1.1' },
    { at: 2, t: 'It’s only natural', who: 'the philosopher', look: '1.2', q: 'A philosopher explains that women have always been this way, everywhere. You are the only woman there has ever been, and it’s Tuesday.',
      o: [{ t: 'Point that out', r: [{ l: 'Argumentative', s: '“Always,” he says again, more slowly, as though you hadn’t heard.' }] }, { t: 'Nod', r: [{ l: 'Simple', s: '“Look,” he says to his friends, “she can’t follow it at all.”' }] }],
      x: 'His friends read the label and believe it at once, because it’s written down. He tries to explain. They say he would say that.',
      why: 'Social construction means that things like money, nations and gender feel solid, but are real only because we all agree to act as though they are.', src: 'Section 1.2' },
    { at: 3, t: 'How to walk', who: 'the man with the ruler', look: '1.3', q: 'Hephaistos has done your legs! A man with a ruler has come to see whether you are walking like a woman.',
      o: [{ t: 'Take tiny steps', r: [{ l: 'Putting It On', s: '“Very good,” he says. “A bit fake.” He shows you how to do it. He’s excellent. He has clearly practised.' }] }, { t: 'Walk normally', r: [{ l: 'Like a Man', s: '“That’s how I walk,” he says, and he’s furious.' }] }],
      x: 'He looks down at his own feet. He can’t remember how he normally walks. He’s still in the doorway.',
      why: 'Judith Butler says that gender is a performance. We repeat the same acts so many times that they start to look natural.', src: 'Section 1.3' },
    { at: 4, t: 'You stub your toe', who: 'the doctor', look: '1.4', q: 'It’s a new toe, and it really hurts. A doctor is watching with great interest.',
      o: [{ t: 'Shout', r: [{ l: 'Hysterical', s: '“Overwhelming emotion,” he writes. Then he stubs his own toe and shouts. That one was justified, he says.' }] }, { t: 'Don’t make a sound', r: [{ l: 'Cold', s: '“No feelings at all,” he writes. “Creepy.”' }] }],
      x: 'He shouts that he is NOT hysterical. He shouts it several times. Somebody brings him a blanket.',
      why: 'Ute Frevert found that the same feeling was judged differently. Rage was fine in a man if it was controlled or just. In a woman it was a lack of willpower.', src: 'Section 1.4' },
    { at: 5, t: 'The label maker', who: 'the man with the labels', look: '1.5', q: 'So THIS is where they come from. He has a desk, a pot of glue and a very long list. “Next!” he says.',
      o: [{ t: 'Ask to see the men’s list', r: [{ l: 'Aggressive', s: 'It’s one page. It says “Strong”, “Busy” and “Has a Lot on His Mind”.' }] }, { t: 'Mend his wobbly desk while you wait', r: [{ l: 'Exceptional (for a Woman)', s: '“You’re not like the others!” he says, and he sticks it on extra hard. It’s the heaviest one so far.' }] }],
      x: 'He has never worn one before. “How do you get them off?” he asks. You tell him you’ll let him know.',
      why: 'Edwin Schur showed that women who broke the rules were labelled deviant. If a woman did something brilliant, she was labelled exceptional, as though women couldn’t normally do it.', src: 'Section 1.5' },
    { at: 6, t: 'Which animal are you?', who: 'Semonides', look: '2.1', q: 'A poet called Semonides has a theory. All women are made from animals. He walks round you, stroking his chin.',
      o: [{ t: 'Tidy yourself up', r: [{ l: 'Horse', s: '“Combs her hair! Uses perfume! Only a king could afford her!” He is thrilled. It rhymes, in Greek.' }] }, { t: 'Leave the mud where it is', r: [{ l: 'Pig', s: '“Unwashed!” he cries. You are clay. You are mud. It’s what you’re MADE of.' }] }],
      x: 'You go through all of his animals and find the right one for him. It’s the ape. “No neck,” you say, kindly. “And doesn’t care if people laugh.”',
      why: 'Semonides wrote about ten types of women: pig, fox, dog, earth, sea, ass, weasel, horse, ape and bee. Only the bee is any good, and he says that good wives fool their husbands anyway.', src: 'Semonides 1–122' },
    { at: 8, t: 'The jar', who: 'Hesiod', look: '2.2', q: 'You have been married to Epimetheus for a day. There’s an enormous jar in the kitchen. Nobody will tell you what’s in it. Hesiod is outside the window with a pen.',
      o: [{ t: 'Ask what’s in the jar', r: [{ l: 'Nosy', s: '“She wants to know things!” writes Hesiod. It’s your kitchen.' }] }, { t: 'Don’t mention the jar', r: [{ l: 'Deceitful', s: '“She’s hiding something!” he writes. You aren’t. It’s right there. It’s two metres tall.' }] }],
      x: 'Hesiod goes to dinner as Hesiod the Liar. Nobody will lend him a pen. “But I told you, the MUSES said it,” he says.',
      why: 'In Works and Days, Zeus has Hermes give Pandora lies and a deceitful nature on purpose. She is made as a punishment, sent as a trap, and then blamed for it.', src: 'Hesiod, Works and Days 57–105' },
    { at: 10, t: 'Work experience in Argos', who: 'the old men of Argos', look: '3.1', q: 'You have a job at a palace. The king is away, and Queen Clytemnestra is running everything very well. The old men ask you what you think of the harbour plan.',
      o: [{ t: 'Give a clear, clever answer', r: [{ l: 'Spoken Like a Man', s: 'They applaud. “You wouldn’t know she was a woman!” You would, though. You’re standing right there.' }] }, { t: 'Say, “I’m only a woman…”', r: [{ l: 'Only a Woman', s: '“Quite right,” they say, and use your idea anyway. They call it Philip’s idea.' }] }],
      x: 'You tell them that they’re very sensible, for men. They thank you. Halfway home, one of them stops walking.',
      why: 'When Clytemnestra rules well, the chorus say that she speaks “like the wisest of men”. In that world, a woman with power had to be described as a man, or as a monster.', src: 'Aeschylus, Agamemnon; Section 3.1' },
    { at: 11, t: 'He’s home!', who: 'the watchman', look: '3.3', q: 'A soldier comes home from the war, and all the women have been told to line up and look pleased. The watchman is keeping score.',
      o: [{ t: 'Smile and wave', r: [{ l: 'Fake', s: '“Nobody’s THAT pleased,” he mutters. You’ve never met the man you’re waving at.' }] }, { t: 'Don’t smile', r: [{ l: 'Give Us a Smile', s: 'He shouts it across the courtyard. You didn’t know it was possible to smile less. You find a way.' }] }],
      x: 'Now everyone who passes tells him to cheer up. By lunchtime he has bitten a goat.',
      why: 'Clytemnestra welcomes her husband with a speech about being faithful, “like a faithful dog”. She knows exactly what men expect a good wife to say, and she uses it as a disguise.', src: 'Agamemnon 600–610' },
    { at: 13, t: 'The wedding invitation', who: 'the neighbour in Corinth', look: '3.4', q: 'You live next door to Medea. Her husband has left her to marry a princess, and he says it’s a good career move. Her neighbour wants to know whose side you’re on.',
      o: [{ t: '“Hers”', r: [{ l: 'Troublemaker', s: '“You women always stick together,” he says. You have never agreed with another woman in your life. There was only you until recently.' }] }, { t: '“I’d rather not say”', r: [{ l: 'Heartless', s: '“And you call yourself a woman!” he says. You don’t remember calling yourself anything. It’s been other people, mostly.' }] }],
      x: 'He reads his label. He says there must be two sides to every story. “Yes,” you say. “There are.”',
      why: 'Jason broke his marriage oath to marry the king’s daughter, and told Medea that he owed her nothing. In the play she says that wives are the most wretched creatures alive, and that she would rather fight in three battles than give birth once.', src: 'Euripides, Medea 228–251' },
    { at: 15, t: 'Sorry', who: 'Jason', look: '3.7', q: 'You bump into Jason in the market. He steps on your foot. He waits.',
      o: [{ t: 'Say sorry', r: [{ l: 'Weak', s: '“That’s all right,” he says. “I forgive you.” He’s still on your foot.' }] }, { t: 'Say, “That’s my foot”', r: [{ l: 'Difficult', s: '“I don’t know where this anger is coming from,” he says. It’s coming from your foot.' }] }],
      x: 'He tells everyone he meets that a woman was horrible to him. They look at the label. They say, “Oh, we know who YOU are.”',
      why: 'Medea says sorry to Jason, calls herself foolish and praises his good sense. It’s an act, and he falls for it because it is exactly what he expects a woman to say.', src: 'Euripides, Medea; Section 3.7' },
    { at: 17, t: 'A day off', who: 'the herdsman', look: '3.8', q: 'You go up the mountain with your friends. You have a picnic. There is a bush, and the bush is breathing. It’s a herdsman, and he’s going to tell the king what you were doing.',
      o: [{ t: 'Carry on with the picnic', r: [{ l: 'Up to Something', s: '“They were just SITTING there,” he tells the king. “In a GROUP.”' }] }, { t: 'Shout, “We can see you!”', r: [{ l: 'Savage', s: 'He runs all the way to Thebes. By the time he gets there, you were ten feet tall and your hair was on fire.' }] }],
      x: 'He’s now Up to Something, in a bush, near some women. When you put it like that, he goes home.',
      why: 'In the Bacchae, a herdsman says that the women were calm and at one with nature, until he jumped out and tried to grab one. They are away from their looms, and to the men that alone looks wild. What happens later in the play is truly terrible, and it is the god Dionysos who causes it.', src: 'Euripides, Bacchae 660 onwards' },
    { at: 'doc', t: 'What was in the jar', who: 'the jar', look: '2.2', q: 'You go home. The jar is still there. You think you know now what’s in it. You can hear them rustling: hundreds and hundreds of little sticky labels.',
      o: [{ t: 'Open it', r: [{ l: 'She Let Them Out', s: 'They fly out of the window, and at last everybody can see them, and see how silly they are. One thing is left at the bottom. It’s small, and it’s warm. It might be hope. It might be a biscuit.' }] },
        { t: 'Sit on the lid', r: [{ l: 'She Kept Them In', s: 'Not one of them gets out. You sit there with your arms folded and your new legs crossed. Hesiod taps on the window. “What are you doing?” he says. “Writing,” you say. “Go away.”' }] }],
      x: 'The jar now says who made it, who filled it and who gave it to you. It wasn’t you. It never was.',
      why: 'Only elpis stayed in the jar. We usually translate it as hope, but it can also mean expectation. People still argue about whether that is good news.', src: 'Works and Days 90–105' }
  ],
  live: st => [{ k: 'Labels stuck on me', v: String(st.labels.filter(l => !l.off).length) }, { k: 'Labels given back', v: String(st.labels.filter(l => l.off).length) }],
  panel: st => (st.labels.length ? '<h3 style="margin-top:14px">Your labels</h3>' + BG.tags(st.labels.map(l => [l.off ? l.l + ' → ' + l.who : l.l, l.off ? 'off' : 'hot'])) : ''),
  end(st) {
    const n = st.labels.filter(l => !l.off).length, all = st.labels.length;
    const why = 'Schur said that these labels come from society’s rules, not from the women. The Greek texts we have were written by men, so what they tell us about is mostly what men thought, and what they were afraid of.';
    if (!n) return { t: 'No label', s: `They stuck ${all} labels on you, and every one of them has gone back to its owner. You look in the mirror. There’s nothing written there at all. You can put what you like.`, why };
    if (n <= 6) return { t: 'Mostly yourself', s: `You have given back ${all - n} of your ${all} labels. The ones still on you itch a bit. You know where they came from, though, and that’s the hard part done.`, why };
    return { t: 'Covered in labels', s: `You have ${n} labels on, and some of them say the opposite of each other. You were too loud, too quiet, too clever and too simple. You begin to think that it was never about you.`, why };
  },
  pic(st, w) {
    const k = '#140e0b', c = '#c98a5e', n = st.n, L = st.labels.filter(l => !l.off).slice(-8);
    const at = [[72, 108, -12], [104, 118, 9], [82, 136, 6], [110, 96, -7], [66, 86, 14], [114, 142, -14], [90, 76, 4], [92, 154, -4]];
    const body = n < 1 ? `<path d="M52 158q-6-44 28-54 14-16 34 0 40 8 34 54z" fill="${c}" stroke="${k}" stroke-width="2"/><circle cx="90" cy="126" r="3"/><circle cx="110" cy="126" r="3"/><path d="M94 138h12" stroke="${k}" stroke-width="2"/>`
      : `<path d="M62 158l14-${n > 2 ? 72 : 52}q24-10 48 0l14 ${n > 2 ? 72 : 52}z" fill="${n > 5 ? '#fffaf2' : c}" stroke="${k}" stroke-width="2"/>${n > 2 ? `<path d="M76 90q-26 ${n > 7 ? -34 : 22} -${n > 7 ? 34 : 14} ${n > 7 ? -40 : 44}M124 90q26 ${n > 7 ? -34 : 22} ${n > 7 ? 34 : 14} ${n > 7 ? -40 : 44}" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>` : ''}<circle cx="100" cy="58" r="25" fill="${c}" stroke="${k}" stroke-width="2"/>${n > 3 ? '<path d="M74 58q-2-36 26-36t26 36q-6-18-26-18t-26 18zM74 56q-8 20 0 34M126 56q8 20 0 34" fill="#3a1f12" stroke="#3a1f12" stroke-width="4"/>' : ''}<circle cx="91" cy="58" r="${n > 7 ? 2.5 : 3}"/><circle cx="109" cy="58" r="${n > 7 ? 2.5 : 3}"/>${n > 5 ? `<path d="M84 50l12 4M116 50l-12 4" stroke="${k}" stroke-width="3"/>` : ''}<path d="M92 70q8 ${L.length > 5 ? -4 : 6} 16 0" fill="none" stroke="${k}" stroke-width="2.5"/>`;
    return `<svg viewBox="0 0 200 180" width="${w}" height="${Math.round(w * .9)}" aria-hidden="true"><path d="M14 158h172v10H14z" fill="#8a4a1c" stroke="${k}"/><path d="M28 168h12v12H28zM160 168h12v12h-12z" fill="#5a3418"/>${n > 6 ? `<path d="M158 158q-16-26 0-50h22q16 24 0 50z" fill="#cf7a3c" stroke="${k}" stroke-width="2"/><path d="M154 104h30" stroke="${k}" stroke-width="5"/>` : ''}${body}${L.map((l, i) => `<g transform="rotate(${at[i][2]} ${at[i][0]} ${at[i][1]})"><rect x="${at[i][0] - 19}" y="${at[i][1] - 7}" width="38" height="14" rx="2" fill="#fff3bf" stroke="${k}"/><path d="M${at[i][0] - 13} ${at[i][1] - 1}h26M${at[i][0] - 13} ${at[i][1] + 3}h17" stroke="#8a7a6a" stroke-width="1.5"/></g>`).join('')}</svg>`;
  }
});
