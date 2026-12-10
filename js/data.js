/* =========================================================
   DATA – slovíčka (A1–A2, 1. část), hovorové fráze, výslovnost, kultura
   Řádek slovíčka: německy | česky | výslovnost | množné číslo | hovorově | poznámka
   - výslovnost je přibližná, psaná českými písmeny
   - množné číslo jen u podstatných jmen, bez členu (člen je vždy „die“); „-“ = nemá
   ========================================================= */
const parseWords = s => s.trim().split('\n').map(l => {
  const [de, cz, pron = '', pl = '', spoken = '', note = ''] = l.split('|').map(x => x.trim());
  return [de, cz, pron, spoken, note, pl];
});

const TOPICS = [
  { id: 'hallo', icon: '👋', name: 'Pozdravy a základy', no: 'Begrüßung', words: parseWords(`
hallo | ahoj, haló | halo | | | | Univerzální pozdrav, hodí se skoro všude.
guten Morgen | dobré ráno | gútn morgn | | Morgen! | „Morgen!“ stačí mezi kolegy.
guten Tag | dobrý den | gútn ták | | Tag! | Na jihu a v Rakousku spíš „Grüß Gott“.
guten Abend | dobrý večer | gútn ábnt | | n'Abend!
gute Nacht | dobrou noc | gúte nacht
tschüss | ahoj, čau (při loučení) | čüs | | tschüssi! | V Rakousku „baba“ nebo „servus“, ve Švýcarsku „tschüss“ i „ciao“.
auf Wiedersehen | na shledanou | auf vídrzén | | | Zdvořilé. Po telefonu „auf Wiederhören“.
bis bald | brzy na viděnou | bys balt
bis später | uvidíme se později | bys špétr
bis morgen | zítra ahoj | bys morgn
danke | děkuji | danke | | danke schön
danke schön | děkuji pěkně | danke šén
vielen Dank | mockrát děkuji | fílen dank
bitte | prosím | byte | | | Říká se, když prosíš, podáváš i odpovídáš na „danke“.
bitte schön | prosím (tady máte) | byte šén | | | Když něco podáváš nebo odpovídáš na poděkování.
gern geschehen | rádo se stalo | gern gešéhn | | gerne! | Hovorově stačí „Gerne!“
Entschuldigung | promiňte, pardon | entšuldyguŋ | | 'tschuldigung
es tut mir leid | je mi líto | es tút mír lajt | | tut mir leid
ja | ano | já | | jo / jep
nein | ne | najn | | nee | „Nee“ je hovorové, hlavně na severu.
doch | ale ano (na zápornou otázku) | doch | | | „Kommst du nicht?“ – „Doch!“ (Ale jo, přijdu!)
vielleicht | možná | fílajcht
okay | dobře, ok | okej | | passt! | V Rakousku a Bavorsku „passt!“.
in Ordnung | v pořádku | yn ordnuŋ | | geht klar
willkommen | vítejte | vylkomen
freut mich | těší mě | frojt mych | | | Celé: „Es freut mich, Sie kennenzulernen.“
wie geht's? | jak se máš? | ví géts | | na, alles klar? | Celé: „Wie geht es dir?“ (ty) / „Wie geht es Ihnen?“ (vy)
mir geht es gut | mám se dobře | mír gét es gút | | mir geht's gut
und dir? | a ty? | unt dír | | | Vykání: „Und Ihnen?“
alles klar | jasně, všechno v pohodě | ales klár
Herr | pan | her | Herren | | Herr Müller = pan Müller.
Frau | paní | frau | Frauen | | Frau Novák = paní Nováková. „Fräulein“ se dnes nepoužívá.
Servus! | ahoj (Rakousko, Bavorsko) | zervus | | | Na pozdrav i rozloučení.
Grüß Gott! | dobrý den (jih Německa, Rakousko) | grüs got
Grüezi! | dobrý den (Švýcarsko) | grüeci | | | Mezi přáteli „Hoi!“ nebo „Sali!“
Moin! | ahoj (sever Německa) | mojn | | | Na severu se říká kdykoli během dne.
`) },
  { id: 'zahlen', icon: '🔢', name: 'Čísla 0–20', no: 'Zahlen', words: parseWords(`
null | nula | nul
eins | jedna | ajns
zwei | dva | cvaj | | zwo | „Zwo“ se říká po telefonu, aby se nepletlo s „drei“.
drei | tři | draj
vier | čtyři | fír
fünf | pět | fünf
sechs | šest | zeks
sieben | sedm | zíbn
acht | osm | acht
neun | devět | nojn
zehn | deset | cén
elf | jedenáct | elf
zwölf | dvanáct | cvölf
dreizehn | třináct | drajcén
vierzehn | čtrnáct | fírcén
fünfzehn | patnáct | fünfcén
sechzehn | šestnáct | zechcén | | | Bez -s: sechzehn, ne „sechszehn“.
siebzehn | sedmnáct | zíbcén | | | Bez -en: siebzehn.
achtzehn | osmnáct | achtcén
neunzehn | devatenáct | nojncén
zwanzig | dvacet | cvancych
die Zahl | číslo | cál | Zahlen
die Nummer | číslo (telefonu, domu) | numr | Nummern
`) },
  { id: 'lernen', icon: '🎒', name: 'Ve škole a při učení', no: 'Lernen', words: parseWords(`
lernen | učit se | lernen
lesen | číst | lézn
schreiben | psát | šrajbn
sprechen | mluvit | špréchn
hören | slyšet, poslouchat | hérn
verstehen | rozumět | ferštéen
wiederholen | opakovat | vídrhóln
fragen | ptát se | frágn
antworten | odpovídat | antvortn
die Schule | škola | šúle | Schulen
der Kurs | kurz | kurs | Kurse
der Lehrer | učitel | lérr | Lehrer
die Lehrerin | učitelka | lérryn | Lehrerinnen
der Schüler | žák | šülr | Schüler
das Buch | kniha | búch | Bücher
das Heft | sešit | heft | Hefte
der Kuli | propiska | kúli | Kulis | | Celé „der Kugelschreiber“.
der Bleistift | tužka | blajštyft | Bleistifte
das Wort | slovo | vort | Wörter
der Satz | věta | zac | Sätze
die Frage | otázka | fráge | Fragen
die Antwort | odpověď | antvort | Antworten
die Hausaufgabe | domácí úkol | hausaufgábe | Hausaufgaben
Deutsch | němčina, německy | dojč
Tschechisch | čeština, česky | čechyš
Ich verstehe nicht. | Nerozumím. | ych ferštée nycht | | Versteh ich nicht.
Können Sie das wiederholen? | Můžete to zopakovat? | könen zí das vídrhóln
Langsamer, bitte. | Pomaleji, prosím. | laŋzamr byte
Wie sagt man das auf Deutsch? | Jak se to řekne německy? | ví zakt man das auf dojč
Was bedeutet das? | Co to znamená? | vas bedojtet das
Wie schreibt man das? | Jak se to píše? | ví šrajpt man das
`) },
  { id: 'pronomen', icon: '👤', name: 'Zájmena a já', no: 'Pronomen', words: parseWords(`
ich | já | ych
du | ty | dú
er | on | ér
sie | ona; oni | zí | | | Malé „sie“ = ona nebo oni. Poznáš podle slovesa: sie ist (ona je) × sie sind (oni jsou).
es | ono | es
wir | my | vír
ihr | vy (více lidí, tykání) | ír
Sie | Vy (vykání) | zí | | | Vždy s velkým S a se slovesem v množném čísle: Sie sind, Sie haben.
mein | můj | majn
dein | tvůj | dajn
sein | jeho | zajn
ihr | její; jejich | ír
unser | náš | unzr
Ihr | Váš (vykání) | ír
heißen | jmenovat se | hajsn
Ich heiße Anna. | Jmenuji se Anna. | ych hajse ana
Wie heißt du? | Jak se jmenuješ? | ví hajst dú | | | Vykání: „Wie heißen Sie?“
Ich komme aus Tschechien. | Jsem z Česka. | ych kome aus čechyjen
Woher kommst du? | Odkud jsi? | vohér komst dú
Ich wohne in Wien. | Bydlím ve Vídni. | ych vóne yn vín
Ich bin dreißig Jahre alt. | Je mi třicet let. | ych byn drajsych járe alt
Wie alt bist du? | Kolik ti je let? | ví alt byst dú
der Name | jméno | náme | Namen
der Vorname | křestní jméno | fórnáme | Vornamen
der Nachname | příjmení | náchnáme | Nachnamen
das Alter | věk | altr | -
`) },
  { id: 'familie', icon: '👨‍👩‍👧', name: 'Rodina', no: 'Familie', words: parseWords(`
die Familie | rodina | famílie | Familien
die Mutter | matka | mutr | Mütter | Mama
der Vater | otec | fátr | Väter | Papa
die Eltern | rodiče | eltrn | pl | | Jen v množném čísle.
das Kind | dítě | kynt | Kinder
der Sohn | syn | zón | Söhne
die Tochter | dcera | tochtr | Töchter
der Bruder | bratr | brúdr | Brüder
die Schwester | sestra | švestr | Schwestern
die Geschwister | sourozenci | gešvystr | pl | | Jen v množném čísle.
die Großmutter | babička | grósmutr | Großmütter | Oma
der Großvater | dědeček | grósfátr | Großväter | Opa
die Großeltern | prarodiče | gróseltrn | pl
der Enkel | vnuk | eŋkl | Enkel
die Enkelin | vnučka | eŋkelyn | Enkelinnen
der Onkel | strýc | oŋkl | Onkel
die Tante | teta | tante | Tanten
der Cousin | bratranec | kuzéŋ | Cousins
die Cousine | sestřenice | kuzíne | Cousinen
der Mann | muž; manžel | man | Männer | | „Mein Mann“ = můj manžel.
die Frau | žena; manželka | frau | Frauen | | „Meine Frau“ = moje manželka.
der Freund | kamarád; přítel | frojnt | Freunde | | „Mein Freund“ často znamená můj kluk/partner. Kamarád: „ein Freund von mir“.
die Freundin | kamarádka; přítelkyně | frojndyn | Freundinnen
das Baby | miminko | bébi | Babys
verheiratet | ženatý, vdaná | ferhajrátet
ledig | svobodný, svobodná | lédych
geschieden | rozvedený | gešídn
Hast du Geschwister? | Máš sourozence? | hast dú gešvystr
Ich habe zwei Kinder. | Mám dvě děti. | ych hábe cvaj kyndr | | Ich hab' zwei Kinder.
`) },
  { id: 'verben', icon: '🏃', name: 'Základní slovesa', no: 'Verben', words: parseWords(`
sein | být | zajn | | | Nepravidelné: ich bin, du bist, er ist, wir sind, ihr seid, sie sind.
haben | mít | hábn | | | ich habe, du hast, er hat.
machen | dělat | machn
gehen | jít | gén
kommen | přijít | komen
wohnen | bydlet | vónen
arbeiten | pracovat | arbajtn
essen | jíst | esn | | | du isst, er isst.
trinken | pít | tryŋkn
schlafen | spát | šláfn | | | du schläfst, er schläft.
sehen | vidět | zéen | | | du siehst, er sieht.
kaufen | kupovat | kaufn
spielen | hrát (si) | špílen
kochen | vařit | kochn
fahren | jet | fáren | | | du fährst, er fährt.
nehmen | vzít | némen | | | du nimmst, er nimmt.
geben | dát | gébn | | | du gibst, er gibt. „Es gibt“ = je, existuje.
brauchen | potřebovat | brauchn
mögen | mít rád | mögn | | | Ich mag Kaffee. = Mám rád kávu.
möchten | chtěl bych | möchtn | | | Zdvořilé „chci“: Ich möchte einen Tee.
lieben | milovat | líbn
suchen | hledat | zúchn
finden | najít | fyndn
warten | čekat | vartn
helfen | pomáhat | helfn | | | du hilfst, er hilft. S 3. pádem: Ich helfe dir.
öffnen | otevřít | öfnen
schließen | zavřít | šlísn
`) },
];

