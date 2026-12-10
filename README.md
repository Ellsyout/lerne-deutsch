# 🇩🇪 Lerne Deutsch – němčina od nuly

Webová aplikace na učení němčiny pro Čechy, kteří začínají úplně od začátku – až po úroveň B2. Rozhraní je česky, německé texty jsou spisovné (Hochdeutsch) a u hovorové řeči ukazují i rakouské a švýcarské varianty.

## Co v ní je
- **196 lekcí a přes 4100 slovíček a frází** od A1 po **B2** v rozsahu témat zkoušek Goethe-Zertifikat (domácnost, úřady, banka, lékař, práce, bydlení, média, společnost, ekonomika, právo, idiomy, přísloví, formální styl). U podstatných jmen je vždy **člen der/die/das a množné číslo**, u slov z prvních 12 týdnů přibližná výslovnost psaná česky a **hovorový tvar**
- **Plán na 48 týdnů** od nuly k B2 (12 týdnů na úroveň A1, A2, B1, B2) s lekcemi, gramatikou a dialogy pro každý týden a **kontrolní test** na konci každého týdne (opakovatelný, ukládá nejlepší výsledek, splněno od 80 %)
- **16 dialogů** od A1 po B2 (seznámení, kavárna ve Vídni, lékař, pohovor, reklamace, debata o autech ve městě, spolubydlení) s poslechem a otázkami
- **Čtení**: 7 pověstí z německy mluvících zemí (Brémští muzikanti, Loreley, Krysař z Hameln, Krakonoš, Vilém Tell, Vídeňský bazilišek, Heinzelmännchen), 6 textů ze života a 6 pokročilých textů B1–B2 (pendleři, třídění odpadu, vídeňská kavárna, práce z domova, nářečí, pád Berlínské zdi)
- **Průvodce gramatikou: 36 kapitol A1–B2** – členy, množné číslo, přítomný čas, sein/haben, slovosled (sloveso na 2. místě, větný rámec), zápor, otázky, všechny čtyři pády zvlášť i v přehledu, předložky se 3./4. pádem a „kde × kam“, odlučitelná slovesa, Perfekt s haben/sein, Präteritum, vedlejší věty, skloňování přídavných jmen, stupňování, zvratná slovesa, rozkaz, Genitiv, n-deklinace, Konjunktiv II, trpný rod, vztažné věty, infinitiv se zu, slovesa s předložkou (da-/wo-), spojky, budoucí čas a Plusquamperfekt, Konjunktiv I (nepřímá řeč), stavový pasiv a jeho náhrady, příčestí jako přívlastek, nominální styl, částice (doch, mal, ja, eben, halt…) a varianty DE/AT/CH. Každá kapitola má tabulky, příklady k poslechu, časté chyby, kvíz a odkaz na související cvičení
- **Cvičení**: kartičky s chytrým opakováním (Leitner), kvíz, psaní, diktát, poslech, spojovačka, skládání vět, doplň větu, slovosled, člen der/die/das, **pády** (den/dem/des), **množné číslo**, tvary sloves (er-tvar, Präteritum, Perfekt), spisovně × hovorově, Bleskovka, Pravda, nebo lež? a šibenice Krysař
- **Gramatická cvičení**: předložky a pády, koncovky přídavných jmen, zájmena
- **Trénink na míru**: sešit chyb, vlastní slovíčka, čísla, ceny, hodiny a data, těžké hlásky (ü, ö, ä, ch, r, ei × ie) s rozlišováním podobných slov
- **Rozhovory na výběr**: 6 situací (kavárna, soused, pekárna ve Vídni, lékař, nádraží, prohlídka bytu), kde odpovídáš ty a rozhovor se větví
- **Poslech bez rukou** do sluchátek a **překlad celých vět**
- **Hovorově**: slang, citoslovce a tabulka Německo × Rakousko × Švýcarsko; **kultura DACH**
- **Závěrečné testy A1, A2, B1 a B2** podle stavby zkoušek **Goethe-Zertifikat** (čtení, poslech s omezeným počtem přehrání – na B1/B2 jen jednou –, slovíčka a gramatika, psaní se vzorem a kontrolním seznamem, ústní část se vzorovou odpovědí)
- XP, úrovně, série dní, denní cíl (až 500 XP nebo vlastní), 42 odznaků, přehled posledních 7 dní, profil s nastavením německého hlasu, diagnostikou a návodem na instalaci hlasů
- **Volitelné přihlášení e-mailem** (Firebase): postup se zálohuje a je stejný v počítači i v mobilu

