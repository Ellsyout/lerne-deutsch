// Kontrola dat: node tools/validate.js
// Načte datové soubory jako prohlížeč a hledá duplicity, chybné formáty a duplicitní možnosti.
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '..', 'js');
const files = ['data.js', 'data2.js', 'data3.js', 'data4.js', 'data5.js', 'data6.js', 'data7.js', 'data8.js', 'data9.js', 'data10.js', 'data11.js', 'data12.js', 'data13.js', 'data14.js', 'data15.js', 'data16.js', 'data17.js', 'data18.js'];
const ctx = {}; vm.createContext(ctx);
const src = files.map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n;\n') +
  '\n;Object.assign(globalThis, {TOPICS, SENTENCES, SLANG, INTERJ, DIALECTS, PRON, CULTURE, RESOURCES, VERB_FORMS, DIALOGS, TEXTS, ART, SOUND_PAIRS, ROLEPLAYS, PREP_Q, ADJ, ADJ_NOUNS, PRON_Q, EXAM_READ, EXAM_LISTEN, EXAM_WRITE, LEVEL_EXAMS, GRAMMAR_GUIDE});';
vm.runInContext(src, ctx);
const D = ctx;
let errors = 0, warns = 0;
const err = m => { errors++; console.log('CHYBA:', m); };
const warn = m => { warns++; console.log('pozor:', m); };
const dupOpts = (arr, where) => { const s = new Set(arr); if (s.size !== arr.length) err(`duplicitní možnosti ${where}: ${arr.join(' | ')}`); };

