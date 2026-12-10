/* =========================================================
   DATA 8 – dialogy A1–B2 a čtení B1/B2
   Všechny texty jsou napsané pro tuto aplikaci.
   Dialog: lines [kdo, německy, česky], questions [otázka, správně, špatně ×3]
   ========================================================= */

const DIALOGS = [
  {
    id: 'hallo', icon: '👋', week: 1, title: 'Těší mě!', no: 'Freut mich!',
    setting: 'Petra se na jazykovém kurzu v Lipsku seznamuje s Lukasem.',
    lines: [
      ['Lukas', 'Hallo! Ich bin Lukas. Wie heißt du?', 'Ahoj! Já jsem Lukas. Jak se jmenuješ?'],
      ['Petra', 'Hallo, Lukas! Ich heiße Petra.', 'Ahoj, Lukasi! Jmenuju se Petra.'],
      ['Lukas', 'Freut mich! Woher kommst du?', 'Těší mě! Odkud jsi?'],
      ['Petra', 'Ich komme aus Tschechien, aus Olmütz.', 'Jsem z Česka, z Olomouce.'],
      ['Lukas', 'Cool! Und was machst du hier in Leipzig?', 'Super! A co děláš tady v Lipsku?'],
      ['Petra', 'Ich arbeite hier als Ingenieurin. Und du?', 'Pracuju tu jako inženýrka. A ty?'],
      ['Lukas', 'Ich bin Student. Ich studiere Musik.', 'Jsem student. Studuju hudbu.'],
      ['Petra', 'Toll! Spielst du Klavier?', 'Paráda! Hraješ na klavír?'],
      ['Lukas', 'Nein, Gitarre. Bis später!', 'Ne, na kytaru. Zatím ahoj!']
    ],
    questions: [
      ['Odkud je Petra?', 'z Olomouce', 'z Lipska', 'z Prahy', 'z Brna'],
      ['Co dělá Petra?', 'je inženýrka', 'je studentka', 'je učitelka', 'je muzikantka'],
      ['Na co hraje Lukas?', 'na kytaru', 'na klavír', 'na housle', 'na nic']
    ]
  },
  {
    id: 'familie', icon: '👨‍👩‍👧', week: 2, title: 'Rodinné fotky', no: 'Familienfotos',
    setting: 'Petra ukazuje kolegyni Sabine fotky v mobilu.',
    lines: [
      ['Sabine', 'Wer ist das auf dem Foto?', 'Kdo je to na té fotce?'],
      ['Petra', 'Das ist meine Schwester Jana. Sie ist dreißig.', 'To je moje sestra Jana. Je jí třicet.'],
      ['Sabine', 'Und der Mann neben ihr?', 'A ten muž vedle ní?'],
      ['Petra', 'Das ist ihr Mann, Tomáš. Sie haben zwei Kinder.', 'To je její manžel Tomáš. Mají dvě děti.'],
      ['Sabine', 'Wie alt sind die Kinder?', 'Kolik je dětem?'],
      ['Petra', 'Der Sohn ist fünf und die Tochter ist drei.', 'Synovi je pět a dceři tři.'],
      ['Sabine', 'Süß! Hast du auch Geschwister in Deutschland?', 'Roztomilé! Máš sourozence i v Německu?'],
      ['Petra', 'Nein, meine ganze Familie wohnt in Tschechien.', 'Ne, celá moje rodina bydlí v Česku.']
    ],
    questions: [
      ['Kolik je Janě?', '30', '13', '5', '3'],
      ['Kolik dětí má Jana?', 'dvě', 'jedno', 'tři', 'žádné'],
      ['Kde bydlí Petřina rodina?', 'v Česku', 'v Německu', 'v Rakousku', 've Švýcarsku']
    ]
  },
  {
    id: 'cafe', icon: '☕', week: 3, title: 'V kavárně', no: 'Im Café',
    setting: 'Petra si objednává ve vídeňské kavárně.',
    lines: [
      ['Kellner', 'Grüß Gott! Was darf ich Ihnen bringen?', 'Dobrý den! Co Vám můžu přinést?'],
      ['Petra', 'Eine Melange und ein Stück Sachertorte, bitte.', 'Melange a kousek Sachrova dortu, prosím.'],
      ['Kellner', 'Mit Schlagobers?', 'Se šlehačkou?'],
      ['Petra', 'Ja, gern. Und ein Glas Wasser, bitte.', 'Ano, ráda. A sklenici vody, prosím.'],
      ['Kellner', 'Kommt sofort.', 'Hned to bude.'],
      ['Petra', 'Entschuldigung, ich möchte zahlen.', 'Promiňte, chtěla bych zaplatit.'],
      ['Kellner', 'Gern. Das macht 9,50 Euro.', 'Rád. Bude to 9,50 eur.'],
      ['Petra', 'Zehn Euro. Stimmt so.', 'Deset eur. To je dobré.'],
      ['Kellner', 'Danke vielmals! Schönen Tag noch!', 'Mockrát děkuju! Hezký den!']
    ],
    questions: [
      ['Jaký dort si Petra dá?', 'Sachrův dort', 'jablečný závin', 'cheesecake', 'žádný'],
      ['Co znamená „Schlagobers“?', 'šlehačka', 'mléko', 'cukr', 'zmrzlina'],
      ['Kolik dá Petra spropitné?', '50 centů', '1 euro', 'nic', '2 eura']
    ]
  },
  {
    id: 'wohnung', icon: '🏠', week: 4, title: 'Můj nový byt', no: 'Meine neue Wohnung',
    setting: 'Petra telefonuje s kamarádkou Mirkou o novém bytě.',
    lines: [
      ['Mirka', 'Und, wie ist die neue Wohnung?', 'Tak co, jaký je nový byt?'],
      ['Petra', 'Super! Sie ist nicht groß, aber sehr hell.', 'Super! Není velký, ale je moc světlý.'],
      ['Mirka', 'Wie viele Zimmer hat sie?', 'Kolik má pokojů?'],
      ['Petra', 'Zwei Zimmer, eine Küche und ein Bad mit Badewanne.', 'Dva pokoje, kuchyň a koupelnu s vanou.'],
      ['Mirka', 'Gibt es auch einen Balkon?', 'Je tam i balkon?'],
      ['Petra', 'Ja, einen kleinen Balkon. Da stehen schon meine Blumen.', 'Ano, malý balkon. Už tam mám kytky.'],
      ['Mirka', 'Und die Miete?', 'A nájem?'],
      ['Petra', 'Achthundert Euro warm. Das ist okay für München.', 'Osm set eur i se službami. Na Mnichov je to v pohodě.']
    ],
    questions: [
      ['Jaký je byt?', 'malý, ale světlý', 'velký a tmavý', 'starý a hlučný', 'velký a drahý'],
      ['Kolik má pokojů?', 'dva', 'jeden', 'tři', 'čtyři'],
      ['Kolik stojí nájem?', '800 € se službami', '800 € bez služeb', '1 800 €', '80 €']
    ]
  },
  {
    id: 'markt', icon: '🍎', week: 5, title: 'Na trhu', no: 'Auf dem Markt',
    setting: 'Petra nakupuje v sobotu na trhu ovoce a zeleninu.',
    lines: [
      ['Verkäuferin', 'Guten Morgen! Was darf\'s sein?', 'Dobré ráno! Co to bude?'],
      ['Petra', 'Ein Kilo Tomaten, bitte. Was kosten die Erdbeeren?', 'Kilo rajčat, prosím. Kolik stojí jahody?'],
      ['Verkäuferin', 'Die Schale kostet drei Euro. Sie sind ganz frisch.', 'Miska stojí tři eura. Jsou úplně čerstvé.'],
      ['Petra', 'Dann nehme ich zwei Schalen.', 'Tak si vezmu dvě misky.'],
      ['Verkäuferin', 'Gern. Sonst noch etwas?', 'Ráda. Ještě něco?'],
      ['Petra', 'Haben Sie auch Kartoffeln?', 'Máte i brambory?'],
      ['Verkäuferin', 'Leider nicht mehr, die sind heute schon ausverkauft.', 'Bohužel už ne, dnes jsou už vyprodané.'],
      ['Petra', 'Schade. Was macht das zusammen?', 'Škoda. Kolik to dělá dohromady?'],
      ['Verkäuferin', 'Neun Euro fünfzig, bitte.', 'Devět eur padesát, prosím.']
    ],
    questions: [
      ['Kolik stojí miska jahod?', '3 €', '2 €', '6 €', '9,50 €'],
      ['Proč Petra nekoupí brambory?', 'jsou vyprodané', 'jsou drahé', 'nejsou čerstvé', 'nechce je'],
      ['Kolik Petra platí?', '9,50 €', '6 €', '3 €', '19,50 €']
    ]
  },
  {
    id: 'termin', icon: '⏰', week: 6, title: 'Domluvíme se?', no: 'Wann hast du Zeit?',
    setting: 'Petra se domlouvá s Lukasem na kino.',
    lines: [
      ['Lukas', 'Hast du am Freitag Zeit? Wir könnten ins Kino gehen.', 'Máš v pátek čas? Mohli bychom jít do kina.'],
      ['Petra', 'Am Freitag arbeite ich bis sieben. Wann beginnt der Film?', 'V pátek pracuju do sedmi. Kdy začíná film?'],
      ['Lukas', 'Um halb acht.', 'V půl osmé.'],
      ['Petra', 'Das ist zu knapp. Geht es auch am Samstag?', 'To je moc natěsno. Šlo by to i v sobotu?'],
      ['Lukas', 'Ja, am Samstag läuft er um Viertel nach acht.', 'Ano, v sobotu ho dávají ve čtvrt na devět.'],
      ['Petra', 'Perfekt! Treffen wir uns um acht vor dem Kino?', 'Perfektní! Sejdeme se v osm před kinem?'],
      ['Lukas', 'Abgemacht! Ich kaufe die Karten online.', 'Platí! Koupím lístky online.']
    ],
    questions: [
      ['Proč Petra nemůže v pátek?', 'pracuje do sedmi', 'je nemocná', 'nemá peníze', 'jede domů'],
      ['V kolik začíná film v sobotu?', 've 20:15', 'v 19:30', 've 20:00', 've 21:15'],
      ['Co znamená „halb acht“?', 'půl osmé (7:30)', 'půl deváté (8:30)', 'osm hodin', 'osm třicet večer']
    ]
  },
  {
    id: 'weg', icon: '🗺️', week: 7, title: 'Kudy na nádraží?', no: 'Wie komme ich zum Bahnhof?',
    setting: 'Petra se v Curychu ptá na cestu.',
    lines: [
      ['Petra', 'Entschuldigung, wie komme ich zum Hauptbahnhof?', 'Promiňte, jak se dostanu na hlavní nádraží?'],
      ['Frau', 'Gehen Sie hier geradeaus bis zur Ampel.', 'Jděte tady rovně až k semaforu.'],
      ['Petra', 'Bis zur Ampel, okay.', 'K semaforu, dobře.'],
      ['Frau', 'Dann links in die Bahnhofstraße und immer weiter. Der Bahnhof ist am Ende der Straße.', 'Pak doleva do Bahnhofstrasse a pořád dál. Nádraží je na konci ulice.'],
      ['Petra', 'Ist es weit?', 'Je to daleko?'],
      ['Frau', 'Nein, etwa zehn Minuten zu Fuß. Sie können auch das Tram nehmen.', 'Ne, asi deset minut pěšky. Můžete jet i tramvají.'],
      ['Petra', 'Vielen Dank!', 'Mockrát děkuju!'],
      ['Frau', 'Gern geschehen! Merci und adieu!', 'Rádo se stalo! Díky a na shledanou!']
    ],
    questions: [
      ['Kam má Petra jít nejdřív?', 'rovně k semaforu', 'doleva', 'doprava', 'na tramvaj'],
      ['Jak dlouho to trvá pěšky?', 'asi 10 minut', 'asi hodinu', '2 minuty', '30 minut'],
      ['Čím je zajímavé „das Tram“?', 've Švýcarsku je tramvaj středního rodu', 'je to autobus', 'je to vlak', 'je to taxi']
    ]
  },
  {
    id: 'arzt', icon: '🩺', week: 8, title: 'Objednání k lékaři', no: 'Einen Termin vereinbaren',
    setting: 'Petra volá do ordinace.',
    lines: [
      ['Praxis', 'Praxis Dr. Fischer, Sie sprechen mit Frau Lange. Was kann ich für Sie tun?', 'Ordinace doktora Fischera, u telefonu Langeová. Co pro Vás můžu udělat?'],
      ['Petra', 'Guten Tag, mein Name ist Dvořák. Ich hätte gern einen Termin.', 'Dobrý den, jmenuji se Dvořáková. Chtěla bych se objednat.'],
      ['Praxis', 'Was haben Sie denn für Beschwerden?', 'A jaké máte potíže?'],
      ['Petra', 'Ich habe seit drei Tagen starke Rückenschmerzen.', 'Tři dny mě silně bolí záda.'],
      ['Praxis', 'Können Sie morgen um 9:15 Uhr kommen?', 'Můžete přijít zítra v 9:15?'],
      ['Petra', 'Ja, das passt. Muss ich etwas mitbringen?', 'Ano, to se hodí. Mám si něco přinést?'],
      ['Praxis', 'Bitte bringen Sie Ihre Versichertenkarte mit.', 'Přineste si prosím kartičku pojištěnce.'],
      ['Petra', 'Mache ich. Vielen Dank, auf Wiederhören!', 'To udělám. Mockrát děkuji, na slyšenou!']
    ],
    questions: [
      ['Co Petru bolí?', 'záda', 'hlava', 'zub', 'v krku'],
      ['Kdy má přijít?', 'zítra v 9:15', 'dnes v 9:15', 'zítra ve 3:15', 'za tři dny'],
      ['Proč Petra říká „auf Wiederhören“?', 'loučí se po telefonu', 'je to chyba', 'tak se loučí s lékařem osobně', 'znamená to „dobrou noc“']
    ]
  },
  {
    id: 'arbeit', icon: '💻', week: 9, title: 'První den v práci', no: 'Der erste Arbeitstag',
    setting: 'Petra začíná v nové firmě a kolega Jonas jí všechno ukazuje.',
    lines: [
      ['Jonas', 'Herzlich willkommen im Team! Ich zeige dir zuerst dein Büro.', 'Vítej v týmu! Nejdřív ti ukážu tvoji kancelář.'],
      ['Petra', 'Danke! Duzen wir uns hier alle?', 'Díky! Tykáme si tu všichni?'],
      ['Jonas', 'Ja, nur den Chef siezen die meisten.', 'Ano, jen šéfovi většina vyká.'],
      ['Petra', 'Gut zu wissen. Wann ist hier Mittagspause?', 'To je dobré vědět. Kdy je tu polední pauza?'],
      ['Jonas', 'Meistens gegen zwölf. Wir gehen oft zusammen in die Kantine.', 'Většinou kolem dvanácté. Často chodíme spolu do kantýny.'],
      ['Petra', 'Und wo ist die Kaffeemaschine?', 'A kde je kávovar?'],
      ['Jonas', 'In der Küche, gleich neben dem Kopierer. Der Kaffee ist gratis!', 'V kuchyňce, hned vedle kopírky. Káva je zadarmo!'],
      ['Petra', 'Super, dann fühle ich mich schon wie zu Hause.', 'Super, tak už se cítím jako doma.']
    ],
    questions: [
      ['Komu se ve firmě vyká?', 'šéfovi', 'všem', 'nikomu', 'zákazníkům'],
      ['Kdy je polední pauza?', 'kolem dvanácté', 'v jedenáct', 've dvě', 'není']
    ]
  },
  {
    id: 'freizeit', icon: '🚴', week: 10, title: 'Co o víkendu?', no: 'Was machst du am Wochenende?',
    setting: 'V pondělí ráno si Petra povídá s Jonasem o víkendu.',
    lines: [
      ['Jonas', 'Na, wie war dein Wochenende?', 'Tak co, jaký byl víkend?'],
      ['Petra', 'Sehr schön! Ich bin mit Freunden an den Starnberger See gefahren.', 'Moc hezký! Jela jsem s přáteli ke Starnberskému jezeru.'],
      ['Jonas', 'Habt ihr gebadet?', 'Koupali jste se?'],
      ['Petra', 'Ja, aber das Wasser war noch ziemlich kalt. Danach haben wir gegrillt.', 'Ano, ale voda byla ještě dost studená. Pak jsme grilovali.'],
      ['Jonas', 'Klingt toll. Ich habe leider nur geputzt und gelernt.', 'To zní skvěle. Já jsem bohužel jen uklízel a učil se.'],
      ['Petra', 'Wofür lernst du denn?', 'A na co se učíš?'],
      ['Jonas', 'Ich mache nächste Woche eine Prüfung für meinen Führerschein.', 'Příští týden dělám zkoušky na řidičák.'],
      ['Petra', 'Dann drücke ich dir die Daumen!', 'Tak ti držím palce!']
    ],
    questions: [
      ['Kam jela Petra?', 'k jezeru', 'do hor', 'k moři', 'do Prahy'],
      ['Co dělal Jonas?', 'uklízel a učil se', 'byl na výletě', 'koupal se', 'byl v kině'],
      ['Na co se Jonas učí?', 'na řidičák', 'na maturitu', 'na zkoušku z němčiny', 'na pohovor']
    ]
  },
  {
    id: 'reise', icon: '🏨', week: 11, title: 'V hotelu', no: 'Im Hotel',
    setting: 'Petra přijíždí do hotelu v Innsbrucku.',
    lines: [
      ['Rezeption', 'Guten Abend! Haben Sie reserviert?', 'Dobrý večer! Máte rezervaci?'],
      ['Petra', 'Ja, auf den Namen Dvořák. Ein Einzelzimmer für zwei Nächte.', 'Ano, na jméno Dvořáková. Jednolůžkový pokoj na dvě noci.'],
      ['Rezeption', 'Ach ja, hier. Zimmer 214 im zweiten Stock. Das Frühstück gibt es von sieben bis zehn.', 'Ano, tady. Pokoj 214 ve druhém patře. Snídaně je od sedmi do deseti.'],
      ['Petra', 'Gibt es WLAN im Zimmer?', 'Je na pokoji wifi?'],
      ['Rezeption', 'Ja, das Passwort steht auf der Karte.', 'Ano, heslo je na kartičce.'],
      ['Petra', 'Und bis wann muss ich auschecken?', 'A do kdy se musím odhlásit?'],
      ['Rezeption', 'Bis elf Uhr. Ihr Gepäck können Sie danach gern hier lassen.', 'Do jedenácti. Zavazadla tu pak klidně můžete nechat.'],
      ['Petra', 'Wunderbar, danke!', 'Skvělé, děkuji!']
    ],
    questions: [
      ['Na jak dlouho má Petra pokoj?', 'na dvě noci', 'na týden', 'na jednu noc', 'na tři noci'],
      ['V kterém patře je pokoj?', 've druhém', 'v prvním', 've čtrnáctém', 'v přízemí'],
      ['Do kdy se musí odhlásit?', 'do 11 hodin', 'do 10 hodin', 'do 7 hodin', 'do poledne']
    ]
  },
  {
    id: 'feiern', icon: '🎂', week: 12, title: 'Narozeninová oslava', no: 'Die Geburtstagsfeier',
    setting: 'Petra slaví narozeniny a přichází soused pan Schulz.',
    lines: [
      ['Herr Schulz', 'Alles Gute zum Geburtstag, Frau Dvořák! Hier, ein kleines Geschenk.', 'Všechno nejlepší k narozeninám, paní Dvořáková! Tady je malý dárek.'],
      ['Petra', 'Oh, vielen Dank! Das wäre doch nicht nötig gewesen.', 'Ó, mockrát děkuji! To přece nebylo nutné.'],
      ['Herr Schulz', 'Doch, doch! Wie feiern Sie denn?', 'Ale ano! A jak slavíte?'],
      ['Petra', 'Ein paar Freunde kommen heute Abend. Möchten Sie auch kommen?', 'Dnes večer přijde pár přátel. Nechcete přijít taky?'],
      ['Herr Schulz', 'Gern, wenn es nicht zu laut wird!', 'Rád, pokud to nebude moc hlučné!'],
      ['Petra', 'Keine Sorge, um zehn ist Ruhe. Es gibt tschechischen Kuchen!', 'Bez obav, v deset je klid. Bude český koláč!'],
      ['Herr Schulz', 'Dann komme ich auf jeden Fall!', 'Tak to přijdu určitě!']
    ],
    questions: [
      ['Co pan Schulz přinesl?', 'dárek', 'květiny', 'víno', 'nic'],
      ['Čeho se pan Schulz bojí?', 'hluku', 'psa', 'tmy', 'koláče'],
      ['Co bude na oslavě k jídlu?', 'český koláč', 'pizza', 'guláš', 'řízek']
    ]
  },
  /* ---------- Pokročilí (B1–B2) ---------- */
  {
    id: 'bewerbung', icon: '💼', level: 'B1', week: 25, title: 'Pracovní pohovor', no: 'Das Vorstellungsgespräch',
    setting: 'Petra má pohovor na místo projektové manažerky v Hamburku.',
    lines: [
      ['Frau Krüger', 'Schön, dass Sie da sind, Frau Dvořák. Erzählen Sie doch kurz etwas über sich.', 'Jsem ráda, že jste přišla, paní Dvořáková. Řekněte nám krátce něco o sobě.'],
      ['Petra', 'Gern. Ich habe in Brünn Maschinenbau studiert und arbeite seit sechs Jahren als Ingenieurin.', 'Ráda. Vystudovala jsem strojírenství v Brně a šest let pracuji jako inženýrka.'],
      ['Frau Krüger', 'Warum möchten Sie zu uns wechseln?', 'Proč chcete přejít k nám?'],
      ['Petra', 'Ich möchte mehr Verantwortung übernehmen und Projekte selbst leiten. Ihr Unternehmen ist dafür bekannt, dass es neue Mitarbeiter gut fördert.', 'Chtěla bych převzít víc odpovědnosti a sama vést projekty. Vaše firma je známá tím, že nové zaměstnance dobře podporuje.'],
      ['Frau Krüger', 'Was sind Ihre Stärken?', 'Jaké jsou Vaše silné stránky?'],
      ['Petra', 'Ich bin gut organisiert und behalte auch unter Zeitdruck den Überblick.', 'Jsem dobře zorganizovaná a i pod časovým tlakem si udržím přehled.'],
      ['Frau Krüger', 'Und Ihre Schwächen?', 'A Vaše slabé stránky?'],
      ['Petra', 'Manchmal bin ich zu perfektionistisch. Ich lerne aber, Aufgaben besser abzugeben.', 'Někdy jsem příliš perfekcionistická. Učím se ale lépe delegovat úkoly.'],
      ['Frau Krüger', 'Welche Gehaltsvorstellung haben Sie?', 'Jakou máte představu o platu?'],
      ['Petra', 'Ich stelle mir etwa 58.000 Euro brutto im Jahr vor.', 'Představuji si zhruba 58 000 eur hrubého ročně.'],
      ['Frau Krüger', 'Gut. Haben Sie noch Fragen an uns?', 'Dobře. Máte na nás ještě nějaké otázky?'],
      ['Petra', 'Ja: Gibt es die Möglichkeit, teilweise im Homeoffice zu arbeiten?', 'Ano: Je možné pracovat částečně z domova?'],
      ['Frau Krüger', 'Ja, zwei Tage pro Woche sind bei uns üblich. Wir melden uns bis Ende nächster Woche.', 'Ano, dva dny v týdnu jsou u nás běžné. Ozveme se do konce příštího týdne.']
    ],
    questions: [
      ['Co Petra vystudovala?', 'strojírenství', 'ekonomii', 'informatiku', 'medicínu'],
      ['Jakou slabinu Petra přiznává?', 'perfekcionismus', 'nedochvilnost', 'slabou němčinu', 'nervozitu'],
      ['Kolik dní z domova je ve firmě běžných?', 'dva dny týdně', 'žádný', 'celý týden', 'jeden den v měsíci']
    ]
  },
  {
    id: 'reklamation', icon: '📦', level: 'B1', week: 35, title: 'Reklamace', no: 'Die Reklamation',
    setting: 'Petra reklamuje v obchodě rozbitý vysavač.',
    lines: [
      ['Petra', 'Guten Tag. Ich habe vor zwei Wochen diesen Staubsauger hier gekauft, und er funktioniert nicht mehr.', 'Dobrý den. Před dvěma týdny jsem tu koupila tenhle vysavač a už nefunguje.'],
      ['Verkäufer', 'Das tut mir leid. Was genau ist denn das Problem?', 'To mě mrzí. V čem přesně je problém?'],
      ['Petra', 'Er geht nach ein paar Minuten einfach aus und lässt sich nicht wieder einschalten.', 'Po pár minutách se prostě vypne a nedá se znovu zapnout.'],
      ['Verkäufer', 'Haben Sie den Kassenbon dabei?', 'Máte s sebou účtenku?'],
      ['Petra', 'Ja, hier bitte.', 'Ano, tady prosím.'],
      ['Verkäufer', 'Wir können das Gerät zur Reparatur einschicken. Das dauert etwa drei Wochen.', 'Můžeme přístroj poslat do opravy. Trvá to asi tři týdny.'],
      ['Petra', 'Drei Wochen sind mir zu lang. Kann ich nicht ein neues Gerät bekommen oder mein Geld zurück?', 'Tři týdny jsou na mě moc dlouho. Nemohla bych dostat nový přístroj, nebo vrátit peníze?'],
      ['Verkäufer', 'Da das Gerät noch so neu ist, tauschen wir es Ihnen gern sofort um.', 'Protože je přístroj ještě tak nový, rádi Vám ho hned vyměníme.'],
      ['Petra', 'Wunderbar, das ist sehr kulant. Vielen Dank!', 'Skvělé, to je od Vás velmi vstřícné. Mockrát děkuji!']
    ],
    questions: [
      ['Kdy Petra vysavač koupila?', 'před dvěma týdny', 'před třemi týdny', 'včera', 'před rokem'],
      ['Co obchod nabídne nakonec?', 'okamžitou výměnu', 'opravu za 3 týdny', 'slevu', 'nic'],
      ['Co znamená „kulant“?', 'vstřícný, ochotný', 'drahý', 'pomalý', 'nepříjemný']
    ]
  },
  {
    id: 'diskussion', icon: '🗣️', level: 'B2', week: 46, title: 'Debata: auta ve městě', no: 'Diskussion: Autos in der Innenstadt',
    setting: 'Na zasedání městské rady debatují občané o zákazu aut v centru.',
    lines: [
      ['Moderator', 'Die Stadt plant, die Innenstadt ab nächstem Jahr für Autos zu sperren. Frau Dvořák, wie sehen Sie das?', 'Město plánuje od příštího roku uzavřít centrum pro auta. Paní Dvořáková, jak to vidíte?'],
      ['Petra', 'Ich halte das grundsätzlich für eine gute Idee. Die Luft würde sauberer und die Straßen wären sicherer, gerade für Kinder.', 'Obecně to považuji za dobrý nápad. Vzduch by byl čistší a ulice bezpečnější, zvlášť pro děti.'],
      ['Herr Brandt', 'Das mag sein, aber denken Sie an die Geschäfte! Wenn die Kunden nicht mehr mit dem Auto kommen können, kaufen sie im Einkaufszentrum am Stadtrand ein.', 'To možná, ale myslete na obchody! Když zákazníci nebudou moct přijet autem, budou nakupovat v nákupním centru na okraji města.'],
      ['Petra', 'Studien aus anderen Städten zeigen allerdings, dass Fußgängerzonen den Umsatz oft sogar steigern.', 'Studie z jiných měst ale ukazují, že pěší zóny obrat často dokonce zvyšují.'],
      ['Herr Brandt', 'Und was ist mit älteren Menschen, die nicht gut zu Fuß sind?', 'A co starší lidé, kteří špatně chodí?'],
      ['Petra', 'Das ist ein berechtigter Einwand. Man müsste den Nahverkehr ausbauen und Ausnahmen für Menschen mit Behinderung schaffen.', 'To je oprávněná námitka. Musela by se rozšířit městská doprava a vytvořit výjimky pro lidi s postižením.'],
      ['Moderator', 'Gäbe es einen Kompromiss?', 'Existoval by nějaký kompromis?'],
      ['Herr Brandt', 'Vielleicht könnte man das Ganze erst einmal ein Jahr lang testen.', 'Možná by se to celé dalo nejdřív rok testovat.'],
      ['Petra', 'Damit wäre ich einverstanden, vorausgesetzt, die Ergebnisse werden danach öffentlich ausgewertet.', 'S tím bych souhlasila za předpokladu, že se výsledky potom veřejně vyhodnotí.']
    ],
    questions: [
      ['Čeho se bojí pan Brandt?', 'že obchody přijdou o zákazníky', 'znečištění', 'nehod', 'zdražení jízdenek'],
      ['Jakou námitku Petra uzná?', 'starší lidé špatně chodí', 'obchody zkrachují', 'auta jsou levnější', 'nikdo nebude chodit do centra'],
      ['Na čem se nakonec shodnou?', 'na ročním zkušebním provozu', 'na okamžitém zákazu', 'na tom, že se nic nezmění', 'na nových parkovištích']
    ]
  },
  {
    id: 'wg', icon: '🛋️', level: 'B2', week: 41, title: 'Konflikt ve spolubydlení', no: 'Ärger in der WG',
    setting: 'Petra řeší se spolubydlícím Maxem, kdo uklízí.',
    lines: [
      ['Petra', 'Max, hast du kurz Zeit? Ich müsste mal was ansprechen.', 'Maxi, máš chvilku? Potřebovala bych něco probrat.'],
      ['Max', 'Klar, worum geht\'s?', 'Jasně, o co jde?'],
      ['Petra', 'Um die Küche. Ich habe das Gefühl, dass ich in letzter Zeit fast allein putze.', 'O kuchyň. Mám pocit, že poslední dobou uklízím skoro sama.'],
      ['Max', 'Echt? Mir ist das gar nicht so aufgefallen. Ich hatte halt viel Stress mit der Uni.', 'Fakt? Mně to vůbec tak nepřišlo. Měl jsem prostě hodně stresu ve škole.'],
      ['Petra', 'Das verstehe ich ja, aber wenn das Geschirr tagelang herumsteht, nervt mich das schon.', 'Tomu rozumím, ale když nádobí stojí kolem celé dny, to mě fakt štve.'],
      ['Max', 'Okay, da hast du recht. Wie wär\'s mit einem Putzplan?', 'Dobře, v tom máš pravdu. Co takhle rozpis úklidu?'],
      ['Petra', 'Gute Idee. Jeder ist abwechselnd eine Woche für Küche und Bad zuständig.', 'Dobrý nápad. Každý bude střídavě týden zodpovědný za kuchyň a koupelnu.'],
      ['Max', 'Abgemacht. Und als Entschuldigung koche ich heute Abend für uns.', 'Platí. A jako omluvu dnes večer uvařím pro nás oba.'],
      ['Petra', 'Da sage ich nicht nein!', 'K tomu neřeknu ne!']
    ],
    questions: [
      ['Na co si Petra stěžuje?', 'že uklízí skoro sama', 'že Max je hlučný', 'že Max neplatí nájem', 'že Max kouří'],
      ['Jak Max vysvětluje svoje chování?', 'měl stres ve škole', 'byl nemocný', 'nebyl doma', 'neumí uklízet'],
      ['Jak problém vyřeší?', 'rozpisem úklidu', 'novým spolubydlícím', 'uklízečkou', 'Petra se odstěhuje']
    ]
  }
];

