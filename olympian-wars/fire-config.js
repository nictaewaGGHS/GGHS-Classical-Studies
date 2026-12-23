/* Olympian Wars: which Firebase project the class game uses. These are not secrets: the database's own rules decide who can do what.
   On a test computer, localStorage ow_emulator = 1 uses the practice copy instead. */
window.OW_FIRE = location.hostname === 'localhost' && localStorage.getItem('ow_emulator') ? { apiKey: 'demo', projectId: 'demo-ow', databaseURL: 'http://127.0.0.1:9000?ns=demo-ow', emulator: true } :
  { apiKey: 'AIzaSyDJ5CafxpX3W072Hr23Ia4SlvpUqnncJFA', authDomain: 'stupid-pots.firebaseapp.com', databaseURL: 'https://stupid-pots-default-rtdb.firebaseio.com', projectId: 'stupid-pots', appId: '1:769994313570:web:4303f83f0acb19f18e263b' };