// slovíčka
const seen = new Map(); let words = 0; const ids = new Set();
for (const t of D.TOPICS) {
  if (ids.has(t.id)) err('duplicitní id tématu ' + t.id); ids.add(t.id);
  for (const w of t.words) {
    words++;
    const [de, cz, , , , pl] = w;
    if (!de || !cz) err(`prázdné slovo v ${t.id}: ${JSON.stringify(w)}`);
    if (/^(der|die|das) [A-ZÄÖÜ][^ ]*$/.test(de) && !t.phrases) {
      if (!pl) warn(`chybí množné číslo: ${t.id} :: ${de}`);
      if (/^die [A-ZÄÖÜ]/.test(pl || '')) err(`množné číslo se členem: ${de} → ${pl}`);
    }
    const key = de; if (['ihr', 'sein', 'sie', 'deutsch', 'Sie'].includes(de)) continue;
    if (seen.has(key)) err(`duplicitní slovo „${de}“ v ${seen.get(key)} a ${t.id}`); else seen.set(key, t.id);
  }
}
// slovesa
const vf = new Set(); for (const v of D.VERB_FORMS) { if (v.length !== 5) err('VERB_FORMS formát ' + v[0]); if (vf.has(v[0])) err('duplicitní sloveso ' + v[0]); vf.add(v[0]); }
// otázky typu [otázka, správně, špatně...]
const checkMC = (q, where) => { if (q.length < 3) err('krátká otázka ' + where); dupOpts(q.slice(1, 5), where + ' „' + q[0] + '“'); };
for (const d of D.DIALOGS) { d.questions.forEach(q => checkMC(q, 'dialog ' + d.id)); d.lines.forEach(l => l.length !== 3 && err('dialog řádek ' + d.id)); }
for (const t of D.TEXTS) { t.questions.forEach(q => checkMC(q, 'text ' + t.id)); t.paras.flat().forEach(s => s.length !== 2 && err('text věta ' + t.id)); }
const ex = D.LEVEL_EXAMS;
for (const lv of Object.keys(ex)) {
  const E = ex[lv];
  ['read', 'listen', 'write', 'gap', 'speak', 'checks'].forEach(k => { if (!E[k] || !E[k].length) err(`zkouška ${lv}: chybí ${k}`); });
  E.read.forEach(r => r.q.forEach(q => checkMC(q, 'zkouška ' + lv + ' čtení')));
  E.listen.forEach(r => r.q.forEach(q => checkMC(q, 'zkouška ' + lv + ' poslech')));
  E.gap.forEach(g => { if (!g[0].includes('___')) err('gap bez ___ ' + g[0]); dupOpts(g.slice(1, 5), 'gap ' + lv + ' „' + g[0] + '“'); });
  if (E.read.length < 2 || E.listen.length < 3) err('zkouška ' + lv + ': málo textů');
  if (E.gap.length < E.gaps) err('zkouška ' + lv + ': málo gap');
}
D.PREP_Q.forEach(q => { if (!q[0].includes('___')) err('PREP_Q bez ___'); dupOpts([q[1], ...q[2]], 'PREP_Q „' + q[0] + '“'); });
D.PRON_Q.forEach(q => { if (!q[0].includes('___')) err('PRON_Q bez ___'); dupOpts([q[1], ...q[2]], 'PRON_Q „' + q[0] + '“'); });
D.ADJ_NOUNS.forEach(n => { if (!['der', 'die', 'das'].includes(n[0])) err('ADJ_NOUNS rod ' + n[1]); n[4].forEach(k => !D.ADJ[k] && err('ADJ chybí ' + k)); });
// rozhovory: každý odkaz musí vést na existující uzel
for (const r of D.ROLEPLAYS) {
  for (const [k, n] of Object.entries(r.nodes)) {
    if (n.end) continue;
    if (!n.opts.some(o => o[2])) err(`rozhovor ${r.id}/${k}: žádná správná odpověď`);
    n.opts.forEach(o => { if (o[2] && !r.nodes[o[2]]) err(`rozhovor ${r.id}/${k}: neexistuje uzel ${o[2]}`); if (!o[2] && !o[3]) warn(`rozhovor ${r.id}/${k}: chybí vysvětlení`); });
    dupOpts(n.opts.map(o => o[0]), 'rozhovor ' + r.id);
  }
}
// gramatika
const gids = new Set();
for (const g of D.GRAMMAR_GUIDE) {
  if (gids.has(g.id)) err('duplicitní kapitola ' + g.id); gids.add(g.id);
  ['id', 'lv', 'icon', 'title', 'desc', 'html', 'ex', 'mistakes', 'quiz', 'drills'].forEach(k => g[k] === undefined && err(`kapitola ${g.id}: chybí ${k}`));
  if (/\{[^}]*\}/.test(g.html.replace(/<[^>]+>/g, ''))) err('kapitola ' + g.id + ': nepřevedené {}');
  g.quiz.forEach(q => { if (q.length !== 5 || !Array.isArray(q[2])) err('kvíz formát ' + g.id + ' ' + q[0]); else dupOpts([q[1], ...q[2]], 'kvíz ' + g.id + ' „' + q[0] + '“'); });
  if (g.quiz.length < 5) warn('kapitola ' + g.id + ': málo otázek v kvízu');
}
// odkazy na kapitoly v aplikaci
const appSrc = fs.readFileSync(path.join(dir, 'app.js'), 'utf8') + files.map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('');
for (const m of appSrc.matchAll(/#grammar\/([a-z0-9-]+)/g)) if (!gids.has(m[1])) err('odkaz na neexistující kapitolu ' + m[1]);
for (const m of appSrc.matchAll(/#topic\/([a-z0-9_]+)/g)) if (!ids.has(m[1])) err('odkaz na neexistující téma ' + m[1]);
// shrnutí
const lv = l => D.TOPICS.filter(t => (t.level || 'A1') === l).reduce((s, t) => s + t.words.length, 0);
console.log(`\nSlovíčka a fráze: ${words} (A1 ${lv('A1')}, A2 ${lv('A2')}, B1 ${lv('B1')}, B2 ${lv('B2')}) v ${D.TOPICS.length} tématech`);
console.log(`Věty: ${D.SENTENCES.length}, hovorově: ${D.SLANG.length}, slovesa: ${D.VERB_FORMS.length}, dialogy: ${D.DIALOGS.length}, rozhovory: ${D.ROLEPLAYS.length}, texty: ${D.TEXTS.length}`);
console.log(`Kapitoly gramatiky: ${D.GRAMMAR_GUIDE.length} (${['A1', 'A2', 'B1', 'B2'].map(l => l + ' ' + D.GRAMMAR_GUIDE.filter(g => g.lv === l).length).join(', ')}), závěrečné testy: ${Object.keys(ex).length}`);
console.log(`\n${errors} chyb, ${warns} upozornění`);
process.exit(errors ? 1 : 0);