Výslovnost přehrává hlas zabudovaný v prohlížeči (Web Speech API, `de-DE`). Nejlépe zní v **Microsoft Edge** (hlasy Katja, Conrad, Amala) nebo v Chrome (Google Deutsch).

## Spuštění
Stačí otevřít `index.html` v prohlížeči. Pro přihlášení přes Firebase je potřeba stránku otevřít přes `http://` (např. GitHub Pages nebo lokální server):
```
python -m http.server 8766
```
a pak `http://localhost:8766`.

## Zveřejnění na GitHub Pages
1. Na GitHubu vytvoř nový repozitář `lerne-deutsch`.
2. Nahraj do něj všechny soubory (nebo `git push`).
3. V repozitáři otevři **Settings → Pages**, jako *Source* zvol **Deploy from a branch**, větev `main` a složku `/ (root)`.
4. Za chvíli bude aplikace na `https://<tvoje-jmeno>.github.io/lerne-deutsch/`.

## Přihlášení a záloha
Bez nastavení aplikace funguje normálně a postup ukládá jen v prohlížeči (localStorage). Když chceš zálohu a synchronizaci mezi zařízeními:
1. Na [console.firebase.google.com](https://console.firebase.google.com) vytvoř nový projekt (Google Analytics nejsou potřeba).
2. **Build → Authentication → Get started → Sign-in method**: zapni **Email/Password**.
3. **Authentication → Settings → Authorized domains**: přidej doménu, kde aplikace běží (např. `<tvoje-jmeno>.github.io`).
4. **Build → Firestore Database → Create database** (produkční režim, region třeba `eur3`).
5. Ve Firestore otevři **Rules** a vlož obsah souboru [`firestore.rules`](firestore.rules) – každý uživatel tak smí číst a zapisovat jen svůj vlastní postup.
6. **Project settings → Your apps → Web (`</>`)**: zaregistruj aplikaci a zkopíruj objekt `firebaseConfig`.
7. V souboru `js/firebase-config.js` nahraď `window.FIREBASE_CONFIG = null;` za `window.FIREBASE_CONFIG = { … };` se zkopírovanými údaji.
8. V aplikaci v **Profilu** se zaregistruj e-mailem a heslem. Postup se uloží do dokumentu `users/{uid}`.

Údaje z `firebaseConfig` nejsou tajné – jsou určené k vložení do webové stránky. Data chrání pravidla Firestore.

## Struktura dat
| Soubor | Obsah |
|---|---|
| `js/data.js`–`data4.js` | lekce A1–A2, věty, hovorově, výslovnost, kultura, slovesné tvary |
| `js/data5.js` | pověsti a texty ze života, dvojice podobných zvuků |
| `js/data6.js` | rozhovory na výběr, gramatická cvičení, podklady pro test A2 |
| `js/data7.js` | slovíčka a fráze B1–B2 |
| `js/data8.js` | dialogy a pokročilé texty |
| `js/data9.js`, `data10.js` | průvodce gramatikou A1–A2 a B1–B2 |
| `js/data11.js` | závěrečné testy A1–B2 |
| `js/data12.js`, `data13.js` | slovíčka a fráze A2 (týdny 13–24) |
| `js/data14.js`, `data15.js` | slovíčka a fráze B1 a B2 (týdny 25–48) |
| `js/data16.js`–`data18.js` | další lekce A2, B1 a B2 (jedna navíc pro každý týden 13–48) |

Slovíčko A1–A2 se zapisuje jako řádek `německy | česky | výslovnost | množné číslo | hovorově | poznámka`, např.
```
der Tisch | stůl | tyš | Tische
```
(`-` = nemá množné číslo, `pl` = jen množné číslo). Data zkontroluješ příkazem `node tools/validate.js` (duplicity, formát, množné číslo, duplicitní možnosti, odkazy na kapitoly).

## Zdroje
Stavba závěrečných testů vychází z veřejných informací o zkouškách Goethe-Institutu: Goethe-Zertifikat A1 (Start Deutsch 1), A2, B1 a B2 – popisy zkoušek a prováděcí předpisy na [goethe.de](https://www.goethe.de/de/spr/prf.html). Časy jsou orientační; aktuální podmínky vždy ověř u Goethe-Institutu. Podobnou stavbu mají zkoušky ÖSD a telc.

Všechna slovíčka, věty, dialogy, texty a testové úlohy jsou napsané pro tento projekt. Nejde o oficiální materiály Goethe-Institutu.

## Licence
Aplikace je zveřejněná pod licencí **MIT** (viz [LICENSE](LICENSE)).
