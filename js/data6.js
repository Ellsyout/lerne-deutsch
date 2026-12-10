/* =========================================================
   DATA 6 – rozhovory na výběr, gramatická cvičení, podklady pro test A2
   ========================================================= */

/* ---------- Rozhovory ----------
   uzel: { npc: [německy, česky], opts: [[německy, česky, další uzel | null, vysvětlení když špatně]] }
   uzel s end: true rozhovor ukončí. */
const ROLEPLAYS = [
  {
    id: 'cafe', icon: '☕', level: 'A1', title: 'Objednávka v kavárně', no: 'Im Café', who: 'Kellnerin',
    setting: 'Sedíš v kavárně v Mnichově a chceš si něco dát.',
    nodes: {
      start: { npc: ['Hallo! Was darf es sein?', 'Dobrý den! Co si dáte?'], opts: [
        ['Ich hätte gern einen Kaffee, bitte.', 'Dala bych si kávu, prosím.', 'milk'],
        ['Ein Stück Apfelkuchen, bitte.', 'Kousek jablečného koláče, prosím.', 'drink'],
        ['Mir geht es gut, danke.', 'Mám se dobře, díky.', null, 'Servírka se neptá, jak se máš, ale co si dáš.']] },
      milk: { npc: ['Mit Milch und Zucker?', 'S mlékem a cukrem?'], opts: [
        ['Nur mit Milch, bitte.', 'Jen s mlékem, prosím.', 'more'],
        ['Schwarz, bitte.', 'Černou, prosím.', 'more'],
        ['Ja, ich komme aus Tschechien.', 'Ano, jsem z Česka.', null, 'Ptá se na mléko a cukr, ne odkud jsi.']] },
      drink: { npc: ['Gern. Und etwas zu trinken?', 'Ráda. A něco k pití?'], opts: [
        ['Ja, einen Tee, bitte.', 'Ano, čaj, prosím.', 'more'],
        ['Nein danke, das ist alles.', 'Ne, děkuji, to je všechno.', 'pay'],
        ['Es ist drei Uhr.', 'Jsou tři hodiny.', null, 'Ptá se, jestli chceš pít, ne kolik je hodin.']] },
      more: { npc: ['Sonst noch etwas?', 'Ještě něco?'], opts: [
        ['Nein danke, das ist alles.', 'Ne, děkuji, to je všechno.', 'pay'],
        ['Ja, noch ein Croissant, bitte.', 'Ano, ještě croissant, prosím.', 'pay'],
        ['Gute Nacht!', 'Dobrou noc!', null, '„Sonst noch etwas?“ = „Ještě něco?“']] },
      pay: { npc: ['Das macht 6,40 Euro. Zusammen oder getrennt?', 'Bude to 6,40 eur. Dohromady, nebo zvlášť?'], opts: [
        ['Zusammen, bitte. Mit Karte.', 'Dohromady, prosím. Kartou.', 'end'],
        ['Sieben Euro. Das stimmt so.', 'Sedm eur. To je dobré.', 'end'],
        ['Wie viel kostet das?', 'Kolik to stojí?', null, 'Cenu už řekla: 6,40 € (sechs Euro vierzig).']] },
      end: { npc: ['Vielen Dank! Einen schönen Tag noch!', 'Mockrát děkuji! Hezký den!'], end: true }
    }
  },
  {
    id: 'nachbar', icon: '🏠', level: 'A1', title: 'Nový soused', no: 'Der neue Nachbar', who: 'Herr Schulz',
    setting: 'Na chodbě potkáš souseda, kterého ještě neznáš.',
    nodes: {
      start: { npc: ['Guten Tag! Sind Sie neu hier?', 'Dobrý den! Jste tu nová?'], opts: [
        ['Ja, ich wohne seit einer Woche hier.', 'Ano, bydlím tu týden.', 'name'],
        ['Guten Tag! Ja, ich bin gerade eingezogen.', 'Dobrý den! Ano, zrovna jsem se nastěhovala.', 'name'],
        ['Nein, ich bin alt.', 'Ne, jsem stará.', null, '„neu hier“ = nová tady (nově přistěhovaná), ne o věku.']] },
      name: { npc: ['Herzlich willkommen! Ich heiße Schulz. Und Sie?', 'Srdečně vítejte! Jmenuju se Schulz. A Vy?'], opts: [
        ['Ich heiße Petra Dvořák. Freut mich!', 'Jmenuju se Petra Dvořáková. Těší mě!', 'from'],
        ['Mein Name ist Petra. Sehr angenehm.', 'Jmenuji se Petra. Velmi mě těší.', 'from'],
        ['Danke, gut.', 'Díky, dobře.', null, 'Pan Schulz se představil a ptá se na tvoje jméno.']] },
      from: { npc: ['Freut mich auch. Woher kommen Sie?', 'Mě také. Odkud jste?'], opts: [
        ['Ich komme aus Tschechien, aus Pilsen.', 'Jsem z Česka, z Plzně.', 'tip'],
        ['Aus Brünn in Tschechien.', 'Z Brna v Česku.', 'tip'],
        ['Ich gehe in den Supermarkt.', 'Jdu do supermarketu.', null, '„Woher?“ = odkud.']] },
      tip: { npc: ['Ach, schön! Übrigens: Montags kommt die Müllabfuhr. Die Tonnen stehen im Hof.', 'To je hezké! Mimochodem: v pondělí jezdí popeláři. Popelnice jsou na dvoře.'], opts: [
        ['Danke für die Information!', 'Díky za informaci!', 'end'],
        ['Gut zu wissen, vielen Dank!', 'To je dobré vědět, mockrát díky!', 'end'],
        ['Ich mag Montag nicht.', 'Nemám ráda pondělí.', null, 'Soused ti dává užitečnou radu – poděkuj mu.']] },
      end: { npc: ['Gern! Wenn Sie etwas brauchen, klingeln Sie einfach. Auf Wiedersehen!', 'Rádo se stalo! Když něco budete potřebovat, prostě zazvoňte. Na shledanou!'], end: true }
    }
  },
  {
    id: 'baeckerei', icon: '🥨', level: 'A1', title: 'V pekárně', no: 'In der Bäckerei', who: 'Verkäufer',
    setting: 'Ráno v pekárně ve Vídni. Chceš koupit pečivo na snídani.',
    nodes: {
      start: { npc: ['Grüß Gott! Was bekommen Sie?', 'Dobrý den! Co to bude?'], opts: [
        ['Vier Semmeln, bitte.', 'Čtyři housky, prosím.', 'more'],
        ['Ich hätte gern ein Vollkornbrot.', 'Chtěla bych celozrnný chléb.', 'slice'],
        ['Ich bin Petra.', 'Jsem Petra.', null, 'Prodavač se ptá, co si koupíš.']] },
      slice: { npc: ['Geschnitten oder am Stück?', 'Nakrájený, nebo vcelku?'], opts: [
        ['Geschnitten, bitte.', 'Nakrájený, prosím.', 'more'],
        ['Am Stück, bitte.', 'Vcelku, prosím.', 'more'],
        ['Mit Milch, bitte.', 'S mlékem, prosím.', null, 'Ptá se, jestli chleba nakrájet.']] },
      more: { npc: ['Darf es sonst noch etwas sein?', 'Ještě něco?'], opts: [
        ['Ja, zwei Krapfen, bitte.', 'Ano, dvě koblihy, prosím.', 'pay'],
        ['Nein danke, das wäre alles.', 'Ne, děkuji, to by bylo všechno.', 'pay'],
        ['Es regnet heute.', 'Dnes prší.', null, 'Odpověz, jestli chceš ještě něco.']] },
      pay: { npc: ['Das macht dann 5,80 Euro.', 'To bude 5,80 eur.'], opts: [
        ['Hier, bitte. Zehn Euro.', 'Tady, prosím. Deset eur.', 'end'],
        ['Kann ich mit Karte zahlen?', 'Můžu platit kartou?', 'card'],
        ['Fünfzig Prozent, bitte.', 'Padesát procent, prosím.', null, 'Prostě zaplať: hotově nebo kartou.']] },
      card: { npc: ['Ja, natürlich. Bitte hier halten.', 'Ano, samozřejmě. Přiložte ji prosím sem.'], opts: [
        ['Danke!', 'Díky!', 'end'],
        ['So, bitte.', 'Takhle, prosím.', 'end']] },
      end: { npc: ['Danke schön und einen schönen Tag! Baba!', 'Děkuju a hezký den! Ahoj!'], end: true }
    }
  },
  {
    id: 'arzt', icon: '🩺', level: 'A2', title: 'U lékaře', no: 'Beim Arzt', who: 'Ärztin',
    setting: 'Jsi nemocná a jdeš k praktické lékařce.',
    nodes: {
      start: { npc: ['Guten Morgen! Was fehlt Ihnen denn?', 'Dobré ráno! Copak Vás trápí?'], opts: [
        ['Ich habe seit gestern Fieber und Halsschmerzen.', 'Od včerejška mám horečku a bolí mě v krku.', 'since'],
        ['Mir ist schlecht und ich habe Bauchschmerzen.', 'Je mi špatně a bolí mě břicho.', 'since'],
        ['Mir fehlt mein Hund.', 'Chybí mi můj pes.', null, '„Was fehlt Ihnen?“ znamená „Co Vám je?“, ne doslova co Vám chybí.']] },
      since: { npc: ['Wie hoch ist das Fieber? Haben Sie gemessen?', 'Jak vysokou máte horečku? Měřila jste si ji?'], opts: [
        ['Ja, heute Morgen hatte ich 38,5 Grad.', 'Ano, dnes ráno jsem měla 38,5.', 'allergy'],
        ['Nein, aber ich fühle mich sehr heiß.', 'Ne, ale připadám si hodně horká.', 'allergy'],
        ['Ich bin ein Meter siebzig.', 'Měřím metr sedmdesát.', null, 'Lékařka se ptá na teplotu, ne na výšku.']] },
      allergy: { npc: ['Sind Sie gegen Medikamente allergisch?', 'Jste alergická na nějaké léky?'], opts: [
        ['Nein, ich habe keine Allergien.', 'Ne, nemám žádné alergie.', 'end'],
        ['Ja, gegen Penicillin.', 'Ano, na penicilin.', 'end'],
        ['Ich nehme den Bus.', 'Jezdím autobusem.', null, 'Ptá se na alergii na léky.']] },
      end: { npc: ['Gut. Ich verschreibe Ihnen etwas und schreibe Sie bis Freitag krank. Gute Besserung!', 'Dobře. Něco Vám předepíšu a dám Vám neschopenku do pátku. Brzké uzdravení!'], end: true }
    }
  },
  {
    id: 'bahnhof', icon: '🚆', level: 'A2', title: 'Na nádraží', no: 'Am Bahnhof', who: 'Mitarbeiter',
    setting: 'Na přepážce Deutsche Bahn kupuješ jízdenku z Berlína do Drážďan.',
    nodes: {
      start: { npc: ['Guten Tag, wie kann ich Ihnen helfen?', 'Dobrý den, jak Vám můžu pomoci?'], opts: [
        ['Eine Fahrkarte nach Dresden, bitte.', 'Jízdenku do Drážďan, prosím.', 'way'],
        ['Wann fährt der nächste Zug nach Dresden?', 'Kdy jede další vlak do Drážďan?', 'time'],
        ['Ich habe Hunger.', 'Mám hlad.', null, 'Jsi u přepážky s jízdenkami.']] },
      time: { npc: ['Der nächste Zug fährt um 14:52 Uhr von Gleis 12.', 'Další vlak jede ve 14:52 z koleje 12.'], opts: [
        ['Gut, dann eine Fahrkarte für diesen Zug, bitte.', 'Dobře, tak jízdenku na ten vlak, prosím.', 'way'],
        ['Muss ich umsteigen?', 'Musím přestupovat?', 'direct']] },
      direct: { npc: ['Nein, der Zug fährt direkt.', 'Ne, vlak jede přímo.'], opts: [
        ['Super, dann nehme ich eine Fahrkarte.', 'Super, tak si vezmu jízdenku.', 'way'],
        ['Wie viel Uhr ist es?', 'Kolik je hodin?', null, 'Teď si kup jízdenku.']] },
      way: { npc: ['Einfach oder hin und zurück?', 'Jednosměrnou, nebo zpáteční?'], opts: [
        ['Hin und zurück, bitte.', 'Zpáteční, prosím.', 'class'],
        ['Nur einfach, bitte.', 'Jen jednosměrnou, prosím.', 'class'],
        ['Links, bitte.', 'Doleva, prosím.', null, '„Einfach“ = jedním směrem, „hin und zurück“ = tam a zpět.']] },
      class: { npc: ['Erste oder zweite Klasse? Haben Sie eine BahnCard?', 'První, nebo druhá třída? Máte BahnCard?'], opts: [
        ['Zweite Klasse, ohne BahnCard.', 'Druhou třídu, bez BahnCard.', 'end'],
        ['Zweite Klasse, und ja, ich habe eine BahnCard 25.', 'Druhou třídu a ano, mám BahnCard 25.', 'end'],
        ['Ich bin in der ersten Klasse in der Schule.', 'Chodím do první třídy.', null, 'Jde o třídu ve vlaku.']] },
      end: { npc: ['Das macht 39,90 Euro. Gute Reise!', 'To bude 39,90 eur. Šťastnou cestu!'], end: true }
    }
  },
  {
    id: 'wohnung', icon: '🔑', level: 'B1', title: 'Prohlídka bytu', no: 'Wohnungsbesichtigung', who: 'Vermieterin',
    setting: 'Prohlížíš si byt v Hamburku a ptáš se pronajímatelky.',
    nodes: {
      start: { npc: ['Kommen Sie herein! Das ist die Wohnung. Was möchten Sie wissen?', 'Pojďte dál! Tohle je ten byt. Co byste chtěla vědět?'], opts: [
        ['Wie hoch sind die Nebenkosten?', 'Jak vysoké jsou poplatky za služby?', 'costs'],
        ['Ist die Kaution verhandelbar?', 'Dá se jednat o kauci?', 'deposit'],
        ['Ich finde Hamburg schön.', 'Hamburk se mi líbí.', null, 'Zeptej se na něco k bytu.']] },
      costs: { npc: ['Die Nebenkosten betragen etwa 180 Euro im Monat, inklusive Heizung.', 'Poplatky jsou asi 180 eur měsíčně včetně topení.'], opts: [
        ['Und wie hoch ist die Kaution?', 'A jak vysoká je kauce?', 'deposit'],
        ['Sind Haustiere erlaubt?', 'Jsou povolena domácí zvířata?', 'pets']] },
      deposit: { npc: ['Die Kaution beträgt drei Kaltmieten, das ist gesetzlich die Obergrenze.', 'Kauce jsou tři nájmy bez služeb, to je zákonná horní hranice.'], opts: [
        ['Verstehe. Darf ich einen Hund halten?', 'Rozumím. Smím mít psa?', 'pets'],
        ['Ab wann ist die Wohnung frei?', 'Od kdy je byt volný?', 'free']] },
      pets: { npc: ['Kleine Tiere ja, bei Hunden müsste ich erst fragen.', 'Malá zvířata ano, u psů bych se nejdřív musela zeptat.'], opts: [
        ['Ab wann wäre die Wohnung frei?', 'Od kdy by byl byt volný?', 'free'],
        ['Dann hätte ich Interesse. Was brauchen Sie von mir?', 'Pak bych měla zájem. Co ode mě potřebujete?', 'docs']] },
      free: { npc: ['Ab dem ersten Oktober.', 'Od prvního října.'], opts: [
        ['Das passt gut. Welche Unterlagen brauchen Sie?', 'To se hodí. Jaké dokumenty potřebujete?', 'docs'],
        ['Hat der Herd auch einen Backofen?', 'Má sporák i troubu?', 'docs']] },
      docs: { npc: ['Bitte schicken Sie mir eine Kopie Ihres Ausweises, Gehaltsnachweise und eine SCHUFA-Auskunft.', 'Pošlete mi prosím kopii průkazu, potvrzení o příjmu a výpis ze SCHUFA.'], opts: [
        ['Mache ich gern. Vielen Dank für die Besichtigung!', 'Ráda. Mockrát děkuji za prohlídku!', 'end'],
        ['Was ist die SCHUFA?', 'Co je SCHUFA?', 'schufa']] },
      schufa: { npc: ['Das ist eine Auskunft über Ihre Kreditwürdigkeit – ob Sie Schulden haben.', 'To je výpis o Vaší úvěruschopnosti – jestli máte dluhy.'], opts: [
        ['Ah, verstehe. Die schicke ich Ihnen bis Freitag.', 'Aha, rozumím. Pošlu Vám ho do pátku.', 'end']] },
      end: { npc: ['Prima. Ich melde mich dann nächste Woche bei Ihnen.', 'Výborně. Ozvu se Vám příští týden.'], end: true }
    }
  }
];

