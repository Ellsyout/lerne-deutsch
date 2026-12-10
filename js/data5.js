/* =========================================================
   DATA 5 – čtení (pověsti a texty ze života), ilustrace, těžké zvuky
   Pověsti jsou vlastní zjednodušená převyprávění lidových příběhů.
   ========================================================= */

/* ---------- Ilustrace (jednoduché SVG, tlumené barvy) ---------- */
const ART = (() => {
  const C = '#efe6d6';
  const stars = (seed, n = 26) => {
    let s = seed, out = '';
    const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < n; i++) out += `<circle cx="${(r() * 640).toFixed(0)}" cy="${(r() * 120).toFixed(0)}" r="${(r() * 1.2 + .3).toFixed(1)}" fill="${C}" opacity="${(r() * .5 + .2).toFixed(2)}"/>`;
    return out;
  };
  const wrap = (id, label, top, bottom, inner, seed) => `<svg class="art" viewBox="0 0 640 240" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
    <rect width="640" height="240" fill="url(#sky-${id})"/>${stars(seed)}${inner}</svg>`;
  const tree = (x, h, fill) => `<polygon points="${x},${240 - h} ${x - h * .2},${240 - h * .45} ${x - h * .1},${240 - h * .45} ${x - h * .26},240 ${x + h * .26},240 ${x + h * .1},${240 - h * .45} ${x + h * .2},${240 - h * .45}" fill="${fill}"/>`;
  const waves = (y0, n, op) => Array.from({ length: n }, (_, i) => {
    const y = y0 + i * 12, off = (i % 2) * 30;
    return `<path d="M${-20 + off},${y} q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" fill="none" stroke="${C}" stroke-width="1" opacity="${op}"/>`;
  }).join('');
  const house = (x, w, h, fill, win = '#f2c66d') => `<rect x="${x}" y="${240 - h}" width="${w}" height="${h}" fill="${fill}"/><polygon points="${x - 4},${240 - h} ${x + w / 2},${240 - h - w * .7} ${x + w + 4},${240 - h}" fill="${fill}"/><rect x="${x + w * .3}" y="${240 - h * .7}" width="${w * .16}" height="${h * .18}" fill="${win}" opacity=".85"/><rect x="${x + w * .58}" y="${240 - h * .7}" width="${w * .16}" height="${h * .18}" fill="${win}" opacity=".6"/>`;

  return {
    lorelei: wrap('lorelei', 'Skála nad širokou řekou, nahoře sedí dívka se zlatými vlasy, dole loďka', '#121026', '#2a2a4a', `
      <circle cx="120" cy="56" r="18" fill="${C}" opacity=".9"/>
      <path d="M330,240 L360,120 L400,70 L450,60 L500,90 L540,140 L560,240 Z" fill="#22213a"/>
      <polygon points="0,170 80,140 160,160 250,130 330,165 330,240 0,240" fill="#1a1a30"/>
      <rect y="190" width="640" height="50" fill="#0e1428"/>${waves(198, 4, .25)}
      <g transform="translate(445,52)"><circle cx="0" cy="0" r="7" fill="${C}"/><path d="M-6,-2 C-14,14 -12,30 -4,40 L0,8 Z M6,-2 C14,14 12,30 4,40 L0,8 Z" fill="#e8c46a"/><path d="M-6,6 L6,6 L14,30 L-14,30 Z" fill="${C}" opacity=".9"/></g>
      ${[0, 1, 2, 3].map(i => `<path d="M${470 + i * 14},${44 - i * 6} q6,-4 10,0" fill="none" stroke="#e8c46a" stroke-width="1.4" opacity="${.7 - i * .15}"/>`).join('')}
      <g transform="translate(250,200) rotate(-8)"><path d="M-34,0 L34,0 L24,12 L-26,12 Z" fill="#3a3550" stroke="${C}" stroke-width="1.5"/><line x1="0" y1="0" x2="0" y2="-40" stroke="${C}" stroke-width="2"/><path d="M2,-38 L26,-6 L2,-6 Z" fill="${C}" opacity=".8"/></g>`, 11),

    hameln: wrap('hameln', 'Krysař s flétnou kráčí ulicí středověkého města, za ním běží krysy', '#14142a', '#2f2a44', `
      <circle cx="560" cy="50" r="16" fill="${C}" opacity=".85"/>
      ${house(20, 60, 110, '#2b2840')}${house(100, 50, 140, '#332f4a')}${house(170, 70, 100, '#2b2840')}${house(420, 60, 130, '#332f4a')}${house(500, 70, 105, '#2b2840')}${house(585, 50, 120, '#332f4a')}
      <rect y="218" width="640" height="22" fill="#1b1830"/>
      <g transform="translate(300,170)" fill="${C}"><circle cx="0" cy="-34" r="7"/><path d="M-4,-44 L10,-56 L14,-42 Z" fill="#d64045"/><path d="M-9,-26 L9,-26 L14,10 L-14,10 Z" fill="#d64045" opacity=".9"/><path d="M-9,-26 L0,-26 L-14,10 L-14,10 Z" fill="#e8c46a" opacity=".9"/><line x1="-4" y1="10" x2="-6" y2="46" stroke="${C}" stroke-width="3"/><line x1="4" y1="10" x2="8" y2="46" stroke="${C}" stroke-width="3"/><line x1="4" y1="-30" x2="30" y2="-36" stroke="#e8c46a" stroke-width="3"/></g>
      ${[[350, 214], [372, 220], [392, 212], [410, 222], [430, 215], [452, 221]].map(([x, y]) => `<g transform="translate(${x},${y})" fill="#8f8aa8"><ellipse cx="0" cy="0" rx="8" ry="4"/><circle cx="-8" cy="-1" r="3"/><path d="M8,0 q8,2 12,-4" fill="none" stroke="#8f8aa8" stroke-width="1.2"/></g>`).join('')}
      ${[0, 1, 2].map(i => `<path d="M${332 + i * 10},${126 - i * 8} q4,-6 8,0" fill="none" stroke="${C}" stroke-width="1.2" opacity="${.7 - i * .2}"/>`).join('')}`, 23),

    ruebezahl: wrap('ruebezahl', 'Hřebeny Krkonoš v mlze, na skále stojí obr s dlouhým vousem a holí', '#0e1a24', '#26404a', `
      <polygon points="0,150 70,110 150,140 230,90 320,130 400,80 480,120 560,95 640,130 640,240 0,240" fill="#1d3440"/>
      <polygon points="0,190 100,160 200,185 300,150 420,190 520,165 640,190 640,240 0,240" fill="#152832"/>
      ${[[40, 120], [90, 150], [140, 110], [520, 130], [580, 160], [620, 120]].map(([x, h]) => tree(x, h, '#0c1c24')).join('')}
      <ellipse cx="320" cy="150" rx="260" ry="14" fill="${C}" opacity=".06"/>
      <g transform="translate(330,190)"><path d="M-20,0 L20,0 L28,-70 L-28,-70 Z" fill="#3c5a50"/><circle cx="0" cy="-84" r="13" fill="#d9c7a8"/><path d="M-12,-80 Q0,-30 12,-80 Z" fill="${C}"/><path d="M-16,-94 L16,-94 L10,-108 L-10,-108 Z" fill="#3c5a50"/><line x1="34" y1="-100" x2="40" y2="4" stroke="#8a6a44" stroke-width="5" stroke-linecap="round"/></g>
      <circle cx="560" cy="48" r="14" fill="${C}" opacity=".8"/>`, 35),

    tell: wrap('tell', 'Alpské štíty, na tyči klobouk, chlapec s jablkem na hlavě a kuše', '#14223a', '#3a5070', `
      <polygon points="0,170 80,90 140,140 220,60 300,130 380,70 460,140 540,80 640,150 640,240 0,240" fill="#2a3c58"/>
      <polygon points="220,60 245,90 232,88 214,74" fill="${C}" opacity=".85"/><polygon points="380,70 402,96 388,94 372,82" fill="${C}" opacity=".85"/><polygon points="540,80 560,104 548,102 532,90" fill="${C}" opacity=".85"/>
      <rect y="200" width="640" height="40" fill="#1e2c42"/>
      <line x1="120" y1="200" x2="120" y2="120" stroke="#8a6a44" stroke-width="4"/><path d="M104,120 L136,120 L130,108 L110,108 Z" fill="#d64045"/><path d="M128,108 q10,-14 0,-20" fill="none" stroke="#e8c46a" stroke-width="2"/>
      <g transform="translate(470,200)" fill="${C}"><circle cx="0" cy="-42" r="6"/><circle cx="0" cy="-52" r="5" fill="#d64045"/><path d="M-7,-34 L7,-34 L9,-6 L-9,-6 Z"/><line x1="-4" y1="-6" x2="-4" y2="0" stroke="${C}" stroke-width="3"/><line x1="4" y1="-6" x2="4" y2="0" stroke="${C}" stroke-width="3"/></g>
      <g transform="translate(250,180)" fill="${C}"><circle cx="0" cy="-40" r="8"/><path d="M-10,-30 L10,-30 L12,10 L-12,10 Z" fill="#4a6a50"/><line x1="10" y1="-24" x2="44" y2="-28" stroke="#8a6a44" stroke-width="4"/><line x1="40" y1="-40" x2="40" y2="-16" stroke="#8a6a44" stroke-width="3"/><line x1="-5" y1="10" x2="-7" y2="20" stroke="${C}" stroke-width="3"/><line x1="5" y1="10" x2="7" y2="20" stroke="${C}" stroke-width="3"/></g>`, 41),

    bremen: wrap('bremen', 'Osel, pes, kočka a kohout stojí na sobě před osvětleným oknem domu v lese', '#0e1424', '#22304a', `
      <circle cx="90" cy="50" r="16" fill="${C}" opacity=".85"/>
      ${[[30, 160], [80, 120], [570, 150], [620, 110]].map(([x, h]) => tree(x, h, '#0d1a2c')).join('')}
      <rect x="360" y="120" width="190" height="120" fill="#2a3048"/><polygon points="350,120 455,60 560,120" fill="#333a56"/>
      <rect x="400" y="150" width="50" height="40" fill="#f2c66d" opacity=".9"/><line x1="425" y1="150" x2="425" y2="190" stroke="#2a3048" stroke-width="3"/>
      <g fill="${C}">
        <ellipse cx="300" cy="200" rx="40" ry="18"/><rect x="268" y="210" width="8" height="28"/><rect x="320" y="210" width="8" height="28"/><path d="M332,192 L350,150 L362,156 L346,200 Z"/><path d="M350,150 l-2,-18 l6,16 Z M358,152 l4,-18 l0,18 Z"/>
        <ellipse cx="300" cy="170" rx="26" ry="11" opacity=".9"/><circle cx="324" cy="160" r="8" opacity=".9"/>
        <ellipse cx="298" cy="146" rx="15" ry="10" opacity=".85"/><circle cx="312" cy="136" r="6" opacity=".85"/><path d="M309,131 l2,-6 l3,5 Z M315,131 l3,-5 l1,6 Z"/>
        <ellipse cx="300" cy="124" rx="9" ry="7" fill="#e8c46a"/><circle cx="306" cy="114" r="4.5" fill="#e8c46a"/><path d="M304,110 l2,-6 l3,5 Z" fill="#d64045"/>
      </g>`, 53),

    basilisk: wrap('basilisk', 'Studna ve starém městě, nad ní se tyčí ještěr s korunkou, chlapec drží zrcadlo', '#121424', '#2c2c40', `
      ${house(10, 70, 120, '#262840')}${house(95, 55, 150, '#2e3048')}${house(480, 60, 140, '#2e3048')}${house(555, 75, 110, '#262840')}
      <rect y="214" width="640" height="26" fill="#1a1a2c"/>
      <ellipse cx="320" cy="200" rx="60" ry="14" fill="#3a3a52"/><rect x="260" y="170" width="120" height="30" fill="#3a3a52"/><ellipse cx="320" cy="170" rx="60" ry="12" fill="#0c0c18"/>
      <path d="M300,170 C290,130 330,110 350,120 C360,100 380,104 372,120 C366,130 352,128 344,134 C334,142 330,160 334,170 Z" fill="#5f8a5a"/>
      <circle cx="364" cy="112" r="2.4" fill="#f2d06b"/><path d="M354,100 l4,-8 l3,7 l4,-7 l2,8 Z" fill="#e8c46a"/>
      <g transform="translate(200,200)" fill="${C}"><circle cx="0" cy="-36" r="6"/><path d="M-7,-28 L7,-28 L9,0 L-9,0 Z"/><rect x="8" y="-40" width="16" height="22" rx="3" fill="#bcd6e8" stroke="${C}" stroke-width="1.5"/><line x1="-4" y1="0" x2="-5" y2="14" stroke="${C}" stroke-width="3"/><line x1="4" y1="0" x2="5" y2="14" stroke="${C}" stroke-width="3"/></g>`, 67),

    heinzel: wrap('heinzel', 'Noční ulička v Kolíně, malí skřítci s čepicemi pracují, na schodech jsou rozsypané hrášky', '#10121f', '#262a40', `
      <circle cx="540" cy="46" r="14" fill="${C}" opacity=".85"/>
      <path d="M250,240 L250,110 L262,60 L274,110 L274,240 Z M300,240 L300,110 L312,52 L324,110 L324,240 Z" fill="#22243a"/><rect x="250" y="110" width="74" height="130" fill="#22243a"/>
      ${house(20, 70, 120, '#2a2c44')}${house(110, 60, 95, '#30324c')}${house(420, 65, 110, '#30324c')}${house(505, 80, 125, '#2a2c44')}
      <rect y="220" width="640" height="20" fill="#191a2c"/>
      ${[[170, 218], [205, 220], [370, 216]].map(([x, y]) => `<g transform="translate(${x},${y})"><path d="M-7,-14 L0,-30 L7,-14 Z" fill="#d64045"/><circle cx="0" cy="-10" r="5" fill="#e3c9a8"/><path d="M-3,-8 Q0,0 3,-8 Z" fill="${C}"/><rect x="-6" y="-5" width="12" height="10" fill="#4a6a50"/></g>`).join('')}
      ${Array.from({ length: 16 }, (_, i) => `<circle cx="${270 + (i * 37) % 80}" cy="${226 + (i * 13) % 10}" r="2" fill="#9fd47a"/>`).join('')}`, 79)
  };
})();

