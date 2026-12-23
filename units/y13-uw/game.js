/* badge-game · The Underworld through Time (Year 13): "Lost Property". The shared part is units/badge-game.js (read its notes first).
   You run the lost property desk of the underworld, from Homer to now. k = a thing that ends up on your shelf (THINGS below).
   The twist: things kept in Greece get asked for in Rome, in Dante and today (ask on a stage; got / none = what happens). So what you kept decides what lasts,
   which is the unit's question. Full marks in a topic quiz lets you look in the glove box.
   Eurydice, Proserpina, Ino and the wood of the suicides are never joked about, and are left out of the story. */
(() => {
const THINGS = { coin: 'a wet coin', cake: 'a honey cake', oar: 'an oar', chain: 'a very big dog chain', skin: 'a lion skin', bough: 'a golden bough', snake: 'a spare snake', sign: 'a sign about hope' };
(window.badgeGame || (s => (window.BADGE_STORIES = window.BADGE_STORIES || []).push(s)))({
  unit: 'y13-uw', n: 18, name: 'Lost Property', unitName: 'The Underworld through Time', yearName: 'Year 13 · The Underworld through Time',
  lead: 'You wanted a Saturday job. You’ve got one, at the lost property desk of the underworld. You’re the only person there with a pulse. People have been leaving things behind for about three thousand years, and nobody’s ever tidied the shelf.',
  ranks: [
    ['Saturday Girl', 'You’ve got a badge, a stool and a very long shelf. Nobody’s told you when Saturday ends.'],
    ['Holder of the Key', 'It doesn’t open anything. It was handed in.'],
    ['Labeller of Things', 'You’ve labelled the stool. You’ve labelled a man who sat down for too long.'],
    ['Friend of the Dog', 'He’s three-headed, and each head thinks it’s your favourite.'],
    ['Speaker to Ghosts', 'You say “next, please” better than anybody has for eight hundred years.'],
    ['Night Manager', 'It’s always night. That’s how they get you.'],
    ['Keeper of the Big Ledger', 'Everything that anybody ever lost is in here. Most of it’s hats.'],
    ['Head of the Ninth Floor Down', 'It’s the coldest office in the building. You’ve got your own kettle, and it’s frozen.'],
    ['Queen of What’s Left', 'The poets have gone home and the shelf’s still here. So are you.']
  ],
  start: () => ({ shelf: [], back: [], miss: [] }),
  step(st, S, p, o, r) {
    st.hit = null;
    if (S.ask) { const i = st.shelf.indexOf(S.ask); st.hit = i >= 0; if (st.hit) { st.shelf.splice(i, 1); st.back.push(S.ask); } else st.miss.push(S.ask); }
    if (r.k && !st.shelf.includes(r.k)) st.shelf.push(r.k);
  },
  said: (S, p, o, r, st) => (S.ask ? (st.hit ? S.got : S.none) + ' ' : '') + (r.k ? `On the shelf: ${THINGS[r.k]}.` : S.ask ? '' : 'Nothing new goes on the shelf.'),
  extra: { name: 'You looked in the glove box', locked: 'There’s a box under the counter marked GLOVES. Get 10 out of 10 in this part’s topic quiz and you can look in it.', label: () => 'Look in the glove box', text: S => S.x },
  stages: [
    { look: '1.1', t: 'Your first customer', q: 'It’s your first morning, or possibly your first night. A small man floats up to the desk. He says he’s lost something and he can’t remember what. He thinks it might have been his name. He’s dripping on your ledger.',
      o: [{ t: 'Ask him to describe it', r: [{ k: 'coin', s: '“It was short,” he says. “My mother used to shout it.” You go through all the names you know. It takes four hours. It’s Kevin. He’s so pleased that he spits out a coin and gives it to you.' }, { s: '“It was short,” he says. “My mother used to shout it.” Then he forgets what you’re both talking about, and tells you what a nice stool you’ve got. He’s back at the end of the queue by lunchtime.' }] },
        { t: 'Offer him somebody else’s', r: [{ k: 'coin', s: 'You’ve got a spare one in the drawer. He tries it on. “Agamemnon,” he says, and stands up a bit straighter. He’s left a coin on the counter. You shout after him, but he doesn’t know it’s him you’re shouting at.' }, { s: 'He takes Agamemnon. Ten minutes later there’s a very cross ghost at the desk with a hole in him and no name.' }] }],
      x: 'There’s one glove in it. It’s left-handed and it’s green.',
      why: 'For most Greeks the worst thing about death was being forgotten. Sappho tells a woman with no poetry that nobody will remember her, and that she’ll flit about unnoticed in the house of Hades. That’s why a name, a tomb and a poem mattered so much.', src: 'Sappho, fragment 55' },
    { look: '1.3', t: 'It’s the one day they’re allowed out', q: 'It’s the Anthesteria, and the dead can go up to Athens and see their families. You’ve got to have them all back by sunset. It’s sunset. You’re six hundred short. Somebody’s nan is at the front of a wine shop, singing.',
      o: [{ t: 'Shout at them', r: [{ s: '“OUT!” you shout. It works beautifully. The ghosts leave, and so do the customers, the slaves, the man who owns the shop and a donkey. You’ve got to go back up and say sorry to the donkey.' }, { k: 'cake', s: '“OUT!” you shout. They all go, and they’re very quiet about it. Somebody’s nan gives you a honey cake from off her own grave. She says you’re too thin for this work.' }] },
        { t: 'Leave a trail of honey cakes', r: [{ k: 'cake', s: 'They follow it all the way down like ducks. There’s one cake left at the end. You wrap it up for later, and later turns out to be a very long time.' }, { s: 'A snake eats every single one. He’s a good spirit and he’s got it in writing. The ghosts stay up till Thursday.' }] }],
      x: 'There’s another glove. It’s left-handed and it’s green as well. You hold them up next to each other for quite a while.',
      why: 'The Anthesteria was a real spring festival at Athens, with new wine, and it ended with a cry of “out of the door!” It may have been aimed at ghosts or at slaves: the Greek word is spelt two ways in our sources. And a friendly snake at a tomb really might get the honey cakes.', src: 'Section 1.3' },
    { look: '2.1', t: 'There’s a man in a hole', q: 'It isn’t in a hole, exactly. He’s dug one. A sailor called Odysseus is standing on the edge of the world with a sword and two dead sheep, and he’s asking for a prophet. Everybody behind your desk has got up and gone to look. There’s a very long queue, and it’s all elbows.',
      o: [{ t: 'Make them take a number', r: [{ s: 'You give out numbers. Achilles gets forty-one. He says he’d rather be first in somebody else’s queue than king of this one. Then he goes and stands in a field and won’t talk to anybody.' }, { k: 'oar', s: 'You give out numbers. A young sailor called Elpenor gets number one, and he’s so surprised that he hands you his oar to hold. He asks for it to go on top of his grave. You write that down. You underline it.' }] },
        { t: 'Let them all push', r: [{ k: 'oar', s: 'Kings go one way and heroes go the other. When it’s all over there are eleven sandals and an oar on the floor. You pick up the oar. It’s got ELPENOR on it, in very careful writing.' }, { s: 'You get pushed in. It’s only a small hole. It’s got milk, honey, wine and a sheep in it. You smell like a terrible breakfast until the fall of Rome.' }] }],
      x: 'There’s another left one. You’ve started writing to people.',
      why: 'Odysseus digs a pit, pours in honey, milk, wine, water, barley and the blood of the sheep, and keeps the ghosts back with his sword. Elpenor asks for burial with his oar on top. Achilles would rather work for a poor man than be king of all the dead.', src: 'Odyssey 11.24–43, 11.71–78 and 11.488–491' },
    { look: '2.3', t: 'He says he only wants to borrow it', q: 'There’s a very large man at the desk in a lion skin. He’s come for the dog. He’s got a form. It’s been filled in properly, which has never happened before. The dog’s under your desk with all his heads in your lap, and he doesn’t want to go.',
      o: [{ t: 'Make him sign for the dog', r: [{ k: 'chain', s: 'He signs. He’s back by teatime, and he says everybody screamed. The dog’s had a lovely day. He’s chewed right through his chain, so you put it on the shelf and tell him he’s a good boy, three times.' }, { s: 'He signs, he picks up the dog, and he picks up your desk as well, because the dog’s holding on to it. You spend the afternoon on your stool, behind nothing.' }] },
        { t: 'Say the dog’s asleep', r: [{ s: '“Which head?” he says. All three of them are looking at him. One of them’s wagging.' }, { k: 'chain', s: '“I’ll carry him then,” he says. He does, too. He’s left the chain behind, and he says you could tie up a ship with it. You could. You’ve measured it.' }] }],
      x: 'It’s a left one. It’s been chewed, but only by one of the heads.',
      why: 'Herakles really does get himself initiated into the Mysteries first, and then he asks. Hades says he can have Cerberus if he beats him without weapons. So he does it with his bare hands, shows him to a terrified king and takes him home again.', src: 'Apollodorus, Library 2.5.12' },
    { look: '2.4', t: 'That’s not the same man', q: 'Herakles is back. He’s shorter, he’s wearing a yellow dress under the lion skin, and he jumps when you say hello. The landlady from next door would like a word with him about sixteen loaves of bread.',
      o: [{ t: 'Point at him', r: [{ k: 'skin', s: 'You point. The lion skin’s on your counter before you’ve put your arm down. “It’s his,” says the god of theatre, and he shows her his slave. The slave’s already behind the shelf.' }, { s: 'You point. He gives the skin to his slave. A girl comes out and asks “Herakles” in to a big dinner, so he takes it back. The landlady comes out, so he gives it away again. You have to go and lie down.' }] },
        { t: 'Say you’ve never seen him before', r: [{ s: 'It’s true, and nobody believes you. You owe the landlady for sixteen loaves. You’re paying it off a bun at a time.' }, { k: 'skin', s: 'He’s so grateful that he cries. Then a frog says something behind him and he runs straight out of the lion skin. It’s still standing up on its own.' }] }],
      x: 'It’s a left one. There’s a frog in it. He says it’s his.',
      why: 'In the Frogs Dionysos dresses up as Herakles to get into the underworld, and it goes badly, because Herakles is the man who stole the dog and didn’t pay his bill. You can only make jokes like that if everybody in Athens already knows the stories.', src: 'Aristophanes, Frogs (405)' },
    { look: '3.2', ask: 'cake', t: 'The Romans have arrived', q: 'You go for lunch in Greece and you come back in Latin. There’s a wall now, and there are two doors: good people on the right, bad people on the left. A very polite man called Aeneas is at the desk with a priestess. He’s brought a present for the queen. She’d like something for the dog.',
      got: 'You’ve still got the honey cake from Athens. The Sibyl puts something in it, and the dog’s asleep before he’s finished chewing. It’s lasted seven hundred years, and it’s gone in one bite.',
      none: 'She wants a honey cake for the dog. You had your chance with a honey cake. She has to bake one, at the gate, with Aeneas holding the bowl.',
      o: [{ t: 'Sign for the present', r: [{ k: 'bough', s: 'It’s a branch, and it’s solid gold. You write “stick”. Aeneas looks a bit hurt. He says it’s got its own doves.' }, { s: 'It’s a branch, and it’s solid gold. The queen’s already got it on her wall. She says it goes with everything. You’re left holding the string.' }] },
        { t: 'Ask who the present’s from', r: [{ s: '“Duty,” he says. You wait. That’s it, that’s the whole answer. He’s got to go and find his dad.' }, { k: 'bough', s: 'He tells you. It starts with Troy. When he’s finished it’s dark, you’re crying and you’ve got a golden bough on your shelf. You don’t remember saying yes to it.' }] }],
      x: 'It’s a left one. You’ve got a system now. It’s a pile.',
      why: 'Virgil’s underworld has a proper map: Tartarus is on the left and Elysium is on the right. The Sibyl does send Cerberus to sleep with a drugged honey cake, and the golden bough is a present for Proserpina. Homer’s ghosts all shared one gloomy place. Virgil sorts them by how they lived.', src: 'Aeneid 6.417–425 and 6.540–543' },
    { look: '3.3', t: 'She’s getting dressed', q: 'Tisiphone’s going out to work. She’s a Fury, so it takes a while. She’s got a red dress that won’t stop dripping, and she’s standing at your desk with an armful of snakes, holding one up and then the other. “Which one goes?” she says.',
      o: [{ t: 'The one round her waist', r: [{ k: 'snake', s: '“You’ve got an eye,” she says. That leaves one over. She ties it to your shelf in a bow. It’s very cross about the bow.' }, { s: '“That one’s got a name,” she says. She doesn’t tell you what it is. She just looks at you, and so does it.' }] },
        { t: 'Tell her she looks lovely', r: [{ s: 'Nobody’s ever said that to her before. She’s got to redo her eyes, and they were on fire to start with. She’s late for work.' }, { k: 'snake', s: 'She goes red. She was already red. She pulls a snake out of her hair and gives it to you to keep. You say you couldn’t possibly. It’s already in your pocket.' }] }],
      x: 'It’s a left one. It’s for a very small hand, and it hisses.',
      why: 'Ovid really does stop his story to describe Tisiphone getting ready: a torch soaked in blood, a dripping red robe and a snake for a belt. In Virgil the rules of the underworld are very serious. In Ovid a goddess can walk in, order a disaster and go home for a wash.', src: 'Metamorphoses 4.481–511' },
    { look: '4.1', ask: 'skin', t: 'You’re under new management', q: 'You’ve been closed for thirteen hundred years. You only noticed because of the dust. Now everybody’s a Christian, there are nine floors and the forms are in Italian. A man called Dante is at the desk. He was on his way up a hill when three animals chased him. One of them’s followed him in.',
      got: 'It’s the lion. He’s seen the lion skin on your shelf. He takes it down and he holds it for a long time. Then he says thank you, and he takes it home. Nobody at the desk says anything.',
      none: 'It’s the lion. He’d like to know if you’ve got a relative of his. You look at the shelf where a lion skin isn’t. You’ve never been so happy to have nothing.',
      o: [{ t: 'Tell Dante he’s come the wrong way', r: [{ s: '“I know,” he says. “I was in the middle of my life.” You meant the door. He’s already writing it down, and he’s got it to rhyme with something two lines away.' }] },
        { t: 'Find him somebody to go round with', r: [{ s: 'There’s a quiet man in Limbo who knows the way, because he wrote it. It’s Virgil. Dante’s read all of his books. He goes bright red and asks him to sign his arm.' }] }],
      x: 'It’s a left one. There’s a poem in it. It’s about a girl he saw once, and he hopes nobody’s read it.',
      why: 'Dante meets a leopard, a lion and a she-wolf, and then Virgil turns up to guide him. Dante couldn’t read Greek and there was no Homer in Latin for him to read, so nearly everything Greek in his hell reached him through Virgil and Ovid. Influence travels in steps.', src: 'Inferno 1.31–87' },
    { look: '4.2', ask: 'oar', t: 'There’s a new sign', q: 'They’ve put a sign over the front gate. It’s nine lines long, and the last one says that you should give up hope if you come in. You’ve had complaints. One of them’s from Charon, the ferryman, who’s been here longer than anybody. He’s broken something, and he’s got a boat full.',
      got: 'He’s snapped his oar on somebody slow. You give him Elpenor’s. He reads the name on it. He goes quiet, and he rows the next lot over without hitting any of them.',
      none: 'He’s snapped his oar on somebody slow, and he needs another one. You haven’t got one. He looks at your stool. You stand up for the rest of the Middle Ages.',
      o: [{ t: 'Put your own sign under it', r: [{ k: 'sign', s: 'Yours says LOST PROPERTY, OPEN SATURDAYS, and there’s a smiley face. The management takes both of them down to have a think. They only put theirs back. You’ve still got the spare.' }, { s: 'Yours says PLEASE WIPE YOUR FEET. Everybody does. They’ve given up all hope, but they wipe their feet.' }] },
        { t: 'Tell the queue it’s only a sign', r: [{ s: '“It’s got a very confident tone,” says a man at the front. You read it again. He’s right. It says that God made it, and love did, and you can’t think where to send the complaint.' }, { k: 'sign', s: 'They want to believe you. One of them unscrews it and hands it in at the desk. There’s a new one up before you’ve finished the label.' }] }],
      x: 'It’s a left one. It was handed in by somebody who couldn’t make up his mind about it.',
      why: 'The gate really does say “All hope abandon, ye who enter in!”, and it says that God’s justice and love made it. That’s new. But the river, the ferryman with eyes of fire and the dead gathering like autumn leaves are all Virgil’s. In Dante, Charon hits the slow ones with his oar.', src: 'Inferno 3.1–9 and 3.82–117' },
    { look: '4.3', ask: 'chain', t: 'He’s let himself go', q: 'You go down to the third floor to see the dog. It’s raining and it smells. He’s got very fat, his beard’s greasy, and he’s been told to bite people. He doesn’t know you at first. Then one of the heads does.',
      got: 'You’ve brought his old chain, the one he chewed through when Herakles came. He puts all three chins on it. You sit in the rain with him until you’re both quite wet.',
      none: 'You wish you’d brought something of his. You’ve only got you. It turns out that’s all right. You sit in the rain with him until you’re both quite wet.',
      o: [{ t: 'Give him your sandwich', r: [{ s: 'It’s egg. Each head looks at the other two. You cut it into three. Virgil comes past and throws mud at him, and you say, “Excuse me, we’re having lunch.”' }] },
        { t: 'Tell him he’s a good boy', r: [{ s: 'He’s been a demon for six hundred years and nobody’s said it once. His tail goes. It knocks over eleven greedy people and part of a wall.' }] }],
      x: 'It’s a left one. It’s very old, it’s got three sets of tooth marks in it, and he’d kept it dry.',
      why: 'In Virgil, Cerberus gets a honey cake. In Dante he gets two fistfuls of mud. Later in the poem an angel says that his chin and throat are still bare from the last time he fought a hero, so Dante hadn’t forgotten Herakles. The old monsters are still there, but they’re prison guards now.', src: 'Inferno 6.13–33 and 9.97–99' },
    { look: '4.3', ask: 'snake', t: 'It’s a complaint from the tower', q: 'The Furies have got a tower to themselves now, with iron walls. They’d like Medusa sent up, because there’s a poet they want turned to stone. You ring round. She’s busy. Down at the bottom, somebody very big has stopped the heating.',
      got: 'Tisiphone sees the snake in your pocket. “You kept her,” she says. She puts it back in her hair, and it isn’t cross any more. She forgets about the poet for nearly a minute.',
      none: 'Tisiphone asks if you’ve still got anything of hers from the old days. You haven’t. “No,” she says. “Nobody does.” She goes back to screaming, but her heart’s not in it.',
      o: [{ t: 'Go and see about the heating', r: [{ s: 'It’s a lake and it’s solid ice. There’s a giant stuck in the middle of it with three faces and six wings. He’s flapping, and that’s what’s making it cold. You ask him to stop. He’s got his mouths full.' }] },
        { t: 'Put another jumper on', r: [{ s: 'You go through lost property and put on everything there is. You’re wearing nine jumpers and a toga. A man in the ice up to his neck says it’s all right for some.' }] }],
      x: 'It’s a left one. It’s frozen into a wave.',
      why: 'The three Furies stand on the tower and call for Medusa, and Virgil covers Dante’s eyes. At the very bottom hell isn’t hot. It’s a lake of ice called Cocytus, which used to be a Greek river, and Lucifer’s own wings are what freeze it.', src: 'Inferno 9.34–63 and 34.28–67' },
    { look: '4.4', ask: 'coin', t: 'They’d like to use the building', q: 'There are three people at the desk, and they’re alive. One makes films, one makes games and one’s written a book about a school. They love what you’ve done with it. They’d like the river, the dog and the boat, and they’d each like to change it a bit. The one with the film needs something small for the ferryman.',
      got: 'You’ve still got Kevin’s coin. It’s been on the shelf since the very first day. It’s in the film for four seconds. You’ve seen it nineteen times.',
      none: 'She needs a coin. You had a coin, or you might have had. She uses a bottle top and says they’ll fix it later.',
      o: [{ t: 'Tell them what it was like', r: [{ s: 'You start with a man in a hole. You get as far as the lake. They’ve stopped writing. “Didn’t anybody ever just have a nice time?” says the one with the book. You tell them about the dog.' }] },
        { t: 'Let them look round by themselves', r: [{ s: 'You can hear them on the stairs, being frightened of all the right things. The one with the game comes back up with a list. He’d like to know if the dog does tricks.' }] }],
      x: 'It’s a right one. It’s green. You go and get the pile.',
      why: 'The three-headed dog in Harry Potter goes to sleep when he hears music. That idea goes back to Orpheus, who charmed the underworld with his lyre. People still use the river, the ferryman and the dog, usually with a reason of their own. So what has lasted, and what’s really new?', src: 'Section 4.4' }
  ],
  live: st => [{ k: 'Given back', v: st.back.length + ' of 6' }],
  panel: st => (st.shelf.length ? '<h3 style="margin-top:14px">On your shelf</h3>' + BG.tags(st.shelf.map(k => THINGS[k])) : '<p class="bg-msg" style="margin:12px 0 0">Your shelf’s empty.</p>') + (st.back.length ? '<h3 style="margin-top:14px">Somebody came back for</h3>' + BG.tags(st.back.map(k => THINGS[k]), 'hot') : ''),
  end(st) {
    const n = st.back.length, why = 'This is the question in your assessment. Homer’s dog, ferryman, rivers and ghosts lasted because each new writer needed them for something. Virgil used them to talk about Rome, and Dante used them to talk about sin. Nobody keeps a thing for two thousand years without changing it.';
    const left = st.shelf.includes('bough') ? ' The golden bough’s still here. In Dante, Virgil says that heaven wants the journey to happen, and nobody needs a stick for that.' : '';
    if (n >= 4) return { t: 'Nothing’s ever really lost', s: `People came back for ${n} of the things you kept. You’ve got a full ledger, a warm dog and a very big pile of gloves. Somebody rings the bell. It’s Saturday.` + left, why };
    if (n >= 2) return { t: 'Some of it lasted', s: `People came back for ${n} of the things you kept. They’ve made up the rest, and some of it’s better. You’d never tell Homer that. He’s in Limbo, two doors down, and he can hear you.` + left, why };
    return { t: 'They had to make it all up', s: `People came back for ${n === 1 ? 'one thing' : 'nothing at all'}. They’ve built a whole new hell from what they could remember, and it’s got nine floors. You look at your nearly empty shelf. You did tell them about the dog, though, and nobody’s ever left him out.` + left, why };
  },
  pic(st, w) {
    const k = '#140e0b', c = '#cf7a3c', g = '#e2b04a';
    const icon = {
      coin: `<circle r="9" fill="${g}" stroke="${k}" stroke-width="2"/><path d="M-3-4q6 4 0 8" stroke="${k}" stroke-width="2" fill="none"/>`,
      cake: `<path d="M-13 9v-9q13-11 26 0v9z" fill="${c}" stroke="${k}" stroke-width="2"/><path d="M-13 0q6 7 13 1t13-1" fill="${g}" stroke="${k}"/>`,
      oar: `<g transform="rotate(16)"><path d="M0 10v-34" stroke="#8a5a32" stroke-width="4"/><path d="M-5 10q5 8 10 0v-14h-10z" fill="#8a5a32" stroke="${k}"/></g>`,
      chain: [0, 1, 2, 3].map(i => `<ellipse cx="${-13 + i * 9}" cy="${i % 2 ? 3 : 0}" rx="7" ry="4.5" fill="none" stroke="#6b6b6b" stroke-width="3"/>`).join(''),
      skin: `<circle r="12" fill="#a8652c" stroke="${k}" stroke-width="2"/><circle cy="1" r="7.5" fill="${g}"/><path d="M-3-1h.1M3-1h.1" stroke="${k}" stroke-width="3" stroke-linecap="round"/><path d="M-3 5q3-3 6 0" stroke="${k}" stroke-width="1.6" fill="none"/>`,
      bough: `<path d="M0 10q-2-16 4-26M0 0l-9-8M1-5l9-6" stroke="${g}" stroke-width="3.4" fill="none"/><circle cx="-9" cy="-8" r="4" fill="${g}"/><circle cx="10" cy="-11" r="4" fill="${g}"/><circle cx="4" cy="-17" r="4" fill="${g}"/>`,
      snake: `<path d="M-14 8q5-10 9 0t9 0q5-9 0-16" stroke="#5d7a3f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M4-10l-6-3" stroke="#b3261e" stroke-width="1.6"/>`,
      sign: `<rect x="-15" y="-9" width="30" height="18" rx="2" fill="#fffaf2" stroke="${k}" stroke-width="2"/><path d="M-10-3h20M-10 3h13" stroke="${k}" stroke-width="2"/>`
    };
    const heads = Math.min(3, 1 + Math.floor((st.n || 0) / 4));
    const head = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-7-6l-3-8 7 4zM7-6l3-8-7 4z" fill="#2a1f1a"/><circle r="9" fill="#2a1f1a"/><path d="M-3-2h.1M4-2h.1" stroke="${g}" stroke-width="3.4" stroke-linecap="round"/><path d="M-3 4q3 3 6 0" stroke="#f3ecdc" stroke-width="1.4" fill="none"/></g>`;
    return `<svg viewBox="0 0 200 180" width="${w}" height="${Math.round(w * .9)}" aria-hidden="true"><rect width="200" height="180" rx="10" fill="#4a3a4f"/>
      <path d="M10 48h180M10 90h180" stroke="#2c1f18" stroke-width="6"/>${st.shelf.map((t, i) => `<g transform="translate(${32 + (i % 4) * 46} ${(i < 4 ? 32 : 74)}) scale(.92)">${icon[t]}</g>`).join('')}
      <circle cx="74" cy="112" r="13" fill="#d9a273" stroke="${k}" stroke-width="2"/><path d="M60 114q-1-18 14-18t14 18q-4-9-14-9t-14 9z" fill="#3b2217"/><path d="M69 112h.1M79 112h.1" stroke="${k}" stroke-width="3" stroke-linecap="round"/><path d="M70 118q4 3 8 0" stroke="${k}" stroke-width="1.6" fill="none"/><path d="M56 142q2-16 18-16t18 16z" fill="${c}" stroke="${k}" stroke-width="2"/>
      <rect y="140" width="200" height="40" fill="#6b4a2f"/><path d="M0 140h200" stroke="${k}" stroke-width="3"/><rect x="36" y="151" width="76" height="17" rx="3" fill="#fffaf2" stroke="${k}"/><text x="74" y="163" text-anchor="middle" font-family="Arial" font-size="8" font-weight="700" fill="${k}">LOST PROPERTY</text>
      ${heads > 1 ? head(136, 132) : ''}${heads > 2 ? head(172, 132) : ''}${head(154, 126)}</svg>`;
  }
});
})();
