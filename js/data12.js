/* =========================================================
   DATA 12 – slovní zásoba A2, týdny 13–18
   Řádek: německy | česky | množné číslo | hovorově | poznámka
   (formát jako v data7.js; výslovnost si pusť přes 🔊)
   Rozsah odpovídá tématům zkoušky Goethe-Zertifikat A2, seznamy jsou vlastní.
   ========================================================= */
TOPICS.push(
  { id: 'a2_haushalt', level: 'A2', icon: '🧺', name: 'Domácnost', no: 'Haushalt', words: parseB(`
der Trockner | sušička | Trockner
der Staubsauger | vysavač | Staubsauger
das Bügeleisen | žehlička | Bügeleisen
der Besen | koště | Besen
der Eimer | kbelík | Eimer
der Lappen | hadr | Lappen
der Schwamm | houbička | Schwämme
das Waschmittel | prací prášek | Waschmittel
das Spülmittel | prostředek na nádobí | Spülmittel
der Müllbeutel | pytel na odpadky | Müllbeutel
der Schalter | vypínač; přepážka | Schalter
die Glühbirne | žárovka | Glühbirnen
die Batterie | baterie | Batterien
die Schere | nůžky | Scheren
das Werkzeug | nářadí | Werkzeuge
der Hammer | kladivo | Hämmer
der Nagel | hřebík; nehet | Nägel
die Leiter | žebřík | Leitern
der Dachboden | půda (podkroví) | Dachböden
die Wäsche | prádlo | -
das Geschirr | nádobí | -
`) },
  { id: 'a2_putzen', level: 'A2', icon: '🧽', name: 'Úklid a péče o byt', no: 'Putzen und Aufräumen', words: parseB(`
staubsaugen | vysávat
wischen | vytírat, utírat
abwaschen | umývat nádobí | | spülen
abtrocknen | utírat (nádobí)
bügeln | žehlit
aufhängen | pověsit
zusammenlegen | složit (prádlo)
den Müll rausbringen | vynést odpadky
gießen | zalévat
abstauben | utírat prach
sauber | čistý
schmutzig | špinavý | | dreckig
ordentlich | pořádný, uklizený
unordentlich | nepořádný
der Staub | prach | -
der Fleck | skvrna | Flecken
die Unordnung | nepořádek | -
das Chaos | chaos | - | | Bei mir ist totales Chaos.
der Putzplan | rozpis úklidu | Putzpläne
die Putzfrau | uklízečka | Putzfrauen | | Neutrálněji: die Reinigungskraft.
`) },
  { id: 'a2_verben4', level: 'A2', icon: '🔁', name: 'Slovesa A2', no: 'Verben A2', words: parseB(`
beenden | ukončit
erzählen | vyprávět
gewinnen | vyhrát
sich erinnern | vzpomenout si
hoffen | doufat
meinen | mínit, myslet
mitnehmen | vzít s sebou
setzen | posadit
hängen | viset; pověsit
wechseln | vyměnit, měnit
abholen | vyzvednout
aufpassen | dávat pozor
ausprobieren | vyzkoušet
beschreiben | popsat
empfehlen | doporučit
erlauben | dovolit
funktionieren | fungovat
gehören | patřit
passieren | stát se
überlegen | rozmyslet si
wünschen | přát
zuhören | poslouchat
`) },
  { id: 'a2_lebensmittel', level: 'A2', icon: '🥕', name: 'Potraviny', no: 'Lebensmittel', words: parseB(`
die Lebensmittel | potraviny | pl
die Paprika | paprika | Paprikas
die Karotte | mrkev | Karotten | die Möhre
der Kohl | zelí | -
der Pilz | houba | Pilze | das Schwammerl (rak.)
die Bohne | fazole | Bohnen
die Erbse | hrášek | Erbsen
der Mais | kukuřice | -
die Birne | hruška | Birnen
die Kirsche | třešeň | Kirschen
die Pflaume | švestka | Pflaumen | die Zwetschge
die Zitrone | citron | Zitronen
die Traube | hrozen, hroznové víno | Trauben
der Essig | ocet | -
der Honig | med | -
die Marmelade | džem, marmeláda | Marmeladen
das Rindfleisch | hovězí | -
das Schweinefleisch | vepřové | -
`) },
  { id: 'a2_kochen', level: 'A2', icon: '🍳', name: 'Vaření', no: 'Kochen', words: parseB(`
der Deckel | poklička, víko | Deckel
das Schneidebrett | prkénko | Schneidebretter
grillen | grilovat
würzen | ochutit, okořenit
probieren | ochutnat
aufwärmen | ohřát
gekocht | vařený
gebraten | smažený, pečený
roh | syrový
frisch | čerstvý
scharf | pálivý; ostrý
salzig | slaný
süß | sladký
sauer | kyselý
bitter | hořký
das Gewürz | koření | Gewürze
der Teelöffel | čajová lžička | Teelöffel
der Esslöffel | polévková lžíce | Esslöffel
`) },
  { id: 'a2_restaurant', level: 'A2', icon: '🍽️', name: 'V restauraci', no: 'Im Restaurant', phrases: true, words: parseB(`
Ich möchte einen Tisch für zwei Personen reservieren. | Chtěla bych rezervovat stůl pro dvě osoby.
Die Speisekarte, bitte. | Jídelní lístek, prosím.
Was können Sie empfehlen? | Co můžete doporučit?
Was ist das Tagesgericht? | Jaké je jídlo dne?
Ich bin Vegetarierin. | Jsem vegetariánka.
Ist da Fleisch drin? | Je v tom maso?
Ich bin allergisch gegen Nüsse. | Jsem alergická na ořechy.
Ich nehme das Schnitzel mit Kartoffelsalat. | Dám si řízek s bramborovým salátem.
Als Vorspeise nehme ich die Suppe. | Jako předkrm si dám polévku.
Noch ein Bier, bitte. | Ještě jedno pivo, prosím.
Mahlzeit! | Dobrou chuť! (v poledne, v práci)
Das Essen ist kalt. | To jídlo je studené.
Ich habe das nicht bestellt. | To jsem si neobjednala.
Die Rechnung, bitte. | Účet, prosím.
Stimmt so. | To je dobré. (zbytek je spropitné)
Können wir das einpacken lassen? | Můžete nám to zabalit s sebou?
`) },
  { id: 'a2_geschaefte', level: 'A2', icon: '🛍️', name: 'Obchody a nakupování', no: 'Geschäfte', words: parseB(`
die Metzgerei | řeznictví | Metzgereien | die Fleischerei
die Drogerie | drogerie | Drogerien
die Buchhandlung | knihkupectví | Buchhandlungen
das Kaufhaus | obchodní dům | Kaufhäuser
das Einkaufszentrum | nákupní centrum | Einkaufszentren
der Flohmarkt | bleší trh | Flohmärkte
die Kasse | pokladna | Kassen
die Quittung | účtenka | Quittungen | der Kassenbon
der Rabatt | sleva | Rabatte
die Umkleidekabine | kabinka | Umkleidekabinen
umtauschen | vyměnit (zboží)
zurückgeben | vrátit
im Angebot | v akci
ausverkauft | vyprodaný
geöffnet | otevřeno
die Öffnungszeiten | otevírací doba | pl
`) },
  { id: 'a2_post', level: 'A2', icon: '📮', name: 'Pošta', no: 'Post', words: parseB(`
die Postkarte | pohlednice | Postkarten
das Päckchen | balíček | Päckchen
die Briefmarke | známka | Briefmarken
der Umschlag | obálka | Umschläge
der Absender | odesílatel | Absender
der Empfänger | příjemce | Empfänger
die Adresse | adresa | Adressen
die Postleitzahl | PSČ | Postleitzahlen
der Briefkasten | poštovní schránka | Briefkästen
die Packstation | výdejní box | Packstationen
verschicken | rozeslat, poslat
einwerfen | vhodit
zustellen | doručit
der Briefträger | listonoš | Briefträger
per Einschreiben | doporučeně
per Luftpost | letecky
`) },
  { id: 'a2_bank', level: 'A2', icon: '🏦', name: 'Banka a peníze', no: 'Bank und Geld', words: parseB(`
die Kontonummer | číslo účtu | Kontonummern
die IBAN | IBAN (číslo účtu) | -
die Bankkarte | platební karta | Bankkarten | die EC-Karte
die Kreditkarte | kreditní karta | Kreditkarten
der Geldautomat | bankomat | Geldautomaten | der Bankomat (rak.)
die PIN | PIN | -
das Bargeld | hotovost | -
die Münze | mince | Münzen
der Schein | bankovka; potvrzení | Scheine
überweisen | převést (peníze)
abheben | vybrat (z účtu)
einzahlen | vložit (na účet)
der Kontoauszug | výpis z účtu | Kontoauszüge
das Onlinebanking | internetové bankovnictví | -
der Zinssatz | úroková sazba | Zinssätze
das Girokonto | běžný účet | Girokonten
das Sparkonto | spořicí účet | Sparkonten
der Betrag | částka | Beträge
der Verwendungszweck | účel platby | Verwendungszwecke
die Bankleitzahl | kód banky | Bankleitzahlen
kontaktlos zahlen | platit bezkontaktně
das Wechselgeld | drobné (nazpět) | -
`) },
  { id: 'a2_schalter', level: 'A2', icon: '🪪', name: 'Na přepážce', no: 'Am Schalter', phrases: true, words: parseB(`
Ich möchte dieses Paket nach Tschechien schicken. | Chtěla bych poslat tento balík do Česka.
Wie lange dauert das? | Jak dlouho to trvá?
Was kostet ein Brief nach Österreich? | Kolik stojí dopis do Rakouska?
Ich möchte ein Paket abholen. | Chtěla bych vyzvednout balík.
Hier ist die Benachrichtigung. | Tady je oznámení (o zásilce).
Ich möchte ein Konto eröffnen. | Chtěla bych si založit účet.
Ich habe meine Karte verloren. | Ztratila jsem kartu.
Bitte sperren Sie meine Karte. | Zablokujte mi prosím kartu.
Der Automat hat meine Karte eingezogen. | Bankomat mi zadržel kartu.
Wo muss ich unterschreiben? | Kde se mám podepsat?
Brauchen Sie meinen Ausweis? | Potřebujete můj průkaz?
Können Sie mir das bitte erklären? | Můžete mi to prosím vysvětlit?
Ich verstehe das Formular nicht. | Nerozumím tomu formuláři.
Wer ist der Nächste? | Kdo je na řadě?
Ich bin dran. | Jsem na řadě.
Ziehen Sie bitte eine Nummer. | Vezměte si prosím pořadové číslo.
`) },
  { id: 'a2_schule', level: 'A2', icon: '🏫', name: 'Škola', no: 'Schule', words: parseB(`
die Grundschule | základní škola (1.–4. třída) | Grundschulen | die Volksschule (rak.)
das Gymnasium | gymnázium | Gymnasien
die Klasse | třída | Klassen
die Schülerin | žákyně | Schülerinnen
das Fach | předmět | Fächer
der Stundenplan | rozvrh | Stundenpläne
die Note | známka; nota | Noten | | V Německu 1 = nejlepší, 6 = nejhorší; ve Švýcarsku naopak 6 = nejlepší.
das Zeugnis | vysvědčení | Zeugnisse
die Prüfung | zkouška | Prüfungen
der Test | test | Tests
die Tafel | tabule | Tafeln
der Radiergummi | guma | Radiergummis
das Lineal | pravítko | Lineale
die Mathematik | matematika | - | Mathe
die Geschichte | dějepis; příběh | Geschichten
die Erdkunde | zeměpis | - | Geografie
die Biologie | biologie | - | Bio
der Sportunterricht | tělocvik | -
`) },
  { id: 'a2_ausbildung', level: 'A2', icon: '🎓', name: 'Vzdělání a kurzy', no: 'Ausbildung und Kurse', words: parseB(`
die Ausbildung | odborné vzdělání, vyučení | Ausbildungen
der Azubi | učeň | Azubis | | Zkratka z der Auszubildende.
die Lehre | učení (obor) | Lehren
die Berufsschule | odborná škola | Berufsschulen
das Studium | studium | Studien
die Universität | univerzita | Universitäten | die Uni
die Hochschule | vysoká škola | Hochschulen
das Semester | semestr | Semester
der Abschluss | ukončení studia, diplom | Abschlüsse
das Abitur | maturita | Abiture | die Matura (rak., šv.)
der Sprachkurs | jazykový kurz | Sprachkurse
die Volkshochschule | lidová univerzita (kurzy pro dospělé) | Volkshochschulen | die VHS
das Zertifikat | certifikát | Zertifikate
bestehen | složit (zkoušku)
durchfallen | propadnout
üben | cvičit, procvičovat
`) },
  { id: 'a2_unterricht', level: 'A2', icon: '🙋', name: 'Ve výuce', no: 'Im Unterricht', phrases: true, words: parseB(`
Was bedeutet dieses Wort? | Co znamená tohle slovo?
Können Sie bitte langsamer sprechen? | Můžete prosím mluvit pomaleji?
Ich habe eine Frage. | Mám otázku.
Ich habe das nicht verstanden. | Tomu jsem nerozuměla.
Noch einmal, bitte. | Ještě jednou, prosím.
Auf welcher Seite sind wir? | Na které jsme straně?
Ich habe meine Hausaufgaben vergessen. | Zapomněla jsem si úkol.
Darf ich das Fenster öffnen? | Smím otevřít okno?
Ist das richtig oder falsch? | Je to správně, nebo špatně?
Was ist der Unterschied zwischen … und …? | Jaký je rozdíl mezi … a …?
Ich bin fertig. | Mám hotovo.
Machen wir eine Pause? | Uděláme si přestávku?
Wie spricht man das aus? | Jak se to vyslovuje?
Können Sie das an die Tafel schreiben? | Můžete to napsat na tabuli?
Was haben wir als Hausaufgabe? | Co máme za úkol?
Darf ich ein Wörterbuch benutzen? | Smím použít slovník?
Ich komme nicht mit. | Nestíhám (výklad).
Können Sie ein Beispiel geben? | Můžete dát příklad?
`) },
  { id: 'a2_sport', level: 'A2', icon: '⚽', name: 'Sport', no: 'Sport', words: parseB(`
das Tor | branka, gól; brána | Tore
das Training | trénink | Trainings
der Trainer | trenér | Trainer
das Fitnessstudio | posilovna | Fitnessstudios | das Gym
das Schwimmbad | koupaliště, bazén | Schwimmbäder
der Sportplatz | hřiště | Sportplätze
der Wettkampf | soutěž, závod | Wettkämpfe
der Sieger | vítěz | Sieger
trainieren | trénovat
das Unentschieden | remíza | Unentschieden
fit | fit, v kondici
der Fußball | fotbal; fotbalový míč | Fußbälle
das Eishockey | lední hokej | -
der Handball | házená | -
das Tennis | tenis | -
der Schläger | raketa, hokejka | Schläger
die Turnhalle | tělocvična | Turnhallen
das Stadion | stadion | Stadien
der Fan | fanoušek | Fans
die Meisterschaft | mistrovství | Meisterschaften
der Marathon | maraton | Marathons
das Yoga | jóga | -
der Schiedsrichter | rozhodčí | Schiedsrichter
`) },
  { id: 'a2_hobbys', level: 'A2', icon: '🎸', name: 'Koníčky', no: 'Hobbys', words: parseB(`
das Instrument | nástroj | Instrumente
die Gitarre | kytara | Gitarren
das Klavier | klavír | Klaviere
die Geige | housle | Geigen
der Chor | pěvecký sbor | Chöre
das Konzert | koncert | Konzerte
der Roman | román | Romane
das Gedicht | báseň | Gedichte
zeichnen | kreslit
basteln | kutit, vyrábět
stricken | plést
sammeln | sbírat
das Brettspiel | desková hra | Brettspiele
das Computerspiel | počítačová hra | Computerspiele
zocken | hrát hry | | hovorově
das Hörbuch | audiokniha | Hörbücher
der Podcast | podcast | Podcasts
die Handarbeit | ruční práce | Handarbeiten
das Puzzle | puzzle | Puzzles
das Schach | šachy | -
der Comic | komiks | Comics
die Briefmarkensammlung | sbírka známek | Briefmarkensammlungen
gärtnern | zahradničit
angeln | rybařit
`) },
  { id: 'a2_verabredung', level: 'A2', icon: '📅', name: 'Domluvit se na schůzce', no: 'Sich verabreden', phrases: true, words: parseB(`
Hast du am Wochenende Zeit? | Máš o víkendu čas?
Wollen wir zusammen ins Kino gehen? | Nepůjdeme spolu do kina?
Hast du Lust auf einen Kaffee? | Nechceš zajít na kávu?
Wann passt es dir? | Kdy se ti to hodí?
Am Samstag kann ich leider nicht. | V sobotu bohužel nemůžu.
Wie wäre es mit Sonntag? | Co třeba v neděli?
Das passt mir gut. | To se mi hodí.
Wo treffen wir uns? | Kde se sejdeme?
Treffen wir uns vor dem Kino? | Sejdeme se před kinem?
Ich hole dich ab. | Vyzvednu tě.
Ich komme ein bisschen später. | Přijdu trochu později.
Tut mir leid, ich schaffe es heute nicht. | Promiň, dnes to nestihnu.
Können wir das verschieben? | Můžeme to přesunout?
Abgemacht! | Platí! Domluveno!
Bis dann! | Tak zatím!
Ich freue mich! | Těším se!
`) },
  { id: 'a2_urlaub', level: 'A2', icon: '🏖️', name: 'Dovolená', no: 'Urlaub', words: parseB(`
das Reisebüro | cestovní kancelář | Reisebüros
die Pauschalreise | zájezd | Pauschalreisen
das Visum | vízum | Visa
der Campingplatz | kemp | Campingplätze
die Ferienwohnung | apartmán | Ferienwohnungen
die Sehenswürdigkeit | pamětihodnost | Sehenswürdigkeiten
die Stadtrundfahrt | okružní jízda městem | Stadtrundfahrten
der Reiseführer | průvodce (kniha i osoba) | Reiseführer
das Souvenir | suvenýr | Souvenirs
packen | balit
braun werden | opálit se
die Reiseapotheke | cestovní lékárnička | Reiseapotheken
die Sonnencreme | opalovací krém | Sonnencremes
der Sonnenbrand | spálení od slunce | Sonnenbrände
die Unterkunft | ubytování | Unterkünfte
die Jugendherberge | mládežnická ubytovna | Jugendherbergen
die Halbpension | polopenze | -
die Vollpension | plná penze | -
die Rundreise | okružní cesta | Rundreisen
die Kreuzfahrt | plavba lodí | Kreuzfahrten
die Hochsaison | hlavní sezóna | Hochsaisons
die Nebensaison | mimosezóna | Nebensaisons
`) },
  { id: 'a2_bahn', level: 'A2', icon: '🚆', name: 'Vlakem a autobusem', no: 'Mit Bahn und Bus', words: parseB(`
der Hauptbahnhof | hlavní nádraží | Hauptbahnhöfe | der Hbf
der Bahnsteig | nástupiště | Bahnsteige
der Fahrkartenautomat | automat na jízdenky | Fahrkartenautomaten
der Fahrplan | jízdní řád | Fahrpläne
die Verbindung | spoj | Verbindungen
der Anschluss | přípoj | Anschlüsse
der Wagen | vagon; auto | Wagen
der Sitzplatz | místo k sezení | Sitzplätze
die S-Bahn | příměstský vlak | S-Bahnen
verpassen | zmeškat
der Speisewagen | jídelní vůz | Speisewagen
das Abteil | kupé | Abteile
der Schaffner | průvodčí | Schaffner | der Zugbegleiter
die Durchsage | hlášení | Durchsagen
der Fahrgast | cestující | Fahrgäste
die Bahncard | slevová karta Deutsche Bahn | Bahncards
die Monatskarte | měsíční jízdenka | Monatskarten
die Hinfahrt | cesta tam | Hinfahrten
die Rückfahrt | cesta zpět | Rückfahrten
einfach oder hin und zurück | jednosměrnou, nebo zpáteční
entwerten | označit (jízdenku)
schwarzfahren | jet načerno
`) },
  { id: 'a2_hotel', level: 'A2', icon: '🛎️', name: 'V hotelu', no: 'Im Hotel', phrases: true, words: parseB(`
Ich habe ein Zimmer reserviert. | Mám rezervovaný pokoj.
Haben Sie noch ein Doppelzimmer frei? | Máte ještě volný dvoulůžkový pokoj?
Für wie viele Nächte? | Na kolik nocí?
Ist das Frühstück inklusive? | Je v ceně snídaně?
Ab wann gibt es Frühstück? | Od kolika je snídaně?
Bis wann muss ich auschecken? | Do kdy se musím odhlásit?
Kann ich mein Gepäck hier lassen? | Můžu si tu nechat zavazadla?
Die Heizung funktioniert nicht. | Nefunguje topení.
Es gibt kein warmes Wasser. | Neteče teplá voda.
Das Zimmer ist zu laut. | Ten pokoj je moc hlučný.
Kann ich ein anderes Zimmer bekommen? | Můžu dostat jiný pokoj?
Können Sie mir ein Taxi rufen? | Můžete mi zavolat taxi?
Wo ist der Aufzug? | Kde je výtah?
Ich möchte bitte bezahlen. | Chtěla bych prosím zaplatit.
Gibt es einen Parkplatz? | Je tu parkoviště?
Kann ich das Zimmer sehen? | Můžu se podívat na pokoj?
Ich hätte gern ein Zimmer mit Balkon. | Chtěla bych pokoj s balkonem.
Bitte wecken Sie mich um sieben Uhr. | Vzbuďte mě prosím v sedm.
`) }
);