/* ---------- Texty ke čtení ----------
   paras: odstavce, každý je pole vět [německy, česky]
   gloss: [německy, česky], questions: [otázka, správně, špatně, špatně, špatně] */
const TEXTS = [
  {
    id: 'bremen', kind: 'legend', level: 'A1', art: 'bremen', icon: '🐓',
    title: 'Brémští muzikanti', no: 'Die Bremer Stadtmusikanten',
    intro: 'Čtyři stará zvířata, která už nikdo nechce, se vydají do Brém hrát muziku.',
    paras: [
      [['Ein alter Esel kann nicht mehr arbeiten.', 'Starý osel už nemůže pracovat.'], ['Sein Herr will ihn nicht mehr haben.', 'Jeho pán ho už nechce.'], ['Der Esel sagt: „Ich gehe nach Bremen. Dort werde ich Musiker!“', 'Osel řekne: „Půjdu do Brém. Tam se stanu muzikantem!“']],
      [['Auf dem Weg trifft er einen alten Hund, eine alte Katze und einen Hahn.', 'Cestou potká starého psa, starou kočku a kohouta.'], ['Auch sie sind alt und niemand will sie.', 'Také oni jsou staří a nikdo je nechce.'], ['„Kommt mit nach Bremen!“, sagt der Esel.', '„Pojďte se mnou do Brém!“ řekne osel.']],
      [['In der Nacht sehen sie im Wald ein Haus mit Licht.', 'V noci uvidí v lese dům se světlem.'], ['Im Haus sitzen Räuber und essen.', 'V domě sedí loupežníci a jedí.']],
      [['Die Tiere stellen sich aufeinander: unten der Esel, dann der Hund, die Katze und oben der Hahn.', 'Zvířata si stoupnou na sebe: dole osel, pak pes, kočka a nahoře kohout.'], ['Dann machen sie zusammen Musik: Der Esel schreit, der Hund bellt, die Katze miaut und der Hahn kräht.', 'Pak spolu spustí muziku: osel hýká, pes štěká, kočka mňouká a kohout kokrhá.'], ['Die Räuber bekommen große Angst und laufen weg.', 'Loupežníci dostanou velký strach a utečou.']],
      [['Die vier Freunde essen sich satt und bleiben in dem Haus.', 'Čtyři přátelé se dosyta najedí a zůstanou v tom domě.'], ['Nach Bremen kommen sie nie, aber sie sind glücklich.', 'Do Brém nikdy nedojdou, ale jsou šťastní.']]
    ],
    gloss: [['der Esel', 'osel'], ['der Hahn', 'kohout'], ['der Räuber', 'loupežník'], ['bellen', 'štěkat'], ['schreien', 'křičet, hýkat'], ['weglaufen', 'utéct'], ['sich satt essen', 'najíst se dosyta'], ['aufeinander', 'na sobě, jeden na druhém']],
    questions: [
      ['Kam chtějí zvířata jít?', 'Do Brém', 'Do Vídně', 'Do lesa', 'Domů'],
      ['Kdo bydlí v domě v lese?', 'Loupežníci', 'Stará žena', 'Muzikanti', 'Myslivec'],
      ['Dojdou zvířata do Brém?', 'Ne, zůstanou v domě v lese', 'Ano, a hrají tam na náměstí', 'Ano, ale vrátí se domů', 'Ne, vrátí se ke svým pánům']
    ],
    note: 'Pohádku zapsali bratři Grimmové. V Brémách stojí u radnice bronzová socha čtyř zvířat; prý přináší štěstí podržet osla za nohy.'
  },
  {
    id: 'lorelei', kind: 'legend', level: 'A2', art: 'lorelei', icon: '🧜‍♀️',
    title: 'Lorelei', no: 'Die Loreley',
    intro: 'Na skále nad Rýnem sedí krásná dívka a zpívá. Lodníci se na ni dívají… a zapomenou na řeku.',
    paras: [
      [['Am Rhein, zwischen Mainz und Koblenz, steht ein hoher Felsen.', 'Na Rýně mezi Mohučí a Koblencí stojí vysoká skála.'], ['Dort ist der Fluss eng und gefährlich.', 'Řeka je tam úzká a nebezpečná.'], ['Der Felsen heißt Loreley.', 'Ta skála se jmenuje Lorelei.']],
      [['Man erzählt, dass oben auf dem Felsen eine schöne junge Frau sitzt.', 'Vypráví se, že nahoře na skále sedí krásná mladá žena.'], ['Sie hat lange, goldene Haare und kämmt sie mit einem goldenen Kamm.', 'Má dlouhé zlaté vlasy a češe si je zlatým hřebenem.'], ['Dabei singt sie ein wunderschönes Lied.', 'Přitom zpívá překrásnou píseň.']],
      [['Die Schiffer auf dem Rhein hören das Lied und schauen nach oben.', 'Lodníci na Rýně slyší tu píseň a dívají se nahoru.'], ['Sie sehen nicht mehr die Felsen im Wasser.', 'Už nevidí skály ve vodě.'], ['Ihre Boote zerbrechen, und die Männer versinken im Fluss.', 'Jejich lodě se roztříští a muži utonou v řece.']],
      [['Heute fahren große Schiffe sicher an der Loreley vorbei.', 'Dnes kolem Lorelei bezpečně proplouvají velké lodě.'], ['Aber viele Touristen kommen, um den Felsen zu sehen und die Geschichte zu hören.', 'Ale přijíždí mnoho turistů, aby skálu viděli a slyšeli ten příběh.']]
    ],
    gloss: [['der Felsen', 'skála'], ['eng', 'úzký'], ['gefährlich', 'nebezpečný'], ['kämmen', 'česat'], ['das Lied', 'píseň'], ['der Schiffer', 'lodník'], ['zerbrechen', 'rozbít se'], ['versinken', 'potopit se, utonout']],
    questions: [
      ['Kde je skála Lorelei?', 'Na Rýně', 'Na Dunaji', 'U moře', 'V Alpách'],
      ['Čím si Lorelei češe vlasy?', 'Zlatým hřebenem', 'Prsty', 'Stříbrným kartáčem', 'Rybí kostí'],
      ['Proč lodníci ztroskotají?', 'Dívají se nahoru a nevidí skály ve vodě', 'Je silná bouřka', 'Lorelei jim rozbije loď', 'Usnou']
    ],
    note: 'Básník Heinrich Heine napsal v roce 1824 slavnou báseň „Die Lorelei“, která začíná „Ich weiß nicht, was soll es bedeuten…“. Zhudebněná se dodnes zpívá.'
  },
  {
    id: 'hameln', kind: 'legend', level: 'A2', art: 'hameln', icon: '🐀',
    title: 'Krysař z Hamelnu', no: 'Der Rattenfänger von Hameln',
    intro: 'Město plné krys, cizinec s flétnou a slib, který nikdo nedodržel. Podle této pověsti je i hra Krysař.',
    paras: [
      [['Vor vielen hundert Jahren hatte die Stadt Hameln ein großes Problem: Überall waren Ratten.', 'Před mnoha sty lety mělo město Hameln velký problém: všude byly krysy.'], ['Sie fraßen das Brot und bissen sogar die Kinder.', 'Žraly chléb a kousaly dokonce i děti.']],
      [['Eines Tages kam ein fremder Mann in bunter Kleidung in die Stadt.', 'Jednoho dne přišel do města cizí muž v pestrém oblečení.'], ['„Ich befreie euch von den Ratten“, sagte er. „Aber ihr müsst mich bezahlen.“', '„Zbavím vás krys,“ řekl. „Ale musíte mi zaplatit.“'], ['Der Bürgermeister versprach ihm tausend Taler.', 'Starosta mu slíbil tisíc tolarů.']],
      [['Der Mann spielte auf seiner Flöte, und alle Ratten kamen aus den Häusern.', 'Muž zahrál na flétnu a všechny krysy vylezly z domů.'], ['Sie folgten ihm zum Fluss Weser und ertranken dort.', 'Šly za ním k řece Veseře a tam se utopily.']],
      [['Aber der Bürgermeister wollte nicht mehr bezahlen.', 'Ale starosta už nechtěl zaplatit.'], ['Der Rattenfänger wurde sehr wütend und ging weg.', 'Krysař se rozzlobil a odešel.']],
      [['Bald kam er zurück und spielte wieder auf seiner Flöte.', 'Brzy se vrátil a znovu zahrál na flétnu.'], ['Diesmal kamen nicht die Ratten, sondern die Kinder.', 'Tentokrát nepřišly krysy, ale děti.'], ['Hundertdreißig Kinder folgten ihm aus der Stadt, und niemand hat sie je wiedergesehen.', 'Sto třicet dětí ho následovalo z města a už je nikdo nikdy neviděl.']]
    ],
    gloss: [['die Ratte', 'krysa'], ['fressen (fraß)', 'žrát'], ['beißen (biss)', 'kousat'], ['befreien', 'osvobodit, zbavit'], ['versprechen', 'slíbit'], ['die Flöte', 'flétna'], ['folgen', 'následovat (+ 3. pád)'], ['ertrinken', 'utopit se']],
    questions: [
      ['Co slíbil starosta krysaři?', 'Tisíc tolarů', 'Svou dceru', 'Nový dům', 'Nic'],
      ['Kam krysy odvedl?', 'K řece, kde se utopily', 'Do lesa', 'Do jiného města', 'Do sklepa radnice'],
      ['Proč se krysař vrátil a odvedl děti?', 'Město mu nezaplatilo', 'Děti ho o to prosily', 'Chtěl je naučit hrát', 'Byl to starostův plán']
    ],
    note: 'Pověst je zasazena do roku 1284. Čte se v préteritu (kam, spielte, ging) – to je typický čas pohádek a vyprávění. Viktor Dyk podle ní napsal novelu Krysař.'
  },
  {
    id: 'ruebezahl', kind: 'legend', level: 'A2', art: 'ruebezahl', icon: '🏔️',
    title: 'Krakonoš', no: 'Rübezahl',
    intro: 'Pán hor z Krkonoš zná i česká pohádka. V německé verzi se dozvíš, odkud má své posměšné jméno.',
    paras: [
      [['Im Riesengebirge, an der Grenze zwischen Tschechien und Polen, lebt ein Berggeist.', 'V Krkonoších, na hranici mezi Českem a Polskem, žije horský duch.'], ['Er kann seine Gestalt ändern: Mal ist er ein alter Mann, mal ein Tier, mal ein Sturm.', 'Umí měnit podobu: jednou je starý muž, jindy zvíře, jindy bouře.']],
      [['Einmal verliebte er sich in eine schöne Prinzessin und brachte sie in sein Schloss in den Bergen.', 'Jednou se zamiloval do krásné princezny a odnesl ji do svého zámku v horách.'], ['Die Prinzessin war traurig und wollte nach Hause.', 'Princezna byla smutná a chtěla domů.']],
      [['Sie sagte: „Zähl alle Rüben auf dem Feld, dann bleibe ich bei dir.“', 'Řekla: „Spočítej všechny řepy na poli, pak u tebe zůstanu.“'], ['Der Berggeist begann zu zählen.', 'Horský duch začal počítat.'], ['Während er zählte, ritt die Prinzessin auf einem Pferd davon.', 'Zatímco počítal, princezna ujela na koni.']],
      [['Seitdem nennen ihn die Leute spöttisch „Rübezahl“, das heißt „Rübenzähler“.', 'Od té doby mu lidé posměšně říkají „Rübezahl“, to znamená „počítač řepy“.'], ['Er hört diesen Namen nicht gern!', 'To jméno nerad slyší!']],
      [['Zu armen und ehrlichen Menschen ist Rübezahl gut und hilft ihnen.', 'K chudým a poctivým lidem je Krakonoš dobrý a pomáhá jim.'], ['Aber wer böse oder hochmütig ist, den bestraft er.', 'Ale kdo je zlý nebo pyšný, toho potrestá.']]
    ],
    gloss: [['das Riesengebirge', 'Krkonoše'], ['der Berggeist', 'horský duch'], ['die Gestalt', 'podoba, postava'], ['die Rübe', 'řepa'], ['zählen', 'počítat'], ['davonreiten', 'ujet na koni'], ['spöttisch', 'posměšně'], ['bestrafen', 'potrestat']],
    questions: [
      ['Kde žije Rübezahl?', 'V Krkonoších', 'V Alpách', 'U Rýna', 'V Šumavě'],
      ['Co měl spočítat?', 'Řepy na poli', 'Hvězdy na nebi', 'Stromy v lese', 'Ovce na louce'],
      ['Jak se chová k chudým a poctivým lidem?', 'Pomáhá jim', 'Straší je', 'Bere jim peníze', 'Nevšímá si jich']
    ],
    note: 'V češtině je to Krakonoš – známý z večerníčku i ze seriálu Krkonošské pohádky. Německé jméno Rübezahl je od slov die Rübe (řepa) a zählen (počítat).'
  },
  {
    id: 'basilisk', kind: 'legend', level: 'A2', art: 'basilisk', icon: '🦎',
    title: 'Vídeňský bazilišek', no: 'Der Basilisk von Wien',
    intro: 'Ve vídeňské studni se usadila příšera, jejíž pohled zabíjí. Pomůže pekařský učeň a zrcadlo.',
    paras: [
      [['Im Jahr 1212 roch das Wasser aus einem Brunnen in Wien plötzlich furchtbar.', 'V roce 1212 začala voda z jedné studny ve Vídni najednou strašně zapáchat.'], ['Ein Bäckerlehrling wollte nachsehen und stieg in den Brunnen hinunter.', 'Jeden pekařský učeň se chtěl podívat a slezl do studny.']],
      [['Unten sah er ein schreckliches Tier: halb Hahn, halb Schlange, mit einer Krone auf dem Kopf.', 'Dole uviděl hrozné zvíře: napůl kohout, napůl had, s korunkou na hlavě.'], ['Er bekam einen Schock und rief um Hilfe.', 'Dostal šok a volal o pomoc.']],
      [['Ein kluger Mann erklärte: „Das ist ein Basilisk. Wer ihn ansieht, stirbt.', 'Jeden moudrý muž vysvětlil: „To je bazilišek. Kdo se na něj podívá, zemře.'], ['Aber wenn der Basilisk sich selbst im Spiegel sieht, stirbt er.“', 'Ale když bazilišek uvidí sám sebe v zrcadle, zemře on.“']],
      [['Der mutige Lehrling stieg mit einem Spiegel noch einmal hinunter.', 'Odvážný učeň slezl se zrcadlem ještě jednou dolů.'], ['Der Basilisk sah sein eigenes Bild und zerfiel zu Stein.', 'Bazilišek uviděl svůj vlastní obraz a rozpadl se v kámen.'], ['Danach füllten die Wiener den Brunnen mit Erde.', 'Potom Vídeňané studnu zasypali zeminou.']]
    ],
    gloss: [['der Brunnen', 'studna, kašna'], ['riechen (roch)', 'vonět, páchnout'], ['der Lehrling', 'učeň'], ['hinuntersteigen', 'slézt dolů'], ['die Schlange', 'had'], ['der Spiegel', 'zrcadlo'], ['mutig', 'odvážný'], ['zerfallen', 'rozpadnout se']],
    questions: [
      ['Kdo slezl do studny?', 'Pekařský učeň', 'Starosta', 'Rytíř', 'Malé dítě'],
      ['Jak vypadal bazilišek?', 'Napůl kohout, napůl had s korunkou', 'Jako velký pes', 'Jako drak s křídly', 'Jako obří ryba'],
      ['Jak bazilišek zahynul?', 'Uviděl se v zrcadle', 'Učeň ho zabil mečem', 'Utopil se', 'Zemřel hladem']
    ],
    note: 'Ve Vídni dodnes najdeš „Basiliskenhaus“ v ulici Schönlaterngasse se soškou baziliška. Je to jedna z nejznámějších vídeňských pověstí.'
  },
  {
    id: 'heinzel', kind: 'legend', level: 'A2', art: 'heinzel', icon: '🧙',
    title: 'Kolínští skřítci', no: 'Die Heinzelmännchen zu Köln',
    intro: 'V noci, když všichni spí, dělají malí skřítci za lidi všechnu práci. Dokud je někdo nezačne šmírovat…',
    paras: [
      [['Früher war das Leben in Köln sehr bequem.', 'Dřív byl život v Kolíně velmi pohodlný.'], ['In der Nacht, wenn alle schliefen, kamen kleine Männchen, die Heinzelmännchen.', 'V noci, když všichni spali, přicházeli malí mužíčci, skřítci Heinzelmännchen.'], ['Sie backten das Brot, nähten die Kleider und putzten die Häuser.', 'Pekli chléb, šili šaty a uklízeli domy.']],
      [['Am Morgen war alle Arbeit fertig, und die Menschen konnten faulenzen.', 'Ráno byla všechna práce hotová a lidé mohli lenošit.'], ['Aber niemand hatte die Heinzelmännchen je gesehen.', 'Ale skřítky nikdy nikdo neviděl.']],
      [['Die Frau eines Schneiders war sehr neugierig.', 'Žena jednoho krejčího byla velmi zvědavá.'], ['Eines Nachts streute sie Erbsen auf die Treppe.', 'Jedné noci rozsypala na schody hrách.'], ['Die Heinzelmännchen rutschten aus, fielen hin und machten großen Lärm.', 'Skřítci uklouzli, popadali a nadělali velký hluk.']],
      [['Die Frau lief mit einer Lampe hinaus, um sie zu sehen.', 'Žena vyběhla s lampou, aby je uviděla.'], ['Aber die Heinzelmännchen verschwanden und kamen nie wieder.', 'Ale skřítci zmizeli a už se nikdy nevrátili.'], ['Seitdem müssen die Kölner ihre Arbeit selbst machen.', 'Od té doby musí Kolíňané dělat svou práci sami.']]
    ],
    gloss: [['bequem', 'pohodlný'], ['nähen', 'šít'], ['faulenzen', 'lenošit'], ['neugierig', 'zvědavý'], ['streuen', 'sypat, rozsypat'], ['die Erbse', 'hrách, hrášek'], ['ausrutschen', 'uklouznout'], ['verschwinden', 'zmizet']],
    questions: [
      ['Kdy skřítci pracovali?', 'V noci, když lidé spali', 'Ráno', 'O svátcích', 'Jen v zimě'],
      ['Co rozsypala krejčího žena na schody?', 'Hrách', 'Mouku', 'Popel', 'Mince'],
      ['Co se stalo potom?', 'Skřítci zmizeli a už nepřišli', 'Skřítci se s ní spřátelili', 'Žena začala pracovat se skřítky', 'Krejčí skřítky chytil']
    ],
    note: 'V Kolíně stojí u katedrály kašna Heinzelmännchenbrunnen. Báseň o skřítcích napsal v roce 1836 August Kopisch.'
  },
  {
    id: 'tell', kind: 'legend', level: 'B1', art: 'tell', icon: '🍎',
    title: 'Vilém Tell', no: 'Wilhelm Tell',
    intro: 'Švýcarský národní hrdina, klobouk na tyči a nejslavnější výstřel z kuše v dějinách.',
    paras: [
      [['Im 14. Jahrhundert wurde die Schweiz von habsburgischen Vögten regiert.', 'Ve 14. století vládli Švýcarsku habsburští fojtové.'], ['Der Vogt Gessler war besonders grausam.', 'Fojt Gessler byl obzvlášť krutý.'], ['In der Stadt Altdorf ließ er einen Hut auf eine Stange setzen und befahl, dass jeder den Hut grüßen müsse.', 'Ve městě Altdorf nechal nasadit klobouk na tyč a nařídil, že každý musí klobouk zdravit.']],
      [['Wilhelm Tell, ein bekannter Armbrustschütze, ging mit seinem Sohn an dem Hut vorbei, ohne ihn zu grüßen.', 'Vilém Tell, známý střelec z kuše, šel se svým synem kolem klobouku, aniž by ho pozdravil.'], ['Die Soldaten nahmen ihn sofort fest.', 'Vojáci ho okamžitě zatkli.']],
      [['Gessler stellte ihm eine schreckliche Aufgabe: „Du sollst einen Apfel vom Kopf deines Sohnes schießen.', 'Gessler mu dal strašný úkol: „Sestřelíš jablko z hlavy svého syna.'], ['Wenn du triffst, bist du frei.“', 'Když se trefíš, jsi volný.“'], ['Tell zielte lange – und traf den Apfel genau in der Mitte.', 'Tell dlouho mířil – a trefil jablko přesně doprostřed.']],
      [['Gessler fragte, warum er einen zweiten Pfeil bei sich habe.', 'Gessler se zeptal, proč má u sebe druhý šíp.'], ['Tell antwortete ehrlich: „Hätte ich mein Kind getroffen, wäre der zweite Pfeil für dich gewesen.“', 'Tell upřímně odpověděl: „Kdybych zasáhl své dítě, druhý šíp by byl pro tebe.“'], ['Später tötete Tell den Vogt, und die Schweizer begannen ihren Kampf für die Freiheit.', 'Později Tell fojta zabil a Švýcaři začali svůj boj za svobodu.']]
    ],
    gloss: [['der Vogt', 'fojt, místodržitel'], ['grausam', 'krutý'], ['die Stange', 'tyč'], ['befehlen', 'nařídit'], ['die Armbrust', 'kuše'], ['festnehmen', 'zatknout'], ['zielen', 'mířit'], ['der Pfeil', 'šíp']],
    questions: [
      ['Co musel každý v Altdorfu dělat?', 'Zdravit klobouk na tyči', 'Platit daň v jablkách', 'Klanět se Gesslerovi', 'Nosit klobouk'],
      ['Co měl Tell sestřelit?', 'Jablko z hlavy svého syna', 'Klobouk z tyče', 'Ptáka na střeše', 'Gesslerovu korunu'],
      ['K čemu byl druhý šíp?', 'Pro Gesslera, kdyby zasáhl syna', 'Pro případ, že by minul jablko', 'Pro syna', 'Na lov']
    ],
    note: 'Friedrich Schiller podle pověsti napsal v roce 1804 drama „Wilhelm Tell“, Rossini operu. Všimni si Konjunktivu II: „Hätte ich … getroffen, wäre … gewesen“ = kdybych byl zasáhl, byl by…'
  },

  /* ---------- Ze života ---------- */
  {
    id: 'wohnung', kind: 'life', level: 'A1', icon: '🏠',
    title: 'Inzerát na byt', no: 'Wohnungsanzeige',
    intro: 'Hledáš byt v Lipsku? Přečti si inzerát a zjisti, jestli se ti hodí.',
    paras: [
      [['Schöne 2-Zimmer-Wohnung in Leipzig-Zentrum zu vermieten.', 'Pronajmu pěkný dvoupokojový byt v centru Lipska.'], ['Die Wohnung ist 55 Quadratmeter groß und liegt im dritten Stock.', 'Byt má 55 metrů čtverečních a je ve třetím patře.'], ['Es gibt leider keinen Aufzug.', 'Výtah bohužel není.']],
      [['Die Küche ist neu, das Bad hat eine Dusche.', 'Kuchyně je nová, koupelna má sprchu.'], ['Vom Balkon sieht man den Park.', 'Z balkonu je vidět park.']],
      [['Die Miete beträgt 650 Euro warm.', 'Nájem je 650 eur včetně záloh na topení a služby.'], ['Haustiere sind nicht erlaubt.', 'Domácí zvířata nejsou povolena.'], ['Frei ab 1. März. Bitte rufen Sie nach 18 Uhr an.', 'Volné od 1. března. Volejte prosím po 18. hodině.']]
    ],
    gloss: [['vermieten', 'pronajmout'], ['der Quadratmeter', 'metr čtvereční'], ['der Stock', 'patro'], ['der Aufzug', 'výtah'], ['die Miete', 'nájem'], ['warm', 'včetně topení a služeb'], ['das Haustier', 'domácí zvíře'], ['erlaubt', 'povolený']],
    questions: [
      ['V kterém patře byt je?', 've třetím', 'v přízemí', 've druhém', 'v pátém'],
      ['Kolik stojí nájem?', '650 € i s topením', '550 € bez energií', '650 € bez topení', '55 € za metr'],
      ['Může nájemník mít psa?', 'Ne', 'Ano', 'Jen malého', 'Jen kočku']
    ],
    note: '„Kaltmiete“ je nájem bez služeb, „Warmmiete“ s topením a službami. Na to si dej při hledání bytu v Německu pozor!'
  },
  {
    id: 'speisekarte', kind: 'life', level: 'A1', icon: '🍽️',
    title: 'Jídelní lístek', no: 'Speisekarte im Gasthaus',
    intro: 'Hostinec v Bavorsku. Co si dáš?',
    paras: [
      [['Gasthaus Zum Löwen – Tagesmenü', 'Hostinec U Lva – denní menu'], ['Vorspeise: Leberknödelsuppe – 4,50 €', 'Předkrm: polévka s játrovými knedlíčky – 4,50 €']],
      [['Hauptgericht 1: Schweinebraten mit Knödeln und Sauerkraut – 13,90 €', 'Hlavní jídlo 1: vepřová pečeně s knedlíky a kysaným zelím – 13,90 €'], ['Hauptgericht 2: Käsespätzle mit Röstzwiebeln (vegetarisch) – 11,50 €', 'Hlavní jídlo 2: sýrové halušky se smaženou cibulkou (vegetariánské) – 11,50 €']],
      [['Nachspeise: Apfelstrudel mit Vanillesoße – 5,20 €', 'Dezert: jablečný štrúdl s vanilkovou omáčkou – 5,20 €'], ['Getränke: Bier (0,5 l) 4,20 €, Apfelschorle 3,50 €, Kaffee 2,80 €', 'Nápoje: pivo (0,5 l) 4,20 €, jablečný střik 3,50 €, káva 2,80 €'], ['Montag Ruhetag.', 'V pondělí zavřeno.']]
    ],
    gloss: [['die Vorspeise', 'předkrm'], ['das Hauptgericht', 'hlavní jídlo'], ['die Nachspeise', 'dezert'], ['der Braten', 'pečeně'], ['das Sauerkraut', 'kysané zelí'], ['die Spätzle', 'halušky, nočky'], ['die Apfelschorle', 'jablečný džus s minerálkou'], ['der Ruhetag', 'zavírací den']],
    questions: [
      ['Které jídlo je bez masa?', 'Käsespätzle', 'Schweinebraten', 'Leberknödelsuppe', 'Žádné'],
      ['Kolik stojí štrúdl?', '5,20 €', '4,50 €', '2,80 €', '13,90 €'],
      ['Kdy má hostinec zavřeno?', 'V pondělí', 'V neděli', 'Každý večer', 'Nikdy']
    ],
    note: 'Apfelschorle (džus s minerálkou) je v Německu nejoblíbenější nealko. V Rakousku se řekne „Apfelsaft gespritzt“.'
  },
  {
    id: 'wetterbericht', kind: 'life', level: 'A2', icon: '🌦️',
    title: 'Předpověď počasí', no: 'Der Wetterbericht',
    intro: 'Co tě čeká o víkendu v Rakousku?',
    paras: [
      [['Und nun das Wetter für das Wochenende.', 'A teď počasí na víkend.'], ['Am Samstag ist es im Westen von Österreich sonnig und warm, mit bis zu 26 Grad.', 'V sobotu bude na západě Rakouska slunečno a teplo, až 26 stupňů.'], ['Im Osten, in Wien und Niederösterreich, gibt es am Nachmittag Gewitter.', 'Na východě, ve Vídni a v Dolním Rakousku, budou odpoledne bouřky.']],
      [['Am Sonntag wird es überall kühler.', 'V neděli se všude ochladí.'], ['In den Bergen regnet es, und über 2000 Metern kann es sogar schneien.', 'Na horách bude pršet a nad 2000 metry může dokonce sněžit.'], ['Die Temperaturen liegen zwischen 12 und 17 Grad.', 'Teploty budou mezi 12 a 17 stupni.']],
      [['Für Wanderer gilt: Nehmen Sie warme Kleidung und eine Regenjacke mit!', 'Pro turisty platí: Vezměte si teplé oblečení a bundu do deště!']]
    ],
    gloss: [['der Westen', 'západ'], ['der Osten', 'východ'], ['das Gewitter', 'bouřka'], ['kühler', 'chladnější'], ['überall', 'všude'], ['sogar', 'dokonce'], ['gelten', 'platit'], ['die Regenjacke', 'bunda do deště']],
    questions: [
      ['Kde bude v sobotu bouřka?', 'Ve Vídni a Dolním Rakousku', 'Na západě', 'Všude', 'Nikde'],
      ['Co se může stát v neděli nad 2000 m?', 'Může sněžit', 'Bude 26 stupňů', 'Bude mlha', 'Bude bez mraků'],
      ['Co se doporučuje turistům?', 'Teplé oblečení a bundu do deště', 'Plavky', 'Zůstat doma', 'Opalovací krém']
    ]
  },
  {
    id: 'hausordnung', kind: 'life', level: 'A2', icon: '📋',
    title: 'Domovní řád', no: 'Die Hausordnung',
    intro: 'Typicky německé: pravidla pro všechny nájemníky v domě.',
    paras: [
      [['Liebe Mieterinnen und Mieter,', 'Milé nájemnice a nájemníci,'], ['damit alle gut zusammenleben können, bitten wir Sie, diese Regeln zu beachten.', 'aby se všem dobře žilo pohromadě, prosíme vás, abyste dodržovali tato pravidla.']],
      [['Die Ruhezeiten sind von 22 bis 6 Uhr und sonntags den ganzen Tag.', 'Klid je od 22 do 6 hodin a v neděli celý den.'], ['In dieser Zeit bitte keine laute Musik und keine Bohrmaschine.', 'V té době prosím žádnou hlasitou hudbu a žádnou vrtačku.']],
      [['Der Müll muss getrennt werden: Papier, Plastik, Bio und Restmüll.', 'Odpad se musí třídit: papír, plast, bio a zbytkový odpad.'], ['Fahrräder gehören in den Fahrradkeller, nicht in den Flur.', 'Kola patří do sklepa na kola, ne na chodbu.'], ['Die Treppe putzen die Mieter abwechselnd, jede Woche eine andere Wohnung.', 'Schodiště uklízejí nájemníci střídavě, každý týden jiný byt.']],
      [['Vielen Dank! Ihre Hausverwaltung', 'Mnohokrát děkujeme! Vaše správa domu']]
    ],
    gloss: [['der Mieter', 'nájemník'], ['beachten', 'dodržovat'], ['die Ruhezeit', 'doba klidu'], ['die Bohrmaschine', 'vrtačka'], ['trennen', 'třídit, oddělit'], ['der Restmüll', 'směsný odpad'], ['abwechselnd', 'střídavě'], ['die Hausverwaltung', 'správa domu']],
    questions: [
      ['Kdy se v neděli nesmí dělat hluk?', 'Celý den', 'Jen v noci', 'Jen dopoledne', 'Neděle nemá pravidla'],
      ['Kam patří kola?', 'Do sklepa na kola', 'Na chodbu', 'Na balkon', 'Do bytu'],
      ['Kdo uklízí schodiště?', 'Nájemníci, každý týden jiný byt', 'Firma', 'Správce domu', 'Nikdo']
    ],
    note: 'V mnoha domech visí na chodbě plán úklidu („Treppenhausreinigung“). Nedodržet ho je v Německu malý skandál!'
  },
  {
    id: 'einladung', kind: 'life', level: 'A1', icon: '🎂',
    title: 'Pozvánka na oslavu', no: 'Einladung zur Party',
    intro: 'Kamarádka Lena tě zve na narozeniny.',
    paras: [
      [['Hallo ihr Lieben!', 'Ahoj, moji milí!'], ['Am Samstag, den 14. Juni, werde ich dreißig!', 'V sobotu 14. června mi bude třicet!'], ['Das möchte ich mit euch feiern.', 'Chci to s vámi oslavit.']],
      [['Die Party beginnt um 19 Uhr bei mir im Garten, Lindenstraße 8.', 'Oslava začíná v 19 hodin u mě na zahradě, Lindenstraße 8.'], ['Es gibt Grillwürstchen, Salate und Getränke.', 'Budou grilované klobásky, saláty a pití.'], ['Bringt bitte gute Laune mit – Geschenke sind nicht nötig!', 'Přineste prosím dobrou náladu – dárky nejsou nutné!']],
      [['Wenn es regnet, feiern wir in der Garage.', 'Když bude pršet, budeme slavit v garáži.'], ['Bitte sagt mir bis Mittwoch Bescheid, ob ihr kommt.', 'Dejte mi prosím do středy vědět, jestli přijdete.'], ['Liebe Grüße, Lena', 'Pozdravuje Lena']]
    ],
    gloss: [['feiern', 'slavit'], ['der Garten', 'zahrada'], ['das Würstchen', 'klobáska, párek'], ['die Laune', 'nálada'], ['nötig', 'nutný'], ['Bescheid sagen', 'dát vědět'], ['Liebe Grüße', 'S pozdravem (přátelsky)'], ['die Garage', 'garáž']],
    questions: [
      ['Kolik let bude Leně?', '30', '13', '40', '20'],
      ['Kde se bude slavit, když bude pršet?', 'V garáži', 'V restauraci', 'V obýváku', 'Oslava se zruší'],
      ['Do kdy má host dát vědět?', 'Do středy', 'Do soboty', 'Do pondělí', 'Nemusí']
    ]
  },
  {
    id: 'durchsage', kind: 'life', level: 'A2', icon: '🚆',
    title: 'Hlášení na nádraží', no: 'Durchsagen am Bahnhof',
    intro: 'Hlášení, která uslyšíš ve vlaku a na nádraží Deutsche Bahn.',
    paras: [
      [['Gleis 7: Bitte Vorsicht bei der Einfahrt des ICE nach Hamburg.', 'Kolej 7: Pozor, přijíždí ICE do Hamburku.'], ['Der Zug hat heute eine umgekehrte Wagenreihung.', 'Vlak má dnes obrácené řazení vozů.'], ['Die Wagen der ersten Klasse halten in Abschnitt E.', 'Vozy první třídy zastaví v sektoru E.']],
      [['Information zu ICE 1007: Wegen einer Signalstörung hat dieser Zug circa 25 Minuten Verspätung.', 'Informace k ICE 1007: Kvůli poruše návěstidla má tento vlak zpoždění asi 25 minut.'], ['Wir bitten um Entschuldigung.', 'Omlouváme se.']],
      [['Nächster Halt: Erfurt Hauptbahnhof.', 'Příští zastávka: Erfurt hlavní nádraží.'], ['Sie haben dort Anschluss an den Regionalexpress nach Weimar.', 'Máte tam návaznost na regionální expres do Výmaru.'], ['Ausstieg in Fahrtrichtung rechts.', 'Výstup ve směru jízdy vpravo.']]
    ],
    gloss: [['die Einfahrt', 'příjezd (vlaku)'], ['die Wagenreihung', 'řazení vozů'], ['der Abschnitt', 'sektor, úsek'], ['die Störung', 'porucha'], ['der Halt', 'zastávka'], ['der Hauptbahnhof', 'hlavní nádraží'], ['der Anschluss', 'přípoj, návaznost'], ['die Fahrtrichtung', 'směr jízdy']],
    questions: [
      ['Proč má ICE 1007 zpoždění?', 'Porucha návěstidla', 'Stávka', 'Sníh na trati', 'Nehoda'],
      ['Kde zastaví vozy první třídy?', 'V sektoru E', 'V sektoru A', 'Na koleji 1', 'Na konci vlaku'],
      ['Kam máš v Erfurtu přípoj?', 'Do Výmaru', 'Do Hamburku', 'Do Berlína', 'Do Lipska']
    ],
    note: 'Zpoždění vlaků Deutsche Bahn jsou v Německu oblíbeným tématem vtipů. Užitečné slovo: „der Schienenersatzverkehr“ = náhradní autobusová doprava.'
  }
];