/* ---------- Gramatika: předložky a pády ----------
   [věta s ___, správně, [špatně], česká nápověda, vysvětlení] */
const PREP_Q = [
  ['Ich fahre mit ___ Bus.', 'dem', ['den', 'der'], 'Jedu autobusem.', 'mit + 3. pád: der Bus → mit dem Bus.'],
  ['Das Geschenk ist für ___ Mutter.', 'meine', ['meiner', 'meinen'], 'Ten dárek je pro mou mámu.', 'für + 4. pád: die Mutter → für meine Mutter.'],
  ['Ich gehe ___ Kino.', 'ins', ['im', 'in'], 'Jdu do kina.', 'Kam? → 4. pád: in das Kino = ins Kino.'],
  ['Ich bin ___ Kino.', 'im', ['ins', 'in'], 'Jsem v kině.', 'Kde? → 3. pád: in dem Kino = im Kino.'],
  ['Wir wohnen ___ Österreich.', 'in', ['nach', 'zu'], 'Bydlíme v Rakousku.', 'Země bez členu: wohnen in Österreich.'],
  ['Ich fliege morgen ___ Berlin.', 'nach', ['zu', 'in'], 'Zítra letím do Berlína.', 'Města a země bez členu: nach Berlin, nach Österreich.'],
  ['Ich gehe ___ Arzt.', 'zum', ['zur', 'nach'], 'Jdu k lékaři.', 'K osobě: zu + 3. pád: zu dem Arzt = zum Arzt.'],
  ['Ich gehe ___ Arbeit.', 'zur', ['zum', 'nach'], 'Jdu do práce.', 'zu + der Arbeit = zur Arbeit.'],
  ['Ich gehe jetzt ___ Hause.', 'nach', ['zu', 'in'], 'Teď jdu domů.', 'Domů = nach Hause. Doma = zu Hause.'],
  ['Ich bin heute ___ Hause.', 'zu', ['nach', 'in'], 'Dnes jsem doma.', 'Doma = zu Hause.'],
  ['Das Bild hängt ___ der Wand.', 'an', ['auf', 'in'], 'Obraz visí na zdi.', 'Na svislé ploše: an (an der Wand).'],
  ['Das Buch liegt ___ dem Tisch.', 'auf', ['an', 'über'], 'Kniha leží na stole.', 'Na vodorovné ploše: auf.'],
  ['Ich lege das Buch auf ___ Tisch.', 'den', ['dem', 'der'], 'Pokládám knihu na stůl.', 'Kam? → 4. pád: auf den Tisch.'],
  ['Die Katze schläft unter ___ Bett.', 'dem', ['das', 'den'], 'Kočka spí pod postelí.', 'Kde? → 3. pád: unter dem Bett.'],
  ['Ich komme ___ Tschechien.', 'aus', ['von', 'nach'], 'Jsem z Česka.', 'Odkud (země, město): aus.'],
  ['Ich komme gerade ___ Arzt.', 'vom', ['aus', 'zum'], 'Jdu zrovna od lékaře.', 'Od osoby: von + dem = vom.'],
  ['Ich lerne seit ___ Jahr Deutsch.', 'einem', ['ein', 'einen'], 'Učím se německy rok.', 'seit + 3. pád: seit einem Jahr.'],
  ['Wir gehen ohne ___ Hund spazieren.', 'den', ['dem', 'der'], 'Jdeme na procházku bez psa.', 'ohne + 4. pád: ohne den Hund.'],
  ['Wir gehen durch ___ Park.', 'den', ['dem', 'des'], 'Jdeme parkem.', 'durch + 4. pád.'],
  ['Ich wohne bei ___ Eltern.', 'meinen', ['meine', 'meiner'], 'Bydlím u rodičů.', 'bei + 3. pád množného čísla: meinen Eltern (+ -n).'],
  ['Wegen ___ Regens bleiben wir zu Hause.', 'des', ['dem', 'den'], 'Kvůli dešti zůstáváme doma.', 'wegen + 2. pád (spisovně): wegen des Regens. Hovorově se říká i „wegen dem Regen“.'],
  ['Ich warte ___ dich.', 'auf', ['für', 'an'], 'Čekám na tebe.', 'warten auf + 4. pád.'],
  ['Ich denke oft ___ dich.', 'an', ['auf', 'über'], 'Často na tebe myslím.', 'denken an + 4. pád.'],
  ['Wir sprechen ___ das Wetter.', 'über', ['von', 'an'], 'Mluvíme o počasí.', 'sprechen über + 4. pád.'],
  ['Ich habe Angst ___ Spinnen.', 'vor', ['von', 'für'], 'Bojím se pavouků.', 'Angst haben vor + 3. pád.'],
  ['Ich interessiere mich ___ Musik.', 'für', ['an', 'über'], 'Zajímám se o hudbu.', 'sich interessieren für + 4. pád.'],
  ['Ich freue mich ___ den Urlaub.', 'auf', ['über', 'für'], 'Těším se na dovolenou.', 'sich freuen auf (něco, co přijde) + 4. pád.'],
  ['Ich freue mich ___ das Geschenk.', 'über', ['auf', 'für'], 'Mám radost z dárku.', 'sich freuen über (něco, co už je) + 4. pád.'],
  ['Wir treffen uns ___ Montag.', 'am', ['im', 'um'], 'Sejdeme se v pondělí.', 'Dny: am (an dem).'],
  ['Der Film beginnt ___ acht Uhr.', 'um', ['am', 'im'], 'Film začíná v osm.', 'Hodiny: um.'],
  ['Ich habe ___ Juli Urlaub.', 'im', ['am', 'um'], 'V červenci mám dovolenou.', 'Měsíce a roční období: im.'],
  ['Stell die Flasche ___ den Kühlschrank!', 'in', ['im', 'auf'], 'Dej tu láhev do lednice!', 'Kam? → in + 4. pád: in den Kühlschrank.']
];