/* Doporučené zdroje (jen odkazy) */
const RESOURCES = [
  ['Deutsche Welle – Deutsch lernen', 'https://learngerman.dw.com', 'Bezplatné kurzy od A1 po C1, seriál Nicos Weg a zprávy v pomalé němčině.'],
  ['DWDS – Digitales Wörterbuch', 'https://www.dwds.de', 'Výkladový slovník s výslovností, příklady a ohýbáním.'],
  ['Duden online', 'https://www.duden.de', 'Pravidla pravopisu a gramatiky, rod a množné číslo slov.'],
  ['Goethe-Institut – přípravné materiály', 'https://www.goethe.de/de/spr/prf.html', 'Ukázkové testy ke zkouškám Goethe-Zertifikat A1–C2.'],
  ['ORF ON / ZDF Mediathek', 'https://www.zdf.de', 'Seriály a pořady s německými titulky.'],
  ['nachrichtenleicht.de', 'https://www.nachrichtenleicht.de', 'Zprávy v jednoduché němčině (Deutschlandfunk).']
];

/* Hovorová němčina: [spisovně, hovorově, česky, poznámka] */
const SLANG = [
  ['Ich habe keine Zeit.', 'Hab keine Zeit.', 'Nemám čas.', 'Koncové -e u „habe“ v řeči mizí a zájmeno se často vynechá.'],
  ['Hast du Zeit?', 'Haste Zeit?', 'Máš čas?', 'hast du → haste, bist du → biste, kannst du → kannste.'],
  ['Wie geht es dir?', 'Wie geht\'s?', 'Jak se máš?', '„es“ se lepí ke slovesu: geht\'s, gibt\'s, ist\'s.'],
  ['Was ist los?', 'Was\'n los?', 'Co se děje?', ''],
  ['Ich weiß es nicht.', 'Weiß nich\'.', 'Nevím.', '„nicht“ se v rychlé řeči vyslovuje „nich“.'],
  ['Ein bisschen', '\'n bisschen', 'Trochu', 'ein / eine → \'n / \'ne: \'ne Frage, \'n Kaffee.'],
  ['Das ist sehr gut.', 'Das ist voll gut!', 'To je fakt dobrý!', '„voll“ = úplně, strašně. Mladí říkají i „mega“.'],
  ['Das ist super.', 'Das ist geil! / krass!', 'To je super!', '„geil“ je hodně hovorové, „krass“ = úžasné i šílené. Ve formálním prostředí raději ne.'],
  ['Das gefällt mir.', 'Find ich gut.', 'To se mi líbí.', ''],
  ['Kein Problem.', 'Kein Ding! / Passt schon!', 'V pohodě, žádný problém.', '„Passt schon“ je typické pro Bavorsko a Rakousko.'],
  ['Ja, natürlich.', 'Na klar! / Logo!', 'No jasně!', ''],
  ['Wirklich?', 'Echt? / Im Ernst?', 'Fakt? Vážně?', ''],
  ['Das ist mir egal.', 'Ist mir wurscht.', 'To je mi fuk.', '„Wurscht“ = buřt. Hlavně na jihu a v Rakousku.'],
  ['Ich bin sehr müde.', 'Ich bin total fertig.', 'Jsem úplně hotová.', ''],
  ['Wir sehen uns.', 'Man sieht sich!', 'Uvidíme se!', ''],
  ['Auf Wiedersehen!', 'Tschö! / Ciao! / Baba!', 'Čau!', '„Tschö“ v Porýní, „Baba“ ve Vídni, „Ciao“ všude.'],
  ['Ich habe Hunger.', 'Ich hab\' Kohldampf.', 'Mám hlad jako vlk.', ''],
  ['Wie bitte?', 'Hä? / Was?', 'Cože?', '„Hä?“ je mezi kamarády normální, k cizím raději „Wie bitte?“.'],
  ['Das stimmt.', 'Genau! / Eben!', 'Přesně tak!', 'Němci říkají „genau“ pořád, i jako „ano, rozumím“.'],
  ['Ich habe kein Geld.', 'Ich bin pleite.', 'Jsem na mizině.', ''],
  ['Es ist sehr kalt.', 'Es ist arschkalt.', 'Je strašná zima.', 'Vulgárnější zesílení, jen mezi přáteli.'],
  ['Das ist teuer.', 'Das kostet \'ne Stange Geld.', 'To stojí balík.', ''],
  ['Gehen wir!', 'Komm, lass uns gehen! / Auf geht\'s!', 'Jdeme!', ''],
  ['Ich habe mich geirrt.', 'Mein Fehler!', 'Moje chyba!', ''],
  ['Das ist schwierig.', 'Das ist kein Zuckerschlecken.', 'To není žádný med.', 'Doslova „to není olizování cukru“.'],
  ['Die Wohnung ist sehr klein.', 'Die Bude ist winzig.', 'Ten byt je malinkej.', '„die Bude“ = hovorově byt, pokoj.'],
  ['Arbeiten', 'malochen / schuften', 'Makat, dřít', ''],
  ['Das Geld', 'die Kohle / die Knete', 'Prachy', ''],
  ['Das Auto', 'die Karre', 'Kára (auto)', ''],
  ['Die Polizei', 'die Bullen', 'Policajti, fízlové', 'Hodně hovorové, mírně hanlivé.']
];

