/* =========================================================
   DATA 4 – slovíčka A1–A2 (práce, zdraví, volný čas, nákupy, pocity)
   ========================================================= */
TOPICS.push(
  { id: 'arbeit', icon: '💼', name: 'Práce', no: 'Arbeit', words: parseWords(`
die Arbeit | práce | arbajt | Arbeiten | die Maloche
der Job | práce, job | džop | Jobs
die Firma | firma | fyrma | Firmen
das Büro | kancelář | büró | Büros
der Chef | šéf | šef | Chefs
die Chefin | šéfová | šefyn | Chefinnen
der Kollege | kolega | kolége | Kollegen | | n-deklinace: den Kollegen.
die Kollegin | kolegyně | kolégyn | Kolleginnen
der Termin | schůzka, termín | termín | Termine
die Besprechung | porada | bešprechuŋ | Besprechungen | das Meeting
das Gehalt | plat | gehalt | Gehälter
der Lohn | mzda | lón | Löhne
die Stelle | pracovní místo | štele | Stellen
die Bewerbung | žádost o místo | beverbuŋ | Bewerbungen
der Lebenslauf | životopis | lébnslauf | Lebensläufe
der Vertrag | smlouva | fertrák | Verträge
der Feierabend | konec pracovní doby | fajrábnt | Feierabende | | „Schönen Feierabend!“ = Hezký večer po práci!
die Pause | přestávka | pauze | Pausen
die Überstunde | přesčas | übrštunde | Überstunden
arbeitslos | nezaměstnaný | arbajtslós
verdienen | vydělávat | ferdínen
sich bewerben | ucházet se | zych beverbn | | | Ich bewerbe mich um die Stelle.
Vollzeit | plný úvazek | folcajt
Teilzeit | částečný úvazek | tajlcajt
Ich arbeite bei Siemens. | Pracuju v Siemensu. | ych arbajte baj zímens | | | U firmy: bei.
`) },
  { id: 'berufe', icon: '👩‍⚕️', name: 'Povolání', no: 'Berufe', words: parseWords(`
der Beruf | povolání | berúf | Berufe
der Arzt | lékař | ártst | Ärzte
die Ärztin | lékařka | értstyn | Ärztinnen
die Krankenschwester | zdravotní sestra | kraŋknšvestr | Krankenschwestern | | Oficiálně die Pflegefachkraft.
der Pfleger | ošetřovatel | pflégr | Pfleger
der Ingenieur | inženýr | yndženjér | Ingenieure
der Programmierer | programátor | programírr | Programmierer
der Verkäufer | prodavač | ferkojfr | Verkäufer
die Verkäuferin | prodavačka | ferkojferyn | Verkäuferinnen
der Koch | kuchař | koch | Köche
die Köchin | kuchařka | köchyn | Köchinnen
der Polizist | policista | policyst | Polizisten | | n-deklinace.
der Mechaniker | mechanik | mechánykr | Mechaniker
der Handwerker | řemeslník | hantverkr | Handwerker
der Elektriker | elektrikář | eléktrykr | Elektriker
der Friseur | kadeřník | frizér | Friseure
der Anwalt | advokát | anvalt | Anwälte
der Student | student | študent | Studenten | | n-deklinace.
die Studentin | studentka | študentyn | Studentinnen
der Rentner | důchodce | rentnr | Rentner | | V Rakousku der Pensionist.
der Bauer | zemědělec | bauer | Bauern
der Journalist | novinář | žurnalyst | Journalisten | | n-deklinace.
die Hausfrau | žena v domácnosti | hausfrau | Hausfrauen
Was sind Sie von Beruf? | Jaké máte povolání? | vas zynt zí fon berúf
Ich bin Lehrerin. | Jsem učitelka. | ych byn lérryn | | | Povolání bez členu.
`) },
  { id: 'zahlen2', icon: '💶', name: 'Čísla a peníze', no: 'Zahlen und Geld', words: parseWords(`
dreißig | třicet | drajsych | | | S ß, ne -zig!
vierzig | čtyřicet | fírcych
fünfzig | padesát | fünfcych
sechzig | šedesát | zechcych
siebzig | sedmdesát | zíbcych
achtzig | osmdesát | achcych
neunzig | devadesát | nojncych
hundert | sto | hundrt
tausend | tisíc | tauznt
die Million | milion | milión | Millionen
einundzwanzig | dvacet jedna | ajnuntcvancych | | | Jednotky před desítkami: einundzwanzig = „jedna a dvacet“.
fünfundvierzig | čtyřicet pět | fünfuntfírcych
der Euro | euro | ojro | Euro | | Po čísle bez -s: zehn Euro.
der Cent | cent | cent | Cent
der Franken | frank (švýcarský) | fraŋkn | Franken
die Hälfte | polovina | helfte | Hälften
das Prozent | procento | procent | Prozent
der Preis | cena | prajs | Preise
kosten | stát (o ceně) | kostn
bar | v hotovosti | bár | | | Bar oder mit Karte?
das Konto | účet (v bance) | konto | Konten
sparen | šetřit | špáren
ausgeben | utrácet | ausgébn
günstig | výhodný, levný | günstych
Das macht zwölf Euro fünfzig. | Dělá to 12,50 €. | das macht cvölf ojro fünfcych
`) },
  { id: 'buero', icon: '🖇️', name: 'Fráze v práci', no: 'Im Büro', phrases: true, words: parseWords(`
Ich habe einen Termin um zehn. | V deset mám schůzku. | ych hábe ajnen termín um cén
Können wir den Termin verschieben? | Můžeme schůzku přesunout? | könen vír dén termín feršíbn
Ich bin heute im Homeoffice. | Dnes pracuju z domu. | ych byn hojte ym hómofys
Ich schicke Ihnen die E-Mail. | Pošlu Vám ten e-mail. | ych šyke ínen dí ímejl
Mit freundlichen Grüßen | S přátelským pozdravem | myt frojntlychn grúsn | | | Formální závěr dopisu nebo e-mailu.
Sehr geehrte Damen und Herren, | Vážené dámy, vážení pánové, | zér geérte dámen unt heren | | | Formální oslovení neznámého adresáta.
Liebe Frau Müller, | Milá paní Müllerová, | líbe frau müler | | | Méně formální oslovení.
Ich bin krank und komme heute nicht. | Jsem nemocná a dnes nepřijdu. | ych byn kraŋk unt kome hojte nycht
Wann ist die Besprechung? | Kdy je porada? | van yst dí bešprechuŋ
Ich bin gleich zurück. | Hned jsem zpátky. | ych byn glajch curük
Haben Sie kurz Zeit? | Máte chvilku? | hábn zí kurc cajt
Das erledige ich sofort. | To hned vyřídím. | das erlédyge ych zofort
Schönen Feierabend! | Hezký večer (po práci)! | šénen fajrábnt
Ich habe Urlaub. | Mám dovolenou. | ych hábe úrlaup
Bis wann brauchen Sie das? | Do kdy to potřebujete? | bys van brauchn zí das
Ich melde mich morgen. | Ozvu se zítra. | ych melde mych morgn
Der Drucker funktioniert nicht. | Tiskárna nefunguje. | dér drukr fuŋkcionírt nycht
`) },
  { id: 'verben3', icon: '🔄', name: 'Slovesa do práce a života', no: 'Wichtige Verben', words: parseWords(`
anfangen | začít | anfaŋen | | | Odlučitelné: Der Film fängt um acht an.
aufhören | přestat | aufhérn
beginnen | začít | begynen
enden | končit | endn
benutzen | používat | benucn
schicken | poslat | šykn
versuchen | zkusit | ferzúchn
entscheiden | rozhodnout | entšajdn
planen | plánovat | plánen
organisieren | organizovat | organizíren
vorbereiten | připravit | fórberajtn
kontrollieren | kontrolovat | kontrolíren
reparieren | opravit | reparíren
ändern | změnit | endrn
erledigen | vyřídit | erlédygn
verkaufen | prodávat | ferkaufn
leihen | půjčit | lajen
mitbringen | přinést s sebou | mytbryŋen
ausfüllen | vyplnit | ausfülen | | | ein Formular ausfüllen
unterschreiben | podepsat | untršrajbn
sich treffen | sejít se | zych trefn
sich freuen | těšit se, mít radost | zych frojen | | | auf + 4. pád = těšit se na; über + 4. pád = mít radost z.
sich kümmern um | starat se o | zych kümrn um
`) },
  { id: 'koerper', icon: '🫀', name: 'Tělo', no: 'Körper', words: parseWords(`
der Körper | tělo | körpr | Körper
der Kopf | hlava | kopf | Köpfe
der Hals | krk | hals | Hälse
die Schulter | rameno | šultr | Schultern
der Arm | paže | arm | Arme
die Hand | ruka | hant | Hände
der Finger | prst | fyŋr | Finger
der Bauch | břicho | bauch | Bäuche
der Rücken | záda | rükn | Rücken
das Bein | noha | bajn | Beine
das Knie | koleno | kný | Knie
der Fuß | chodidlo, noha | fús | Füße
das Ohr | ucho | ór | Ohren
der Zahn | zub | cán | Zähne
die Zunge | jazyk (v ústech) | cuŋe | Zungen
das Herz | srdce | herc | Herzen
die Haut | kůže | haut | Häute
das Blut | krev | blút | -
der Magen | žaludek | mágn | Mägen
die Brust | hruď | brust | Brüste
`) },
  { id: 'gesundheit', icon: '🩺', name: 'Zdraví', no: 'Gesundheit', words: parseWords(`
die Gesundheit | zdraví | gezunthajt | -
die Krankheit | nemoc | kraŋkhajt | Krankheiten
der Schmerz | bolest | šmerc | Schmerzen
das Fieber | horečka | fíbr | -
der Husten | kašel | hústn | -
der Schnupfen | rýma | šnupfn | -
die Erkältung | nachlazení | erkeltuŋ | Erkältungen
die Grippe | chřipka | grype | Grippen
das Medikament | lék | medykament | Medikamente
die Tablette | tableta | tablete | Tabletten
das Rezept | recept | recept | Rezepte
die Versicherung | pojištění | ferzychruŋ | Versicherungen
die Krankenkasse | zdravotní pojišťovna | kraŋknkase | Krankenkassen
der Notfall | naléhavý případ | nótfal | Notfälle
der Krankenwagen | sanitka | kraŋknvágn | Krankenwagen | | Tísňové volání 112.
die Verletzung | zranění | ferlecuŋ | Verletzungen
weh tun | bolet | vé tún | | | Mir tut der Kopf weh. = Bolí mě hlava.
husten | kašlat | hústn
sich erholen | zotavit se | zych erhóln
krankgeschrieben | v pracovní neschopnosti | kraŋkgešríbn
Ich habe Kopfschmerzen. | Bolí mě hlava. | ych hábe kopfšmercn
Mir ist schlecht. | Je mi špatně. | mír yst šlecht
Ich bin erkältet. | Jsem nachlazená. | ych byn erkeltet
`) },
  { id: 'arzt', icon: '🏥', name: 'U lékaře', no: 'Beim Arzt', phrases: true, words: parseWords(`
Ich möchte einen Termin vereinbaren. | Chtěla bych se objednat. | ych möchte ajnen termín ferajnbáren
Was fehlt Ihnen? | Co Vám chybí? (Co Vás trápí?) | vas félt ínen
Wo tut es weh? | Kde to bolí? | vó tút es vé
Hier tut es weh. | Tady to bolí. | hír tút es vé
Seit wann haben Sie die Beschwerden? | Odkdy máte potíže? | zajt van hábn zí dí bešvérdn
Seit gestern. | Od včerejška. | zajt gestrn
Ich habe Fieber und Husten. | Mám horečku a kašel. | ych hábe fíbr unt hústn
Sind Sie allergisch? | Jste alergická? | zynt zí alergyš
Ich bin allergisch gegen Penicillin. | Jsem alergická na penicilin. | ych byn alergyš gégn penicilín
Machen Sie bitte den Oberkörper frei. | Svlékněte se prosím do půli těla. | machn zí byte dén óbrkörpr fraj
Nehmen Sie die Tabletten dreimal täglich. | Berte prášky třikrát denně. | némen zí dí tabletn drajmál téklych
Ich schreibe Sie für drei Tage krank. | Napíšu Vám neschopenku na tři dny. | ych šrajbe zí fúr draj táge kraŋk
Haben Sie Ihre Versichertenkarte dabei? | Máte s sebou kartičku pojištěnce? | hábn zí íre ferzychrtnkarte dabaj
Gute Besserung! | Brzké uzdravení! | gúte besruŋ
Ich brauche einen Arzt! | Potřebuju lékaře! | ych brauche ajnen ártst
Rufen Sie einen Krankenwagen! | Zavolejte sanitku! | rúfn zí ajnen kraŋknvágn
`) },
  { id: 'technik', icon: '💻', name: 'Technika a internet', no: 'Technik', words: parseWords(`
das Internet | internet | yntrnet | -
die E-Mail | e-mail | ímejl | E-Mails | | V Rakousku a Švýcarsku i das E-Mail.
die Nachricht | zpráva | náchrycht | Nachrichten
der Laptop | notebook | leptop | Laptops
der Bildschirm | obrazovka | byltšyrm | Bildschirme
die Tastatur | klávesnice | tastatúr | Tastaturen
das Passwort | heslo | pasvort | Passwörter
die App | aplikace | ep | Apps
das WLAN | wifi | vélán | WLANs | | Ve Švýcarsku das WiFi.
der Akku | baterie (mobilu) | aku | Akkus
das Ladegerät | nabíječka | ládegerét | Ladegeräte
die Datei | soubor | dataj | Dateien
der Drucker | tiskárna | drukr | Drucker
herunterladen | stáhnout | herúntrládn | | runterladen
hochladen | nahrát | hóchládn
speichern | uložit | špajchrn
löschen | smazat | löšn
drucken | tisknout | drukn
klicken | kliknout | klykn
online | online | onlajn
Wie ist das WLAN-Passwort? | Jaké je heslo na wifi? | ví yst das vélán pasvort
Mein Akku ist leer. | Mám vybitý mobil. | majn aku yst lér
`) },
  { id: 'telefon', icon: '📞', name: 'Telefonování', no: 'Am Telefon', phrases: true, words: parseWords(`
Hallo, hier ist Anna Novák. | Haló, tady Anna Nováková. | halo hír yst ana novák | | | Němci se do telefonu hlásí příjmením.
Kann ich bitte mit Herrn Weber sprechen? | Můžu prosím mluvit s panem Weberem? | kan ych byte myt hern vébr špréchn
Einen Moment, bitte. | Moment, prosím. | ajnen moment byte
Ich verbinde Sie. | Přepojím Vás. | ych ferbynde zí
Er ist gerade nicht da. | Zrovna tu není. | ér yst geráde nycht dá
Kann ich eine Nachricht hinterlassen? | Můžu nechat vzkaz? | kan ych ajne náchrycht hyntrlasn
Können Sie mich zurückrufen? | Můžete mi zavolat zpátky? | könen zí mych curükrúfn
Wie ist Ihre Telefonnummer? | Jaké je Vaše telefonní číslo? | ví yst íre telefónumr
Ich habe mich verwählt. | Spletla jsem si číslo. | ych hábe mych fervélt
Die Verbindung ist schlecht. | Spojení je špatné. | dí ferbynduŋ yst šlecht
Ich höre Sie schlecht. | Špatně Vás slyším. | ych hére zí šlecht
Können Sie das bitte buchstabieren? | Můžete to prosím hláskovat? | könen zí das byte búchštabíren
Auf Wiederhören! | Na slyšenou! | auf vídrhérn | | | Po telefonu místo „auf Wiedersehen“.
Ich rufe wegen des Termins an. | Volám kvůli termínu. | ych rúfe végn des termyns an | | Ich ruf wegen dem Termin an. | Hovorově se po „wegen“ často říká 3. pád.
`) },
  { id: 'freizeit', icon: '⚽', name: 'Volný čas', no: 'Freizeit', words: parseWords(`
die Freizeit | volný čas | frajcajt | -
das Hobby | koníček | hobi | Hobbys
der Sport | sport | šport | -
Fußball spielen | hrát fotbal | fúsbal špílen
Tennis spielen | hrát tenis | tenys špílen
Rad fahren | jezdit na kole | rát fáren
joggen | běhat | džogn
schwimmen gehen | jít plavat | švymen géen
ins Fitnessstudio gehen | chodit do posilovny | yns fytnesštúdio géen
malen | malovat | málen
fotografieren | fotit | fotografíren
Musik hören | poslouchat hudbu | muzík hérn
Gitarre spielen | hrát na kytaru | gytare špílen
ins Kino gehen | jít do kina | yns kíno géen
ins Konzert gehen | jít na koncert | yns koncert géen
das Spiel | hra; zápas | špíl | Spiele
die Mannschaft | tým, mužstvo | manšaft | Mannschaften
der Verein | spolek, klub | ferajn | Vereine | | Němci milují spolky: sportovní, pěvecké, hasičské…
die Ausstellung | výstava | ausštelúŋ | Ausstellungen
Was machst du in deiner Freizeit? | Co děláš ve volném čase? | vas machst dú yn dajnr frajcajt
Ich spiele gern Volleyball. | Ráda hraju volejbal. | ych špíle gern volibal
`) },
  { id: 'kueche', icon: '🍳', name: 'V kuchyni a vaření', no: 'In der Küche', words: parseWords(`
backen | péct | bakn
braten | smažit, péct (maso) | brátn
schneiden | krájet | šnajdn
schälen | loupat | šélen
mischen | míchat | myšn
rühren | míchat (lžící) | rürn
der Topf | hrnec | topf | Töpfe
die Pfanne | pánev | pfane | Pfannen
die Schüssel | mísa | šüsl | Schüsseln
die Zutat | přísada | cútát | Zutaten
das Mehl | mouka | mél | -
das Öl | olej | él | Öle
der Pfeffer | pepř | pfefr | -
der Knoblauch | česnek | knóblauch | -
die Sahne | smetana | záne | - | | V Rakousku das Obers, ve Švýcarsku der Rahm.
der Quark | tvaroh | kvark | - | | V Rakousku der Topfen.
der Knödel | knedlík | knédl | Knödel | | Čeština si „knedlík“ vypůjčila z němčiny.
das Schnitzel | řízek | šnycl | Schnitzel
der Strudel | štrúdl | štrúdl | Strudel
die Kartoffelsuppe | bramboračka | kartoflzupe | Kartoffelsuppen
der Ofen | trouba; kamna | ófn | Öfen
Das riecht gut! | To voní! | das rícht gút
`) },
  { id: 'einkaufen', icon: '🛒', name: 'Nakupování', no: 'Einkaufen', phrases: true, words: parseWords(`
Kann ich Ihnen helfen? | Můžu Vám pomoct? | kan ych ínen helfn
Ich schaue nur, danke. | Jen se dívám, díky. | ych šaue núr danke
Ich suche eine Jacke. | Hledám bundu. | ych zúche ajne jake
Haben Sie das auch in Größe 38? | Máte to i ve velikosti 38? | hábn zí das auch yn gréze achtuntdrajsych
Haben Sie das auch in Blau? | Máte to i v modré? | hábn zí das auch yn blau
Wo ist die Umkleidekabine? | Kde je kabinka? | vó yst dí umklajdekabíne
Das ist mir zu teuer. | To je na mě moc drahé. | das yst mír cú tojr
Ich nehme es. | Vezmu si to. | ych néme es
Wo finde ich Milch? | Kde najdu mléko? | vó fynde ych mylch
Ein Kilo Äpfel, bitte. | Kilo jablek, prosím. | ajn kílo epfl byte
Hundert Gramm Käse, bitte. | Sto gramů sýra, prosím. | hundrt gram kéze byte | | | V Rakousku „zehn Deka“.
Brauchen Sie eine Tüte? | Potřebujete tašku? | brauchn zí ajne tüte | | | V Rakousku das Sackerl.
Möchten Sie den Kassenbon? | Chcete účtenku? | möchtn zí dén kasnboŋ
Kann ich das umtauschen? | Můžu to vyměnit? | kan ych das umtaušn
Ich möchte das zurückgeben. | Chtěla bych to vrátit. | ych möchte das curükgébn
Haben Sie Pfandflaschen? | Máte zálohované lahve? | hábn zí pfantflašn
Was kostet das? | Kolik to stojí? | vas kostet das
Das ist im Angebot. | To je v akci. | das yst ym angebót
`) },
  { id: 'feiern', icon: '🎉', name: 'Oslavy a svátky', no: 'Feste', words: parseWords(`
das Fest | slavnost | fest | Feste
die Party | večírek | párty | Partys
feiern | slavit | fajrn
einladen | pozvat | ajnládn | | | Ich lade dich ein. = Zvu tě (i: platím za tebe).
die Einladung | pozvánka | ajnláduŋ | Einladungen
der Gast | host | gast | Gäste
die Hochzeit | svatba | hochcajt | Hochzeiten
Weihnachten | Vánoce | vajnachtn | | | Frohe Weihnachten! = Veselé Vánoce!
der Heiligabend | Štědrý den | hajlychábnt | Heiligabende
Ostern | Velikonoce | óstrn | | | Frohe Ostern!
Silvester | Silvestr | zylvestr | | | Guten Rutsch! = Šťastný vstup do nového roku!
Neujahr | Nový rok | nojjár
der Weihnachtsmarkt | vánoční trh | vajnachtsmarkt | Weihnachtsmärkte
der Glühwein | svařák | glüvajn | Glühweine
der Adventskalender | adventní kalendář | adventskalendr | Adventskalender
der Tannenbaum | vánoční stromek | tanenbaum | Tannenbäume | der Christbaum
das Geschenk | dárek | gešeŋk | Geschenke
die Torte | dort | torte | Torten
anstoßen | přiťuknout si | anštósn
gratulieren | blahopřát | gratulíren | | | Ich gratuliere dir zum Geburtstag.
Alles Gute zum Geburtstag! | Vše nejlepší k narozeninám! | ales gúte cum geburtstak
Frohes neues Jahr! | Šťastný nový rok! | fróes nojes jár
`) },
  { id: 'meinung', icon: '🗣️', name: 'Názor a souhlas', no: 'Meinung', phrases: true, words: parseWords(`
Ich finde das gut. | Myslím, že je to dobré. | ych fynde das gút | | Find ich gut.
Meiner Meinung nach … | Podle mého názoru … | majnr majnuŋ nách | | | Po tomhle úvodu jde sloveso hned: Meiner Meinung nach ist das falsch.
Ich glaube, dass … | Myslím, že … | ych glaube das
Da hast du recht. | V tom máš pravdu. | dá hast dú recht
Das stimmt. | To je pravda. | das štymt | | Genau!
Das stimmt nicht. | To není pravda. | das štymt nycht
Ich bin dafür. | Jsem pro. | ych byn dafúr
Ich bin dagegen. | Jsem proti. | ych byn dagégn
Ich bin anderer Meinung. | Mám jiný názor. | ych byn andrer majnuŋ
Ich bin mir nicht sicher. | Nejsem si jistá. | ych byn mír nycht zychr
Das kommt darauf an. | To záleží. | das komt darauf an | | Kommt drauf an.
Auf keinen Fall! | V žádném případě! | auf kajnen fal
Genau! | Přesně! | genau
Einverstanden. | Souhlasím. | ajnferštandn | | Passt!
Gute Idee! | Dobrý nápad! | gúte idé
Was meinst du? | Co myslíš? | vas majnst dú
Wie findest du das? | Jak se ti to líbí? | ví fyndest dú das
Das ist mir egal. | Je mi to jedno. | das yst mír egál | | Ist mir wurscht.
`) },
  { id: 'gefuehle', icon: '❤️', name: 'Pocity', no: 'Gefühle', words: parseWords(`
das Gefühl | pocit | gefúl | Gefühle
die Liebe | láska | líbe | -
die Freude | radost | frojde | Freuden
die Angst | strach | aŋst | Ängste | | Ich habe Angst vor Hunden. = Bojím se psů.
die Wut | vztek | vút | -
der Stress | stres | štres | -
froh | rád, veselý | fró
wütend | naštvaný | vütent | | sauer
ängstlich | bojácný | eŋstlych
überrascht | překvapený | übrrašt
enttäuscht | zklamaný | enttojšt
stolz | hrdý | štolc | | | stolz auf + 4. pád: stolz auf dich.
gelangweilt | znuděný | gelaŋvajlt
aufgeregt | rozrušený, nervózní | aufgrékt
zufrieden | spokojený | cufrídn
einsam | osamělý | ajnzam
verliebt | zamilovaný | ferlípt | | | verliebt in + 4. pád: Ich bin in dich verliebt.
Ich vermisse dich. | Chybíš mi. | ych fermyse dych
Ich freue mich auf das Wochenende. | Těším se na víkend. | ych froje mych auf das vochnende
Das macht mich glücklich. | To mě dělá šťastnou. | das macht mych glüklych
Ich habe Heimweh. | Stýská se mi po domově. | ych hábe hajmvé
`) },
  { id: 'sozial', icon: '🤝', name: 'Vztahy a společnost', no: 'Beziehungen', words: parseWords(`
die Beziehung | vztah | becíuŋ | Beziehungen
die Freundschaft | přátelství | frojntšaft | Freundschaften
der Partner | partner | partnr | Partner
die Partnerin | partnerka | partneryn | Partnerinnen
sich verlieben | zamilovat se | zych ferlíbn
heiraten | vzít se | hajrátn
sich trennen | rozejít se | zych trenen
kennenlernen | seznámit se | kenenlernen | | | Wir haben uns in Prag kennengelernt.
sich verabreden | domluvit si schůzku | zych ferapredn
das Date | rande | dejt | Dates
die Gesellschaft | společnost | gezelšaft | Gesellschaften
die Hilfe | pomoc | hylfe | -
das Vertrauen | důvěra | fertrauen | -
der Streit | hádka | štrajt | Streite
sich streiten | hádat se | zych štrajtn
sich entschuldigen | omluvit se | zych entšuldygn
duzen | tykat | dúcn
siezen | vykat | zícn
zusammen | spolu | cuzamen
allein | sám | alajn
Wir sind seit fünf Jahren zusammen. | Jsme spolu pět let. | vír zynt zajt fünf járen cuzamen
`) }
);
