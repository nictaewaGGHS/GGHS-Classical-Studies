/* Every game on the Games page (games/index.html), in the order it shows them.
   To add a game: copy a line, change it, and put a 640 x 400 picture in games/img/.
     name, about (one line), with (the unit it goes with, or null), url (from the site's root), img (file in games/img/)
     id + live (optional): the game's own script. It is loaded with data-live and registers
     window.GAMES[id] = { live: () => [{ k: 'Label', v: 'value' }, ...] }: how far this student has got, shown on the button.
   When a game's script changes, bump its ?v= here as well as in the game's own index.html.
   Unit badge systems (Dignitas, With It or On It ...) are not games: they stay in their units and in courses.js. */
window.GAME_LIST = [
  { name: 'Olympian Wars', about: 'The bluffing card game. Type a code to join your class or your friends, or play the computer.', with: null, url: 'olympian-wars/', img: 'olympian.webp' },
  { name: 'A Day in Rome', about: 'Get up before dawn and live one day in the city, as a senator, his wife, his slave or the man in the queue at the door.', with: 'Roman Society and Roman Religion', url: 'day/rome/', img: 'day-rome.webp', id: 'day-rome', live: 'day/engine.js?city=rome&v=1' },
  { name: 'A Day in Athens', about: 'It’s Athena’s birthday, and there’s free beef. Go through the city as one of four people, and see who gets what.', with: 'Greek Religion', url: 'day/athens/', img: 'day-athens.webp', id: 'day-athens', live: 'day/engine.js?city=athens&v=1' },
  { name: 'In the Beginning, There Was Lasagne', about: 'You are the creator. Pick your path, eat your children if you must, and see how your universe ends.', with: 'Creation Myths', url: 'units/y11-cm/lasagne/', img: 'lasagne.webp', id: 'y11-cm', live: 'units/y11-cm/lasagne/game.js?v=2' },
  { name: 'The Argonaut Trail', about: 'Sail the whole poem on Jason’s phone, rate your hosts, and then find out what it is like to be Medea.', with: 'Argonautika', url: 'units/y11-ar/trail/', img: 'trail.webp', id: 'y11-ar', live: 'units/y11-ar/trail/game.js?v=1' },
  { name: 'The Perfect Woman (by a Man)', about: 'You are a terrible ancient Greek man, and you are ordering the perfect wife. What could go wrong?', with: 'Gender and Myth', url: 'units/y11-gm/perfect/', img: 'perfect.webp', id: 'y11-gm', live: 'units/y11-gm/perfect/game.js?v=2' },
  { name: 'The Next Pontifex Maximus', about: 'Nine silly mini-games, and one emergency. If you die, your brother takes over.', with: 'Roman Religion', url: 'units/y11-rr/pontifex/', img: 'pontifex.webp', id: 'y11-rr', live: 'units/y11-rr/pontifex/game.js?v=4' },
  { name: 'Worship Me', about: 'You have decided that you are a goddess. Start your own cult, and try not to get found out.', with: 'Greek Religion', url: 'units/y12-gr/worship/', img: 'worship.webp', id: 'y12-gr', live: 'units/y12-gr/worship/game.js?v=5' },
  { name: 'Curses & Co.', about: 'Your great-aunt has vanished and left you her occult shop. Mix the potions, pay the rent, and find out who did it.', with: 'Deviance', url: 'units/y12-dv/shop/', img: 'shop.webp', id: 'y12-dv', live: 'units/y12-dv/shop/game.js?v=1' },
  { name: 'The Real Heroes of Troy', about: 'You are Zeus, and the Trojan War is on the telly. Keep the ratings up, and keep your family out of the picture.', with: 'Iliad vs Troy', url: 'units/y12-il/telly/', img: 'telly.webp', id: 'y12-il', live: 'units/y12-il/telly/game.js?v=1' },
  { name: 'Tortoise of Vengeance', about: 'You are an evil tortoise. Raise a monster to destroy the last one, until there is no Republic left.', with: 'Death of the Roman Republic', url: 'units/y12-dr/tortoise/', img: 'tortoise.webp', id: 'y12-dr', live: 'units/y12-dr/tortoise/game.js?v=1' }
];