/* Citoslovce a výplňová slova: [slovo, česky, příklad] */
const INTERJ = [
  ['Ach so!', 'Aha, tak!', 'Ach so, jetzt verstehe ich.'],
  ['Na?', 'Tak co?', 'Na, wie war\'s?'],
  ['Na ja…', 'No jo…', 'Na ja, es geht.'],
  ['Mensch!', 'Člověče!', 'Mensch, bist du groß geworden!'],
  ['Oh je!', 'Ajaj!', 'Oh je, ich habe den Schlüssel vergessen.'],
  ['Igitt!', 'Fuj!', 'Igitt, der Kaffee ist kalt!'],
  ['Hoppla!', 'Hopla! Jejda!', 'Hoppla, Entschuldigung!'],
  ['Juhu!', 'Juchú!', 'Juhu, Wochenende!'],
  ['Mist!', 'Sakra!', 'Mist, der Bus ist weg!'],
  ['Na und?', 'No a co?', 'Ich bin zu spät. – Na und?'],
  ['halt', 'prostě (výplň)', 'Das ist halt so.'],
  ['eben', 'prostě, právě', 'Dann machen wir es eben morgen.'],
  ['also', 'takže, no', 'Also, wo waren wir?'],
  ['quasi', 'jakoby, v podstatě', 'Das ist quasi fertig.'],
  ['Gesundheit!', 'Na zdraví! (po kýchnutí)', 'Hatschi! – Gesundheit!'],
  ['Prost!', 'Na zdraví! (při přípitku)', 'Prost! Auf dich!']
];

