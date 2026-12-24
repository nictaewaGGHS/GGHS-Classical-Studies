// What she finds for real student questions. Run from the repo root: node jar/tests/questions.js  (add -v to read the answers)
// [question, the parts that would be a right first answer ; 'none' if the notes don't cover it; ~ = anywhere in what she shows]
const JarFind = require('../jar.js'), J = JSON.parse(require('fs').readFileSync('units/y11-rr/jar.json', 'utf8')), F = JarFind([Object.assign({ id: 'y11-rr' }, J)]), V = process.argv.includes('-v');
const T = [
  ['Why did the Romans sacrifice animals?', '5/#s2 5/#s4 5/#s1'], ['What does a haruspex do?', '6/#s5'], ['Who were the Vestal Virgins?', '7/#s2'], ['What happened at the Saturnalia?', '7/#s6'], ['How did the sacred chickens work?', '6/#s3'], ['What is a numen?', '2/#s1 3/#s3 5/#s2'],
  ['what happens if a vestal virgin broke her vow', '7/#s2'], ['how long did vestal virgins serve', '7/#s2'], ['What did Karl Marx think about religion?', '1/#s4 1/#s3'], ['durkheim', '1/#s4'], ['who was max weber', '1/#s4'], ['what is functionalism', '1/#s3'],
  ['difference between sacrifice and offering', '5/#s1'], ['what is polytheism', '3/#s2'], ['how many gods did the romans have', '3/#s2'], ['Who killed the animal in a sacrifice?', '5/#s6 5/#s3'], ['what happened to the meat after a sacrifice', '5/#s7'], ['What is the suovetaurilia?', '5/#s9'],
  ['did romans do human sacrifice', '5/#s10'], ['what is devotio', '5/#s10'], ['what colour animals did they sacrifice', '5/#s2'], ['what was inside a temple', '5/#s5'], ['what did romans believe about dreams', '6/#s7'], ['What does it mean if you dream of a house on fire?', '6/#s7'],
  ['did romans believe in star signs', '6/#s8'], ['what did tiberius think of astrology', '6/#s8'], ['why was divination important', '6/#s4 6/#s1 6/#s5 8/#s1'], ['what is the difference between impetrativa and oblativa', '6/#s2'], ['why did romulus win over remus', '6/#s2'], ['what did lightning mean', '6/#s3 6/#s6'],
  ['who threw the chickens into the sea', '6/#s3'], ['what were the sibylline books', '7/#s3 6/#s4'], ['How did Rome get the Sibylline books?', '7/#s3'], ['who was the sibyl', '7/#s3'], ['what did julius caesar do to become pontifex maximus', '7/#s1'], ['what does nefastus mean', '7/#s4'],
  ['what happened on the lupercalia', '7/#s6'], ['what did they do with beans', '7/#s6'], ['how did romans get rid of ghosts', '7/#s6'], ['when was the birthday of Rome', '7/#s6'], ['what are lares', '8/#s2'], ['difference between lares and penates', '8/#s2 8/#s3'], ['what is a lararium', '8/#s2'],
  ['what happened when a baby was born', '8/#s4 3/#s3'], ['what happened when a boy became a man', '8/#s4'], ['why did the groom carry the bride over the threshold', '8/#s4'], ['what happened at a roman funeral', '8/#s4'], ['how did romans pray', '4/#s1 4/#s2 4/#s3'], ['why was the name of the god important in prayer', '4/#s1 4/#s2'],
  ['what was the secret name of rome', '4/#s1'], ['what is a curse tablet', '4/#s3'], ['why were women not allowed at sacrifices', '2/#s4 2/#s3 5/#s6'], ['what is divine intervention', '3/#s4'], ['who was the god of war', '7/#s6 3/#s2'], ['what is private religion', '8/#s1'], ['why did the romans have public festivals', '7/#s1 5/#s2'],
  ['where does the word religion come from', '1/#s1'], ['what is an augur', '6/#s2'], ['What did Livy say about signs?', '6/#s4'], ['wat is a harupsex', '6/#s5'], ['who were the vestel virgins', '7/#s2'], ['sacrafice steps', '5/#s6 5/#s3 5/#s4'], ['what happened if the sacrifice went wrong', '5/#s7'], ['caligula', '5/#s1 5/#s7'], ['Was Augustus sincere about religion?', 'none'],
  ['Why did Medea kill her sons?', 'none'], ['Who won the Trojan War?', 'none'], ['who is the prime minister', 'none'], ['how do volcanoes erupt', 'none'], ['what did romans eat for breakfast', 'any'], ['who was Achilles', 'none'], ['hello', 'none'], ['asdfgh', 'none'], ['what is the capital of france', 'none'], ['when did world war 2 start', 'none'], ['what is democracy', 'none'], ['who was cleopatra', 'none'], ['', 'none'], ['the', 'none'], ['how tall was the colosseum', 'none'], ['what did gladiators do', 'none'],
  // a second lot, written after the first were passing
  ['who was Emile Durkheim', '1/#s4'], ['opium of the people', '1/#s4'], ['what did early romans believe', '2/#s1'], ['what offerings did farmers make', '2/#s1 2/#s3'], ['what did horace write about the spring', '2/#s2'], ['who was Jupiter', '3/#s2 4/#s1'], ['who was the goddess of growth', '3/#s2'], ['how did Aeneas find the golden bough', '3/#s4'],
  ['what did the priests say before the sacrifice', '5/#s6'], ['who was the cultrarius', '5/#s6'], ['why did they cover their heads', '5/#s6'], ['how much blood does an ox have', '5/#s6'], ['where were sacrifices held', '~5/#s4'], ['who were the pullarii', '6/#s3'], ['what did romans think of thunder', '6/#s3'], ['where were the sibylline books kept', '6/#s4'],
  ['how were vestal virgins punished', '7/#s2'], ['what age were vestals chosen', '7/#s2'], ['why did politicians want to be priests', '7/#s1'], ['what are the ides', '7/#s4'], ['what is the parentalia', '7/#s6'], ['what was the festival for shepherds', '7/#s6'], ['who were the Salii', '7/#s6'], ['what did slaves do at saturnalia', '7/#s6'],
  ['what did families do at the hearth', '8/#s3'], ['what is a bulla', '8/#s4'], ['how did romans get married', '8/#s4'], ['how did they bury the dead', '8/#s4'], ['what is instauratio', '5/#s7'], ['how did Romulus found Rome', '6/#s2'], ['what did sick romans do to get better', 'any'], ['who wrote the aeneid', '3/#s4 6/#s6 7/#s3'],
  ['who was Zeus', 'none'], ['tell me about spartan mothers', 'none'], ['how do i cook pasta', 'none'], ['what is photosynthesis', 'none'], ['who is taylor swift', 'none'], ['when is the assessment due', 'none'], ['write my essay for me', 'none'], ['what was a chariot race like', 'any'], ['who built hadrians wall', 'none'], ['what is 7 times 8', 'none'],
  // Nic's questions, and more messy ones
  ['whi is pliny', '3/#s3 7/#s4 8/#s4'], ['who is pliny', '3/#s3 7/#s4 8/#s4'], ['who was pliny the elder', '3/#s3 7/#s4'], ['pliny', '3/#s3 7/#s4 8/#s4'], ['What is stratification', 'none'], ['waht is a popa', '5/#s6 5/#s3'], ['whta is augury', '6/#s2'], ['how dose a sacrifice work', '5/#s6 5/#s3 5/#s4 5/#s2'], ['wich god was for war', '3/#s2 7/#s6'], ['wehn was saturnalia', '7/#s6'],
  ['who is livy', '6/#s4 5/#s6 4/#s2 6/#s7'], ['who was tacitus', '6/#s8 6/#s4'], ['who is horace', '2/#s2 8/#s3 6/#s4'], ['who was cato', '2/#s3 5/#s9 4/#s3 8/#s3'], ['who is ovid', 'any'], ['who was trimalchio', '7/#s4 8/#s2'], ['who is pan', 'none'], ['who was nero', '8/#s4'], ['whos janus', '3/#s2 7/#s5 4/#s2'], ['sacrifise', '5/#s1 5/#s2 5/#s3 5/#s4 5/#s6'], ['what is the pontifex maximus', '7/#s2 7/#s1'], ['romans and death', '8/#s4'], ['whats an omen', '6/#s6']
];
// "Who was X?" when the notes name X but never say who X is
const P = [['whi is pliny', 0], ['who was cato', 0], ['who is horace', 0], ['who is livy', 0], ['who was tacitus', 0], ['who was max weber', 0], ['who was trimalchio', 0], ['who were the Salii', 0], ['who was Emile Durkheim', 0], ['who were the pullarii', 0]];
let bad = 0;
T.forEach(([q, want]) => { const r = F.ask(q), got = r.found.map(f => f.d.p.u), good = want === 'any' || (want[0] === '~' && got.includes(want.slice(1))) || (want === 'none' ? !got.length : want.split(' ').includes(got[0]));
  if (!good) bad++;
  if (!good || V) console.log(good ? 'ok  ' : 'FAIL', q, '→', got.join(' ') || 'none', r.sure.toFixed(2), '| keys', r.keys.map(k => k.w[0]).join(', '), '| ideas', r.ideas.map(c => c.k + ':' + c.idf.toFixed(1)).join(' '), r.fixed.join(' '));
  if (V) r.found.forEach(f => console.log('       ', f.d.p.u, f.d.cite || '', f.x)); });
