/* =========================================================
   DATA 3 – tvary sloves a slovní zásoba A1–A2 (činnosti, popis, cestování, příroda)
   ========================================================= */

/* Tvary sloves: [infinitiv, er/sie/es v přítomném čase, préteritum (er), perfektum (er), česky] */
const VERB_FORMS = [
  ['sein', 'ist', 'war', 'ist gewesen', 'být'],
  ['haben', 'hat', 'hatte', 'hat gehabt', 'mít'],
  ['werden', 'wird', 'wurde', 'ist geworden', 'stát se'],
  ['gehen', 'geht', 'ging', 'ist gegangen', 'jít'],
  ['kommen', 'kommt', 'kam', 'ist gekommen', 'přijít'],
  ['fahren', 'fährt', 'fuhr', 'ist gefahren', 'jet'],
  ['fliegen', 'fliegt', 'flog', 'ist geflogen', 'letět'],
  ['laufen', 'läuft', 'lief', 'ist gelaufen', 'běžet, chodit'],
  ['bleiben', 'bleibt', 'blieb', 'ist geblieben', 'zůstat'],
  ['sehen', 'sieht', 'sah', 'hat gesehen', 'vidět'],
  ['essen', 'isst', 'aß', 'hat gegessen', 'jíst'],
  ['trinken', 'trinkt', 'trank', 'hat getrunken', 'pít'],
  ['geben', 'gibt', 'gab', 'hat gegeben', 'dát'],
  ['nehmen', 'nimmt', 'nahm', 'hat genommen', 'vzít'],
  ['sprechen', 'spricht', 'sprach', 'hat gesprochen', 'mluvit'],
  ['lesen', 'liest', 'las', 'hat gelesen', 'číst'],
  ['schreiben', 'schreibt', 'schrieb', 'hat geschrieben', 'psát'],
  ['schlafen', 'schläft', 'schlief', 'hat geschlafen', 'spát'],
  ['finden', 'findet', 'fand', 'hat gefunden', 'najít'],
  ['helfen', 'hilft', 'half', 'hat geholfen', 'pomoci'],
  ['treffen', 'trifft', 'traf', 'hat getroffen', 'potkat'],
  ['wissen', 'weiß', 'wusste', 'hat gewusst', 'vědět'],
  ['kennen', 'kennt', 'kannte', 'hat gekannt', 'znát'],
  ['denken', 'denkt', 'dachte', 'hat gedacht', 'myslet'],
  ['bringen', 'bringt', 'brachte', 'hat gebracht', 'přinést'],
  ['tun', 'tut', 'tat', 'hat getan', 'dělat, konat'],
  ['stehen', 'steht', 'stand', 'hat gestanden', 'stát'],
  ['sitzen', 'sitzt', 'saß', 'hat gesessen', 'sedět'],
  ['liegen', 'liegt', 'lag', 'hat gelegen', 'ležet'],
  ['beginnen', 'beginnt', 'begann', 'hat begonnen', 'začít'],
  ['vergessen', 'vergisst', 'vergaß', 'hat vergessen', 'zapomenout'],
  ['verlieren', 'verliert', 'verlor', 'hat verloren', 'ztratit'],
  ['gewinnen', 'gewinnt', 'gewann', 'hat gewonnen', 'vyhrát'],
  ['rufen', 'ruft', 'rief', 'hat gerufen', 'volat'],
  ['singen', 'singt', 'sang', 'hat gesungen', 'zpívat'],
  ['schwimmen', 'schwimmt', 'schwamm', 'ist geschwommen', 'plavat'],
  ['sterben', 'stirbt', 'starb', 'ist gestorben', 'zemřít'],
  ['steigen', 'steigt', 'stieg', 'ist gestiegen', 'stoupat, nastoupit'],
  ['fallen', 'fällt', 'fiel', 'ist gefallen', 'padat'],
  ['tragen', 'trägt', 'trug', 'hat getragen', 'nést, nosit'],
  ['waschen', 'wäscht', 'wusch', 'hat gewaschen', 'mýt, prát'],
  ['halten', 'hält', 'hielt', 'hat gehalten', 'držet, zastavit'],
  ['lassen', 'lässt', 'ließ', 'hat gelassen', 'nechat'],
  ['ziehen', 'zieht', 'zog', 'hat gezogen', 'táhnout'],
  ['bitten', 'bittet', 'bat', 'hat gebeten', 'prosit'],
  ['bieten', 'bietet', 'bot', 'hat geboten', 'nabízet'],
  ['verstehen', 'versteht', 'verstand', 'hat verstanden', 'rozumět'],
  ['anfangen', 'fängt an', 'fing an', 'hat angefangen', 'začít'],
  ['aufstehen', 'steht auf', 'stand auf', 'ist aufgestanden', 'vstát'],
  ['einladen', 'lädt ein', 'lud ein', 'hat eingeladen', 'pozvat'],
  ['können', 'kann', 'konnte', 'hat gekonnt', 'moci, umět'],
  ['müssen', 'muss', 'musste', 'hat gemusst', 'muset'],
  ['wollen', 'will', 'wollte', 'hat gewollt', 'chtít'],
  ['dürfen', 'darf', 'durfte', 'hat gedurft', 'smět'],
  ['mögen', 'mag', 'mochte', 'hat gemocht', 'mít rád']
];