/* Německo × Rakousko × Švýcarsko */
const DIALECTS = {
  head: ['Česky', 'Německo 🇩🇪', 'Rakousko 🇦🇹', 'Švýcarsko 🇨🇭'],
  rows: [
    ['dobrý den', 'Guten Tag / Hallo', 'Grüß Gott / Servus', 'Grüezi / Hoi'],
    ['na shledanou', 'Tschüss', 'Baba / Servus', 'Ade / Tschüss / Ciao'],
    ['rohlík, houska', 'das Brötchen', 'die Semmel', 'das Brötli / Weggli'],
    ['brambora', 'die Kartoffel', 'der Erdapfel', 'die Kartoffel / Härdöpfel'],
    ['rajče', 'die Tomate', 'der Paradeiser', 'die Tomate'],
    ['meruňka', 'die Aprikose', 'die Marille', 'die Aprikose'],
    ['smetana (šlehačka)', 'die Sahne', 'das Obers / der Schlag', 'der Rahm'],
    ['tvaroh', 'der Quark', 'der Topfen', 'der Quark'],
    ['leden', 'der Januar', 'der Jänner', 'der Januar'],
    ['kolo (bicykl)', 'das Fahrrad', 'das Fahrrad / Radl', 'das Velo'],
    ['parkovat', 'parken', 'parken', 'parkieren'],
    ['igelitka, taška', 'die Tüte', 'das Sackerl', 'der Sack / das Säckli'],
    ['sedím (perfektum)', 'ich habe gesessen', 'ich bin gesessen', 'ich bin gesessen']
  ],
  note: 'Švýcaři mluví švýcarskou němčinou (Schweizerdeutsch), které Němci často nerozumí, ale píšou spisovně – jen bez ß (Strasse místo Straße). Rakušané mají vlastní slovník (Rakouský slovník, Österreichisches Wörterbuch) a slovesa pohybu jako stehen, sitzen, liegen tvoří perfektum se „sein“.'
};