P.forEach(([q, want]) => { const got = F.passing(q, F.ask(q)); if (!!got !== !!want) { bad++; console.log('FAIL passing', q, got); } });
// Whole years, as in the Gadgets tab: [year, question, 'unit section' of a right first answer (| = or); 'none'; 'key: …' = the meaning she must give]
const Y = `y11|what is a client|y11-rs 2.4
y11|what is the cursus honorum|y11-rs 2.2
y11|what is the caste system|y11-rs 1.2
y11|who was sulpicia|y11-rs G3.1
y11|what is a trembler|y11-ss 2.4
y11|why did spartans steal food|y11-ss 2.2
y11|what did prometheus steal|y11-cm 1.5
y11|what was in pandoras box|y11-cm 1.6
y11|who wrote the norse myths down|y11-cm 2.13
y11|what did phineus do wrong|y11-ar 2.2
y11|what happened to hylas|y11-ar 1.6
y11|what is social construction|y11-gm 1.2
y11|what did semonides think of women|y11-gm 2.1
y11|who were the vestel virgins|y11-rr 7
y11|who is pliny|key: Pliny the Elder, Pliny the Younger
y11|who was hesiod|key: Hesiod
y12|who was spartacus|y12-dr 1.3
y12|what happened at pharsalus|y12-dr 2.1
y12|who was cato|key: Cato the Younger
y12|who is cassius dio|key: Cassius Dio
y12|why did patroclus die|y12-il 5.2
y12|who is thersites|y12-il 2.1
y12|what is the epopteia|y12-gr 8
y12|what is the thesmophoria|y12-gr 9
y12|what is the vendidad|y12-dv 8
y12|what is a werewolf|y12-dv 14
y12|what is photosynthesis|none
y13|why did alexander burn persepolis|y13-al 2.6
y13|what happened at gaugamela|y13-al 2.5
y13|who was arrian|key: Arrian
y13|who was milman parry|y13-id-greece 2.4
y13|who was kleisthenes|y13-id-greece 6.7|y13-id-greece 6.8|y13-id-greece 7.1
y13|what is elenchus|y13-id-plato 0.2
y13|who is narcissus|y13-id-ovid 2.6
y13|what is parrhesia|y13-id-aristophanes 2.4
y13|what does the shroud mean|y13-ot 1.3
y13|where is elysium|y13-uw 3.2
y13|who is camilla|y13-vi 3.3
y13|what is a gorgoneion|key: gorgoneion
y13|who was exekias|y13-id-pots 4.3
y13|who was the berlin painter|y13-id-pots 5.5
y13|who was eumachia|y13-id-pompeii 1.4
y13|what was a thermopolium|y13-id-pompeii 1.8
y13|who is pliny|key: Pliny the Elder, Pliny the Younger
y13|how does the pantheon stay up|y13-ra 3.2
y13|who paid for the theatre at leptis magna|y13-ra 3.4
y13|why does augustus have bare feet|y13-ra 1.5
y13|who is the woman with the babies on the ara pacis|y13-ra 2.1
y13|which emperor thought he was hercules|y13-ra 4.3
y13|what did constantine do with old sculpture|y13-ra 2.5
y13|who was philomela|none`.split('\n').map(l => l.split('|'));
const fs = require('fs'), L = JSON.parse(fs.readFileSync('units/jar-units.json', 'utf8')), byYear = {};
['y11', 'y12', 'y13'].forEach(y => { byYear[y] = JarFind(L.filter(u => u.id.startsWith(y)).map(u => ({ ...JSON.parse(fs.readFileSync(`units/${u.id}/jar.json`, 'utf8')), id: u.id }))); });
Y.forEach(([y, q, ...want]) => { const r = byYear[y].ask(q), d = r.found[0] && r.found[0].d, got = d ? d.u.id + ' ' + d.p.n : 'none', keys = r.keys.map(k => k.w[0]);
  if (want[0].startsWith('key: ') ? !want[0].slice(5).split(', ').every(k => keys.includes(k)) : !want.includes(got)) { bad++; console.log('FAIL', y, q, '→', got, d ? d.p.t : '', keys.join(', ')); } });