/* ---------- Těžké zvuky: dvojice slov ---------- */
const SOUND_PAIRS = [
  { id: 'uue', title: 'u × ü', tip: 'ü je jako „i“ se sešpulenými rty. Mutter (matka) × Mütter (matky).', pairs: [[['Mutter', 'matka'], ['Mütter', 'matky']], [['Bruder', 'bratr'], ['Brüder', 'bratři']], [['fuhren', 'jeli'], ['führen', 'vést']], [['Kuchen', 'koláč'], ['Küchen', 'kuchyně']]] },
  { id: 'ooe', title: 'o × ö', tip: 'ö je „e“ se zakulacenými rty jako na „o“.', pairs: [[['schon', 'už'], ['schön', 'hezký']], [['Ofen', 'trouba'], ['Öfen', 'trouby']], [['Tochter', 'dcera'], ['Töchter', 'dcery']], [['konnte', 'mohl'], ['könnte', 'mohl by']]] },
  { id: 'aae', title: 'a × ä', tip: 'ä se čte jako české „e“. Často znamená množné číslo nebo podmiňovací způsob.', pairs: [[['Mann', 'muž'], ['Männer', 'muži']], [['Apfel', 'jablko'], ['Äpfel', 'jablka']], [['hatte', 'měl'], ['hätte', 'měl by']], [['war', 'byl'], ['wäre', 'byl by']]] },
  { id: 'eiie', title: 'ei × ie', tip: 'ei = „aj“, ie = „í“. Řiď se druhým písmenem: wIE (í), wEIn (aj).', pairs: [[['Wein', 'víno'], ['Wien', 'Vídeň']], [['Leid', 'utrpení'], ['Lied', 'píseň']], [['Beine', 'nohy'], ['Biene', 'včela']], [['bleiben', 'zůstat'], ['blieben', 'zůstali']]] },
  { id: 'ch', title: 'ch tvrdé × měkké', tip: 'Po a, o, u, au tvrdé „ch“ (Dach), po e, i, ä, ö, ü měkké (dich).', pairs: [[['Dach', 'střecha'], ['dich', 'tebe']], [['Buch', 'kniha'], ['Bücher', 'knihy']], [['Nacht', 'noc'], ['nicht', 'ne']], [['lachen', 'smát se'], ['lächeln', 'usmívat se']]] },
  { id: 'len', title: 'dlouhá × krátká samohláska', tip: 'Zdvojená souhláska = krátká samohláska. Samohláska + h nebo zdvojená samohláska = dlouhá.', pairs: [[['Staat', 'stát'], ['Stadt', 'město']], [['Miete', 'nájem'], ['Mitte', 'střed']], [['Ofen', 'trouba'], ['offen', 'otevřený']], [['Hüte', 'klobouky'], ['Hütte', 'chata']]] },
  { id: 'sz', title: 's × z', tip: 'z se čte „c“, s před samohláskou je znělé „z“.', pairs: [[['so', 'tak'], ['Zoo', 'zoo']], [['seit', 'od (času)'], ['Zeit', 'čas']], [['Saal', 'sál'], ['Zahl', 'číslo']]] },
  { id: 'eue', title: 'e × ö × ü', tip: 'Řekni „e“ a zakulať rty → ö. Řekni „i“ a zakulať rty → ü.', pairs: [[['lesen', 'číst'], ['lösen', 'řešit']], [['Kiste', 'bedna'], ['Küste', 'pobřeží']], [['spielen', 'hrát'], ['spülen', 'mýt (nádobí)']], [['Tier', 'zvíře'], ['Tür', 'dveře']]] }
];