/* ---------- Gramatika: přídavná jména ----------
   ADJ: klíč → [základ, kmen pro koncovky, česky] */
const ADJ = {
  gross: ['groß', 'groß', 'velký'], klein: ['klein', 'klein', 'malý'], neu: ['neu', 'neu', 'nový'], alt: ['alt', 'alt', 'starý'],
  schoen: ['schön', 'schön', 'hezký'], rot: ['rot', 'rot', 'červený'], weiss: ['weiß', 'weiß', 'bílý'], gut: ['gut', 'gut', 'dobrý'],
  warm: ['warm', 'warm', 'teplý'], kalt: ['kalt', 'kalt', 'studený'], lang: ['lang', 'lang', 'dlouhý'], billig: ['billig', 'billig', 'levný'],
  teuer: ['teuer', 'teur', 'drahý'], interessant: ['interessant', 'interessant', 'zajímavý'], dunkel: ['dunkel', 'dunkl', 'tmavý'], nett: ['nett', 'nett', 'milý']
};
/* [rod, podstatné jméno, množné číslo, česky, vhodná přídavná jména] */
const ADJ_NOUNS = [
  ['der', 'Tisch', 'Tische', 'stůl', ['gross', 'klein', 'neu', 'alt', 'schoen', 'weiss', 'teuer', 'billig']],
  ['der', 'Mann', 'Männer', 'muž', ['alt', 'nett', 'gross', 'interessant']],
  ['der', 'Mantel', 'Mäntel', 'kabát', ['warm', 'neu', 'alt', 'rot', 'teuer', 'lang', 'dunkel']],
  ['der', 'Film', 'Filme', 'film', ['gut', 'lang', 'neu', 'alt', 'interessant']],
  ['die', 'Frau', 'Frauen', 'žena', ['alt', 'nett', 'interessant', 'schoen']],
  ['die', 'Tasche', 'Taschen', 'taška', ['gross', 'klein', 'neu', 'rot', 'teuer', 'billig', 'schoen']],
  ['die', 'Jacke', 'Jacken', 'bunda', ['warm', 'neu', 'rot', 'weiss', 'teuer', 'lang', 'dunkel']],
  ['die', 'Wohnung', 'Wohnungen', 'byt', ['gross', 'klein', 'neu', 'alt', 'schoen', 'teuer', 'billig', 'dunkel']],
  ['das', 'Auto', 'Autos', 'auto', ['gross', 'klein', 'neu', 'alt', 'rot', 'weiss', 'teuer', 'billig']],
  ['das', 'Haus', 'Häuser', 'dům', ['gross', 'klein', 'neu', 'alt', 'schoen', 'weiss', 'teuer']],
  ['das', 'Buch', 'Bücher', 'kniha', ['gut', 'neu', 'alt', 'lang', 'interessant', 'teuer', 'dunkel']],
  ['das', 'Kind', 'Kinder', 'dítě', ['klein', 'nett', 'gross']],
  ['das', 'Kleid', 'Kleider', 'šaty', ['neu', 'rot', 'weiss', 'schoen', 'lang', 'teuer', 'dunkel']]
];

