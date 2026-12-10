/* =========================================================
   DATA 9 – Průvodce gramatikou (A1–A2)
   Kapitola: { id, lv, icon, title, desc, html, ex, mistakes, quiz, drills }
   - v html se {německy} převede na klikací <span class="say">
   - ex: [[německy, česky]]
   - mistakes: [[špatně, správně, proč]]
   - quiz: [[věta s ___ nebo otázka, správně, [špatně], česká nápověda, vysvětlení]]
   - drills: [[odkaz, popis]] – související cvičení v aplikaci
   ========================================================= */
const GRAMMAR_GUIDE = [

/* ------------------------------------------------ A1 ------------------------------------------------ */
{
  id: 'clen', lv: 'A1', icon: '🏷️', title: 'Rody a členy (der, die, das)', desc: 'Proč se každé slovo učí se členem a jak rod odhadnout.',
  html: `
  <p>Každé německé podstatné jméno má <b>rod</b> – mužský, ženský nebo střední, stejně jako v češtině. Rod ale v němčině nepoznáš podle koncovky slova, ukazuje ho <b>člen</b> před slovem:</p>
  <table><tr><th>Rod</th><th>Určitý člen (ten)</th><th>Neurčitý člen (nějaký)</th><th>Příklad</th></tr>
  <tr><td>mužský</td><td>der</td><td>ein</td><td>{der Tisch} – {ein Tisch} (stůl)</td></tr>
  <tr><td>ženský</td><td>die</td><td>eine</td><td>{die Lampe} – {eine Lampe} (lampa)</td></tr>
  <tr><td>střední</td><td>das</td><td>ein</td><td>{das Buch} – {ein Buch} (kniha)</td></tr>
  <tr><td>množné číslo</td><td>die</td><td>– (bez členu)</td><td>{die Bücher} – {Bücher}</td></tr></table>
  <h4>Pozor: český rod nepomůže</h4>
  <p>Rody v češtině a němčině se často liší: {der Tisch} je stůl (shoda), ale {das Mädchen} (děvče) je střední, {die Sonne} (slunce) ženský a {der Mond} (měsíc) mužský. {das Buch} je kniha – v češtině ženský rod. Proto se <b>každé slovo uč i se členem</b>: ne „Tisch“, ale „der Tisch“.</p>
  <h4>Velké písmeno</h4>
  <p>Všechna podstatná jména se v němčině píšou <b>s velkým písmenem</b>: {der Hund}, {die Liebe}, {das Essen}. To je výhoda – vždycky víš, co je podstatné jméno.</p>
  <h4>Koncovky, které rod prozradí</h4>
  <table><tr><th>Rod</th><th>Koncovka</th><th>Příklady</th></tr>
  <tr><td>der</td><td>-er (osoby, přístroje), -ling, -ismus, dny, měsíce, roční období</td><td>{der Lehrer}, {der Computer}, {der Frühling}, {der Montag}, {der Juli}</td></tr>
  <tr><td>die</td><td>-ung, -heit, -keit, -schaft, -ion, -tät, -ie, většina na -e</td><td>{die Zeitung}, {die Freiheit}, {die Freundschaft}, {die Nation}, {die Lampe}</td></tr>
  <tr><td>das</td><td>-chen, -lein (zdrobněliny), -ment, -um, infinitiv jako podstatné jméno</td><td>{das Mädchen}, {das Brötchen}, {das Dokument}, {das Museum}, {das Essen}</td></tr></table>
  <h4>Složená slova</h4>
  <p>U složených slov rozhoduje <b>poslední část</b>: {das Haus} + {die Tür} = {die Haustür}; {die Hand} + {der Schuh} = {der Handschuh}.</p>
  <h4>Kdy určitý a kdy neurčitý člen?</h4>
  <ul><li><b>Neurčitý</b> (ein/eine): poprvé, obecně. {Ich habe einen Hund.} – Mám psa.</li>
  <li><b>Určitý</b> (der/die/das): obě strany vědí, o co jde. {Der Hund heißt Rex.} – Ten pes se jmenuje Rex.</li>
  <li><b>Bez členu</b>: povolání, národnost, látky, množné neurčité. {Ich bin Lehrerin.} · {Ich trinke Kaffee.}</li></ul>
  <p>💡 Člen se mění i podle <b>pádu</b> (der → den → dem → des). O tom jsou kapitoly 4. pád a 3. pád.</p>`,
  ex: [['Das ist ein Tisch. Der Tisch ist neu.', 'To je stůl. Ten stůl je nový.'], ['Die Lampe ist kaputt.', 'Ta lampa je rozbitá.'],
    ['Das Mädchen heißt Lena.', 'To děvče se jmenuje Lena.'], ['Ich bin Ärztin.', 'Jsem lékařka.'],
    ['Die Sonne scheint.', 'Svítí slunce.'], ['Die Haustür ist offen.', 'Domovní dveře jsou otevřené.'],
    ['Möchtest du einen Kaffee?', 'Dáš si kávu?'], ['Wo ist das Handy?', 'Kde je ten mobil?']],
  mistakes: [['das Lampe', 'die Lampe', 'Slova na -e jsou většinou ženského rodu.'], ['Ich bin eine Lehrerin.', 'Ich bin Lehrerin.', 'U povolání se člen nepíše.'],
    ['die Mädchen (jedno děvče)', 'das Mädchen', 'Zdrobněliny na -chen jsou vždy střední rod.'], ['der Hund ist groß, aber der katze…', 'die Katze', 'Podstatná jména vždy s velkým písmenem; Katze je ženského rodu.']],
  quiz: [['___ Zeitung liegt auf dem Tisch.', 'Die', ['Der', 'Das'], 'Noviny leží na stole.', '-ung → die.'],
    ['___ Mädchen spielt im Garten.', 'Das', ['Die', 'Der'], 'Děvče si hraje na zahradě.', '-chen → das.'],
    ['___ Lehrer ist nett.', 'Der', ['Die', 'Das'], 'Ten učitel je milý.', 'Osoba na -er → der.'],
    ['Ich habe ___ Idee!', 'eine', ['ein', 'einen'], 'Mám nápad!', 'die Idee → eine.'],
    ['Které slovo je rodu das?', 'Museum', ['Freiheit', 'Montag'], 'Nápověda: koncovka', '-um → das.'],
    ['die Hand + der Schuh = ___ Handschuh', 'der', ['die', 'das'], 'rukavice', 'Rozhoduje poslední část.'],
    ['Er ist ___.', 'Koch', ['ein Koch', 'der Koch'], 'Je kuchař.', 'Povolání bez členu.'],
    ['___ Freundschaft ist wichtig.', 'Die', ['Der', 'Das'], 'Přátelství je důležité.', '-schaft → die.']],
  drills: [['#gender', '🏷️ Člen der/die/das ze slovíček'], ['#def', '🎯 Pády se členem']]
},
{
  id: 'plural', lv: 'A1', icon: '👨‍👩‍👧‍👦', title: 'Množné číslo', desc: 'Pět typů koncovek: -e, -(e)n, -er, -s a bez koncovky.',
  html: `
  <p>Německé množné číslo se tvoří několika způsoby a člen je vždycky <b>die</b>. Stejně jako člen je nejlepší učit se množné číslo rovnou se slovem: {der Tisch, die Tische}. Pomůže ti ale pár pravidel.</p>
  <table><tr><th>Typ</th><th>Komu se týká</th><th>Příklady</th></tr>
  <tr><td><b>-e</b> (často s přehláskou)</td><td>hodně mužských a jednoslabičných slov</td><td>{der Tisch → die Tische}, {der Stuhl → die Stühle}, {die Hand → die Hände}</td></tr>
  <tr><td><b>-(e)n</b></td><td>skoro všechna ženská slova; slova na -e</td><td>{die Frau → die Frauen}, {die Lampe → die Lampen}, {die Zeitung → die Zeitungen}</td></tr>
  <tr><td><b>-nen</b></td><td>ženy na -in</td><td>{die Lehrerin → die Lehrerinnen}, {die Freundin → die Freundinnen}</td></tr>
  <tr><td><b>-er</b> (vždy s přehláskou, když jde)</td><td>hodně středních jednoslabičných slov</td><td>{das Kind → die Kinder}, {das Buch → die Bücher}, {das Haus → die Häuser}</td></tr>
  <tr><td><b>–</b> (beze změny, někdy přehláska)</td><td>mužská a střední na -er, -el, -en, zdrobněliny</td><td>{der Lehrer → die Lehrer}, {das Zimmer → die Zimmer}, {der Vater → die Väter}, {das Mädchen → die Mädchen}</td></tr>
  <tr><td><b>-s</b></td><td>cizí slova a slova na samohlásku</td><td>{das Auto → die Autos}, {das Hotel → die Hotels}, {das Handy → die Handys}</td></tr></table>
  <h4>Přehláska</h4>
  <p>Při tvoření množného čísla se často mění a → ä, o → ö, u → ü, au → äu: {der Apfel → die Äpfel}, {der Sohn → die Söhne}, {der Fuß → die Füße}, {der Baum → die Bäume}. Přehláska mění výslovnost, poslechni si ji přes 🔊.</p>
  <h4>Jen množné nebo jen jednotné číslo</h4>
  <p>Některá slova mají jen množné číslo: {die Eltern} (rodiče), {die Geschwister} (sourozenci), {die Leute} (lidé), {die Ferien} (prázdniny). Jiná se v množném čísle skoro nepoužívají: {die Milch}, {das Obst}, {der Zucker}.</p>
  <h4>Pozor na 3. pád množného čísla</h4>
  <p>Ve 3. pádě množného čísla se přidává <b>-n</b>, pokud tam ještě není (a slovo nekončí na -s): {mit den Kindern}, {mit meinen Freunden}, ale {mit den Autos}.</p>
  <p>💡 V aplikaci u každého podstatného jména vidíš množné číslo. Procvič si ho ve cvičení <i>Množné číslo</i>.</p>`,
  ex: [['Ich habe zwei Kinder.', 'Mám dvě děti.'], ['Die Äpfel sind rot.', 'Ta jablka jsou červená.'], ['In der Wohnung gibt es drei Zimmer.', 'V bytě jsou tři pokoje.'],
    ['Meine Freundinnen kommen heute.', 'Moje kamarádky dnes přijdou.'], ['Wir spielen mit den Kindern.', 'Hrajeme si s dětmi.'], ['Die Hotels sind teuer.', 'Ty hotely jsou drahé.'],
    ['Meine Eltern wohnen in Brünn.', 'Moji rodiče bydlí v Brně.'], ['Die Bäume sind schon grün.', 'Stromy jsou už zelené.']],
  mistakes: [['die Kinds', 'die Kinder', '-s jen u cizích slov a slov na samohlásku.'], ['die Buchs', 'die Bücher', 'Buch → Bücher (s přehláskou).'],
    ['mit den Kinder', 'mit den Kindern', 'Ve 3. pádě množného čísla přidej -n.'], ['der Eltern', 'die Eltern', 'Eltern jsou jen v množném čísle.']],
  quiz: [['ein Tisch, zwei ___', 'Tische', ['Tischen', 'Tischer'], 'dva stoly', 'der Tisch → -e.'],
    ['eine Frau, zwei ___', 'Frauen', ['Fraue', 'Fräuer'], 'dvě ženy', 'Ženská slova → -en.'],
    ['ein Buch, zwei ___', 'Bücher', ['Buche', 'Buchs'], 'dvě knihy', 'das Buch → -er s přehláskou.'],
    ['ein Auto, zwei ___', 'Autos', ['Autoen', 'Äuter'], 'dvě auta', 'Slovo na samohlásku → -s.'],
    ['ein Lehrer, zwei ___', 'Lehrer', ['Lehrern', 'Lehrers'], 'dva učitelé', 'Slova na -er se nemění.'],
    ['eine Lehrerin, zwei ___', 'Lehrerinnen', ['Lehrerinen', 'Lehrerin'], 'dvě učitelky', '-in → -innen.'],
    ['Ich spreche mit den ___.', 'Kindern', ['Kinder', 'Kinds'], 'Mluvím s dětmi.', '3. pád množného čísla: -n.'],
    ['ein Apfel, zwei ___', 'Äpfel', ['Apfeln', 'Apfels'], 'dvě jablka', 'Apfel → Äpfel (přehláska bez koncovky).']],
  drills: [['#plural', '👨‍👩‍👧‍👦 Množné číslo ze slovíček']]
},
{
  id: 'prezens', lv: 'A1', icon: '⚙️', title: 'Přítomný čas', desc: 'Koncovky -e, -st, -t, -en a slovesa se změnou samohlásky.',
  html: `
  <p>Německé sloveso se časuje podobně jako české: každá osoba má svou koncovku. Infinitiv končí na <b>-en</b> (nebo -n): {wohnen}, {lernen}, {machen}. Kmen dostaneš, když -en odtrhneš: wohn-, lern-, mach-.</p>
  <table><tr><th>Osoba</th><th>Koncovka</th><th>wohnen (bydlet)</th><th>arbeiten (pracovat)</th><th>heißen (jmenovat se)</th></tr>
  <tr><td>ich</td><td>-e</td><td>{ich wohne}</td><td>{ich arbeite}</td><td>{ich heiße}</td></tr>
  <tr><td>du</td><td>-st</td><td>{du wohnst}</td><td>{du arbeitest}</td><td>{du heißt}</td></tr>
  <tr><td>er / sie / es</td><td>-t</td><td>{er wohnt}</td><td>{er arbeitet}</td><td>{er heißt}</td></tr>
  <tr><td>wir</td><td>-en</td><td>{wir wohnen}</td><td>{wir arbeiten}</td><td>{wir heißen}</td></tr>
  <tr><td>ihr</td><td>-t</td><td>{ihr wohnt}</td><td>{ihr arbeitet}</td><td>{ihr heißt}</td></tr>
  <tr><td>sie / Sie</td><td>-en</td><td>{sie wohnen}</td><td>{sie arbeiten}</td><td>{Sie heißen}</td></tr></table>
  <ul><li>Kmen na <b>-t, -d</b> (arbeiten, finden) → vložíš <b>-e-</b>: {du arbeitest}, {er findet}.</li>
  <li>Kmen na <b>-s, -ß, -z</b> (heißen, tanzen) → u du jen <b>-t</b>: {du heißt}, {du tanzt}.</li>
  <li>Tvar pro <b>wir</b> a <b>sie/Sie</b> je vždy stejný jako infinitiv (kromě sein).</li></ul>
  <h4>Slovesa se změnou samohlásky</h4>
  <p>Některá silná slovesa mění samohlásku v kmeni, ale <b>jen u du a er/sie/es</b>:</p>
  <table><tr><th>Změna</th><th>Infinitiv</th><th>du</th><th>er/sie/es</th></tr>
  <tr><td>a → ä</td><td>{fahren} (jet)</td><td>{du fährst}</td><td>{er fährt}</td></tr>
  <tr><td>a → ä</td><td>{schlafen} (spát)</td><td>{du schläfst}</td><td>{sie schläft}</td></tr>
  <tr><td>e → i</td><td>{sprechen} (mluvit)</td><td>{du sprichst}</td><td>{er spricht}</td></tr>
  <tr><td>e → i</td><td>{essen} (jíst)</td><td>{du isst}</td><td>{er isst}</td></tr>
  <tr><td>e → ie</td><td>{lesen} (číst)</td><td>{du liest}</td><td>{sie liest}</td></tr>
  <tr><td>e → ie</td><td>{sehen} (vidět)</td><td>{du siehst}</td><td>{er sieht}</td></tr></table>
  <p>Zvláštní: {nehmen → du nimmst, er nimmt}, {wissen → ich weiß, du weißt, er weiß}.</p>
  <h4>Přítomný čas místo budoucího</h4>
  <p>Stejně jako v češtině se přítomný čas často používá pro budoucnost, hlavně s časovým údajem: {Morgen fahre ich nach Wien.} – Zítra jedu do Vídně.</p>
  <h4>du, ihr, Sie</h4>
  <p><b>du</b> = tykání jedné osobě, <b>ihr</b> = tykání více lidem, <b>Sie</b> (s velkým S) = vykání jedné i více osobám. Sloveso je u Sie stejné jako u sie (oni): {Kommen Sie aus Prag?}</p>`,
  ex: [['Ich wohne in Pilsen.', 'Bydlím v Plzni.'], ['Wo arbeitest du?', 'Kde pracuješ?'], ['Sie spricht sehr gut Deutsch.', 'Mluví moc dobře německy.'],
    ['Er fährt jeden Tag mit dem Rad.', 'Každý den jezdí na kole.'], ['Was liest du gerade?', 'Co zrovna čteš?'], ['Wir lernen zusammen.', 'Učíme se spolu.'],
    ['Woher kommen Sie?', 'Odkud jste?'], ['Ich weiß es nicht.', 'Nevím.']],
  mistakes: [['du fahrst', 'du fährst', 'fahren mění a → ä u du a er.'], ['er sprecht', 'er spricht', 'sprechen: e → i.'],
    ['ich fähre', 'ich fahre', 'Změna samohlásky jen u du a er/sie/es, ne u ich.'], ['du arbeitst', 'du arbeitest', 'Kmen na -t → vlož -e-.']],
  quiz: [['Ich ___ aus Tschechien.', 'komme', ['kommst', 'kommt'], 'Jsem z Česka.', 'ich → -e.'],
    ['Wo ___ du?', 'wohnst', ['wohnt', 'wohne'], 'Kde bydlíš?', 'du → -st.'],
    ['Er ___ nach Berlin.', 'fährt', ['fahrt', 'fahren'], 'Jede do Berlína.', 'fahren: a → ä.'],
    ['___ du Englisch?', 'Sprichst', ['Sprechst', 'Spricht'], 'Mluvíš anglicky?', 'sprechen: e → i.'],
    ['Sie ___ gern Bücher.', 'liest', ['lest', 'lesen'], 'Ráda čte knihy.', 'lesen: e → ie; er/sie → -t.'],
    ['Ihr ___ zu laut.', 'redet', ['redt', 'reden'], 'Mluvíte moc nahlas.', 'Kmen na -d → -et.'],
    ['Wie ___ Sie?', 'heißen', ['heißt', 'heiße'], 'Jak se jmenujete?', 'Sie → -en.'],
    ['Er ___ einen Apfel.', 'isst', ['esst', 'eßt'], 'Jí jablko.', 'essen → er isst.']],
  drills: [['#verbs', '🔁 Tvary sloves'], ['#build', '🧩 Skládání vět']]
},
{
  id: 'sein-haben', lv: 'A1', icon: '🧱', title: 'sein a haben', desc: 'Dvě nejdůležitější slovesa: být a mít.',
  html: `
  <p>Slovesa <b>sein</b> (být) a <b>haben</b> (mít) jsou nepravidelná a potřebuješ je od prvního dne – i proto, že s nimi tvoříš minulý čas (Perfekt).</p>
  <table><tr><th>Osoba</th><th>sein</th><th>haben</th></tr>
  <tr><td>ich</td><td>{ich bin}</td><td>{ich habe}</td></tr>
  <tr><td>du</td><td>{du bist}</td><td>{du hast}</td></tr>
  <tr><td>er / sie / es</td><td>{er ist}</td><td>{er hat}</td></tr>
  <tr><td>wir</td><td>{wir sind}</td><td>{wir haben}</td></tr>
  <tr><td>ihr</td><td>{ihr seid}</td><td>{ihr habt}</td></tr>
  <tr><td>sie / Sie</td><td>{sie sind}</td><td>{Sie haben}</td></tr></table>
  <h4>Kde se němčina liší od češtiny</h4>
  <ul><li>Věk se říká se slovesem <b>sein</b>: {Ich bin 30 Jahre alt.} – Je mi 30 let (doslova „jsem 30 let stará“).</li>
  <li>Hlad, žízeň a strach se <b>mají</b>: {Ich habe Hunger.} (Mám hlad.) · {Ich habe Durst.} · {Ich habe Angst.}</li>
  <li>Čas se taky <b>má</b>: {Hast du Zeit?} – Máš čas?</li>
  <li>Zima a teplo se vyjadřují jinak: {Mir ist kalt.} – Je mi zima. (ne „Ich bin kalt“ – to by znamenalo „jsem chladný člověk“.)</li></ul>
  <h4>haben + 4. pád</h4>
  <p>Po <b>haben</b> následuje 4. pád: {Ich habe einen Bruder.} (der Bruder → einen Bruder). Zápor: {Ich habe keinen Bruder.}</p>
  <h4>Minulý čas sein a haben</h4>
  <p>V minulosti se u těchto dvou sloves většinou používá Präteritum: {ich war} (byla jsem), {ich hatte} (měla jsem). Víc v kapitole Präteritum.</p>
  <h4>Hovorově</h4>
  <p>V mluvené řeči se často polyká koncovka -e: {ich hab'}, {ich hab' keine Zeit}. V jižním Německu a Rakousku uslyšíš i {i bin} nebo {mir san} (wir sind).</p>`,
  ex: [['Ich bin Petra. Ich bin 32 Jahre alt.', 'Jsem Petra. Je mi 32 let.'], ['Bist du müde?', 'Jsi unavená?'], ['Wir sind aus Tschechien.', 'Jsme z Česka.'],
    ['Ich habe Hunger.', 'Mám hlad.'], ['Hast du heute Zeit?', 'Máš dnes čas?'], ['Er hat zwei Schwestern.', 'Má dvě sestry.'],
    ['Mir ist kalt.', 'Je mi zima.'], ['Ihr seid sehr nett.', 'Jste moc milí.']],
  mistakes: [['Ich habe 30 Jahre.', 'Ich bin 30 Jahre alt.', 'Věk se vyjadřuje slovesem sein.'], ['Ich bin Hunger.', 'Ich habe Hunger.', 'Hlad se „má“.'],
    ['Ich bin kalt.', 'Mir ist kalt.', '„Ich bin kalt“ = jsem chladný (povahou).'], ['Ihr sind', 'Ihr seid', 'ihr → seid.']],
  quiz: [['Ich ___ müde.', 'bin', ['habe', 'ist'], 'Jsem unavená.', 'ich bin.'],
    ['___ du Geschwister?', 'Hast', ['Bist', 'Habe'], 'Máš sourozence?', 'du hast.'],
    ['Wir ___ aus Prag.', 'sind', ['seid', 'haben'], 'Jsme z Prahy.', 'wir sind.'],
    ['Er ___ 25 Jahre alt.', 'ist', ['hat', 'sind'], 'Je mu 25 let.', 'Věk: sein.'],
    ['Ich ___ Durst.', 'habe', ['bin', 'hat'], 'Mám žízeň.', 'Žízeň se má.'],
    ['Ihr ___ zu spät!', 'seid', ['sind', 'habt'], 'Jdete pozdě!', 'ihr seid.'],
    ['___ ist kalt.', 'Mir', ['Ich', 'Mich'], 'Je mi zima.', 'Mir ist kalt.'],
    ['Sie ___ ein Auto.', 'hat', ['ist', 'habt'], 'Má auto.', 'sie (ona) hat.']],
  drills: [['#verbs', '🔁 Tvary sloves']]
},
{
  id: 'slovosled', lv: 'A1', icon: '🔀', title: 'Slovosled: sloveso na 2. místě', desc: 'Nejdůležitější pravidlo německé věty.',
  html: `
  <p>V češtině můžeš slova ve větě skoro libovolně přehazovat. Němčina má jedno pevné pravidlo: <b>časované sloveso stojí v oznamovací větě na 2. místě</b>. Na prvním místě může být podmět, ale i čas, místo nebo předmět – sloveso ale zůstane druhé.</p>
  <table><tr><th>1. místo</th><th>2. místo (sloveso)</th><th>zbytek</th></tr>
  <tr><td>{Ich}</td><td>{fahre}</td><td>{morgen nach Wien.}</td></tr>
  <tr><td>{Morgen}</td><td>{fahre}</td><td>{ich nach Wien.}</td></tr>
  <tr><td>{Nach Wien}</td><td>{fahre}</td><td>{ich morgen.}</td></tr></table>
  <p>Když na první místo dáš něco jiného než podmět, podmět „přeskočí“ za sloveso. Tomu se říká <b>inverze</b>: {Heute habe ich Zeit.} – ne „Heute ich habe Zeit“.</p>
  <h4>Jedno „místo“ může mít víc slov</h4>
  <p>Místo se nepočítá po slovech, ale po větných členech: {Am nächsten Montag} | {beginnt} | {der Kurs.} – „Am nächsten Montag“ je jedno místo.</p>
  <h4>Spojky na nultém místě</h4>
  <p>Spojky <b>und, aber, oder, denn, sondern</b> se nepočítají – stojí „na nultém místě“: {Ich bin müde, aber ich gehe noch einkaufen.}</p>
  <h4>Větný rámec (Satzklammer)</h4>
  <p>Když má věta dvě slovesné části, časované sloveso je na 2. místě a druhá část jde <b>úplně na konec</b>. Vznikne „rámec“ kolem zbytku věty:</p>
  <table><tr><th>Typ</th><th>Příklad</th></tr>
  <tr><td>způsobové sloveso</td><td>{Ich <b>muss</b> heute lange <b>arbeiten</b>.}</td></tr>
  <tr><td>Perfekt</td><td>{Wir <b>haben</b> gestern Pizza <b>gegessen</b>.}</td></tr>
  <tr><td>odlučitelné sloveso</td><td>{Der Zug <b>kommt</b> um acht Uhr <b>an</b>.}</td></tr>
  <tr><td>budoucí čas</td><td>{Ich <b>werde</b> nächstes Jahr in Graz <b>studieren</b>.}</td></tr></table>
  <h4>Otázky a rozkazy</h4>
  <ul><li>Otázka bez tázacího slova: sloveso <b>na 1. místě</b>. {Kommst du mit?}</li>
  <li>Otázka s tázacím slovem: tázací slovo 1., sloveso 2. {Wann kommst du?}</li>
  <li>Rozkaz: sloveso na 1. místě. {Komm her!}</li></ul>
  <h4>Pořadí ve zbytku věty: kdy – proč – jak – kde (TeKaMoLo)</h4>
  <p>Příslovečná určení se obvykle řadí: <b>Te</b>mporal (kdy) – <b>Ka</b>usal (proč) – <b>Mo</b>dal (jak) – <b>Lo</b>kal (kde/kam): {Ich fahre <b>morgen</b> <b>wegen der Arbeit</b> <b>mit dem Zug</b> <b>nach Linz</b>.}</p>`,
  ex: [['Heute habe ich keine Zeit.', 'Dnes nemám čas.'], ['Am Wochenende besuchen wir meine Eltern.', 'O víkendu navštívíme moje rodiče.'],
    ['Ich kann leider nicht kommen.', 'Bohužel nemůžu přijít.'], ['Gestern habe ich einen Film gesehen.', 'Včera jsem viděla film.'],
    ['Der Film fängt um acht an.', 'Film začíná v osm.'], ['Kommst du heute Abend?', 'Přijdeš dnes večer?'],
    ['Ich bin müde, aber ich bin glücklich.', 'Jsem unavená, ale šťastná.'], ['Morgen fahre ich mit dem Zug nach Linz.', 'Zítra jedu vlakem do Lince.']],
  mistakes: [['Heute ich habe Zeit.', 'Heute habe ich Zeit.', 'Sloveso musí být na 2. místě.'], ['Ich muss arbeiten heute.', 'Ich muss heute arbeiten.', 'Infinitiv jde na konec věty.'],
    ['Ich habe gegessen eine Pizza.', 'Ich habe eine Pizza gegessen.', 'Příčestí na konec.'], ['Aber ich habe Zeit, … → Aber habe ich…', 'Aber ich habe Zeit.', 'aber se nepočítá: podmět a sloveso normálně.']],
  quiz: [['Morgen ___ nach Wien.', 'fahre ich', ['ich fahre', 'fahren ich'], 'Zítra jedu do Vídně.', 'Inverze: sloveso 2., podmět 3.'],
    ['Ich ___ heute nicht kommen.', 'kann', ['können', 'kannst'], 'Dnes nemůžu přijít.', 'Způsobové sloveso na 2. místě, infinitiv na konci.'],
    ['Wir haben gestern Fußball ___.', 'gespielt', ['spielen', 'spielten'], 'Včera jsme hráli fotbal.', 'Příčestí na konec.'],
    ['Der Zug kommt um 9 Uhr ___.', 'an', ['ankommt', 'kommen'], 'Vlak přijede v 9.', 'Předpona odlučitelného slovesa na konci.'],
    ['___ du Kaffee?', 'Möchtest', ['Du möchtest', 'Möchten'], 'Dáš si kávu?', 'Otázka ano/ne: sloveso na 1. místě.'],
    ['Ich bin krank, ___ ich gehe zur Arbeit.', 'aber', ['deshalb', 'trotzdem'], 'Jsem nemocná, ale jdu do práce.', 'Po aber normální slovosled (podmět, sloveso).'],
    ['Am Montag ___ der Kurs.', 'beginnt', ['der Kurs beginnt', 'beginnen'], 'V pondělí začíná kurz.', 'Am Montag = 1. místo.']],
  drills: [['#order', '🔀 Slovosled'], ['#build', '🧩 Skládání vět']]
},
{
  id: 'zapor', lv: 'A1', icon: '🚫', title: 'Zápor: nicht a kein', desc: 'Kdy říct nicht a kdy kein/keine.',
  html: `
  <p>Čeština má jen „ne-“. Němčina má dva způsoby záporu:</p>
  <table><tr><th>Zápor</th><th>Kdy</th><th>Příklad</th></tr>
  <tr><td><b>kein / keine</b></td><td>před podstatným jménem s <b>neurčitým členem</b> nebo bez členu</td><td>{Ich habe ein Auto. → Ich habe kein Auto.}<br>{Ich trinke Kaffee. → Ich trinke keinen Kaffee.}</td></tr>
  <tr><td><b>nicht</b></td><td>všechno ostatní: sloveso, přídavné jméno, příslovce, podstatné jméno s určitým členem, jméno</td><td>{Ich komme nicht.} · {Das ist nicht teuer.} · {Das ist nicht der Bus nach Graz.}</td></tr></table>
  <h4>kein se skloňuje jako ein</h4>
  <table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné</th></tr>
  <tr><td>1. pád</td><td>{kein Hund}</td><td>{keine Katze}</td><td>{kein Auto}</td><td>{keine Kinder}</td></tr>
  <tr><td>4. pád</td><td>{keinen Hund}</td><td>{keine Katze}</td><td>{kein Auto}</td><td>{keine Kinder}</td></tr>
  <tr><td>3. pád</td><td>{keinem Hund}</td><td>{keiner Katze}</td><td>{keinem Auto}</td><td>{keinen Kindern}</td></tr></table>
  <h4>Kam s nicht?</h4>
  <ul><li>Neguješ celou větu → <b>nicht na konec</b> (ale před druhou část slovesa): {Ich kenne ihn nicht.} · {Ich habe ihn nicht gesehen.}</li>
  <li>Před přídavné jméno, místo a předložku: {Das Essen ist nicht gut.} · {Er wohnt nicht in Wien.}</li>
  <li>Před slovo, které chceš zvlášť popřít: {Nicht ich, sondern mein Bruder hat angerufen.}</li></ul>
  <h4>Dvojitý zápor neexistuje</h4>
  <p>Čeština říká „nikdo nic nemá“. Němčina má v jedné větě <b>jen jeden zápor</b>: {Niemand hat etwas gesagt.} – Nikdo nic neřekl. {Ich habe nichts gegessen.} – Nic jsem nejedla.</p>
  <table><tr><th>Kladně</th><th>Záporně</th></tr>
  <tr><td>{etwas} (něco)</td><td>{nichts} (nic)</td></tr><tr><td>{jemand} (někdo)</td><td>{niemand} (nikdo)</td></tr>
  <tr><td>{immer} (vždy)</td><td>{nie} (nikdy)</td></tr><tr><td>{schon} (už)</td><td>{noch nicht} (ještě ne)</td></tr>
  <tr><td>{noch} (ještě)</td><td>{nicht mehr} (už ne)</td></tr><tr><td>{irgendwo} (někde)</td><td>{nirgends} (nikde)</td></tr></table>
  <h4>doch</h4>
  <p>Na zápornou otázku se kladně odpovídá <b>doch</b>: {Kommst du nicht? – Doch!} (Nepřijdeš? – Ale ano, přijdu!)</p>`,
  ex: [['Ich habe keine Zeit.', 'Nemám čas.'], ['Er trinkt keinen Alkohol.', 'Nepije alkohol.'], ['Das ist nicht mein Handy.', 'To není můj mobil.'],
    ['Ich verstehe das nicht.', 'Tomu nerozumím.'], ['Wir haben keine Kinder.', 'Nemáme děti.'], ['Ich habe nichts gehört.', 'Nic jsem neslyšela.'],
    ['Sie ist noch nicht da.', 'Ještě tu není.'], ['Hast du keinen Hunger? – Doch!', 'Nemáš hlad? – Ale mám!']],
  mistakes: [['Ich habe nicht Zeit.', 'Ich habe keine Zeit.', 'Podstatné jméno bez členu → kein.'], ['Ich habe nicht nichts gemacht.', 'Ich habe nichts gemacht.', 'Jen jeden zápor ve větě.'],
    ['Ich nicht verstehe.', 'Ich verstehe nicht.', 'nicht stojí za slovesem.'], ['Kommst du nicht? – Ja!', 'Doch!', 'Kladná odpověď na zápornou otázku = doch.']],
  quiz: [['Ich habe ___ Auto.', 'kein', ['nicht', 'keinen'], 'Nemám auto.', 'das Auto, 4. pád → kein.'],
    ['Ich trinke ___ Kaffee.', 'keinen', ['nicht', 'kein'], 'Nepiju kávu.', 'der Kaffee, 4. pád → keinen.'],
    ['Das Essen ist ___ gut.', 'nicht', ['kein', 'keine'], 'To jídlo není dobré.', 'Přídavné jméno → nicht.'],
    ['Ich komme heute ___.', 'nicht', ['kein', 'nichts'], 'Dnes nepřijdu.', 'Zápor slovesa → nicht.'],
    ['Ich habe ___ gegessen.', 'nichts', ['nicht', 'kein'], 'Nic jsem nejedla.', 'nichts = nic.'],
    ['Hast du keine Zeit? – ___, ich habe Zeit.', 'Doch', ['Ja', 'Nein'], 'Ale mám.', 'Kladná odpověď na zápor = doch.'],
    ['Er wohnt ___ in Berlin.', 'nicht mehr', ['kein mehr', 'nichts mehr'], 'Už nebydlí v Berlíně.', 'už ne = nicht mehr.'],
    ['Wir haben ___ Kinder.', 'keine', ['kein', 'nicht'], 'Nemáme děti.', 'Množné číslo → keine.']],
  drills: [['#gap', '✍️ Doplňování']]
},
{
  id: 'otazky', lv: 'A1', icon: '❓', title: 'Otázky a W-slova', desc: 'Wer, was, wo, wohin, woher, wann, warum, wie…',
  html: `
  <p>Otázky se tvoří dvěma způsoby:</p>
  <ul><li><b>Zjišťovací otázka</b> (odpověď ano/ne): sloveso jde na 1. místo. {Wohnst du in Wien?} – {Ja.} / {Nein.}</li>
  <li><b>Doplňovací otázka</b>: tázací slovo (W-Wort) na 1. místě, sloveso na 2. {Wo wohnst du?}</li></ul>
  <h4>Tázací slova</h4>
  <table><tr><th>Německy</th><th>Česky</th><th>Příklad</th></tr>
  <tr><td>wer?</td><td>kdo?</td><td>{Wer ist das?}</td></tr>
  <tr><td>wen? / wem?</td><td>koho? / komu?</td><td>{Wen besuchst du?} · {Wem gehört das?}</td></tr>
  <tr><td>was?</td><td>co?</td><td>{Was machst du?}</td></tr>
  <tr><td>wo?</td><td>kde?</td><td>{Wo ist der Bahnhof?}</td></tr>
  <tr><td>wohin?</td><td>kam?</td><td>{Wohin fährst du?}</td></tr>
  <tr><td>woher?</td><td>odkud?</td><td>{Woher kommst du?}</td></tr>
  <tr><td>wann?</td><td>kdy?</td><td>{Wann beginnt der Kurs?}</td></tr>
  <tr><td>wie?</td><td>jak?</td><td>{Wie heißt du?}</td></tr>
  <tr><td>wie viel? / wie viele?</td><td>kolik?</td><td>{Wie viel kostet das?} · {Wie viele Kinder hast du?}</td></tr>
  <tr><td>wie lange?</td><td>jak dlouho?</td><td>{Wie lange bleibst du?}</td></tr>
  <tr><td>warum?</td><td>proč?</td><td>{Warum lernst du Deutsch?}</td></tr>
  <tr><td>welcher / welche / welches?</td><td>který?</td><td>{Welcher Bus fährt zum Zentrum?}</td></tr>
  <tr><td>was für ein?</td><td>jaký?</td><td>{Was für ein Auto hast du?}</td></tr></table>
  <h4>Wo, wohin, woher</h4>
  <p>Čeština to rozlišuje taky: <b>kde</b> (wo), <b>kam</b> (wohin), <b>odkud</b> (woher). Po wo následuje 3. pád, po wohin 4. pád – víc v kapitole Předložky se 3. i 4. pádem. Hovorově se často rozdělí: {Wo kommst du her?} · {Wo fährst du hin?}</p>
  <h4>Odpověď ja, nein, doch</h4>
  <p>{Bist du müde? – Ja. / Nein.} Na zápornou otázku kladně: {Bist du nicht müde? – Doch!}</p>
  <h4>Zdvořilá otázka</h4>
  <p>Zdvořile se ptáš s <b>können</b> nebo <b>würden</b> a s vykáním: {Können Sie mir bitte helfen?} · {Könnten Sie das bitte wiederholen?}</p>`,
  ex: [['Wie heißt du?', 'Jak se jmenuješ?'], ['Woher kommen Sie?', 'Odkud jste?'], ['Wohin fährst du im Sommer?', 'Kam jedeš v létě?'],
    ['Wie viel kostet das?', 'Kolik to stojí?'], ['Warum lernst du Deutsch?', 'Proč se učíš německy?'], ['Welche Farbe magst du?', 'Kterou barvu máš ráda?'],
    ['Hast du Geschwister?', 'Máš sourozence?'], ['Können Sie mir bitte helfen?', 'Můžete mi prosím pomoct?']],
  mistakes: [['Wo du wohnst?', 'Wo wohnst du?', 'Po tázacím slově hned sloveso.'], ['Wo fährst du? (kam)', 'Wohin fährst du?', 'Kam = wohin.'],
    ['Wer ist das Auto?', 'Wem gehört das Auto?', 'Komu patří = wem gehört.'], ['Wie viel Kinder?', 'Wie viele Kinder?', 'U počitatelných v množném čísle wie viele.']],
  quiz: [['___ kommst du? – Aus Prag.', 'Woher', ['Wo', 'Wohin'], 'Odkud jsi?', 'odkud = woher.'],
    ['___ fährst du? – Nach Wien.', 'Wohin', ['Wo', 'Woher'], 'Kam jedeš?', 'kam = wohin.'],
    ['___ wohnst du? – In Graz.', 'Wo', ['Wohin', 'Woher'], 'Kde bydlíš?', 'kde = wo.'],
    ['___ beginnt der Film? – Um acht.', 'Wann', ['Wie', 'Wo'], 'Kdy začíná film?', 'kdy = wann.'],
    ['___ ist das? – Das ist mein Bruder.', 'Wer', ['Was', 'Wen'], 'Kdo je to?', 'kdo = wer.'],
    ['___ Geschwister hast du?', 'Wie viele', ['Wie viel', 'Was'], 'Kolik máš sourozenců?', 'Počitatelné → wie viele.'],
    ['Wohnst du in Berlin? – ___, in Hamburg.', 'Nein', ['Doch', 'Ja'], 'Ne, v Hamburku.', 'Prostý zápor.'],
    ['___ Bus fährt zum Bahnhof?', 'Welcher', ['Welche', 'Welches'], 'Který autobus jede na nádraží?', 'der Bus → welcher.']],
  drills: [['#order', '🔀 Slovosled']]
},
{
  id: 'akkusativ', lv: 'A1', icon: '🎯', title: '4. pád (Akkusativ)', desc: 'Koho, co? den, einen, keinen – mění se jen mužský rod.',
  html: `
  <p>Čeština má 7 pádů, němčina jen <b>4</b>. A dobrá zpráva: pády se v němčině neprojevují hlavně na koncovce slova, ale na <b>členu</b>. 4. pád (Akkusativ) odpovídá českému 4. pádu: <b>koho? co?</b></p>
  <table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné</th></tr>
  <tr><td>1. pád (kdo, co)</td><td>{der / ein Hund}</td><td>{die / eine Katze}</td><td>{das / ein Pferd}</td><td>{die / – Kinder}</td></tr>
  <tr><td>4. pád (koho, co)</td><td><b>{den / einen Hund}</b></td><td>{die / eine Katze}</td><td>{das / ein Pferd}</td><td>{die / – Kinder}</td></tr></table>
  <p>💡 <b>Mění se jen mužský rod!</b> der → den, ein → einen, kein → keinen, mein → meinen. Ženský, střední rod a množné číslo zůstávají stejné jako v 1. pádě.</p>
  <h4>Kdy 4. pád</h4>
  <ul><li><b>Předmět</b> většiny sloves: {Ich sehe den Mann.} · {Ich kaufe einen Tisch.} · {Ich brauche einen Stift.}</li>
  <li>Po <b>es gibt</b> (je, existuje): {Es gibt einen Park.}</li>
  <li>Po <b>haben</b>: {Ich habe einen Bruder.}</li>
  <li>Po předložkách <b>für, um, durch, gegen, ohne, bis, entlang</b> (víc v kapitole Předložky).</li>
  <li>Časové údaje bez předložky: {jeden Tag}, {nächsten Monat}, {letzten Sommer}.</li></ul>
  <h4>Zájmena ve 4. pádě</h4>
  <table><tr><th>1. pád</th><th>ich</th><th>du</th><th>er</th><th>sie</th><th>es</th><th>wir</th><th>ihr</th><th>sie / Sie</th></tr>
  <tr><td>4. pád</td><td>{mich}</td><td>{dich}</td><td>{ihn}</td><td>{sie}</td><td>{es}</td><td>{uns}</td><td>{euch}</td><td>{sie / Sie}</td></tr></table>
  <p>{Ich liebe dich.} · {Kennst du ihn?} · {Ich rufe dich an.}</p>
  <h4>Pozor na rozdíly od češtiny</h4>
  <p>Některá slovesa mají v němčině jiný pád než v češtině: {Ich frage den Lehrer.} (zeptám se <i>učitele</i> – v češtině 2. pád), {Ich rufe dich an.} (zavolám <i>ti</i> – v češtině 3. pád). Naopak {Ich helfe dir} je 3. pád (pomůžu ti).</p>
  <h4>n-deklinace</h4>
  <p>Několik mužských slov dostává ve 4. pádě koncovku <b>-n/-en</b>: {der Junge → den Jungen}, {der Kollege → den Kollegen}, {der Mensch → den Menschen}, {der Student → den Studenten}. Víc na B1.</p>`,
  ex: [['Ich habe einen Bruder und eine Schwester.', 'Mám bratra a sestru.'], ['Siehst du den Mann dort?', 'Vidíš tamtoho muže?'],
    ['Ich brauche einen neuen Laptop.', 'Potřebuju nový notebook.'], ['Es gibt hier keinen Supermarkt.', 'Není tu žádný supermarket.'],
    ['Das Geschenk ist für meinen Vater.', 'Ten dárek je pro mého tátu.'], ['Ich liebe dich.', 'Miluju tě.'],
    ['Kennst du ihn?', 'Znáš ho?'], ['Ich frage den Kollegen.', 'Zeptám se kolegy.']],
  mistakes: [['Ich habe ein Bruder.', 'Ich habe einen Bruder.', 'Mužský rod ve 4. pádě: einen.'], ['Ich sehe der Mann.', 'Ich sehe den Mann.', 'der → den.'],
    ['Ich habe einen Katze.', 'Ich habe eine Katze.', 'Ženský rod se nemění.'], ['Ich liebe dir.', 'Ich liebe dich.', 'lieben + 4. pád: dich.']],
  quiz: [['Ich kaufe ___ Tisch.', 'einen', ['ein', 'einem'], 'Kupuju stůl.', 'der Tisch → einen.'],
    ['Ich sehe ___ Frau.', 'die', ['den', 'der'], 'Vidím tu ženu.', 'Ženský rod se nemění.'],
    ['Wir haben ___ Hund.', 'keinen', ['kein', 'keine'], 'Nemáme psa.', 'der Hund → keinen.'],
    ['Es gibt ___ Park in der Nähe.', 'einen', ['ein', 'eine'], 'Poblíž je park.', 'es gibt + 4. pád.'],
    ['Kennst du ___? (on)', 'ihn', ['er', 'ihm'], 'Znáš ho?', 'er → ihn.'],
    ['Ich besuche ___ Großvater.', 'meinen', ['mein', 'meinem'], 'Navštívím dědu.', 'mein → meinen.'],
    ['Ich trinke ___ Tee.', 'den', ['der', 'dem'], 'Piju ten čaj.', 'der Tee → den.'],
    ['Das ist für ___. (ty)', 'dich', ['dir', 'du'], 'To je pro tebe.', 'für + 4. pád.']],
  drills: [['#def', '🎯 Pády se členem'], ['#gram/pron', '👤 Zájmena']]
},
{
  id: 'modalni', lv: 'A1', icon: '🎚️', title: 'Způsobová slovesa', desc: 'können, müssen, wollen, dürfen, sollen, mögen, möchten.',
  html: `
  <p>Způsobová slovesa vyjadřují, jestli něco <b>můžeš, musíš, chceš</b>… Druhé sloveso jde v infinitivu <b>na konec věty</b>: {Ich kann gut schwimmen.}</p>
  <table><tr><th></th><th>können<br><small>umět, moci</small></th><th>müssen<br><small>muset</small></th><th>wollen<br><small>chtít</small></th><th>dürfen<br><small>smět</small></th><th>sollen<br><small>mít (povinnost)</small></th><th>möchten<br><small>chtěl bych</small></th></tr>
  <tr><td>ich</td><td>{kann}</td><td>{muss}</td><td>{will}</td><td>{darf}</td><td>{soll}</td><td>{möchte}</td></tr>
  <tr><td>du</td><td>{kannst}</td><td>{musst}</td><td>{willst}</td><td>{darfst}</td><td>{sollst}</td><td>{möchtest}</td></tr>
  <tr><td>er/sie/es</td><td>{kann}</td><td>{muss}</td><td>{will}</td><td>{darf}</td><td>{soll}</td><td>{möchte}</td></tr>
  <tr><td>wir</td><td>{können}</td><td>{müssen}</td><td>{wollen}</td><td>{dürfen}</td><td>{sollen}</td><td>{möchten}</td></tr>
  <tr><td>ihr</td><td>{könnt}</td><td>{müsst}</td><td>{wollt}</td><td>{dürft}</td><td>{sollt}</td><td>{möchtet}</td></tr>
  <tr><td>sie/Sie</td><td>{können}</td><td>{müssen}</td><td>{wollen}</td><td>{dürfen}</td><td>{sollen}</td><td>{möchten}</td></tr></table>
  <p>💡 <b>ich</b> a <b>er/sie/es</b> mají stejný tvar a bez koncovky -t: {ich kann}, {er kann} (ne „er kannt“).</p>
  <h4>Významové pasti</h4>
  <ul><li><b>nicht müssen</b> = nemuset: {Du musst nicht kommen.} – Nemusíš přijít. Zákaz je <b>nicht dürfen</b>: {Hier darfst du nicht rauchen.} – Tady nesmíš kouřit.</li>
  <li><b>wollen</b> je přímé „chci“; zdvořile se říká <b>möchte</b>: {Ich möchte einen Kaffee.}</li>
  <li><b>mögen</b> = mít rád (většinou s podstatným jménem): {Ich mag Schokolade.} {Ich mag dich.}</li>
  <li><b>sollen</b> = mít něco udělat (podle někoho jiného): {Der Arzt sagt, ich soll mehr schlafen.}</li>
  <li><b>können</b> = umět i moci: {Ich kann Deutsch.} (umím německy) · {Kannst du mir helfen?}</li></ul>
  <h4>Bez druhého slovesa</h4>
  <p>Když je jasné, o co jde, infinitiv se vynechá: {Ich muss nach Hause.} (gehen) · {Ich kann das nicht.} · {Ich will ein Eis!}</p>`,
  ex: [['Ich kann gut kochen.', 'Umím dobře vařit.'], ['Du musst heute nicht arbeiten.', 'Dnes nemusíš pracovat.'], ['Hier darf man nicht parken.', 'Tady se nesmí parkovat.'],
    ['Ich möchte ein Zimmer reservieren.', 'Chtěla bych si zarezervovat pokoj.'], ['Willst du mitkommen?', 'Chceš jít s námi?'], ['Was soll ich machen?', 'Co mám dělat?'],
    ['Ich mag keine Tomaten.', 'Nemám ráda rajčata.'], ['Kannst du das bitte wiederholen?', 'Můžeš to prosím zopakovat?']],
  mistakes: [['Ich kann schwimmen gut.', 'Ich kann gut schwimmen.', 'Infinitiv jde na konec.'], ['Er kannt', 'Er kann', 'er/sie/es bez koncovky.'],
    ['Du musst nicht rauchen hier. (zákaz)', 'Du darfst hier nicht rauchen.', 'Zákaz = nicht dürfen; nicht müssen = nemuset.'], ['Ich will einen Kaffee, bitte.', 'Ich möchte einen Kaffee, bitte.', '„will“ zní v obchodě hrubě.']],
  quiz: [['Ich ___ gut Deutsch sprechen.', 'kann', ['kannst', 'können'], 'Umím dobře německy.', 'ich kann.'],
    ['Er ___ heute lange arbeiten.', 'muss', ['musst', 'müsst'], 'Musí dnes dlouho pracovat.', 'er muss.'],
    ['Hier ___ man nicht rauchen.', 'darf', ['muss', 'kann'], 'Tady se nesmí kouřit.', 'Zákaz = nicht dürfen.'],
    ['Ich ___ bitte ein Glas Wasser.', 'möchte', ['will', 'mag'], 'Chtěla bych sklenici vody.', 'Zdvořile: möchte.'],
    ['Du ___ nicht kommen, wenn du keine Zeit hast.', 'musst', ['darfst', 'sollst'], 'Nemusíš přijít.', 'nemuset = nicht müssen.'],
    ['Wir ___ morgen ins Kino gehen.', 'wollen', ['will', 'wollt'], 'Zítra chceme jít do kina.', 'wir wollen.'],
    ['Ich ___ keinen Fisch.', 'mag', ['möchte', 'kann'], 'Nemám ráda ryby.', 'mít rád = mögen.'],
    ['___ du mir helfen?', 'Kannst', ['Kann', 'Könnt'], 'Můžeš mi pomoct?', 'du kannst.']],
  drills: [['#build', '🧩 Skládání vět'], ['#order', '🔀 Slovosled']]
},

/* ------------------------------------------------ A2 ------------------------------------------------ */
{
  id: 'pady', lv: 'A2', icon: '🧭', title: 'Čtyři pády – přehled', desc: 'Nominativ, Akkusativ, Dativ, Genitiv v jedné tabulce.',
  html: `
  <p>Němčina má <b>čtyři pády</b>. Jejich pořadí v učebnicích je jiné než české číslování – tady je převodník:</p>
  <table><tr><th>Německý pád</th><th>Otázka</th><th>Český pád</th><th>Hlavní použití</th></tr>
  <tr><td><b>Nominativ</b></td><td>wer? was?</td><td>1. pád</td><td>podmět</td></tr>
  <tr><td><b>Akkusativ</b></td><td>wen? was?</td><td>4. pád</td><td>přímý předmět; für, ohne, durch…</td></tr>
  <tr><td><b>Dativ</b></td><td>wem?</td><td>3. pád (často i 6. a 7.)</td><td>nepřímý předmět (komu); mit, bei, von, zu, aus…</td></tr>
  <tr><td><b>Genitiv</b></td><td>wessen?</td><td>2. pád</td><td>přivlastnění; wegen, trotz, während</td></tr></table>
  <h4>Velká tabulka členů</h4>
  <table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné</th></tr>
  <tr><td>Nominativ</td><td>{der} / {ein}</td><td>{die} / {eine}</td><td>{das} / {ein}</td><td>{die} / {keine}</td></tr>
  <tr><td>Akkusativ</td><td><b>{den}</b> / <b>{einen}</b></td><td>{die} / {eine}</td><td>{das} / {ein}</td><td>{die} / {keine}</td></tr>
  <tr><td>Dativ</td><td><b>{dem}</b> / <b>{einem}</b></td><td><b>{der}</b> / <b>{einer}</b></td><td><b>{dem}</b> / <b>{einem}</b></td><td><b>{den}</b> / <b>{keinen}</b> + -n</td></tr>
  <tr><td>Genitiv</td><td><b>{des}</b> / <b>{eines}</b> + -(e)s</td><td><b>{der}</b> / <b>{einer}</b></td><td><b>{des}</b> / <b>{eines}</b> + -(e)s</td><td><b>{der}</b> / <b>{keiner}</b></td></tr></table>
  <h4>Jak si to zapamatovat</h4>
  <ul><li><b>Akkusativ</b>: mění se jen mužský rod (der → den).</li>
  <li><b>Dativ</b>: koncovky <b>-m, -r, -m, -n</b> (dem, der, dem, den). V množném čísle dostane i podstatné jméno -n: {den Kindern}.</li>
  <li><b>Genitiv</b>: -s, -r, -s, -r (des, der, des, der); mužská a střední slova přidají -s nebo -es: {des Mannes}, {des Autos}.</li>
  <li>Stejně jako <b>ein</b> se skloňují <b>kein</b> a přivlastňovací zájmena <b>mein, dein, sein, ihr, unser, euer, Ihr</b>.</li></ul>
  <h4>Věta se všemi pády</h4>
  <p>{Der Vater (N) gibt dem Kind (D) den Ball (A) des Nachbarn (G).} – Otec dává dítěti sousedův míč.</p>
  <h4>Jak poznat, který pád použít</h4>
  <ol><li>Je to podmět? → Nominativ.</li><li>Stojí před tím předložka? → pád určuje předložka.</li>
  <li>Jinak rozhoduje sloveso: většina sloves 4. pád, některá 3. pád (helfen, danken, gefallen, gehören…).</li></ol>
  <p>💡 V hovorové řeči se Genitiv často nahrazuje Dativem s von: {das Auto von meinem Vater} místo {das Auto meines Vaters}.</p>`,
  ex: [['Der Mann kauft einen Hut.', 'Muž kupuje klobouk.'], ['Ich gebe dem Kind einen Apfel.', 'Dávám dítěti jablko.'], ['Wir fahren mit dem Zug.', 'Jedeme vlakem.'],
    ['Das ist das Auto meines Bruders.', 'To je auto mého bratra.'], ['Ich helfe der Frau.', 'Pomáhám té ženě.'], ['Sie spielt mit den Kindern.', 'Hraje si s dětmi.'],
    ['Wegen des Regens bleiben wir zu Hause.', 'Kvůli dešti zůstaneme doma.'], ['Die Tasche gehört meiner Mutter.', 'Ta taška patří mé mámě.']],
  mistakes: [['mit der Zug', 'mit dem Zug', 'mit + Dativ; der Zug → dem.'], ['Ich helfe die Frau.', 'Ich helfe der Frau.', 'helfen + Dativ.'],
    ['mit den Kinder', 'mit den Kindern', 'Dativ množného čísla + -n.'], ['das Auto des Vater', 'das Auto des Vaters', 'Genitiv mužského rodu + -s.']],
  quiz: [['Ich gebe ___ Mann das Buch.', 'dem', ['den', 'der'], 'Dávám tomu muži knihu.', 'Komu → Dativ: dem.'],
    ['Ich sehe ___ Mann.', 'den', ['dem', 'der'], 'Vidím toho muže.', 'Koho → Akkusativ: den.'],
    ['___ Mann ist mein Lehrer.', 'Der', ['Den', 'Dem'], 'Ten muž je můj učitel.', 'Podmět → Nominativ.'],
    ['Das ist das Haus ___ Familie.', 'der', ['die', 'den'], 'To je dům té rodiny.', 'Genitiv ženského rodu: der.'],
    ['Ich wohne bei ___ Tante.', 'meiner', ['meine', 'meinem'], 'Bydlím u tety.', 'bei + Dativ, ženský rod: meiner.'],
    ['Wir danken ___ Gästen.', 'den', ['die', 'der'], 'Děkujeme hostům.', 'danken + Dativ, množné: den + -n.'],
    ['Er fährt mit ___ Auto.', 'seinem', ['sein', 'seinen'], 'Jede svým autem.', 'mit + Dativ, střední: seinem.'],
    ['Kolik pádů má němčina?', '4', ['7', '3'], 'Pády', 'Nominativ, Akkusativ, Dativ, Genitiv.']],
  drills: [['#def', '🎯 Pády se členem'], ['#gram/prep', '📍 Předložky a pády']]
},
{
  id: 'dativ', lv: 'A2', icon: '🎁', title: '3. pád (Dativ)', desc: 'Komu? dem, der, dem, den + slovesa a zájmena ve 3. pádě.',
  html: `
  <p>Dativ odpovídá českému <b>3. pádu (komu, čemu)</b>, ale používá se i po mnoha předložkách, kde čeština má 6. nebo 7. pád: {mit dem Zug} (vlakem), {in der Stadt} (ve městě).</p>
  <table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné</th></tr>
  <tr><td>určitý</td><td>{dem Mann}</td><td>{der Frau}</td><td>{dem Kind}</td><td>{den Kindern}</td></tr>
  <tr><td>neurčitý</td><td>{einem Mann}</td><td>{einer Frau}</td><td>{einem Kind}</td><td>{– Kindern}</td></tr>
  <tr><td>přivlastňovací</td><td>{meinem Vater}</td><td>{meiner Mutter}</td><td>{meinem Kind}</td><td>{meinen Eltern}</td></tr></table>
  <h4>Osobní zájmena ve 3. pádě</h4>
  <table><tr><th>1. pád</th><th>ich</th><th>du</th><th>er</th><th>sie</th><th>es</th><th>wir</th><th>ihr</th><th>sie / Sie</th></tr>
  <tr><td>3. pád</td><td>{mir}</td><td>{dir}</td><td>{ihm}</td><td>{ihr}</td><td>{ihm}</td><td>{uns}</td><td>{euch}</td><td>{ihnen / Ihnen}</td></tr></table>
  <h4>Slovesa se 3. pádem</h4>
  <p>Některá slovesa mají <b>jen</b> předmět ve 3. pádě. Uč se je nazpaměť:</p>
  <table><tr><th>Sloveso</th><th>Příklad</th><th>Pozor</th></tr>
  <tr><td>{helfen} – pomáhat</td><td>{Ich helfe dir.}</td><td>jako v češtině</td></tr>
  <tr><td>{danken} – děkovat</td><td>{Ich danke Ihnen.}</td><td></td></tr>
  <tr><td>{gefallen} – líbit se</td><td>{Das Kleid gefällt mir.}</td><td>doslova „šaty se mi líbí“</td></tr>
  <tr><td>{gehören} – patřit</td><td>{Das Buch gehört mir.}</td><td></td></tr>
  <tr><td>{schmecken} – chutnat</td><td>{Schmeckt es dir?}</td><td></td></tr>
  <tr><td>{passen} – hodit se, padnout</td><td>{Die Hose passt mir nicht.}</td><td></td></tr>
  <tr><td>{gratulieren} – blahopřát</td><td>{Ich gratuliere dir!}</td><td></td></tr>
  <tr><td>{antworten} – odpovídat</td><td>{Er antwortet mir nicht.}</td><td></td></tr>
  <tr><td>{folgen} – následovat</td><td>{Folgen Sie mir!}</td><td></td></tr></table>
  <h4>Komu + co: dva předměty</h4>
  <p>Slovesa jako {geben}, {schenken}, {zeigen}, {erklären}, {bringen} mají osobu ve 3. pádě a věc ve 4. pádě: {Ich schenke meiner Mutter (D) Blumen (A).}</p>
  <ul><li>Dvě podstatná jména: nejdřív Dativ, pak Akkusativ: {Ich gebe dem Kind den Ball.}</li>
  <li>Zájmeno ve 4. pádě jde dopředu: {Ich gebe ihn dem Kind.} · {Ich gebe ihn ihm.}</li></ul>
  <h4>Ustálené vazby</h4>
  <p>{Wie geht es dir?} (Jak se máš?) · {Mir ist kalt / warm / schlecht.} · {Es tut mir leid.} (Mrzí mě to.) · {Das ist mir egal.} (Je mi to jedno.)</p>`,
  ex: [['Wie geht es Ihnen?', 'Jak se máte?'], ['Das Kleid gefällt mir sehr.', 'Ty šaty se mi moc líbí.'], ['Kannst du mir helfen?', 'Můžeš mi pomoct?'],
    ['Ich schenke meiner Schwester ein Buch.', 'Daruju sestře knihu.'], ['Gehört das Handy dir?', 'Patří ten mobil tobě?'], ['Die Suppe schmeckt mir nicht.', 'Ta polévka mi nechutná.'],
    ['Ich zeige dir die Stadt.', 'Ukážu ti město.'], ['Es tut mir leid.', 'Mrzí mě to.']],
  mistakes: [['Ich helfe dich.', 'Ich helfe dir.', 'helfen + Dativ.'], ['Ich gefalle das Kleid.', 'Das Kleid gefällt mir.', 'Podmětem je věc, osoba ve 3. pádě.'],
    ['Ich danke dich.', 'Ich danke dir.', 'danken + Dativ.'], ['Ich gebe die Frau das Buch.', 'Ich gebe der Frau das Buch.', 'Komu → der Frau.']],
  quiz: [['Kannst du ___ helfen? (já)', 'mir', ['mich', 'ich'], 'Můžeš mi pomoct?', 'helfen + Dativ: mir.'],
    ['Der Film gefällt ___. (on)', 'ihm', ['ihn', 'er'], 'Film se mu líbí.', 'gefallen + Dativ: ihm.'],
    ['Ich danke ___ Lehrerin.', 'der', ['die', 'den'], 'Děkuju paní učitelce.', 'Dativ ženský: der.'],
    ['Wem gehört das Auto? – Es gehört ___ Vater.', 'meinem', ['meinen', 'mein'], 'Patří mému tátovi.', 'Dativ mužský: meinem.'],
    ['Ich schenke ___ Kindern Schokolade.', 'den', ['die', 'dem'], 'Daruju dětem čokoládu.', 'Dativ množné: den + -n.'],
    ['Wie geht es ___? (vy – vykání)', 'Ihnen', ['Sie', 'Ihr'], 'Jak se máte?', 'Sie → Ihnen.'],
    ['Es tut ___ leid. (já)', 'mir', ['mich', 'ich'], 'Mrzí mě to.', 'Es tut mir leid.'],
    ['Ich gebe ___ das Buch. (ona)', 'ihr', ['sie', 'ihm'], 'Dám jí tu knihu.', 'sie → ihr.']],
  drills: [['#def', '🎯 Pády se členem'], ['#gram/pron', '👤 Zájmena']]
},
{
  id: 'predlozky', lv: 'A2', icon: '📍', title: 'Předložky se 3. a se 4. pádem', desc: 'mit, bei, nach… + Dativ; für, ohne, durch… + Akkusativ.',
  html: `
  <p>Každá předložka „vyžaduje“ určitý pád. Některé jen 4. pád, jiné jen 3. pád. To se musíš naučit – nejlépe jako básničku.</p>
  <h4>Vždy se 4. pádem (Akkusativ)</h4>
  <p><b>durch, für, gegen, ohne, um, bis, entlang</b> – zapamatuj si „DOGFU(B)“.</p>
  <table><tr><th>Předložka</th><th>Česky</th><th>Příklad</th></tr>
  <tr><td>{für}</td><td>pro</td><td>{Das ist für dich.}</td></tr>
  <tr><td>{ohne}</td><td>bez</td><td>{Kaffee ohne Zucker}</td></tr>
  <tr><td>{durch}</td><td>skrz, přes</td><td>{durch den Park}</td></tr>
  <tr><td>{gegen}</td><td>proti; kolem (času)</td><td>{gegen den Wind} · {gegen acht Uhr}</td></tr>
  <tr><td>{um}</td><td>kolem; v (hodin)</td><td>{um den Tisch} · {um acht Uhr}</td></tr>
  <tr><td>{bis}</td><td>do</td><td>{bis Montag}</td></tr></table>
  <h4>Vždy se 3. pádem (Dativ)</h4>
  <p><b>aus, bei, mit, nach, seit, von, zu, gegenüber</b> – zapamatuj si rytmicky „aus-bei-mit-nach-seit-von-zu“.</p>
  <table><tr><th>Předložka</th><th>Česky</th><th>Příklad</th></tr>
  <tr><td>{aus}</td><td>z (odkud, z čeho)</td><td>{Ich komme aus Tschechien.} · {aus dem Haus}</td></tr>
  <tr><td>{bei}</td><td>u, při</td><td>{bei meinen Eltern} · {beim Arzt}</td></tr>
  <tr><td>{mit}</td><td>s; (čím) – dopravní prostředek</td><td>{mit meiner Freundin} · {mit dem Bus}</td></tr>
  <tr><td>{nach}</td><td>do (města, země bez členu); po</td><td>{nach Berlin} · {nach dem Essen}</td></tr>
  <tr><td>{seit}</td><td>od (doby, která trvá)</td><td>{seit einem Jahr}</td></tr>
  <tr><td>{von}</td><td>od, z</td><td>{von meiner Mutter} · {vom Bahnhof}</td></tr>
  <tr><td>{zu}</td><td>k, do (k osobě, na místo)</td><td>{zum Arzt} · {zur Schule}</td></tr></table>
  <h4>Stažené tvary</h4>
  <p>Předložka + člen se často slučují: {zu dem → zum}, {zu der → zur}, {bei dem → beim}, {von dem → vom}, {in dem → im}, {in das → ins}, {an dem → am}, {an das → ans}.</p>
  <h4>Kam? – nach, zu, in</h4>
  <table><tr><th>Kam?</th><th>Předložka</th><th>Příklad</th></tr>
  <tr><td>město, země bez členu</td><td>{nach}</td><td>{nach Wien}, {nach Österreich}</td></tr>
  <tr><td>země se členem</td><td>{in} + 4. pád</td><td>{in die Schweiz}, {in die Türkei}</td></tr>
  <tr><td>osoba, instituce, obchod</td><td>{zu}</td><td>{zum Arzt}, {zur Post}, {zu Oma}</td></tr>
  <tr><td>domů</td><td>{nach Hause}</td><td>ale doma = {zu Hause}</td></tr></table>
  <h4>seit = česky „už … “</h4>
  <p>Na otázku „jak dlouho?“ s trváním do současnosti němčina používá přítomný čas: {Ich lerne seit zwei Jahren Deutsch.} – Učím se německy (už) dva roky.</p>`,
  ex: [['Ich fahre mit dem Fahrrad zur Arbeit.', 'Jezdím do práce na kole.'], ['Das Geschenk ist für meinen Vater.', 'Ten dárek je pro mého tátu.'], ['Ich wohne seit drei Jahren in Wien.', 'Ve Vídni bydlím tři roky.'],
    ['Nach dem Essen gehen wir spazieren.', 'Po jídle jdeme na procházku.'], ['Ich komme gerade vom Arzt.', 'Jdu zrovna od lékaře.'], ['Wir gehen durch den Wald.', 'Jdeme lesem.'],
    ['Ich trinke Tee ohne Zucker.', 'Piju čaj bez cukru.'], ['Am Wochenende fahre ich zu meinen Eltern.', 'O víkendu jedu k rodičům.']],
  mistakes: [['mit der Bus', 'mit dem Bus', 'mit + Dativ.'], ['für dir', 'für dich', 'für + Akkusativ.'],
    ['Ich fahre zu Berlin.', 'Ich fahre nach Berlin.', 'Města → nach.'], ['Ich lerne Deutsch seit zwei Jahre.', 'seit zwei Jahren', 'seit + Dativ (+ -n v množném).']],
  quiz: [['Ich fahre ___ dem Zug.', 'mit', ['für', 'ohne'], 'Jedu vlakem.', 'Dopravní prostředek: mit + Dativ.'],
    ['Das ist ___ meine Mutter.', 'für', ['mit', 'zu'], 'To je pro mámu.', 'für + Akkusativ.'],
    ['Ich fliege ___ London.', 'nach', ['zu', 'in'], 'Letím do Londýna.', 'Města: nach.'],
    ['Ich gehe ___ Arzt.', 'zum', ['zur', 'nach'], 'Jdu k lékaři.', 'zu + dem = zum.'],
    ['Ich wohne ___ meinen Eltern.', 'bei', ['mit', 'zu'], 'Bydlím u rodičů.', 'bei = u.'],
    ['Wir gehen ___ den Park.', 'durch', ['mit', 'aus'], 'Jdeme parkem.', 'durch + Akkusativ.'],
    ['Er kommt ___ Österreich.', 'aus', ['von', 'nach'], 'Je z Rakouska.', 'Odkud (země): aus.'],
    ['Ich lerne ___ einem Jahr Deutsch.', 'seit', ['vor', 'für'], 'Učím se německy rok.', 'Trvání do současnosti: seit.']],
  drills: [['#gram/prep', '📍 Předložky a pády']]
},
{
  id: 'predlozky-dvoji', lv: 'A2', icon: '↕️', title: 'Předložky se 3. i 4. pádem', desc: 'in, an, auf, unter… Kde? = Dativ, Kam? = Akkusativ.',
  html: `
  <p>Devět předložek se pojí s <b>oběma pády</b> – podle toho, jestli jde o <b>místo</b> (kde?) nebo <b>směr</b> (kam?). Říká se jim Wechselpräpositionen.</p>
  <p><b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b></p>
  <table><tr><th>Otázka</th><th>Pád</th><th>Sloveso (typicky)</th><th>Příklad</th></tr>
  <tr><td><b>Wo?</b> kde?</td><td>Dativ (3.)</td><td>sein, liegen, stehen, hängen, sitzen, wohnen</td><td>{Das Buch liegt auf dem Tisch.}</td></tr>
  <tr><td><b>Wohin?</b> kam?</td><td>Akkusativ (4.)</td><td>legen, stellen, hängen, setzen, gehen, fahren</td><td>{Ich lege das Buch auf den Tisch.}</td></tr></table>
  <p>💡 Čeština to dělá úplně stejně! „Kniha leží na stol<b>e</b>“ (6. pád) × „Položím knihu na stůl“ (4. pád). „Jsem v kin<b>ě</b>“ × „Jdu do kina“. Když si nevíš rady, zeptej se česky.</p>
  <h4>Přehled předložek</h4>
  <table><tr><th>Předložka</th><th>Česky</th><th>Wo? (Dativ)</th><th>Wohin? (Akkusativ)</th></tr>
  <tr><td>{in}</td><td>v / do</td><td>{im Kino}</td><td>{ins Kino}</td></tr>
  <tr><td>{an}</td><td>u, na (svislé), u vody</td><td>{an der Wand}, {am Meer}</td><td>{an die Wand}, {ans Meer}</td></tr>
  <tr><td>{auf}</td><td>na (vodorovné)</td><td>{auf dem Tisch}</td><td>{auf den Tisch}</td></tr>
  <tr><td>{über}</td><td>nad, přes</td><td>{über dem Sofa}</td><td>{über die Straße}</td></tr>
  <tr><td>{unter}</td><td>pod</td><td>{unter dem Bett}</td><td>{unter das Bett}</td></tr>
  <tr><td>{vor}</td><td>před</td><td>{vor dem Haus}</td><td>{vor das Haus}</td></tr>
  <tr><td>{hinter}</td><td>za</td><td>{hinter der Tür}</td><td>{hinter die Tür}</td></tr>
  <tr><td>{neben}</td><td>vedle</td><td>{neben mir}</td><td>{neben mich}</td></tr>
  <tr><td>{zwischen}</td><td>mezi</td><td>{zwischen den Häusern}</td><td>{zwischen die Häuser}</td></tr></table>
  <h4>Dvojice sloves: kde × kam</h4>
  <table><tr><th>Wo? (stav, silné sloveso)</th><th>Wohin? (děj, slabé sloveso)</th></tr>
  <tr><td>{liegen} – ležet</td><td>{legen} – položit</td></tr>
  <tr><td>{stehen} – stát</td><td>{stellen} – postavit</td></tr>
  <tr><td>{sitzen} – sedět</td><td>{setzen} – posadit</td></tr>
  <tr><td>{hängen} (hing) – viset</td><td>{hängen} (hängte) – pověsit</td></tr></table>
  <h4>an × auf × in</h4>
  <ul><li><b>auf</b> – na vodorovné ploše: {auf dem Tisch}, {auf dem Boden}; taky {auf der Post}, {auf dem Markt}.</li>
  <li><b>an</b> – na svislé ploše nebo u okraje: {an der Wand}, {am Fenster}, {am See}, {am Meer}.</li>
  <li><b>in</b> – uvnitř: {im Schrank}, {in der Stadt}, {im Büro}.</li></ul>
  <h4>Čas</h4>
  <p>V časových údajích se tyto předložky pojí s Dativem: {am Montag}, {im Juli}, {vor einer Woche} (před týdnem), {in zwei Tagen} (za dva dny).</p>`,
  ex: [['Die Katze schläft auf dem Sofa.', 'Kočka spí na gauči.'], ['Ich setze mich auf das Sofa.', 'Sednu si na gauč.'], ['Wir sind im Kino.', 'Jsme v kině.'],
    ['Gehen wir heute ins Kino?', 'Půjdeme dnes do kina?'], ['Das Bild hängt an der Wand.', 'Obraz visí na zdi.'], ['Ich hänge das Bild an die Wand.', 'Pověsím obraz na zeď.'],
    ['Stell die Milch in den Kühlschrank!', 'Dej mléko do lednice!'], ['Im Sommer fahren wir ans Meer.', 'V létě jedeme k moři.']],
  mistakes: [['Ich gehe in dem Kino.', 'Ich gehe ins Kino.', 'Kam → Akkusativ: in das = ins.'], ['Das Buch liegt auf den Tisch.', 'Das Buch liegt auf dem Tisch.', 'Kde → Dativ.'],
    ['Ich lege das Buch auf dem Tisch.', 'Ich lege das Buch auf den Tisch.', 'legen = kam → Akkusativ.'], ['Ich bin auf dem Meer (u moře)', 'Ich bin am Meer.', 'U vody = an.']],
  quiz: [['Das Handy liegt auf ___ Tisch.', 'dem', ['den', 'der'], 'Mobil leží na stole.', 'Kde → Dativ.'],
    ['Ich lege das Handy auf ___ Tisch.', 'den', ['dem', 'des'], 'Položím mobil na stůl.', 'Kam → Akkusativ.'],
    ['Wir gehen heute ___ Theater.', 'ins', ['im', 'in'], 'Dnes jdeme do divadla.', 'Kam: in das = ins.'],
    ['Die Kinder spielen ___ Garten.', 'im', ['ins', 'in den'], 'Děti si hrají na zahradě.', 'Kde: in dem = im.'],
    ['Das Bild hängt ___ der Wand.', 'an', ['auf', 'in'], 'Obraz visí na zdi.', 'Svislá plocha: an.'],
    ['Ich ___ die Flasche auf den Tisch.', 'stelle', ['stehe', 'liege'], 'Postavím láhev na stůl.', 'Děj (kam) = stellen.'],
    ['Der Hund schläft unter ___ Bett.', 'dem', ['das', 'den'], 'Pes spí pod postelí.', 'Kde → Dativ.'],
    ['Wir fahren im Sommer ___ Meer.', 'ans', ['am', 'auf das'], 'V létě jedeme k moři.', 'Kam, u vody: an das = ans.']],
  drills: [['#gram/prep', '📍 Předložky a pády']]
},
{
  id: 'odlucitelna', lv: 'A2', icon: '✂️', title: 'Odlučitelná slovesa', desc: 'aufstehen → ich stehe auf. Kdy se předpona odtrhne.',
  html: `
  <p>Mnoho německých sloves má předponu, která se ve větě <b>odtrhne a jde na konec</b>: {aufstehen} (vstávat) → {Ich stehe um sieben Uhr auf.}</p>
  <h4>Odlučitelné předpony</h4>
  <p>Typické odlučitelné předpony jsou zároveň samostatná slova (předložky, příslovce): <b>ab, an, auf, aus, ein, mit, nach, vor, weg, zu, zurück, fern, los, her, hin</b>.</p>
  <table><tr><th>Infinitiv</th><th>Česky</th><th>Přítomný čas</th><th>Perfekt</th></tr>
  <tr><td>{aufstehen}</td><td>vstávat</td><td>{ich stehe auf}</td><td>{ich bin aufgestanden}</td></tr>
  <tr><td>{anrufen}</td><td>zavolat</td><td>{ich rufe dich an}</td><td>{ich habe angerufen}</td></tr>
  <tr><td>{einkaufen}</td><td>nakupovat</td><td>{wir kaufen ein}</td><td>{wir haben eingekauft}</td></tr>
  <tr><td>{mitkommen}</td><td>jít s někým</td><td>{kommst du mit?}</td><td>{sie ist mitgekommen}</td></tr>
  <tr><td>{fernsehen}</td><td>dívat se na televizi</td><td>{er sieht fern}</td><td>{er hat ferngesehen}</td></tr>
  <tr><td>{ankommen}</td><td>přijet</td><td>{der Zug kommt an}</td><td>{der Zug ist angekommen}</td></tr>
  <tr><td>{abfahren}</td><td>odjet</td><td>{der Bus fährt ab}</td><td>{der Bus ist abgefahren}</td></tr>
  <tr><td>{zumachen}</td><td>zavřít</td><td>{mach die Tür zu!}</td><td>{ich habe zugemacht}</td></tr></table>
  <h4>Kdy se předpona NEodtrhne</h4>
  <ul><li>Ve <b>vedlejší větě</b> (sloveso na konci): {…, weil ich früh aufstehe.}</li>
  <li>V <b>infinitivu</b> se způsobovým slovesem: {Ich muss früh aufstehen.}</li>
  <li>S <b>zu</b> se zu vloží doprostřed: {Ich habe keine Lust, früh aufzustehen.}</li></ul>
  <h4>Příčestí: ge- doprostřed</h4>
  <p>{aufstehen → auf<b>ge</b>standen}, {einkaufen → ein<b>ge</b>kauft}, {anrufen → an<b>ge</b>rufen}.</p>
  <h4>Neodlučitelné předpony</h4>
  <p>Předpony <b>be-, emp-, ent-, er-, ge-, miss-, ver-, zer-</b> se nikdy neodtrhnou a příčestí nemá ge-: {verstehen → ich verstehe → ich habe verstanden}, {bezahlen → ich bezahle → bezahlt}, {erklären → erklärt}.</p>
  <h4>Přízvuk</h4>
  <p>Odlučitelná předpona je vždy <b>přízvučná</b>: {AUFstehen}, {ANrufen}. Neodlučitelná předpona přízvuk nemá: {verSTEhen}, {beZAHlen}. Když slovo slyšíš, poznáš, jestli se odtrhne.</p>
  <h4>Předpona mění význam</h4>
  <p>{kommen} (přijít) – {ankommen} (přijet) – {mitkommen} (jít s někým) – {zurückkommen} (vrátit se) – {bekommen} (dostat!). Pozor: <b>bekommen</b> znamená „dostat“, ne „stát se“.</p>`,
  ex: [['Ich stehe jeden Tag um sechs auf.', 'Každý den vstávám v šest.'], ['Kommst du heute Abend mit?', 'Půjdeš dnes večer s námi?'], ['Der Zug kommt um 14 Uhr an.', 'Vlak přijede ve 14 hodin.'],
    ['Ich rufe dich morgen an.', 'Zítra ti zavolám.'], ['Wir kaufen am Samstag ein.', 'V sobotu nakupujeme.'], ['Ich muss morgen früh aufstehen.', 'Zítra musím brzy vstávat.'],
    ['Hast du schon eingekauft?', 'Už jsi nakoupila?'], ['Ich verstehe das nicht.', 'Tomu nerozumím.']],
  mistakes: [['Ich aufstehe um sieben.', 'Ich stehe um sieben auf.', 'Předpona jde na konec.'], ['Ich habe gekauft ein.', 'Ich habe eingekauft.', 'Příčestí: ein-ge-kauft.'],
    ['Ich ver stehe das.', 'Ich verstehe das.', 'ver- je neodlučitelná.'], ['Ich habe geverstanden.', 'Ich habe verstanden.', 'Neodlučitelné předpony bez ge-.']],
  quiz: [['Ich ___ um sieben Uhr ___.', 'stehe … auf', ['aufstehe … –', 'stehe … an'], 'Vstávám v sedm.', 'aufstehen: předpona na konec.'],
    ['Wann ___ der Zug ___?', 'kommt … an', ['ankommt … –', 'kommt … mit'], 'Kdy přijede vlak?', 'ankommen.'],
    ['Ich muss heute ___.', 'einkaufen', ['kaufen ein', 'eingekauft'], 'Dnes musím nakoupit.', 'Se způsobovým slovesem infinitiv vcelku.'],
    ['Hast du sie schon ___?', 'angerufen', ['geanrufen', 'anrufen'], 'Už jsi jí volala?', 'an-ge-rufen.'],
    ['Ich habe das nicht ___.', 'verstanden', ['geverstanden', 'verstehen'], 'Nerozuměla jsem tomu.', 'ver- bez ge-.'],
    ['Er ___ jeden Abend ___.', 'sieht … fern', ['fernsieht … –', 'sieht … an'], 'Každý večer se dívá na televizi.', 'fernsehen.'],
    ['Ich weiß, dass er früh ___.', 'aufsteht', ['steht auf', 'auf steht'], 'Vím, že vstává brzy.', 'Ve vedlejší větě vcelku na konci.'],
    ['Které sloveso je odlučitelné?', 'mitbringen', ['bezahlen', 'verkaufen'], 'Nápověda: předpona', 'mit- je odlučitelná.']],
  drills: [['#order', '🔀 Slovosled'], ['#verbs', '🔁 Tvary sloves']]
},
{
  id: 'perfekt', lv: 'A2', icon: '⏪', title: 'Perfekt (minulý čas v řeči)', desc: 'haben/sein + příčestí: ich habe gemacht, ich bin gefahren.',
  html: `
  <p>V běžné řeči se o minulosti mluví v <b>Perfektu</b>. Tvoří se pomocným slovesem <b>haben</b> nebo <b>sein</b> (na 2. místě) a <b>příčestím minulým</b> (Partizip II) na konci věty: {Ich habe gestern Pizza gegessen.}</p>
  <h4>Příčestí pravidelných (slabých) sloves: ge- … -t</h4>
  <table><tr><th>Infinitiv</th><th>Příčestí</th></tr>
  <tr><td>{machen}</td><td>{gemacht}</td></tr><tr><td>{kaufen}</td><td>{gekauft}</td></tr><tr><td>{arbeiten}</td><td>{gearbeitet}</td></tr><tr><td>{wohnen}</td><td>{gewohnt}</td></tr></table>
  <h4>Příčestí nepravidelných (silných) sloves: ge- … -en, často jiná samohláska</h4>
  <table><tr><th>Infinitiv</th><th>Příčestí</th><th>Infinitiv</th><th>Příčestí</th></tr>
  <tr><td>{sehen}</td><td>{gesehen}</td><td>{schreiben}</td><td>{geschrieben}</td></tr>
  <tr><td>{essen}</td><td>{gegessen}</td><td>{trinken}</td><td>{getrunken}</td></tr>
  <tr><td>{lesen}</td><td>{gelesen}</td><td>{finden}</td><td>{gefunden}</td></tr>
  <tr><td>{fahren}</td><td>{gefahren}</td><td>{gehen}</td><td>{gegangen}</td></tr>
  <tr><td>{kommen}</td><td>{gekommen}</td><td>{nehmen}</td><td>{genommen}</td></tr>
  <tr><td>{sprechen}</td><td>{gesprochen}</td><td>{schlafen}</td><td>{geschlafen}</td></tr></table>
  <p>Smíšená slovesa: {bringen → gebracht}, {denken → gedacht}, {wissen → gewusst}, {kennen → gekannt}.</p>
  <h4>Bez ge-</h4>
  <ul><li>Slovesa na <b>-ieren</b>: {studieren → studiert}, {telefonieren → telefoniert}.</li>
  <li>Neodlučitelné předpony (be-, ver-, er-, ent-…): {bezahlen → bezahlt}, {verstehen → verstanden}, {erklären → erklärt}.</li>
  <li>Odlučitelná slovesa mají ge- uprostřed: {einkaufen → eingekauft}.</li></ul>
  <h4>haben, nebo sein?</h4>
  <p>Většina sloves má <b>haben</b>. <b>sein</b> mají:</p>
  <ul><li>slovesa <b>pohybu z místa na místo</b>: {gehen, fahren, fliegen, kommen, laufen, reisen}: {Ich bin nach Wien gefahren.}</li>
  <li>slovesa <b>změny stavu</b>: {aufstehen, einschlafen, aufwachen, sterben, werden, wachsen}: {Ich bin früh aufgewacht.}</li>
  <li>{sein → ist gewesen}, {bleiben → ist geblieben}, {passieren → ist passiert}.</li></ul>
  <p>💡 V jižním Německu, Rakousku a Švýcarsku se se <b>sein</b> pojí i {stehen, sitzen, liegen}: {Ich bin gesessen.} Na severu: {Ich habe gesessen.} Obojí je správně.</p>
  <h4>sein a haben v minulosti</h4>
  <p>U {sein}, {haben} a způsobových sloves se i v řeči používá spíš Präteritum: {Ich war krank.} (ne „ich bin krank gewesen“) · {Ich hatte keine Zeit.} · {Ich musste arbeiten.}</p>`,
  ex: [['Was hast du am Wochenende gemacht?', 'Co jsi dělala o víkendu?'], ['Ich habe ein Buch gelesen.', 'Četla jsem knihu.'], ['Wir sind nach Salzburg gefahren.', 'Jeli jsme do Salcburku.'],
    ['Hast du gut geschlafen?', 'Spala jsi dobře?'], ['Er ist um sieben aufgestanden.', 'Vstal v sedm.'], ['Ich habe in Prag studiert.', 'Studovala jsem v Praze.'],
    ['Was ist passiert?', 'Co se stalo?'], ['Ich habe die Rechnung schon bezahlt.', 'Účet už jsem zaplatila.']],
  mistakes: [['Ich habe nach Wien gefahren.', 'Ich bin nach Wien gefahren.', 'Pohyb z místa na místo → sein.'], ['Ich habe gegesst.', 'Ich habe gegessen.', 'essen je silné: gegessen.'],
    ['Ich habe gestudiert.', 'Ich habe studiert.', '-ieren bez ge-.'], ['Ich habe gemacht das.', 'Ich habe das gemacht.', 'Příčestí na konec.']],
  quiz: [['Ich ___ gestern Fußball gespielt.', 'habe', ['bin', 'hat'], 'Včera jsem hrála fotbal.', 'spielen → haben.'],
    ['Wir ___ nach Italien gefahren.', 'sind', ['haben', 'seid'], 'Jeli jsme do Itálie.', 'Pohyb → sein.'],
    ['Hast du den Film ___?', 'gesehen', ['gesieht', 'gesehnt'], 'Viděla jsi ten film?', 'sehen → gesehen.'],
    ['Ich habe einen Brief ___.', 'geschrieben', ['geschreibt', 'schrieb'], 'Napsala jsem dopis.', 'schreiben → geschrieben.'],
    ['Er hat Medizin ___.', 'studiert', ['gestudiert', 'studieren'], 'Studoval medicínu.', '-ieren bez ge-.'],
    ['Wann ___ du aufgestanden?', 'bist', ['hast', 'ist'], 'Kdy jsi vstala?', 'Změna stavu → sein.'],
    ['Ich habe schon ___.', 'eingekauft', ['geeinkauft', 'einkauft'], 'Už jsem nakoupila.', 'ein-ge-kauft.'],
    ['Was ___ passiert?', 'ist', ['hat', 'habt'], 'Co se stalo?', 'passieren → sein.']],
  drills: [['#verbs', '🔁 Tvary sloves'], ['#build', '🧩 Skládání vět']]
},
{
  id: 'prateritum', lv: 'A2', icon: '📜', title: 'Präteritum (minulý čas v textu)', desc: 'war, hatte, konnte… a vyprávění v knihách a pohádkách.',
  html: `
  <p>Němčina má dva hlavní minulé časy. Význam je skoro stejný, liší se hlavně <b>stylem</b>:</p>
  <ul><li><b>Perfekt</b> – mluvená řeč, e-maily, rozhovory: {Ich habe gestern gearbeitet.}</li>
  <li><b>Präteritum</b> – psané texty, zprávy, romány, pohádky: {Es war einmal ein König…}</li></ul>
  <p>Výjimka: <b>sein, haben, způsobová slovesa</b> a pár dalších (wissen, geben v „es gab“) se i v řeči používají v Präteritu.</p>
  <h4>sein, haben a způsobová slovesa</h4>
  <table><tr><th></th><th>sein</th><th>haben</th><th>können</th><th>müssen</th><th>wollen</th></tr>
  <tr><td>ich</td><td>{war}</td><td>{hatte}</td><td>{konnte}</td><td>{musste}</td><td>{wollte}</td></tr>
  <tr><td>du</td><td>{warst}</td><td>{hattest}</td><td>{konntest}</td><td>{musstest}</td><td>{wolltest}</td></tr>
  <tr><td>er/sie/es</td><td>{war}</td><td>{hatte}</td><td>{konnte}</td><td>{musste}</td><td>{wollte}</td></tr>
  <tr><td>wir</td><td>{waren}</td><td>{hatten}</td><td>{konnten}</td><td>{mussten}</td><td>{wollten}</td></tr>
  <tr><td>ihr</td><td>{wart}</td><td>{hattet}</td><td>{konntet}</td><td>{musstet}</td><td>{wolltet}</td></tr>
  <tr><td>sie/Sie</td><td>{waren}</td><td>{hatten}</td><td>{konnten}</td><td>{mussten}</td><td>{wollten}</td></tr></table>
  <p>Způsobová slovesa ztrácejí přehlásku: {können → konnte}, {müssen → musste}, {dürfen → durfte}. Ale {mögen → mochte}.</p>
  <h4>Pravidelná slovesa: -te</h4>
  <p>{machen → ich machte, du machtest, er machte, wir machten}. Kmen na -t/-d: {arbeiten → arbeitete}.</p>
  <h4>Nepravidelná slovesa: změna samohlásky, bez koncovky u ich/er</h4>
  <table><tr><th>Infinitiv</th><th>Präteritum</th><th>Infinitiv</th><th>Präteritum</th></tr>
  <tr><td>{gehen}</td><td>{ging}</td><td>{kommen}</td><td>{kam}</td></tr>
  <tr><td>{sehen}</td><td>{sah}</td><td>{geben}</td><td>{gab}</td></tr>
  <tr><td>{fahren}</td><td>{fuhr}</td><td>{finden}</td><td>{fand}</td></tr>
  <tr><td>{sprechen}</td><td>{sprach}</td><td>{nehmen}</td><td>{nahm}</td></tr>
  <tr><td>{schreiben}</td><td>{schrieb}</td><td>{bleiben}</td><td>{blieb}</td></tr>
  <tr><td>{denken}</td><td>{dachte}</td><td>{wissen}</td><td>{wusste}</td></tr></table>
  <p>💡 Tři tvary sloves (infinitiv – Präteritum – příčestí) si uč spolu: {gehen – ging – gegangen}. V aplikaci je najdeš ve cvičení <i>Tvary sloves</i>.</p>
  <h4>Sever a jih</h4>
  <p>Na severu Německa se Präteritum v řeči používá o něco víc. Na jihu, v Rakousku a ve Švýcarsku skoro vůbec – kromě war a hatte (ve švýcarské němčině se dokonce říká „ich bin gewesen“).</p>`,
  ex: [['Gestern war ich krank.', 'Včera jsem byla nemocná.'], ['Ich hatte keine Zeit.', 'Neměla jsem čas.'], ['Wir mussten lange warten.', 'Museli jsme dlouho čekat.'],
    ['Als Kind wollte ich Pilotin werden.', 'Jako dítě jsem chtěla být pilotkou.'], ['Es war einmal eine Prinzessin.', 'Byla jednou jedna princezna.'], ['Der König ging in den Wald.', 'Král šel do lesa.'],
    ['Es gab keinen Platz mehr.', 'Už nebylo místo.'], ['Ich wusste das nicht.', 'To jsem nevěděla.']],
  mistakes: [['Ich bin krank gewesen. (v běžné řeči)', 'Ich war krank.', 'U sein se v řeči používá Präteritum.'], ['Ich konntete', 'Ich konnte', 'Jen jedno -te.'],
    ['Er gingte', 'Er ging', 'Silná slovesa nemají -te.'], ['Ich müsste arbeiten (= musela jsem)', 'Ich musste arbeiten.', 'müsste = musel bych (Konjunktiv II).']],
  quiz: [['Gestern ___ ich im Kino.', 'war', ['bin', 'wäre'], 'Včera jsem byla v kině.', 'sein → war.'],
    ['Wir ___ keine Zeit.', 'hatten', ['hätten', 'haben'], 'Neměli jsme čas.', 'haben → hatten.'],
    ['Ich ___ gestern lange arbeiten.', 'musste', ['müsste', 'muss'], 'Včera jsem musela dlouho pracovat.', 'müssen → musste.'],
    ['Er ___ nicht kommen.', 'konnte', ['könnte', 'kannte'], 'Nemohl přijít.', 'können → konnte.'],
    ['Der Prinz ___ in das Schloss.', 'ging', ['gingte', 'geht'], 'Princ šel do zámku.', 'gehen → ging.'],
    ['Es ___ einmal ein Müller.', 'war', ['ist', 'hatte'], 'Byl jednou jeden mlynář.', 'Pohádky: es war einmal.'],
    ['Sie ___ einen Brief.', 'schrieb', ['schreibte', 'schrieben'], 'Napsala dopis.', 'schreiben → schrieb.'],
    ['Früher ___ es hier ein Kino.', 'gab', ['gibt', 'gegeben'], 'Dřív tu bylo kino.', 'es gibt → es gab.']],
  drills: [['#verbs', '🔁 Tvary sloves'], ['#cteni', '📖 Čtení – pověsti v Präteritu']]
},
{
  id: 'vedlejsi', lv: 'A2', icon: '🔗', title: 'Vedlejší věty: weil, dass, wenn, ob', desc: 'Sloveso jde na konec.',
  html: `
  <p>Po spojkách jako <b>weil, dass, wenn, ob, als</b> začíná vedlejší věta a <b>časované sloveso jde úplně na konec</b>. Vedlejší věta se vždy odděluje čárkou.</p>
  <table><tr><th>Hlavní věta</th><th>Vedlejší věta</th></tr>
  <tr><td>{Ich bleibe zu Hause,}</td><td>{weil ich krank <b>bin</b>.}</td></tr>
  <tr><td>{Ich glaube,}</td><td>{dass er heute <b>kommt</b>.}</td></tr>
  <tr><td>{Ich weiß nicht,}</td><td>{ob sie Zeit <b>hat</b>.}</td></tr>
  <tr><td>{Ruf mich an,}</td><td>{wenn du in Wien <b>bist</b>.}</td></tr></table>
  <h4>Nejčastější podřadicí spojky</h4>
  <table><tr><th>Spojka</th><th>Česky</th><th>Příklad</th></tr>
  <tr><td>{weil}</td><td>protože</td><td>{…, weil es regnet.}</td></tr>
  <tr><td>{dass}</td><td>že</td><td>{…, dass du da bist.}</td></tr>
  <tr><td>{wenn}</td><td>když, jestliže (podmínka, opakování)</td><td>{Wenn ich Zeit habe, …}</td></tr>
  <tr><td>{als}</td><td>když (jednou v minulosti)</td><td>{Als ich ein Kind war, …}</td></tr>
  <tr><td>{ob}</td><td>jestli (nepřímá otázka)</td><td>{…, ob er kommt.}</td></tr>
  <tr><td>{obwohl}</td><td>ačkoli</td><td>{…, obwohl ich müde bin.}</td></tr>
  <tr><td>{damit}</td><td>aby</td><td>{…, damit du es verstehst.}</td></tr>
  <tr><td>{bevor / nachdem}</td><td>než / poté co</td><td>{Bevor ich esse, …}</td></tr>
  <tr><td>W-slova</td><td>nepřímá otázka</td><td>{Weißt du, wo er wohnt?}</td></tr></table>
  <h4>Více sloves na konci</h4>
  <p>Časované sloveso jde až za ostatní slovesné tvary: {…, weil ich arbeiten <b>muss</b>.} · {…, dass er schon gegangen <b>ist</b>.} Odlučitelné sloveso zůstane vcelku: {…, weil ich früh aufstehe.}</p>
  <h4>Vedlejší věta na začátku</h4>
  <p>Když vedlejší věta stojí první, počítá se jako 1. místo – hlavní věta začíná <b>slovesem</b>: {Wenn ich Zeit habe, <b>komme</b> ich.} Vznikne typický vzor „sloveso, sloveso“.</p>
  <h4>weil × denn</h4>
  <p>Obě znamenají „protože“, ale <b>denn</b> je souřadicí spojka (normální slovosled): {Ich bleibe zu Hause, denn ich bin krank.} V hovorové řeči uslyšíš i „weil“ s normálním slovosledem – v písemném testu ale piš sloveso na konec.</p>
  <h4>wenn × als × ob</h4>
  <ul><li><b>als</b> – jednorázová událost v minulosti: {Als ich in Berlin war, habe ich das Museum besucht.}</li>
  <li><b>wenn</b> – opakování nebo přítomnost/budoucnost: {Immer wenn ich in Berlin war, …} · {Wenn es regnet, bleiben wir zu Hause.}</li>
  <li><b>ob</b> – jestli (zda): {Ich weiß nicht, ob es regnet.} Nikdy ne „wenn“ ve významu „zda“.</li></ul>`,
  ex: [['Ich lerne Deutsch, weil ich in Österreich arbeiten möchte.', 'Učím se německy, protože chci pracovat v Rakousku.'], ['Ich hoffe, dass du bald gesund wirst.', 'Doufám, že se brzy uzdravíš.'],
    ['Wenn das Wetter schön ist, gehen wir wandern.', 'Když bude hezky, půjdeme na túru.'], ['Weißt du, ob der Laden heute offen ist?', 'Nevíš, jestli je obchod dnes otevřený?'],
    ['Als ich klein war, wohnten wir auf dem Land.', 'Když jsem byla malá, bydleli jsme na venkově.'], ['Ich gehe zur Arbeit, obwohl ich erkältet bin.', 'Jdu do práce, i když jsem nachlazená.'],
    ['Kannst du mir sagen, wo der Bahnhof ist?', 'Můžeš mi říct, kde je nádraží?'], ['Ich weiß, dass er schon angekommen ist.', 'Vím, že už přijel.']],
  mistakes: [['…, weil ich bin krank.', '…, weil ich krank bin.', 'Ve vedlejší větě sloveso na konec.'], ['Wenn ich Zeit habe, ich komme.', 'Wenn ich Zeit habe, komme ich.', 'Po vedlejší větě hned sloveso.'],
    ['Ich weiß nicht, wenn er kommt. (jestli)', 'Ich weiß nicht, ob er kommt.', 'jestli = ob.'], ['Wenn ich ein Kind war…', 'Als ich ein Kind war…', 'Jednou v minulosti = als.']],
  quiz: [['Ich komme nicht, weil ich krank ___.', 'bin', ['ich bin', 'sein'], 'Nepřijdu, protože jsem nemocná.', 'Sloveso na konec.'],
    ['Ich glaube, ___ er recht hat.', 'dass', ['das', 'ob'], 'Myslím, že má pravdu.', 'že = dass.'],
    ['Weißt du, ___ sie heute kommt?', 'ob', ['wenn', 'dass'], 'Nevíš, jestli dnes přijde?', 'jestli = ob.'],
    ['___ ich 18 war, bin ich nach Prag gezogen.', 'Als', ['Wenn', 'Ob'], 'Když mi bylo 18, přestěhovala jsem se do Prahy.', 'Jednou v minulosti: als.'],
    ['Wenn ich Zeit habe, ___ ich dich.', 'besuche', ['ich besuche', 'besuchen'], 'Když budu mít čas, navštívím tě.', 'Po vedlejší větě sloveso.'],
    ['Ich weiß, dass du heute arbeiten ___.', 'musst', ['muss', 'müssen'], 'Vím, že dnes musíš pracovat.', 'Časované sloveso úplně na konci.'],
    ['Er sagt, dass er um 7 Uhr ___.', 'aufsteht', ['steht auf', 'auf steht'], 'Říká, že vstává v 7.', 'Odlučitelné sloveso vcelku.'],
    ['Ich bleibe zu Hause, ___ ich bin müde.', 'denn', ['weil', 'dass'], 'Zůstanu doma, protože jsem unavená.', 'Normální slovosled → denn.']],
  drills: [['#order', '🔀 Slovosled'], ['#build', '🧩 Skládání vět']]
},
{
  id: 'pridavna', lv: 'A2', icon: '🎨', title: 'Skloňování přídavných jmen', desc: 'der rote Mantel, ein roter Mantel, roter Wein.',
  html: `
  <p>Přídavné jméno za slovesem (sein, werden, bleiben) se <b>neskloňuje</b>: {Der Mantel ist rot.} Před podstatným jménem ale dostane koncovku, která záleží na <b>členu</b> před ním. Systém vypadá složitě, ale stojí na jednom principu: <b>rod a pád musí být někde vidět</b> – buď na členu, nebo na přídavném jméně.</p>
  <h4>1. Po určitém členu (der, die, das, dieser, jeder, welcher): jen -e nebo -en</h4>
  <table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné</th></tr>
  <tr><td>Nom.</td><td>{der rote Mantel}</td><td>{die rote Jacke}</td><td>{das rote Kleid}</td><td>{die roten Schuhe}</td></tr>
  <tr><td>Akk.</td><td>{den roten Mantel}</td><td>{die rote Jacke}</td><td>{das rote Kleid}</td><td>{die roten Schuhe}</td></tr>
  <tr><td>Dat.</td><td>{dem roten Mantel}</td><td>{der roten Jacke}</td><td>{dem roten Kleid}</td><td>{den roten Schuhen}</td></tr></table>
  <p>💡 Pravidlo: <b>-e</b> jen v Nominativu jednotného čísla a v Akkusativu ženského a středního rodu. Všude jinde <b>-en</b>.</p>
  <h4>2. Po neurčitém členu (ein, kein, mein…)</h4>
  <table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné (kein/mein)</th></tr>
  <tr><td>Nom.</td><td>{ein roter Mantel}</td><td>{eine rote Jacke}</td><td>{ein rotes Kleid}</td><td>{meine roten Schuhe}</td></tr>
  <tr><td>Akk.</td><td>{einen roten Mantel}</td><td>{eine rote Jacke}</td><td>{ein rotes Kleid}</td><td>{meine roten Schuhe}</td></tr>
  <tr><td>Dat.</td><td>{einem roten Mantel}</td><td>{einer roten Jacke}</td><td>{einem roten Kleid}</td><td>{meinen roten Schuhen}</td></tr></table>
  <p>💡 Rozdíl oproti tabulce 1 je jen ve třech políčkách: <b>ein roter</b> (der), <b>ein rotes</b> (das) v Nominativu a <b>ein rotes</b> v Akkusativu. Tam „ein“ rod neukazuje, takže ho musí ukázat přídavné jméno: -er jako d<b>er</b>, -es jako da<b>s</b>.</p>
  <h4>3. Bez členu: přídavné jméno má koncovky členu</h4>
  <table><tr><th></th><th>mužský</th><th>ženský</th><th>střední</th><th>množné</th></tr>
  <tr><td>Nom.</td><td>{roter Wein}</td><td>{frische Milch}</td><td>{kaltes Wasser}</td><td>{neue Schuhe}</td></tr>
  <tr><td>Akk.</td><td>{roten Wein}</td><td>{frische Milch}</td><td>{kaltes Wasser}</td><td>{neue Schuhe}</td></tr>
  <tr><td>Dat.</td><td>{rotem Wein}</td><td>{frischer Milch}</td><td>{kaltem Wasser}</td><td>{neuen Schuhen}</td></tr></table>
  <p>Typicky u látek, množného čísla a v ustálených frázích: {Guten Tag!} (Akk.), {Herzlichen Glückwunsch!}, {mit freundlichen Grüßen}.</p>
  <h4>Zvláštnosti</h4>
  <ul><li>Přídavná jména na -el a -er ztrácejí e: {dunkel → das dunkle Zimmer}, {teuer → ein teures Auto}.</li>
  <li>{hoch → ein hohes Haus}.</li>
  <li>Barvy jako {lila}, {rosa} a názvy měst na -er se neskloňují: {ein lila Kleid}, {der Wiener Prater}.</li></ul>`,
  ex: [['Ich trage heute den neuen Mantel.', 'Dnes mám na sobě ten nový kabát.'], ['Das ist ein schönes Haus.', 'To je hezký dům.'], ['Ich möchte einen kleinen Kaffee.', 'Chtěla bych malou kávu.'],
    ['Wir wohnen in einer großen Wohnung.', 'Bydlíme ve velkém bytě.'], ['Ich trinke gern kaltes Wasser.', 'Ráda piju studenou vodu.'], ['Die alten Häuser sind sehr schön.', 'Ty staré domy jsou moc hezké.'],
    ['Mit freundlichen Grüßen', 'S přátelským pozdravem'], ['Das ist ein teures Auto.', 'To je drahé auto.']],
  mistakes: [['ein schöne Haus', 'ein schönes Haus', 'ein neukazuje rod → přídavné jméno -es.'], ['der neuer Mantel', 'der neue Mantel', 'Po der jen -e/-en.'],
    ['ein teuerer Wagen', 'ein teurer Wagen', 'teuer ztrácí e.'], ['Der Mantel ist roter.', 'Der Mantel ist rot.', 'Za slovesem sein bez koncovky.']],
  quiz: [['Das ist ein ___ Auto. (neu)', 'neues', ['neue', 'neuer'], 'To je nové auto.', 'das + ein → -es.'],
    ['Der ___ Mann ist mein Opa. (alt)', 'alte', ['alter', 'alten'], 'Ten starý muž je můj děda.', 'Po der v Nom. → -e.'],
    ['Ich habe einen ___ Hund. (klein)', 'kleinen', ['kleiner', 'kleine'], 'Mám malého psa.', 'Akk. mužský → -en.'],
    ['Ich trinke ___ Kaffee. (schwarz)', 'schwarzen', ['schwarzer', 'schwarzes'], 'Piju černou kávu.', 'Bez členu, Akk. mužský → -en.'],
    ['Wir wohnen in einem ___ Haus. (groß)', 'großen', ['großem', 'großes'], 'Bydlíme ve velkém domě.', 'Dativ po einem → -en.'],
    ['Das ist eine ___ Idee! (gut)', 'gute', ['guter', 'gutes'], 'To je dobrý nápad!', 'die + eine → -e.'],
    ['Die Wohnung ist ___. (teuer)', 'teuer', ['teure', 'teurer'], 'Byt je drahý.', 'Za sein bez koncovky.'],
    ['Er hat ein ___ Zimmer. (dunkel)', 'dunkles', ['dunkeles', 'dunkle'], 'Má tmavý pokoj.', 'dunkel ztrácí e; das + ein → -es.']],
  drills: [['#gram/adj', '🎨 Koncovky přídavných jmen']]
},
{
  id: 'stupnovani', lv: 'A2', icon: '📊', title: 'Stupňování', desc: 'schnell – schneller – am schnellsten; als × wie.',
  html: `
  <p>Přídavná jména a příslovce se stupňují pravidelně:</p>
  <table><tr><th>1. stupeň</th><th>2. stupeň (+ -er)</th><th>3. stupeň (am … -sten)</th></tr>
  <tr><td>{klein}</td><td>{kleiner}</td><td>{am kleinsten}</td></tr>
  <tr><td>{schnell}</td><td>{schneller}</td><td>{am schnellsten}</td></tr>
  <tr><td>{schön}</td><td>{schöner}</td><td>{am schönsten}</td></tr>
  <tr><td>{teuer}</td><td>{teurer}</td><td>{am teuersten}</td></tr></table>
  <h4>Přehláska u krátkých slov</h4>
  <p>{alt – älter – am ältesten}, {jung – jünger – am jüngsten}, {groß – größer – am größten}, {warm – wärmer – am wärmsten}, {kalt – kälter}, {lang – länger}, {kurz – kürzer}, {stark – stärker}.</p>
  <p>Po -t, -d, -s, -z, -ß se v 3. stupni vkládá -e-: {am ältesten}, {am kürzesten}, {am heißesten}. Ale {am größten}.</p>
  <h4>Nepravidelné</h4>
  <table><tr><td>{gut}</td><td>{besser}</td><td>{am besten}</td></tr>
  <tr><td>{viel}</td><td>{mehr}</td><td>{am meisten}</td></tr>
  <tr><td>{gern}</td><td>{lieber}</td><td>{am liebsten}</td></tr>
  <tr><td>{hoch}</td><td>{höher}</td><td>{am höchsten}</td></tr>
  <tr><td>{nah}</td><td>{näher}</td><td>{am nächsten}</td></tr></table>
  <h4>Porovnání: als × wie</h4>
  <ul><li>Nestejné: 2. stupeň + <b>als</b>: {Wien ist größer als Graz.} (Vídeň je větší než Graz.)</li>
  <li>Stejné: <b>so … wie</b>: {Mein Bruder ist so groß wie ich.} (stejně velký jako já)</li>
  <li>Záporně: {nicht so … wie}: {Das ist nicht so teuer wie in Prag.}</li></ul>
  <p>💡 Pozor: česky „větší <b>než</b>“ = německy {größer <b>als</b>}, ne „wie“. Hovorově uslyšíš „größer wie“, ale je to chyba.</p>
  <h4>Před podstatným jménem</h4>
  <p>Stupňované tvary se skloňují jako každé přídavné jméno: {ein größeres Auto}, {die schönste Stadt}, {mein bester Freund}.</p>
  <h4>gern – lieber – am liebsten</h4>
  <p>Takhle se vyjadřuje, co děláš rád, raději a nejraději: {Ich trinke gern Tee, lieber Kaffee und am liebsten Kakao.}</p>`,
  ex: [['Berlin ist größer als München.', 'Berlín je větší než Mnichov.'], ['Im Sommer ist es wärmer als im Frühling.', 'V létě je tepleji než na jaře.'], ['Meine Schwester ist älter als ich.', 'Moje sestra je starší než já.'],
    ['Das ist das beste Restaurant in der Stadt.', 'To je nejlepší restaurace ve městě.'], ['Am liebsten esse ich Knödel.', 'Nejraději jím knedlíky.'], ['Der Zug ist so schnell wie das Auto.', 'Vlak je stejně rychlý jako auto.'],
    ['Die Zugspitze ist der höchste Berg Deutschlands.', 'Zugspitze je nejvyšší hora Německa.'], ['Ich arbeite mehr als früher.', 'Pracuju víc než dřív.']],
  mistakes: [['größer wie ich', 'größer als ich', 'Nestejnost: als.'], ['gut – guter – am gutesten', 'gut – besser – am besten', 'Nepravidelné.'],
    ['alter (starší)', 'älter', 'alt má přehlásku.'], ['Ich trinke gerner Tee.', 'Ich trinke lieber Tee.', 'gern – lieber – am liebsten.']],
  quiz: [['Anna ist ___ als Peter. (jung)', 'jünger', ['junger', 'jüngste'], 'Anna je mladší než Petr.', 'jung → jünger.'],
    ['Mein Auto ist ___ als dein Auto. (gut)', 'besser', ['guter', 'mehr gut'], 'Moje auto je lepší.', 'gut → besser.'],
    ['Er ist so groß ___ sein Vater.', 'wie', ['als', 'wenn'], 'Je stejně velký jako táta.', 'so … wie.'],
    ['Wien ist größer ___ Linz.', 'als', ['wie', 'dann'], 'Vídeň je větší než Linec.', '2. stupeň + als.'],
    ['Ich esse ___ Fisch als Fleisch.', 'lieber', ['gerner', 'besser'], 'Raději jím ryby než maso.', 'gern → lieber.'],
    ['Das ist der ___ Tag des Jahres. (kalt)', 'kälteste', ['kaltste', 'kälterste'], 'To je nejstudenější den roku.', 'kalt → kältest-.'],
    ['Wer arbeitet am ___? (viel)', 'meisten', ['mehrsten', 'vielsten'], 'Kdo pracuje nejvíc?', 'viel → am meisten.'],
    ['Der Mount Everest ist am ___. (hoch)', 'höchsten', ['hochsten', 'höhesten'], 'Mount Everest je nejvyšší.', 'hoch → am höchsten.']],
  drills: [['#gap', '✍️ Doplňování']]
},
{
  id: 'zvratna', lv: 'A2', icon: '🪞', title: 'Zvratná slovesa', desc: 'sich freuen, sich waschen – mich, dich, sich…',
  html: `
  <p>Zvratná slovesa mají zájmeno <b>sich</b> (se, si). Jsou podobná českým, ale v němčině se zájmeno mění podle osoby a pozor – zvratnost se v obou jazycích ne vždy shoduje.</p>
  <table><tr><th>Osoba</th><th>4. pád (se)</th><th>3. pád (si)</th><th>Příklad</th></tr>
  <tr><td>ich</td><td>{mich}</td><td>{mir}</td><td>{Ich freue mich.} · {Ich wasche mir die Hände.}</td></tr>
  <tr><td>du</td><td>{dich}</td><td>{dir}</td><td>{Du freust dich.} · {Du wäschst dir die Hände.}</td></tr>
  <tr><td>er/sie/es</td><td>{sich}</td><td>{sich}</td><td>{Er freut sich.}</td></tr>
  <tr><td>wir</td><td>{uns}</td><td>{uns}</td><td>{Wir freuen uns.}</td></tr>
  <tr><td>ihr</td><td>{euch}</td><td>{euch}</td><td>{Ihr freut euch.}</td></tr>
  <tr><td>sie/Sie</td><td>{sich}</td><td>{sich}</td><td>{Sie freuen sich.}</td></tr></table>
  <p>💡 „sich“ je jen ve 3. osobě a u vykání. Pro „já se“ je {mich}, ne „sich“!</p>
  <h4>mich, nebo mir?</h4>
  <p>Když je ve větě ještě <b>jiný předmět ve 4. pádě</b>, zvratné zájmeno je ve 3. pádě: {Ich wasche mich.} (myju se) × {Ich wasche mir die Haare.} (myju si vlasy). Rozdíl je vidět jen u ich a du.</p>
  <h4>Častá zvratná slovesa</h4>
  <table><tr><th>Německy</th><th>Česky</th><th>Pozor</th></tr>
  <tr><td>{sich freuen (auf/über)}</td><td>těšit se / mít radost</td><td></td></tr>
  <tr><td>{sich interessieren für}</td><td>zajímat se o</td><td></td></tr>
  <tr><td>{sich setzen}</td><td>sednout si</td><td></td></tr>
  <tr><td>{sich anziehen / ausziehen}</td><td>obléknout se / svléknout se</td><td></td></tr>
  <tr><td>{sich beeilen}</td><td>pospíšit si</td><td></td></tr>
  <tr><td>{sich erinnern an}</td><td>vzpomínat si na</td><td></td></tr>
  <tr><td>{sich fühlen}</td><td>cítit se</td><td></td></tr>
  <tr><td>{sich treffen}</td><td>sejít se</td><td></td></tr>
  <tr><td>{sich ausruhen}</td><td>odpočinout si</td><td></td></tr>
  <tr><td>{sich duschen}</td><td>osprchovat se</td><td></td></tr>
  <tr><td>{sich vorstellen}</td><td>představit se / představit si</td><td>{Ich stelle mich vor.} × {Ich stelle mir das vor.}</td></tr></table>
  <h4>Rozdíly od češtiny</h4>
  <p>Některá česká zvratná slovesa nejsou v němčině zvratná: {lernen} (učit se), {lachen} (smát se), {bleiben} (zůstat), {aufwachen} (probudit se). Naopak: {sich erkälten} (nachladit se), {sich verlaufen} (zabloudit).</p>
  <h4>Místo ve větě</h4>
  <p>Zvratné zájmeno stojí co nejdřív za slovesem: {Ich freue mich sehr.} Při inverzi: {Morgen treffen wir uns.} – ale {Morgen treffe ich mich mit Anna.}</p>`,
  ex: [['Ich freue mich auf den Urlaub.', 'Těším se na dovolenou.'], ['Setz dich, bitte!', 'Sedni si, prosím!'], ['Wir treffen uns um acht.', 'Sejdeme se v osm.'],
    ['Er interessiert sich für Geschichte.', 'Zajímá se o historii.'], ['Ich wasche mir die Hände.', 'Myju si ruce.'], ['Wie fühlst du dich?', 'Jak se cítíš?'],
    ['Darf ich mich vorstellen?', 'Smím se představit?'], ['Beeil dich, der Bus kommt!', 'Pospěš si, jede autobus!']],
  mistakes: [['Ich freue sich.', 'Ich freue mich.', 'sich jen pro er/sie/es/sie/Sie.'], ['Ich wasche mich die Hände.', 'Ich wasche mir die Hände.', 'Když je jiný předmět ve 4. pádě → mir.'],
    ['Ich lerne mich Deutsch.', 'Ich lerne Deutsch.', 'lernen není zvratné.'], ['Ich erinnere mich auf dich.', 'Ich erinnere mich an dich.', 'sich erinnern an.']],
  quiz: [['Ich freue ___ auf das Wochenende.', 'mich', ['sich', 'mir'], 'Těším se na víkend.', 'ich → mich.'],
    ['Wir treffen ___ vor dem Kino.', 'uns', ['sich', 'euch'], 'Sejdeme se před kinem.', 'wir → uns.'],
    ['Er rasiert ___ jeden Morgen.', 'sich', ['ihn', 'ihm'], 'Každé ráno se holí.', 'er → sich.'],
    ['Ich putze ___ die Zähne.', 'mir', ['mich', 'sich'], 'Čistím si zuby.', 'Další předmět ve 4. pádě → mir.'],
    ['Setz ___, bitte!', 'dich', ['dir', 'sich'], 'Sedni si, prosím.', 'du → dich.'],
    ['Interessieren Sie ___ für Kunst?', 'sich', ['Sie', 'Ihnen'], 'Zajímáte se o umění?', 'Sie → sich.'],
    ['Ihr müsst ___ beeilen!', 'euch', ['sich', 'uns'], 'Musíte si pospíšit!', 'ihr → euch.'],
    ['Které sloveso NENÍ v němčině zvratné?', 'lachen', ['sich freuen', 'sich beeilen'], 'smát se', 'lachen = smát se (bez sich).']],
  drills: [['#gram/pron', '👤 Zájmena']]
},
{
  id: 'rozkaz', lv: 'A2', icon: '📣', title: 'Rozkazovací způsob', desc: 'Komm! Kommt! Kommen Sie! – a jak být zdvořilý.',
  html: `
  <p>Rozkazovací způsob (Imperativ) má tři tvary – podle toho, jestli tykáš jedné osobě, tykáš více lidem, nebo vykáš.</p>
  <table><tr><th>Komu</th><th>Jak se tvoří</th><th>kommen</th><th>warten</th><th>nehmen</th></tr>
  <tr><td>du</td><td>kmen (bez -st, bez du)</td><td>{Komm!}</td><td>{Warte!}</td><td>{Nimm!}</td></tr>
  <tr><td>ihr</td><td>tvar ihr (bez ihr)</td><td>{Kommt!}</td><td>{Wartet!}</td><td>{Nehmt!}</td></tr>
  <tr><td>Sie</td><td>infinitiv + Sie</td><td>{Kommen Sie!}</td><td>{Warten Sie!}</td><td>{Nehmen Sie!}</td></tr></table>
  <h4>Tvar pro du</h4>
  <ul><li>Vezmi tvar du a odtrhni -st: {du kommst → komm!}, {du machst → mach!}</li>
  <li>Změna e → i/ie zůstává: {du nimmst → nimm!}, {du liest → lies!}, {du sprichst → sprich!}, {du gibst → gib!}</li>
  <li>Změna a → ä <b>nezůstává</b>: {du fährst → fahr!}, {du schläfst → schlaf!}</li>
  <li>Kmen na -t/-d přidá -e: {warte!}, {arbeite!}, {rede!}</li></ul>
  <h4>sein</h4>
  <p>{Sei ruhig!} (du) · {Seid ruhig!} (ihr) · {Seien Sie ruhig!} (Sie)</p>
  <h4>Odlučitelná slovesa</h4>
  <p>Předpona jde na konec: {Ruf mich an!} · {Mach die Tür zu!} · {Steigen Sie bitte aus!}</p>
  <h4>Zdvořilost</h4>
  <p>Holý rozkaz zní v němčině ostře. Zjemníš ho slovy <b>bitte, mal, doch</b>: {Komm bitte mal her!} · {Setzen Sie sich doch!} Ještě zdvořilejší je otázka: {Könnten Sie bitte das Fenster schließen?} · {Würdest du mir helfen?}</p>
  <h4>Pokyny v textech</h4>
  <p>V receptech, návodech a na cedulích se používá infinitiv: {Zwiebeln klein schneiden.} · {Bitte nicht rauchen!} · {Einsteigen, bitte!}</p>`,
  ex: [['Komm her!', 'Pojď sem!'], ['Warte mal kurz!', 'Počkej chvilku!'], ['Nimm doch noch ein Stück Kuchen!', 'Vezmi si ještě kousek koláče!'],
    ['Seid bitte leise, das Baby schläft.', 'Buďte prosím potichu, miminko spí.'], ['Setzen Sie sich, bitte!', 'Posaďte se, prosím!'], ['Ruf mich morgen an!', 'Zavolej mi zítra!'],
    ['Fahr vorsichtig!', 'Jeď opatrně!'], ['Bitte nicht stören!', 'Prosím nerušit!']],
  mistakes: [['Kommst!', 'Komm!', 'U du bez -st.'], ['Nehm das!', 'Nimm das!', 'nehmen → nimm.'],
    ['Fähr langsam!', 'Fahr langsam!', 'a → ä se v rozkazu neprojeví.'], ['Sei Sie ruhig!', 'Seien Sie ruhig!', 'sein: Seien Sie.']],
  quiz: [['___ bitte das Fenster! (du, öffnen)', 'Öffne', ['Öffnest', 'Öffnen'], 'Otevři prosím okno!', 'Kmen na -n s -e: öffne.'],
    ['___ mir das Salz! (du, geben)', 'Gib', ['Geb', 'Gibst'], 'Podej mi sůl!', 'geben → gib.'],
    ['___ Sie bitte Platz! (nehmen)', 'Nehmen', ['Nimm', 'Nehmt'], 'Posaďte se, prosím!', 'Sie: infinitiv + Sie.'],
    ['Kinder, ___ leise! (sein)', 'seid', ['sei', 'sind'], 'Děti, buďte potichu!', 'ihr → seid.'],
    ['___ nicht so schnell! (du, fahren)', 'Fahr', ['Fähr', 'Fährst'], 'Nejezdi tak rychle!', 'Bez přehlásky.'],
    ['Ruf mich bitte ___!', 'an', ['auf', 'zu'], 'Zavolej mi prosím!', 'anrufen: předpona na konec.'],
    ['___ das Buch! (du, lesen)', 'Lies', ['Les', 'Liest'], 'Přečti si tu knihu!', 'lesen → lies.'],
    ['___ Sie bitte! (warten)', 'Warten', ['Wartet', 'Warte'], 'Počkejte, prosím!', 'Sie: Warten Sie.']],
  drills: [['#build', '🧩 Skládání vět']]
}
];

/* převod {německy} na klikací text */
GRAMMAR_GUIDE.forEach(g => { g.html = g.html.replace(/\{([^{}]+)\}/g, '<span class="say">$1</span>'); });
