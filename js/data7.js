/* =========================================================
   DATA 7 – slovní zásoba a fráze pro úroveň B1 a B2
   Řádek: německy | česky | množné číslo | hovorově | poznámka
   (množné číslo u podstatných jmen; „-“ = nemá, „pl“ = jen množné)
   Výslovnost u B1/B2 neuvádím: pravidla čtení už znáš, slovo si pusť přes 🔊.
   ========================================================= */
const parseB = s => s.trim().split('\n').map(l => {
  const [de, cz, pl = '', spoken = '', note = ''] = l.split('|').map(x => x.trim());
  return [de, cz, '', spoken, note, pl];
});

TOPICS.push(
  /* ===================== B1 ===================== */
  { id: 'b1_arbeit', level: 'B1', icon: '💼', name: 'Práce a kariéra', no: 'Arbeitswelt', words: parseB(`
der Arbeitgeber | zaměstnavatel | Arbeitgeber
der Arbeitnehmer | zaměstnanec | Arbeitnehmer
die Stellenanzeige | inzerát na pracovní místo | Stellenanzeigen
das Anschreiben | průvodní dopis | Anschreiben
das Vorstellungsgespräch | pracovní pohovor | Vorstellungsgespräche
der Arbeitsvertrag | pracovní smlouva | Arbeitsverträge
die Probezeit | zkušební doba | Probezeiten | | Obvykle 6 měsíců.
die Vollzeit | plný úvazek | -
die Teilzeit | částečný úvazek | -
die Gehaltserhöhung | zvýšení platu | Gehaltserhöhungen
die Kündigung | výpověď | Kündigungen
kündigen | dát výpověď
die Schicht | směna | Schichten
der Vorgesetzte | nadřízený | Vorgesetzten | der Chef
die Erfahrung | zkušenost | Erfahrungen
die Fortbildung | další vzdělávání, školení | Fortbildungen
selbstständig | samostatně výdělečně činný; samostatný
die Arbeitszeit | pracovní doba | Arbeitszeiten
`) },
  { id: 'b1_wohnen', level: 'B1', icon: '🔑', name: 'Bydlení a nájem', no: 'Wohnen und Mieten', words: parseB(`
der Mieter | nájemník | Mieter
der Mietvertrag | nájemní smlouva | Mietverträge
die Kaltmiete | nájem bez služeb | Kaltmieten
die Warmmiete | nájem včetně služeb | Warmmieten
die Nebenkosten | poplatky za služby | pl
die Kaution | kauce | Kautionen
die Besichtigung | prohlídka (bytu) | Besichtigungen
die Hausordnung | domovní řád | Hausordnungen
die Mülltrennung | třídění odpadu | -
der Hausmeister | správce domu | Hausmeister
der Stromanbieter | dodavatel elektřiny | Stromanbieter
die Wohngemeinschaft | sdílený byt | Wohngemeinschaften | die WG
der Umzug | stěhování | Umzüge
einziehen | nastěhovat se
renovieren | renovovat
die Ruhezeit | doba klidu | Ruhezeiten | | Typicky 22–6 hodin a v neděli.
der Schaden | škoda, poškození | Schäden
lüften | větrat | | Stoßlüften = krátce a naplno otevřít okna.
die Lage | poloha | Lagen
`) },
  { id: 'b1_amt', level: 'B1', icon: '🏛️', name: 'Úřady a papíry', no: 'Ämter und Formulare', words: parseB(`
das Amt | úřad | Ämter
die Behörde | úřad, orgán | Behörden
das Bürgeramt | občanský úřad | Bürgerämter
die Anmeldung | přihlášení (k pobytu), registrace | Anmeldungen | | Do 14 dnů po nastěhování.
sich anmelden | přihlásit se
der Antrag | žádost | Anträge
einen Antrag stellen | podat žádost
das Formular | formulář | Formulare
die Unterschrift | podpis | Unterschriften
der Reisepass | cestovní pas | Reisepässe
die Aufenthaltserlaubnis | povolení k pobytu | Aufenthaltserlaubnisse
die Steuer | daň | Steuern
die Steuererklärung | daňové přiznání | Steuererklärungen
die Krankenversicherung | zdravotní pojištění | Krankenversicherungen
die Gebühr | poplatek | Gebühren
die Frist | lhůta | Fristen
der Bescheid | rozhodnutí, výměr | Bescheide
die Bescheinigung | potvrzení | Bescheinigungen
gültig | platný
abgelaufen | prošlý (doklad)
beantragen | požádat (o)
`) },
  { id: 'b1_gesund', level: 'B1', icon: '🏥', name: 'Zdraví a nemocnice', no: 'Gesundheit', words: parseB(`
die Krankmeldung | omluvenka z práce (neschopenka) | Krankmeldungen | der gelbe Schein
die Überweisung | doporučení (k lékaři); převod peněz | Überweisungen
die Nebenwirkung | vedlejší účinek | Nebenwirkungen
die Untersuchung | vyšetření | Untersuchungen
die Behandlung | léčba, ošetření | Behandlungen
die Operation | operace | Operationen
die Notaufnahme | příjem, pohotovost | Notaufnahmen
der Notarzt | lékař záchranky | Notärzte
sich verletzen | zranit se
die Impfung | očkování | Impfungen
die Allergie | alergie | Allergien
die Entzündung | zánět | Entzündungen
der Blutdruck | krevní tlak | -
schwanger | těhotná
chronisch | chronický
die Ernährung | výživa, strava | -
die Pflege | péče | -
die Pflegekraft | pečovatel(ka), ošetřovatel(ka) | Pflegekräfte
`) },
  { id: 'b1_medien', level: 'B1', icon: '📰', name: 'Média a internet', no: 'Medien', words: parseB(`
die Nachrichten | zprávy (v televizi) | pl
die Zeitschrift | časopis | Zeitschriften
der Artikel | článek | Artikel
die Sendung | pořad | Sendungen
der Sender | stanice | Sender
die Werbung | reklama | -
das soziale Netzwerk | sociální síť | sozialen Netzwerke
der Beitrag | příspěvek | Beiträge
teilen | sdílet; dělit
der Datenschutz | ochrana dat | -
die Quelle | zdroj | Quellen
zuverlässig | spolehlivý
die Falschmeldung | falešná zpráva | Falschmeldungen | Fake News
der Empfang | příjem (signálu); recepce | -
streamen | streamovat
die Meinung | názor | Meinungen
berichten (über + Akk.) | informovat (o)
`) },
  { id: 'b1_umwelt', level: 'B1', icon: '🌍', name: 'Životní prostředí', no: 'Umwelt', words: parseB(`
die Umwelt | životní prostředí | -
der Umweltschutz | ochrana životního prostředí | -
der Klimawandel | změna klimatu | -
die Erderwärmung | globální oteplování | -
die Mülltonne | popelnice | Mülltonnen
das Pfand | záloha (na láhve) | - | | Pfandflasche = vratná láhev.
recyceln | recyklovat
die Energie | energie | Energien
erneuerbar | obnovitelný
die Solaranlage | solární elektrárna | Solaranlagen
das Windrad | větrná elektrárna | Windräder
der Verbrauch | spotřeba | -
verbrauchen | spotřebovat
die Verschmutzung | znečištění | -
der Abfall | odpad | Abfälle
nachhaltig | udržitelný
die Nachhaltigkeit | udržitelnost | -
das Plastik | plast | -
der öffentliche Verkehr | veřejná doprava | -
die Dürre | sucho | Dürren
die Überschwemmung | povodeň | Überschwemmungen
schützen | chránit
`) },
  { id: 'b1_verben', level: 'B1', icon: '🔗', name: 'Slovesa s předložkou', no: 'Verben mit Präpositionen', words: parseB(`
warten auf + Akk. | čekat na
denken an + Akk. | myslet na
sich erinnern an + Akk. | vzpomínat si na
sich gewöhnen an + Akk. | zvyknout si na
sich freuen auf + Akk. | těšit se na
sich freuen über + Akk. | mít radost z
sich ärgern über + Akk. | zlobit se kvůli
sich interessieren für + Akk. | zajímat se o
sich kümmern um + Akk. | starat se o
sich bewerben um + Akk. | ucházet se o
bitten um + Akk. | prosit o
sprechen über + Akk. | mluvit o
sich unterhalten über + Akk. | bavit se o
achten auf + Akk. | dávat pozor na
sich verlassen auf + Akk. | spolehnout se na
teilnehmen an + Dat. | zúčastnit se
Angst haben vor + Dat. | bát se
sich fürchten vor + Dat. | bát se
abhängen von + Dat. | záviset na
träumen von + Dat. | snít o
sich verabschieden von + Dat. | rozloučit se s
gehören zu + Dat. | patřit k
gratulieren zu + Dat. | blahopřát k
einladen zu + Dat. | pozvat na
sich beschweren über + Akk. | stěžovat si na
`) },
  { id: 'b1_redemittel', level: 'B1', icon: '🗣️', name: 'Fráze k diskusi', no: 'Redemittel B1', phrases: true, words: parseB(`
Ich bin der Meinung, dass … | Jsem toho názoru, že …
Ich finde es wichtig, dass … | Považuji za důležité, že …
Da bin ich anderer Meinung. | V tom mám jiný názor.
Da hast du völlig recht. | V tom máš naprostou pravdu.
Das stimmt, aber … | To je pravda, ale …
Einerseits …, andererseits … | Na jednu stranu …, na druhou stranu …
Ein Vorteil ist, dass … | Výhoda je, že …
Ein Nachteil ist, dass … | Nevýhoda je, že …
In meinem Heimatland ist das anders. | V mé zemi je to jinak.
Was hältst du davon? | Co si o tom myslíš?
Wie sehen Sie das? | Jak to vidíte Vy?
Könnten Sie das bitte wiederholen? | Mohl(a) byste to prosím zopakovat?
Wie meinen Sie das? | Jak to myslíte?
Ich schlage vor, dass wir … | Navrhuji, abychom …
Wollen wir uns so einigen? | Dohodneme se takhle?
Zum Schluss möchte ich sagen, … | Na závěr bych chtěla říct …
Vielen Dank für Ihre Aufmerksamkeit. | Děkuji za pozornost.
Das klingt gut! | To zní dobře!
Leider klappt das bei mir nicht. | Bohužel mi to nevyjde.
Ich hätte da eine Frage. | Měla bych otázku.
Darf ich kurz unterbrechen? | Můžu na chvilku přerušit?
`) },
  { id: 'b1_alltag', level: 'B1', icon: '💬', name: 'Hovorové obraty', no: 'Umgangssprache B1', phrases: true, words: parseB(`
Keine Ahnung. | Nemám tušení.
Na und? | No a co?
Das geht dich nichts an. | Do toho ti nic není.
Mach dir keine Sorgen! | Nedělej si starosti!
Das macht nichts. | To nevadí.
Ich habe die Nase voll. | Mám toho plné zuby.
Das ist nicht mein Ding. | To není nic pro mě.
Es ist höchste Zeit. | Je nejvyšší čas.
Ich drücke dir die Daumen! | Držím ti palce!
Hals- und Beinbruch! | Zlom vaz!
Schwein gehabt! | Měla jsi kliku!
Alles klar? | Všechno v pořádku? / Jasný?
Jetzt reicht's! | Teď už toho mám dost!
Mir ist langweilig. | Nudím se.
Das ist nicht schlimm. | To nevadí, to nic.
Ich bin fix und fertig. | Jsem úplně vyřízená.
Was soll das? | Co to má znamenat?
Lass mich in Ruhe! | Nech mě na pokoji!
Mal sehen. | Uvidíme.
`) },

  /* ===================== B2 ===================== */
  { id: 'b2_gesellschaft', level: 'B2', icon: '👥', name: 'Společnost', no: 'Gesellschaft', words: parseB(`
die Gleichberechtigung | rovnoprávnost | -
die Integration | integrace | -
die Einwanderung | přistěhovalectví | -
der Einwanderer | přistěhovalec | Einwanderer
die Vielfalt | rozmanitost | -
das Vorurteil | předsudek | Vorurteile
die Diskriminierung | diskriminace | -
die Armut | chudoba | -
der Wohlstand | blahobyt | -
die Arbeitslosigkeit | nezaměstnanost | -
die Rente | důchod | Renten
die Generation | generace | Generationen
das Ehrenamt | dobrovolnická funkce | Ehrenämter
ehrenamtlich | dobrovolně, bez nároku na odměnu
die Verantwortung | odpovědnost | Verantwortungen
die Herausforderung | výzva | Herausforderungen
die Bevölkerung | obyvatelstvo | Bevölkerungen
die Überalterung | stárnutí populace | -
die Bildung | vzdělání | -
die Chancengleichheit | rovnost příležitostí | -
benachteiligt | znevýhodněný
gesellschaftlich | společenský
sich engagieren | angažovat se
`) },
  { id: 'b2_wirtschaft', level: 'B2', icon: '📈', name: 'Ekonomika a finance', no: 'Wirtschaft', words: parseB(`
die Wirtschaft | hospodářství, ekonomika | -
das Unternehmen | podnik | Unternehmen
der Umsatz | obrat | Umsätze
der Gewinn | zisk | Gewinne
der Verlust | ztráta | Verluste
die Inflation | inflace | -
der Zins | úrok | Zinsen
der Kredit | úvěr | Kredite
die Schulden | dluhy | pl
die Investition | investice | Investitionen
die Branche | obor, odvětví | Branchen
der Wettbewerb | konkurence; soutěž | Wettbewerbe
der Konkurrent | konkurent | Konkurrenten
die Nachfrage | poptávka | -
das Angebot | nabídka | Angebote
der Verbraucher | spotřebitel | Verbraucher
die Lieferkette | dodavatelský řetězec | Lieferketten
der Haushalt | domácnost; rozpočet | Haushalte
die Steuerzahlerin | daňová poplatnice | Steuerzahlerinnen
die Gewerkschaft | odbory | Gewerkschaften
der Streik | stávka | Streiks
streiken | stávkovat
wachsen | růst
sinken | klesat
steigen | stoupat
`) },
  { id: 'b2_politik', level: 'B2', icon: '🗳️', name: 'Politika a stát', no: 'Politik', words: parseB(`
die Regierung | vláda | Regierungen
der Bundestag | Spolkový sněm | - | | Německý parlament v Berlíně.
der Bundeskanzler | spolkový kancléř | Bundeskanzler
die Bundeskanzlerin | spolková kancléřka | Bundeskanzlerinnen
das Bundesland | spolková země | Bundesländer | | Německo jich má 16, Rakousko 9; ve Švýcarsku jsou kantony.
die Wahl | volby; volba | Wahlen
wählen | volit; vybrat
die Partei | strana | Parteien
der Abgeordnete | poslanec | Abgeordneten
das Gesetz | zákon | Gesetze
die Verfassung | ústava | Verfassungen | | V Německu se jmenuje Grundgesetz.
die Demokratie | demokracie | Demokratien
die Opposition | opozice | Oppositionen
die Koalition | koalice | Koalitionen
der Bürger | občan | Bürger
die Staatsangehörigkeit | státní občanství | Staatsangehörigkeiten
die Abstimmung | hlasování | Abstimmungen | | Ve Švýcarsku se o mnoha věcech hlasuje v referendu.
die Meinungsfreiheit | svoboda projevu | -
das Recht | právo | Rechte
die Pflicht | povinnost | Pflichten
die Europäische Union | Evropská unie | -
verabschieden | schválit (zákon); rozloučit se
die Maßnahme | opatření | Maßnahmen
`) },
  { id: 'b2_wissen', level: 'B2', icon: '🔬', name: 'Věda a technika', no: 'Wissenschaft und Technik', words: parseB(`
die Wissenschaft | věda | Wissenschaften
der Wissenschaftler | vědec | Wissenschaftler
die Forschung | výzkum | Forschungen
forschen | zkoumat, bádat
die Studie | studie | Studien
das Ergebnis | výsledek | Ergebnisse
die Entdeckung | objev | Entdeckungen
die Erfindung | vynález | Erfindungen
der Fortschritt | pokrok | Fortschritte
die Entwicklung | vývoj | Entwicklungen
die künstliche Intelligenz | umělá inteligence | - | die KI
die Digitalisierung | digitalizace | -
das Experiment | pokus | Experimente
die Hypothese | hypotéza | Hypothesen
beweisen | dokázat
widerlegen | vyvrátit
die Daten | data | pl
die Methode | metoda | Methoden
der Durchbruch | průlom | Durchbrüche
die Raumfahrt | kosmonautika | -
die Umfrage | průzkum (anketa) | Umfragen
laut einer Studie | podle jedné studie
zunehmend | stále více
`) },
  { id: 'b2_psyche', level: 'B2', icon: '🧠', name: 'Psychika a vztahy', no: 'Psyche und Beziehungen', words: parseB(`
die Eifersucht | žárlivost | -
eifersüchtig | žárlivý
die Einsamkeit | samota, osamělost | -
die Belastung | zátěž | Belastungen
das Burnout | vyhoření | Burnouts
die Selbstständigkeit | samostatnost | -
das Selbstbewusstsein | sebevědomí | -
die Gewohnheit | zvyk | Gewohnheiten
die Erwartung | očekávání | Erwartungen
die Enttäuschung | zklamání | Enttäuschungen
die Geduld | trpělivost | -
rücksichtsvoll | ohleduplný
zuverlässig sein | být spolehlivý
sich versöhnen | usmířit se
der Kompromiss | kompromis | Kompromisse
die Vereinbarkeit von Familie und Beruf | sladění rodiny a práce | -
sich durchsetzen | prosadit se
nachgeben | ustoupit, povolit
`) },
  { id: 'b2_konnektoren', level: 'B2', icon: '🧩', name: 'Spojky a příslovce', no: 'Konnektoren', words: parseB(`
obwohl | ačkoli | | | Vedlejší věta: sloveso na konec.
trotzdem | přesto | | | Příslovce: sloveso hned za ním.
deshalb | proto
deswegen | proto | | | Hovorovější než deshalb.
daher | proto, odtud
dennoch | přesto (knižně)
außerdem | kromě toho
zudem | navíc
allerdings | ovšem
jedoch | však
sowohl … als auch | jak …, tak i
weder … noch | ani …, ani
entweder … oder | buď …, nebo
nicht nur …, sondern auch | nejen …, ale i
je …, desto | čím …, tím
falls | pokud, v případě, že
sofern | pokud, za předpokladu, že
damit | aby
indem | tím, že
sodass | takže
während | zatímco; během
nachdem | poté, co
bevor | předtím, než
seitdem | od té doby, co
infolgedessen | v důsledku toho
`) },
  { id: 'b2_redewendungen', level: 'B2', icon: '🎭', name: 'Ustálená spojení', no: 'Redewendungen', phrases: true, words: parseB(`
Ich verstehe nur Bahnhof. | Rozumím jen nádraží. (Vůbec nerozumím.)
Das ist nicht mein Bier. | To není moje starost.
Er hat Tomaten auf den Augen. | Nevidí, co má přímo před sebou.
Da steppt der Bär. | Tam to žije, je tam veselo.
jemandem auf den Keks gehen | lézt někomu na nervy
die Katze aus dem Sack lassen | vypustit to z pytle, prozradit tajemství
ins Fettnäpfchen treten | šlápnout vedle, udělat trapas
jemandem einen Bären aufbinden | někomu něco nabulíkovat
Das ist ein Katzensprung. | To je co by kamenem dohodil.
den Nagel auf den Kopf treffen | trefit hřebíček na hlavičku
um den heißen Brei herumreden | chodit kolem horké kaše
Ich glaube, mein Schwein pfeift! | To snad není možné!
tomaten auf den Ohren haben | nic neslyšet, nevnímat
Alles in Butter. | Všechno v pořádku.
die Daumen drücken | držet palce
�ber den eigenen Schatten springen | překonat sám sebe
zwei Fliegen mit einer Klappe schlagen | zabít dvě mouchy jednou ranou
Es ist mir Wurst. | Je mi to fuk.
ein Auge zudrücken | přimhouřit oko
etwas auf die lange Bank schieben | odkládat něco na neurčito
auf dem Holzweg sein | být na omylu
eine Extrawurst bekommen | mít zvláštní zacházení
`) },
  { id: 'b2_funktionsverben', level: 'B2', icon: '📑', name: 'Spojení se slovesem', no: 'Nomen-Verb-Verbindungen', phrases: true, words: parseB(`
eine Entscheidung treffen | rozhodnout se, učinit rozhodnutí
in Frage kommen | přicházet v úvahu
zur Verfügung stehen | být k dispozici
zur Verfügung stellen | dát k dispozici
in Kraft treten | vstoupit v platnost
Kritik üben (an + Dat.) | kritizovat
eine Rolle spielen | hrát roli
Rücksicht nehmen (auf + Akk.) | brát ohled na
in Anspruch nehmen | využít, čerpat (službu)
Bescheid sagen | dát vědět
Bescheid wissen | být v obraze
zum Ausdruck bringen | vyjádřit
in Betracht ziehen | vzít v úvahu
Maßnahmen ergreifen | přijmout opatření
eine Frage stellen | položit otázku
einen Vorschlag machen | navrhnout, dát návrh
Abschied nehmen | rozloučit se
in Gefahr bringen | ohrozit
zu Ende bringen | dokončit
einen Beitrag leisten | přispět
Verantwortung übernehmen | převzít odpovědnost
Einfluss nehmen (auf + Akk.) | ovlivnit
`) },
  { id: 'b2_formell', level: 'B2', icon: '✉️', name: 'Formální dopis', no: 'Formelle Briefe', phrases: true, words: parseB(`
Sehr geehrte Frau Müller, | Vážená paní Müllerová,
Bezug nehmend auf Ihr Schreiben vom … | S odkazem na Váš dopis ze dne …
Hiermit möchte ich mich über … beschweren. | Tímto bych si chtěla stěžovat na …
Ich wende mich an Sie, weil … | Obracím se na Vás, protože …
Ich wäre Ihnen dankbar, wenn … | Byla bych Vám vděčná, kdyby …
Ich bitte Sie, … | Prosím Vás, …
Für Rückfragen stehe ich Ihnen gern zur Verfügung. | Pro případné dotazy jsem Vám ráda k dispozici.
Im Anhang finden Sie … | V příloze najdete …
Ich freue mich auf Ihre Antwort. | Těším se na Vaši odpověď.
Leider muss ich Ihnen mitteilen, dass … | Bohužel Vám musím sdělit, že …
Ich erwarte eine Erstattung des Betrags. | Očekávám vrácení částky.
Mit großem Interesse habe ich Ihre Anzeige gelesen. | S velkým zájmem jsem si přečetla Váš inzerát.
Über eine Einladung zu einem Gespräch würde ich mich freuen. | Pozvání k pohovoru by mě potěšilo.
Vielen Dank im Voraus. | Předem mnohokrát děkuji.
`) }
);
