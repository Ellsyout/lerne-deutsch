/* =========================================================
   Konfigurace Firebase (přihlášení a záloha postupu)
   ---------------------------------------------------------
   Dokud je tu null, aplikace funguje normálně, jen bez přihlášení
   (postup se ukládá jen v prohlížeči).
   Postup nastavení je v README.md (oddíl „Přihlášení a záloha“).
   Po vytvoření projektu ve Firebase sem vlož objekt firebaseConfig
   z Nastavení projektu → Tvoje aplikace → Web, například:

   window.FIREBASE_CONFIG = {
     apiKey: "…",
     authDomain: "…firebaseapp.com",
     projectId: "…",
     storageBucket: "…",
     messagingSenderId: "…",
     appId: "…"
   };

   Tyto údaje nejsou tajné – jsou určené k vložení do webové stránky.
   Data chrání pravidla Firestore (soubor firestore.rules).
   ========================================================= */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDDKOCScpIJiDl8E3uq5uJkS5SF4VcdVvY",
  authDomain: "lerne-deutsch-30ee9.firebaseapp.com",
  projectId: "lerne-deutsch-30ee9",
  storageBucket: "lerne-deutsch-30ee9.firebasestorage.app",
  messagingSenderId: "876631813311",
  appId: "1:876631813311:web:5dba1b77b3b3b1ef91ea0a"
};
