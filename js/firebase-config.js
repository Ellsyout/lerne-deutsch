/* =========================================================
   Konfigurace Firebase (přihlášení a záloha postupu) – ŠABLONA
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
window.FIREBASE_CONFIG = null;
