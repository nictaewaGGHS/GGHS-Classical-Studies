/* Writing Room: which Firebase project it uses and who the teacher signs in as. None of this is secret: the database's own rules decide who can do what
   (olympian-wars/build/database-rules.json, the part called "writing").
   On a test computer, localStorage wr_emulator = 1 uses the practice copy instead. */
window.WR_CONFIG = {
  client: '769994313570-m1hrs55qfpdh6ukbcm2v7kf3absuae1j.apps.googleusercontent.com', domain: 'gghs.school.nz',
  fire: location.hostname === 'localhost' && localStorage.getItem('wr_emulator') ? { apiKey: 'demo', projectId: 'demo-ow', databaseURL: 'http://127.0.0.1:9000?ns=demo-ow', emulator: true } :
    { apiKey: 'AIzaSyDJ5CafxpX3W072Hr23Ia4SlvpUqnncJFA', authDomain: 'stupid-pots.firebaseapp.com', databaseURL: 'https://stupid-pots-default-rtdb.firebaseio.com', projectId: 'stupid-pots', appId: '1:769994313570:web:4303f83f0acb19f18e263b' }
};
