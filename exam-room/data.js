/* The exam room's words: past papers, essay plans and quotes, for the EXTERNAL exams only (Nic, 24 Dec 2026). Nothing for internally assessed work goes in here.
   papers  NZQA's own questions, checked against the papers on nzqa.govt.nz on 24 Dec 2026. To add a year: add a line at the top of that standard's list.
   texts   one per thing a student can write about: exam (which papers), unit (its folder, for page links), plans and quotes.
     quotes: [id, page, who or what (shown when the quote is hidden), the quote, source, themes (letters, see the exam's themes), 's' for a modern scholar]
             {words in curly brackets} are the ones that disappear. Every quote is copied from the unit's pages.txt: run  node tools/exam-room-check.js  after a change.
     plans:  CLAUDE'S WORDS, drafts for Nic to check. When Nic has checked one, add  ok: true  to it and its Draft label goes.
             { y: paper, n: question number, line: the argument, paras: [[point, [quote ids], so what]], wide: wider context, watch: a trap } */
window.EXAM_ROOM = {
  exams: {
    '91200': {
      name: 'AS 91200: Examine ideas and values of the classical world', level: 'Level 2, 4 credits', words: [750, 800], pages: '4 to 5', about: 'a classical literary text',
      themes: { L: 'Leadership and heroism', T: 'Social and cultural traditions', R: 'Religious beliefs', S: 'Relationships and the individual' },
      papers: {
        2026: ['Explain how a character’s motivations influenced their leadership.', 'Explain how a character’s actions reflect the qualities of a classical hero.', 'Explain how a cultural tradition(s) affected the relationship(s) between characters.', 'Explain why a religious ritual(s) or practice(s) was carried out by a character.'],
        2025: ['In what ways did a hero exemplify the expectations of a classical society?', 'Explain the significance of a custom in a classical text.', 'In what ways was the role of an individual challenged by others?', 'How has the portrayal of a classical hero influenced a later culture?'],
        2024: ['Explain how classical values were demonstrated by a hero.', 'In what ways was a relationship harmful to a character’s goals?', 'Explain how a cultural tradition created conflict between characters.', 'Explain how the ideas and values demonstrated in a classical literary text have influenced a later culture.'],
        2023: ['Explain how one or more characters behaved or did not behave according to the expectations of a classical society.', 'In what ways were classical values challenged in a relationship?', 'Explain how an important tradition was demonstrated in a classical text.', 'How did a character’s actions reinforce or undermine their leadership role?'],
        2022: ['Explain how a sense of justice motivated a leader.', 'Explain how the social and/or cultural expectations of a classical society were demonstrated by one or more characters.', 'Explain how religious beliefs were demonstrated by a character.', 'Explain how a relationship was advantageous to a character.'],
        2021: ['Explain how a leader’s key decisions demonstrated qualities valued by classical society.', 'Explain how a character’s beliefs led to conflict.', 'Explain how a key theme was developed through a character’s interactions with other characters.', 'Explain how a character’s goal was helped and/or hindered by a relationship(s) with one or more other characters.']
      },
      checks: ['I answered every part of the question, and used its key words all the way through.', 'I explained ideas and values. I didn’t just retell the story.', 'Each paragraph has a short quote or a Greek term, and says how it proves my point.', 'I linked the text to its own time: who it was written for and what they believed.', 'I brought in another view, such as a scholar or another text.']
    },
    '91203': {
      name: 'AS 91203: Examine socio-political life in the classical world', level: 'Level 2, 6 credits', words: [750, 800], pages: '4 to 5', about: 'a classical civilisation',
      themes: { C: 'Citizenship and society', I: 'Culture and identity', E: 'Empire and power', F: 'Social and political conflict' },
      papers: {
        2026: ['Explain how the social status of a male determined his responsibilities in a classical civilisation.', 'In what ways did a leader take advantage of a socio-political conflict in a classical civilisation?', 'Explain how socio-political structures in a classical civilisation were used to gain or maintain power.', 'Explain how a military engagement(s) strengthened a classical civilisation’s identity.'],
        2025: ['Explain how a woman’s role reflected her status in a classical civilisation.', 'In what ways did a socio-political context lead to significant reforms in a classical civilisation?', 'How did public events strengthen identity in a classical civilisation?', 'Explain how a conflict in a classical civilisation impacted the balance of power.'],
        2024: ['Explain the impact class and/or gender had on an individual’s education.', 'In what ways did public and private religious observance reflect cultural identity?', 'Explain how class structure determined people’s actions in a classical society.', 'Explain how authority was gained and/or maintained during a social and/or political conflict.'],
        2023: ['Explain the impact a social or political conflict had on a classical civilisation.', 'Explain how social classes and/or political groups participated differently in a classical civilisation.', 'How was the celebration of festivals used to create a sense of belonging in a classical civilisation?', 'Explain the outcomes of reforms made by one or more important leaders in a classical civilisation.'],
        2022: ['Explain how political involvement in a classical civilisation reinforced an individual’s status.', 'Explain how a classical civilisation was strengthened by women fulfilling their responsibilities.', 'Explain the causes of a political and/or social crisis in a classical civilisation.', 'Explain the ways in which slaves were used to contribute to a classical civilisation.'],
        2021: ['Explain methods used by a classical civilisation and/or its leaders when their authority was challenged.', 'Explain the ways a conflict (class, economic, religious, social or political conflict, and/or foreign wars) in a classical civilisation resulted in change.', 'Explain the ways religious celebration enhanced the social and/or political life of a classical civilisation.', 'Explain how entertainment provided benefits for a classical civilisation and/or its citizens.']
      },
      checks: ['I answered every part of the question, and used its key words all the way through.', 'I explained why things happened and what they led to. I didn’t just tell the story.', 'Every paragraph has evidence from an ancient source, with its author named.', 'I said where a source might be biased, late or limited.', 'I linked my point to Roman society more widely, or to its long-term consequences.']
    },
    '91396': {
      name: 'AS 91396: Analyse the impact of a significant historical figure on the classical world', level: 'Level 3, 6 credits', words: [800, 900], pages: '5 to 6', about: 'a historical figure of the classical world',
      themes: { S: 'Status', F: 'Conflict', L: 'Leadership', C: 'Change' },
      papers: {
        2026: ['Discuss the extent to which a significant classical figure’s reforms were met with resistance or acceptance.', 'Discuss the ways in which the character traits of a significant classical figure had an impact on the progression and/or outcome of a conflict.', 'Discuss the extent to which a significant classical figure led for the benefit of others rather than personal ambition.', 'Discuss the extent to which a significant classical figure acted in accordance with their society’s values and beliefs.'],
        2025: ['Discuss the extent to which a significant classical figure’s leadership could be described as strategic.', 'Discuss the extent to which a significant classical figure’s status was challenged by others.', 'Discuss whether a change(s) introduced by a significant classical figure was for the better or for the worse.', 'Discuss how a significant classical figure’s reputation was impacted by their involvement in a conflict(s).'],
        2024: ['In what ways did a conflict(s) involving a significant classical figure help or harm their relationship with an individual or group?', 'Discuss the extent to which a significant classical figure’s status was damaged by their own behaviour.', 'Discuss the impact that popular support had on a significant classical leader’s decisions and actions.', 'Discuss the extent to which an ideology held by a significant classical figure was unconventional or innovative.'],
        2023: ['Discuss the extent to which a significant classical figure’s ideology was challenged by those close to them.', 'Discuss the extent to which a significant classical figure’s status improved over their lifetime.', 'Discuss the extent to which a significant classical figure faced criticism because of their leadership.', 'Discuss the extent to which change suggested or brought about by a significant classical figure was accepted by others.'],
        2022: ['Discuss the extent to which a significant classical figure’s ideology (a set of beliefs, e.g. religious, political, philosophical, military, or scientific) gained them more enemies than allies.', 'Discuss the extent to which a significant classical figure successfully dealt with one or more challenges to their leadership.', 'Discuss the extent to which a significant classical figure used one or more relationships to bring about social and/or political change.', 'Discuss the extent to which conflict involving a significant classical figure was peacefully resolved.'],
        2021: ['Discuss the extent to which a significant classical figure’s decisions and/or actions restricted the freedom of others.', 'Discuss the extent to which a significant classical figure took risks.', 'Discuss the extent to which a significant classical figure challenged established ideas and beliefs.', 'Discuss the extent to which the actions of a significant classical figure caused conflict.']
      },
      checks: ['I answered “to what extent”: I weighed both sides and came to a judgement.', 'I analysed. I didn’t just tell the story of the campaign.', 'Every paragraph has evidence from an ancient source, with its author named.', 'I judged my sources: when they wrote, who they used, and where they disagree.', 'I used a modern scholar or another point of view, and answered it.', 'I wove the wider context through the essay, not just into one paragraph.']
    }
  },
  texts: [
    { id: 'y11-ar', year: 'Year 11', name: 'Argonautika', exam: '91200', unit: 'units/y11-ar/',
      quotes: [
        ['a1', '1-3', 'Jason tells the crew what kind of leader to pick', 'choose the {very best man} as your leader - the man who will be concerned with {every detail}', 'Argonautika 1.329–62', 'L'],
        ['a2', '1-3', 'Jason prays to Apollo before they sail', 'Guide the ship, I beseech you, both as we sail out and on the return to Hellas, and {keep my comrades safe}.', 'Argonautika 1.402–47', 'LR'],
        ['a3', '1-3', 'Jason at the feast, before Idas insults him', 'the son of Aison pondered upon everything {helpless} and absorbed, like a man in {despair}', 'Argonautika 1.462–71', 'L'],
        ['a4', '1-3', 'Idas boasts that he needs no god', '{Zeus} is not the source of so much strength as is {my spear}.', 'Argonautika 1.462–71', 'R'],
        ['a5', '1-4', 'Why the women of Lemnos killed the men', 'The cause was the terrible {anger} of the Cyprian goddess, because they had for a long time {denied her due honours}.', 'Argonautika, Book 1 (Lemnos)', 'R'],
        ['a6', '1-5', 'The Doliones show xenia', 'All the Doliones and Kyzikos himself came in {friendship} to greet the Argonauts {hospitably}', 'Argonautika 1.961–88', 'T'],
        ['a7', '1-5', 'The narrator, after Jason kills Kyzikos by mistake', 'all around us is spread a great {net of doom}', 'Argonautika 1.1001–38', 'R'],
        ['a8', '1-6', 'The crew finds out that Herakles is gone', 'they had abandoned the {best of all the heroes}', 'Argonautika 1.1273–83', 'LS'],
        ['a9', '1-6', 'Jason, when the crew quarrels over Herakles', 'the son of Aison was so struck by {helplessness} that he {could not speak} in favour of any proposal', 'Argonautika 1.1273–83', 'L'],
        ['a10', '2-1', 'What King Amykos does to visitors', 'even upon {strangers} he had imposed a {shameful ordinance}', 'Argonautika 2.4', 'T'],
        ['a11', '2-1', 'Polydeukes answers Amykos', 'Enough! Do not practise your wretched {brutishness} upon us', 'Argonautika 2.11–24', 'LT'],
        ['a12', '2-3', 'The death of Idmon the prophet', 'his skill in prophecy {did not save him}, since {necessity} led him on to death', 'Argonautika, Book 2 (Death of Idmon)', 'R'],
        ['a13', '2-4', 'Argos, son of Phrixus, begs for help', 'both {suppliants} and strangers belong to {Zeus}', 'Argonautika, Book 2 (Aretias)', 'TR'],
        ['a14', '2-4', 'Jason agrees to help the shipwrecked brothers', 'it is not concealed from him forever who among us {respects the gods} and who is {unjust}', 'Argonautika, Book 2 (Aretias)', 'RL'],
        ['a15', '3-1', 'Hera explains why she wants Pelias punished', 'Pelias, whose insolence left me {unhonoured in sacrifices}', 'Argonautika, Book 3 (Hera and Aphrodite)', 'R'],
        ['a16', '3-2', 'Jason asks the whole crew what to do', '{Common is our need}, and common all alike the right to {speak}.', 'Argonautika, Book 3 (Assembly)', 'LS'],
        ['a17', '3-3', 'Aietes threatens his guests', 'If you had not already {eaten at my table}, I would have cut out your {tongues}', 'Argonautika, Book 3 (Aietes’ palace)', 'T'],
        ['a18', '3-3', 'Jason accepts the trial of the bulls', 'Therefore I shall {risk the challenge}, terrible though it is, even if I am {fated to die}.', 'Argonautika, Book 3 (Aietes’ trial)', 'L'],
        ['a19', '3-4', 'Idas hates the plan to ask Medea for help', 'Shame! It is {women} who have accompanied us here on this voyage; they call on {Kypris} to aid us.', 'Argonautika, Book 3 (A sign)', 'LS'],
        ['a20', '3-5', 'Medea at her bedroom door', 'when she was held back by {shame}, reckless {desire} pushed her on', 'Argonautika, Book 3 (Medea’s anguish)', 'ST'],
        ['a21', '3-6', 'Jason to Medea at Hekate’s temple', '{without you} I shall not accomplish the grievous challenge', 'Argonautika, Book 3 (Hekate’s temple)', 'SL'],
        ['a22', '4-1', 'Jason swears an oath to Medea', 'I shall make you my {lawful wedded wife} in my home, when we return safely to {Hellas}', 'Argonautika, Book 4 (Medea flees)', 'ST'],
        ['a23', '4-2', 'Medea, when Jason makes a deal to leave her behind', 'Where are your {oaths by Zeus}, protector of Suppliants?', 'Argonautika, Book 4 (Deal)', 'RS'],
        ['a24', '4-2', 'The murder of Apsyrtos', 'As the slaughterer at a {sacrifice} kills a great, horned bull, so did Jason strike down his prey near the {temple}', 'Argonautika, Book 4 (Murder)', 'RL'],
        ['a25', '4-3', 'Why Circe helps two murderers', 'she respected the ordinance of Zeus, Protector of {Suppliants}, whose anger against {murderers} is as great as the help he offers them', 'Argonautika, Book 4 (Circe)', 'RT'],
        ['a26', '4-4', 'Alkinoos decides what to do about Medea', 'I am afraid, however, of outraging the {straight justice of Zeus}', 'Argonautika, Book 4 (Marriage?)', 'LR'],
        ['a27', '4-5', 'Stranded in the Libyan desert', 'as they wasted away in {helplessness}, the heroines, guardians of Libya, {took pity on them}', 'Argonautika, Book 4 (Stranded)', 'LR'],
        ['a28', '2-1', 'Mori: justice and piety go together', 'to be “{god-fearing}” is to be {just}', 'Mori (2008), The Politics of Apollonius Rhodius’ Argonautica', 'RL', 's'],
        ['a29', '1-3', 'Mori: what Jason’s crew would rather do', 'the Argonauts prefer {diplomacy} to {aggression}', 'Mori (2008), The Politics of Apollonius Rhodius’ Argonautica', 'L', 's'],
        ['a30', '1-6', 'Clauss: why Herakles doesn’t fit', '{godlike strength} and self-sufficiency are completely {inappropriate} for a group of highly talented, but interdependent, heroes', 'Clauss, quoted in Mori (2008)', 'LS', 's']
      ],
      plans: [
        { y: 2026, n: 1, line: 'Jason is motivated by getting everyone home, not by personal glory. That makes him a careful leader who listens and prays, but it also leads him to break faith when the pressure is on.',
          paras: [
            ['He wants the whole crew home safe, so he puts them first.', ['a1', 'a2', 'a16'], 'He asks the crew to choose the leader and gives everyone the right to speak. That is homonoia, not one hero giving orders.'],
            ['He is motivated by fear of failing, so he can freeze.', ['a3', 'a9'], 'This is amechanie. Others have to push him on, which is very different from a Homeric hero.'],
            ['He needs the fleece and a way out, so he makes promises he is ready to bend.', ['a21', 'a22', 'a23', 'a24'], 'His need to get home drives him to murder Apsyrtos, and Zeus makes the whole crew pay for it.']],
          wide: 'Apollonius wrote for Greeks living under the Ptolemies in Alexandria. Mori reads Jason as a new kind of leader, a pious diplomat, with his murder as the dark side of that.', watch: 'The question says motivations. Name the motive first in every paragraph, then show how he leads.' },
        { y: 2026, n: 4, line: 'Characters in the Argonautika carry out rituals to win the gods’ favour, to keep their protection and to be cleansed when they have done wrong.',
          paras: [
            ['Jason sacrifices to Apollo before sailing, to ask for a safe journey.', ['a2'], 'This is charis: do ut des, I give so that you may give. He promises more bulls for every man who gets home.'],
            ['Those who skip their rituals are punished, so ritual is also protection.', ['a5', 'a15'], 'The women of Lemnos and Pelias both leave out a goddess, and other people suffer for it too.'],
            ['Circe purifies Jason and Medea after the murder of Apsyrtos.', ['a24', 'a25'], 'Only ritual can wash off this pollution. Even a killer has rights as a suppliant, because Zeus protects them.']],
          wide: 'Mori argues that Apollonius uses ritual to show us who the good rulers are: just people pray and sacrifice, and tyrants don’t.', watch: 'The question asks why. Describing what happens in the ritual is not enough.' },
        { y: 2025, n: 2, line: 'Xenia matters in the Argonautika because it shows who is civilised. Apollonius sorts his kings by how they treat a guest.',
          paras: [
            ['Kyzikos keeps xenia well.', ['a6', 'a7'], 'He gives friendship and wine, which makes his death at the hands of his own guest in the dark so painful.'],
            ['Amykos breaks it.', ['a10', 'a11'], 'He forces guests to box him to the death. When Polydeukes kills him, it feels like justice.'],
            ['Xenia belongs to Zeus, so keeping it is also a religious duty.', ['a13', 'a14', 'a17'], 'Jason helps the sons of Phrixus without being asked twice. Even furious Aietes holds back from guests who have eaten with him.']],
          wide: 'For Greeks living in Egypt, knowing how to treat strangers, and be strangers, was part of being Greek.', watch: 'Significance means why the custom matters, both to the story and to the audience.' },
        { y: 2024, n: 2, line: 'Jason and Medea’s relationship wins him the fleece, but it harms what each of them wants: he loses his clean name, and she loses her family.',
          paras: [
            ['It starts out as the only way to reach his goal.', ['a21', 'a19'], 'Without Medea’s drugs Jason would die. Idas thinks needing a woman already shames them.'],
            ['It costs Medea her home and her honour.', ['a20', 'a22', 'a23'], 'She is torn between aidos and himeros. Then the man she gave everything up for is ready to hand her over.'],
            ['It leads to murder, which brings down the anger of Zeus.', ['a24', 'a25'], 'Jason wants to get home. The murder of Apsyrtos sends the ship the long way round to be purified first.']],
          wide: 'The audience knew how this marriage ends in Euripides’ Medea, so every promise Jason makes sounds hollow.', watch: 'Pick whose goals you mean and say so. You can do both, but be clear which one each paragraph is about.' }
      ] },
    { id: 'y12-il', year: 'Year 12', name: 'The Iliad', exam: '91200', unit: 'units/y12-il/', note: 'For Year 12s who didn’t sit this exam in Year 11. Your teacher will tell you if you are entered.',
      quotes: [
        ['i1', '1-0', 'The proem: what Achilles’ wrath did', 'inflicted much {suffering} upon the Achaeans, and cast many bold souls down to {Hades}', 'Iliad 1.1–7', 'L'],
        ['i2', '1-0', 'Achilles’ oath to Agamemnon', 'you offered {insult} to the {best of the Achaeans}', 'Iliad 1.230–244', 'LS'],
        ['i3', '1-0', 'Achilles tells his mother what Agamemnon has done', 'has done me {dishonour}, and has robbed me of my {prize} [geras] by force', 'Iliad 1.348–356', 'TS'],
        ['i4', '1-1', 'Achilles threatens to leave', 'it’s better to lead my beaked ships {home} than stay here {dishonoured}', 'Iliad 1.148–171', 'LT'],
        ['i5', '1-1', 'Thetis kneels to Zeus', 'honour my son, who is {doomed to die young}', 'Iliad 1.488–530', 'RS'],
        ['i6', '2-1', 'Odysseus to the common soldiers', 'Let us have but the {one leader}, the one true {king}', 'Iliad 2.188–210', 'L'],
        ['i7', '2-1', 'Thersites on Agamemnon', 'let him learn how much he {depends on us}', 'Iliad 2.211–277', 'LS'],
        ['i8', '2-1', 'Odysseus, when Agamemnon wants to sail away', 'You should have {cowards} to command and not rule {us}', 'Iliad 14.82–134', 'L'],
        ['i9', '3-1', 'Menelaus prays before he throws his spear at Paris', 'so that future generations shall shudder at {harming a host} who shows them {friendship}', 'Iliad 3.310–394', 'TR'],
        ['i10', '3-2', 'Agamemnon, after the Trojans break the truce', 'Though Zeus {delays} punishment, he will {punish fully} in the end', 'Iliad 4.127–197', 'R'],
        ['i11', '3-3', 'Diomedes to Glaucus, in the middle of the battle', 'Let us {exchange our armour} then, that those around may know that our {grandfather’s friendship} makes us two friends', 'Iliad 6.119–236', 'TS'],
        ['i12', '3-3', 'Hector to Ajax, at the end of their duel', '{Rivals}, they fought in soul-devouring conflict, but then were reconciled and {parted friends}.', 'Iliad 7.233–312', 'TS'],
        ['i13', '4-1', 'Hector tells Andromache why he can’t stay', 'I would be {shamed} before all the Trojans and their wives in their trailing robes', 'Iliad 6.440–493', 'LT'],
        ['i14', '4-1', 'Hector on what he has always tried to do', 'seeking to win great {glory} for my {father} and myself', 'Iliad 6.440–493', 'LS'],
        ['i15', '4-2', 'Sarpedon on what kings owe their people', 'Now we must stand in the {front rank} and {lead the fight}', 'Iliad 12.290–328', 'L'],
        ['i16', '5-1', 'Apollo warns Diomedes', 'Don’t think yourself {equal to the gods}', 'Iliad 5.431–518', 'R'],
        ['i17', '5-2', 'Zeus watches Hector put on Achilles’ armour', 'you must pay, there will be {no homecoming} for you', 'Iliad 17.198–261', 'R'],
        ['i18', '6-1', 'Achilles turns down Agamemnon’s gifts', 'the {coward} and the {brave man} win like honour', 'Iliad 9.307–429', 'LT'],
        ['i19', '6-1', 'Ajax loses patience with Achilles', 'he forgets, harsh man that he is, his {comrades’ love}', 'Iliad 9.606–655', 'S'],
        ['i20', '7-3', 'Agamemnon explains himself', 'the {fault} was not mine. {Zeus, Fate, and the Fury} who walks in darkness are to blame', 'Iliad 19.74–144', 'RL'],
        ['i21', '8-1', 'Achilles decides to go back to the fight', 'I will go now and find Hector, the man who killed my {dearest friend}, and {accept death}', 'Iliad 18.78–147', 'LS'],
        ['i22', '8-1', 'Achilles refuses Hector’s oath', '{Lions and men} make no compacts, nor are {wolves and lambs} in sympathy', 'Iliad 22.247–272', 'RT'],
        ['i23', '8-1', 'Hector knows that he is about to die', 'let me not die without a fight, without {true glory}', 'Iliad 22.296–366', 'L'],
        ['i24', '9-1', 'Apollo tells off the other gods', '{Harsh and cruel} you are, you {immortals}!', 'Iliad 24.1–76', 'R'],
        ['i25', '9-1', 'Priam to Achilles', 'I have lifted to my lips the {hand} of the man who {killed my sons}', 'Iliad 24.468–551', 'ST'],
        ['i26', '9-1', 'Achilles gives in', 'I have decided to {return} Hector’s body to you', 'Iliad 24.552–620', 'LS']
      ],
      plans: [
        { y: 2026, n: 2, line: 'Hector shows the qualities of a Homeric hero: he fights in front, fears shame and wants glory. He also shows what those qualities cost the people he loves.',
          paras: [
            ['He fights in the front rank because of aidos.', ['i13'], 'He would rather face death than be thought a coward. A hero lives by what other people say about him.'],
            ['He wants kleos for himself and his family.', ['i14', 'i23'], 'Even when he knows the gods have tricked him, he wants a deed that people will remember.'],
            ['He overreaches, as heroes do.', ['i17'], 'Wearing Achilles’ armour goes too far for a mortal. Zeus pities him, but he will still pay.']],
          wide: 'Sarpedon puts the deal into words: heroes get the best food and land because they fight in front (Iliad 12). Homer’s audience would know the rules Hector is living by.', watch: 'The question asks about actions. Use what Hector does as well as what he says.' },
        { y: 2024, n: 3, line: 'The custom of giving a warrior his geras creates the central conflict of the Iliad, because a prize is honour that everyone can see.',
          paras: [
            ['Taking Briseis takes away Achilles’ timē.', ['i3', 'i2'], 'It isn’t only about a woman or a thing. In front of the whole army, it says that he is worth less.'],
            ['Without honour, Achilles sees no reason to fight.', ['i4', 'i18'], 'The bargain between king and warrior is broken, so he leaves the battle, and Greeks die.'],
            ['Gifts can’t fix it straight away.', ['i19', 'i20'], 'Agamemnon offers a fortune but blames the gods. Ajax thinks that Achilles has now gone too far himself.']],
          wide: 'Heroes live by what others can see: prizes, seats at the feast, a tomb. Sarpedon’s speech in Book 12 shows the custom working well.', watch: 'Keep saying the word conflict, and show how the custom causes it.' },
        { y: 2023, n: 4, line: 'Agamemnon’s own actions keep undermining him as a leader. He holds the sceptre, but he can’t hold the army’s respect.',
          paras: [
            ['He insults his best fighter.', ['i2', 'i3'], 'A leader is supposed to share out honour. He takes it, and the plague of Book 1 has already shown that he won’t listen.'],
            ['Other people have to rescue his authority.', ['i6', 'i7'], 'Odysseus has to stop the army running for the ships. He beats Thersites, but Thersites is saying what Achilles said.'],
            ['He wants to give up, then blames the gods.', ['i8', 'i20'], 'Odysseus tells him that he doesn’t deserve these men. His apology is late, and never quite says sorry.']],
          wide: 'Kings get their power from Zeus, but they need the consent of the army too. Homer lets us see both.', watch: 'The question says reinforce or undermine. Give him some credit too: he does make amends in Book 19.' },
        { y: 2025, n: 2, line: 'Supplication, kneeling and asking for mercy, matters in the Iliad because it tests whether a powerful person still respects the gods and other people.',
          paras: [
            ['Thetis supplicates Zeus, and it sets the plot going.', ['i5'], 'She holds his knees and touches his chin. His nod means that Greeks will die until Achilles is honoured.'],
            ['In battle the custom breaks down.', ['i22'], 'Hector asks for a fair deal over his body, and then begs. Achilles refuses, and leaves ordinary human rules behind.'],
            ['Priam’s supplication brings Achilles back.', ['i25', 'i26'], 'Priam kisses the hands that killed his sons. Pity ends the wrath that started the poem.']],
          wide: 'The poem starts with a father, Chryses, being turned away when he asks for his child. It ends with a father being heard.', watch: 'Significance is more than what happens. Say why it matters to the story and to the audience’s values.' }
      ] },
    { id: 'y12-dr', year: 'Year 12', name: 'Death of the Republic', exam: '91203', unit: 'units/y12-dr/',
      quotes: [
        ['r1', '1-1', 'Tiberius Gracchus on Rome’s poor soldiers', 'the men who {fight and die for Italy} enjoy the common {air and light}, indeed, but nothing else', 'Plutarch, Tiberius Gracchus 9', 'CF'],
        ['r2', '1-1', 'Plutarch on the death of Tiberius Gracchus', 'the {first sedition} at Rome, since the abolition of royal power, to end in {bloodshed} and the death of citizens', 'Plutarch, Tiberius Gracchus 20', 'F'],
        ['r3', '1-1', 'Why the senators turned on Tiberius', 'the {hatred and anger} of the {rich}', 'Plutarch, Tiberius Gracchus 20', 'CF'],
        ['r4', '1-2', 'Marius changes who can join the army', '{Contrary to law and custom} he enlisted many a {poor} and insignificant man', 'Plutarch, Life of Marius 9–10', 'CE'],
        ['r5', '1-2', 'Sulla’s proscriptions', 'neither {temple of God}, nor hearth of hospitality, nor paternal home was free from the stain of {bloodshed}', 'Plutarch, Life of Sulla 31', 'F'],
        ['r6', '1-2', 'Appian on Sulla’s power', 'like a {reigning sovereign}, was {dictator} over the consuls', 'Appian, Civil Wars 1.98–100', 'E'],
        ['r7', '1-4', 'Caesar at his aunt Julia’s funeral', 'at once the sanctity of {kings}, whose power is supreme among mortal men, and the claim to reverence which attaches to the {Gods}', 'Suetonius, Julius Caesar 6', 'IC'],
        ['r8', '1-4', 'Caesar spends a fortune on the people', 'in reality he was {buying} things of the {highest value} at a small price', 'Plutarch, Life of Caesar 5', 'CE'],
        ['r9', '1-5', 'What Caesar built out of Crassus and Pompey', 'an {irresistible power}, with which he overthrew the {senate and the people}', 'Plutarch, Life of Crassus 14', 'E'],
        ['r10', '1-6', 'The joke about the year 59 BCE', 'not the consulship of Caesar and Bibulus but the consulship of {Julius and Caesar}', 'Suetonius, Julius Caesar 20–21', 'E'],
        ['r11', '1-6', 'What happened to Bibulus in the forum', 'the crowd fell upon him and {broke the fasces} of his {lictors}', 'Plutarch, Life of Pompey 48', 'F'],
        ['r12', '1-7', 'Caesar’s invasion of Britain', 'he carried the {Roman supremacy} beyond the confines of the {inhabited world}', 'Plutarch, Life of Caesar 23', 'EI'],
        ['r13', '1-10', 'The consul Lentulus on Caesar', 'in dealing with a robber what was required was {arms, not votes}', 'Plutarch, Life of Caesar 31', 'F'],
        ['r14', '1-10', 'Caesar at the Rubicon', 'once we have crossed that {little bridge}, everything must be decided by {arms}', 'Suetonius, Life of Julius Caesar 31–32', 'FE'],
        ['r15', '2-1', 'Caesar to the tribune who tried to guard the treasury', '{War} has no use for {free speech}', 'Plutarch, Life of Caesar 35', 'FE'],
        ['r16', '2-1', 'Suetonius on Caesar’s clementia', 'He certainly showed astonishing {moderation and mercy}', 'Suetonius, Life of Julius Caesar 75', 'E'],
        ['r17', '2-2', 'Suetonius’ verdict on Caesar', 'it is thought he {abused his power} and was {justly killed}', 'Suetonius, Life of Julius Caesar 76', 'EF'],
        ['r18', '2-2', 'Plutarch on Caesar as dictator for life', 'This was confessedly a {tyranny}, since the {monarchy}, besides the element of irresponsibility, now took on that of permanence', 'Plutarch, Life of Caesar 57', 'E'],
        ['r19', '2-2', 'Caesar, when the crowd hails him', 'I am {Caesar} and no {king}', 'Suetonius, Julius Caesar 79', 'EI'],
        ['r20', '2-2', 'The mood before the Ides of March', 'both secretly and openly rebelled at his tyranny and cried out for {defenders of their liberty}', 'Suetonius, Julius Caesar 80', 'FC'],
        ['r21', '2-4', 'What drove the young Octavian', 'he considered nothing more incumbent on him than to {avenge} his uncle’s death', 'Suetonius, Augustus 10', 'FC'],
        ['r22', '2-6', 'The second triumvirate shares out the world', 'they {divided up} the whole empire among themselves as though it were an {ancestral inheritance}', 'Plutarch, Life of Antony 19', 'E'],
        ['r23', '2-6', 'Octavian and the proscriptions', 'he carried it through with {greater severity} than either of them', 'Suetonius, Augustus 27', 'F'],
        ['r24', '2-9', 'Octavia, the good Roman wife', 'she was {damaging Antony} by this conduct of hers; for he was hated for {wronging such a woman}', 'Plutarch, Life of Antony 54', 'CI'],
        ['r25', '2-10', 'Augustus says he gave power back', 'I {transferred the republic} from my own control to the will of the {senate and the Roman people}', 'Res Gestae 34', 'E'],
        ['r26', '2-10', 'Cassius Dio on what Augustus really set up', 'what was, strictly speaking, a {monarchy}', 'Cassius Dio 53.17–20', 'E'],
        ['r27', '1-1', 'Scullard on the Gracchi', 'without doubt they {precipitated the revolution} that overthrew the Republic', 'H. H. Scullard, From the Gracchi to Nero, p. 32', 'F', 's'],
        ['r28', '1-5', 'Syme on the First Triumvirate', 'From a {triumvirate}, it was a short step to {dictatorship}.', 'Ronald Syme, The Roman Revolution, pp. 35–36', 'E', 's'],
        ['r29', '2-2', 'Syme on why Caesar was killed', 'Caesar was slain for {what he was}, not for {what he might become}.', 'Ronald Syme, The Roman Revolution, p. 56', 'EF', 's'],
        ['r30', '2-6', 'Scullard on the second triumvirate', 'there were now {three dictators}, although the title was {carefully avoided}', 'H. H. Scullard, From the Gracchi to Nero, p. 134', 'E', 's']
      ],
      plans: [
        { y: 2026, n: 2, line: 'Octavian used the chaos after Caesar’s murder to turn himself from an eighteen-year-old heir into the first man in Rome, and then hid what he had done.',
          paras: [
            ['He used Caesar’s name and the duty of revenge.', ['r21'], 'Avenging a father was pietas, so ambition looked like a son’s duty. It also won him Caesar’s veterans.'],
            ['He used the conflict to get rid of his rivals.', ['r22', 'r23', 'r30'], 'The proscriptions removed enemies and raised money. The triumvirate made it all legal.'],
            ['He turned a civil war into a foreign war, then claimed peace.', ['r24', 'r25', 'r26'], 'Antony’s treatment of Octavia made him look un-Roman. After Actium, Octavian could say that he had saved the Republic.']],
          wide: 'He had learned from Caesar’s death that Romans would accept one man’s power if he didn’t call it that.', watch: 'Most sources wrote long after the events, and the Res Gestae is Augustus praising himself. Say so.' },
        { y: 2026, n: 3, line: 'Roman offices were meant to stop any one man from ruling. Ambitious men used those same offices, one after another, to do exactly that.',
          paras: [
            ['Sulla used the dictatorship.', ['r5', 'r6'], 'It was an old emergency office with a time limit. He took away the limit and ruled by fear.'],
            ['Caesar used the consulship, with private friends behind him.', ['r9', 'r10', 'r11'], 'He was elected legally, but his fellow consul was driven off the streets. The structure was there, and the balance was gone.'],
            ['Augustus kept every structure and held the power behind it.', ['r25', 'r26'], 'He never called himself king or dictator. Tribunician power and imperium were both Republican.']],
          wide: 'Syme thinks that it was a short step from the triumvirate to dictatorship. Gruen disagrees and sees normal Roman politics. Use both.', watch: 'Name the structure (consulship, dictatorship, tribunate) each time, and say what it was for.' },
        { y: 2022, n: 3, line: 'The Republic’s crisis was caused by inequality, by armies that were loyal to generals, and by leaders who used violence when the rules got in the way.',
          paras: [
            ['The gap between rich and poor.', ['r1', 'r3', 'r2'], 'The Gracchi tried reform. The senate’s answer was murder, and politics turned violent.'],
            ['The army changed.', ['r4', 'r5'], 'Marius let in men with no land, who looked to their general for a future. Sulla then marched an army on Rome.'],
            ['Personal ambition broke the rules that were left.', ['r9', 'r13', 'r14'], 'Neither side at the Rubicon would back down, so arms decided it.']],
          wide: 'Scullard says that the Gracchi set the revolution off. Weigh that up: did they cause the crisis, or just show that it was already there?', watch: 'Link the causes to each other. The examiner wants an argument, not a list.' },
        { y: 2025, n: 4, line: 'The civil war between Caesar and Pompey moved power from the senate to one man, and killing that man didn’t move it back.',
          paras: [
            ['The war broke the balance.', ['r13', 'r14', 'r15'], 'Law stopped mattering the moment Caesar crossed the river. Even a tribune could be told to be quiet.'],
            ['Caesar’s win put all the power in one place.', ['r16', 'r18', 'r19'], 'His mercy was real, but only someone above everyone else can hand out mercy.'],
            ['The Ides of March failed to bring the balance back.', ['r17', 'r20', 'r22', 'r26'], 'The killers wanted liberty. Rome got three rulers, and then one.']],
          wide: 'Syme says that Caesar was killed for what he already was. Romans had been taught to hate kings since the Republic began.', watch: 'Say who held power before, during and after. That is what balance of power means.' }
      ] },
    { id: 'y13-al', year: 'Year 13', name: 'Alexander the Great', exam: '91396', unit: 'units/y13-al/',
      quotes: [
        ['x1', '0-3', 'Alexander on what his father did for Macedon', 'Philip took you in hand when you were a collection of {impoverished nomads}', 'Arrian, Anabasis 7.9', 'C'],
        ['x2', '0-5', 'The Spartans on Philip’s peace for Greece', 'what was not agreed on by the cities but {imposed by a conqueror} was not peace but {servitude}', 'Justin 9.5', 'FC'],
        ['x3', '1-1', 'Alexander takes the throne', 'only the {name of the king} had been changed', 'Curtius Rufus', 'S'],
        ['x4', '1-1', 'Why Alexander destroyed Thebes', 'by this {act of terror} take the {heart} out of anyone else who might venture to rise against him', 'Diodorus 17.9', 'FL'],
        ['x5', '1-2', 'Alexander throws his spear into the beach', 'he accepted Asia as a {spear-won gift} from the {gods}', 'Diodorus 17.17', 'SF'],
        ['x6', '1-5', 'Alexander after the Granicus', 'He showed great care for the {wounded}, {personally visiting} every one of them', 'Arrian, Anabasis 1.16', 'L'],
        ['x7', '2-1', 'The legend of the Gordian knot', 'whoever could undo the knot on its yoke was {destined to rule Asia}', 'Arrian, Anabasis 2.3', 'S'],
        ['x8', '2-2', 'Alexander’s message to Darius’ family', 'it had been a {legitimate contest} for the control of {Asia}', 'Arrian, Anabasis 2.12', 'F'],
        ['x9', '2-2', 'Curtius on how Alexander treated the royal women', 'he outshone all previous kings in {self-control} and {clemency}', 'Curtius 3.12', 'LS'],
        ['x10', '2-3', 'What happened to the men of Tyre', '{crucified} all the men of military age, who numbered at least {two thousand}', 'Diodorus 17.46', 'F'],
        ['x11', '2-3', 'Curtius on Alexander’s cruelty to Batis', 'his {recent successes} already suggesting to his mind {foreign modes of behaviour}', 'Curtius 4.6', 'CF'],
        ['x12', '2-4', 'Curtius on why Alexander went to Siwah', 'he either considered or {wanted others to believe} that {Jupiter} was his ancestor', 'Curtius 4.7–8', 'S'],
        ['x13', '2-6', 'Why Alexander burned Persepolis, says Arrian', 'he intended to {punish the Persians} for their {invasion of Greece}', 'Arrian, Anabasis 3.18', 'F'],
        ['x14', '3-2', 'Arrian on why Parmenion had to die', 'it was now {too dangerous} to let him survive after his {son’s execution}', 'Arrian, Anabasis 3.26', 'LS'],
        ['x15', '3-3', 'What Cleitus thought of the new Alexander', 'Cleitus had not concealed his distaste for Alexander’s shift to a more {barbarian lifestyle}', 'Arrian, Anabasis 4.8–9', 'C'],
        ['x16', '3-3', 'Alexander sobers up after killing Cleitus', 'he had {murdered} a {fine soldier}', 'Curtius 8.2', 'LS'],
        ['x17', '3-4', 'Callisthenes speaks against proskynesis', 'Will you enforce {obeisance} on Greeks too, the {freest people on earth}?', 'Arrian, Anabasis 4.11', 'CF'],
        ['x18', '3-4', 'How the speech went down', 'greatly {displeased} Alexander, but caught the {mood of the Macedonians}', 'Arrian, Anabasis 4.12', 'CS'],
        ['x19', '3-5', 'The pages explain why they plotted', 'not as a {king} with free-born subjects but as a {master} with his slaves', 'Curtius 8.6–8', 'LC'],
        ['x20', '3-6', 'Porus, asked how he wants to be treated', 'Treat me, Alexander, {like a king}.', 'Arrian, Anabasis 5.19', 'FL'],
        ['x21', '3-6', 'Arrian on Alexander’s ambition', 'would have searched {far beyond} for something {unknown}', 'Arrian, Anabasis 7.1', 'L'],
        ['x22', '4-1', 'Alexander tries to push the army on at the Hyphasis', '{labour and danger} have their reward in {glory}', 'Arrian, Anabasis 5.26', 'L'],
        ['x23', '4-1', 'Coenus answers him', 'I shall speak for the {army at large}', 'Arrian, Anabasis 5.27', 'LF'],
        ['x24', '4-1', 'Alexander sulks in his tent', 'counting {retreat} a confession of {defeat}', 'Plutarch, Alexander 62', 'LS'],
        ['x25', '4-3', 'Arrian on the water poured out in the desert', 'as evidence of Alexander’s power of {endurance and self-control}', 'Arrian, Anabasis 6.26', 'L'],
        ['x26', '4-4', 'Arrian on the Susa weddings', 'This appeared the {most popular thing} which Alexander ever did', 'Arrian, Anabasis 7.4', 'CS'],
        ['x27', '4-5', 'Alexander’s prayer at the Opis banquet', 'a {unity of purpose} between Macedonians and Persians and a {partnership in empire}', 'Arrian, Anabasis 7.11', 'CF'],
        ['x28', '1-4', 'Hammond on the Granicus', 'due to the {military genius} of Alexander', 'N. G. L. Hammond', 'L', 's'],
        ['x29', '3-2', 'Cartledge on the Philotas affair', 'it was a conspiracy {against Philotas} actively endorsed if not initiated by {Alexander}', 'Paul Cartledge, Alexander the Great, p. 139', 'FS', 's'],
        ['x30', '4-1', 'Lane Fox on the Hyphasis', 'It was not so much a {mutiny} as the expression of a {deep despair}.', 'Robin Lane Fox, Alexander the Great, p. 398', 'LF', 's'],
        ['x31', '4-2', 'Strauss sums Alexander up', 'Alexander was a {great general} but he was also a great {killer of innocent people}', 'Barry Strauss, quoted by Paul Cartledge', 'FL', 's']
      ],
      plans: [
        { y: 2026, n: 1, line: 'Alexander’s attempts to bring Persians into his rule were accepted while they looked practical, and resisted as soon as they touched Macedonian and Greek pride.',
          paras: [
            ['Proskynesis met open resistance.', ['x17', 'x18'], 'To Greeks, bowing low was for gods. Alexander dropped the idea, which shows how strong the feeling was.'],
            ['His change of style turned people close to him against him.', ['x15', 'x16', 'x19'], 'Cleitus was dead and the pages were plotting. The resistance came from inside his own circle.'],
            ['Later on he met more acceptance, or at least obedience.', ['x26', 'x27'], 'Arrian calls the Susa weddings popular. At Opis the men gave in, but only once Persians were given their commands.']],
          wide: 'He needed Persian nobles to run the empire. Lane Fox sees sensible politics here, not a dream of brotherhood.', watch: 'Arrian is mostly on Alexander’s side, so ask how popular Susa really was.' },
        { y: 2026, n: 3, line: 'Alexander did care for his men, and he used their loyalty well. But when their good clashed with his glory, his glory usually won.',
          paras: [
            ['He could put his men first.', ['x6', 'x25'], 'These acts were kind, and they were also skilful. Arrian himself praises how he managed an army.'],
            ['His ambition drove the campaign past what others wanted.', ['x21', 'x22', 'x23', 'x24'], 'The aim was to punish Persia, and that was done by 330. India was for Alexander.'],
            ['Other people paid for it.', ['x10', 'x14'], 'Whole cities were destroyed, and old friends were killed when they became a risk.']],
          wide: 'A Macedonian king was expected to win glory, and Alexander took Achilles as his model. Ask whether his men saw a difference between his good and theirs.', watch: 'You must weigh both sides. Finish with a clear judgement on the extent.' },
        { y: 2025, n: 1, line: 'Alexander’s leadership was highly strategic when he was fighting a war, and much less so when his pride was involved.',
          paras: [
            ['He planned beyond the next battle.', ['x4', 'x28'], 'Thebes kept Greece quiet. The coastal sieges beat the Persian navy from the land.'],
            ['He used religion and image as strategy.', ['x5', 'x7', 'x12'], 'The spear, the knot and Siwah all told people that his rule was meant to be.'],
            ['Anger and pride could take over.', ['x11', 'x16', 'x24'], 'Batis, Cleitus and the days in his tent did nothing to help his plans.']],
          wide: 'Much of the case for his genius comes through Ptolemy, one of his own generals. Hammond trusts him more than most scholars do.', watch: 'Strategic means planned with a goal. Don’t just list battles that he won.' },
        { y: 2022, n: 2, line: 'Alexander dealt with challenges to his leadership quickly and usually successfully, but his methods grew harsher, and at the Hyphasis he lost.',
          paras: [
            ['Early challenges: speed and terror.', ['x3', 'x4'], 'He removed his rivals and made an example of Thebes. No Greek city forgot it.'],
            ['Challenges at court: trials and killings.', ['x14', 'x29', 'x19'], 'Philotas and Parmenion were gone within weeks. It worked, but it fed the hatred behind the pages’ plot.'],
            ['Challenges from the army: one loss, one win.', ['x23', 'x30', 'x27'], 'He had to turn back in India. By Opis he had 30,000 Persian replacements, so the men gave in first.']],
          wide: 'Macedonian kings ruled with the army’s consent. Follow how much Alexander still needed it by 324.', watch: 'Decide what successful means: did the challenge end, or did the reason for it go away?' }
      ] }
  ]
};