/* ---------- Čtení B1 a B2 (kind: 'adv') ---------- */
TEXTS.push(
  {
    id: 'pendeln', kind: 'adv', level: 'B1', icon: '🚆',
    title: 'Za prací přes hranice', no: 'Pendeln über die Grenze',
    intro: 'Tisíce Čechů jezdí každý den za prací do Německa nebo Rakouska. Jak takový den vypadá?',
    paras: [
      [['Jeden Morgen um halb fünf klingelt bei Martina der Wecker.', 'Každé ráno v půl páté zvoní Martině budík.'], ['Sie wohnt in Cheb und arbeitet als Pflegerin in einem Krankenhaus in Marktredwitz.', 'Bydlí v Chebu a pracuje jako ošetřovatelka v nemocnici v Marktredwitzu.'], ['Die Fahrt dauert mit dem Auto etwa vierzig Minuten.', 'Cesta autem trvá asi čtyřicet minut.']],
      [['Martina ist eine von vielen tausend Grenzpendlern.', 'Martina je jednou z mnoha tisíc přeshraničních pendlerů.'], ['In Deutschland verdient sie deutlich mehr als in Tschechien, wohnen bleibt sie aber zu Hause.', 'V Německu vydělává výrazně víc než v Česku, ale bydlet zůstává doma.'], ['„Die Mieten in Bayern könnte ich mir gar nicht leisten“, sagt sie.', '„Nájmy v Bavorsku bych si vůbec nemohla dovolit,“ říká.']],
      [['Am Anfang war die Sprache das größte Problem.', 'Na začátku byla největším problémem řeč.'], ['Im Schulunterricht hatte sie zwar Deutsch gelernt, aber den fränkischen Dialekt der Patienten verstand sie kaum.', 'Ve škole se sice učila německy, ale franskému nářečí pacientů skoro nerozuměla.'], ['Inzwischen sagt sie selbst manchmal „Servus“ statt „Hallo“.', 'Mezitím sama občas říká „Servus“ místo „Hallo“.']],
      [['Das Pendeln hat aber auch Nachteile.', 'Dojíždění má ale i nevýhody.'], ['Im Winter sind die Straßen oft glatt, und für Hobbys bleibt wenig Zeit.', 'V zimě jsou silnice často kluzké a na koníčky zbývá málo času.'], ['Trotzdem möchte Martina nicht tauschen: „Ich habe das Beste aus beiden Ländern.“', 'Přesto by Martina neměnila: „Mám to nejlepší z obou zemí.“']]
    ],
    gloss: [['der Grenzpendler', 'přeshraniční pendler'], ['die Pflegerin', 'ošetřovatelka'], ['deutlich', 'výrazně'], ['sich etwas leisten', 'dovolit si něco (finančně)'], ['zwar …, aber', 'sice …, ale'], ['inzwischen', 'mezitím, dnes už'], ['glatt', 'kluzký'], ['tauschen', 'vyměnit, měnit']],
    questions: [
      ['Kde Martina bydlí?', 'v Chebu', 'v Marktredwitzu', 'v Mnichově', 'v Plzni'],
      ['Proč se nestěhuje do Německa?', 'nájmy jsou tam moc drahé', 'nemá tam přátele', 'nemluví německy', 'nechce tam pracovat'],
      ['Co bylo na začátku nejtěžší?', 'nářečí pacientů', 'cesta autem', 'práce v noci', 'kolegové']
    ],
    note: 'Česko-německé a česko-rakouské pohraničí patří k regionům s nejvíce pendlery v Evropě. Kdo pracuje v Německu, platí tam obvykle daně i sociální a zdravotní pojištění.'
  },
  {
    id: 'muelltrennung', kind: 'adv', level: 'B1', icon: '♻️',
    title: 'Mistři v třídění', no: 'Weltmeister im Mülltrennen',
    intro: 'Proč mají Němci doma tolik košů a co znamená žlutý pytel?',
    paras: [
      [['Wer nach Deutschland zieht, wundert sich oft über die vielen Mülltonnen im Hof.', 'Kdo se přestěhuje do Německa, často se diví množství popelnic na dvoře.'], ['Es gibt eine blaue Tonne für Papier, eine gelbe für Verpackungen, eine braune für Bioabfall und eine graue für den Restmüll.', 'Je tu modrá popelnice na papír, žlutá na obaly, hnědá na bioodpad a šedá na směsný odpad.']],
      [['Glas wirft man nicht in die Tonne, sondern bringt es zum Container – getrennt nach Weiß-, Grün- und Braunglas.', 'Sklo se nehází do popelnice, ale nosí se do kontejneru – rozdělené na bílé, zelené a hnědé.'], ['Wer abends nach acht Uhr Flaschen einwirft, bekommt schnell Ärger mit den Nachbarn, denn dann gilt Ruhezeit.', 'Kdo hází láhve po osmé večer, má rychle problémy se sousedy, protože pak platí doba klidu.']],
      [['Viele Flaschen und Dosen landen aber gar nicht im Müll.', 'Spousta lahví a plechovek ale v odpadu vůbec neskončí.'], ['Auf sie zahlt man Pfand, meistens 25 Cent, und bekommt das Geld im Supermarkt zurück.', 'Platí se na ně záloha, většinou 25 centů, a peníze se vrací v supermarketu.'], ['Deshalb sieht man in deutschen Städten kaum Flaschen auf der Straße.', 'Proto v německých městech skoro neuvidíte láhve na ulici.']],
      [['Kritiker sagen allerdings, dass ein Teil des sortierten Mülls am Ende doch verbrannt wird.', 'Kritici ovšem říkají, že část vytříděného odpadu se nakonec stejně spálí.'], ['Noch besser sei es deshalb, Müll gar nicht erst entstehen zu lassen.', 'Ještě lepší je proto odpad vůbec nevytvářet.']]
    ],
    gloss: [['sich wundern über', 'divit se čemu'], ['die Verpackung', 'obal'], ['der Restmüll', 'směsný odpad'], ['einwerfen', 'vhodit'], ['der Ärger', 'problémy, zlost'], ['das Pfand', 'záloha'], ['verbrennen', 'spálit'], ['entstehen', 'vzniknout']],
    questions: [
      ['Kam patří obaly?', 'do žluté popelnice', 'do modré', 'do hnědé', 'do šedé'],
      ['Proč se nemají házet láhve po osmé večer?', 'kvůli době klidu', 'kontejner je zavřený', 'je to zakázané zákonem', 'kvůli tmě'],
      ['Kolik bývá záloha na láhev?', '25 centů', '5 centů', '1 euro', '50 centů']
    ],
    note: 'Pravidla se liší podle města i spolkové země. V Rakousku a ve Švýcarsku se třídí podobně; ve Švýcarsku se za směsný odpad platí přes speciální placené pytle.'
  },
  {
    id: 'kaffeehaus', kind: 'adv', level: 'B1', icon: '☕',
    title: 'Vídeňská kavárna', no: 'Das Wiener Kaffeehaus',
    intro: 'Proč se ve Vídni na kávu nikdo nespěchá.',
    paras: [
      [['Das Wiener Kaffeehaus ist mehr als ein Ort, an dem man Kaffee trinkt.', 'Vídeňská kavárna je víc než místo, kde se pije káva.'], ['Seit 2011 gehört die Wiener Kaffeehauskultur sogar zum immateriellen Kulturerbe Österreichs.', 'Od roku 2011 patří vídeňská kavárenská kultura dokonce k nehmotnému kulturnímu dědictví Rakouska.']],
      [['Typisch sind Marmortische, Thonet-Stühle und Zeitungen, die in Holzhaltern hängen.', 'Typické jsou mramorové stolky, thonetky a noviny zavěšené v dřevěných držácích.'], ['Wer einen Kaffee bestellt, bekommt immer ein Glas Wasser dazu.', 'Kdo si objedná kávu, dostane k ní vždy sklenici vody.'], ['Und niemand schaut böse, wenn man stundenlang bei einer einzigen Melange sitzt.', 'A nikdo se nemračí, když člověk celé hodiny sedí u jediné melange.']],
      [['Um 1900 waren Kaffeehäuser wie das Café Central Treffpunkte für Schriftsteller, Künstler und Politiker.', 'Kolem roku 1900 byly kavárny jako Café Central místem setkávání spisovatelů, umělců a politiků.'], ['Manche hatten dort sogar ihre Post zugestellt bekommen.', 'Někteří si tam dokonce nechávali doručovat poštu.']],
      [['Wer bestellen möchte, sollte die Sprache kennen: Ein „Verlängerter“ ist ein Espresso mit heißem Wasser, ein „Einspänner“ ein Mokka mit viel Schlagobers.', 'Kdo si chce objednat, měl by znát jazyk: „Verlängerter“ je espresso s horkou vodou, „Einspänner“ moka se spoustou šlehačky.'], ['Und der Kellner heißt traditionell „Herr Ober“.', 'A číšníkovi se tradičně říká „Herr Ober“.']]
    ],
    gloss: [['das Kulturerbe', 'kulturní dědictví'], ['der Marmor', 'mramor'], ['stundenlang', 'celé hodiny'], ['der Treffpunkt', 'místo setkání'], ['der Schriftsteller', 'spisovatel'], ['zustellen', 'doručit'], ['das Schlagobers', 'šlehačka (rak.)']],
    questions: [
      ['Co dostanete vždy ke kávě?', 'sklenici vody', 'sušenku', 'noviny', 'cukr'],
      ['Co je „Einspänner“?', 'moka se šlehačkou', 'espresso s vodou', 'čaj', 'kakao'],
      ['Jak se tradičně oslovuje číšník?', 'Herr Ober', 'Herr Kellner', 'Chef', 'Meister']
    ],
    note: 'Česká kavárenská tradice (pražská Slavia, Louvre) má stejné kořeny jako vídeňská – obě vyrostly v rakousko-uherské monarchii.'
  },
  {
    id: 'homeoffice', kind: 'adv', level: 'B2', icon: '🏡',
    title: 'Práce z domova', no: 'Homeoffice – Segen oder Fluch?',
    intro: 'Práce z domova se stala běžnou. Výzkumy ale ukazují, že to není jen výhra.',
    paras: [
      [['Was vor einigen Jahren noch als Privileg galt, ist für viele Büroangestellte inzwischen selbstverständlich: das Arbeiten von zu Hause aus.', 'To, co se před několika lety považovalo za výsadu, je pro mnoho kancelářských zaměstnanců dnes samozřejmostí: práce z domova.'], ['Laut Umfragen arbeitet in Deutschland etwa ein Viertel der Beschäftigten zumindest teilweise im Homeoffice.', 'Podle průzkumů pracuje v Německu zhruba čtvrtina zaměstnanců alespoň částečně z domova.']],
      [['Die Vorteile liegen auf der Hand: Der Arbeitsweg entfällt, man kann sich die Zeit flexibler einteilen und Familie und Beruf leichter vereinbaren.', 'Výhody jsou nasnadě: odpadá cesta do práce, člověk si může čas rozvrhnout pružněji a snadněji sladit rodinu a práci.'], ['Viele berichten zudem, dass sie sich zu Hause besser konzentrieren können als im Großraumbüro.', 'Mnozí navíc uvádějí, že se doma soustředí lépe než v open spacu.']],
      [['Allerdings verschwimmen die Grenzen zwischen Arbeit und Freizeit.', 'Hranice mezi prací a volným časem se ovšem stírají.'], ['Wer abends noch schnell E-Mails beantwortet, schaltet nie richtig ab.', 'Kdo večer ještě rychle odpovídá na e-maily, nikdy pořádně nevypne.'], ['Hinzu kommt, dass der informelle Austausch mit Kollegen fehlt, der oft zu neuen Ideen führt.', 'K tomu chybí neformální výměna s kolegy, která často vede k novým nápadům.']],
      [['Viele Unternehmen setzen deshalb auf hybride Modelle, bei denen die Mitarbeiter einige Tage im Büro und einige zu Hause verbringen.', 'Mnoho firem proto sází na hybridní modely, kdy zaměstnanci tráví několik dní v kanceláři a několik doma.'], ['Ob sich dieses Modell langfristig durchsetzt, bleibt abzuwarten.', 'Zda se tento model dlouhodobě prosadí, se teprve ukáže.']]
    ],
    gloss: [['der Segen / der Fluch', 'požehnání / prokletí'], ['gelten als', 'být považován za'], ['selbstverständlich', 'samozřejmý'], ['auf der Hand liegen', 'být nasnadě'], ['entfallen', 'odpadnout'], ['verschwimmen', 'rozmazat se, stírat se'], ['abschalten', 'vypnout (si)'], ['sich durchsetzen', 'prosadit se']],
    questions: [
      ['Kolik zaměstnanců v Německu pracuje aspoň částečně z domova?', 'asi čtvrtina', 'asi polovina', 'téměř všichni', 'asi desetina'],
      ['Jaký problém text zmiňuje?', 'stírají se hranice mezi prací a volnem', 'práce z domova je drahá', 'internet je pomalý', 'šéfové to zakazují'],
      ['Na co firmy sázejí?', 'na hybridní modely', 'na zákaz práce z domova', 'na práci jen z domova', 'na kratší pracovní dobu']
    ],
    note: 'Všimni si konstrukce „bleibt abzuwarten“ (teprve se ukáže) a nepřímé řeči: typický styl novinových článků na B2.'
  },
  {
    id: 'dialekte', kind: 'adv', level: 'B2', icon: '🗺️',
    title: 'Jedna řeč, mnoho nářečí', no: 'Eine Sprache, viele Dialekte',
    intro: 'Proč Bavor a Hamburčan někdy nerozumí jeden druhému a Švýcaři mluví „jinou“ němčinou.',
    paras: [
      [['Deutsch ist eine plurizentrische Sprache: Es gibt nicht nur ein richtiges Deutsch, sondern drei Standardvarietäten – die deutsche, die österreichische und die Schweizer.', 'Němčina je pluricentrický jazyk: neexistuje jen jedna správná němčina, ale tři spisovné varianty – německá, rakouská a švýcarská.'], ['So sagt man in Österreich „Jänner“ statt „Januar“ und in der Schweiz „Velo“ statt „Fahrrad“.', 'Tak se v Rakousku říká „Jänner“ místo „Januar“ a ve Švýcarsku „Velo“ místo „Fahrrad“.']],
      [['Daneben gibt es zahlreiche Dialekte, die sich zum Teil stark unterscheiden.', 'Vedle toho existuje mnoho nářečí, která se zčásti silně liší.'], ['Ein Plattdeutsch sprechender Fischer aus Ostfriesland und eine Bäuerin aus dem Allgäu würden sich ohne Hochdeutsch kaum verständigen können.', 'Rybář z Východního Fríska mluvící dolnoněmecky a selka z Allgäu by se bez spisovné němčiny skoro nedorozuměli.']],
      [['Besonders auffällig ist die Lage in der Deutschschweiz.', 'Obzvlášť nápadná je situace v německy mluvícím Švýcarsku.'], ['Im Alltag spricht dort fast jeder Schweizerdeutsch, auch im Fernsehen und im Büro, während man Hochdeutsch vor allem schreibt.', 'V běžném životě tam skoro každý mluví švýcarskou němčinou, i v televizi a v kanceláři, zatímco spisovnou němčinou se hlavně píše.'], ['Fachleute sprechen von einer Diglossie.', 'Odborníci mluví o diglosii.']],
      [['Lange galten Dialekte als ungebildet, doch das hat sich geändert.', 'Dlouho byla nářečí považována za nevzdělaná, to se ale změnilo.'], ['Heute sind viele Menschen stolz auf ihre regionale Sprache, und Dialektbands füllen Konzerthallen.', 'Dnes je mnoho lidí hrdých na svou regionální řeč a nářeční kapely plní koncertní sály.'], ['Für Lernende gilt trotzdem: Mit gutem Hochdeutsch kommt man überall zurecht.', 'Pro studující přesto platí: s dobrou spisovnou němčinou se člověk domluví všude.']]
    ],
    gloss: [['plurizentrisch', 'pluricentrický (s více centry)'], ['die Varietät', 'varianta jazyka'], ['zahlreich', 'četný'], ['sich verständigen', 'dorozumět se'], ['auffällig', 'nápadný'], ['der Fachmann (pl. Fachleute)', 'odborník'], ['ungebildet', 'nevzdělaný'], ['zurechtkommen', 'poradit si, obstát']],
    questions: [
      ['Jak se ve Švýcarsku řekne jízdní kolo?', 'Velo', 'Rad', 'Bike', 'Jänner'],
      ['Co je pro Švýcarsko typické?', 'mluví se nářečím, píše spisovně', 'nikdo nemluví nářečím', 'píše se nářečím, mluví spisovně', 'mluví se jen francouzsky'],
      ['Jaká rada platí pro studující?', 'se spisovnou němčinou se domluvíš všude', 'musíš se naučit všechna nářečí', 'nářečí je důležitější než spisovná řeč', 'raději se uč švýcarštinu']
    ],
    note: 'I čeština zná rozdíl mezi spisovnou a obecnou češtinou. Ve Švýcarsku je ale propast mezi nářečím a spisovnou řečí mnohem větší.'
  },
  {
    id: 'mauer', kind: 'adv', level: 'B2', icon: '🧱',
    title: 'Pád Berlínské zdi', no: 'Der Fall der Mauer',
    intro: 'Noc z 9. na 10. listopadu 1989 změnila Evropu – a začala jedním zmateným prohlášením.',
    paras: [
      [['Am Abend des 9. November 1989 trat Günter Schabowski, ein Mitglied der DDR-Führung, vor die Presse.', 'Večer 9. listopadu 1989 předstoupil před novináře Günter Schabowski, člen vedení NDR.'], ['Er verlas eine neue Reiseregelung, die eigentlich erst am nächsten Tag gelten sollte.', 'Přečetl nové předpisy o cestování, které měly ve skutečnosti platit až od dalšího dne.']],
      [['Auf die Frage eines Journalisten, ab wann die Regelung gelte, antwortete er sichtlich unsicher: „Das tritt nach meiner Kenntnis … ist das sofort, unverzüglich.“', 'Na otázku novináře, od kdy předpis platí, odpověděl viditelně nejistě: „Podle mých informací to vstupuje… je to okamžitě, neprodleně.“'], ['Die Nachricht verbreitete sich in Windeseile über Radio und Fernsehen.', 'Zpráva se bleskově rozšířila rozhlasem a televizí.']],
      [['Tausende Ost-Berliner strömten noch in derselben Nacht zu den Grenzübergängen.', 'Tisíce východních Berlíňanů se ještě téže noci hrnuly k hraničním přechodům.'], ['Die überforderten Grenzsoldaten wussten nicht, was sie tun sollten, und öffneten schließlich die Schlagbäume.', 'Přetížení pohraničníci nevěděli, co mají dělat, a nakonec otevřeli závory.']],
      [['Menschen aus Ost und West lagen sich weinend in den Armen und tanzten auf der Mauer.', 'Lidé z Východu a Západu si plakali v náručí a tančili na zdi.'], ['Weniger als ein Jahr später, am 3. Oktober 1990, wurde Deutschland wiedervereinigt.', 'O necelý rok později, 3. října 1990, bylo Německo znovu sjednoceno.'], ['Der 3. Oktober ist seitdem Nationalfeiertag.', 'Třetí říjen je od té doby státním svátkem.']]
    ],
    gloss: [['die DDR', 'NDR (Německá demokratická republika)'], ['die Regelung', 'úprava, předpis'], ['verlesen', 'přečíst (nahlas, úředně)'], ['unverzüglich', 'neprodleně'], ['in Windeseile', 'bleskově'], ['strömen', 'proudit, hrnout se'], ['überfordert', 'přetížený'], ['der Schlagbaum', 'závora'], ['wiedervereinigen', 'znovu sjednotit']],
    questions: [
      ['Co Schabowski přečetl?', 'nové předpisy o cestování', 'konec NDR', 'zprávu o volbách', 'otevření nového přechodu'],
      ['Od kdy měl předpis původně platit?', 'až od dalšího dne', 'okamžitě', 'od příštího roku', 'od 3. října'],
      ['Kdy bylo Německo sjednoceno?', '3. října 1990', '9. listopadu 1989', '1. ledna 1990', '17. listopadu 1989']
    ],
    note: 'Jen o osm dní později, 17. listopadu 1989, začala sametová revoluce v Československu. V roce 1989 utíkaly tisíce východních Němců přes západoněmecké velvyslanectví v Praze.'
  }
);