/* ---------- Gramatika: zájmena ----------
   [věta, správně, [špatně], česká nápověda, vysvětlení, také správně?] */
const PRON_Q = [
  ['___ heiße Anna.', 'Ich', ['Mich', 'Mir'], '(já)', 'Podmět (1. pád): ich.'],
  ['Kannst du ___ helfen?', 'mir', ['mich', 'ich'], '(mi)', 'helfen + 3. pád: mir.'],
  ['Siehst du ___?', 'mich', ['mir', 'ich'], '(mě)', 'sehen + 4. pád: mich.'],
  ['Ich liebe ___.', 'dich', ['dir', 'du'], '(tebe)', 'lieben + 4. pád: dich.'],
  ['Ich gebe ___ das Buch.', 'dir', ['dich', 'du'], '(ti)', 'geben komu → 3. pád: dir.'],
  ['Das ist Peter. Ich kenne ___ gut.', 'ihn', ['ihm', 'er'], '(ho)', 'kennen + 4. pád: ihn.'],
  ['Das ist Peter. Ich helfe ___.', 'ihm', ['ihn', 'er'], '(mu)', 'helfen + 3. pád: ihm.'],
  ['Das ist Maria. Ich rufe ___ an.', 'sie', ['ihr', 'ihn'], '(jí zavolám)', 'anrufen + 4. pád: sie (v češtině 3. pád!).'],
  ['Das ist Maria. Ich schenke ___ Blumen.', 'ihr', ['sie', 'ihm'], '(jí)', 'schenken komu → 3. pád: ihr.'],
  ['Kommt ihr mit? Wir warten auf ___.', 'euch', ['ihr', 'euer'], '(na vás)', 'auf + 4. pád: euch.'],
  ['Kannst du ___ helfen?', 'uns', ['wir', 'unser'], '(nám)', '3. pád od wir: uns.'],
  ['Frau Weber, kann ich ___ helfen?', 'Ihnen', ['Sie', 'ihr'], '(Vám – vykání)', 'Vykání ve 3. pádě: Ihnen (velkým).'],
  ['Herr Weber, wie geht es ___?', 'Ihnen', ['Sie', 'dir'], '(Vám – vykání)', 'Wie geht es Ihnen? – vykání, 3. pád.'],
  ['Das ist ___ Bruder.', 'mein', ['meine', 'meinen'], '(můj bratr)', 'der Bruder → mein.'],
  ['Das ist ___ Schwester.', 'meine', ['mein', 'meiner'], '(moje sestra)', 'die Schwester → meine.'],
  ['Ich besuche ___ Bruder.', 'meinen', ['mein', 'meinem'], '(svého bratra)', 'besuchen + 4. pád, der → meinen. Pozor: česky „svého“, německy „meinen“!'],
  ['Peter wohnt mit ___ Freundin zusammen.', 'seiner', ['ihrer', 'seine'], '(se svou přítelkyní)', 'Peter = on → sein; mit + 3. pád ženského rodu → seiner.'],
  ['Maria fährt mit ___ Auto.', 'ihrem', ['seinem', 'ihr'], '(svým autem)', 'Maria = ona → ihr; mit + 3. pád středního rodu → ihrem.'],
  ['Die Kinder spielen mit ___ Hund.', 'ihrem', ['seinem', 'ihren'], '(se svým psem)', 'Die Kinder = oni → ihr; mit dem Hund → ihrem.'],
  ['Wo ist ___ Handy, Anna?', 'dein', ['deine', 'deinen'], '(tvůj mobil)', 'das Handy → dein.'],
  ['Wie ist ___ Name? (vykání)', 'Ihr', ['ihr', 'Sie'], '(Vaše jméno)', 'Vykání: Ihr s velkým I.'],
  ['Ich wasche ___ die Hände.', 'mir', ['mich', 'sich'], '(si myju ruce)', 'Když je ve větě ještě předmět ve 4. pádě (die Hände), zvratné zájmeno je ve 3. pádě: mir.'],
  ['Er freut ___ auf das Wochenende.', 'sich', ['ihn', 'ihm'], '(se těší)', 'Zvratné zájmeno pro er/sie/es/sie/Sie: sich.'],
  ['Wir treffen ___ um acht.', 'uns', ['sich', 'wir'], '(se sejdeme)', 'Zvratné zájmeno pro wir: uns.']
];

