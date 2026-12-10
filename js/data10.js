/* =========================================================
   DATA 10 – Průvodce gramatikou (B1–B2)
   Stejný formát jako data9.js.
   ========================================================= */
GRAMMAR_GUIDE.push(

/* ------------------------------------------------ B1 ------------------------------------------------ */
{
  id: 'genitiv', lv: 'B1', icon: '🔑', title: '2. pád (Genitiv)', desc: 'des Mannes, der Frau – přivlastnění a předložky wegen, trotz, während.',
  html: `
  <p>Genitiv odpovídá českému <b>2. pádu (koho, čeho)</b> a vyjadřuje hlavně <b>přivlastnění</b>: {das Auto des Vaters} – auto otce. V mluvené řeči se často nahrazuje vazbou <b>von + Dativ</b>, v psaném textu a na úrovni B1–B2 ho ale potřebuješ.</p>
  <table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné</th></tr>
  <tr><td>určitý</td><td>{des Mannes}</td><td>{der Frau}</td><td>{des Kindes}</td><td>{der Kinder}</td></tr>
  <tr><td>neurčitý</td><td>{eines Mannes}</td><td>{einer Frau}</td><td>{eines Kindes}</td><td>{– Kinder}</td></tr>
  <tr><td>přivlastňovací</td><td>{meines Vaters}</td><td>{meiner Mutter}</td><td>{meines Autos}</td><td>{meiner Eltern}</td></tr></table>
  <h4>Koncovka -s / -es</h4>
  <ul><li>Mužská a střední slova dostanou <b>-s</b> nebo <b>-es</b>: {des Autos}, {des Lehrers}, {des Buches}, {des Tages}.</li>
  <li><b>-es</b> po -s, -ß, -x, -z a často u jednoslabičných: {des Hauses}, {des Fußes}, {des Mannes}.</li>
  <li>Slova n-deklinace mají <b>-(e)n</b>: {des Kollegen}, {des Studenten} (viz kapitola n-deklinace).</li>
  <li>Ženská slova a množné číslo koncovku nemají.</li></ul>
  <h4>Jména</h4>
  <p>U jmen se přidává <b>-s</b> bez apostrofu a jméno stojí před věcí: {Peters Auto}, {Annas Wohnung}, {Deutschlands Hauptstadt}. Po -s, -z, -x jen apostrof: {Hans' Fahrrad}.</p>
  <h4>Předložky s Genitivem</h4>
  <table><tr><th>Předložka</th><th>Česky</th><th>Příklad</th></tr>
  <tr><td>{wegen}</td><td>kvůli</td><td>{wegen des Wetters}</td></tr>
  <tr><td>{trotz}</td><td>navzdory, přes</td><td>{trotz des Regens}</td></tr>
  <tr><td>{während}</td><td>během</td><td>{während der Arbeit}</td></tr>
  <tr><td>{statt / anstatt}</td><td>místo</td><td>{statt eines Briefes}</td></tr>
  <tr><td>{innerhalb / außerhalb}</td><td>uvnitř, během / mimo</td><td>{innerhalb einer Woche}, {außerhalb der Stadt}</td></tr>
  <tr><td>{aufgrund}</td><td>na základě, kvůli</td><td>{aufgrund der Verspätung}</td></tr></table>
  <p>💡 V hovorové řeči se po wegen, trotz a während často používá Dativ: {wegen dem Wetter}. V psaném textu a u zkoušky ale piš Genitiv.</p>
  <h4>Genitiv × von</h4>
  <p>{das Haus meiner Eltern} (psaně) = {das Haus von meinen Eltern} (mluveně). Vazba s <b>von</b> je povinná, když chybí člen: {der Preis von Brot}, {die Mutter von drei Kindern}.</p>`,
  ex: [['Das ist das Auto meines Bruders.', 'To je auto mého bratra.'], ['Wegen des Streiks fahren keine Züge.', 'Kvůli stávce nejezdí vlaky.'], ['Trotz des Regens gehen wir spazieren.', 'Navzdory dešti jdeme na procházku.'],
    ['Während der Woche arbeite ich viel.', 'Během týdne hodně pracuju.'], ['Annas Wohnung ist sehr hell.', 'Annin byt je moc světlý.'], ['Das Ende des Films war traurig.', 'Konec filmu byl smutný.'],
    ['Innerhalb eines Monats müssen Sie zahlen.', 'Musíte zaplatit do měsíce.'], ['Die Farbe der Wände gefällt mir.', 'Barva stěn se mi líbí.']],
  mistakes: [['das Auto des Vater', 'das Auto des Vaters', 'Mužský rod v Genitivu + -s.'], ['Anna\'s Auto', 'Annas Auto', 'Bez apostrofu.'],
    ['wegen der Regen', 'wegen des Regens', 'der Regen → des Regens.'], ['die Mutter der drei Kinder (= nějaká matka tří dětí)', 'die Mutter von drei Kindern', 'Bez členu → von.']],
  quiz: [['Das ist das Haus ___ Eltern.', 'meiner', ['meinen', 'meine'], 'To je dům mých rodičů.', 'Genitiv množného: meiner.'],
    ['Wegen ___ Wetters bleiben wir zu Hause.', 'des', ['dem', 'der'], 'Kvůli počasí zůstaneme doma.', 'das Wetter → des Wetters.'],
    ['Die Tür ___ Hauses ist rot.', 'des', ['der', 'dem'], 'Dveře domu jsou červené.', 'das Haus → des Hauses.'],
    ['Trotz ___ Kälte gehen sie schwimmen.', 'der', ['die', 'des'], 'Navzdory zimě jdou plavat.', 'die Kälte → der Kälte.'],
    ['Das ist ___ Fahrrad.', 'Peters', ['Peter\'s', 'des Peter'], 'To je Petrovo kolo.', 'Jméno + -s bez apostrofu.'],
    ['Während ___ Pause trinken wir Kaffee.', 'der', ['die', 'dem'], 'Během přestávky pijeme kávu.', 'während + Genitiv.'],
    ['Der Name ___ Kollegen ist Max.', 'des', ['dem', 'der'], 'Kolega se jmenuje Max.', 'Genitiv, n-deklinace: des Kollegen.']],
  drills: [['#def', '🎯 Pády se členem']]
},
{
  id: 'n-deklinace', lv: 'B1', icon: '🧑‍🎓', title: 'n-deklinace', desc: 'der Kollege → den Kollegen, dem Kollegen, des Kollegen.',
  html: `
  <p>Malá skupina <b>mužských</b> podstatných jmen dostává ve všech pádech kromě Nominativu jednotného čísla koncovku <b>-n</b> nebo <b>-en</b>. Říká se jí n-deklinace (slabé skloňování).</p>
  <table><tr><th></th><th>jednotné</th><th>množné</th></tr>
  <tr><td>Nominativ</td><td>{der Kollege}</td><td>{die Kollegen}</td></tr>
  <tr><td>Akkusativ</td><td>{den Kollegen}</td><td>{die Kollegen}</td></tr>
  <tr><td>Dativ</td><td>{dem Kollegen}</td><td>{den Kollegen}</td></tr>
  <tr><td>Genitiv</td><td>{des Kollegen}</td><td>{der Kollegen}</td></tr></table>
  <h4>Která slova to jsou</h4>
  <ul><li>Mužská slova na <b>-e</b> označující osoby a zvířata: {der Junge}, {der Kunde}, {der Neffe}, {der Löwe}, {der Affe}, {der Franzose}, {der Pole}, {der Russe}. (Ale {der Tscheche} – taky!)</li>
  <li>Cizí slova na <b>-ent, -ant, -ist, -at, -oge, -graf</b>: {der Student}, {der Präsident}, {der Polizist}, {der Tourist}, {der Soldat}, {der Biologe}, {der Fotograf}.</li>
  <li>Několik dalších: {der Mensch}, {der Herr} (den Herrn), {der Nachbar}, {der Bauer}, {der Held}, {der Bär}.</li></ul>
  <h4>Zvláštní případy</h4>
  <p>Několik slov má v Genitivu navíc -s: {der Name → des Namens}, {der Gedanke → des Gedankens}, {der Glaube → des Glaubens}. A {das Herz → des Herzens, dem Herzen}.</p>
  <h4>Proč na tom záleží</h4>
  <p>Rodilý mluvčí si chyby všimne hned: {Ich frage den Polizist} zní špatně, správně je {Ich frage den Polizisten}. V dopisech: {Sehr geehrter Herr Müller} (Nominativ), ale {an Herrn Müller} (Akkusativ).</p>`,
  ex: [['Ich habe den Kunden angerufen.', 'Zavolala jsem zákazníkovi.'], ['Kennst du den neuen Kollegen?', 'Znáš toho nového kolegu?'], ['Der Polizist hilft dem Touristen.', 'Policista pomáhá turistovi.'],
    ['Ich habe einen Brief an Herrn Weber geschrieben.', 'Napsala jsem dopis panu Weberovi.'], ['Das ist das Zimmer des Studenten.', 'To je pokoj toho studenta.'], ['Der Junge spielt mit dem Hund.', 'Kluk si hraje se psem.'],
    ['Wie war noch mal der Name des Nachbarn?', 'Jak se zase jmenoval ten soused?'], ['Jeder Mensch braucht Freunde.', 'Každý člověk potřebuje přátele.']],
  mistakes: [['Ich sehe den Student.', 'Ich sehe den Studenten.', 'n-deklinace: -en.'], ['an Herr Müller', 'an Herrn Müller', 'Herr → Herrn.'],
    ['mit dem Kunde', 'mit dem Kunden', 'Dativ: -n.'], ['des Namen', 'des Namens', 'Name má v Genitivu -ns.']],
  quiz: [['Ich frage den ___. (Polizist)', 'Polizisten', ['Polizist', 'Polizists'], 'Zeptám se policisty.', '-ist → n-deklinace.'],
    ['Wir helfen dem ___. (Nachbar)', 'Nachbarn', ['Nachbar', 'Nachbars'], 'Pomáháme sousedovi.', 'Nachbar → Nachbarn.'],
    ['Sehr geehrter ___ Schmidt,', 'Herr', ['Herrn', 'Herren'], 'Vážený pane Schmidte,', 'Oslovení = Nominativ.'],
    ['Das ist das Auto des ___. (Kollege)', 'Kollegen', ['Kolleges', 'Kollege'], 'To je kolegovo auto.', 'Genitiv: -n.'],
    ['Ich kenne keinen ___. (Mensch)', 'Menschen', ['Mensch', 'Menschs'], 'Neznám žádného člověka.', 'Mensch → Menschen.'],
    ['Které slovo NEPATŘÍ do n-deklinace?', 'der Lehrer', ['der Student', 'der Junge'], 'n-deklinace', 'Lehrer se skloňuje normálně.']],
  drills: [['#def', '🎯 Pády se členem']]
},
{
  id: 'konjunktiv2', lv: 'B1', icon: '💭', title: 'Konjunktiv II (podmiňovací způsob)', desc: 'würde, hätte, wäre, könnte – přání, rady, zdvořilost.',
  html: `
  <p>Konjunktiv II odpovídá českému <b>podmiňovacímu způsobu</b> („byl bych, měla bych, udělal bych“). Používá se pro <b>neskutečné podmínky, přání, rady a zdvořilé žádosti</b>.</p>
  <h4>würde + infinitiv (u většiny sloves)</h4>
  <table><tr><th>Osoba</th><th>werden → würde</th><th>Příklad</th></tr>
  <tr><td>ich</td><td>{würde}</td><td>{Ich würde gern reisen.}</td></tr>
  <tr><td>du</td><td>{würdest}</td><td>{Würdest du mir helfen?}</td></tr>
  <tr><td>er/sie/es</td><td>{würde}</td><td>{Sie würde das nie sagen.}</td></tr>
  <tr><td>wir</td><td>{würden}</td><td>{Wir würden gern kommen.}</td></tr>
  <tr><td>ihr</td><td>{würdet}</td><td>{Würdet ihr mitkommen?}</td></tr>
  <tr><td>sie/Sie</td><td>{würden}</td><td>{Würden Sie bitte warten?}</td></tr></table>
  <h4>Vlastní tvary u nejčastějších sloves</h4>
  <p>U <b>sein, haben</b> a způsobových sloves se würde nepoužívá. Tvar vznikne z Präterita + přehláska:</p>
  <table><tr><th>Infinitiv</th><th>Präteritum</th><th>Konjunktiv II</th><th>Česky</th></tr>
  <tr><td>{sein}</td><td>{war}</td><td>{wäre}</td><td>byl bych</td></tr>
  <tr><td>{haben}</td><td>{hatte}</td><td>{hätte}</td><td>měl bych</td></tr>
  <tr><td>{können}</td><td>{konnte}</td><td>{könnte}</td><td>mohl bych</td></tr>
  <tr><td>{müssen}</td><td>{musste}</td><td>{müsste}</td><td>musel bych</td></tr>
  <tr><td>{dürfen}</td><td>{durfte}</td><td>{dürfte}</td><td>směl bych</td></tr>
  <tr><td>{sollen}</td><td>{sollte}</td><td>{sollte}</td><td>měl bych (rada)</td></tr>
  <tr><td>{wissen}</td><td>{wusste}</td><td>{wüsste}</td><td>věděl bych</td></tr>
  <tr><td>{kommen}</td><td>{kam}</td><td>{käme}</td><td>přišel bych (knižně)</td></tr></table>
  <h4>Použití</h4>
  <ul><li><b>Neskutečná podmínka</b>: {Wenn ich reich wäre, würde ich ein Haus kaufen.} – Kdybych byla bohatá, koupila bych si dům.</li>
  <li><b>Přání</b>: {Ich hätte gern mehr Zeit.} · {Wenn ich doch nur Urlaub hätte!}</li>
  <li><b>Rada</b>: {Du solltest mehr schlafen.} · {An deiner Stelle würde ich zum Arzt gehen.}</li>
  <li><b>Zdvořilost</b>: {Könnten Sie mir helfen?} · {Ich hätte gern ein Bier.} · {Wäre es möglich, …?}</li></ul>
  <h4>Minulost: hätte / wäre + příčestí</h4>
  <p>{Wenn ich das gewusst hätte, wäre ich gekommen.} – Kdybych to byla věděla, byla bych přišla. Volba hätte/wäre jako u Perfektu.</p>
  <h4>Bez wenn</h4>
  <p>Podmínka může začít slovesem: {Hätte ich Zeit, würde ich kommen.} (= Wenn ich Zeit hätte, …)</p>`,
  ex: [['Wenn ich Zeit hätte, würde ich mehr lesen.', 'Kdybych měla čas, četla bych víc.'], ['Könnten Sie das bitte wiederholen?', 'Mohl byste to prosím zopakovat?'], ['Du solltest weniger arbeiten.', 'Měla bys méně pracovat.'],
    ['Ich wäre gern am Meer.', 'Byla bych ráda u moře.'], ['An deiner Stelle würde ich das nicht machen.', 'Na tvém místě bych to nedělala.'], ['Wenn ich das gewusst hätte, wäre ich früher gekommen.', 'Kdybych to věděla, přišla bych dřív.'],
    ['Hättest du morgen Zeit?', 'Měla bys zítra čas?'], ['Es wäre schön, wenn du kommen könntest.', 'Bylo by hezké, kdybys mohla přijít.']],
  mistakes: [['Wenn ich würde reich sein…', 'Wenn ich reich wäre…', 'U sein se würde nepoužívá.'], ['Wenn ich Zeit habe, würde ich kommen.', 'Wenn ich Zeit hätte, würde ich kommen.', 'Neskutečná podmínka: obě části v Konjunktivu.'],
    ['Ich würde haben…', 'Ich hätte…', 'haben → hätte.'], ['Ich hatte gern einen Kaffee.', 'Ich hätte gern einen Kaffee.', 'hatte = měla jsem; hätte = měla bych.']],
  quiz: [['Wenn ich reich ___, würde ich reisen.', 'wäre', ['würde', 'war'], 'Kdybych byla bohatá…', 'sein → wäre.'],
    ['Ich ___ gern einen Tee.', 'hätte', ['hatte', 'habe'], 'Dala bych si čaj.', 'Zdvořile: hätte gern.'],
    ['___ Sie mir bitte helfen?', 'Könnten', ['Konnten', 'Können'], 'Mohl byste mi pomoct?', 'Zdvořile: könnten.'],
    ['Du ___ zum Arzt gehen.', 'solltest', ['sollst', 'würdest'], 'Měla bys jít k lékaři.', 'Rada: solltest.'],
    ['An deiner Stelle ___ ich das kaufen.', 'würde', ['wäre', 'werde'], 'Na tvém místě bych to koupila.', 'würde + infinitiv.'],
    ['Wenn ich das gewusst ___, …', 'hätte', ['wäre', 'würde'], 'Kdybych to věděla…', 'wissen → hätte gewusst.'],
    ['Wenn er früher losgefahren ___, wäre er pünktlich.', 'wäre', ['hätte', 'würde'], 'Kdyby vyjel dřív…', 'losfahren → sein.']],
  drills: [['#gap', '✍️ Doplňování']]
},
{
  id: 'pasivum', lv: 'B1', icon: '🏗️', title: 'Trpný rod (Passiv)', desc: 'werden + příčestí: Das Haus wird gebaut.',
  html: `
  <p>Trpný rod se používá, když je důležitý <b>děj</b>, ne kdo ho dělá. V němčině je mnohem častější než v češtině – v úředních textech, návodech, zprávách. Tvoří se slovesem <b>werden</b> + <b>příčestím minulým</b>.</p>
  <table><tr><th>Čas</th><th>Tvar</th><th>Příklad</th></tr>
  <tr><td>přítomný</td><td>werden + příčestí</td><td>{Das Haus wird gebaut.} – Dům se staví.</td></tr>
  <tr><td>Präteritum</td><td>wurde + příčestí</td><td>{Das Haus wurde 1900 gebaut.} – Dům byl postaven v roce 1900.</td></tr>
  <tr><td>Perfekt</td><td>ist + příčestí + worden</td><td>{Das Haus ist renoviert worden.} – Dům byl renovován.</td></tr>
  <tr><td>se způsob. slovesem</td><td>muss + příčestí + werden</td><td>{Das Formular muss ausgefüllt werden.} – Formulář se musí vyplnit.</td></tr></table>
  <h4>Časování werden</h4>
  <p>{ich werde}, {du wirst}, {er wird}, {wir werden}, {ihr werdet}, {sie werden} · Präteritum: {ich wurde}, {du wurdest}, {er wurde}, {wir wurden}.</p>
  <p>💡 V Perfektu trpného rodu je <b>worden</b> (bez ge-), ne „geworden“: {Er ist operiert worden.}</p>
  <h4>Kdo to dělá: von + Dativ</h4>
  <p>{Das Buch wurde von Kafka geschrieben.} – Kniha byla napsána Kafkou. Příčina nebo prostředek: <b>durch</b> + Akkusativ: {Die Stadt wurde durch ein Erdbeben zerstört.}</p>
  <h4>Z činného do trpného</h4>
  <table><tr><th>Činný rod</th><th>Trpný rod</th></tr>
  <tr><td>{Der Arzt untersucht den Patienten.}</td><td>{Der Patient wird (vom Arzt) untersucht.}</td></tr>
  <tr><td>{Man spricht hier Deutsch.}</td><td>{Hier wird Deutsch gesprochen.}</td></tr></table>
  <p>Předmět ve 4. pádě se stane podmětem (den Patienten → der Patient). Dativ zůstane Dativem: {Mir wurde geholfen.}</p>
  <h4>Česky často zvratně</h4>
  <p>Němčina trpný rod, čeština „se“: {Hier wird nicht geraucht.} – Tady se nekouří. {Wie wird das geschrieben?} – Jak se to píše? Další náhrada je <b>man</b>: {Man schreibt das mit h.}</p>`,
  ex: [['Das Museum wird gerade renoviert.', 'Muzeum se právě renovuje.'], ['Der Brief wurde gestern geschickt.', 'Dopis byl odeslán včera.'], ['Hier wird nicht geraucht.', 'Tady se nekouří.'],
    ['Das Formular muss unterschrieben werden.', 'Formulář musí být podepsán.'], ['Mein Fahrrad ist gestohlen worden.', 'Ukradli mi kolo.'], ['Die Brücke wurde 1357 gebaut.', 'Most byl postaven v roce 1357.'],
    ['Wie wird das Wort geschrieben?', 'Jak se to slovo píše?'], ['Der Patient wird morgen operiert.', 'Pacient bude zítra operován.']],
  mistakes: [['Das Haus ist gebaut geworden.', 'Das Haus ist gebaut worden.', 'V pasivním Perfektu: worden.'], ['Das Haus wird von 1900 gebaut.', 'Das Haus wurde 1900 gebaut.', 'Minulost: wurde; rok bez von.'],
    ['Der Brief wird geschreibt.', 'Der Brief wird geschrieben.', 'schreiben → geschrieben.'], ['Ich wurde geholfen.', 'Mir wurde geholfen.', 'helfen + Dativ → mir.']],
  quiz: [['Das Auto ___ repariert.', 'wird', ['ist', 'hat'], 'Auto se opravuje.', 'Přítomný čas: wird + příčestí.'],
    ['Amerika ___ 1492 entdeckt.', 'wurde', ['wird', 'würde'], 'Amerika byla objevena v roce 1492.', 'Minulost: wurde.'],
    ['Das Paket ist gestern geliefert ___.', 'worden', ['geworden', 'werden'], 'Balík byl doručen včera.', 'Perfekt pasiva: worden.'],
    ['Die Rechnung muss bezahlt ___.', 'werden', ['worden', 'wird'], 'Účet musí být zaplacen.', 'Způsobové sloveso + werden.'],
    ['Das Buch wurde ___ Goethe geschrieben.', 'von', ['durch', 'mit'], 'Kniha byla napsána Goethem.', 'Původce: von.'],
    ['In Österreich ___ Deutsch gesprochen.', 'wird', ['werden', 'ist'], 'V Rakousku se mluví německy.', 'Podmět chybí → 3. os. j. č.'],
    ['Die Fenster ___ jeden Tag geputzt.', 'werden', ['wird', 'wurde'], 'Okna se myjí každý den.', 'die Fenster (mn. č.) → werden.']],
  drills: [['#gap', '✍️ Doplňování']]
},
{
  id: 'vztazne', lv: 'B1', icon: '🪢', title: 'Vztažné věty', desc: 'der Mann, der… / den / dem / dessen.',
  html: `
  <p>Vztažná věta blíže určuje podstatné jméno – česky „který, která, které“. Vztažné zájmeno má <b>rod a číslo podle podstatného jména</b>, ale <b>pád podle své role ve vztažné větě</b>. Sloveso jde na konec.</p>
  <table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné</th></tr>
  <tr><td>Nominativ</td><td>{der}</td><td>{die}</td><td>{das}</td><td>{die}</td></tr>
  <tr><td>Akkusativ</td><td>{den}</td><td>{die}</td><td>{das}</td><td>{die}</td></tr>
  <tr><td>Dativ</td><td>{dem}</td><td>{der}</td><td>{dem}</td><td><b>{denen}</b></td></tr>
  <tr><td>Genitiv</td><td><b>{dessen}</b></td><td><b>{deren}</b></td><td><b>{dessen}</b></td><td><b>{deren}</b></td></tr></table>
  <p>💡 Je to skoro stejné jako určitý člen. Liší se jen tučná políčka.</p>
  <h4>Jak zvolit pád</h4>
  <ol><li>Rod a číslo: podle podstatného jména. {der Mann} → mužský.</li>
  <li>Pád: zeptej se, jakou roli má ve vztažné větě.</li></ol>
  <table><tr><th>Věta</th><th>Proč</th></tr>
  <tr><td>{Der Mann, <b>der</b> dort steht, ist mein Chef.}</td><td>on stojí → podmět → Nom.</td></tr>
  <tr><td>{Der Mann, <b>den</b> ich gestern gesehen habe, …}</td><td>vidět koho → Akk.</td></tr>
  <tr><td>{Der Mann, <b>dem</b> ich geholfen habe, …}</td><td>pomoct komu → Dat.</td></tr>
  <tr><td>{Der Mann, <b>dessen</b> Auto kaputt ist, …}</td><td>jehož auto → Gen.</td></tr>
  <tr><td>{Die Freunde, <b>mit denen</b> ich reise, …}</td><td>mit + Dat., množné → denen.</td></tr></table>
  <h4>S předložkou</h4>
  <p>Předložka stojí <b>před</b> vztažným zájmenem: {die Stadt, in der ich wohne} – město, ve kterém bydlím. {der Kollege, mit dem ich arbeite}. Nikdy na konci jako v angličtině.</p>
  <h4>was a wo</h4>
  <ul><li>Po {alles, nichts, etwas, das} a po celé větě: <b>was</b>: {Das ist alles, was ich weiß.} · {Er kommt nicht, was mich ärgert.}</li>
  <li>Po místech často <b>wo</b>: {die Stadt, wo ich geboren bin} (= in der).</li></ul>`,
  ex: [['Das ist die Frau, die neben mir wohnt.', 'To je ta žena, která bydlí vedle mě.'], ['Der Film, den wir gestern gesehen haben, war toll.', 'Film, který jsme včera viděli, byl skvělý.'],
    ['Wie heißt der Kollege, dem du geholfen hast?', 'Jak se jmenuje ten kolega, kterému jsi pomohla?'], ['Das ist die Stadt, in der ich geboren bin.', 'To je město, ve kterém jsem se narodila.'],
    ['Die Kinder, mit denen sie spielt, sind nett.', 'Děti, se kterými si hraje, jsou milé.'], ['Der Mann, dessen Hund so laut bellt, wohnt oben.', 'Ten muž, jehož pes tak hlasitě štěká, bydlí nahoře.'],
    ['Das ist alles, was ich habe.', 'To je všechno, co mám.'], ['Ich suche eine Wohnung, die einen Balkon hat.', 'Hledám byt, který má balkon.']],
  mistakes: [['Der Mann, die dort steht', 'Der Mann, der dort steht', 'Rod podle podstatného jména.'], ['Der Film, der ich gesehen habe', 'Der Film, den ich gesehen habe', 'Pád podle role: Akk.'],
    ['die Leute, mit den ich arbeite', 'die Leute, mit denen ich arbeite', 'Dativ množného: denen.'], ['Das ist alles, das ich weiß.', 'Das ist alles, was ich weiß.', 'Po alles → was.']],
  quiz: [['Der Mann, ___ dort steht, ist mein Vater.', 'der', ['den', 'dem'], 'Muž, který tam stojí…', 'Podmět → Nom.'],
    ['Die Frau, ___ ich liebe, heißt Eva.', 'die', ['der', 'den'], 'Žena, kterou miluju…', 'die Frau, Akk. → die.'],
    ['Das Kind, ___ ich das Buch gebe, ist fünf.', 'dem', ['das', 'den'], 'Dítě, kterému dávám knihu…', 'komu → Dat.'],
    ['Die Leute, mit ___ ich arbeite, sind nett.', 'denen', ['den', 'die'], 'Lidé, se kterými pracuju…', 'Dat. množné → denen.'],
    ['Die Frau, ___ Sohn Arzt ist, wohnt hier.', 'deren', ['dessen', 'der'], 'Žena, jejíž syn je lékař…', 'Gen. ženský → deren.'],
    ['Das ist das Hotel, in ___ wir gewohnt haben.', 'dem', ['das', 'der'], 'Hotel, ve kterém jsme bydleli.', 'in + Dat. (kde) → dem.'],
    ['Es gibt nichts, ___ ich lieber mache.', 'was', ['das', 'dass'], 'Není nic, co bych dělala raději.', 'Po nichts → was.']],
  drills: [['#build', '🧩 Skládání vět']]
},
{
  id: 'infinitiv-zu', lv: 'B1', icon: '➡️', title: 'Infinitiv se zu', desc: 'Ich habe keine Lust, zu kochen. um … zu, ohne … zu.',
  html: `
  <p>Po mnoha slovesech, podstatných a přídavných jménech následuje <b>infinitiv se zu</b> – podobně jako česky „mám chuť <i>vařit</i>“. Infinitivní skupina stojí na konci, zu přímo před infinitivem.</p>
  <h4>Kdy zu</h4>
  <ul><li>Po slovesech: {versuchen} (zkusit), {vergessen}, {anfangen / beginnen}, {aufhören}, {hoffen}, {planen}, {vorhaben}, {versprechen}, {vorschlagen}, {bitten}, {erlauben}: {Ich versuche, pünktlich zu sein.}</li>
  <li>Po vazbách: {Lust haben}, {Zeit haben}, {keine Angst haben}, {es ist wichtig / schwer / schön}: {Es ist schwer, Deutsch zu lernen.}</li></ul>
  <h4>Kdy bez zu</h4>
  <p>Po <b>způsobových slovesech</b> (können, müssen…), po {werden}, {lassen}, {bleiben}, {gehen}, {hören}, {sehen}: {Ich muss arbeiten.} · {Ich gehe einkaufen.} · {Ich lasse mir die Haare schneiden.}</p>
  <h4>Odlučitelná slovesa</h4>
  <p>zu jde doprostřed: {anrufen → anzurufen}, {aufstehen → aufzustehen}, {einkaufen → einzukaufen}.</p>
  <h4>um … zu, ohne … zu, statt … zu</h4>
  <table><tr><th>Spojka</th><th>Česky</th><th>Příklad</th></tr>
  <tr><td>{um … zu}</td><td>abych, aby (účel)</td><td>{Ich lerne Deutsch, um in Wien zu arbeiten.}</td></tr>
  <tr><td>{ohne … zu}</td><td>aniž bych</td><td>{Er ging, ohne Tschüss zu sagen.}</td></tr>
  <tr><td>{statt … zu}</td><td>místo abych</td><td>{Statt zu lernen, sieht er fern.}</td></tr></table>
  <h4>um … zu × damit</h4>
  <p>{um … zu} jen když je <b>podmět stejný</b>: {Ich spare, um ein Auto zu kaufen.} (já spořím, já koupím). Když se liší, použij <b>damit</b>: {Ich spare, damit meine Tochter studieren kann.}</p>
  <h4>haben / sein + zu</h4>
  <p>{Ich habe noch viel zu tun.} (mám ještě hodně práce) · {Das ist leicht zu verstehen.} (to se dá snadno pochopit) · {Die Miete ist bis zum 3. zu bezahlen.} (nájem je třeba zaplatit do 3.)</p>`,
  ex: [['Ich habe keine Lust, heute zu kochen.', 'Dnes se mi nechce vařit.'], ['Vergiss nicht, Milch zu kaufen!', 'Nezapomeň koupit mléko!'], ['Es ist wichtig, regelmäßig Sport zu machen.', 'Je důležité pravidelně sportovat.'],
    ['Ich versuche, früher aufzustehen.', 'Snažím se vstávat dřív.'], ['Sie spart Geld, um eine Reise zu machen.', 'Spoří peníze, aby mohla cestovat.'], ['Er ist gegangen, ohne etwas zu sagen.', 'Odešel, aniž by něco řekl.'],
    ['Ich habe heute noch viel zu tun.', 'Dnes mám ještě hodně práce.'], ['Hast du Zeit, mir zu helfen?', 'Máš čas mi pomoct?']],
  mistakes: [['Ich muss zu arbeiten.', 'Ich muss arbeiten.', 'Po způsobových slovesech bez zu.'], ['Ich versuche zu anrufen.', 'Ich versuche anzurufen.', 'zu doprostřed odlučitelného slovesa.'],
    ['Ich lerne, um meine Kinder zu verstehen mich.', 'Ich lerne, damit meine Kinder mich verstehen.', 'Jiný podmět → damit.'], ['Ich habe vergessen, zu Milch kaufen.', 'Ich habe vergessen, Milch zu kaufen.', 'zu stojí přímo před infinitivem.']],
  quiz: [['Ich habe keine Zeit, ins Kino ___.', 'zu gehen', ['gehen', 'gegangen'], 'Nemám čas jít do kina.', 'Zeit haben + zu.'],
    ['Ich kann heute nicht ___.', 'kommen', ['zu kommen', 'gekommen'], 'Dnes nemůžu přijít.', 'Po können bez zu.'],
    ['Vergiss nicht, mich ___!', 'anzurufen', ['zu anrufen', 'anrufen'], 'Nezapomeň mi zavolat!', 'zu doprostřed.'],
    ['Ich lerne Deutsch, ___ in Graz zu studieren.', 'um', ['damit', 'für'], 'Učím se německy, abych mohla studovat v Grazu.', 'Stejný podmět → um … zu.'],
    ['Ich erkläre es, ___ du es verstehst.', 'damit', ['um', 'zu'], 'Vysvětlím to, abys tomu rozuměla.', 'Jiný podmět → damit.'],
    ['Er geht, ohne Tschüss ___.', 'zu sagen', ['sagen', 'sagt'], 'Odejde bez rozloučení.', 'ohne … zu.'],
    ['Es ist nicht leicht, eine Wohnung ___.', 'zu finden', ['finden', 'zu gefunden'], 'Není snadné najít byt.', 'es ist leicht + zu.']],
  drills: [['#build', '🧩 Skládání vět']]
},
{
  id: 'slovesa-predlozky', lv: 'B1', icon: '🔗', title: 'Slovesa s předložkou a da-/wo-', desc: 'warten auf, denken an… daran, worauf, darüber.',
  html: `
  <p>Mnoho sloves má pevnou předložku, která se často liší od češtiny. Uč se je vždy s předložkou a pádem: <b>warten auf + Akk.</b></p>
  <table><tr><th>Sloveso</th><th>Česky</th><th>Příklad</th></tr>
  <tr><td>{warten auf + A}</td><td>čekat na</td><td>{Ich warte auf den Bus.}</td></tr>
  <tr><td>{denken an + A}</td><td>myslet na</td><td>{Ich denke an dich.}</td></tr>
  <tr><td>{sich freuen auf / über + A}</td><td>těšit se na / mít radost z</td><td>{Ich freue mich auf Weihnachten.}</td></tr>
  <tr><td>{sich interessieren für + A}</td><td>zajímat se o</td><td>{Er interessiert sich für Politik.}</td></tr>
  <tr><td>{sich kümmern um + A}</td><td>starat se o</td><td>{Sie kümmert sich um ihre Mutter.}</td></tr>
  <tr><td>{sprechen über + A / mit + D}</td><td>mluvit o / s</td><td>{Wir sprechen über den Film.}</td></tr>
  <tr><td>{Angst haben vor + D}</td><td>bát se</td><td>{Ich habe Angst vor Hunden.}</td></tr>
  <tr><td>{teilnehmen an + D}</td><td>zúčastnit se</td><td>{Ich nehme an dem Kurs teil.}</td></tr>
  <tr><td>{abhängen von + D}</td><td>záviset na</td><td>{Das hängt vom Wetter ab.}</td></tr>
  <tr><td>{sich erinnern an + A}</td><td>vzpomínat si na</td><td>{Erinnerst du dich an mich?}</td></tr></table>
  <h4>Na co? – wo(r)- + předložka</h4>
  <p>Ptáš-li se na <b>věc</b>, použiješ <b>wo-</b> + předložka (před samohláskou <b>wor-</b>): {Worauf wartest du?} – Na co čekáš? · {Wofür interessierst du dich?} · {Woran denkst du?} · {Worüber sprecht ihr?}</p>
  <p>Ptáš-li se na <b>osobu</b>: předložka + wen/wem: {Auf wen wartest du?} – Na koho čekáš? · {Mit wem sprichst du?}</p>
  <h4>Na to – da(r)- + předložka</h4>
  <p>Místo opakování věci: <b>da-</b> / <b>dar-</b> + předložka: {Wartest du auf den Bus? – Ja, ich warte darauf.} · {Ich denke oft daran.} · {Ich freue mich darüber.} U osob zájmeno: {Ich warte auf ihn.}</p>
  <h4>da(r)- před vedlejší větou</h4>
  <p>{Ich freue mich darauf, dass du kommst.} – Těším se na to, že přijdeš. · {Ich denke daran, dich anzurufen.} – Myslím na to, že ti mám zavolat.</p>
  <p>💡 Seznam sloves s předložkami najdeš i ve slovíčkách B1 (téma <i>Slovesa s předložkou</i>).</p>`,
  ex: [['Ich warte schon seit einer Stunde auf dich.', 'Čekám na tebe už hodinu.'], ['Woran denkst du gerade?', 'Na co zrovna myslíš?'], ['Ich habe nicht daran gedacht.', 'Nemyslela jsem na to.'],
    ['Wofür interessierst du dich?', 'O co se zajímáš?'], ['Mit wem hast du gesprochen?', 'S kým jsi mluvila?'], ['Ich freue mich darauf, dich zu sehen.', 'Těším se, až tě uvidím.'],
    ['Das hängt davon ab, wie viel es kostet.', 'Záleží na tom, kolik to stojí.'], ['Wir haben lange darüber diskutiert.', 'Dlouho jsme o tom diskutovali.']],
  mistakes: [['Ich warte für den Bus.', 'Ich warte auf den Bus.', 'warten auf.'], ['Auf was wartest du?', 'Worauf wartest du?', 'Spisovně wo(r)- + předložka (auf was je hovorové).'],
    ['Ich denke an es.', 'Ich denke daran.', 'U věcí da(r)-.'], ['Worauf wartest du? (na osobu)', 'Auf wen wartest du?', 'U osob předložka + wen.']],
  quiz: [['Ich warte ___ den Zug.', 'auf', ['für', 'an'], 'Čekám na vlak.', 'warten auf.'],
    ['___ denkst du? – An den Urlaub.', 'Woran', ['Worauf', 'An was'], 'Na co myslíš?', 'denken an → woran.'],
    ['Interessierst du dich für Musik? – Ja, ich interessiere mich sehr ___.', 'dafür', ['für sie', 'dazu'], 'Ano, velmi se o ni zajímám.', 'Věc → dafür.'],
    ['___ wen wartest du? – Auf Anna.', 'Auf', ['Worauf', 'An'], 'Na koho čekáš?', 'Osoba → auf wen.'],
    ['Er hat Angst ___ der Prüfung.', 'vor', ['von', 'für'], 'Bojí se zkoušky.', 'Angst haben vor + D.'],
    ['Ich nehme ___ dem Kurs teil.', 'an', ['bei', 'in'], 'Účastním se kurzu.', 'teilnehmen an + D.'],
    ['___ sprecht ihr? – Über die Arbeit.', 'Worüber', ['Woran', 'Wovon'], 'O čem mluvíte?', 'sprechen über → worüber.']],
  drills: [['#topic/b1_verben', '🔗 Slovesa s předložkou (slovíčka)']]
},
{
  id: 'spojky', lv: 'B1', icon: '🧩', title: 'Spojky a spojovací výrazy', desc: 'deshalb, trotzdem, obwohl, sowohl … als auch – a co dělají se slovosledem.',
  html: `
  <p>Spojovací výrazy se v němčině dělí do tří skupin podle toho, <b>co dělají se slovosledem</b>. To je klíč ke správné větě.</p>
  <h4>1. Souřadicí spojky – slovosled se nemění (nulté místo)</h4>
  <p><b>und, aber, oder, denn, sondern</b> (zapamatuj si ADUSO): {Ich bin müde, <b>aber</b> ich gehe noch aus.}</p>
  <h4>2. Spojovací příslovce – sloveso hned za nimi (1. místo)</h4>
  <table><tr><th>Výraz</th><th>Česky</th><th>Příklad</th></tr>
  <tr><td>{deshalb / deswegen / darum}</td><td>proto</td><td>{Ich bin krank, deshalb <b>bleibe</b> ich zu Hause.}</td></tr>
  <tr><td>{trotzdem}</td><td>přesto</td><td>{Es regnet, trotzdem <b>gehen</b> wir raus.}</td></tr>
  <tr><td>{dann / danach}</td><td>pak, potom</td><td>{Zuerst essen wir, dann <b>gehen</b> wir.}</td></tr>
  <tr><td>{außerdem}</td><td>kromě toho</td><td>{Außerdem <b>ist</b> es zu teuer.}</td></tr>
  <tr><td>{sonst}</td><td>jinak</td><td>{Beeil dich, sonst <b>verpasst</b> du den Zug.}</td></tr>
  <tr><td>{also}</td><td>tedy, takže</td><td>{Es ist spät, also <b>gehe</b> ich.}</td></tr></table>
  <h4>3. Podřadicí spojky – sloveso na konec</h4>
  <p><b>weil, da, dass, ob, wenn, als, obwohl, damit, sodass, während, bevor, nachdem, seit, bis, indem, falls</b>: {…, obwohl es <b>regnet</b>.}</p>
  <h4>Stejný význam, jiná skupina</h4>
  <table><tr><th>Význam</th><th>souřadicí</th><th>příslovce</th><th>podřadicí</th></tr>
  <tr><td>důvod</td><td>{denn}</td><td>{nämlich} (uprostřed)</td><td>{weil, da}</td></tr>
  <tr><td>důsledek</td><td>–</td><td>{deshalb}</td><td>{sodass}</td></tr>
  <tr><td>přípustka</td><td>{aber}</td><td>{trotzdem}</td><td>{obwohl}</td></tr></table>
  <p>{Es regnet, <b>aber</b> wir gehen spazieren.} = {Es regnet, <b>trotzdem</b> gehen wir spazieren.} = {<b>Obwohl</b> es regnet, gehen wir spazieren.}</p>
  <h4>Dvojité spojky</h4>
  <ul><li>{sowohl … als auch} – jak …, tak i: {Ich spreche sowohl Englisch als auch Deutsch.}</li>
  <li>{weder … noch} – ani …, ani: {Er trinkt weder Kaffee noch Tee.}</li>
  <li>{entweder … oder} – buď …, nebo: {Entweder kommst du mit, oder du bleibst hier.}</li>
  <li>{nicht nur …, sondern auch} – nejen …, ale i.</li>
  <li>{je …, desto} – čím …, tím: {Je mehr ich lerne, desto besser verstehe ich.}</li></ul>
  <h4>aber × sondern</h4>
  <p><b>sondern</b> = „ale (naopak)“ po záporu, když první část opravuješ: {Nicht ich, sondern mein Bruder.} · {Er ist nicht dumm, sondern faul.} <b>aber</b> = „ale (přesto)“: {Er ist nicht reich, aber glücklich.}</p>`,
  ex: [['Ich habe Hunger, deshalb koche ich jetzt.', 'Mám hlad, proto teď vařím.'], ['Es ist kalt, trotzdem gehen wir schwimmen.', 'Je zima, přesto jdeme plavat.'], ['Obwohl ich müde bin, kann ich nicht schlafen.', 'I když jsem unavená, nemůžu spát.'],
    ['Er kommt nicht aus Österreich, sondern aus der Schweiz.', 'Není z Rakouska, ale ze Švýcarska.'], ['Ich esse weder Fleisch noch Fisch.', 'Nejím ani maso, ani ryby.'], ['Je älter er wird, desto ruhiger wird er.', 'Čím je starší, tím je klidnější.'],
    ['Beeil dich, sonst kommen wir zu spät!', 'Pospěš si, jinak přijdeme pozdě!'], ['Sie spricht sowohl Tschechisch als auch Deutsch.', 'Mluví česky i německy.']],
  mistakes: [['Ich bin krank, deshalb ich bleibe zu Hause.', '…, deshalb bleibe ich zu Hause.', 'Po deshalb hned sloveso.'], ['Obwohl es regnet, wir gehen raus.', 'Obwohl es regnet, gehen wir raus.', 'Po vedlejší větě sloveso.'],
    ['Er ist nicht dumm, aber faul. (oprava)', 'Er ist nicht dumm, sondern faul.', 'Oprava po záporu → sondern.'], ['Je mehr ich lerne, desto ich verstehe besser.', '…, desto besser verstehe ich.', 'Po desto + 2. stupeň hned sloveso.']],
  quiz: [['Es regnet, ___ bleiben wir zu Hause.', 'deshalb', ['weil', 'obwohl'], 'Prší, proto zůstaneme doma.', 'deshalb + sloveso.'],
    ['___ es kalt ist, trage ich keine Jacke.', 'Obwohl', ['Trotzdem', 'Deshalb'], 'I když je zima, nemám bundu.', 'Vedlejší věta: obwohl.'],
    ['Ich bin müde, ___ ich arbeite weiter.', 'aber', ['trotzdem', 'obwohl'], 'Jsem unavená, ale pracuju dál.', 'aber: normální slovosled.'],
    ['Das ist nicht mein Auto, ___ das von Peter.', 'sondern', ['aber', 'oder'], 'To není moje auto, ale Petrovo.', 'Oprava po záporu.'],
    ['Er spricht ___ Englisch noch Französisch.', 'weder', ['sowohl', 'entweder'], 'Nemluví ani anglicky, ani francouzsky.', 'weder … noch.'],
    ['Je mehr du übst, ___ besser wirst du.', 'desto', ['als', 'so'], 'Čím víc cvičíš, tím jsi lepší.', 'je … desto.'],
    ['Ich habe Kopfschmerzen, trotzdem ___ ich zur Arbeit.', 'gehe', ['ich gehe', 'gehen'], 'Bolí mě hlava, přesto jdu do práce.', 'Po trotzdem hned sloveso.']],
  drills: [['#topic/b2_konnektoren', '🧩 Spojky (slovíčka)'], ['#order', '🔀 Slovosled']]
},
{
  id: 'budouci', lv: 'B1', icon: '🔮', title: 'Budoucí čas a Plusquamperfekt', desc: 'werden + infinitiv; hatte/war + příčestí.',
  html: `
  <h4>Futur I: werden + infinitiv</h4>
  <p>Pro budoucnost se v němčině nejčastěji používá <b>přítomný čas s časovým údajem</b>: {Morgen fahre ich nach Wien.} Budoucí čas s <b>werden</b> se používá hlavně pro:</p>
  <ul><li><b>sliby a předsevzetí</b>: {Ich werde nie wieder rauchen!}</li>
  <li><b>předpovědi</b>: {Morgen wird es regnen.}</li>
  <li><b>domněnky</b> (často s wohl): {Er wird wohl krank sein.} – Asi je nemocný.</li>
  <li>když z věty není jasné, že jde o budoucnost: {Ich werde Ärztin.} (stanu se lékařkou) × {Ich werde Medizin studieren.}</li></ul>
  <table><tr><td>{ich werde kommen}</td><td>{wir werden kommen}</td></tr><tr><td>{du wirst kommen}</td><td>{ihr werdet kommen}</td></tr><tr><td>{er wird kommen}</td><td>{sie werden kommen}</td></tr></table>
  <h4>werden má tři role</h4>
  <table><tr><th>Role</th><th>Příklad</th><th>Česky</th></tr>
  <tr><td>samostatné sloveso (stát se)</td><td>{Sie wird Lehrerin.}</td><td>Bude z ní učitelka.</td></tr>
  <tr><td>+ infinitiv = budoucí čas</td><td>{Sie wird lehren.}</td><td>Bude učit.</td></tr>
  <tr><td>+ příčestí = trpný rod</td><td>{Sie wird gelobt.}</td><td>Je chválena.</td></tr></table>
  <h4>Plusquamperfekt: předminulý čas</h4>
  <p>Vyjadřuje, že se něco stalo <b>před jiným dějem v minulosti</b>. Tvoří se jako Perfekt, jen pomocné sloveso je v Präteritu: <b>hatte / war + příčestí</b>.</p>
  <p>{Als ich ankam, <b>war</b> der Zug schon <b>abgefahren</b>.} – Když jsem dorazila, vlak už odjel (předtím).</p>
  <p>{Nachdem ich gegessen <b>hatte</b>, ging ich spazieren.} – Poté, co jsem se najedla, šla jsem na procházku.</p>
  <h4>nachdem a časová posloupnost</h4>
  <table><tr><th>Vedlejší věta s nachdem</th><th>Hlavní věta</th></tr>
  <tr><td>Plusquamperfekt</td><td>Präteritum / Perfekt</td></tr>
  <tr><td>Perfekt</td><td>přítomný čas</td></tr></table>
  <p>{Nachdem ich die Arbeit beendet habe, gehe ich nach Hause.} · {Nachdem ich die Arbeit beendet hatte, ging ich nach Hause.}</p>`,
  ex: [['Ich werde dich nie vergessen.', 'Nikdy na tebe nezapomenu.'], ['Morgen wird es schneien.', 'Zítra bude sněžit.'], ['Er wird wohl im Stau stehen.', 'Asi stojí v koloně.'],
    ['Nächstes Jahr werde ich 40.', 'Příští rok mi bude 40.'], ['Als wir ankamen, hatte der Film schon begonnen.', 'Když jsme dorazili, film už začal.'], ['Nachdem sie gefrühstückt hatte, fuhr sie ins Büro.', 'Poté, co se nasnídala, jela do kanceláře.'],
    ['Ich war noch nie in Berlin gewesen.', 'Ještě nikdy jsem nebyla v Berlíně (do té doby).'], ['Wirst du mich anrufen?', 'Zavoláš mi?']],
  mistakes: [['Ich werde morgen gehen ins Kino.', 'Ich werde morgen ins Kino gehen.', 'Infinitiv na konec.'], ['Nachdem ich esse, gehe ich.', 'Nachdem ich gegessen habe, gehe ich.', 'Po nachdem předčasný čas.'],
    ['Ich wurde Ärztin werden. (= budu)', 'Ich werde Ärztin.', 'wurde = stala jsem se.'], ['Als ich kam, der Zug ist schon weg.', 'Als ich kam, war der Zug schon weg.', 'Shoda časů a slovosled.']],
  quiz: [['Morgen ___ es regnen.', 'wird', ['werdet', 'wurde'], 'Zítra bude pršet.', 'Předpověď: wird + infinitiv.'],
    ['Ich ___ dich morgen anrufen.', 'werde', ['wird', 'würde'], 'Zítra ti zavolám.', 'ich werde.'],
    ['Als ich ankam, ___ er schon gegangen.', 'war', ['ist', 'hatte'], 'Když jsem dorazila, už odešel.', 'gehen → war gegangen.'],
    ['Nachdem er gegessen ___, schlief er ein.', 'hatte', ['hat', 'war'], 'Když dojedl, usnul.', 'essen → hatte gegessen.'],
    ['Sie ___ nächstes Jahr Ärztin.', 'wird', ['werdet', 'wirst'], 'Příští rok z ní bude lékařka.', 'werden = stát se.'],
    ['Er ist nicht da. Er ___ wohl krank sein.', 'wird', ['ist', 'würde'], 'Asi je nemocný.', 'Domněnka: wird wohl.']],
  drills: [['#verbs', '🔁 Tvary sloves']]
},

/* ------------------------------------------------ B2 ------------------------------------------------ */
{
  id: 'konjunktiv1', lv: 'B2', icon: '🗞️', title: 'Konjunktiv I – nepřímá řeč', desc: 'Er sagt, er habe keine Zeit. Jazyk zpráv a novin.',
  html: `
  <p>Konjunktiv I se používá hlavně v <b>nepřímé řeči</b> ve zprávách a novinách: autor tím dává najevo, že jen <b>cituje</b> a za pravdivost neručí. V běžné řeči se místo něj používá oznamovací způsob nebo Konjunktiv II.</p>
  <h4>Tvoření: kmen infinitivu + -e</h4>
  <table><tr><th>Osoba</th><th>haben</th><th>kommen</th><th>können</th><th>sein (nepravidelné)</th></tr>
  <tr><td>ich</td><td>(habe → hätte)</td><td>(komme → käme)</td><td>{könne}</td><td>{sei}</td></tr>
  <tr><td>du</td><td>{habest}</td><td>{kommest}</td><td>{könnest}</td><td>{sei(e)st}</td></tr>
  <tr><td>er/sie/es</td><td><b>{habe}</b></td><td><b>{komme}</b></td><td><b>{könne}</b></td><td><b>{sei}</b></td></tr>
  <tr><td>wir</td><td>(haben → hätten)</td><td>(kommen → kämen)</td><td>(können → könnten)</td><td>{seien}</td></tr>
  <tr><td>sie/Sie</td><td>(haben → hätten)</td><td>(kommen → kämen)</td><td>(können → könnten)</td><td>{seien}</td></tr></table>
  <p>💡 V praxi potřebuješ hlavně <b>3. osobu jednotného čísla</b> ({er habe, er sei, er komme, er könne, er wolle}) a {sei}/{seien}. Když je tvar Konjunktivu I stejný jako oznamovací způsob (ich habe, wir kommen), nahradí se <b>Konjunktivem II</b>.</p>
  <h4>Časy v nepřímé řeči</h4>
  <table><tr><th>Přímá řeč</th><th>Nepřímá řeč</th></tr>
  <tr><td>{„Ich bin krank.“}</td><td>{Er sagt, er sei krank.}</td></tr>
  <tr><td>{„Ich war krank.“ / „Ich bin krank gewesen.“}</td><td>{Er sagt, er sei krank gewesen.}</td></tr>
  <tr><td>{„Ich habe es nicht gewusst.“}</td><td>{Er sagt, er habe es nicht gewusst.}</td></tr>
  <tr><td>{„Ich werde kommen.“}</td><td>{Er sagt, er werde kommen.}</td></tr>
  <tr><td>{„Kommen Sie!“}</td><td>{Er sagt, ich solle kommen.}</td></tr>
  <tr><td>{„Kommst du?“}</td><td>{Er fragt, ob ich komme / käme.}</td></tr></table>
  <p>Minulost se v nepřímé řeči vyjadřuje vždy <b>Perfektem</b> (sei/habe + příčestí), bez ohledu na čas v přímé řeči.</p>
  <h4>Spojka dass – může, ale nemusí</h4>
  <p>{Der Minister sagte, er habe nichts gewusst.} = {Der Minister sagte, dass er nichts gewusst habe.}</p>
  <h4>Typické vazby ve zprávách</h4>
  <p>{Laut Polizei sei der Fahrer zu schnell gefahren.} · {Der Sprecher betonte, man wolle die Situation prüfen.} · {Wie es heißt, seien zwei Personen verletzt worden.}</p>`,
  ex: [['Der Minister sagte, er habe davon nichts gewusst.', 'Ministr řekl, že o tom nic nevěděl.'], ['Sie behauptet, sie sei krank gewesen.', 'Tvrdí, že byla nemocná.'], ['Laut Polizei sei niemand verletzt worden.', 'Podle policie nebyl nikdo zraněn.'],
    ['Er meinte, er könne erst morgen kommen.', 'Říkal, že může přijít až zítra.'], ['Die Firma teilte mit, man werde die Preise erhöhen.', 'Firma oznámila, že zvýší ceny.'], ['Der Arzt sagte, ich solle mich schonen.', 'Lékař řekl, že se mám šetřit.'],
    ['Sie fragte, ob wir Zeit hätten.', 'Ptala se, jestli máme čas.'], ['Zeugen berichten, der Täter sei geflohen.', 'Svědci uvádějí, že pachatel uprchl.']],
  mistakes: [['Er sagt, er ist krank. (ve zprávě)', 'Er sagt, er sei krank.', 'Ve zprávách Konjunktiv I.'], ['Sie sagen, sie haben keine Zeit. (stejný tvar)', 'Sie sagen, sie hätten keine Zeit.', 'Stejný tvar jako oznamovací → Konj. II.'],
    ['Er sagte, er wäre gestern krank.', 'Er sagte, er sei gestern krank gewesen.', 'Minulost = Perfekt v Konj. I.'], ['Er sagt, er komme gestern.', 'Er sagt, er sei gestern gekommen.', 'Minulost → sei + příčestí.']],
  quiz: [['Er sagt, er ___ keine Zeit.', 'habe', ['hat', 'hatte'], 'Říká, že nemá čas.', 'Konj. I: er habe.'],
    ['Sie behauptet, sie ___ krank.', 'sei', ['ist', 'war'], 'Tvrdí, že je nemocná.', 'Konj. I: sie sei.'],
    ['Die Politiker sagen, sie ___ das Problem lösen.', 'würden', ['werden', 'wurden'], 'Politici říkají, že problém vyřeší.', 'werden = oznamovací tvar → Konj. II würden.'],
    ['Er erzählt, er ___ in Paris gewesen.', 'sei', ['habe', 'wäre gewesen'], 'Vypráví, že byl v Paříži.', 'sein → sei gewesen.'],
    ['Laut Polizei ___ der Fahrer betrunken gewesen.', 'sei', ['ist', 'habe'], 'Podle policie byl řidič opilý.', 'Zpráva → sei.'],
    ['Sie sagt, sie ___ morgen kommen.', 'könne', ['kann', 'konnte'], 'Říká, že může přijít zítra.', 'können → könne.']],
  drills: [['#cteni', '📖 Čtení B2']]
},
{
  id: 'pasivum2', lv: 'B2', icon: '🧱', title: 'Stavový trpný rod a náhrady pasiva', desc: 'ist geöffnet × wird geöffnet; lässt sich, ist zu, -bar.',
  html: `
  <h4>Děj × stav</h4>
  <p>Vedle trpného rodu s werden (<b>děj</b>, Vorgangspassiv) má němčina trpný rod se <b>sein</b>, který popisuje <b>výsledný stav</b> (Zustandspassiv).</p>
  <table><tr><th>Děj (werden)</th><th>Stav (sein)</th></tr>
  <tr><td>{Die Tür wird geöffnet.} – Dveře se otevírají.</td><td>{Die Tür ist geöffnet.} – Dveře jsou otevřené.</td></tr>
  <tr><td>{Das Geschäft wird um 8 geschlossen.}</td><td>{Das Geschäft ist sonntags geschlossen.}</td></tr>
  <tr><td>{Der Tisch wird reserviert.}</td><td>{Der Tisch ist reserviert.}</td></tr></table>
  <p>Stav v minulosti: {Die Tür war geöffnet.}</p>
  <h4>Náhrady trpného rodu</h4>
  <p>Ve stylisticky dobrém textu se pasivum střídá s jinými konstrukcemi, které často vyjadřují i <b>možnost nebo nutnost</b>:</p>
  <table><tr><th>Konstrukce</th><th>Význam</th><th>Příklad</th><th>= pasivum</th></tr>
  <tr><td>{man}</td><td>neurčitý podmět</td><td>{Man repariert das Auto.}</td><td>{Das Auto wird repariert.}</td></tr>
  <tr><td>{sich lassen} + inf.</td><td>dá se</td><td>{Das Problem lässt sich lösen.}</td><td>{… kann gelöst werden.}</td></tr>
  <tr><td>{sein + zu} + inf.</td><td>musí / dá se</td><td>{Die Miete ist bis Montag zu zahlen.}</td><td>{… muss gezahlt werden.}</td></tr>
  <tr><td>přídavné jméno na {-bar}</td><td>dá se</td><td>{Das Wasser ist trinkbar.}</td><td>{… kann getrunken werden.}</td></tr>
  <tr><td>přídavné jméno na {-lich}</td><td>dá se</td><td>{Das ist unverständlich.}</td><td>{… kann nicht verstanden werden.}</td></tr>
  <tr><td>{bekommen} + příčestí</td><td>dostat</td><td>{Ich bekomme das Paket geliefert.}</td><td>{Mir wird das Paket geliefert.}</td></tr></table>
  <h4>Neosobní pasivum</h4>
  <p>Pasivum jde i u sloves bez předmětu ve 4. pádě – podmět pak chybí nebo stojí formální {es}: {Hier wird getanzt.} · {Es wird viel gelacht.} · {Am Sonntag wird nicht gearbeitet.}</p>`,
  ex: [['Das Restaurant ist heute geschlossen.', 'Restaurace je dnes zavřená.'], ['Die Fenster sind schon geputzt.', 'Okna jsou už umytá.'], ['Das lässt sich leicht erklären.', 'To se dá snadno vysvětlit.'],
    ['Der Antrag ist bis Ende Mai einzureichen.', 'Žádost je třeba podat do konce května.'], ['Das Leitungswasser ist hier trinkbar.', 'Voda z kohoutku je tady pitná.'], ['Seine Handschrift ist kaum lesbar.', 'Jeho písmo se skoro nedá přečíst.'],
    ['Auf der Party wurde bis drei Uhr getanzt.', 'Na večírku se tančilo do tří.'], ['Die Frage ist nicht leicht zu beantworten.', 'Na tu otázku není snadné odpovědět.']],
  mistakes: [['Das Geschäft wird sonntags geschlossen. (stav)', 'Das Geschäft ist sonntags geschlossen.', 'Stav → sein.'], ['Das lässt sich nicht zu ändern.', 'Das lässt sich nicht ändern.', 'Po lassen bez zu.'],
    ['Das ist nicht machbarlich.', 'Das ist nicht machbar.', 'Jen jedna přípona.'], ['Die Rechnung ist zu bezahlen werden.', 'Die Rechnung ist zu bezahlen.', 'sein + zu + infinitiv.']],
  quiz: [['Das Museum ___ montags geschlossen.', 'ist', ['wird', 'hat'], 'Muzeum je v pondělí zavřené.', 'Stav → sein.'],
    ['Das Problem lässt sich leicht ___.', 'lösen', ['zu lösen', 'gelöst'], 'Problém se dá snadno vyřešit.', 'sich lassen + infinitiv.'],
    ['Die Formulare sind bis Freitag ___.', 'abzugeben', ['abgegeben', 'abgeben'], 'Formuláře je třeba odevzdat do pátku.', 'sein + zu.'],
    ['Diese Pilze kann man essen = Die Pilze sind ___.', 'essbar', ['essend', 'gegessen'], 'Houby jsou jedlé.', '-bar = dá se.'],
    ['Hier ___ nicht geraucht.', 'wird', ['ist', 'lässt'], 'Tady se nekouří.', 'Neosobní pasivum.'],
    ['Der Tisch ___ schon reserviert.', 'ist', ['wird', 'werden'], 'Stůl je už rezervovaný.', 'Výsledný stav.']],
  drills: [['#gap', '✍️ Doplňování']]
},
{
  id: 'participium', lv: 'B2', icon: '🪄', title: 'Příčestí jako přívlastek', desc: 'der lachende Mann, das gestohlene Auto, der seit Jahren geplante Umbau.',
  html: `
  <p>Příčestí se dají použít jako přídavná jména – skloňují se pak jako každé jiné přídavné jméno. Je to typické pro psaný a odborný styl.</p>
  <h4>Příčestí přítomné (Partizip I): infinitiv + -d</h4>
  <p>Vyjadřuje <b>současný, činný děj</b> – česky „-ící“: {lachen → lachend}: {das lachende Kind} (smějící se dítě), {die steigenden Preise} (rostoucí ceny), {kochendes Wasser} (vroucí voda).</p>
  <h4>Příčestí minulé (Partizip II)</h4>
  <p>Vyjadřuje <b>dokončený nebo trpný děj</b> – česky „-ný, -tý“: {das gestohlene Auto} (ukradené auto), {die reparierte Uhr}, {ein gekochtes Ei}, {die geplante Reise}.</p>
  <h4>Rozvinutý přívlastek</h4>
  <p>Před příčestí se může vložit celá skupina slov. Čeština to dělá taky, ale v němčině je to mnohem častější:</p>
  <table><tr><th>Rozvinutý přívlastek</th><th>Vztažná věta</th></tr>
  <tr><td>{der seit Jahren geplante Umbau}</td><td>{der Umbau, der seit Jahren geplant wird}</td></tr>
  <tr><td>{die im Park spielenden Kinder}</td><td>{die Kinder, die im Park spielen}</td></tr>
  <tr><td>{das vor zwei Wochen gekaufte Auto}</td><td>{das Auto, das vor zwei Wochen gekauft wurde}</td></tr></table>
  <p>💡 Jak číst: najdi člen (der/die/das), pak skoč na podstatné jméno, a teprve potom čti, co je mezi nimi.</p>
  <h4>Gerundivum: zu + Partizip I</h4>
  <p>Vyjadřuje <b>nutnost nebo možnost</b>: {die zu lösenden Aufgaben} (úkoly, které je třeba vyřešit), {ein nicht zu unterschätzendes Risiko} (riziko, které nelze podceňovat).</p>
  <h4>Příčestí jako podstatné jméno</h4>
  <p>{der/die Reisende} (cestující), {der/die Studierende} (student/ka – genderově neutrálně), {der/die Angestellte} (zaměstnanec), {der/die Verletzte} (zraněný). Skloňují se jako přídavná jména: {ein Angestellter}, {die Angestellten}.</p>`,
  ex: [['Vorsicht, kochendes Wasser!', 'Pozor, vroucí voda!'], ['Das gestohlene Fahrrad wurde gefunden.', 'Ukradené kolo bylo nalezeno.'], ['Die steigenden Mieten sind ein großes Problem.', 'Rostoucí nájmy jsou velký problém.'],
    ['Die im Garten spielenden Kinder sind laut.', 'Děti, které si hrají na zahradě, jsou hlučné.'], ['Der seit Monaten geplante Streik beginnt morgen.', 'Stávka plánovaná už měsíce začíná zítra.'], ['Alle Reisenden müssen aussteigen.', 'Všichni cestující musí vystoupit.'],
    ['Das ist ein nicht zu unterschätzendes Problem.', 'To je problém, který se nedá podceňovat.'], ['Die Studierenden protestieren.', 'Studenti protestují.']],
  mistakes: [['das lachene Kind', 'das lachende Kind', 'Partizip I: infinitiv + d.'], ['ein gestohlen Auto', 'ein gestohlenes Auto', 'Příčestí se skloňuje.'],
    ['ein Angestellte (muž)', 'ein Angestellter', 'Skloňuje se jako přídavné jméno.'], ['die Kinder spielend im Park', 'die im Park spielenden Kinder', 'Rozvinutí stojí před příčestím.']],
  quiz: [['Das ___ Baby schläft endlich. (weinen)', 'weinende', ['geweinte', 'weinend'], 'Plačící miminko konečně spí.', 'Partizip I + koncovka.'],
    ['Das ___ Auto wurde gefunden. (stehlen)', 'gestohlene', ['stehlende', 'gestohlen'], 'Ukradené auto bylo nalezeno.', 'Partizip II, trpný.'],
    ['Wir suchen einen ___ Kollegen. (passen)', 'passenden', ['gepassten', 'passend'], 'Hledáme vhodného kolegu.', 'Partizip I, Akk. → -en.'],
    ['Alle ___ müssen aussteigen. (reisen)', 'Reisenden', ['Reiser', 'Gereisten'], 'Všichni cestující musí vystoupit.', 'Příčestí jako podstatné jméno.'],
    ['die ___ Aufgaben (které je třeba vyřešit)', 'zu lösenden', ['gelösten', 'lösenden'], 'úkoly k vyřešení', 'zu + Partizip I.'],
    ['ein ___ Ei (vařit, hotové)', 'gekochtes', ['kochendes', 'gekocht'], 'vařené vejce', 'Dokončeno → Partizip II.']],
  drills: [['#cteni', '📖 Čtení B2']]
},
{
  id: 'nominalstil', lv: 'B2', icon: '📑', title: 'Nominální styl', desc: 'weil es regnete → wegen des Regens. Jazyk úřadů a odborných textů.',
  html: `
  <p>V úředních, odborných a novinových textech němčina ráda „zhušťuje“ informace do <b>podstatných jmen</b>. Místo vedlejší věty se použije předložka + podstatné jméno. Na B2 musíš tento styl umět číst a v psaní obojí střídat.</p>
  <table><tr><th>Verbální styl (vedlejší věta)</th><th>Nominální styl</th></tr>
  <tr><td>{Weil es stark regnete, …}</td><td>{Wegen des starken Regens …}</td></tr>
  <tr><td>{Obwohl er krank war, …}</td><td>{Trotz seiner Krankheit …}</td></tr>
  <tr><td>{Während wir aßen, …}</td><td>{Während des Essens …}</td></tr>
  <tr><td>{Nachdem sie angekommen war, …}</td><td>{Nach ihrer Ankunft …}</td></tr>
  <tr><td>{Bevor Sie abreisen, …}</td><td>{Vor Ihrer Abreise …}</td></tr>
  <tr><td>{Wenn es brennt, …}</td><td>{Bei Feuer …}</td></tr>
  <tr><td>{Damit die Umwelt geschützt wird, …}</td><td>{Zum Schutz der Umwelt …}</td></tr>
  <tr><td>{Indem man Energie spart, …}</td><td>{Durch Energiesparen …}</td></tr></table>
  <h4>Jak se tvoří podstatná jména ze sloves</h4>
  <ul><li>infinitiv: {essen → das Essen}, {lesen → das Lesen}</li>
  <li>-ung: {entscheiden → die Entscheidung}, {erklären → die Erklärung}, {lösen → die Lösung}</li>
  <li>kmen, často se změnou: {beginnen → der Beginn}, {ankommen → die Ankunft}, {abfahren → die Abfahrt}, {fliegen → der Flug}</li>
  <li>z přídavných jmen: -heit, -keit: {krank → die Krankheit}, {möglich → die Möglichkeit}</li></ul>
  <h4>Spojení podstatného jména se slovesem (Funktionsverbgefüge)</h4>
  <p>Typické pro úřední styl: {eine Entscheidung treffen} (= entscheiden), {zur Verfügung stellen} (= geben), {in Anspruch nehmen} (= nutzen), {zum Ausdruck bringen} (= ausdrücken), {Kritik üben} (= kritisieren). Najdeš je ve slovíčkách B2.</p>
  <p>💡 V psaní neopakuj jen jeden styl. Nominální styl působí odborně, ale moc podstatných jmen za sebou se špatně čte.</p>`,
  ex: [['Wegen des Streiks fallen alle Flüge aus.', 'Kvůli stávce se ruší všechny lety.'], ['Nach seiner Rückkehr fing er sofort an zu arbeiten.', 'Po svém návratu hned začal pracovat.'], ['Bei Regen findet das Konzert in der Halle statt.', 'Za deště se koncert koná v hale.'],
    ['Trotz intensiver Suche wurde nichts gefunden.', 'Navzdory intenzivnímu hledání se nic nenašlo.'], ['Zur Verbesserung der Luftqualität wird der Verkehr reduziert.', 'Ke zlepšení kvality ovzduší se omezí doprava.'], ['Vor Ihrer Abreise geben Sie bitte den Schlüssel ab.', 'Před odjezdem prosím odevzdejte klíč.'],
    ['Die Entscheidung wurde gestern getroffen.', 'Rozhodnutí padlo včera.'], ['Durch regelmäßiges Üben wird man besser.', 'Pravidelným cvičením se člověk zlepšuje.']],
  mistakes: [['Wegen es regnet…', 'Wegen des Regens… / Weil es regnet…', 'wegen + podstatné jméno, weil + věta.'], ['nach dem Ankommen von ihr', 'nach ihrer Ankunft', 'Použij podstatné jméno ankommen → Ankunft.'],
    ['Trotz er krank war…', 'Trotz seiner Krankheit… / Obwohl er krank war…', 'trotz + Genitiv.'], ['eine Entscheidung machen', 'eine Entscheidung treffen', 'Ustálené spojení.']],
  quiz: [['Weil es stark schneite = ___ des starken Schneefalls', 'Wegen', ['Trotz', 'Während'], 'Kvůli silnému sněžení', 'důvod → wegen.'],
    ['Obwohl sie müde war = ___ ihrer Müdigkeit', 'Trotz', ['Wegen', 'Bei'], 'Navzdory únavě', 'přípustka → trotz.'],
    ['Nachdem er angekommen war = Nach seiner ___', 'Ankunft', ['Ankommung', 'Ankommen'], 'Po jeho příjezdu', 'ankommen → die Ankunft.'],
    ['Wenn es brennt = ___ Feuer', 'Bei', ['Wegen', 'Mit'], 'Při požáru', 'podmínka → bei.'],
    ['entscheiden → die ___', 'Entscheidung', ['Entscheid', 'Entscheidheit'], 'rozhodnutí', '-ung.'],
    ['eine Entscheidung ___', 'treffen', ['machen', 'tun'], 'učinit rozhodnutí', 'Ustálené spojení.']],
  drills: [['#topic/b2_funktionsverben', '📑 Spojení se slovesem (slovíčka)']]
},
{
  id: 'castice', lv: 'B2', icon: '✨', title: 'Částice: doch, mal, ja, eben, halt, wohl', desc: 'Malá slova, která dělají němčinu živou.',
  html: `
  <p>Modální částice nemají přesný překlad, ale mění <b>tón věty</b> – zjemňují, zdůrazňují, vyjadřují překvapení nebo netrpělivost. Bez nich zní němčina strojeně, s nimi přirozeně. Čeština má podobné: „přece“, „však“, „no“, „jen“, „asi“.</p>
  <table><tr><th>Částice</th><th>Funkce</th><th>Příklad</th><th>Česky</th></tr>
  <tr><td><b>doch</b></td><td>připomenutí, výtka, naléhání</td><td>{Das weißt du doch!}<br>{Komm doch mit!}</td><td>To přece víš!<br>No tak, pojď s námi!</td></tr>
  <tr><td><b>mal</b></td><td>zjemnění rozkazu (= einmal)</td><td>{Kannst du mal kommen?}<br>{Schau mal!}</td><td>Můžeš na chvilku přijít?<br>Podívej!</td></tr>
  <tr><td><b>ja</b></td><td>známá věc; překvapení</td><td>{Das ist ja toll!}<br>{Du weißt ja, wie er ist.}</td><td>To je ale skvělé!<br>Však víš, jaký je.</td></tr>
  <tr><td><b>eben / halt</b></td><td>tak to prostě je (halt je jižní)</td><td>{Das ist eben so.}<br>{Dann nehmen wir halt den Bus.}</td><td>Tak to prostě je.<br>Tak pojedeme autobusem, no.</td></tr>
  <tr><td><b>denn</b></td><td>zájem v otázce</td><td>{Was ist denn los?}<br>{Wo warst du denn?}</td><td>Co se děje?<br>Kde jsi vlastně byla?</td></tr>
  <tr><td><b>wohl</b></td><td>domněnka</td><td>{Er ist wohl krank.}</td><td>Asi je nemocný.</td></tr>
  <tr><td><b>schon</b></td><td>uklidnění; přisvědčení s výhradou</td><td>{Das wird schon klappen.}<br>{Das ist schon gut, aber…}</td><td>To už nějak dopadne.<br>To je sice dobré, ale…</td></tr>
  <tr><td><b>bloß / nur</b></td><td>varování, přání</td><td>{Mach das bloß nicht!}<br>{Wenn ich nur Zeit hätte!}</td><td>To jen nedělej!<br>Kdybych tak měla čas!</td></tr>
  <tr><td><b>eigentlich</b></td><td>vlastně, mimochodem</td><td>{Wie heißt du eigentlich?}</td><td>Jak se vlastně jmenuješ?</td></tr></table>
  <h4>Kombinace</h4>
  <p>Částice se často kombinují: {Komm doch mal her!} · {Das ist ja wohl nicht dein Ernst!} (To snad nemyslíš vážně!) · {Probier's halt mal!}</p>
  <h4>Místo ve větě</h4>
  <p>Částice stojí uprostřed věty, obvykle za slovesem a zájmeny, před tím, co je nové: {Ich habe dir <b>doch</b> gestern das Buch gegeben.} Nikdy nestojí na 1. místě (kromě doch jako odpovědi).</p>
  <h4>Intonace</h4>
  <p>Částice jsou nepřízvučné. Když na ně dáš přízvuk, změní význam: {Er ist DOCH gekommen.} = Nakonec přece přišel.</p>`,
  ex: [['Komm doch mal vorbei!', 'Stav se někdy!'], ['Das ist ja interessant!', 'To je ale zajímavé!'], ['Was machst du denn hier?', 'Co tady proboha děláš?'],
    ['Das ist halt so.', 'Tak to prostě je.'], ['Mach dir keine Sorgen, das wird schon.', 'Nedělej si starosti, to už bude.'], ['Sie ist wohl schon nach Hause gegangen.', 'Asi už šla domů.'],
    ['Wie spät ist es eigentlich?', 'Kolik je vlastně hodin?'], ['Sag das bloß nicht dem Chef!', 'To jen neříkej šéfovi!']],
  mistakes: [['Doch komm mit!', 'Komm doch mit!', 'Částice nestojí na začátku.'], ['Kannst du mal mir helfen?', 'Kannst du mir mal helfen?', 'Částice za zájmeny.'],
    ['Wo bist du denn? (v písemném úředním dopise)', 'Bez částice', 'Částice patří do mluvené řeči a neformálních textů.'], ['Er ist wohl krank. = Je určitě nemocný.', '= Asi je nemocný.', 'wohl vyjadřuje domněnku.']],
  quiz: [['Was ist ___ los?', 'denn', ['doch', 'mal'], 'Co se děje?', 'Otázka se zájmem: denn.'],
    ['Kannst du ___ das Fenster aufmachen?', 'mal', ['ja', 'wohl'], 'Můžeš otevřít okno?', 'Zjemnění prosby: mal.'],
    ['Das weißt du ___!', 'doch', ['denn', 'mal'], 'To přece víš!', 'Připomenutí: doch.'],
    ['Er ist nicht da. Er ist ___ krank.', 'wohl', ['denn', 'mal'], 'Asi je nemocný.', 'Domněnka: wohl.'],
    ['Das ist ___ toll!', 'ja', ['denn', 'mal'], 'To je ale skvělé!', 'Překvapení: ja.'],
    ['Wir haben keine Wahl. Das ist ___ so.', 'eben', ['denn', 'wohl'], 'Tak to prostě je.', 'eben / halt.']],
  drills: [['#slang', '💬 Hovorově']]
},
{
  id: 'styl', lv: 'B2', icon: '🗺️', title: 'Styl a varianty: Německo, Rakousko, Švýcarsko', desc: 'Formální × hovorový jazyk, du × Sie, rakouské a švýcarské tvary.',
  html: `
  <p>Němčina je <b>pluricentrický jazyk</b>: spisovná norma existuje ve třech variantách – německé, rakouské a švýcarské. Všechny jsou správné. Vedle toho se liší <b>formální a hovorový styl</b>.</p>
  <h4>du × Sie</h4>
  <ul><li><b>Sie</b>: cizí dospělí, úřady, obchody, práce (zvlášť se šéfem), dopisy firmám.</li>
  <li><b>du</b>: rodina, přátelé, děti, studenti mezi sebou, mnoho startupů, sportovní kluby, internet. V Rakousku a Švýcarsku se tyká o něco dřív.</li>
  <li>Tykání nabízí starší osobě nebo osobě s vyšším postavením: {Wollen wir uns duzen?} Nenabízej ho sama šéfovi.</li></ul>
  <h4>Rakouská a švýcarská slovní zásoba</h4>
  <table><tr><th>Německo</th><th>Rakousko</th><th>Švýcarsko</th><th>Česky</th></tr>
  <tr><td>{Januar}</td><td>{Jänner}</td><td>{Januar}</td><td>leden</td></tr>
  <tr><td>{Kartoffel}</td><td>{Erdapfel}</td><td>{Kartoffel / Härdöpfel}</td><td>brambora</td></tr>
  <tr><td>{Tomate}</td><td>{Paradeiser}</td><td>{Tomate}</td><td>rajče</td></tr>
  <tr><td>{Brötchen}</td><td>{Semmel}</td><td>{Brötli / Weggli}</td><td>houska</td></tr>
  <tr><td>{Sahne}</td><td>{Schlagobers / Obers}</td><td>{Rahm}</td><td>smetana, šlehačka</td></tr>
  <tr><td>{Fahrrad}</td><td>{Fahrrad / Radl}</td><td>{Velo}</td><td>kolo</td></tr>
  <tr><td>{Krankenhaus}</td><td>{Spital}</td><td>{Spital}</td><td>nemocnice</td></tr>
  <tr><td>{parken}</td><td>{parken}</td><td>{parkieren}</td><td>parkovat</td></tr>
  <tr><td>{Guten Tag / Hallo}</td><td>{Grüß Gott / Servus}</td><td>{Grüezi / Hoi}</td><td>dobrý den / ahoj</td></tr>
  <tr><td>{Tschüss}</td><td>{Baba / Servus}</td><td>{Ade / Tschüss / Merci}</td><td>ahoj, na shledanou</td></tr></table>
  <h4>Gramatické rozdíly</h4>
  <ul><li>Na jihu a v Rakousku Perfekt se <b>sein</b> u {stehen, sitzen, liegen}: {Ich bin gesessen.}</li>
  <li>Ve Švýcarsku se <b>nepíše ß</b>, jen ss: {Strasse}, {gross}.</li>
  <li>Rozdílné rody: {das Cola} (rak.), {das Tram} (šv.), {der Butter} (bav./rak. hovor.).</li></ul>
  <h4>Formální × hovorový jazyk</h4>
  <table><tr><th>Formálně</th><th>Hovorově</th></tr>
  <tr><td>{Ich habe keine Zeit.}</td><td>{Ich hab keine Zeit.}</td></tr>
  <tr><td>{Haben Sie etwas Zeit?}</td><td>{Hast du mal 'ne Minute?}</td></tr>
  <tr><td>{Das ist sehr gut.}</td><td>{Das ist echt super / mega / geil (velmi hovorové).}</td></tr>
  <tr><td>{Ich verstehe nicht.}</td><td>{Ich check das nicht.}</td></tr>
  <tr><td>{Wir gehen jetzt.}</td><td>{Wir gehen jetzt los / Wir hauen ab.}</td></tr></table>
  <h4>Formální dopis</h4>
  <p>Oslovení {Sehr geehrte Damen und Herren,} / {Sehr geehrte Frau Weber,} – po čárce pokračuj <b>malým písmenem</b>. Závěr {Mit freundlichen Grüßen} bez čárky. Neformálně {Liebe Anna,} … {Viele Grüße} / {Liebe Grüße} / {LG}.</p>`,
  ex: [['Grüß Gott! Was darf es sein?', 'Dobrý den! Co to bude? (rak.)'], ['Grüezi mitenand!', 'Dobrý den všem! (šv.)'], ['Wollen wir uns duzen?', 'Nechceme si tykat?'],
    ['Ich hätte gern zwei Semmeln.', 'Chtěla bych dvě housky. (rak.)'], ['Wo kann ich hier parkieren?', 'Kde tady můžu zaparkovat? (šv.)'], ['Sehr geehrte Frau Weber, vielen Dank für Ihre Nachricht.', 'Vážená paní Weberová, děkuji za Vaši zprávu.'],
    ['Hast du mal kurz Zeit?', 'Máš chvilku?'], ['Das ist echt super!', 'To je fakt super!']],
  mistakes: [['Sehr geehrte Frau Weber, Vielen Dank…', 'Sehr geehrte Frau Weber, vielen Dank…', 'Po oslovení s čárkou malé písmeno.'], ['Hallo Herr Direktor, wie geht\'s dir?', 'Guten Tag, Herr …, wie geht es Ihnen?', 'Šéfovi se vyká.'],
    ['Mit freundlichen Grüßen,', 'Mit freundlichen Grüßen', 'Na konci bez čárky.'], ['Paradeiser je chyba.', 'Paradeiser je správné rakouské slovo.', 'Rakouská a švýcarská slova jsou spisovná.']],
  quiz: [['Rakousky „rajče“:', 'Paradeiser', ['Erdapfel', 'Semmel'], 'rakouská němčina', 'Paradeiser.'],
    ['Švýcarsky „kolo“:', 'Velo', ['Rad', 'Bike'], 'švýcarská němčina', 'das Velo.'],
    ['Jak pozdravit v Rakousku formálně?', 'Grüß Gott', ['Grüezi', 'Moin'], 'pozdrav', 'Grüß Gott.'],
    ['Jak začít formální dopis?', 'Sehr geehrte Damen und Herren,', ['Liebe Damen und Herren,', 'Hallo zusammen,'], 'formální oslovení', 'Sehr geehrte…'],
    ['Co se ve Švýcarsku nepíše?', 'ß', ['ü', 'ä'], 'pravopis', 'Švýcarsko: ss místo ß.'],
    ['Kdo nabízí tykání?', 'starší / výše postavený', ['mladší', 'kdokoli kdykoli'], 'du × Sie', 'Tykání nabízí starší nebo nadřízený.']],
  drills: [['#slang', '💬 Hovorově'], ['#culture', '🏰 Kultura DACH']]
}
);

/* převod {německy} na klikací text (jen u nově přidaných kapitol) */
GRAMMAR_GUIDE.forEach(g => { if (!g.html.includes('class="say"')) g.html = g.html.replace(/\{([^{}]+)\}/g, '<span class="say">$1</span>'); });
