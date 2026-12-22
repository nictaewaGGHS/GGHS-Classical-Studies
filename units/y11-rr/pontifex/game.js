/* Roman Religion (Year 11): "The Next Pontifex Maximus", short click-only mini-games. SAMPLE, Dec 2026: two jobs out of a possible eight.
   Score = deaths, and fewer is better (Nic). When a priest dies, his next brother takes over the same job; the dead go in the family tomb.
   Adding a job: put an entry in JOBS with one of the kinds in KINDS. 'order' = click the steps in order; 'stopgo' = push your luck.
   A later kind, 'pick' (one of three), only needs its own start / draw / click in KINDS.
   Every outcome (OUT) has: die, t title, x what happens, e epitaph (if die), r what really happened, s source.
   The order of the sacrifice is the booklet's (5, Part 2, Sacrifice Process). Sources were checked against the ancient texts.
   Saved on this device only: the game in progress, the best score and the outcomes found. No server, no marking. */
(() => {
  const $ = id => document.getElementById(id), me = document.currentScript;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const KEY = () => 'px_' + ((window.SP && SP.who && SP.who()) || 'guest');
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY())) || {}; } catch (e) { return {}; } };
  const deaths = n => n + (n === 1 ? ' death' : ' deaths');

  const OUT = {
    // Perfect Sacrifice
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
    // Sacred Chickens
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
    { id: 'sacrifice', kind: 'order', name: 'Perfect Sacrifice', boss: 'Senator Porkius', says: 'I promised Mars a bull, and I promised my guests beef. Do hurry up.',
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
      third: 'gore' },
    { id: 'chickens', kind: 'stopgo', name: 'Sacred Chickens', boss: 'General Ego', says: 'I want a battle before lunch. Get those chickens to say yes.',
      how: 'Crumbs are a good sign. Feed the chickens until the sign is good enough, but don’t overdo it.', win: 'won',
      go: 'Throw in some cake', stop: 'Stop and tell the general to attack', none: 'Tell the general they haven’t eaten',
      signs: ['No sign yet', 'Poor: one crumb', 'Fair: some crumbs', 'Good: lots of crumbs', 'Perfect: crumbs everywhere'],
      wins: [0, .3, .6, .85, 1], burst: [0, .05, .15, .35, 1],
      ate: ['', 'One chicken eats a bit. It drops a crumb, on purpose.', 'They are eating now. The general does a small dance.', 'They are eating like senators.', 'You can’t see the floor. One of the chickens has undone its belt.'],
      other: [['starve', 'Starve them for three days first'], ['tiber', 'Throw them in the Tiber'], ['lie', 'Just say they ate'], ['eat', 'Eat one yourself']] }
  ];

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
  const heir = i => `Your brother <b>${full(i)}</b>${MEANS[i] ? ` (“${MEANS[i]}”)` : ''} takes over. ${i === 12 ? 'You have run out of brothers. Cousins, then.' : NEXT[(i - 1) % NEXT.length]}`.replace('Your brother <b>Cousin', 'Your <b>cousin');
  // The last line, by number of deaths
  const ENDS = [[0, 'Nobody died. Your father has nothing to be sad about and doesn’t know what to do.'], [2, 'It hardly cost any sons at all. Your father calls it a bargain.'], [5, 'Your father is very proud. He has had to learn your name.'], [9, 'Your father is proud of all of you. Mostly he is proud in the direction of the tomb.'], [Infinity, 'There was nobody left to argue. The family tomb now has its own family tomb.']];
  const end = n => ENDS.find(r => n <= r[0])[1];

  (window.GAMES = window.GAMES || {})['y11-rr'] = { live: () => { const s = load(); return [{ k: 'Best score', v: s.best == null ? 'not finished yet' : deaths(s.best) }, { k: 'Ways to die found', v: (s.found || []).filter(k => OUT[k] && OUT[k].die).length + ' of ' + FATAL }]; } };
  const FATAL = Object.values(OUT).filter(o => o.die).length;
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
  .px-btns button:hover{background:#f3ecdc;border-color:#cf7a3c}.px-btns button.big{background:#cf7a3c;text-align:center;font-size:19px}.px-btns button.big:hover{background:#e08a4c}
  .px-btns button.hint{border-color:#cf7a3c;box-shadow:0 0 0 3px rgba(207,122,60,.4)}
  .px-go{display:inline-block;font:700 20px Arial,sans-serif;background:#cf7a3c;color:#140e0b;border:0;border-radius:999px;padding:13px 30px;cursor:pointer;margin-top:4px}.px-go:hover{background:#e08a4c}
  .px-wrap button:focus-visible{outline:3px solid #140e0b;outline-offset:2px}
  .px-done{margin:0 0 12px;padding-left:26px;font-size:16px;color:#5a4636}
  .px-real{background:#f3ecdc;border-radius:10px;padding:10px 14px;font-size:17px}.px-real small{display:block;color:#5a4636;font-size:14px;margin-top:2px}
  .px-meter{display:flex;gap:6px;margin:0 0 10px;align-items:center}.px-meter i{width:34px;height:12px;border-radius:6px;background:#e3d6c2}.px-meter i.on{background:#cf7a3c}
  .px-sub{font-size:16px;color:#5a4636;margin:14px 0 6px!important}
  .px-tomb{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;padding:0;margin:8px 0 0;list-style:none}
  .px-tomb li{background:#d8d2c6;border:2px solid #a59c8c;border-radius:70px 70px 6px 6px;padding:22px 12px 12px;text-align:center;font-size:15px;line-height:1.3}.px-tomb b{display:block;font:20px Georgia,serif;letter-spacing:1px;text-transform:uppercase;margin-bottom:4px;font-size:16px}
  .px-open p{font:22px/1.45 Georgia,serif}.px-small{font-size:15px;color:#5a4636}.px-link{background:none;border:0;padding:0;font:15px Arial,sans-serif;color:#8a3d18;text-decoration:underline;cursor:pointer}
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
  const artFor = k => OUT[k].bull ? GORED() : k === 'starve' ? HENS(0, true) : k === 'bang' || k === 'drumstick' ? SPLAT('A chicken has exploded') : k === 'won' ? HENS(4) : k === 'sulk' || k === 'honest' ? HENS(0) : k === 'woods' ? svg('An empty cage', '<path fill="none" stroke="#7a6a5a" d="M14 150V52Q110 8 206 52V150ZM46 150V41M78 150V33M174 150V41"/><path fill="none" stroke="#cf7a3c" d="M104 130l6-8 6 8m-6-8v14M122 112l6-8 6 8m-6-8v14"/>') : OUT[k].die ? RIP('A tombstone') : BULL(OUT[k].win ? 0 : Math.min(2, S.st.slips || 1));

  // ---------- the game
  let S, note = '', shown = null, jump = false, saved = {};
  const J = () => JOBS[S.job];
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const newest = l => rnd(l.filter(k => !(saved.found || []).includes(k)).length ? l.filter(k => !(saved.found || []).includes(k)) : l);   // new outcomes first
  const save = () => { if (!jump) saved.run = S; try { localStorage.setItem(KEY(), JSON.stringify(saved)); } catch (e) {} };
  const begin = job => { S = { job, dead: [], over: false, intro: !job }; S.st = KINDS[J().kind].start(); note = ''; };

  const KINDS = {
    order: {
      start: () => ({ at: 0, slips: 0, mix: shuffle(J().steps.map((_, i) => i)) }),
      draw: j => { const st = S.st, hint = S.dead.length > 1;   // after two deaths the flute player helps
        return { art: BULL(Math.min(2, st.slips)),
          body: (st.at ? `<ol class="px-done">${j.steps.slice(0, st.at).map(s => `<li>${esc(s[0])}</li>`).join('')}</ol>` : '')
            + `<div class="px-btns">${st.mix.filter(i => i >= st.at).map(i => `<button data-a="${i}"${hint && i === st.at ? ' class="hint"' : ''}>${hint && i === st.at ? '🎵 ' : ''}${esc(j.steps[i][0])}</button>`).join('')}</div>`
            + (hint ? '<p class="px-sub">🎵 The flute player has seen enough funerals. He is nodding at the right one.</p>' : '') }; },
      click: (j, a) => { const st = S.st, k = +a;
        if (k === st.at) { st.at++; note = j.steps[k][1]; return st.at === j.steps.length ? j.win : null; }
        st.slips++; return st.slips >= 3 ? j.third : newest(j.wrong(k, st.at)); }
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
    <p class="px-small" style="margin-top:12px">Ways to die found: <b>${(saved.found || []).filter(k => OUT[k] && OUT[k].die).length} of ${FATAL}</b>${saved.best == null ? '' : ` · Your best score: <b>${deaths(saved.best)}</b>`} · <button class="px-link" id="px-new">Start again with a new family</button></p></section>`;
  const bar = () => `<div class="px-bar"><span>You are <b>${full(S.dead.length)}</b></span><span>Deaths: <b>${S.dead.length}</b></span><span>Job ${S.job + 1} of ${JOBS.length}: <b>${esc(J().name)}</b></span></div>`;
  const real = o => `<p class="px-real"><b>What really happened:</b> ${esc(o.r)}<small>${esc(o.s)}</small></p>`;

  function paint(focus) {
    const el = $('px-game'); let h;
    if (S.over) {
      const n = S.dead.length;
      h = `<section class="px-card"><div class="px-top"><div><h2 tabindex="-1">${full(n)} is Pontifex Maximus!</h2><p>The family finally has every honour in Rome. <b>It took ${deaths(n)}.</b> ${esc(end(n))}</p>${jump ? '<p class="px-small">You started part of the way through, so this score isn’t saved.</p>' : ''}<button class="px-go" id="px-again">Try for fewer deaths</button></div>${n ? RIP('The family tomb') : BULL(0)}</div></section>`;
    } else if (S.intro) {
      h = `<section class="px-card px-open"><h2 tabindex="-1">Your family needs you</h2>${OPENING.map(t => `<p>${t}</p>`).join('')}<button class="px-go" id="px-start">I am ${full(0)}. I’m ready.</button></section>`;
    } else if (shown) {
      const o = OUT[shown];   // a dead priest is already in S.dead, so the bar would show his brother: use the dead one's name
      const i = S.dead.length;
      h = `<div class="px-bar"><span>${o.die ? `<b>${full(i - 1)}</b> has died` : `You are <b>${full(i)}</b>`}</span><span>Deaths: <b>${i}</b></span><span>Job ${S.job + 1} of ${JOBS.length}: <b>${esc(J().name)}</b></span></div>
        <section class="px-card px-out"><div class="px-top"><div><h2 tabindex="-1">${esc(o.t)}</h2><p>${esc(o.x)}</p></div>${artFor(shown)}</div>${real(o)}${o.die ? `<p>${heir(i)}</p>` : J().kind === 'order' && !o.win ? `<p><b>${S.st.slips === 1 ? 'The bull gives you a look.' : 'The bull is glaring at you. One more mistake and he charges.'}</b></p>` : ''}
        <button class="px-go" id="px-next">${o.die ? 'Carry on as ' + name(i) : o.win ? (S.job + 1 < JOBS.length ? 'Next job: ' + esc(JOBS[S.job + 1].name) : 'See how you did') : 'Try again'}</button></section>`;
    } else {
      const j = J(), d = KINDS[j.kind].draw(j);
      h = bar() + `<section class="px-card"><div class="px-top"><div><h2 tabindex="-1">${esc(j.name)}</h2><p class="px-quip" aria-live="polite">${note ? esc(note) : `<b>${esc(j.boss)}:</b> “${esc(j.says)}”`}</p><p class="px-how">${esc(j.how)}</p></div>${d.art}</div>${d.body}</section>`;
    }
    el.innerHTML = h + (S.intro && !(saved.found || []).length ? '' : tomb());
    if (focus) { const t = el.querySelector('h2'); t.focus({ preventScroll: true }); if (el.getBoundingClientRect().top < 0) el.scrollIntoView(); }
  }

  $('px-game').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a != null && !shown && !S.over && !S.intro) {
      shown = KINDS[J().kind].click(J(), b.dataset.a);
      if (shown) { note = ''; saved.found = [...new Set((saved.found || []).concat(shown))];
        if (OUT[shown].die) { S.dead.push(shown); S.st = KINDS[J().kind].start(); }
        if (OUT[shown].win) S.won = true; }
    } else if (b.id === 'px-start') { S.intro = false;
    } else if (b.id === 'px-next') {
      shown = null;
      if (S.won) { S.won = false;
        if (S.job + 1 < JOBS.length) { S.job++; S.st = KINDS[J().kind].start(); }
        else { S.over = true; if (!jump) saved.best = saved.best == null ? S.dead.length : Math.min(saved.best, S.dead.length); } }
    } else if (b.id === 'px-again' || b.id === 'px-new') { shown = null; jump = false; begin(0); }
    else return;
    save(); paint(true);
  });

  // #chickens in the address starts at that job (for looking at one game; the score is not saved)
  let owner = null;
  function open() {
    owner = KEY();
    saved = load(); shown = null; note = '';
    const at = JOBS.findIndex(j => '#' + j.id === location.hash); jump = at > 0;
    if (jump) begin(at);
    else if (saved.run && saved.run.st && JOBS[saved.run.job]) { S = saved.run; if (S.won) { S.won = false; if (S.job + 1 < JOBS.length) { S.job++; S.st = KINDS[J().kind].start(); } else { S.over = true; saved.best = Math.min(saved.best == null ? Infinity : saved.best, S.dead.length); } } }
    else begin(0);
    paint();
  }
  window.addEventListener('hashchange', open);
  open();
  if (window.SP && SP.ready) SP.ready.push(() => { if (KEY() !== owner) open(); });   // signed in as someone else
  window.PX = { OUT, JOBS };   // for the test
})();