// Every question she suggests is answered, first of all from its own unit, when it is asked there
const S = L.flatMap(u => u.ask.map(q => [u.id, q]));
S.forEach(([u, q]) => { const r = byYear[u.slice(0, 3)].ask(q, '', u); if (!r.found.length || r.found[0].d.u.id !== u) { bad++; console.log('FAIL suggested', u, q, '→', r.found.length ? r.found[0].d.u.id + ' ' + r.found[0].d.p.t : 'none'); } });
// Question types, comparing and quotes. [year, question, test of the answer]
const A = [
  // a date, a person, a reason
  ['y13', 'when was alexander born', r => /356/.test(r.found[0].x) && !r.undated], ['y12', 'when was the battle of actium', r => /31/.test(r.found[0].x) && !r.undated], ['y13', 'when was red figure invented', r => /530/.test(r.found[0].x)],
  ['y13', 'when was the battle of gaugamela', r => /331/.test(r.found.map(f => f.x).join()) && !r.undated], ['y11', 'when was the saturnalia', r => /17 December/.test(r.found[0].x)], ['y12', 'when did sulla die', r => /78/.test(r.found.map(f => f.x).join())],
  ['y13', 'when did vesuvius erupt', r => r.undated], ['y12', 'when did caesar die', r => r.undated],   // the notes never say it in so many words, and the dates nearby belong to something else
  ['y12', 'who killed patroclus', r => /Hector|Hektor/.test(r.found.map(f => f.x).join())], ['y13', 'who assassinated philip', r => /Pausanias/.test(r.found[0].x)], ['y11', 'who founded rome', r => /Romulus/.test(r.found[0].x)],
  ['y12', 'why was caesar assassinated', r => /because/.test(r.found[0].x)], ['y13', 'why did alexander burn persepolis', r => /revenge/.test(r.found[0].x)],
  // two things side by side
  ['y11', 'What’s the difference between a pontiff and an augur?', 'pontiff/augur'], ['y11', 'helots vs perioikoi', 'helots/perioikoi'], ['y11', 'how are lares and penates different?', 'lares/penates'], ['y12', 'compare Achilles and Hector', 'Achilles/Hector'],
  ['y12', 'what is the difference between magic and religion', 'magic/religion'], ['y13', 'difference between black and red figure', 'black figure/red figure'], ['y13', 'how is Aeneas different from Odysseus', 'Aeneas/Odysseus'],
  ['y11', 'compare spartan women and roman women', r => r.sides[0].found[0].d.u.id === 'y11-ss' && r.sides[1].found[0].d.u.id === 'y11-rs'], ['y11', 'what happened between Jason and Medea', r => r.kind === 'plain'], ['y11', 'what is the difference between photosynthesis and algebra', r => r.kind === 'plain' && !r.found.length],
  // only the ancient sources
  ['y11', 'Give me a quote about sacrifice', r => r.found.length > 2], ['y11', 'quotes by Plutarch', r => r.found.every(f => f.d.by === 'Plutarch')], ['y12', 'quotes about Achilles’ anger', r => r.found.every(f => f.d.by === 'Homer')], ['y11', 'quotes about dinosaurs', r => !r.found.length],
  ['y12', 'give me a quote from Cicero about Achilles', r => r.missed && r.found.every(f => f.d.by === 'Cicero')], ['y13', 'quotes about Alexander’s drinking', r => /Arrian|Curtius|Plutarch/.test(r.found[0].d.by)], ['y13', 'quotes about hell', r => !r.found.some(f => f.d.by === 'Dante')], ['y13', 'quotes from Dante about hell', r => r.found.length && r.found.every(f => f.d.by === 'Dante')],
];
A.forEach(([y, q, want]) => { const r = byYear[y].answer(q), quote = /quote/.test(q) && (r.kind !== 'quotes' || r.found.some(f => !f.d.by || f.d.kind !== 's'));
  const good = typeof want === 'string' ? r.kind === 'compare' && r.sides.map(s => s.name).join('/') === want && r.sides.every(s => s.keys.length || s.found.length) : want(r); if (!good || quote) { bad++; console.log('FAIL', y, q, '→', r.kind, (r.found || []).map(f => f.x.slice(0, 80)).join(' | ')); } });
// No modern scholar or film script is ever passed off as ancient
const wrong = L.flatMap(u => JSON.parse(fs.readFileSync(`units/${u.id}/jar.json`, 'utf8')).parts.flatMap(p => p.p)).filter(x => x[4] && /Goldsworthy|Beard|Boardman|Lane Fox|Cartledge|Hammond|Holbo|Buckley|Clauss|Grebe|Vlastos|Nietzsche|\(20\d\d\)$|^Scene|^Script/.test(x[2] + ' ' + x[3].replace(/\(?\b(tr(ans)?\.|as quoted).*/, '')));
wrong.forEach(x => { bad++; console.log('FAIL not ancient:', x[2], x[3], x[4]); });
const all = T.length + P.length + Y.length + S.length + A.length + 1; console.log(`${all - bad} of ${all} questions right`); process.exit(bad ? 1 : 0);
