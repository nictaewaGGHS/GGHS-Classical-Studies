/* Olympian Wars: the small part of Google Firebase that the class game uses, made into ../fire.js.
   To make it again, in an empty folder: npm i firebase esbuild
   npx esbuild fire.src.js --bundle --minify --format=iife --global-name=OWFire --outfile=fire.js --legal-comments=none */
import { initializeApp } from 'firebase/app';
import { initializeAuth, browserSessionPersistence, indexedDBLocalPersistence, signInAnonymously, signInWithCredential, signOut, deleteUser, GoogleAuthProvider, connectAuthEmulator } from 'firebase/auth';
import { getDatabase, connectDatabaseEmulator, ref, get, set, update, remove, onValue, onChildAdded, onChildChanged, onDisconnect, serverTimestamp } from 'firebase/database';

// kind: 'student' (no name or email, just this tab) 'friends' (a student's school Google sign-in, just this tab, to start a game with friends) or 'teacher' (a Google sign-in, remembered). They are kept apart, so a teacher can try being a student in another tab.
export function open(config, kind) {
  const app = initializeApp(config, 'ow-' + kind), auth = initializeAuth(app, { persistence: kind === 'teacher' ? indexedDBLocalPersistence : browserSessionPersistence }), db = getDatabase(app);
  if (config.emulator) { connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); connectDatabaseEmulator(db, '127.0.0.1', 9000); }
  const at = p => ref(db, p);
  return {
    now: serverTimestamp(),
    user: () => auth.authStateReady().then(() => auth.currentUser),
    guest: async () => { await auth.authStateReady(); return auth.currentUser || (await signInAnonymously(auth)).user; },
    google: async token => (await signInWithCredential(auth, GoogleAuthProvider.credential(token))).user,
    out: () => signOut(auth), forget: () => deleteUser(auth.currentUser),
    get: async p => (await get(at(p))).val(),
    set: (p, v) => set(at(p), v), update: m => update(ref(db), m), remove: p => remove(at(p)),
    on: (p, f, bad) => onValue(at(p), s => f(s.val()), bad),
    each: (p, f, bad) => { const g = s => f(s.key, s.val()), a = onChildAdded(at(p), g, bad), b = onChildChanged(at(p), g, bad); return () => { a(); b(); }; },
    bye: (p, v) => onDisconnect(at(p)).set(v), stay: p => onDisconnect(at(p)).cancel()
  };
}
