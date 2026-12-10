/* =========================================================
   DATA 11 – závěrečné testy A1–B2 (stavba podle Goethe-Zertifikat)
   Zdroje informací o zkouškách: goethe.de (Start Deutsch 1, Goethe-Zertifikat A2, B1, B2 –
   popis zkoušky a Durchführungsbestimmungen). Texty a úlohy jsou vlastní, napsané pro tuto aplikaci.
   gap: [věta, správně, špatně ×3, vysvětlení]
   ========================================================= */
const LEVEL_EXAMS = {
  A1: {
    name: 'Závěrečný test A1', words: 4, gaps: 4, prep: 0, adj: 0, pron: 1, idioms: 0, plays: 2, slow: true,
    writeLen: '20–40 slov', time: 20,
    read: [
      { title: 'Zettel an der Tür', text: 'Hallo Tim! Ich bin nicht zu Hause. Ich bin beim Arzt und komme um fünf Uhr zurück. Der Schlüssel ist bei Frau Meier im ersten Stock. Im Kühlschrank ist Pizza. Bis später, Mama',
        q: [['Kde je máma?', 'u lékaře', 'v práci', 'v obchodě', 'u paní Meierové'], ['Kdy se vrátí?', 'v 5 hodin', 've 3 hodiny', 'v 1 hodinu', 'zítra'], ['Kde je klíč?', 'u sousedky v 1. patře', 'pod rohožkou', 'v lednici', 'u Tima']] },
      { title: 'Einladung', text: 'Liebe Anna, am Samstag habe ich Geburtstag. Ich werde dreißig! Die Party ist bei mir in der Gartenstraße 8, um 19 Uhr. Es gibt Essen und Musik. Kommst du? Bitte schreib mir eine SMS. Liebe Grüße, Lena',
        q: [['Kolik let bude Lena?', '30', '13', '20', '40'], ['Kdy je oslava?', 'v sobotu v 19 h', 'v neděli v 19 h', 'v sobotu v 9 h', 'v pátek v 19 h'], ['Jak má Anna odpovědět?', 'SMS', 'e-mailem', 'zavolat', 'dopisem']] },
      { title: 'Supermarkt Frischmarkt', text: 'Öffnungszeiten: Montag bis Freitag 7 bis 20 Uhr, Samstag 8 bis 18 Uhr, Sonntag geschlossen. Angebote diese Woche: Milch 0,99 Euro, Äpfel 1,99 Euro pro Kilo, Brot 2,50 Euro.',
        q: [['Kdy je obchod zavřený?', 'v neděli', 'v sobotu', 'v pondělí', 'nikdy'], ['Kolik stojí kilo jablek?', '1,99 €', '0,99 €', '2,50 €', '1,90 €'], ['V kolik se otevírá v sobotu?', 'v 8', 'v 7', 'v 18', 've 20']] }
    ],
    listen: [
      { text: 'Hallo, ich heiße Sofia. Ich komme aus Italien, aber ich wohne jetzt in Köln. Ich bin Lehrerin.',
        q: [['Odkud je Sofia?', 'z Itálie', 'z Kolína', 'ze Španělska', 'z Česka'], ['Co dělá?', 'je učitelka', 'je lékařka', 'studuje', 'je kuchařka']] },
      { text: 'Der Bus zum Bahnhof fährt von Haltestelle drei. Der nächste Bus kommt in fünf Minuten.',
        q: [['Odkud jede autobus?', 'ze zastávky 3', 'ze zastávky 5', 'z nádraží', 'z letiště'], ['Kdy jede další?', 'za 5 minut', 'za 3 minuty', 'za 15 minut', 'za hodinu']] },
      { text: 'Einen Kaffee und ein Croissant, bitte. – Das macht vier Euro zwanzig. – Kann ich mit Karte zahlen? – Ja, natürlich.',
        q: [['Co si objednává?', 'kávu a croissant', 'čaj a dort', 'kávu a sendvič', 'dvě kávy'], ['Kolik to stojí?', '4,20 €', '2,40 €', '4,02 €', '14,20 €']] },
      { text: 'Heute ist Montag. Ich arbeite von neun bis fünf. Nach der Arbeit gehe ich schwimmen.',
        q: [['Jaký je dnes den?', 'pondělí', 'neděle', 'pátek', 'středa'], ['Co bude dělat po práci?', 'plavat', 'nakupovat', 'vařit', 'spát']] }
    ],
    gap: [
      ['Ich ___ Anna.', 'heiße', 'heißt', 'heißen', 'heiß', 'ich heiße, du heißt, er heißt.'],
      ['Wo ___ du?', 'wohnst', 'wohne', 'wohnt', 'wohnen', 'du → koncovka -st: du wohnst.'],
      ['Das ist ___ Tisch.', 'der', 'die', 'das', 'den', 'Tisch je mužského rodu: der Tisch.'],
      ['Ich habe ___ Bruder.', 'einen', 'ein', 'eine', 'einem', 'haben + 4. pád, mužský rod: einen Bruder.'],
      ['___ heißt du?', 'Wie', 'Wo', 'Wann', 'Wer', 'Jak se jmenuješ? = Wie heißt du?'],
      ['Heute ___ ich nicht arbeiten.', 'muss', 'musst', 'müssen', 'gemusst', 'Způsobové sloveso: ich muss + infinitiv na konci.'],
      ['Morgen ___ ich nach Wien.', 'fahre', 'fahren', 'fährt', 'gefahren', 'Sloveso na 2. místě: Morgen fahre ich…'],
      ['Ich trinke ___ Kaffee.', 'keinen', 'nicht', 'kein', 'keine', 'Zápor podstatného jména: kein; der Kaffee ve 4. pádě → keinen.']
    ],
    write: [
      { task: 'Napiš krátký vzkaz kamarádovi: sedíš v kavárně, ať přijde. Napiš, kde jsi a do kolika tam budeš.',
        model: 'Hallo Jonas! Ich bin im Café am Bahnhof. Kommst du auch? Ich bin bis fünf Uhr hier. Der Kuchen ist sehr gut! Liebe Grüße, Petra' },
      { task: 'Napiš pár vět o sobě: jak se jmenuješ, odkud jsi, kde bydlíš a jakými jazyky mluvíš.',
        model: 'Hallo! Ich heiße Petra. Ich komme aus Tschechien. Jetzt wohne ich in Dresden. Ich spreche Tschechisch und Englisch und ich lerne Deutsch.' }
    ],
    speak: [
      ['Představ se: jméno, věk, odkud jsi, kde bydlíš, jakými jazyky mluvíš a co děláš (jako u zkoušky Start Deutsch 1).', 'Ich heiße Petra Dvořák. Ich bin zweiunddreißig Jahre alt. Ich komme aus Tschechien, aber jetzt wohne ich in Dresden. Ich spreche Tschechisch, Englisch und ein bisschen Deutsch. Ich arbeite in einem Café. Meine Hobbys sind Lesen und Schwimmen.'],
      ['Požádej o něco: chceš si u souseda půjčit deštník a zeptej se, kdy otevírá pošta.', 'Entschuldigung, können Sie mir bitte Ihren Regenschirm leihen? Ich bringe ihn morgen zurück. Und wann öffnet die Post? Vielen Dank!']
    ],
    checks: ['Pozdrav a podpis', 'Krátké celé věty se slovesem na 2. místě', 'Podstatná jména s velkým písmenem', 'Aspoň 20 slov', 'Odpověděla jsi na všechno ze zadání']
  },
  A2: {
    name: 'Závěrečný test A2', words: 4, gaps: 3, prep: 2, adj: 2, pron: 1, idioms: 0, plays: 2, slow: true,
    writeLen: '30–50 slov', time: 25,
    read: null, listen: null, write: null, /* doplní se z EXAM_READ, EXAM_LISTEN, EXAM_WRITE */
    gap: [
      ['Gestern ___ ich im Kino.', 'war', 'bin', 'habe', 'sein', 'Gestern = včera → minulý čas: ich war.'],
      ['Ich ___ letztes Jahr nach Spanien gefahren.', 'bin', 'habe', 'war', 'hatte', 'Pohyb z místa na místo → Perfekt se sein: ich bin gefahren.'],
      ['Ich habe gestern einen Film ___.', 'gesehen', 'gesieht', 'sehen', 'gesehnt', 'sehen → gesehen.'],
      ['Ich komme nicht, ___ ich krank bin.', 'weil', 'denn', 'aber', 'oder', 'weil = protože, sloveso jde na konec.'],
      ['Ich weiß nicht, ___ er heute kommt.', 'ob', 'wenn', 'dass', 'weil', 'ob = jestli (nepřímá otázka).'],
      ['Mein Bruder ist ___ als ich.', 'größer', 'groß', 'am größten', 'größte', 'groß – größer – am größten.'],
      ['Ich interessiere ___ für Kunst.', 'mich', 'mir', 'sich', 'ich', 'sich interessieren: ich interessiere mich.']
    ],
    speak: [
      ['Popiš svůj obvyklý den od rána do večera.', 'Ich stehe um halb sieben auf. Dann frühstücke ich und trinke Kaffee. Um halb acht fahre ich mit der U-Bahn zur Arbeit. Ich arbeite von acht bis vier. Nach der Arbeit kaufe ich ein und koche. Abends gehe ich joggen oder sehe einen Film.'],
      ['Vyprávěj o své poslední dovolené: kde jsi byla, s kým a co jste dělali.', 'Im Sommer war ich mit meinem Freund in Österreich. Wir haben in einer kleinen Pension in Tirol gewohnt. Wir sind viel gewandert und haben im See gebadet. Das Essen war super, besonders der Kaiserschmarrn! Es war ein toller Urlaub.'],
      ['Domluv se s kamarádem na dárku pro kolegyni: navrhni dárek, cenu a kdy ho koupíte.', 'Was schenken wir Anna zum Geburtstag? Ich schlage vor, wir kaufen ihr ein Buch, sie liest sehr gern. Jeder gibt zehn Euro. Hast du am Donnerstag nach der Arbeit Zeit? Dann können wir zusammen in die Buchhandlung gehen.']
    ],
    checks: ['Oslovení a pozdrav na konci', 'Odpověděla jsi na všechny body zadání', 'Aspoň jedna věta s weil nebo dass (sloveso na konci)', 'Minulý čas (Perfekt) tam, kde patří', 'Aspoň 30 slov']
  },
  B1: {
    name: 'Závěrečný test B1', words: 4, gaps: 4, prep: 2, adj: 2, pron: 1, idioms: 2, plays: 1, slow: false,
    writeLen: '80–100 slov', time: 35,
    read: [
      { title: 'Leserbrief: Handys in der Schule', text: 'Ich bin Lehrerin an einem Gymnasium in Stuttgart und unterstütze das Handyverbot, das unsere Schule seit diesem Schuljahr hat. Früher haben viele Schüler in den Pausen nur auf ihre Bildschirme gestarrt, statt miteinander zu reden oder sich zu bewegen. Seit dem Verbot ist der Schulhof wieder laut und lebendig. Natürlich gibt es auch Kritik: Einige Eltern möchten ihre Kinder jederzeit erreichen können. Für Notfälle kann man aber jederzeit im Sekretariat anrufen. Ich finde, Schule sollte ein Ort sein, an dem man lernt, auch einmal offline zu sein. Sabine K., Stuttgart',
        q: [['Jaký názor má pisatelka?', 'podporuje zákaz mobilů', 'je proti zákazu', 'nemá názor', 'chce mobily i při výuce'],
            ['Co se změnilo po zákazu?', 'na dvoře je zase živo', 'žáci se víc učí', 'žáci chodí pozdě', 'nic se nezměnilo'],
            ['Co vadí některým rodičům?', 'nemohou děti kdykoli zastihnout', 'drahé mobily', 'krátké přestávky', 'hluk na dvoře']] },
      { title: 'Kursangebot der Volkshochschule', text: 'Die Volkshochschule Graz bietet ab März einen neuen Kurs „Deutsch für den Beruf (B1)“ an. Der Kurs findet zweimal pro Woche, dienstags und donnerstags von 18 bis 20 Uhr, statt und dauert zwölf Wochen. Behandelt werden unter anderem Bewerbungen, Telefongespräche und E-Mails im Büro. Die Kursgebühr beträgt 240 Euro; wer arbeitslos gemeldet ist, zahlt nur die Hälfte. Die Anmeldung ist bis zum 15. Februar online oder persönlich im Kursbüro möglich. Bitte bringen Sie zum ersten Termin einen Ausweis mit.',
        q: [['Kolikrát týdně je kurz?', 'dvakrát', 'jednou', 'třikrát', 'každý den'],
            ['Kolik zaplatí nezaměstnaný?', '120 €', '240 €', 'nic', '60 €'],
            ['Co je třeba přinést na první hodinu?', 'průkaz totožnosti', 'učebnici', 'notebook', 'potvrzení o platbě']] },
      { title: 'Neue Regeln für E-Scooter', text: 'Ab dem 1. Juli gelten in Wien strengere Regeln für E-Scooter. Die Roller dürfen dann nur noch in speziell markierten Zonen abgestellt werden. Wer seinen Scooter einfach auf dem Gehweg stehen lässt, muss mit einer Strafe von bis zu 70 Euro rechnen. Außerdem ist das Fahren auf Gehwegen weiterhin verboten. Die Stadt reagiert damit auf zahlreiche Beschwerden von Fußgängern, vor allem von älteren Menschen und Eltern mit Kinderwagen. Die Anbieter der Scooter haben angekündigt, ihre Apps entsprechend anzupassen.',
        q: [['Kde se smějí koloběžky odstavit?', 'jen ve vyznačených zónách', 'kdekoli na chodníku', 'jen doma', 'u každé zastávky'],
            ['Kdo si hlavně stěžoval?', 'chodci', 'řidiči aut', 'provozovatelé koloběžek', 'turisté'],
            ['Jaká hrozí pokuta?', 'až 70 €', 'přesně 7 €', 'až 700 €', 'žádná']] }
    ],
    listen: [
      { text: 'Guten Tag, hier ist die Praxis Dr. Wagner. Leider muss Ihr Termin am Mittwoch um zehn Uhr ausfallen, da die Ärztin krank ist. Wir können Ihnen einen neuen Termin am Freitag um vierzehn Uhr anbieten. Bitte rufen Sie uns kurz zurück, ob das für Sie passt.',
        q: [['Proč se termín ruší?', 'lékařka je nemocná', 'ordinace je zavřená kvůli dovolené', 'pacient nepřišel', 'kvůli stávce'], ['Jaký nový termín nabízejí?', 'pátek ve 14 h', 'středa ve 14 h', 'pátek v 10 h', 'čtvrtek ve 14 h']] },
      { text: 'Liebe Fahrgäste, wegen Bauarbeiten fährt die S-Bahn zwischen Hauptbahnhof und Flughafen am Wochenende nicht. Bitte nutzen Sie die Ersatzbusse, die alle zehn Minuten vor dem Hauptbahnhof abfahren. Planen Sie etwa zwanzig Minuten mehr Fahrzeit ein.',
        q: [['Proč S-Bahn nejezdí?', 'kvůli stavebním pracím', 'kvůli stávce', 'kvůli sněhu', 'kvůli nehodě'], ['Jak často jezdí náhradní autobusy?', 'každých 10 minut', 'každých 20 minut', 'každou hodinu', 'jen ráno']] },
      { text: 'In unserer Sendung sprechen wir heute mit Herrn Yilmaz. Er hat vor drei Jahren ein kleines Restaurant eröffnet, in dem er nur regionale Produkte verwendet. Am Anfang war es schwer, weil die Zutaten teurer sind. Aber inzwischen kommen viele Stammgäste, gerade weil sie wissen, woher das Essen kommt.',
        q: [['Čím je restaurace zvláštní?', 'používá jen regionální suroviny', 'je jen pro vegany', 'je otevřená v noci', 'je v lese'], ['Proč byl začátek těžký?', 'suroviny jsou dražší', 'neměl kuchaře', 'nikdo ho neznal', 'nesměl otevřít']] },
      { text: 'Hey Sara, hier ist Leon. Wegen Samstag: Das Wetter soll ja schlecht werden. Wollen wir statt der Wanderung lieber ins Museum gehen? Danach könnten wir noch was essen. Schreib mir einfach, was du denkst!',
        q: [['Co Leon navrhuje?', 'jít do muzea místo túry', 'zrušit sobotu', 'jít na túru i v dešti', 'jet k moři'], ['Proč mění plán?', 'má být špatné počasí', 'je nemocný', 'muzeum je zadarmo', 'Sara nemá čas']] }
    ],
    gap: [
      ['Ich freue mich ___ das Wochenende.', 'auf', 'über', 'für', 'an', 'Těšit se na něco budoucího: sich freuen auf + 4. pád.'],
      ['Wenn ich mehr Zeit ___, würde ich öfter reisen.', 'hätte', 'habe', 'hatte', 'haben', 'Neskutečná podmínka: Konjunktiv II – hätte.'],
      ['Das ist der Mann, ___ ich gestern geholfen habe.', 'dem', 'den', 'der', 'dessen', 'helfen + 3. pád → vztažné zájmeno dem.'],
      ['Obwohl es regnet, ___ wir spazieren.', 'gehen', 'wir gehen', 'gegangen', 'zu gehen', 'Po vedlejší větě je hlavní věta: sloveso hned na začátku.'],
      ['Er hat versprochen, morgen pünktlich ___.', 'zu kommen', 'kommen', 'kommt', 'gekommen', 'versprechen + zu + infinitiv.'],
      ['Das Haus wurde 1910 ___.', 'gebaut', 'bauen', 'baute', 'baut', 'Trpný rod: werden + příčestí minulé.'],
      ['Ich kann mich nicht ___ seinen Namen erinnern.', 'an', 'auf', 'über', 'von', 'sich erinnern an + 4. pád.']
    ],
    write: [
      { task: 'Napiš příspěvek do internetového fóra na téma „Má se zakázat kouření na balkonech?“. Napiš svůj názor, uveď důvody a příklad ze svého života.',
        model: 'Ich finde, dass man das Rauchen auf Balkonen nicht ganz verbieten sollte, aber es braucht klare Regeln. Einerseits ist der Balkon ein privater Ort. Andererseits stört der Rauch die Nachbarn, besonders im Sommer, wenn alle Fenster offen sind. In meinem Haus wohnt unter mir ein Raucher, und abends kann ich manchmal nicht lüften. Deshalb wäre es meiner Meinung nach fair, wenn man zum Beispiel nach 22 Uhr nicht mehr auf dem Balkon rauchen dürfte. So könnten alle Bewohner gut miteinander leben.' },
      { task: 'Napiš e-mail své vedoucí paní Hartmannové: příští týden nemůžeš přijít na plánovanou poradu. Omluv se, vysvětli důvod a navrhni řešení.',
        model: 'Sehr geehrte Frau Hartmann, leider kann ich an der Besprechung am nächsten Dienstag nicht teilnehmen, weil ich an diesem Tag eine Fortbildung in Leipzig habe, die schon lange geplant war. Das tut mir sehr leid. Ich schlage vor, dass mein Kollege Herr Lehmann mich vertritt und mir danach die wichtigsten Punkte weitergibt. Gern schicke ich Ihnen auch vorher meine Ergebnisse zum Projekt per E-Mail. Mit freundlichen Grüßen, Petra Dvořák' }
    ],
    speak: [
      ['Představ téma „Má se v obchodech platit jen kartou?“: popiš svou situaci, situaci v Česku, výhody a nevýhody a svůj názor (jako prezentace u zkoušky B1).', 'Ich möchte heute über das Thema „Nur noch mit Karte bezahlen?“ sprechen. Ich selbst zahle fast immer mit Karte oder mit dem Handy, weil es schnell und bequem ist. In Tschechien ist das sehr verbreitet, in Deutschland zahlen dagegen viele Menschen noch gern bar. Ein Vorteil der Kartenzahlung ist, dass man kein Kleingeld braucht. Ein Nachteil ist, dass ältere Menschen damit oft Probleme haben und dass man seine Daten preisgibt. Meiner Meinung nach sollte man beide Möglichkeiten haben. Vielen Dank für Ihre Aufmerksamkeit.'],
      ['Naplánuj s kamarádem rozlučkovou akci pro kolegu, který odchází do důchodu: kdy, kde, jídlo, dárek, kdo co zařídí.', 'Herr Becker geht ja Ende Mai in Rente. Wollen wir eine kleine Feier organisieren? Ich schlage den letzten Freitag im Mai nach der Arbeit vor. Wir könnten im Besprechungsraum feiern, dann ist es nicht so teuer. Jeder bringt etwas zu essen mit. Als Geschenk finde ich einen Gutschein für ein Restaurant gut, er geht doch so gern essen. Ich kümmere mich um das Geschenk, kannst du die Kollegen einladen?']
    ],
    checks: ['Úvod a závěr (oslovení, pozdrav)', 'Všechny body zadání', 'Spojky (weil, obwohl, deshalb, trotzdem)', 'Vedlejší věty se slovesem na konci', 'Vlastní názor s odůvodněním', 'Zhruba 80 slov']
  },
  B2: {
    name: 'Závěrečný test B2', words: 4, gaps: 4, prep: 2, adj: 2, pron: 1, idioms: 3, plays: 1, slow: false,
    writeLen: '150 slov', time: 45,
    read: [
      { title: 'Die Vier-Tage-Woche', text: 'Immer mehr Unternehmen experimentieren mit der Vier-Tage-Woche bei vollem Lohn. Erste Pilotprojekte, etwa in Großbritannien und Deutschland, kommen zu bemerkenswerten Ergebnissen: Die Produktivität sank nicht, in vielen Fällen stieg sie sogar, während Krankmeldungen und Kündigungen zurückgingen. Kritiker wenden jedoch ein, dass sich das Modell nicht auf alle Branchen übertragen lasse. In der Pflege oder im Handwerk, wo der Fachkräftemangel ohnehin groß ist, würde eine kürzere Arbeitszeit bedeuten, dass noch mehr Personal fehlt. Zudem fürchten manche Beschäftigte, die gleiche Arbeit in weniger Zeit erledigen zu müssen, was den Stress eher erhöhe. Befürworter halten dagegen, dass gerade ein attraktives Arbeitszeitmodell helfen könne, Fachkräfte zu gewinnen.',
        q: [['Co ukázaly pilotní projekty?', 'produktivita neklesla', 'produktivita výrazně klesla', 'zaměstnanci víc marodili', 'firmy zkrachovaly'],
            ['Proč je to těžké v péči a řemeslech?', 'už teď chybí odborníci', 'nikdo tam nechce pracovat 4 dny', 'je tam moc lidí', 'mzdy jsou vysoké'],
            ['Čeho se bojí někteří zaměstnanci?', 'víc stresu', 'nižší mzdy', 'nudy', 'ztráty práce']] },
      { title: 'Das Comeback der Nachtzüge', text: 'Lange Zeit galten Nachtzüge als Auslaufmodell. Billigflüge waren schneller und günstiger, und viele Bahngesellschaften stellten ihre Verbindungen ein. Doch seit einigen Jahren erleben die Züge eine Renaissance. Vor allem die Österreichischen Bundesbahnen haben ihr Netz an Nachtverbindungen stark ausgebaut und fahren heute unter anderem von Wien nach Hamburg, Rom oder Brüssel. Der Grund für die steigende Nachfrage liegt auf der Hand: Viele Reisende wollen aus Klimaschutzgründen aufs Fliegen verzichten. Allerdings sind die Tickets, vor allem für Schlafwagen, oft teurer als ein Flug, und Verspätungen sind keine Seltenheit. Experten fordern deshalb, dass die Politik den Bahnverkehr stärker fördert, etwa durch niedrigere Trassengebühren.',
        q: [['Proč noční vlaky dlouho upadaly?', 'lety byly rychlejší a levnější', 'nikdo nechtěl spát ve vlaku', 'byly nebezpečné', 'zakázala je EU'],
            ['Kdo síť nočních spojů hodně rozšířil?', 'Rakouské spolkové dráhy', 'Deutsche Bahn', 'Švýcarské dráhy', 'české dráhy'],
            ['Co experti požadují?', 'větší podporu železnice od politiků', 'zákaz letů', 'dražší jízdenky', 'méně spojů']] },
      { title: 'Mehrsprachigkeit im Kinderzimmer', text: 'Lange hielt sich das Vorurteil, Kinder würden durch das gleichzeitige Erlernen zweier Sprachen überfordert. Die Forschung zeichnet heute ein anderes Bild. Zwar kann es vorkommen, dass zweisprachige Kinder anfangs etwas später sprechen oder die Sprachen mischen, doch dies gilt als normaler Teil der Entwicklung. Langfristig profitieren sie oft: Studien deuten darauf hin, dass mehrsprachige Menschen flexibler zwischen Aufgaben wechseln können. Entscheidend ist allerdings, dass die Kinder beiden Sprachen regelmäßig und in vielfältigen Situationen begegnen. Fachleute empfehlen Eltern, mit dem Kind in der Sprache zu sprechen, die sie selbst am besten beherrschen.',
        q: [['Jaký předsudek dlouho přetrvával?', 'dva jazyky děti přetíží', 'dvojjazyčné děti jsou chytřejší', 'děti se nemají učit cizí jazyky', 'jen jeden rodič má mluvit'],
            ['Co je podle textu normální?', 'že děti jazyky zpočátku míchají', 'že nemluví vůbec', 'že zapomenou mateřštinu', 'že nerozumí rodičům'],
            ['Co odborníci doporučují rodičům?', 'mluvit jazykem, který nejlépe ovládají', 'mluvit jen německy', 'mluvit anglicky', 'střídat jazyky každý den']] }
    ],
    listen: [
      { text: 'Willkommen zu unserem Wissenschaftspodcast. Heute geht es um Schlaf. Viele glauben, sie könnten Schlafmangel am Wochenende einfach nachholen. Neuere Studien zeigen jedoch, dass das nur begrenzt funktioniert. Wer unter der Woche regelmäßig zu wenig schläft, kann die negativen Folgen für Konzentration und Stoffwechsel durch langes Ausschlafen am Samstag nicht vollständig ausgleichen.',
        q: [['O čem je podcast?', 'o spánku', 'o výživě', 'o sportu', 'o práci'], ['Co ukazují nové studie?', 'spánek se o víkendu dohnat dá jen omezeně', 'spánek se dá snadno dohnat', 'spánek není důležitý', 'stačí 5 hodin spánku']] },
      { text: 'Wie die Stadtverwaltung heute mitteilte, wird das Hallenbad im Stadtteil Nord ab September für voraussichtlich anderthalb Jahre geschlossen. Die Sanierung kostet rund zwölf Millionen Euro. Schulen und Vereine sollen in dieser Zeit auf das Bad in der Innenstadt ausweichen, dessen Öffnungszeiten verlängert werden.',
        q: [['Jak dlouho bude bazén zavřený?', 'asi rok a půl', 'půl roku', 'dva týdny', 'navždy'], ['Co se stane s bazénem v centru?', 'prodlouží se otevírací doba', 'také se zavře', 'zdraží vstupné', 'bude jen pro školy']] },
      { text: 'Frau Hofer, Sie haben mit fünfzig Jahren noch einmal studiert. Warum? – Ich habe fünfundzwanzig Jahre als Bankkauffrau gearbeitet und hatte irgendwann das Gefühl, dass mir etwas fehlt. Ich wollte schon immer mit Menschen arbeiten. Also habe ich Soziale Arbeit studiert. Das war anstrengend, vor allem neben der Familie, aber ich habe es keinen Tag bereut.',
        q: [['Čím paní Hofer dřív byla?', 'bankovní úřednicí', 'učitelkou', 'sociální pracovnicí', 'lékařkou'], ['Jak hodnotí své studium?', 'nelituje ho', 'lituje ho', 'bylo snadné', 'nedokončila ho']] },
      { text: 'Nach dem Ende der Sommerferien rechnet der Automobilclub am Wochenende mit starkem Rückreiseverkehr, besonders auf den Autobahnen in Richtung Norden. Staugefahr besteht vor allem am Samstagvormittag. Wer kann, sollte seine Fahrt auf Sonntag oder in die Abendstunden verlegen.',
        q: [['Kdy hrozí nejvíc kolony?', 'v sobotu dopoledne', 'v neděli večer', 'v pátek v noci', 'v pondělí ráno'], ['Co se doporučuje?', 'přesunout cestu na neděli nebo večer', 'jet v sobotu ráno', 'jet vlakem', 'zůstat doma celý týden']] }
    ],
    gap: [
      ['Er sagte, er ___ keine Zeit.', 'habe', 'hat', 'hätte gehabt', 'haben', 'Nepřímá řeč: Konjunktiv I – er habe.'],
      ['___ des schlechten Wetters fand das Konzert statt.', 'Trotz', 'Wegen', 'Obwohl', 'Dank', 'Navzdory = trotz + 2. pád.'],
      ['Je länger ich in Wien wohne, ___ besser gefällt es mir.', 'desto', 'als', 'so', 'wie', 'je …, desto = čím …, tím.'],
      ['Die Frau, ___ Auto gestohlen wurde, ging zur Polizei.', 'deren', 'dessen', 'die', 'der', 'Přivlastňovací vztažné zájmeno pro die Frau: deren.'],
      ['Das Problem muss sofort ___ werden.', 'gelöst', 'lösen', 'gelöst worden', 'löst', 'Trpný rod se způsobovým slovesem: muss gelöst werden.'],
      ['Hätte ich das gewusst, ___ ich früher gekommen.', 'wäre', 'hätte', 'bin', 'würde', 'kommen tvoří Perfekt se sein → Konjunktiv II minulý: wäre gekommen.'],
      ['Wir müssen diese Möglichkeit in Betracht ___.', 'ziehen', 'nehmen', 'stellen', 'bringen', 'Ustálené spojení: in Betracht ziehen = vzít v úvahu.']
    ],
    write: [
      { task: 'Napiš příspěvek do diskuse k článku „Mají se zrušit domácí úkoly?“. Vyjádři svůj názor, uveď argumenty pro a proti, zmiň situaci v Česku a navrhni alternativu.',
        model: 'Die Frage, ob Hausaufgaben abgeschafft werden sollten, wird seit Jahren kontrovers diskutiert. Befürworter einer Abschaffung argumentieren, dass Kinder nach einem langen Schultag Zeit zur Erholung brauchen und dass Hausaufgaben soziale Unterschiede verstärken, weil nicht alle Eltern helfen können. Andererseits bieten Hausaufgaben die Möglichkeit, Gelerntes selbstständig zu wiederholen und zu vertiefen. In Tschechien bekommen Schüler traditionell relativ viele Hausaufgaben, inzwischen verzichten aber manche Grundschulen darauf. Meiner Ansicht nach wäre ein Kompromiss sinnvoll: Statt Hausaufgaben könnten Schulen betreute Lernzeiten am Nachmittag anbieten, in denen Lehrkräfte bei Fragen helfen. So hätten alle Kinder dieselben Chancen, und die Freizeit zu Hause bliebe wirklich frei. Entscheidend ist meines Erachtens nicht die Menge der Aufgaben, sondern ihre Qualität.' },
      { task: 'Napiš formální stížnost jazykové škole: kurz byl zrušen bez předchozího upozornění a nikdo ti nevrátil peníze. Popiš situaci, vyjádři nespokojenost a požaduj konkrétní řešení.',
        model: 'Sehr geehrte Damen und Herren, am 3. März habe ich mich für Ihren Abendkurs „Deutsch B2“ angemeldet und die Kursgebühr von 390 Euro sofort überwiesen. Als ich am 10. April zum ersten Termin erschien, teilte man mir mit, dass der Kurs mangels Teilnehmern abgesagt worden sei. Ich war sehr enttäuscht, zumal ich weder per E-Mail noch telefonisch informiert worden war, obwohl Ihnen meine Kontaktdaten vorliegen. Trotz zweier Anrufe habe ich bis heute weder eine Erklärung noch eine Erstattung erhalten. Ich fordere Sie daher auf, mir die Kursgebühr bis spätestens Ende des Monats vollständig zurückzuzahlen. Alternativ wäre ich auch bereit, an einem gleichwertigen Kurs zu einem späteren Termin teilzunehmen, sofern Sie mir dafür einen Preisnachlass gewähren. Ich erwarte Ihre baldige Antwort. Mit freundlichen Grüßen, Petra Dvořák' }
    ],
    speak: [
      ['Připrav krátkou prezentaci: „Mají být veřejná doprava ve městech zadarmo?“ – představ různé možnosti, jejich výhody a nevýhody a svůj názor (jako u zkoušky B2).', 'In meinem Vortrag geht es um die Frage, ob der öffentliche Nahverkehr kostenlos sein sollte. Zunächst möchte ich die verschiedenen Möglichkeiten vorstellen: Man könnte den Nahverkehr komplett kostenlos machen, nur für bestimmte Gruppen wie Schüler und Rentner, oder günstige Monatstickets anbieten, wie das Deutschlandticket. Für einen kostenlosen Nahverkehr spricht, dass mehr Menschen das Auto stehen lassen würden, was gut für das Klima und die Luft in den Städten wäre. Dagegen spricht vor allem die Finanzierung: Busse und Bahnen kosten viel Geld, und ohne Ticketeinnahmen müssten die Steuerzahler mehr bezahlen. Außerdem sind viele Verbindungen schon jetzt überfüllt. Meiner Meinung nach ist ein günstiges, einfaches Ticket der beste Kompromiss – kombiniert mit Investitionen in mehr und pünktlichere Verbindungen.'],
      ['Diskutuj s partnerem: Má se ve firmách zavést povinná práce z kanceláře tři dny v týdnu? Reaguj na protiargumenty a pokus se najít kompromis.', 'Ich verstehe, dass die Geschäftsführung die Kollegen wieder öfter im Büro sehen möchte, weil der persönliche Austausch wichtig ist. Allerdings halte ich eine feste Regel von drei Tagen für zu starr. Viele Kollegen haben lange Arbeitswege oder kleine Kinder. Du sagst, dass im Homeoffice weniger produktiv gearbeitet wird – das sehe ich anders, Studien zeigen eher das Gegenteil. Wie wäre es, wenn jedes Team selbst entscheidet, an welchen Tagen alle im Büro sind? So hätten wir gemeinsame Tage für Besprechungen und trotzdem Flexibilität.']
    ],
    checks: ['Jasná struktura: úvod – argumenty – závěr', 'Všechny body zadání', 'Spojovací výrazy (einerseits/andererseits, zudem, allerdings, daher)', 'Formální styl a správné oslovení', 'Různé větné konstrukce (vedlejší věty, trpný rod, Konjunktiv II)', 'Zhruba 150 slov']
  }
};
LEVEL_EXAMS.A2.read = EXAM_READ; LEVEL_EXAMS.A2.listen = EXAM_LISTEN; LEVEL_EXAMS.A2.write = EXAM_WRITE;