/* Věty ke skládání: [německy, česky, [alternativy]] */
const SENTENCES = [
  ['Ich heiße Anna.', 'Jmenuji se Anna.'],
  ['Ich spreche kein Deutsch.', 'Nemluvím německy.'],
  ['Sprichst du Englisch?', 'Mluvíš anglicky?'],
  ['Ich komme aus Tschechien.', 'Jsem z Česka.'],
  ['Ich wohne in Berlin.', 'Bydlím v Berlíně.'],
  ['Wo ist die Toilette?', 'Kde je toaleta?'],
  ['Ich hätte gern einen Kaffee.', 'Dala bych si kávu.'],
  ['Die Rechnung, bitte.', 'Účet, prosím.'],
  ['Was kostet das?', 'Kolik to stojí?'],
  ['Heute ist es kalt.', 'Dnes je zima.', ['Es ist heute kalt.']],
  ['Ich verstehe das nicht.', 'Nerozumím tomu.'],
  ['Kannst du langsamer sprechen?', 'Můžeš mluvit pomaleji?'],
  ['Ich liebe dich.', 'Miluju tě.'],
  ['Am Wochenende fahren wir in die Berge.', 'O víkendu jedeme do hor.', ['Wir fahren am Wochenende in die Berge.']],
  ['Ich habe Hunger.', 'Mám hlad.'],
  ['Sie hat einen Hund.', 'Ona má psa.'],
  ['Morgen muss ich arbeiten.', 'Zítra musím pracovat.', ['Ich muss morgen arbeiten.']],
  ['Er trinkt keinen Kaffee.', 'On nepije kávu.'],
  ['Ich gehe gern spazieren.', 'Ráda chodím na procházky.'],
  ['Wie alt bist du?', 'Kolik ti je let?'],
  ['Ich bin zwanzig Jahre alt.', 'Je mi dvacet let.'],
  ['Wie spät ist es?', 'Kolik je hodin?'],
  ['Die Kinder spielen im Garten.', 'Děti si hrají na zahradě.', ['Im Garten spielen die Kinder.']],
  ['Woher kommst du?', 'Odkud jsi?'],
  ['Ich habe zwei Katzen.', 'Mám dvě kočky.'],
  ['Ich stehe um sieben Uhr auf.', 'Vstávám v sedm.', ['Um sieben Uhr stehe ich auf.']],
  ['Wir essen um sechs Uhr zu Abend.', 'Večeříme v šest.', ['Um sechs Uhr essen wir zu Abend.']],
  ['Ich bleibe zu Hause, weil ich krank bin.', 'Zůstanu doma, protože jsem nemocná.'],
  ['Ich weiß, dass du recht hast.', 'Vím, že máš pravdu.'],
  ['Gestern habe ich einen Film gesehen.', 'Včera jsem viděla film.', ['Ich habe gestern einen Film gesehen.']],
  ['Wir sind nach Wien gefahren.', 'Jeli jsme do Vídně.'],
  ['Kannst du mir helfen?', 'Můžeš mi pomoct?'],
  ['Ich rufe dich morgen an.', 'Zítra ti zavolám.', ['Morgen rufe ich dich an.']],
  ['Das Buch liegt auf dem Tisch.', 'Ta kniha leží na stole.', ['Auf dem Tisch liegt das Buch.']],
  ['Ich lege das Buch auf den Tisch.', 'Pokládám knihu na stůl.'],
  ['Wenn es regnet, bleiben wir zu Hause.', 'Když prší, zůstáváme doma.', ['Wir bleiben zu Hause, wenn es regnet.']]
];