/* ---------- Podklady pro závěrečný test A2 ---------- */
const EXAM_READ = [
  { title: 'Nachricht aus der Schule', text: 'Liebe Eltern, am Freitag, dem 12. Juli, ist der letzte Schultag vor den Sommerferien. Der Unterricht endet um 11 Uhr. Um 10 Uhr feiern wir ein kleines Schulfest im Hof. Alle Eltern sind herzlich eingeladen. Bitte bringen Sie einen Kuchen oder Obst mit! Das neue Schuljahr beginnt am 2. September. Ihre Klassenlehrerin Frau Krause',
    q: [['Kdy končí vyučování poslední den?', 'v 11 hodin', 'v 10 hodin', 've 12 hodin', 've 2 hodiny'],
        ['Co mají rodiče přinést?', 'koláč nebo ovoce', 'dárek pro učitelku', 'peníze', 'nic'],
        ['Kdy začíná nový školní rok?', '2. září', '12. července', '1. září', '10. srpna']] },
  { title: 'Anzeige: Fahrrad zu verkaufen', text: 'Verkaufe Damenfahrrad, blau, 21 Gänge. Das Rad ist drei Jahre alt, aber in sehr gutem Zustand. Neupreis: 600 Euro, jetzt nur 250 Euro. Ein Helm ist inklusive. Abholung in Graz-Lend. Bitte nur SMS an 0664 123 45 67, nicht nach 21 Uhr anrufen!',
    q: [['Kolik kolo teď stojí?', '250 €', '600 €', '300 €', '21 €'],
        ['Co dostaneš navíc?', 'helmu', 'zámek', 'košík', 'nic'],
        ['Co se nemá dělat?', 'volat po 21. hodině', 'posílat SMS', 'přijet do Grazu', 'ptát se na kolo']] },
  { title: 'E-Mail von der Arbeit', text: 'Hallo Petra, die Besprechung morgen ist von 9 auf 10 Uhr verschoben, weil Herr Lang krank ist. Wir treffen uns im Raum 204 im zweiten Stock, nicht in der Kantine. Kannst du bitte die Präsentation von letzter Woche mitbringen? Danke und viele Grüße, Jonas',
    q: [['Proč je porada přesunutá?', 'pan Lang je nemocný', 'Jonas nemá čas', 'zasedačka je obsazená', 'Petra přijde pozdě'],
        ['Kde bude porada?', 'v místnosti 204', 'v kantýně', 'v přízemí', 'online'],
        ['Co má Petra přinést?', 'prezentaci z minulého týdne', 'kávu', 'notebook', 'nic']] },
  { title: 'Fitnessstudio FitLife', text: 'Ab 1. Januar haben wir neue Öffnungszeiten: Montag bis Freitag von 6 bis 22 Uhr, am Wochenende von 9 bis 20 Uhr. Yoga gibt es jetzt dienstags und donnerstags um 18 Uhr. Neue Mitglieder bekommen den ersten Monat gratis. Mehr Informationen an der Rezeption.',
    q: [['V kolik se otevírá ve všední dny?', 'v 6 hodin', 'v 9 hodin', 'v 8 hodin', 've 22 hodin'],
        ['Kdy je jóga?', 'v úterý a ve čtvrtek', 'v pondělí a v pátek', 'o víkendu', 'každý den'],
        ['Co dostanou noví členové?', 'první měsíc zdarma', 'ručník', 'slevu na jógu', 'tričko']] }
];
const EXAM_LISTEN = [
  { text: 'Nächster Halt: Augsburg Hauptbahnhof. Dieser Zug hat leider zehn Minuten Verspätung. Wir bitten um Entschuldigung.',
    q: [['Jaká je příští zastávka?', 'Augsburg', 'Mnichov', 'Norimberk', 'Ulm'], ['O kolik má vlak zpoždění?', '10 minut', '2 minuty', '20 minut', 'nemá zpoždění']] },
  { text: 'Hallo, hier ist Martin. Ich kann heute Abend leider nicht zum Training kommen, ich muss länger arbeiten. Können wir am Donnerstag laufen gehen? Ruf mich an!',
    q: [['Proč Martin nepřijde?', 'musí déle pracovat', 'je nemocný', 'nemá boty', 'jede na výlet'], ['Kdy chce běhat?', 've čtvrtek', 'v úterý', 'dnes večer', 'v sobotu']] },
  { text: 'Liebe Kunden, heute im Angebot: Erdbeeren, zwei Schalen für nur vier Euro. Und nach achtzehn Uhr kosten alle Brote nur noch die Hälfte.',
    q: [['Kolik stojí dvě misky jahod?', '4 €', '2 €', '8 €', '18 €'], ['Kdy je chleba levnější?', 'po 18. hodině', 'ráno', 'celý den', 'v neděli']] },
  { text: 'Und jetzt das Wetter: Morgen regnet es im Norden, im Süden scheint die Sonne. Die Temperaturen liegen zwischen fünfzehn und zwanzig Grad.',
    q: [['Kde bude zítra pršet?', 'na severu', 'na jihu', 'všude', 'nikde'], ['Jaké budou teploty?', '15–20 °C', '5–10 °C', '25–30 °C', '50–60 °C']] },
  { text: 'Willkommen im Gasthaus Krone. Die Suppe des Tages ist heute Gulaschsuppe. Die Küche schließt um einundzwanzig Uhr, die Bar ist bis Mitternacht geöffnet.',
    q: [['Jaká je polévka dne?', 'gulášová', 'rajská', 'zeleninová', 'houbová'], ['Kdy zavírá kuchyně?', 've 21 hodin', 'o půlnoci', 'v 19 hodin', 've 22 hodin']] }
];
const EXAM_WRITE = [
  { task: 'Napiš SMS kamarádce Julii: v sobotu nemůžeš přijít na její oslavu. Omluv se, napiš proč a navrhni jiný den.',
    model: 'Liebe Julia, vielen Dank für die Einladung! Leider kann ich am Samstag nicht kommen, weil ich arbeiten muss. Das tut mir sehr leid. Können wir uns am Sonntag treffen? Ich lade dich auf einen Kaffee ein! Liebe Grüße, Petra' },
  { task: 'Napiš e-mail pronajímateli: v bytě nefunguje sprcha. Popiš problém a zeptej se, kdy může přijít opravář.',
    model: 'Sehr geehrter Herr Bauer, ich wohne in der Wohnung in der Goethestraße 5. Seit gestern funktioniert die Dusche nicht, es kommt nur kaltes Wasser. Können Sie bitte einen Handwerker schicken? Ich bin jeden Tag ab 16 Uhr zu Hause. Mit freundlichen Grüßen, Petra Dvořák' },
  { task: 'Napiš krátký text o sobě: jak se jmenuješ, odkud jsi, kde bydlíš, co děláš a co ráda děláš ve volném čase.',
    model: 'Ich heiße Petra und komme aus Tschechien. Jetzt wohne ich in Dresden. Ich arbeite als Krankenschwester in einem Krankenhaus. In meiner Freizeit gehe ich gern wandern und lese Bücher. Ich lerne jeden Tag Deutsch, weil ich hier leben möchte.' }
];
