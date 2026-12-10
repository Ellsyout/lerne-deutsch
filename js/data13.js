/* =========================================================
   DATA 13 – slovní zásoba A2, týdny 19–24
   Řádek: německy | česky | množné číslo | hovorově | poznámka
   ========================================================= */
TOPICS.push(
  { id: 'a2_gebaeude', level: 'A2', icon: '🏛️', name: 'Budovy a místa ve městě', no: 'Gebäude und Orte', words: parseB(`
das Gebäude | budova | Gebäude
der Dom | dóm, katedrála | Dome
das Schloss | zámek | Schlösser
die Burg | hrad | Burgen
das Denkmal | památník | Denkmäler
der Turm | věž | Türme
der Spielplatz | dětské hřiště | Spielplätze
der Friedhof | hřbitov | Friedhöfe
die Feuerwehr | hasiči | Feuerwehren
das Parkhaus | parkovací dům | Parkhäuser
der Kreisverkehr | kruhový objezd | Kreisverkehre
der Fußgängerweg | chodník | Fußgängerwege
die Fußgängerzone | pěší zóna | Fußgängerzonen
die Altstadt | staré město | Altstädte
der Stadtteil | čtvrť | Stadtteile
der Vorort | předměstí | Vororte
`) },
  { id: 'a2_landschaft', level: 'A2', icon: '⛰️', name: 'Krajina', no: 'Landschaft', words: parseB(`
der Hügel | kopec | Hügel
der Bach | potok | Bäche
der Teich | rybník | Teiche
das Ufer | břeh | Ufer
die Küste | pobřeží | Küsten
die Höhle | jeskyně | Höhlen
die Wüste | poušť | Wüsten
der Bauernhof | statek | Bauernhöfe
auf dem Land | na venkově
in den Bergen | na horách
steil | strmý
flach | plochý, rovný
tief | hluboký
breit | široký
eng | úzký, těsný
der Felsen | skála | Felsen
die Schlucht | soutěska | Schluchten
die Bucht | zátoka | Buchten
die Halbinsel | poloostrov | Halbinseln
der Vulkan | sopka | Vulkane
der Horizont | obzor | Horizonte
`) },
  { id: 'a2_pflanzen', level: 'A2', icon: '🌻', name: 'Rostliny a zahrada', no: 'Pflanzen und Garten', words: parseB(`
die Pflanze | rostlina | Pflanzen
die Rose | růže | Rosen
die Tulpe | tulipán | Tulpen
der Rasen | trávník | Rasen
der Strauch | keř | Sträucher
das Blatt | list | Blätter
der Ast | větev | Äste
die Wurzel | kořen | Wurzeln
der Samen | semeno | Samen
der Blumentopf | květináč | Blumentöpfe
die Gießkanne | konev | Gießkannen
die Eiche | dub | Eichen
die Tanne | jedle | Tannen
die Birke | bříza | Birken
blühen | kvést
pflanzen | sázet
ernten | sklízet
den Rasen mähen | sekat trávník
welk | uvadlý
`) },
  { id: 'a2_symptome', level: 'A2', icon: '🤒', name: 'Nemoci a příznaky', no: 'Krankheiten und Symptome', words: parseB(`
die Halsschmerzen | bolest v krku | pl
die Kopfschmerzen | bolest hlavy | pl
die Bauchschmerzen | bolest břicha | pl
die Zahnschmerzen | bolest zubů | pl
die Rückenschmerzen | bolest zad | pl
der Durchfall | průjem | -
die Übelkeit | nevolnost | -
der Schwindel | závrať | -
die Wunde | rána | Wunden
niesen | kýchat
bluten | krvácet
sich übergeben | zvracet | | kotzen (vulgárně)
verletzt | zraněný
gebrochen | zlomený
geschwollen | oteklý
erschöpft | vyčerpaný
`) },
  { id: 'a2_apotheke', level: 'A2', icon: '💊', name: 'Lékárna a léky', no: 'Apotheke', words: parseB(`
die Tropfen | kapky | pl
die Salbe | mast | Salben
das Pflaster | náplast | Pflaster
der Verband | obvaz | Verbände
das Thermometer | teploměr | Thermometer
rezeptfrei | volně prodejný
verschreiben | předepsat
einnehmen | užívat (lék)
dreimal täglich | třikrát denně
vor dem Essen | před jídlem
nach dem Essen | po jídle
die Packungsbeilage | příbalový leták | Packungsbeilagen | der Beipackzettel
die Kopfschmerztablette | prášek na hlavu | Kopfschmerztabletten
das Hustenbonbon | bonbon proti kašli | Hustenbonbons
der Notdienst | pohotovost (lékárna) | Notdienste
die Schmerztablette | prášek proti bolesti | Schmerztabletten
das Nasenspray | sprej do nosu | Nasensprays
die Augentropfen | oční kapky | pl
das Desinfektionsmittel | dezinfekce | Desinfektionsmittel
die Dosis | dávka | Dosen
das Mittel gegen Husten | lék proti kašli
`) },
  { id: 'a2_beimarzt', level: 'A2', icon: '🩺', name: 'U lékaře', no: 'Beim Arzt', phrases: true, words: parseB(`
Ich hätte gern einen Termin. | Chtěla bych se objednat.
Ich habe starke Schmerzen. | Mám silné bolesti.
Mir ist schwindelig. | Točí se mi hlava.
Ich habe seit drei Tagen Fieber. | Tři dny mám horečku.
Ich habe mich am Fuß verletzt. | Poranila jsem si nohu.
Ich nehme die Pille. | Beru antikoncepci.
Ich bin schwanger. | Jsem těhotná.
Muss ich im Bett bleiben? | Musím zůstat v posteli?
Wie oft muss ich die Tabletten nehmen? | Jak často mám brát ty prášky?
Brauche ich eine Krankmeldung? | Potřebuju neschopenku?
Können Sie mich krankschreiben? | Můžete mi napsat neschopenku?
Ich kann nicht schlafen. | Nemůžu spát.
Ich habe keinen Appetit. | Nemám chuť k jídlu.
Ich huste die ganze Nacht. | Celou noc kašlu.
Mein Hals ist ganz rot. | Krk mám celý rudý.
Ich bin gestürzt. | Upadla jsem.
Ist es etwas Schlimmes? | Je to něco vážného?
Wann soll ich wiederkommen? | Kdy mám přijít znovu?
`) },
  { id: 'a2_beziehungen', level: 'A2', icon: '💞', name: 'Vztahy', no: 'Beziehungen', words: parseB(`
die Ehe | manželství | Ehen
der Ehemann | manžel | Ehemänner
die Ehefrau | manželka | Ehefrauen
die Scheidung | rozvod | Scheidungen
der Bekannte | známý | Bekannten
getrennt | odloučený
sich verstehen | rozumět si
die Verlobung | zasnoubení | Verlobungen
verlobt | zasnoubený
der Verlobte | snoubenec | Verlobten
das Paar | pár (dvojice) | Paare
das Ehepaar | manželský pár | Ehepaare
die Witwe | vdova | Witwen
verwitwet | ovdovělý
flirten | flirtovat
sich küssen | líbat se
umarmen | obejmout
der Liebeskummer | trápení z lásky | -
vermissen | chybět, postrádat | | Ich vermisse dich.
`) },
  { id: 'a2_feste', level: 'A2', icon: '🎄', name: 'Svátky a oslavy', no: 'Feste und Feiertage', words: parseB(`
der Weihnachtsbaum | vánoční stromek | Weihnachtsbäume | der Christbaum
das Osterei | velikonoční vajíčko | Ostereier
der Karneval | karneval, masopust | Karnevale | der Fasching (jih, rak.), die Fasnacht (šv.)
das Feuerwerk | ohňostroj | Feuerwerke
schenken | darovat
der Muttertag | Den matek | Muttertage
der Valentinstag | Valentýn | Valentinstage
der Nikolaustag | Mikuláš (6. 12.) | Nikolaustage
Pfingsten | Letnice
der Tag der Deutschen Einheit | Den německé jednoty (3. 10.) | -
das Oktoberfest | Oktoberfest | Oktoberfeste | die Wiesn
die Hochzeitsfeier | svatební hostina | Hochzeitsfeiern
das Jubiläum | výročí | Jubiläen
der Polterabend | večer před svatbou | Polterabende
die Bescherung | rozdávání dárků | Bescherungen
das Plätzchen | vánoční cukroví | Plätzchen | das Keks (rak.), das Guetzli (šv.)
das Kostüm | kostým | Kostüme
sich verkleiden | převléknout se, maskovat se
`) },
  { id: 'a2_wuensche', level: 'A2', icon: '🎉', name: 'Přání a blahopřání', no: 'Glückwünsche', phrases: true, words: parseB(`
Frohe Weihnachten! | Veselé Vánoce!
Frohe Ostern! | Veselé Velikonoce!
Einen guten Rutsch ins neue Jahr! | Šťastný vstup do nového roku!
Zum Wohl! | Na zdraví! (formálněji)
Viel Erfolg! | Hodně úspěchů!
Gute Reise! | Šťastnou cestu!
Herzliches Beileid. | Upřímnou soustrast.
Danke für die Einladung! | Díky za pozvání!
Das ist aber lieb von dir! | To je od tebe ale milé!
Alles Liebe! | Všechno nejlepší! (srdečně)
Gesundheit! | Na zdraví! (po kýchnutí)
Toi, toi, toi! | Ať se daří! Zlom vaz!
Herzlich willkommen! | Srdečně vítejte!
Schöne Feiertage! | Hezké svátky!
Gute Besserung und viel Kraft! | Brzké uzdravení a hodně síly!
`) },
  { id: 'a2_job', level: 'A2', icon: '🧑‍💼', name: 'V práci', no: 'Im Job', words: parseB(`
der Betrieb | podnik, provoz | Betriebe
die Abteilung | oddělení | Abteilungen
der Mitarbeiter | zaměstnanec, spolupracovník | Mitarbeiter
der Kunde | zákazník | Kunden
die Kundin | zákaznice | Kundinnen
die Aufgabe | úkol | Aufgaben
das Projekt | projekt | Projekte
die Mittagspause | polední pauza | Mittagspausen
die Kantine | závodní jídelna | Kantinen
der Urlaubstag | den dovolené | Urlaubstage
krank sein | být nemocný
vereinbaren | domluvit (termín)
zuständig | příslušný, odpovědný
beschäftigt | zaneprázdněný
die Stechuhr | píchačky | Stechuhren
die Dienstreise | služební cesta | Dienstreisen
die Deadline | termín odevzdání | Deadlines
die Visitenkarte | vizitka | Visitenkarten
`) },
  { id: 'a2_computer', level: 'A2', icon: '💻', name: 'Počítač a internet', no: 'Computer und Internet', words: parseB(`
der Ordner | složka; šanon | Ordner
das Programm | program | Programme
die Webseite | webová stránka | Webseiten
der Link | odkaz | Links
einschalten | zapnout
ausschalten | vypnout
eingeben | zadat
sich einloggen | přihlásit se
sich ausloggen | odhlásit se
installieren | nainstalovat
aktualisieren | aktualizovat
abstürzen | spadnout (program)
der Bildschirmschoner | spořič obrazovky | Bildschirmschoner
der Benutzername | uživatelské jméno | Benutzernamen
der Anhang | příloha | Anhänge
der Browser | prohlížeč | Browser
die Suchmaschine | vyhledávač | Suchmaschinen
googeln | googlit
kopieren | kopírovat
einfügen | vložit
scrollen | posouvat (stránku)
die Taste | klávesa | Tasten
`) },
  { id: 'a2_email', level: 'A2', icon: '📧', name: 'E-maily a zprávy', no: 'E-Mails schreiben', phrases: true, words: parseB(`
Liebe Anna, | Milá Anno, (neformální oslovení)
Lieber Tom, | Milý Tome,
Hallo zusammen, | Ahoj všichni,
Sehr geehrte Frau Schmidt, | Vážená paní Schmidtová,
Vielen Dank für deine Nachricht. | Díky za tvou zprávu.
Ich schreibe dir, weil … | Píšu ti, protože …
Leider kann ich nicht kommen. | Bohužel nemůžu přijít.
Kannst du mir bitte Bescheid geben? | Můžeš mi prosím dát vědět?
Im Anhang schicke ich dir die Fotos. | V příloze ti posílám fotky.
Ich freue mich auf deine Antwort. | Těším se na tvou odpověď.
Melde dich mal! | Ozvi se!
Viele Grüße | Hodně pozdravů
Liebe Grüße | Srdečné pozdravy | LG
Bis bald! | Brzy na viděnou!
Wie geht es dir? Mir geht es gut. | Jak se máš? Mám se dobře.
Entschuldige, dass ich erst jetzt antworte. | Promiň, že odpovídám až teď.
Ich hoffe, es geht dir gut. | Doufám, že se máš dobře.
Grüß deine Familie von mir! | Pozdravuj ode mě rodinu!
Hast du am Freitag Zeit? | Máš v pátek čas?
`) },
  { id: 'a2_adjektive', level: 'A2', icon: '🎨', name: 'Přídavná jména A2', no: 'Adjektive A2', words: parseB(`
angenehm | příjemný
unangenehm | nepříjemný
bequem | pohodlný
gefährlich | nebezpečný
sicher | bezpečný; jistý
wichtig | důležitý
möglich | možný
unmöglich | nemožný
nötig | nutný
fertig | hotový
bereit | připravený
weich | měkký
hart | tvrdý
modern | moderní
privat | soukromý
öffentlich | veřejný
`) },
  { id: 'a2_adverbien', level: 'A2', icon: '⏱️', name: 'Příslovce času a místa', no: 'Adverbien', words: parseB(`
damals | tenkrát
früher | dříve
später | později
sofort | hned
gleich | hned; stejný
endlich | konečně
schließlich | nakonec
zuerst | nejdřív
danach | potom
inzwischen | mezitím
selten | zřídka
meistens | většinou
drinnen | uvnitř
oben | nahoře
unten | dole
vorne | vpředu
hinten | vzadu
überall | všude
irgendwo | někde
nirgends | nikde
`) },
  { id: 'a2_mengen', level: 'A2', icon: '⚖️', name: 'Množství a míry', no: 'Mengen und Maße', words: parseB(`
das Kilo | kilo | Kilos | | ein Kilo Äpfel (bez von)
das Gramm | gram | Gramm
das Pfund | půl kila | Pfunde | | V obchodě: ein Pfund = 500 g.
der Liter | litr | Liter
der Meter | metr | Meter
der Zentimeter | centimetr | Zentimeter
der Kilometer | kilometr | Kilometer
die Dose | plechovka | Dosen
die Packung | balení | Packungen
die Tüte | sáček | Tüten | das Sackerl (rak.)
das Stück | kus | Stücke
die Scheibe | plátek | Scheiben
der Becher | kelímek | Becher
das Viertel | čtvrtina | Viertel
das Dutzend | tucet | Dutzende
ein paar | pár (několik)
ein bisschen | trochu
genug | dost
mehr | více
weniger | méně
die meisten | většina
`) },
  { id: 'a2_probleme', level: 'A2', icon: '🛠️', name: 'Když se něco pokazí', no: 'Probleme und Pannen', words: parseB(`
das Problem | problém | Probleme
die Panne | porucha | Pannen
der Diebstahl | krádež | Diebstähle
der Dieb | zloděj | Diebe
die Anzeige | oznámení (na policii); inzerát | Anzeigen
der Schlüsseldienst | zámečnická služba | Schlüsseldienste
kaputt | rozbitý
defekt | vadný
gestohlen | ukradený
verloren | ztracený
kaputtgehen | rozbít se
stehlen | ukrást
sich beschweren | stěžovat si
Hilfe! | Pomoc!
Vorsicht! | Pozor!
Achtung! | Pozor!
`) },
  { id: 'a2_wohnungssuche', level: 'A2', icon: '🏘️', name: 'Hledání bytu', no: 'Wohnungssuche', words: parseB(`
die Wohnungssuche | hledání bytu | -
der Makler | realitní makléř | Makler
der Quadratmeter | metr čtvereční | Quadratmeter | | 60 m² = 60 Quadratmeter
das Erdgeschoss | přízemí | Erdgeschosse | das Parterre
möbliert | zařízený
renoviert | zrekonstruovaný
zentral | v centru
ruhig gelegen | v klidné lokalitě
der Mitbewohner | spolubydlící | Mitbewohner
vermieten | pronajmout (komu)
die Altbauwohnung | byt ve starém domě | Altbauwohnungen
der Neubau | novostavba | Neubauten
die Einbauküche | kuchyňská linka | Einbauküchen
der Nachmieter | další nájemník | Nachmieter
die Zweizimmerwohnung | dvoupokojový byt | Zweizimmerwohnungen
die Hausverwaltung | správa domu | Hausverwaltungen
`) },
  { id: 'a2_reklamieren', level: 'A2', icon: '📢', name: 'Reklamace a stížnosti', no: 'Reklamieren', phrases: true, words: parseB(`
Ich möchte etwas reklamieren. | Chtěla bych něco reklamovat.
Das Gerät funktioniert nicht. | Ten přístroj nefunguje.
Das ist kaputt. | Je to rozbité.
Hier fehlt ein Teil. | Tady chybí díl.
Ich habe den Kassenbon dabei. | Mám s sebou účtenku.
Ich hätte gern mein Geld zurück. | Chtěla bych vrátit peníze.
Das ist nicht in Ordnung. | To není v pořádku.
Ich möchte mit dem Chef sprechen. | Chtěla bych mluvit s vedoucím.
Entschuldigen Sie die Störung. | Promiňte, že ruším.
Das tut mir wirklich leid. | To mě opravdu mrzí.
Kein Problem, das kann passieren. | To nic, to se stává.
Könnten Sie das bitte reparieren? | Mohl byste to prosím opravit?
Wann kommt der Techniker? | Kdy přijde technik?
Die Heizung ist schon wieder kaputt. | Topení je zase rozbité.
Die Ware ist beschädigt angekommen. | Zboží přišlo poškozené.
Die Größe passt nicht. | Velikost nesedí.
Ich habe die falsche Farbe bekommen. | Dostala jsem špatnou barvu.
Die Lieferung ist noch nicht angekommen. | Zásilka ještě nepřišla.
`) }
);