/* Výslovnost: [písmeno, jak, [[příklad, význam]]] */
const PRON = [
  ['ä', 'jako české „e“ (dlouhé „é“)', [['Käse', 'sýr'], ['Mädchen', 'dívka'], ['spät', 'pozdě']]],
  ['ö', 'rty jako na „o“, ale říkej „e“', [['schön', 'hezký'], ['hören', 'slyšet'], ['Köln', 'Kolín']]],
  ['ü', 'rty jako na „u“, ale říkej „i“', [['über', 'nad'], ['müde', 'unavený'], ['Tür', 'dveře']]],
  ['ei / ai', 'čte se „aj“', [['nein', 'ne'], ['Wein', 'víno'], ['Mai', 'květen']]],
  ['ie', 'dlouhé „í“', [['Liebe', 'láska'], ['wie', 'jak'], ['Bier', 'pivo']]],
  ['eu / äu', 'čte se „oj“', [['neu', 'nový'], ['heute', 'dnes'], ['Häuser', 'domy']]],
  ['au', 'jako české „au“', [['Haus', 'dům'], ['Frau', 'žena'], ['blau', 'modrý']]],
  ['ch po a, o, u, au', 'tvrdé „ch“ jako v „chata“', [['Buch', 'kniha'], ['acht', 'osm'], ['Nacht', 'noc']]],
  ['ch po e, i, ä, ö, ü, ei', 'měkké „ch“ – jako když šeptáš „ji“, něco mezi „ch“ a „š“', [['ich', 'já'], ['nicht', 'ne'], ['Milch', 'mléko']]],
  ['-ig na konci', 'čte se „-ich“ (měkké)', [['richtig', 'správně'], ['zwanzig', 'dvacet'], ['König', 'král']]],
  ['sch', 'jako české „š“', [['Schule', 'škola'], ['schnell', 'rychle'], ['Tisch', 'stůl']]],
  ['st / sp na začátku', 'čte se „št“ / „šp“', [['Straße', 'ulice'], ['sprechen', 'mluvit'], ['Stadt', 'město']]],
  ['z / tz', 'jako české „c“', [['Zeit', 'čas'], ['zehn', 'deset'], ['Katze', 'kočka']]],
  ['s před samohláskou', 'znělé „z“', [['Sonne', 'slunce'], ['sieben', 'sedm'], ['Rose', 'růže']]],
  ['ß / ss', 'ostré „s“', [['Straße', 'ulice'], ['weiß', 'bílý'], ['Wasser', 'voda']]],
  ['w', 'jako české „v“', [['Wasser', 'voda'], ['wie', 'jak'], ['Welt', 'svět']]],
  ['v', 'většinou jako „f“', [['Vater', 'otec'], ['viel', 'hodně'], ['vier', 'čtyři']]],
  ['j', 'jako české „j“', [['ja', 'ano'], ['Jahr', 'rok'], ['jung', 'mladý']]],
  ['h po samohlásce', 'nečte se, jen prodlužuje samohlásku', [['gehen', 'jít'], ['Uhr', 'hodiny'], ['Kuh', 'kráva']]],
  ['-er na konci', 'zní skoro jako krátké „a“', [['Vater', 'otec'], ['Lehrer', 'učitel'], ['Wasser', 'voda']]],
  ['r', 'v hrdle (ráčkované) nebo jako české r; na konci slabiky skoro mizí', [['rot', 'červený'], ['Brot', 'chléb'], ['hier', 'tady']]],
  ['dlouhá × krátká samohláska', 'zdvojená souhláska = krátká samohláska, „h“ nebo zdvojená samohláska = dlouhá', [['Staat', 'stát (dlouhé)'], ['Stadt', 'město (krátké)'], ['Miete', 'nájem'], ['Mitte', 'střed']]],
  ['b, d, g na konci', 'ztrácejí znělost jako v češtině: b→p, d→t, g→k', [['Tag', 'den'], ['Hund', 'pes'], ['gelb', 'žlutý']]],
  ['ráz na začátku slova', 'slova na samohlásku začínají krátkým „rázem“, nesplývají', [['am Abend', 'večer'], ['ein Ei', 'vejce'], ['beobachten', 'pozorovat']]]
];