TOPICS.push(
  { id: 'verben2', icon: '⚡', name: 'Další slovesa', no: 'Noch mehr Verben', words: parseWords(`
fliegen | letět | flígn
laufen | běžet; chodit | laufn | | | V jižním Německu a Rakousku i „jít pěšky“.
schwimmen | plavat | švymen
tanzen | tančit | tancn
singen | zpívat | zyŋen
reisen | cestovat | rajzn
besuchen | navštívit | bezúchn
treffen | potkat, sejít se | trefn | | | Wir treffen uns um acht.
anrufen | zavolat | anrúfn | | | Ich rufe dich an.
einkaufen | nakupovat | ajnkaufn
aufstehen | vstávat | aufštéen
fernsehen | dívat se na televizi | fernzéen
mitkommen | jít s někým | mytkomen
bekommen | dostat | bekomen | | | Pozor, ne „bekommen = být“! Ich bekomme ein Geschenk.
vergessen | zapomenout | fergesn
verlieren | ztratit | ferlíren
erklären | vysvětlit | erklérn
zeigen | ukázat | cajgn
bringen | přinést | bryŋen
holen | dojít pro, přinést | hóln
legen | položit | légn
stellen | postavit | štelen
liegen | ležet | lígn
stehen | stát | štéen
sitzen | sedět | zycn
denken | myslet | deŋkn
glauben | věřit, myslet si | glaubn
wissen | vědět | vysn | | | ich weiß, du weißt, er weiß.
kennen | znát | kenen | | | kennen = znát někoho/něco; wissen = vědět fakt.
`) },
  { id: 'adj', icon: '📏', name: 'Přídavná jména', no: 'Adjektive', words: parseWords(`
groß | velký | grós
klein | malý | klajn
alt | starý | alt
neu | nový | noj
jung | mladý | juŋ
gut | dobrý | gút
schlecht | špatný | šlecht
schön | hezký, krásný | šén
hässlich | ošklivý | heslych
teuer | drahý | tojr | | | Se skloňováním: ein teures Auto (bez -e-).
billig | levný | bylych | | günstig
lang | dlouhý | laŋ
kurz | krátký | kurc
schnell | rychlý | šnel
langsam | pomalý | laŋzam
warm | teplý | varm
kalt | studený | kalt
heiß | horký | hajs
leicht | lehký, snadný | lajcht
schwer | těžký | švér
schwierig | obtížný | švírych
einfach | jednoduchý | ajnfach
richtig | správný | rychtych
falsch | špatný, nesprávný | falš
voll | plný | fol
leer | prázdný | lér
offen | otevřený | ofn | | auf
geschlossen | zavřený | gešlosn | | zu
laut | hlasitý | laut
leise | tichý | lajze
`) },
  { id: 'adj2', icon: '🙂', name: 'Jaký kdo je', no: 'Wie ist jemand?', words: parseWords(`
nett | milý | net
freundlich | přátelský | frojntlych
lustig | vtipný, veselý | lustych
ernst | vážný | ernst
klug | chytrý | klúk
dumm | hloupý | dum
fleißig | pilný | flajsych
faul | líný | faul
ruhig | klidný | rúych
nervös | nervózní | nervés
glücklich | šťastný | glüklych
traurig | smutný | traurych
müde | unavený | müde
krank | nemocný | kraŋk
gesund | zdravý | gezunt
hübsch | hezký (o lidech) | hüpš
stark | silný | štark
schwach | slabý | švach
schlank | štíhlý | šlaŋk
dick | tlustý | dyk
höflich | zdvořilý | héflych
neugierig | zvědavý | nojgírych
ehrlich | upřímný | érlych
mutig | odvážný | mútych
schüchtern | stydlivý | šüchtrn
sympathisch | sympatický | zympátyš
`) },
  { id: 'menschen', icon: '🧑‍🤝‍🧑', name: 'Lidé a vzhled', no: 'Menschen', words: parseWords(`
der Mensch | člověk | menš | Menschen | | n-deklinace: den Menschen, dem Menschen.
die Leute | lidé | lojte | pl | | Jen v množném čísle.
der Junge | kluk | juŋe | Jungen | | n-deklinace. Na jihu der Bub.
das Mädchen | holka, dívka | médchn | Mädchen | | Střední rod! Všechno na -chen je „das“.
der Herr | pán | her | Herren
die Dame | dáma | dáme | Damen
der Erwachsene | dospělý | ervaksene | Erwachsenen
das Gesicht | obličej | gezycht | Gesichter
das Haar | vlas | hár | Haare | | Vlasy = die Haare.
das Auge | oko | auge | Augen
die Nase | nos | náze | Nasen
der Mund | ústa | munt | Münder
blond | blond | blont
lockig | kudrnatý | lokych
groß gewachsen | vysoký (postavou) | grós gevaksn
der Bart | vousy | bárt | Bärte
Sie hat blaue Augen. | Má modré oči. | zí hat blaue augn
Er hat kurze Haare. | Má krátké vlasy. | ér hat kurce háre
Er ist ziemlich groß. | Je dost vysoký. | ér yst címlych grós
Wie sieht sie aus? | Jak vypadá? | ví zít zí aus | | | aussehen = vypadat.
Sie sieht toll aus. | Vypadá skvěle. | zí zít tol aus
der Typ | chlapík, typ | týp | Typen | | Hovorově „der Typ“ = chlápek.
`) },
  { id: 'reise', icon: '✈️', name: 'Cestování', no: 'Reisen', words: parseWords(`
die Reise | cesta | rajze | Reisen
der Flughafen | letiště | flúkháfn | Flughäfen
das Flugzeug | letadlo | flúkcojk | Flugzeuge
der Flug | let | flúk | Flüge
der Bahnhof | nádraží | bánhóf | Bahnhöfe
der Zug | vlak | cúk | Züge
der Bus | autobus | bus | Busse
die Haltestelle | zastávka | halteštele | Haltestellen
die Fahrkarte | jízdenka | fárkarte | Fahrkarten | das Ticket | V Rakousku der Fahrschein.
das Gleis | kolej, nástupiště | glajs | Gleise | | Der Zug fährt von Gleis 5.
der Koffer | kufr | kofr | Koffer
das Gepäck | zavazadla | gepek | -
das Hotel | hotel | hotel | Hotels
die Reservierung | rezervace | rezervíruŋ | Reservierungen
der Pass | pas | pas | Pässe
die Grenze | hranice | grence | Grenzen
der Tourist | turista | turyst | Touristen | | n-deklinace.
die Abfahrt | odjezd | apfárt | Abfahrten
die Ankunft | příjezd | ankunft | Ankünfte
die Verspätung | zpoždění | feršpétuŋ | Verspätungen
umsteigen | přestoupit | umštajgn
einsteigen | nastoupit | ajnštajgn
aussteigen | vystoupit | ausštajgn
buchen | rezervovat | búchn
abfahren | odjet | apfáren
ankommen | přijet | ankomen
hin und zurück | tam a zpět | hyn unt curük
`) },
  { id: 'weg', icon: '🧭', name: 'Na cestě a ptaní se na cestu', no: 'Nach dem Weg fragen', phrases: true, words: parseWords(`
Entschuldigung, wo ist der Bahnhof? | Promiňte, kde je nádraží? | entšuldyguŋ vó yst dér bánhóf
Wie komme ich zum Museum? | Jak se dostanu k muzeu? | ví kome ych cum muzéum | | | zum = zu dem, zur = zu der.
Gehen Sie geradeaus. | Jděte rovně. | géen zí gerádeaus
Gehen Sie nach links. | Jděte doleva. | géen zí nách lyŋks
Biegen Sie rechts ab. | Zahněte doprava. | bígn zí rechts ap
Die zweite Straße links. | Druhá ulice vlevo. | dí cvajte štráse lyŋks
an der Ampel | u semaforu | an dér ampl
an der Kreuzung | na křižovatce | an dér krojcuŋ
Ist es weit? | Je to daleko? | yst es vajt
Es ist ganz in der Nähe. | Je to úplně blízko. | es yst ganc yn dér née
Etwa fünf Minuten zu Fuß. | Asi pět minut pěšky. | etva fünf minútn cú fús
Wo ist die nächste Haltestelle? | Kde je nejbližší zastávka? | vó yst dí néchste halteštele
Welcher Bus fährt ins Zentrum? | Který autobus jede do centra? | velchr bus fért yns centrum
Eine Fahrkarte nach Dresden, bitte. | Jízdenku do Drážďan, prosím. | ajne fárkarte nách drésdn byte
Einfach oder hin und zurück? | Jednosměrnou, nebo zpáteční? | ajnfach ódr hyn unt curük
Von welchem Gleis fährt der Zug? | Z které koleje jede vlak? | fon velchem glajs fért dér cúk
Muss ich umsteigen? | Musím přestupovat? | mus ych umštajgn
Ich habe mich verlaufen. | Zabloudila jsem. | ych hábe mych ferlaufn
Können Sie mir das auf der Karte zeigen? | Můžete mi to ukázat na mapě? | könen zí mír das auf dér karte cajgn
Der Zug hat zwanzig Minuten Verspätung. | Vlak má dvacet minut zpoždění. | dér cúk hat cvancych minútn feršpétuŋ
`) },
  { id: 'laender', icon: '🌍', name: 'Země a jazyky', no: 'Länder und Sprachen', words: parseWords(`
das Land | země, stát; venkov | lant | Länder
Deutschland | Německo | dojčlant
Österreich | Rakousko | ésterajch
die Schweiz | Švýcarsko | švajc | - | | Se členem: in der Schweiz, aus der Schweiz.
Tschechien | Česko | čechyjen | | | Oficiálně die Tschechische Republik.
die Slowakei | Slovensko | slovakaj | - | | Se členem: in der Slowakei.
Polen | Polsko | póln
Ungarn | Maďarsko | uŋarn
Italien | Itálie | itálijen
Frankreich | Francie | fraŋkrajch
Spanien | Španělsko | špánijen
England | Anglie | eŋlant
die USA | USA | dí ú es á | pl | | Množné číslo: in den USA.
Europa | Evropa | ojrópa
der Deutsche | Němec | dojče | Deutschen | | Přídavné skloňování: ein Deutscher, der Deutsche.
die Deutsche | Němka | dojče | Deutschen
der Österreicher | Rakušan | ésterajchr | Österreicher
der Schweizer | Švýcar | švajcr | Schweizer
der Tscheche | Čech | čeche | Tschechen | | n-deklinace.
die Tschechin | Češka | čechyn | Tschechinnen
deutsch | německý | dojč | | | Přídavné jméno malým, jazyk velkým: Ich lerne Deutsch.
tschechisch | český | čechyš
die Sprache | jazyk (řeč) | špráche | Sprachen
die Muttersprache | mateřština | mutršpráche | Muttersprachen
Englisch | angličtina | eŋlyš
Ich spreche ein bisschen Deutsch. | Mluvím trochu německy. | ych špreche ajn bysschn dojč
Ich fahre nach Österreich. | Jedu do Rakouska. | ych fáre nách ésterajch
Ich fahre in die Schweiz. | Jedu do Švýcarska. | ych fáre yn dí švajc | | | Země se členem: in die Schweiz, in die Slowakei, in die USA.
`) },
  { id: 'stadt', icon: '🏙️', name: 'Ve městě', no: 'In der Stadt', words: parseWords(`
die Stadt | město | štat | Städte
das Dorf | vesnice | dorf | Dörfer
die Straße | ulice; silnice | štráse | Straßen
der Platz | náměstí; místo | plac | Plätze
das Zentrum | centrum | centrum | Zentren
die Kirche | kostel | kyrche | Kirchen
das Rathaus | radnice |ráthaus | Rathäuser
der Park | park | park | Parks
das Museum | muzeum | muzéum | Museen
das Kino | kino | kíno | Kinos
das Theater | divadlo | teátr | Theater
die Bank | banka; lavička | baŋk | Banken | | Banka: die Banken, lavička: die Bänke!
die Post | pošta | post | -
die Apotheke | lékárna | apotéke | Apotheken
das Krankenhaus | nemocnice | kraŋknhaus | Krankenhäuser | | V Rakousku das Spital.
der Supermarkt | supermarket | zúprmarkt | Supermärkte
die Bäckerei | pekárna | bekeraj | Bäckereien
das Geschäft | obchod | gešeft | Geschäfte | der Laden
der Markt | trh | markt | Märkte
die Bibliothek | knihovna | bibliotek | Bibliotheken
die Polizei | policie | policaj | -
die Brücke | most | brüke | Brücken
die Ampel | semafor | ampl | Ampeln
die Kreuzung | křižovatka | krojcuŋ | Kreuzungen
die U-Bahn | metro | úbán | U-Bahnen
die Straßenbahn | tramvaj | štrásnbán | Straßenbahnen | die Tram | V Rakousku die Bim (hovorově), ve Švýcarsku das Tram.
der Bürgersteig | chodník | bürgrštajk | Bürgersteige | | V Rakousku der Gehsteig, ve Švýcarsku das Trottoir.
`) },
  { id: 'auto', icon: '🚗', name: 'Auto a doprava', no: 'Auto und Verkehr', words: parseWords(`
das Auto | auto | auto | Autos | die Karre
das Fahrrad | kolo | fárát | Fahrräder | das Rad | Ve Švýcarsku das Velo.
das Motorrad | motorka | mótorát | Motorräder
der Verkehr | doprava, provoz | ferkér | -
der Stau | zácpa | štau | Staus
die Autobahn | dálnice | autobán | Autobahnen
die Tankstelle | benzínka | taŋkštele | Tankstellen
das Benzin | benzín | bencín | -
der Parkplatz | parkoviště | parkplac | Parkplätze
der Führerschein | řidičák | fürršajn | Führerscheine
der Unfall | nehoda | unfal | Unfälle
das Taxi | taxi | taksi | Taxis
der Fahrer | řidič | fárr | Fahrer
das Rad | kolo (u auta) | rát | Räder
die Geschwindigkeit | rychlost | gešvyndychkajt | Geschwindigkeiten
tanken | tankovat | taŋkn
parken | parkovat | parkn | | | Ve Švýcarsku parkieren.
bremsen | brzdit | bremzn
abbiegen | odbočit | apbígn
überholen | předjíždět | übrhóln
zu Fuß | pěšky | cú fús
mit dem Auto | autem | myt dém auto | | | Dopravní prostředek: mit + 3. pád.
`) },
  { id: 'natur', icon: '🌲', name: 'Příroda', no: 'Natur', words: parseWords(`
die Natur | příroda | natúr | -
der Wald | les | valt | Wälder
der Baum | strom | baum | Bäume
die Blume | květina | blúme | Blumen
das Gras | tráva | grás | Gräser
der Berg | hora | berk | Berge
das Gebirge | pohoří | gebyrge | Gebirge
der Fluss | řeka | flus | Flüsse
der See | jezero | zé | Seen | | Pozor: der See = jezero, die See = moře.
das Meer | moře | mér | Meere
der Strand | pláž | štrant | Strände
die Insel | ostrov | ynzl | Inseln
das Tal | údolí | tál | Täler
der Himmel | nebe | hyml | Himmel
die Sonne | slunce | zone | Sonnen
der Mond | měsíc (na obloze) | mónt | Monde
der Stern | hvězda | štern | Sterne
die Erde | země; hlína | érde | -
der Stein | kámen | štajn | Steine
die Luft | vzduch | luft | -
das Feuer | oheň | fojr | Feuer
die Wiese | louka | víze | Wiesen
das Feld | pole | felt | Felder
`) },
  { id: 'natur2', icon: '🥾', name: 'Venku a výlety', no: 'Draußen', words: parseWords(`
draußen | venku | drausn
wandern | chodit na túry | vandrn
spazieren gehen | jít na procházku | špacíren géen
der Ausflug | výlet | ausflúk | Ausflüge
die Wanderung | túra | vandruŋ | Wanderungen
der Weg | cesta | vék | Wege
die Hütte | chata (horská) | hüte | Hütten
das Zelt | stan | celt | Zelte
der Gipfel | vrchol | gypfl | Gipfel
die Aussicht | výhled | auszycht | Aussichten
der Wasserfall | vodopád | vasrfal | Wasserfälle
der Gletscher | ledovec | gletšr | Gletscher
der Schnee | sníh | šné | -
das Eis | led; zmrzlina | ajs | -
Ski fahren | lyžovat | ší fáren
klettern | lézt, šplhat | kletrn
zelten | stanovat | celtn
picknicken | dělat piknik | pyknykn
die Landschaft | krajina | lantšaft | Landschaften
der Sonnenuntergang | západ slunce | zonenuntrgaŋ | Sonnenuntergänge
der Nationalpark | národní park | nacionálpark | Nationalparks
`) },
  { id: 'wetter', icon: '🌦️', name: 'Počasí', no: 'Wetter', words: parseWords(`
das Wetter | počasí | vetr | -
der Regen | déšť | régn | -
der Wind | vítr | vynt | Winde
die Wolke | mrak | volke | Wolken
das Gewitter | bouřka | gevytr | Gewitter
der Nebel | mlha | nébl | -
die Temperatur | teplota | temperatúr | Temperaturen
der Grad | stupeň | grát | Grade | | Es sind zwanzig Grad.
es regnet | prší | es régnet
es schneit | sněží | es šnajt
die Sonne scheint | svítí slunce | dí zone šajnt
es ist windig | fouká vítr | es yst vyndych
es ist bewölkt | je zataženo | es yst bevölkt
sonnig | slunečný | zonych
nass | mokrý | nas
trocken | suchý | trokn
Wie ist das Wetter heute? | Jaké je dnes počasí? | ví yst das vetr hojte
Es ist schönes Wetter. | Je hezky. | es yst šénes vetr
Mir ist kalt. | Je mi zima. | mír yst kalt
die Wettervorhersage | předpověď počasí | vetrfórhérzáge | Wettervorhersagen | der Wetterbericht
`) },
  { id: 'tiere', icon: '🐾', name: 'Zvířata', no: 'Tiere', words: parseWords(`
das Tier | zvíře | tír | Tiere
der Hund | pes | hunt | Hunde
die Katze | kočka | kace | Katzen
das Pferd | kůň | pfert | Pferde
die Kuh | kráva | kú | Kühe
das Schwein | prase | švajn | Schweine | | „Schwein haben“ = mít kliku.
das Schaf | ovce | šáf | Schafe
die Ziege | koza | cíge | Ziegen
das Huhn | slepice | hún | Hühner
der Vogel | pták | fógl | Vögel
die Maus | myš | maus | Mäuse
die Ratte | krysa | rate | Ratten
der Hase | zajíc | háze | Hasen | | n-deklinace.
das Kaninchen | králík | kanínchn | Kaninchen
der Bär | medvěd | bér | Bären | | n-deklinace.
der Wolf | vlk | volf | Wölfe
der Fuchs | liška | fuks | Füchse
das Reh | srnka | ré | Rehe
der Hirsch | jelen | hyrš | Hirsche
das Eichhörnchen | veverka | ajchhörnchn | Eichhörnchen
die Biene | včela | bíne | Bienen
der Schmetterling | motýl | šmetrlyŋ | Schmetterlinge
die Spinne | pavouk | špyne | Spinnen
der Elefant | slon | elefant | Elefanten | | n-deklinace.
der Löwe | lev | léve | Löwen | | n-deklinace.
`) },
  { id: 'kleidung', icon: '👕', name: 'Oblečení', no: 'Kleidung', words: parseWords(`
die Kleidung | oblečení | klajduŋ | -
das Hemd | košile | hemt | Hemden
die Bluse | halenka | blúze | Blusen
das T-Shirt | tričko | tíšért | T-Shirts
der Pullover | svetr | pulóvr | Pullover | der Pulli
die Hose | kalhoty | hóze | Hosen | | Jednotné číslo: eine Hose = jedny kalhoty.
die Jeans | džíny | džíns | Jeans
der Rock | sukně | rok | Röcke
das Kleid | šaty | klajt | Kleider | | Jedny šaty = ein Kleid.
die Jacke | bunda | jake | Jacken
der Mantel | kabát | mantl | Mäntel
die Schuhe | boty | šúe | pl | | Jedna bota: der Schuh.
die Socke | ponožka | zoke | Socken
die Mütze | čepice | müce | Mützen | | V Rakousku die Haube.
der Hut | klobouk | hút | Hüte
der Schal | šála | šál | Schals
die Handschuhe | rukavice | hantšúe | pl
der Gürtel | pásek | gürtl | Gürtel
die Größe | velikost | gréze | Größen
anziehen | obléknout (si) | ancíen
ausziehen | svléknout (si) | auscíen
anprobieren | zkusit si (oblečení) | anprobíren
tragen | nosit, mít na sobě | trágn
Welche Größe haben Sie? | Jakou máte velikost? | velche gréze hábn zí
Kann ich das anprobieren? | Můžu si to zkusit? | kan ych das anprobíren
Das steht dir gut. | To ti sluší. | das štét dír gút
`) }
);

SENTENCES.push(
  ['Ich fahre mit dem Zug nach Wien.', 'Jedu vlakem do Vídně.', ['Mit dem Zug fahre ich nach Wien.']],
  ['Der Zug hat Verspätung.', 'Vlak má zpoždění.'],
  ['Es regnet schon den ganzen Tag.', 'Prší už celý den.'],
  ['Mir ist kalt.', 'Je mi zima.'],
  ['Sie trägt ein rotes Kleid.', 'Má na sobě červené šaty.'],
  ['Wir wandern gern in den Alpen.', 'Rádi chodíme na túry v Alpách.'],
  ['Der Hund schläft unter dem Tisch.', 'Pes spí pod stolem.', ['Unter dem Tisch schläft der Hund.']],
  ['Mein Vater ist sehr fleißig.', 'Můj táta je velmi pilný.']
);
