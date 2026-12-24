/* The exam room's words: past papers, essay plans and quotes, for the EXTERNAL exams only (Nic, 24 Dec 2026). Nothing for internally assessed work goes in here.
   papers  NZQA's own questions, checked against the papers on nzqa.govt.nz on 24 Dec 2026. To add a year: add a line at the top of that standard's list.
   themes  NZQA's own for the 2027 exams, from the 2027 assessment specifications (checked 24 Dec 2026). NZQA changes them, so check again each year.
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
    '91394': {
      name: 'AS 91394: Analyse ideas and values of the classical world', level: 'Level 3, 4 credits', words: [800, 900], pages: '5 to 6', about: 'a classical literary text',
      themes: { D: 'Responsibilities', L: 'Leadership', S: 'Relationships', V: 'Ideology' },
      papers: {
        2026: ['Discuss the extent to which one or more characters demonstrated leadership through speech rather than their actions.', 'Discuss the extent to which a relationship(s) reveals the flaws of one or more characters.', 'Discuss the ways in which one or more characters dealt with their own and/or another character’s suffering, and what this tells us about their identity.', 'Discuss the extent to which one or more characters was motivated by ethical duty. (Ethical duty: a responsibility that is based on ethics or principles of what is right.)'],
        2025: ['Discuss the extent to which one or more characters used their power to restore peace and/or order in a time of crisis.', 'Discuss the extent to which one or more characters was a leader or a follower.', 'Discuss the ways in which the identity of one or more characters was shaped by a sense of duty and/or obligation to others.', 'Discuss the extent to which one or more character’s adherence to traditional beliefs and/or values was challenged by others.'],
        2024: ['Discuss the extent to which leadership demonstrated by one or more characters reflected qualities valued by classical society.', 'Discuss the extent to which the power of one or more characters was enhanced or diminished by their friends and/or family. (Power means authority, status, or influence over others.)', 'Discuss the extent to which one or more characters failed in their responsibilities.', 'Discuss the extent to which the identity of one or more characters was strengthened by the challenges they faced.'],
        2023: ['Discuss the extent to which one or more characters used their power to bring about positive change. (Power means authority, status, or influence over others.)', 'Discuss the extent to which leadership shown by one or more characters was ineffective.', 'Discuss the extent to which one or more characters were solely responsible for their own decisions and/or actions.', 'Discuss the extent to which one or more relationships between characters might be described as challenging.'],
        2022: ['Discuss the extent to which one or more characters took responsibility for the welfare of members of their household and/or friends.', 'Discuss the extent to which one or more characters lived by the values and/or beliefs of their society.', 'Discuss the extent to which one or more relationships between characters might be described as unconventional or unique.', 'Discuss the extent to which the authority of one or more characters was challenged by others.'],
        2021: ['Discuss the extent to which the identity of one or more characters was shaped by failure and/or success.', 'Discuss the extent to which the beliefs and/or viewpoints of one or more characters were challenged by those around them.', 'Discuss the extent to which a relationship(s) between characters can be described as tragic.', 'Discuss the extent to which one or more characters was a strong leader.']
      },
      checks: ['I answered every part of the question, and said how far I agree.', 'I analysed ideas and values. I didn’t just retell the story.', 'I used the whole poem, with at least one passage from Books 9 to 12.', 'Each paragraph has a short quote or a Latin term, and says how it proves my point.', 'I linked my point to Augustus’ Rome, and brought in a scholar or Homer.']
    },
    '91396': {
      name: 'AS 91396: Analyse the impact of a significant historical figure on the classical world', level: 'Level 3, 6 credits', words: [800, 900], pages: '5 to 6', about: 'a historical figure of the classical world',
      themes: { S: 'Status', I: 'Ideology', L: 'Leadership', C: 'Change' },
      papers: {
        2026: ['Discuss the extent to which a significant classical figure’s reforms were met with resistance or acceptance.', 'Discuss the ways in which the character traits of a significant classical figure had an impact on the progression and/or outcome of a conflict.', 'Discuss the extent to which a significant classical figure led for the benefit of others rather than personal ambition.', 'Discuss the extent to which a significant classical figure acted in accordance with their society’s values and beliefs.'],
        2025: ['Discuss the extent to which a significant classical figure’s leadership could be described as strategic.', 'Discuss the extent to which a significant classical figure’s status was challenged by others.', 'Discuss whether a change(s) introduced by a significant classical figure was for the better or for the worse.', 'Discuss how a significant classical figure’s reputation was impacted by their involvement in a conflict(s).'],
        2024: ['In what ways did a conflict(s) involving a significant classical figure help or harm their relationship with an individual or group?', 'Discuss the extent to which a significant classical figure’s status was damaged by their own behaviour.', 'Discuss the impact that popular support had on a significant classical leader’s decisions and actions.', 'Discuss the extent to which an ideology held by a significant classical figure was unconventional or innovative.'],
        2023: ['Discuss the extent to which a significant classical figure’s ideology was challenged by those close to them.', 'Discuss the extent to which a significant classical figure’s status improved over their lifetime.', 'Discuss the extent to which a significant classical figure faced criticism because of their leadership.', 'Discuss the extent to which change suggested or brought about by a significant classical figure was accepted by others.'],
        2022: ['Discuss the extent to which a significant classical figure’s ideology (a set of beliefs, e.g. religious, political, philosophical, military, or scientific) gained them more enemies than allies.', 'Discuss the extent to which a significant classical figure successfully dealt with one or more challenges to their leadership.', 'Discuss the extent to which a significant classical figure used one or more relationships to bring about social and/or political change.', 'Discuss the extent to which conflict involving a significant classical figure was peacefully resolved.'],
        2021: ['Discuss the extent to which a significant classical figure’s decisions and/or actions restricted the freedom of others.', 'Discuss the extent to which a significant classical figure took risks.', 'Discuss the extent to which a significant classical figure challenged established ideas and beliefs.', 'Discuss the extent to which the actions of a significant classical figure caused conflict.']
      },
      checks: ['I answered “to what extent”: I weighed both sides and came to a judgement.', 'I analysed. I didn’t just tell the story of the campaign.', 'Every paragraph has evidence from an ancient source, with its author named.', 'I judged my sources: when they wrote, who they used, and where they disagree.', 'I used a modern scholar or another point of view, and answered it.', 'I wove the wider context through the essay, not just into one paragraph.']
    },
    // Roman art. The papers' own words, checked on nzqa.govt.nz on 24 Dec 2026. NZQA sets no themes for this standard for 2027, so these four come from the standard itself (themeNote says so).
    '91395': {
      name: 'AS 91395: Analyse the significance of a work(s) of art in the classical world', level: 'Level 3, 4 credits', words: [800, 900], pages: '5 to 6', about: 'one or more classical works of art or buildings',
      themes: { F: 'Form and function', T: 'Style and technique', P: 'Patrons and power', B: 'Beliefs and values' },
      themeNote: 'NZQA hasn’t set themes for this exam, so these come from the standard itself.',
      papers: {
        2026: ['Discuss the depiction of a figure(s) in one or more classical art works. To what extent is the style of that depiction typical of the period in which it was created? (Figures can be human or mythological.)', 'Discuss the ways in which the form and/or function of one or more classical art works reflects the importance of an individual and/or group associated with it.', 'Discuss the extent to which the design and/or construction of one or more classical art works could be considered complex.', 'Discuss how military themes or accomplishments are characterised in one or more classical art works, and how this reflects the historical context of the work(s).'],
        2025: ['Discuss the extent to which idealism could be used to describe the style of one or more classical art works.', 'Discuss the extent to which conflict was a focus of one or more classical art works.', 'Discuss the significance of narrative as a feature of one or more classical art works.', 'Discuss the extent to which political and/or religious beliefs influenced the form and function of one or more classical art works.'],
        2024: ['Discuss how and why mythical and/or historical imagery features in one or more classical art works.', 'Discuss the extent to which naturalism was effectively conveyed in one or more classical art works.', 'In what ways was the form of one or more classical art works impacted by its location and/or the social activities that were associated with it?', 'Discuss the extent to which the decoration techniques and/or design used to create one or more classical art works were typical of their time.'],
        2023: ['Discuss the extent to which one or more classical art works reflected behaviour typical of the society in which it was produced.', 'Discuss the extent to which mood was effectively conveyed in one or more classical art works.', 'Discuss the extent to which techniques enhanced the visual appeal of one or more classical art works. (Techniques means painting/decoration processes, materials, sculptural styles, and construction.)', 'Discuss the extent to which one or more classical art works had a social and / or political function.'],
        2022: ['Discuss the extent to which peaceful or violent action was able to be conveyed in one or more classical art works.', 'Discuss the extent to which the form and function of one or more classical art works were connected.', 'Discuss the extent to which one or more classical art works reflected the value of piety. (Piety means religious respect or devotion.)', 'Discuss the extent to which an illusion of depth was able to be achieved in one or more classical art works.'],
        2021: ['Discuss the extent to which a classical artist(s) successfully brought their art work(s) to life.', 'Discuss the extent to which one or more classical art works fulfilled more than one function.', 'Discuss the extent to which one or more classical art works celebrated peace and/or prosperity.', 'Discuss the extent to which a classical artist(s) was innovative with their use of space when creating an art work(s).']
      },
      checks: ['I wrote the number of my question, and I said how far I agree.', 'Every time I described a feature, I said “so what?”', 'I went deep on one work. Other works are there to prove a point about it.', 'I used evidence from outside the work, such as an ancient writer or an inscription.', 'I linked the work to its own time: who paid, who saw it, and what they were meant to think.', 'I looked at the other side, and answered it.']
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
    { id: 'y12-il', year: 'Year 12, new to Classics', name: 'The Iliad', exam: '91200', unit: 'units/y12-il/', note: 'An option for Year 12s who are new to Classical Studies. If you sat AS 91200 in Year 11, choose the Iliad with AS 91394 instead.',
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
    // The Iliad again, for the Level 3 exam. Nic, 24 Dec 2026: "those who ahve done 91200 do 91394". Its quotes are the ones above, sorted by the 91394 themes (th), plus a few more.
    { id: 'y12-il3', year: 'Year 12, after AS 91200', name: 'The Iliad', exam: '91394', unit: 'units/y12-il/', note: 'For Year 12s who sat AS 91200 in Year 11. This is a Level 3 exam.',
      from: 'y12-il', th: { i1: 'LV', i2: 'LS', i3: 'SV', i4: 'DV', i5: 'SV', i6: 'LV', i7: 'L', i8: 'LD', i9: 'SV', i10: 'V', i11: 'SV', i12: 'SV', i13: 'DV', i14: 'DV', i15: 'LDV', i16: 'V', i17: 'V', i18: 'V', i19: 'SD', i20: 'LD', i21: 'SD', i22: 'SV', i23: 'V', i24: 'V', i25: 'SV', i26: 'S' },
      checks: ['I answered every part of the question, and said how far I agree.', 'I analysed ideas and values. I didn’t just retell the story.', 'I used the whole poem, with at least one passage from Books 16 to 24.', 'Each paragraph has a short quote or a Greek term, and says how it proves my point.', 'I linked my point to what Homer’s audience valued, and brought in a scholar.'],   // the 91394 list is written for Virgil
      quotes: [
        ['j1', '1-1', 'Achilles asks why anyone should follow Agamemnon', 'why should any Achaean {leap to obey} your orders to march or wage war?', 'Iliad 1.148–171', 'LS'],
        ['j2', '4-1', 'Hector tells Andromache what hurts him most about the future', 'not even {that sorrow} moves me as does the thought of {your grief}', 'Iliad 6.440–493', 'SD'],
        ['j3', '5-2', 'The dying Patroclus tells Hector who really won', '{Zeus and Apollo} it was who gave you {victory}', 'Iliad 16.777–867', 'DV'],
        ['j4', '7-3', 'Achilles ends the quarrel', 'we must {quell the anger} in our hearts', 'Iliad 19.1–73', 'LS'],
        ['j5', '8-1', 'The River to Achilles', 'you are {more than a man} in strength and in {dark deeds} too', 'Iliad 21.200–297', 'V'],
        ['j6', '8-1', 'Hector’s dying words to Achilles', 'The {heart} in your breast is {iron} indeed', 'Iliad 22.296–366', 'SV'],
        ['j7', '9-1', 'Apollo on what Achilles has turned into', 'as devoid of {pity}, and of the {shame} that benefits men', 'Iliad 24.1–76', 'V'],
        ['j8', '9-1', 'Priam asks Achilles for mercy', '{show mercy} towards me, remembering your own {father}', 'Iliad 24.468–551', 'SV'],
        ['j9', '9-1', 'Achilles tells Priam how life works', 'we {live in sorrow}, while they are {free from care}', 'Iliad 24.468–551', 'SV'],
        ['j10', '1-0', 'Toohey on what the warrior world runs on', 'The maintenance of {timē} is {central}.', 'Peter Toohey, Reading Epic, ch. 2', 'V', 's'],
        ['j11', '3-2', 'Dodds on Zeus', 'no indication in the narrative of the Iliad that Zeus is concerned with {justice}', 'E. R. Dodds, The Greeks and the Irrational', 'V', 's'],
        ['j12', '4-2', 'Schein on why kleos matters', '{compensation or consolation} for death', 'Seth Schein, The Mortal Hero', 'V', 's'],
        ['j13', '8-1', 'Weil on what the poem is really about', 'the true hero, the true subject, the centre of the Iliad is {force}', 'Simone Weil, “The Iliad, or the Poem of Force”', 'V', 's'],
        ['j14', '10-1', 'Farron on how the warriors treat women', 'a deeply feeling person is treated like a {lifeless object}', 'Steven Farron, “The Portrayal of Women in the Iliad”', 'SV', 's']
      ],
      plans: [
        { y: 2026, n: 2, line: 'The quarrel between Achilles and Agamemnon reveals the flaws of both men to a great extent: Agamemnon needs to look powerful, and Achilles puts his honour above his friends. But Homer blames their values as well as the men.',
          paras: [
            ['Agamemnon confuses holding power with deserving it.', ['i3', 'j1'], 'He takes the prize because he can. After that he has the title, but not the loyalty of his best fighter.'],
            ['Achilles is right about the insult, and wrong about when to stop.', ['i18', 'i19'], 'Ajax isn’t defending Agamemnon. He is asking about the friends who are dying while Achilles sits in his hut.'],
            ['Making up shows the flaws again.', ['j4', 'i20'], 'Achilles lets go of his anger, but only because Patroclus is dead. Agamemnon blames Zeus in front of the whole army.']],
          wide: 'Toohey says that the maintenance of timē is central to this world. If honour is public, neither man can back down without losing some of it.', watch: 'The question is about what the relationship reveals. Don’t write two character studies. Keep bringing it back to what each man does to the other.' },
        { y: 2026, n: 3, line: 'Achilles first deals with his grief by making other people suffer. When he finally sees his own grief in Priam, he becomes human again.',
          paras: [
            ['He turns grief for Patroclus into revenge.', ['i21', 'j5'], 'He accepts his own death to get to Hector. The River’s words tell us that he is now both more and less than a man.'],
            ['He refuses to see Hector’s suffering.', ['i22', 'j6', 'j7'], 'Lions and wolves don’t feel pity, and he has chosen to be one of them. Even a god is disgusted.'],
            ['Priam makes him look.', ['j8', 'i25', 'j9'], 'He weeps for his own father and for Patroclus, next to the father of the man he killed. Now he says we.']],
          wide: 'Weil says that force is the real subject of the poem, and that it crushes the winner as well as the loser. Book 24 is the moment when force stops.', watch: 'There are two parts here: how he dealt with suffering, and what it tells us about his identity. Answer both of them in every paragraph.' },
        { y: 2024, n: 3, line: 'Hector fails his family and his city in the end, but only because his responsibilities pull in opposite directions. Agamemnon’s failure is worse, because he chose it.',
          paras: [
            ['Hector knows exactly what he owes, and to whom.', ['i13', 'j2'], 'He loves Andromache and can see what will happen to her. Aidos still sends him back to the front.'],
            ['He puts his name ahead of their safety.', ['i14', 'i23'], 'Troy needs him alive. Outside the walls he thinks about glory, and when he dies the city has lost its defender.'],
            ['Agamemnon fails his men without that excuse.', ['i7', 'i8'], 'His job was to share out honour and hold the army together. He wants to run away, and Odysseus has to tell him so.']],
          wide: 'Redfield reads Hector as the real tragic hero of the poem: he fights to protect his home, and it is fighting that takes him away from it.', watch: 'Say what each responsibility is before you judge it. A Greek audience might say that Hector did his duty by going back.' },
        { y: 2023, n: 3, line: 'The heroes of the Iliad are never solely responsible, because the gods are in everything they do. But Homer still makes them pay for their choices, so having help from a god doesn’t remove the blame.',
          paras: [
            ['Agamemnon says that a god did it, and still pays.', ['i20'], 'He blames atē, but he offers gifts to make up for it. If it had nothing to do with him, he would owe nothing.'],
            ['Patroclus is killed by a god, a man and his own choice.', ['j3', 'i16'], 'Apollo strikes him, but only at the fourth charge. Diomedes got the same kind of warning in Book 5, and he stepped back.'],
            ['Achilles’ decisions are the most his own.', ['i21', 'i26'], 'He knows that going back means his death, and he chooses it. Zeus orders him to return the body, but the pity he shows Priam is his.']],
          wide: 'Scholars call this double motivation: the act belongs to the god and to the human. Dodds saw no sign that Zeus cares about justice, and Lloyd-Jones disagreed.', watch: 'Solely is the key word. Don’t try to prove that it was all the gods, or all the humans.' }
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
        ['x2', '0-5', 'The Spartans on Philip’s peace for Greece', 'what was not agreed on by the cities but {imposed by a conqueror} was not peace but {servitude}', 'Justin 9.5', 'CI'],
        ['x3', '1-1', 'Alexander takes the throne', 'only the {name of the king} had been changed', 'Named as Curtius Rufus in the booklet, but probably a modern summary: Curtius’ first two books are lost. Don’t quote it as Curtius', 'SC'],
        ['x4', '1-1', 'Why Alexander destroyed Thebes', 'by this {act of terror} take the {heart} out of anyone else who might venture to rise against him', 'Diodorus 17.9', 'L'],
        ['x5', '1-2', 'Alexander throws his spear into the beach', 'he accepted Asia as a {spear-won gift} from the {gods}', 'Diodorus 17.17', 'SI'],
        ['x6', '1-5', 'Alexander after the Granicus', 'He showed great care for the {wounded}, {personally visiting} every one of them', 'Arrian, Anabasis 1.16', 'L'],
        ['x7', '2-1', 'The legend of the Gordian knot', 'whoever could undo the knot on its yoke was {destined to rule Asia}', 'Arrian, Anabasis 2.3', 'SI'],
        ['x8', '2-2', 'Alexander’s message to Darius’ family', 'it had been a {legitimate contest} for the control of {Asia}', 'Arrian, Anabasis 2.12', 'S'],
        ['x9', '2-2', 'Curtius on how Alexander treated the royal women', 'he outshone all previous kings in {self-control} and {clemency}', 'Curtius 3.12', 'LS'],
        ['x10', '2-3', 'What happened to the men of Tyre', '{crucified} all the men of military age, who numbered at least {two thousand}', 'Diodorus 17.46', 'L'],
        ['x11', '2-3', 'Curtius on Alexander’s cruelty to Batis', 'his {recent successes} already suggesting to his mind {foreign modes of behaviour}', 'Curtius 4.6', 'CI'],
        ['x12', '2-4', 'Curtius on why Alexander went to Siwah', 'he either considered or {wanted others to believe} that {Jupiter} was his ancestor', 'Curtius 4.7–8', 'SI'],
        ['x13', '2-6', 'Why Alexander burned Persepolis, says Arrian', 'he intended to {punish the Persians} for their {invasion of Greece}', 'Arrian, Anabasis 3.18', 'I'],
        ['x14', '3-2', 'Arrian on why Parmenion had to die', 'it was now {too dangerous} to let him survive after his {son’s execution}', 'Arrian, Anabasis 3.26', 'LS'],
        ['x15', '3-3', 'What Cleitus thought of the new Alexander', 'Cleitus had not concealed his distaste for Alexander’s shift to a more {barbarian lifestyle}', 'Arrian, Anabasis 4.8–9', 'CI'],
        ['x16', '3-3', 'Alexander sobers up after killing Cleitus', 'he had {murdered} a {fine soldier}', 'Curtius 8.2', 'LS'],
        ['x17', '3-4', 'Callisthenes speaks against proskynesis', 'Will you enforce {obeisance} on Greeks too, the {freest people on earth}?', 'Arrian, Anabasis 4.11', 'CI'],
        ['x18', '3-4', 'How the speech went down', 'greatly {displeased} Alexander, but caught the {mood of the Macedonians}', 'Arrian, Anabasis 4.12', 'CSI'],
        ['x19', '3-5', 'The pages explain why they plotted', 'not as a {king} with free-born subjects but as a {master} with his slaves', 'Curtius 8.6–8', 'LCI'],
        ['x20', '3-6', 'Porus, asked how he wants to be treated', 'Treat me, Alexander, {like a king}.', 'Arrian, Anabasis 5.19', 'LS'],
        ['x21', '3-6', 'Arrian on Alexander’s ambition', 'would have searched {far beyond} for something {unknown}', 'Arrian, Anabasis 7.1', 'L'],
        ['x22', '4-1', 'Alexander tries to push the army on at the Hyphasis', '{labour and danger} have their reward in {glory}', 'Arrian, Anabasis 5.26', 'LI'],
        ['x23', '4-1', 'Coenus answers him', 'I shall speak for the {army at large}', 'Arrian, Anabasis 5.27', 'L'],
        ['x24', '4-1', 'Alexander sulks in his tent', 'counting {retreat} a confession of {defeat}', 'Plutarch, Alexander 62', 'LS'],
        ['x25', '4-3', 'Arrian on the water poured out in the desert', 'as evidence of Alexander’s power of {endurance and self-control}', 'Arrian, Anabasis 6.26', 'L'],
        ['x26', '4-4', 'Arrian on the Susa weddings', 'This appeared the {most popular thing} which Alexander ever did', 'Arrian, Anabasis 7.4', 'CS'],
        ['x27', '4-5', 'Alexander’s prayer at the Opis banquet', 'a {unity of purpose} between Macedonians and Persians and a {partnership in empire}', 'Arrian, Anabasis 7.11', 'CI'],
        ['x28', '1-4', 'Hammond on the Granicus', 'due to the {military genius} of Alexander', 'N. G. L. Hammond', 'L', 's'],
        ['x29', '3-2', 'Cartledge on the Philotas affair', 'it was a conspiracy {against Philotas} actively endorsed if not initiated by {Alexander}', 'Paul Cartledge, Alexander the Great, p. 139', 'LS', 's'],
        ['x30', '4-1', 'Lane Fox on the Hyphasis', 'It was not so much a {mutiny} as the expression of a {deep despair}.', 'Robin Lane Fox, Alexander the Great, p. 398', 'L', 's'],
        ['x31', '4-2', 'Strauss sums Alexander up', 'Alexander was a {great general} but he was also a great {killer of innocent people}', 'Barry Strauss, quoted by Paul Cartledge', 'L', 's']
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
            ['He planned beyond the next battle.', ['x4', 'x28'], 'Thebes kept most of Greece quiet, until Sparta rebelled in 331 BCE. The coastal sieges beat the Persian navy from the land.'],
            ['He used religion and image as strategy.', ['x5', 'x7', 'x12'], 'The spear, the knot and Siwah all told people that his rule was meant to be.'],
            ['Anger and pride could take over.', ['x11', 'x16', 'x24'], 'Batis, Cleitus and the days in his tent did nothing to help his plans.']],
          wide: 'Much of the case for his genius comes through Ptolemy, one of his own generals. Hammond trusts him more than most scholars do.', watch: 'Strategic means planned with a goal. Don’t just list battles that he won.' },
        { y: 2022, n: 2, line: 'Alexander dealt with challenges to his leadership quickly and usually successfully, but his methods grew harsher, and at the Hyphasis he lost.',
          paras: [
            ['Early challenges: speed and terror.', ['x3', 'x4'], 'He removed his rivals and made an example of Thebes. The other Greek cities didn’t forget it.'],
            ['Challenges at court: trials and killings.', ['x14', 'x29', 'x19'], 'Philotas and Parmenion were gone within weeks. It worked, but it fed the hatred behind the pages’ plot.'],
            ['Challenges from the army: one loss, one win.', ['x23', 'x30', 'x27'], 'He had to turn back in India. By Opis he had 30,000 Persian replacements, so the men gave in first.']],
          wide: 'Macedonian kings ruled with the army’s consent. Follow how much Alexander still needed it by 324.', watch: 'Decide what successful means: did the challenge end, or did the reason for it go away?' }
      ] },
    // Roman art and architecture: an optional extra. Quotes are the ancient sources on its pages; the works themselves are the main evidence.
    { id: 'y13-ra', year: 'Year 13 (optional)', name: 'Roman art and architecture', exam: '91395', unit: 'units/y13-ra/', note: 'In this exam the work of art is your main evidence. These short quotes are the ancient evidence that goes with it.',
      quotes: [
        ['x1', '1-2', 'Anchises tells Romans what their art is', 'with sovereign sway to {rule the nations}', 'Virgil, Aeneid 6.847–53', 'BP'],
        ['x2', '1-3', 'Vitruvius’ three rules for a building', 'due reference to {durability, convenience, and beauty}', 'Vitruvius, On Architecture 1.3.2', 'FT'],
        ['x3', '1-3', 'Vitruvius on the volcanic powder in concrete', 'even when piers of it are constructed in the sea, they {set hard under water}', 'Vitruvius, On Architecture 2.6.1', 'T'],
        ['x4', '1-4', 'Frontinus on aqueducts and pyramids', 'the {idle pyramids}, or those other works of the Greeks, {useless but famous}', 'Frontinus, On Aqueducts 1.16', 'FP'],
        ['x5', '2-1', 'Augustus says who voted for the Ara Pacis', 'the {Senate} decided that an {altar of the Peace of Augustus} should be dedicated', 'Augustus, Res Gestae 12', 'P'],
        ['x6', '2-1', 'What the Ara Pacis was used for', 'it ordered the magistrates, the priests and the Vestal Virgins to make {a sacrifice there every year}', 'Augustus, Res Gestae 12', 'FB'],
        ['x7', '2-3', 'Josephus on the treasure in the parade', 'the {golden table}, of the weight of many talents; the {candlestick} also, that was made of gold', 'Josephus, The Jewish War 7.148–149', 'P'],
        ['x8', '2-4', 'An emperor sees Trajan’s Forum', 'a construction {unique under the heavens}', 'Ammianus Marcellinus 16.10.15', 'PT'],
        ['x9', '2-5', 'The Senate on what guided Constantine', 'inspired by {the divine} and by the greatness of his mind', 'Inscription, Arch of Constantine', 'BP'],
        ['x10', '2-5', 'What the arch calls Maxentius', 'avenged the state on {the tyrant} and all his followers at one stroke', 'Inscription, Arch of Constantine', 'P'],
        ['x11', '3-4', 'Annobal describes himself', '{adorner of his country}, lover of peace among citizens', 'Inscription, theatre at Lepcis Magna (IRT 321)', 'P'],
        ['x12', '3-4', 'Annobal says who paid', 'had this built with {his own money}, and he also dedicated it', 'Inscription, theatre at Lepcis Magna (IRT 321)', 'P'],
        ['x13', '3-5', 'Martial on what the Colosseum replaced', 'what used to be a {master’s pleasure} is {the people’s}', 'Martial, On the Shows 2', 'PF'],
        ['x14', '3-5', 'Martial praises the emperor', '{Rome is given back to herself}', 'Martial, On the Shows 2', 'P'],
        ['x15', '4-1', 'A late writer on the names at Hadrian’s Villa', 'he could give its parts the names of the {most famous provinces and places}', 'Historia Augusta, Hadrian 26.5', 'P'],
        ['x16', '4-1', 'Nothing left out at Hadrian’s Villa', 'he even made {an Underworld}', 'Historia Augusta, Hadrian 26.5', 'B'],
        ['x17', '4-2', 'Polybius on the wax masks', 'represent the deceased with {extraordinary fidelity} both in shape and colour', 'Polybius, Histories 6.53', 'TB'],
        ['x18', '4-2', 'Pliny on the good old days', '{portraits modelled in wax} were arranged, each in its separate niche', 'Pliny the Elder, Natural History 35.2', 'BT'],
        ['x19', '4-2', 'Pliny on the art he doesn’t like', 'not statues made by {foreign artists}, or works in bronze or marble', 'Pliny the Elder, Natural History 35.2', 'TB'],
        ['x20', '4-4', 'Pliny on the dove mosaic', 'throwing the {shadow of its head upon the water}', 'Pliny the Elder, Natural History 36.60', 'T']
      ],
      plans: [
        { y: 2026, n: 2, line: 'The Ara Pacis looks like a gift from the Senate to the gods, but its form makes one man’s family the centre of Rome’s peace, so it reflects Augustus far more than the group that paid for it.',
          paras: [
            ['Its function belongs to a group.', ['x6'], 'The altar was for a yearly sacrifice by magistrates, priests and Vestals. The priests and senators have their own place in the procession.'],
            ['Its form puts a family at the front.', ['x5'], 'Children had hardly been shown on a state monument before. They remind people of the marriage laws of 18 BCE, and they show the public the heirs. Augustus only says that the Senate decided on the altar.'],
            ['Its myths belong to Augustus too.', [], 'The bearded man, Aeneas or Numa, is dressed like Augustus. Either way the emperor stands in line with the founders of Rome.']],
          wide: 'The Parthenon frieze has a procession as well, but nobody on it can be named. Augustus took a form that Athens used for its people, and used it for his relatives.', watch: 'Don’t say that Augustus ordered it. The Senate voted for it, and that is part of your argument.' },
        { y: 2025, n: 1, line: 'Idealism describes the Augustus of Prima Porta to a great extent, but it is idealism with a job to do, because every perfect feature makes a political claim.',
          paras: [
            ['The body is ideal, and it is borrowed.', ['x19'], 'The pose comes from the Doryphoros. It turns a man who was often ill into a calm athlete, and it links Rome with the great days of Athens.'],
            ['The face never gets old.', ['x17'], 'He looked about 30 in his portraits all his life. Compare the lined faces of the Republic, where age was the proof that you could be trusted.'],
            ['But the armour is about a real event.', ['x1'], 'The Parthians did hand back the standards in 20 BCE. The scene makes a deal look like a victory, so even the history has been tidied up.']],
          wide: 'Later emperors chose again. Philip brings back the wrinkles in the 240s CE, when Rome wanted a soldier.', watch: 'Idealism isn’t the same as lying. Say what was made perfect, and why.' },
        { y: 2022, n: 2, line: 'The form and function of the Colosseum were closely connected, because the same features that moved fifty thousand people safely also put them in their place.',
          paras: [
            ['The form solves a practical problem.', ['x2'], 'Eighty entrances, ring corridors and vaults let the crowd in and out. It fits all three of Vitruvius’ rules, though he wrote long before it was built.'],
            ['The seating has a social function.', ['x13'], 'Senators sat at the front, and women, slaves and the poor at the top. Martial says that the building belongs to the people. The seats say that the people come in ranks.'],
            ['The site has a political function.', ['x14'], 'It stands on Nero’s lake. Before anybody walks in, the Flavians have already said that they aren’t Nero.']],
          wide: 'It was probably paid for with spoils from Judaea, so it belongs with the Arch of Titus as a monument of the same victory.', watch: 'The columns on the outside hold nothing up. Use them as your “but”: this is form that is there for show. And don’t forget that people died here.' },
        { y: 2022, n: 4, line: 'The reliefs in the Arch of Titus create an illusion of depth to a great extent, and it works because the sculptor used the visitor’s own movement.',
          paras: [
            ['Different heights of relief make layers.', ['x7'], 'The front figures are almost statues, and the back ones are only scratched in. The treasures that Josephus describes are held up against empty space.'],
            ['The arch at the edge turns the corner.', ['x7'], 'It is carved at an angle, going away into the stone, so the parade seems to pass you and leave.'],
            ['There are limits.', ['x20'], 'On the other side Titus and his horses make a flatter pattern. Painters and mosaic makers could use colour and shadow as well, as the dove mosaic shows.']],
          wide: 'Trajan’s Column, thirty years later, goes the other way. Its relief is very low, and people are bigger than buildings, because a clear story mattered more than depth.', watch: 'Don’t only describe the spoils. The question is about depth, so say how each feature makes space.' }
      ] },
    // Virgil: an optional extra beside Alexander. Nic said yes to adding it, 24 Dec 2026.
    { id: 'y13-vi', year: 'Year 13 (optional)', name: 'Virgil’s Aeneid', exam: '91394', unit: 'units/y13-vi/',
      quotes: [
        ['x1', '1-1', 'Virgil sums up his hero in the opening lines', '{exiled by fate}, first came from the coast of Troy to {Italy}', 'Aeneid 1.1–11', 'V'],
        ['x2', '1-1', 'Virgil asks why Juno makes a good man suffer', 'Can there be such {anger} in the minds of the {gods}?', 'Aeneid 1.1–11', 'V'],
        ['x3', '1-1', 'Jupiter’s promise to Rome', 'I’ve given them {empire without end}', 'Aeneid 1.278–96', 'V'],
        ['x4', '1-1', 'Aeneas in the storm, wishing he had died at Troy', 'three, four times {fortunate} were those who chanced to {die} in front of their father’s eyes', 'Aeneid 1.94–101', 'LS'],
        ['x5', '1-1', 'Aeneas cheers up his men on the shore', 'perhaps one day you’ll even {delight in remembering} this', 'Aeneid 1.198–207', 'LD'],
        ['x6', '1-1', 'Dido welcomes the Trojans', 'Trojans and Tyrians will be treated by me {without distinction}', 'Aeneid 1.562–78', 'LS'],
        ['x7', '1-2', 'Aeneas picks up his father', 'I will carry you on {my shoulders}: that task {won’t weigh} on me', 'Aeneid 2.707–11', 'DS'],
        ['x8', '1-2', 'Creusa’s ghost tells Aeneas to let her go', 'This has not happened without the {divine will}', 'Aeneid 2.776–84', 'VS'],
        ['x9', '1-4', 'Virgil on Dido and the cave', 'she calls it {marriage}: and with that name disguises her {sin}', 'Aeneid 4.165–72', 'SV'],
        ['x10', '1-4', 'Mercury tells Aeneas off in Carthage', 'Alas, {forgetful} of your {kingdom and fate}!', 'Aeneid 4.265–76', 'DL'],
        ['x11', '1-4', 'Dido finds out that Aeneas is leaving', 'because of you all {shame} too is lost, the {reputation} I had', 'Aeneid 4.305–30', 'S'],
        ['x12', '1-4', 'Aeneas’ last words to Dido before he goes', 'I do not take course for {Italy} of my own {free will}', 'Aeneid 4.333–61', 'DS'],
        ['x13', '1-4', 'Dido’s curse', 'Let there be no {love or treaties} between our peoples', 'Aeneid 4.621–9', 'SV'],
        ['x14', '2-1', 'Neptune’s price for a safe trip to Italy', '{one life} that will be given for {the many}', 'Aeneid 5.812–15', 'VD'],
        ['x15', '2-2', 'Aeneas meets Dido among the dead', 'I was {commanded by gods}, who drove me by their {decrees}', 'Aeneid 6.455–76', 'DS'],
        ['x16', '2-2', 'Anchises tells Romans what their skill is', 'to {spare the conquered}, and {subdue the proud}', 'Aeneid 6.851–3', 'LV'],
        ['x17', '2-2', 'Anchises begs Caesar and Pompey to stop', 'never turn the powerful forces of your {country} on {itself}', 'Aeneid 6.832–5', 'SV'],
        ['x18', '2-3', 'Juno can’t change fate, but she can make trouble', 'if I cannot sway the gods, I’ll {stir the Acheron}', 'Aeneid 7.310–18', 'V'],
        ['x19', '2-3', 'Turnus after Allecto’s visit', 'desire for the sword raged in him, and the {accursed madness of war}', 'Aeneid 7.458–62', 'V'],
        ['x20', '2-4', 'Aeneas picks up the shield', 'lifting to his shoulder the {glory} and the {destiny} of his heirs', 'Aeneid 8.729–31', 'DV'],
        ['x21', '3-1', 'Turnus answers the omens', 'I have my own {counter destiny}, to root out the {guilty race}', 'Aeneid 9.133–9', 'LV'],
        ['x22', '3-1', 'Why Turnus didn’t open the gates and win the war', '{rage} and insane desire for {slaughter} drove him', 'Aeneid 9.756–61', 'LV'],
        ['x23', '3-2', 'Jupiter comforts Hercules before Pallas dies', 'virtue’s task is this, to {increase fame by deeds}', 'Aeneid 10.467–9', 'V'],
        ['x24', '3-2', 'Aeneas kills a man who is begging for his life', 'bending the {suppliant’s} neck backwards, drove in his {sword} to the hilt', 'Aeneid 10.523–36', 'SV'],
        ['x25', '3-3', 'The Latins ask to bury their dead, and Aeneas answers', 'I would gladly grant it to the {living} too', 'Aeneid 11.108–18', 'LV'],
        ['x26', '3-3', 'A Greek enemy’s opinion of Aeneas', 'Aeneas was {first in virtue}', 'Aeneid 11.285–93', 'DV'],
        ['x27', '3-4', 'Aeneas nearly spares Turnus', 'the words began to {move him} more deeply', 'Aeneid 12.938–52', 'V'],
        ['x28', '3-4', 'Aeneas kills Turnus', '{burning with rage}, he buried his sword deep in Turnus’s breast', 'Aeneid 12.938–52', 'SDV'],
        ['x29', '1-2', 'King on what living through it costs', 'In the Aeneid, {survival} is psychically far more difficult than {dying}.', 'K. C. King, Ancient Epic, p. 153', 'D', 's'],
        ['x30', '1-4', 'King on Virgil’s Dido', 'an {admirable woman} worthy of Aeneas’ love', 'K. C. King, Ancient Epic, p. 152', 'S', 's'],
        ['x31', '2-5', 'Ross on whether Aeneas changes', 'Aeneas {does not develop} and change in the course of Virgil’s narrative', 'D. O. Ross, Virgil’s Aeneid, p. 28', 'L', 's'],
        ['x32', '3-2', 'Ross on Aeneas’ killing spree in Book 10', 'a study in {pietas} totally {inverted}', 'D. O. Ross, Virgil’s Aeneid, p. 26', 'VD', 's'],
        ['x33', '3-4', 'King on the last scene', 'Virgil has made it impossible, however, to feel {happy} about Aeneas’ {choice}.', 'K. C. King, Ancient Epic, p. 166', 'V', 's'],
        ['x34', '4-3', 'Ross on Dido’s chances', 'Dido doesn’t have a {chance}.', 'D. O. Ross, Virgil’s Aeneid, p. 70', 'S', 's'],
        ['x35', '4-7', 'Moore on what Virgil thinks of Rome', 'contrasting its {noble ideals} with its {harsh reality}', 'Nicole Moore, “Subversive Interpretation in the Commissioned Epic”', 'V', 's']
      ],
      plans: [
        { y: 2026, n: 4, line: 'Aeneas is mostly driven by duty, and it costs him what he wants. But when Pallas dies, duty and revenge get so mixed up that he can’t tell them apart, and Virgil makes sure that we notice.',
          paras: [
            ['At Troy he learns that duty means living.', ['x7', 'x8', 'x29'], 'A Homeric hero could die for glory. Aeneas has to carry his father, his son and his gods out, and lose Creusa.'],
            ['In Carthage duty hurts somebody else.', ['x10', 'x12', 'x15'], 'He obeys Jupiter, so he is acting from pietas. But he says himself that he was ordered to go, so ask whether obeying is the same as being ethical.'],
            ['In the war, duty turns into fury.', ['x24', 'x32', 'x28'], 'He owes Evander and Pallas something. But Anchises told him to spare the conquered, and Turnus is on his knees.']],
          wide: 'Pietas was a virtue that Augustus claimed for himself. A poem that shows what it costs is asking Rome a hard question.', watch: 'Pietas is close to ethical duty, but it isn’t the same. Say what you mean by each one.' },
        { y: 2026, n: 1, line: 'Aeneas leads through speech when his people need hope or peace, but it is actions that decide things in this poem, and his last action goes against the words his father gave him.',
          paras: [
            ['His words hold the Trojans together.', ['x4', 'x5'], 'In the storm he wished that he was dead. On the shore he hides it and gives his men a future. That is leadership through speech.'],
            ['His words offer peace, even in a war.', ['x25', 'x26'], 'He gives the Latins more than they ask for. Even Diomedes, who fought him at Troy, tells them to join him.'],
            ['Actions still have the last word.', ['x7', 'x16', 'x28'], 'He leads out of Troy by carrying his father. At the end Turnus’ speech nearly works, and then the sword answers it.']],
          wide: 'Romans expected a leader to speak well and to fight well. Compare Turnus, whose brave speech in Book 9 is followed by a rage that loses him the war.', watch: 'The question says rather than. You need to weigh speech against action, not write about one and then the other.' },
        { y: 2023, n: 3, line: 'Nobody in the Aeneid acts completely alone, because the gods push everyone. But the gods mostly push people the way they were already leaning, so the characters still share the blame.',
          paras: [
            ['Dido is pushed by gods, and then she chooses.', ['x9', 'x34', 'x11'], 'Venus and Juno set her up. But Virgil also uses the word sin, and she knows what she has lost.'],
            ['Turnus is pushed by Allecto, and then he carries on by himself.', ['x18', 'x19', 'x22'], 'The Fury starts his rage in Book 7. In Book 9 no god stops him opening the gates. His own rage does.'],
            ['Aeneas says that the gods made him go, but nobody makes him kill Turnus.', ['x12', 'x27', 'x28'], 'He stops and he thinks. No god speaks. This is the decision that is most his own.']],
          wide: 'Fate fixes where the story ends: Rome. It doesn’t fix how much people suffer on the way, and Juno says so herself in Book 7.', watch: 'Solely is the key word. Showing that a god was involved is not enough. Say how much was left for the human to decide.' },
        { y: 2021, n: 3, line: 'The relationship between Dido and Aeneas is tragic to a great extent, because two good leaders are destroyed or damaged by something that neither of them started.',
          paras: [
            ['It starts with two people who are alike.', ['x6', 'x30'], 'Both are exiles who lead their people. She offers equality, so she has a long way to fall.'],
            ['It ends in a clash between love and duty.', ['x10', 'x11', 'x12'], 'She loses her name and her future. He loses the choice. Neither of them can win.'],
            ['The damage goes on after she dies.', ['x13', 'x15'], 'Her curse points to Hannibal and the wars with Carthage. In the Underworld she turns away, and it is Aeneas who weeps.']],
          wide: 'Compare Aeneas and Pallas, which gives you a late book. That relationship kills Pallas, breaks Evander and leads straight to the death of Turnus.', watch: 'Tragic means more than sad. Use the idea of a good person brought down by a mistake, or by forces that are too big for them.' }
      ] }
  ]
};
// from + th: use another text's quotes as well, with this exam's theme letters. So a quote is only ever corrected in one place.
window.EXAM_ROOM.texts.forEach(t => { if (t.from) t.quotes = window.EXAM_ROOM.texts.find(x => x.id === t.from).quotes.filter(q => t.th[q[0]]).map(q => Object.assign([...q], { 5: t.th[q[0]] })).concat(t.quotes); });