/* Kultura (Německo, Rakousko, Švýcarsko) */
const CULTURE = [
  { icon: '☕', no: 'Kaffee und Kuchen', title: 'Odpolední káva a koláč', text: 'V neděli odpoledne kolem třetí se sejde rodina u kávy a dortu. Ve Vídni je kavárna (das Kaffeehaus) instituce zapsaná na seznamu UNESCO – sedí se tam hodiny u jediné kávy a novin.' },
  { icon: '⏰', no: 'Pünktlichkeit', title: 'Dochvilnost', text: 'Přijít na schůzku o pět minut později je v Německu už pozdě. „Fünf Minuten vor der Zeit ist des Deutschen Pünktlichkeit.“ Na večírek u přátel ale dorazit o 10–15 minut později nevadí.' },
  { icon: '♻️', no: 'Mülltrennung', title: 'Třídění odpadu', text: 'Papír, plasty (gelber Sack), bio, sklo podle barev a zbytkový odpad. Za plastové a skleněné láhve platíš zálohu (das Pfand) a vrátíš je v automatu v supermarketu.' },
  { icon: '🤫', no: 'Ruhezeit', title: 'Klid v neděli a v noci', text: 'V neděli jsou obchody zavřené a neluxuje se, nevrtá ani neseká tráva. Noční klid platí obvykle od 22 do 6 hodin, často i polední klid. Sousedé to opravdu hlídají.' },
  { icon: '👋', no: 'Sie oder du?', title: 'Vykání a tykání', text: 'K cizím, kolegům a na úřadech se vyká (Sie). Tykat (du) si začnete, až to navrhne starší nebo výše postavený: „Wollen wir uns duzen?“ Mladí, sportovci a kolegové ve startupech si ale tykají hned.' },
  { icon: '🎄', no: 'Weihnachtsmarkt', title: 'Vánoční trhy', text: 'Od konce listopadu voní města svařeným vínem (der Glühwein), perníkem (der Lebkuchen) a pečenými mandlemi. Nejslavnější jsou v Norimberku, Drážďanech a Vídni. Dárky nosí der Weihnachtsmann nebo das Christkind.' },
  { icon: '🍺', no: 'Oktoberfest', title: 'Oktoberfest', text: 'Největší pivní slavnost na světě v Mnichově začíná už v září. Pivo se pije z litrových sklenic (die Maß), nosí se kroj: pro ženy das Dirndl, pro muže die Lederhose.' },
  { icon: '🥨', no: 'Brot und Brezeln', title: 'Chléb a preclíky', text: 'Německo má přes 3000 druhů chleba. K snídani se jí rohlíky (Brötchen, v Rakousku Semmeln), na jihu preclíky (die Brezel) s bílou klobásou (die Weißwurst).' },
  { icon: '🎭', no: 'Karneval / Fasching', title: 'Masopust', text: 'V Kolíně, Mohuči a Düsseldorfu je karneval „pátým ročním obdobím“: začíná 11. 11. v 11:11 a vrcholí v únoru průvody. Pozdrav je „Alaaf!“ (Kolín) nebo „Helau!“ (Mohuč, Düsseldorf).' },
  { icon: '🏔️', no: 'Die Alpen', title: 'Alpy a Švýcarsko', text: 'Švýcarsko má čtyři úřední jazyky: němčinu, francouzštinu, italštinu a rétorománštinu. Asi 60 % lidí mluví německy. Švýcaři mají přímou demokracii a hlasují v referendech několikrát do roka.' },
  { icon: '🚲', no: 'Fahrradstadt', title: 'Na kole', text: 'Města jako Münster nebo Freiburg mají víc kol než aut. Na cyklostezce (der Radweg) nestůj, cyklisté zvoní a nemají slitování!' },
  { icon: '🛒', no: 'Bar oder mit Karte?', title: 'Hotovost', text: 'Němci mají stále rádi hotovost. V menších kavárnách nebo pekárnách se kartou platit nemusí dát. Na otázku „Bar oder mit Karte?“ se ptají skoro všude.' },
  { icon: '🌲', no: 'Wandern', title: 'Turistika', text: 'Němci a Rakušané milují pěší turistiku. V horách se lidé zdraví „Servus!“ nebo „Grüß Gott!“ a tykají si. Na chatě (die Hütte) dostaneš Kaiserschmarrn nebo Knödel.' },
  { icon: '🎓', no: 'Duales System', title: 'Učňovské vzdělání', text: 'Mnoho mladých se učí řemeslu v „duálním systému“: část týdne ve firmě, část ve škole. Učeň je der Azubi (Auszubildende). Řemeslníci jsou v Německu velmi vážení.' },
  { icon: '📚', no: 'Das Land der Dichter und Denker', title: 'Země básníků a myslitelů', text: 'Goethe, Schiller, Kafka (psal německy v Praze!), Rilke, Thomas Mann, Nietzsche, Kant. Mozart byl z Rakouska, Bach a Beethoven z Německa. Bratři Grimmové sebrali pohádky jako Sněhurka a Šípková Růženka.' },
  { icon: '🇨🇿', no: 'Nachbarn', title: 'Češi a němčina', text: 'Čeština převzala z němčiny stovky slov: šnek (Schnecke), taška (Tasche), šlágr (Schlager), flaška (Flasche), knedlík (Knödel), hajzl, fajn, šunka (Schinken). Mnoho z nich ti pomůže i při učení!' }
];
