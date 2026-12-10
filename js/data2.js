/* =========================================================
   DATA 2 – slovíčka A1–A2: jídlo, bydlení, čas, malá slova
   Řádek: německy | česky | výslovnost | množné číslo | hovorově | poznámka
   ========================================================= */
TOPICS.push(
  { id: 'essen', icon: '🍎', name: 'Jídlo', no: 'Essen', words: parseWords(`
das Essen | jídlo | esn | -
das Brot | chléb | brót | Brote
das Brötchen | rohlík, houska | brötchen | Brötchen | | V Rakousku die Semmel.
die Butter | máslo | butr | -
der Käse | sýr | kéze | -
die Wurst | salám, klobása | vurst | Würste
der Schinken | šunka | šyŋkn | Schinken
das Ei | vejce | aj | Eier
die Milch | mléko | mylch | -
der Joghurt | jogurt | jógurt | Joghurts
das Fleisch | maso | flajš | -
das Hähnchen | kuře | hénchn | Hähnchen | | V Rakousku das Hendl.
der Fisch | ryba | fyš | Fische
der Reis | rýže | rajs | -
die Nudeln | těstoviny | núdln | pl
die Kartoffel | brambora | kartofl | Kartoffeln | | V Rakousku der Erdapfel.
die Suppe | polévka | zupe | Suppen
der Salat | salát | zalát | Salate
das Gemüse | zelenina | gemüze | -
das Obst | ovoce | óbst | -
der Apfel | jablko | apfl | Äpfel
die Banane | banán | banáne | Bananen
die Orange | pomeranč | oranže | Orangen
die Erdbeere | jahoda | értbére | Erdbeeren
die Tomate | rajče | tomáte | Tomaten | | V Rakousku der Paradeiser.
die Gurke | okurka | gurke | Gurken
die Zwiebel | cibule | cvíbl | Zwiebeln
der Zucker | cukr | cukr | -
das Salz | sůl | zalc | -
der Kuchen | koláč, dort | kúchn | Kuchen
die Schokolade | čokoláda | šokoláde | Schokoladen
das Frühstück | snídaně | frúštük | Frühstücke
das Mittagessen | oběd | mytákesn | Mittagessen
das Abendessen | večeře | ábntesn | Abendessen | | V Rakousku a na jihu das Nachtmahl / das Abendbrot.
lecker | chutný, dobrý | lekr | | | Hovorově „mega lecker!“.
`) },
  { id: 'essen2', icon: '🥤', name: 'Pití a v restauraci', no: 'Trinken und Restaurant', words: parseWords(`
das Wasser | voda | vasr | -
das Mineralwasser | minerálka | minerálvasr | - | | „Mit oder ohne Kohlensäure?“ = perlivá, nebo neperlivá?
der Saft | džus | zaft | Säfte
der Kaffee | káva | kafé | Kaffees
der Tee | čaj | té | Tees
das Bier | pivo | bír | Biere
der Wein | víno | vajn | Weine
die Cola | kola | kóla | Colas
das Restaurant | restaurace | restoráŋ | Restaurants
die Speisekarte | jídelní lístek | špajzekarte | Speisekarten | die Karte
der Kellner | číšník | kelnr | Kellner
die Kellnerin | servírka | kelneryn | Kellnerinnen
die Rechnung | účet | rechnuŋ | Rechnungen
das Trinkgeld | spropitné | tryŋkgelt | Trinkgelder | | Obvykle 5–10 %. Řekneš rovnou částku: „Zwanzig, bitte.“
der Tisch | stůl | tyš | Tische
das Glas | sklenice | glás | Gläser
die Flasche | láhev | flaše | Flaschen
die Tasse | šálek | tase | Tassen
der Teller | talíř | telr | Teller
das Messer | nůž | mesr | Messer
die Gabel | vidlička | gábl | Gabeln
der Löffel | lžíce | löfl | Löffel
bestellen | objednat | beštelen
bezahlen | zaplatit | becálen
schmecken | chutnat | šmekn
Guten Appetit! | Dobrou chuť! | gútn apetít | | Mahlzeit! | „Mahlzeit!“ říkají kolegové v práci kolem poledne.
Prost! | Na zdraví! | próst | | | Při přípitku se dívej do očí!
satt | sytý | zat
durstig | žíznivý | durstych
`) },
  { id: 'cafe', icon: '☕', name: 'V kavárně', no: 'Im Café', phrases: true, words: parseWords(`
Ich hätte gern einen Kaffee. | Dala bych si kávu. | ych hete gern ajnen kafé | | Einen Kaffee, bitte.
Was darf es sein? | Co si dáte? | vas darf es zajn
Für mich einen Tee, bitte. | Pro mě čaj, prosím. | fúr mych ajnen té
Mit Milch und Zucker? | S mlékem a cukrem? | myt mylch unt cukr
Ein Stück Kuchen, bitte. | Kousek dortu, prosím. | ajn štük kúchn byte
Zum Mitnehmen oder hier? | S sebou, nebo tady? | cum mytnémen ódr hír
Zum hier Essen. | Tady. | cum hír esn
Ist hier noch frei? | Je tu ještě volno? | yst hír noch fraj | | Ist hier frei?
Die Karte, bitte. | Jídelní lístek, prosím. | dí karte byte
Was empfehlen Sie? | Co doporučujete? | vas empfélen zí
Ich nehme das Schnitzel. | Dám si řízek. | ych néme das šnycl
Noch etwas? | Ještě něco? | noch etvas | | Sonst noch was?
Nein danke, das ist alles. | Ne, děkuji, to je všechno. | najn danke das yst ales
Zahlen, bitte! | Zaplatím, prosím! | cálen byte | | | Nebo „Die Rechnung, bitte!“
Zusammen oder getrennt? | Dohromady, nebo zvlášť? | cuzamen ódr getrent | | | Typická otázka v Německu – každý platí za sebe.
Getrennt, bitte. | Zvlášť, prosím. | getrent byte
Kann ich mit Karte zahlen? | Můžu platit kartou? | kan ych myt karte cálen
Das stimmt so. | To je dobré (zbytek si nechte). | das štymt zó | | | Tak dáš spropitné: zaplatíš víc a řekneš „Das stimmt so“.
Es hat sehr gut geschmeckt. | Moc nám chutnalo. | es hat zér gút gešmekt
Einen Cappuccino, bitte. | Cappuccino, prosím. | ajnen kapučíno byte
Eine Melange, bitte. | Vídeňskou kávu s mléčnou pěnou, prosím. | ajne meláŋž byte | | | Typická vídeňská káva.
`) },
  { id: 'wohnen', icon: '🏠', name: 'Bydlení', no: 'Wohnen', words: parseWords(`
die Wohnung | byt | vónuŋ | Wohnungen
das Haus | dům | haus | Häuser
das Zimmer | pokoj | cymr | Zimmer
die Küche | kuchyně | küche | Küchen
das Bad | koupelna | bát | Bäder | | Celé das Badezimmer.
das Schlafzimmer | ložnice | šláfcymr | Schlafzimmer
das Wohnzimmer | obývák | vóncymr | Wohnzimmer
das Kinderzimmer | dětský pokoj | kyndrcymr | Kinderzimmer
die Toilette | záchod | toalete | Toiletten | das Klo
der Flur | chodba, předsíň | flúr | Flure | | V Rakousku das Vorzimmer.
der Balkon | balkon | balkoŋ | Balkons
der Garten | zahrada | gartn | Gärten
die Tür | dveře | tür | Türen
das Fenster | okno | fenstr | Fenster
die Treppe | schody | trepe | Treppen
der Stock | patro | štok | - | | „im zweiten Stock“ = ve druhém patře. Taky die Etage.
der Aufzug | výtah | aufcúk | Aufzüge | der Lift
der Keller | sklep | kelr | Keller
die Miete | nájem | míte | Mieten
der Vermieter | pronajímatel | fermítr | Vermieter
der Nachbar | soused | nachbár | Nachbarn | | n-deklinace: den Nachbarn, dem Nachbarn.
die Nachbarin | sousedka | nachbáryn | Nachbarinnen
der Schlüssel | klíč | šlüsl | Schlüssel
mieten | pronajmout si | míten
umziehen | stěhovat se | umcíen | | | Odlučitelné: Ich ziehe um.
gemütlich | útulný | gemütlych | | | Typické německé slovo pro pohodu a útulnost.
`) },
  { id: 'moebel', icon: '🛋️', name: 'Nábytek a domácnost', no: 'Möbel', words: parseWords(`
die Möbel | nábytek | möbl | pl | | Jen v množném čísle.
der Stuhl | židle | štúl | Stühle
der Sessel | křeslo | zesl | Sessel
das Sofa | gauč | zófa | Sofas | die Couch
das Bett | postel | bet | Betten
der Schrank | skříň | šraŋk | Schränke | | V Rakousku der Kasten.
das Regal | police | regál | Regale
die Lampe | lampa | lampe | Lampen
der Teppich | koberec | tepych | Teppiche
der Spiegel | zrcadlo | špígl | Spiegel
die Dusche | sprcha | dúše | Duschen
die Badewanne | vana | bádevane | Badewannen
das Waschbecken | umyvadlo | vašbekn | Waschbecken
der Kühlschrank | lednice | kúlšraŋk | Kühlschränke
der Herd | sporák | hért | Herde
der Backofen | trouba | bakófn | Backöfen
die Waschmaschine | pračka | vašmašíne | Waschmaschinen
die Spülmaschine | myčka | špülmašíne | Spülmaschinen
die Heizung | topení | hajcuŋ | Heizungen
der Fernseher | televize | fernzér | Fernseher
die Steckdose | zásuvka | štekdóze | Steckdosen
der Müll | odpadky | mül | - | | V Rakousku der Mist.
putzen | uklízet, čistit | pucn
aufräumen | uklidit | aufrojmen
waschen | prát, mýt | vašn
`) },
  { id: 'farben', icon: '🎨', name: 'Barvy', no: 'Farben', words: parseWords(`
die Farbe | barva | farbe | Farben
rot | červený | rót
blau | modrý | blau | | | „blau sein“ hovorově = být opilý!
grün | zelený | grün
gelb | žlutý | gelp
schwarz | černý | švarc
weiß | bílý | vajs
grau | šedý | grau
braun | hnědý | braun
orange | oranžový | oranže
rosa | růžový | róza
lila | fialový | líla
hell | světlý | hel | | | hellblau = světle modrý
dunkel | tmavý | duŋkl | | | dunkelgrün = tmavě zelený
bunt | barevný, pestrý | bunt
Welche Farbe hat das Auto? | Jakou barvu má to auto? | velche farbe hat das auto
Das Auto ist rot. | To auto je červené. | das auto yst rót
Meine Lieblingsfarbe ist Blau. | Moje oblíbená barva je modrá. | majne líblyŋsfarbe yst blau | | | Barva jako podstatné jméno se píše velkým: das Blau.
`) },
  { id: 'dinge', icon: '🧺', name: 'Věci kolem nás', no: 'Dinge', words: parseWords(`
das Handy | mobil | hendi | Handys | | Pseudoangličtina, Angličan by řekl mobile.
der Computer | počítač | kompjútr | Computer
die Tasche | taška | taše | Taschen
der Rucksack | batoh | rukzak | Rucksäcke
die Brille | brýle | bryle | Brillen | | Jednotné číslo: eine Brille = jedny brýle.
der Regenschirm | deštník | régnšyrm | Regenschirme | der Schirm
das Geld | peníze | gelt | -
das Portemonnaie | peněženka | portmoné | Portemonnaies | der Geldbeutel
die Karte | karta; mapa; lístek | karte | Karten
der Ausweis | průkaz (totožnosti) | ausvajs | Ausweise
der Brief | dopis | brýf | Briefe
das Paket | balík | pakét | Pakete
die Zeitung | noviny | cajtuŋ | Zeitungen
das Foto | fotka | fóto | Fotos
die Kerze | svíčka | kerce | Kerzen
der Ball | míč | bal | Bälle
das Spielzeug | hračka | špílcojk | Spielzeuge
das Ding | věc | dyŋ | Dinge | | Hovorově „das Teil“ / „das Zeug“.
die Sache | věc, záležitost | zache | Sachen
`) },
  { id: 'zeit', icon: '📅', name: 'Čas a dny', no: 'Zeit', words: parseWords(`
die Zeit | čas | cajt | Zeiten
der Tag | den | ták | Tage
die Woche | týden | voche | Wochen
der Monat | měsíc | mónat | Monate
das Jahr | rok | jár | Jahre
der Montag | pondělí | móntak | Montage
der Dienstag | úterý | dínstak | Dienstage
der Mittwoch | středa | mytvoch | Mittwoche
der Donnerstag | čtvrtek | donrstak | Donnerstage
der Freitag | pátek | frajtak | Freitage
der Samstag | sobota | zamstak | Samstage | | Na severu a východě der Sonnabend.
der Sonntag | neděle | zontak | Sonntage
das Wochenende | víkend | vochnende | Wochenenden
heute | dnes | hojte
morgen | zítra | morgn | | | Pozor: der Morgen = ráno, morgen = zítra. Zítra ráno = morgen früh.
gestern | včera | gestrn
übermorgen | pozítří | übrmorgn
vorgestern | předevčírem | fórgestrn
jetzt | teď | ject
bald | brzy | balt
immer | vždycky | ymr
oft | často | oft
manchmal | někdy | manchmál
nie | nikdy | ní
der Morgen | ráno | morgn | Morgen
der Vormittag | dopoledne | fórmytak | Vormittage
der Mittag | poledne | mytak | Mittage
der Nachmittag | odpoledne | náchmytak | Nachmittage
der Abend | večer | ábnt | Abende
die Nacht | noc | nacht | Nächte
am Montag | v pondělí | am móntak | | | Dny: am + den. Měsíce: im Mai.
`) },
  { id: 'uhr', icon: '🕰️', name: 'Kolik je hodin?', no: 'Die Uhrzeit', phrases: true, words: parseWords(`
Wie spät ist es? | Kolik je hodin? | ví špét yst es | | | Taky „Wie viel Uhr ist es?“
Es ist drei Uhr. | Jsou tři hodiny. | es yst draj úr
Es ist halb vier. | Je půl čtvrté (3:30). | es yst halp fír | | | Stejně jako v češtině: halb vier = půl čtvrté!
Es ist Viertel nach drei. | Je čtvrt na čtyři (3:15). | es yst fírtl nách draj | | | Doslova „čtvrt po třetí“.
Es ist Viertel vor vier. | Jsou tři čtvrtě na čtyři (3:45). | es yst fírtl fór fír
Es ist zehn nach drei. | Je deset minut po třetí. | es yst cén nách draj
Es ist fünf vor halb vier. | Je 3:25. | es yst fünf fór halp fír
Es ist Mittag. | Je poledne. | es yst mytak
Es ist Mitternacht. | Je půlnoc. | es yst mytrnacht
Um wie viel Uhr? | V kolik hodin? | um ví fíl úr | | Wann?
um acht Uhr | v osm hodin | um acht úr
von neun bis fünf | od devíti do pěti | fon nojn bys fünf
Der Zug fährt um 14.30 Uhr. | Vlak jede ve 14:30. | dér cúk fért um fírcén úr drajsych | | | V jízdních řádech: „vierzehn Uhr dreißig“.
in einer Stunde | za hodinu | yn ajnr štunde
vor zehn Minuten | před deseti minutami | fór cén minútn
die Stunde | hodina (60 minut) | štunde | Stunden
die Minute | minuta | minúte | Minuten
die Sekunde | sekunda | zekunde | Sekunden
die Uhr | hodiny; hodina (čas) | úr | Uhren | | „drei Uhr“ = tři hodiny (čas), ale „drei Stunden“ = tři hodiny (doba).
früh | brzy, časně | frú
spät | pozdě | špét
pünktlich | včas, přesně | püŋktlych
`) },
  { id: 'monate', icon: '🗓️', name: 'Měsíce a roční období', no: 'Monate und Jahreszeiten', words: parseWords(`
der Januar | leden | január | - | | V Rakousku der Jänner.
der Februar | únor | febrár | - | | V Rakousku občas der Feber.
der März | březen | merc | -
der April | duben | apryl | -
der Mai | květen | maj | -
der Juni | červen | júni | - | | Po telefonu „Juno“, aby se nepletl s Juli.
der Juli | červenec | júli | - | | Po telefonu „Julei“.
der August | srpen | august | -
der September | září | zeptembr | -
der Oktober | říjen | októbr | -
der November | listopad | novembr | -
der Dezember | prosinec | decembr | -
die Jahreszeit | roční období | járescajt | Jahreszeiten
der Frühling | jaro | frúlyŋ | Frühlinge
der Sommer | léto | zomr | Sommer
der Herbst | podzim | herpst | Herbste
der Winter | zima | vyntr | Winter
im Sommer | v létě | ym zomr | | | Měsíce a roční období: im (= in dem).
der Geburtstag | narozeniny | geburtstak | Geburtstage
Wann hast du Geburtstag? | Kdy máš narozeniny? | van hast dú geburtstak
Ich habe im Mai Geburtstag. | Narozeniny mám v květnu. | ych hábe ym maj geburtstak
Herzlichen Glückwunsch! | Všechno nejlepší! | herclychn glükvunš | | Alles Gute!
der Feiertag | svátek (den volna) | fajrták | Feiertage
der Urlaub | dovolená | úrlaup | Urlaube | | Ve Švýcarsku die Ferien.
die Ferien | prázdniny | férijen | pl
`) },
  { id: 'alltag', icon: '🌅', name: 'Můj den', no: 'Mein Alltag', phrases: true, words: parseWords(`
Ich stehe um sieben Uhr auf. | Vstávám v sedm. | ych štée um zíbn úr auf | | | aufstehen je odlučitelné: auf jde na konec.
Ich dusche mich. | Sprchuju se. | ych duše mych
Ich ziehe mich an. | Oblékám se. | ych cíe mych an
Ich frühstücke. | Snídám. | ych frúštüke
Ich fahre mit dem Bus zur Arbeit. | Jezdím do práce autobusem. | ych fáre myt dém bus cúr arbajt
Ich arbeite von acht bis vier. | Pracuju od osmi do čtyř. | ych arbajte fon acht bys fír
Ich mache eine Pause. | Dělám si přestávku. | ych mache ajne pauze
Ich kaufe ein. | Nakupuju. | ych kaufe ajn | | | einkaufen = nakupovat.
Ich koche das Abendessen. | Vařím večeři. | ych koche das ábntesn
Ich sehe fern. | Dívám se na televizi. | ych zée fern | | | fernsehen je odlučitelné.
Ich gehe ins Bett. | Jdu spát. | ych gée yns bet
Ich schlafe ein. | Usínám. | ych šláfe ajn
Ich räume auf. | Uklízím. | ych rojme auf
Ich gehe mit dem Hund spazieren. | Jdu na procházku se psem. | ych gée myt dém hunt špacíren | | Gassi gehen
Ich bin müde. | Jsem unavená. | ych byn müde
Ich habe keine Zeit. | Nemám čas. | ych hábe kajne cajt | | Hab keine Zeit.
Am Wochenende schlafe ich lange. | O víkendu spím dlouho. | am vochnende šláfe ych laŋe
Nach der Arbeit treffe ich Freunde. | Po práci se potkávám s kamarády. | nách dér arbajt trefe ych frojnde
`) },
  { id: 'kleinwoerter', icon: '🔗', name: 'Malá slova a spojky', no: 'Kleine Wörter', words: parseWords(`
und | a | unt
oder | nebo | ódr
aber | ale | ábr
denn | protože (ve hlavní větě) | den | | | Slovosled jako normálně: …, denn ich bin krank.
weil | protože (sloveso na konec) | vajl | | | …, weil ich krank bin.
dass | že | das | | | Ich weiß, dass du recht hast.
wenn | když, jestliže | ven
als | když (jednou v minulosti); než | als | | | Als ich klein war… · größer als ich
ob | jestli | op | | | Ich weiß nicht, ob er kommt.
sondern | ale (po záporu) | zondrn | | | nicht heute, sondern morgen
auch | také | auch
nur | jen | núr
noch | ještě | noch
schon | už | šón
sehr | velmi | zér
viel | hodně | fíl
wenig | málo | vényk
gern | rád (dělat) | gern | | | Ich lese gern. = Rád čtu.
hier | tady | hír
dort | tam | dort | | da
mit | s | myt | | | Vždy se 3. pádem: mit dem Bus.
ohne | bez | óne | | | Vždy se 4. pádem: ohne dich.
für | pro | fúr | | | Vždy se 4. pádem: für mich.
von | od, z | fon
zu | k, do | cú
nach | po; do (měst a zemí) | nách | | | nach Prag, nach Hause
bei | u | baj | | | bei mir = u mě
alle | všichni | ale
nichts | nic | nychts
etwas | něco | etvas | | was
jemand | někdo | jémant
niemand | nikdo | nímant
`) },
  { id: 'fragen', icon: '❓', name: 'Otázky', no: 'Fragen', words: parseWords(`
was? | co? | vas
wer? | kdo? | vér
wen? | koho? (4. pád) | vén
wem? | komu? (3. pád) | vém
wo? | kde? | vó
wohin? | kam? | vohyn
woher? | odkud? | vohér
wann? | kdy? | van
wie? | jak? | ví
warum? | proč? | varum
wie viel? | kolik? | ví fíl | | | Počitatelné: wie viele Kinder?
welcher? | který? | velchr | | | welcher Bus, welche Straße, welches Haus
wie lange? | jak dlouho? | ví laŋe
wie oft? | jak často? | ví oft
Was ist das? | Co je to? | vas yst das | | Was'n das?
Wo wohnst du? | Kde bydlíš? | vó vónst dú
Wie viel kostet das? | Kolik to stojí? | ví fíl kostet das
Wann kommst du? | Kdy přijdeš? | van komst dú
Warum lernst du Deutsch? | Proč se učíš německy? | varum lernst dú dojč
Wer ist das? | Kdo je to? | vér yst das
Wohin fährst du? | Kam jedeš? | vohyn férst dú
Kommst du mit? | Půjdeš s námi? | komst dú myt
Hast du Zeit? | Máš čas? | hast dú cajt | | Haste Zeit?
`) },
  { id: 'smalltalk', icon: '💬', name: 'Konverzace a smalltalk', no: 'Small Talk', phrases: true, words: parseWords(`
Was machst du beruflich? | Co děláš za práci? | vas machst dú berúflych | | Was machst du so?
Ich bin Krankenschwester. | Jsem zdravotní sestra. | ych byn kraŋknšvestr | | | Povolání bez členu!
Seit wann lernst du Deutsch? | Odkdy se učíš německy? | zajt van lernst dú dojč
Seit drei Monaten. | Tři měsíce. | zajt draj mónatn | | | seit + 3. pád: seit einem Jahr.
Du sprichst sehr gut Deutsch! | Mluvíš moc dobře německy! | dú šprychst zér gút dojč
Danke, aber ich lerne noch. | Díky, ale ještě se učím. | danke ábr ych lerne noch
Was machst du am Wochenende? | Co děláš o víkendu? | vas machst dú am vochnende
Wie war dein Wochenende? | Jaký byl tvůj víkend? | ví vár dajn vochnende
Schönes Wetter heute, oder? | Dnes je hezky, viď? | šénes vetr hojte ódr | | | „…, oder?“ na konci = že jo?
Wie lange bist du schon hier? | Jak dlouho už tu jsi? | ví laŋe byst dú šón hír
Gefällt es dir in Deutschland? | Líbí se ti v Německu? | gefelt es dír yn dojčlant
Ja, sehr! Die Leute sind nett. | Ano, moc! Lidi jsou milí. | já zér dí lojte zynt net
Das ist ja interessant! | To je zajímavé! | das yst já yntresant
Ach, wirklich? | Opravdu? | ach vyrklych | | Echt?
Das freut mich. | To mě těší. | das frojt mych
Viel Spaß! | Hodně zábavy! | fíl špás
Viel Glück! | Hodně štěstí! | fíl glük
Schönen Tag noch! | Hezký zbytek dne! | šénen ták noch
Schönes Wochenende! | Hezký víkend! | šénes vochnende
Gleichfalls! | Vám/tobě taky! | glajchfals | | Danke, dir auch!
Wollen wir uns duzen? | Nechceme si tykat? | volen vír uns dúcn | | | Tykání navrhuje starší nebo výše postavený.
`) }
);

SENTENCES.push(
  ['Ich trinke gern Tee.', 'Ráda piju čaj.'],
  ['Das Essen schmeckt sehr gut.', 'To jídlo moc chutná.'],
  ['Unsere Wohnung hat drei Zimmer.', 'Náš byt má tři pokoje.'],
  ['Der Kühlschrank ist leer.', 'Lednice je prázdná.'],
  ['Am Montag habe ich keine Zeit.', 'V pondělí nemám čas.', ['Ich habe am Montag keine Zeit.']],
  ['Im Sommer fahren wir ans Meer.', 'V létě jedeme k moři.', ['Wir fahren im Sommer ans Meer.']],
  ['Ich weiß nicht, ob er kommt.', 'Nevím, jestli přijde.'],
  ['Warum lernst du Deutsch?', 'Proč se učíš německy?'],
  ['Mein Bruder wohnt in München.', 'Můj bratr bydlí v Mnichově.'],
  ['Wir gehen heute Abend ins Kino.', 'Dnes večer jdeme do kina.', ['Heute Abend gehen wir ins Kino.']]
);
