/* =========================================================
   Přihlášení (e-mail + heslo) a záloha postupu ve Firebase.
   Postup je uložený v dokumentu users/{uid} jako text JSON.
   ========================================================= */
const KEY = 'lerne-deutsch-v1';
const SDK = 'https://www.gstatic.com/firebasejs/13.4.0/';

const cloud = { configured: false, ready: false, user: null, status: '', lastSync: null };
window.cloud = cloud;
const changed = () => window.dispatchEvent(new Event('cloudchange'));

const MESSAGES = {
  'auth/invalid-email': 'Neplatný e-mail.',
  'auth/missing-email': 'Vyplň e-mail.',
  'auth/missing-password': 'Vyplň heslo.',
  'auth/email-already-in-use': 'Účet s tímto e-mailem už existuje – zkus se přihlásit.',
  'auth/weak-password': 'Heslo je moc slabé – použij aspoň 6 znaků.',
  'auth/invalid-credential': 'Špatný e-mail nebo heslo.',
  'auth/wrong-password': 'Špatné heslo.',
  'auth/user-not-found': 'Účet s tímto e-mailem neexistuje.',
  'auth/too-many-requests': 'Příliš mnoho pokusů. Zkus to za chvíli.',
  'auth/network-request-failed': 'Nejde se připojit k internetu.',
  'auth/unauthorized-domain': 'Tahle adresa není ve Firebase povolená (Authentication → Settings → Authorized domains).',
  'permission-denied': 'Databáze odmítla přístup – zkontroluj pravidla Firestore.'
};
const msg = e => MESSAGES[e && e.code] || ('Chyba: ' + ((e && (e.code || e.message)) || 'neznámá'));

async function start() {
  if (!window.FIREBASE_CONFIG) { cloud.ready = true; changed(); return; }
  cloud.configured = true;
  const [{ initializeApp }, A, F] = await Promise.all([
    import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-firestore.js')
  ]);
  const app = initializeApp(window.FIREBASE_CONFIG);
  const auth = A.getAuth(app);
  const db = F.getFirestore(app);
  auth.languageCode = 'cs';

  const ref = () => F.doc(db, 'users', cloud.user.uid);
  const localState = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } };

  async function push() {
    if (!cloud.user) return;
    try {
      await F.setDoc(ref(), { data: localStorage.getItem(KEY) || '{}', updatedAt: Date.now(), email: cloud.user.email });
      cloud.lastSync = new Date(); cloud.status = '';
    } catch (e) { cloud.status = msg(e); }
    changed();
  }
  async function pull() {
    try {
      const snap = await F.getDoc(ref());
      const local = localState();
      if (snap.exists()) {
        const remote = JSON.parse(snap.data().data || '{}');
        // Vezmi postup s více XP (při shodě ten novější). Prázdný prohlížeč vždy převezme postup z účtu.
        const rx = remote.xp || 0, lx = local.xp || 0;
        if (!lx || rx > lx || (rx === lx && (remote.updatedAt || 0) > (local.updatedAt || 0))) {
          localStorage.setItem(KEY, JSON.stringify(remote));
          if (window.reloadState) window.reloadState();
          cloud.lastSync = new Date(); cloud.status = 'Postup načten z účtu ✓';
          changed(); return;
        }
      }
      await push();
    } catch (e) { cloud.status = msg(e); changed(); }
  }

  let timer = null;
  window.cloudSave = () => { if (!cloud.user) return; clearTimeout(timer); timer = setTimeout(push, 3000); };
  window.addEventListener('pagehide', () => { if (timer) { clearTimeout(timer); push(); } });

  const wrap = fn => async (...a) => { cloud.status = ''; try { await fn(...a); return true; } catch (e) { cloud.status = msg(e); changed(); return false; } };
  cloud.signIn = wrap((email, pw) => A.signInWithEmailAndPassword(auth, email, pw));
  cloud.signUp = wrap((email, pw) => A.createUserWithEmailAndPassword(auth, email, pw));
  cloud.reset = wrap(async email => { await A.sendPasswordResetEmail(auth, email); cloud.status = 'E-mail s odkazem na nové heslo je na cestě 📧'; changed(); });
  cloud.signOut = wrap(async () => { await push(); await A.signOut(auth); });
  cloud.syncNow = push;

  A.onAuthStateChanged(auth, user => {
    cloud.user = user; cloud.ready = true; changed();
    if (user) pull();
  });
}

start().catch(e => { cloud.ready = true; cloud.status = 'Přihlášení se nepodařilo načíst: ' + msg(e); changed(); });
