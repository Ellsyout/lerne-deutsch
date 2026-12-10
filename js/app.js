'use strict';
/* =========================================================
   Lerne Deutsch – logika aplikace
   ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const app = $('#app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const DAY = 864e5;
const dayStr = (d = new Date()) => d.toLocaleDateString('sv');

const FLAG = `<svg viewBox="0 0 22 15"><rect width="22" height="5" fill="#111"/><rect y="5" width="22" height="5" fill="#DD0000"/><rect y="10" width="22" height="5" fill="#FFCE00"/></svg>`;
$$('.flag-svg').forEach(el => el.innerHTML = FLAG);

const TROLL = `<svg viewBox="0 0 120 130" aria-label="Bruno">
  <ellipse cx="60" cy="74" rx="38" ry="40" fill="#b8733a"/>
  <path d="M24 46 Q4 60 10 104 Q22 112 30 96 Q30 70 36 54Z" fill="#7a4520"/>
  <path d="M96 46 Q116 60 110 104 Q98 112 90 96 Q90 70 84 54Z" fill="#7a4520"/>
  <circle cx="46" cy="64" r="10" fill="#fff"/><circle cx="74" cy="64" r="10" fill="#fff"/>
  <circle cx="48" cy="66" r="5" fill="#1a1420"/><circle cx="76" cy="66" r="5" fill="#1a1420"/>
  <circle cx="50" cy="64" r="1.8" fill="#fff"/><circle cx="78" cy="64" r="1.8" fill="#fff"/>
  <ellipse cx="60" cy="92" rx="20" ry="15" fill="#d9a066"/>
  <ellipse cx="60" cy="85" rx="8" ry="6" fill="#1a1420"/>
  <path d="M50 100 Q60 108 70 100" stroke="#1a1420" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M57 104 Q60 114 63 104Z" fill="#e8607a"/>
  <path d="M34 34 L86 34 L82 24 L38 24Z" fill="#2b5f2b"/><rect x="30" y="32" width="60" height="6" rx="3" fill="#1f4720"/>
  <path d="M84 26 q10 -14 4 -22" stroke="#d64045" stroke-width="3" fill="none"/>
  <circle cx="34" cy="84" r="6" fill="#f29a9a" opacity=".45"/><circle cx="86" cy="84" r="6" fill="#f29a9a" opacity=".45"/>
</svg>`;

/* ---------- Slovíčka ---------- */
const PHRASE_TOPICS = new Set();
TOPICS.forEach(t => { if (t.phrases) PHRASE_TOPICS.add(t.id); });
const ALL = [];
TOPICS.forEach(t => t.words.forEach((w, i) => ALL.push({
  id: t.id + ':' + i, topic: t.id, no: w[0], cz: w[1], pron: w[2] || '', spoken: w[3] || '', note: w[4] || '', plx: w[5] || ''
})));
const topicById = Object.fromEntries(TOPICS.map(t => [t.id, t]));
const isSentence = w => PHRASE_TOPICS.has(w.topic) || /[.?!…]$/.test(w.no);
/* množné číslo je v datech u každého podstatného jména (bez členu), „-“ = nemá množné číslo */
const isNoun = w => /^(der|die|das) [A-ZÄÖÜ]/.test(w.no);
ALL.forEach(w => { w.pl = w.plx && w.plx !== '-' && w.plx !== 'pl' && isNoun(w) ? 'die ' + w.plx : null; });

/* ---------- Stav (localStorage) ---------- */
const KEY = 'lerne-deutsch-v1';
const DEF = {
  xp: 0, streak: 0, lastDay: null, today: { date: null, xp: 0 }, goal: 30,
  words: {}, ach: [], best: { match: null, blitz: 0 }, flags: {},
  dialogs: {}, tests: {}, sel: 'all', cardDir: 'no', voice: '', rate: 0.9, autoSpeak: true,
  history: {}, reads: {}, custom: [], fav: [], roles: {}, exams: [], gram: {}, gramRead: {}
};
let S;
try { S = Object.assign(structuredClone(DEF), JSON.parse(localStorage.getItem(KEY) || '{}')); }
catch { S = structuredClone(DEF); }
const save = () => { S.updatedAt = Date.now(); localStorage.setItem(KEY, JSON.stringify(S)); if (window.cloudSave) window.cloudSave(); };

if (S.today.date && !S.history[S.today.date]) S.history[S.today.date] = S.today.xp;
const daysAgo = n => dayStr(new Date(Date.now() - n * DAY));
const sumDays = (from, to) => { let s = 0; for (let i = from; i < to; i++) s += S.history[daysAgo(i)] || 0; return s; };

/* ---------- Moje slovíčka a sešit chyb ---------- */
topicById.moje = { id: 'moje', icon: '⭐', name: 'Moje slovíčka', no: 'Meine Wörter', words: [] };
function rebuildCustom() {
  for (let i = ALL.length - 1; i >= 0; i--) if (ALL[i].topic === 'moje') ALL.splice(i, 1);
  (S.custom || []).forEach(c => {
    const w = { id: c.id, topic: 'moje', no: c.no, cz: c.cz, pron: c.pron || '', spoken: '', note: c.note || '' };
    w.pl = null; ALL.push(w);
  });
}
rebuildCustom();
const isFav = id => S.fav.includes(id);
const mineWords = () => ALL.filter(w => w.topic === 'moje' || isFav(w.id));
const mistakeWords = () => ALL.filter(w => { const s = S.words[w.id]; return s && s.bad > 0 && s.box < 3; })
  .sort((a, b) => S.words[b.id].bad - S.words[a.id].bad);

const INTERVALS = [0, 1, 2, 4, 8, 16]; // dny pro boxy 0–5
function markWord(id, ok) {
  const st = S.words[id] || { box: 0, due: 0, ok: 0, bad: 0 };
  if (ok) { st.box = Math.min(5, st.box + 1); st.ok++; }
  else { st.box = 1; st.bad++; }
  st.due = Date.now() + INTERVALS[st.box] * DAY - 3600e3;
  S.words[id] = st; save();
}
const boxOf = id => (S.words[id] ? S.words[id].box : 0);
const known = (min = 2) => Object.values(S.words).filter(w => w.box >= min).length;
const isDue = w => S.words[w.id] && S.words[w.id].due <= Date.now();
const dueWords = () => ALL.filter(isDue);
const topicProgress = t => {
  const ws = ALL.filter(w => w.topic === t.id);
  return Math.round(ws.reduce((s, w) => s + Math.min(boxOf(w.id), 3), 0) / (ws.length * 3) * 100);
};

function currentStreak() {
  if (!S.lastDay) return 0;
  const y = dayStr(new Date(Date.now() - DAY));
  return (S.lastDay === dayStr() || S.lastDay === y) ? S.streak : 0;
}

/* ---------- Úrovně a odznaky ---------- */
const LEVELS = [[0, 'Tourist', '🧳'], [100, 'Wanderer', '🎒'], [250, 'Brezelfan', '🥨'], [500, 'Stammgast', '☕'],
  [900, 'Gipfelstürmer', '⛰️'], [1400, 'Bücherwurm', '📚'], [2000, 'Wortakrobat', '🎪'], [3000, 'Dichterseele', '✒️'], [5000, 'Sprachprofi', '👑']];
function levelInfo(xp) {
  let i = 0; while (i < LEVELS.length - 1 && xp >= LEVELS[i + 1][0]) i++;
  const c = LEVELS[i], n = LEVELS[i + 1];
  return { i, name: c[1], icon: c[2], next: n ? n[0] : null, nextName: n ? n[1] : null, pct: n ? (xp - c[0]) / (n[0] - c[0]) * 100 : 100 };
}

const ACH = [
  { id: 'first', icon: '🌱', name: 'První krok', desc: 'Získej první XP', test: () => S.xp > 0 },
  { id: 'w10', icon: '📗', name: '10 slovíček', desc: 'Uč se 10 slov', test: () => known() >= 10 },
  { id: 'w50', icon: '📘', name: '50 slovíček', desc: 'Uč se 50 slov', test: () => known() >= 50 },
  { id: 'w150', icon: '📚', name: '150 slovíček', desc: 'Uč se 150 slov', test: () => known() >= 150 },
  { id: 'w300', icon: '🎓', name: 'Slovník v hlavě', desc: 'Uč se 300 slov', test: () => known() >= 300 },
  { id: 's3', icon: '🔥', name: 'Rozjetá', desc: '3 dny v řadě', test: () => currentStreak() >= 3 },
  { id: 's7', icon: '🌟', name: 'Týden v kuse', desc: '7 dní v řadě', test: () => currentStreak() >= 7 },
  { id: 's30', icon: '🏆', name: 'Měsíc němčiny', desc: '30 dní v řadě', test: () => currentStreak() >= 30 },
  { id: 'x500', icon: '💎', name: '500 XP', desc: 'Nasbírej 500 XP', test: () => S.xp >= 500 },
  { id: 'x2000', icon: '🎪', name: 'Wortakrobat', desc: 'Nasbírej 2000 XP', test: () => S.xp >= 2000 },
  { id: 'perfect', icon: '🎯', name: 'Bez chyby', desc: 'Kvíz 10/10', test: () => S.flags.perfect },
  { id: 'speed', icon: '⚡', name: 'Bleskurychlá', desc: 'Spojovačka pod 25 s', test: () => S.best.match && S.best.match < 25 },
  { id: 'blitz', icon: '🌩️', name: 'Bouřka', desc: 'Bleskovka: 15+ bodů', test: () => S.best.blitz >= 15 },
  { id: 'builder', icon: '🧱', name: 'Stavitelka vět', desc: 'Slož 10 vět', test: () => (S.flags.sentences || 0) >= 10 },
  { id: 'slang', icon: '😎', name: 'Mluvíš jako místní', desc: 'Otevři Hovorovou němčinu', test: () => S.flags.slang },
  { id: 'culture', icon: '🏰', name: 'Kulturní typ', desc: 'Navštiv Kulturu', test: () => S.flags.culture },
  { id: 'listen', icon: '👂', name: 'Dobré ucho', desc: 'Poslech 8/8', test: () => S.flags.listenPerfect },
  { id: 'cheese', icon: '🧀', name: 'Lepší než krysař', desc: 'Zachraň 5 sýrů před krysou', test: () => (S.flags.cheese || 0) >= 5 },
  { id: 'test1', icon: '📝', name: 'První zkouška', desc: 'Splň test prvního týdne', test: () => Object.values(S.tests).some(v => v >= 80) },
  { id: 'planA1', icon: '🥉', name: 'Úroveň A1', desc: 'Splň testy týdnů 1–12', test: () => PLAN.slice(0, 12).every((w, i) => weekPassed(i)) },
  { id: 'planA2', icon: '🥈', name: 'Úroveň A2', desc: 'Splň testy týdnů 13–24', test: () => PLAN.slice(12, 24).every((w, i) => weekPassed(i + 12)) },
  { id: 'planB1', icon: '🥇', name: 'Úroveň B1', desc: 'Splň testy týdnů 25–36', test: () => PLAN.slice(24, 36).every((w, i) => weekPassed(i + 24)) },
  { id: 'testAll', icon: '🎓', name: 'Připravená na Německo', desc: 'Splň všech 48 testů', test: () => PLAN.every((w, i) => weekPassed(i)) },
  { id: 'dialog5', icon: '🎭', name: 'Konverzační typ', desc: 'Dokonči 5 dialogů', test: () => Object.keys(S.dialogs).length >= 5 },
  { id: 'tf', icon: '⚖️', name: 'Detektor lží', desc: 'Pravda, nebo lež: 20+ bodů', test: () => (S.best.tf || 0) >= 20 },
  { id: 'read1', icon: '📖', name: 'Čtenářka', desc: 'Přečti první text', test: () => Object.keys(S.reads).length >= 1 },
  { id: 'read6', icon: '📚', name: 'Knihomolka', desc: 'Přečti 6 textů', test: () => Object.keys(S.reads).length >= 6 },
  { id: 'legends', icon: '🏰', name: 'Znalkyně pověstí', desc: 'Přečti všechny pověsti', test: () => TEXTS.filter(t => t.kind === 'legend').every(t => S.reads[t.id] != null) },
  { id: 'mine5', icon: '⭐', name: 'Vlastní slovník', desc: 'Přidej 5 vlastních slovíček', test: () => S.custom.length >= 5 },
  { id: 'fixed10', icon: '🩹', name: 'Poučená z chyb', desc: 'Oprav 10 slov ze sešitu chyb', test: () => Object.values(S.words).filter(w => w.bad > 0 && w.box >= 3).length >= 10 },
  { id: 'num', icon: '🔢', name: 'Počtářka', desc: 'Čísla a čas bez chyby', test: () => S.flags.numPerfect },
  { id: 'ear', icon: '🎧', name: 'Hudební sluch', desc: 'Těžké zvuky bez chyby', test: () => S.flags.soundPerfect },
  { id: 'week300', icon: '📈', name: 'Silný týden', desc: '300 XP za 7 dní', test: () => sumDays(0, 7) >= 300 },
  { id: 'goal7', icon: '🗓️', name: 'Splněný týden', desc: 'Denní cíl 7 dní po sobě', test: () => [0, 1, 2, 3, 4, 5, 6].every(i => (S.history[daysAgo(i)] || 0) >= S.goal) },
  { id: 'role3', icon: '💬', name: 'Upovídaná', desc: 'Dokonči 3 rozhovory', test: () => Object.keys(S.roles).length >= 3 },
  { id: 'transl20', icon: '✍️', name: 'Překladatelka', desc: 'Přelož správně 20 vět', test: () => (S.flags.transl || 0) >= 20 },
  { id: 'gram', icon: '📐', name: 'Gramatička', desc: 'Gramatické cvičení 10/10', test: () => S.flags.gramPerfect },
  { id: 'hf100', icon: '🎧', name: 'Ucho na cestách', desc: 'Poslech bez rukou: 100 slov', test: () => (S.flags.hf || 0) >= 100 },
  { id: 'exam', icon: '📝', name: 'Zkouška nanečisto', desc: 'Zkouška A2 na 60 % a víc', test: () => (S.exams || []).some(x => examLv(x) === 'A2' && x.p >= 60) },
  { id: 'exam80', icon: '🏅', name: 'Připravená na A2', desc: 'Zkouška A2 na 80 % a víc', test: () => (S.exams || []).some(x => examLv(x) === 'A2' && x.p >= 80) },
  { id: 'examA1', icon: '🌱', name: 'Úroveň A1', desc: 'Závěrečný test A1 na 80 % a víc', test: () => (S.exams || []).some(x => examLv(x) === 'A1' && x.p >= 80) },
  { id: 'examB1', icon: '🥈', name: 'Úroveň B1', desc: 'Závěrečný test B1 na 80 % a víc', test: () => (S.exams || []).some(x => examLv(x) === 'B1' && x.p >= 80) },
  { id: 'examB2', icon: '🥇', name: 'Úroveň B2', desc: 'Závěrečný test B2 na 80 % a víc', test: () => (S.exams || []).some(x => examLv(x) === 'B2' && x.p >= 80) },
  { id: 'gram10', icon: '🧠', name: 'Pochopená gramatika', desc: '10 kapitol gramatiky na 80 % a víc', test: () => gramDone() >= 10 },
  { id: 'gramAll', icon: '🎓', name: 'Profesorka gramatiky', desc: 'Všechny kapitoly gramatiky na 80 % a víc', test: () => gramDone() >= GRAMMAR_GUIDE.length }
];
function checkAch() {
  ACH.forEach(a => {
    if (!S.ach.includes(a.id) && a.test()) { S.ach.push(a.id); toast(`${a.icon} Odznak: ${a.name}!`, true); }
  });
  save();
}

function addXP(n, ev) {
  if (n <= 0) return;
  const before = levelInfo(S.xp).i;
  const td = dayStr();
  if (S.lastDay !== td) {
    S.streak = S.lastDay === dayStr(new Date(Date.now() - DAY)) ? S.streak + 1 : 1;
    S.lastDay = td;
  }
  if (S.today.date !== td) S.today = { date: td, xp: 0 };
  const hadGoal = S.today.xp >= S.goal;
  S.xp += n; S.today.xp += n;
  S.history[td] = (S.history[td] || 0) + n;
  for (const k in S.history) if (Date.now() - new Date(k) > 70 * DAY) delete S.history[k];
  if (!hadGoal && S.today.xp >= S.goal) { toast('🎉 Denní cíl splněn! Super gemacht!', true); confetti(); }
  const after = levelInfo(S.xp);
  if (after.i > before) { toast(`${after.icon} Nová úroveň: ${after.name}!`, true); confetti(); }
  if (ev && ev.target && ev.target.getBoundingClientRect) floatXP(n, ev.target);
  save(); updatePill(); checkAch();
}

/* ---------- UI pomocníci ---------- */
function toast(msg, gold) {
  const t = document.createElement('div');
  t.className = 'toast' + (gold ? ' gold' : ''); t.textContent = msg;
  $('#toasts').appendChild(t); setTimeout(() => t.remove(), 2800);
}
function confetti(n = 70) {
  const colors = ['#111', '#DD0000', '#FFCE00', '#fff', '#ff8a3d', '#31d39a'];
  for (let i = 0; i < n; i++) {
    const c = document.createElement('div'); c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw'; c.style.background = colors[i % colors.length];
    c.style.animationDuration = 2 + Math.random() * 2 + 's'; c.style.animationDelay = Math.random() * .5 + 's';
    document.body.appendChild(c); setTimeout(() => c.remove(), 5000);
  }
}
function floatXP(n, el) {
  const r = el.getBoundingClientRect();
  const f = document.createElement('div'); f.className = 'xp-float'; f.textContent = '+' + n + ' XP';
  f.style.left = r.left + 20 + 'px'; f.style.top = r.top + 'px';
  document.body.appendChild(f); setTimeout(() => f.remove(), 1000);
}
function updatePill() { const L = levelInfo(S.xp); $('#xpPill').textContent = `${L.icon} ${S.xp} XP · 🔥 ${currentStreak()}${window.cloud && window.cloud.user ? ' · ☁️' : ''}`; }
const dots = box => '<div class="dots" title="Úroveň znalosti">' + [1, 2, 3, 4, 5].map(i => `<i class="${box >= i ? 'on' : ''}"></i>`).join('') + '</div>';
const back = (href = '#practice', label = 'Zpět na cvičení') => `<a class="back" href="${href}">← ${label}</a>`;

/* ---------- Řeč (Web Speech API) ---------- */
let DE_VOICES = [];
function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  DE_VOICES = speechSynthesis.getVoices().filter(v => /^de\b/i.test(v.lang) || /german|deutsch/i.test(v.name));
  const vi = document.getElementById('vinfo'); if (vi) vi.textContent = voiceInfo();
}
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function pickVoice() {
  return DE_VOICES.find(v => v.name === S.voice) || DE_VOICES.find(v => /natural|online/i.test(v.name)) || DE_VOICES[0];
}
function voiceInfo() {
  if (!('speechSynthesis' in window)) return '🔇 Tento prohlížeč neumí přehrávat řeč – zkus Chrome nebo Samsung Internet.';
  const all = speechSynthesis.getVoices();
  if (!all.length) return '🔍 Prohlížeč zatím nenabídl žádné hlasy. Zkus ▶️ Test – na mobilu může mluvit i bez hlasu v seznamu.';
  return `🔍 Prohlížeč nabízí ${all.length} hlasů, z toho německých: ${DE_VOICES.length}.`;
}
const ttsClean = text => String(text).replace(/…|\.\.\./g, '').replace(/\s*\/\s*/g, ', ').replace(/[()«»„“]/g, '').replace(/(\w)'(\s|$)/g, '$1$2').replace(/'/g, '');
let warnedVoice = false;
function speak(text, rate) {
  if (!('speechSynthesis' in window)) { toast('Tvůj prohlížeč neumí přehrávat řeč 😢'); return; }
  const clean = ttsClean(text);
  const u = new SpeechSynthesisUtterance(clean);
  u.lang = 'de-DE'; u.rate = rate || S.rate;
  const v = pickVoice(); if (v) u.voice = v;
  else if (!warnedVoice) { warnedVoice = true; toast('Nemáš nainstalovaný německý hlas – návod najdeš v Profilu.'); }
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
document.addEventListener('click', e => {
  const fv = e.target.closest('[data-fav]');
  if (fv) {
    e.stopPropagation(); const id = fv.dataset.fav;
    S.fav = isFav(id) ? S.fav.filter(x => x !== id) : [...S.fav, id]; save();
    fv.classList.toggle('on', isFav(id)); fv.textContent = isFav(id) ? '★' : '☆';
    toast(isFav(id) ? '⭐ Přidáno do Mých slovíček' : 'Odebráno z Mých slovíček'); return;
  }
  const dl = e.target.closest('[data-del]');
  if (dl) {
    e.stopPropagation(); const c = S.custom.find(x => x.id === dl.dataset.del);
    if (c && confirm(`Smazat „${c.no}“ z Mých slovíček?`)) { S.custom = S.custom.filter(x => x !== c); delete S.words[c.id]; rebuildCustom(); save(); router(); }
    return;
  }
  const el = e.target.closest('[data-say]');
  if (el) { e.stopPropagation(); speak(el.dataset.say, el.dataset.rate ? +el.dataset.rate : undefined); return; }
  const s = e.target.closest('.say');
  if (s) speak(s.textContent);
});

/* ---------- Výběr slov pro cvičení ---------- */
function getPool(sel = S.sel) {
  if (sel === 'all') return ALL;
  if (sel === 'mine') { const p = mineWords(); return p.length ? p : ALL; }
  if (sel === 'mistakes') { const p = mistakeWords(); return p.length ? p : ALL; }
  if (sel === 'words') return ALL.filter(w => !isSentence(w));
  if (sel === 'learned') { const p = ALL.filter(w => S.words[w.id]); return p.length >= 8 ? p : ALL; }
  const p = ALL.filter(w => w.topic === sel);
  return p.length >= 4 ? p : ALL;
}
function distractors(w, field, n = 3) {
  const same = shuffle(ALL.filter(x => x.topic === w.topic && x[field] !== w[field]));
  const other = shuffle(ALL.filter(x => x.topic !== w.topic && x[field] !== w[field] && isSentence(x) === isSentence(w)));
  const out = [];
  for (const x of [...same, ...other]) { if (!out.includes(x[field])) out.push(x[field]); if (out.length >= n) break; }
  return out;
}
function selectHTML() {
  return `<select id="sel">
    <option value="all">🌍 Všechna slovíčka a fráze</option>
    <option value="words">🔤 Jen slovíčka (bez vět)</option>
    <option value="learned">🔁 Už procvičovaná</option>
    <option value="mine">⭐ Moje slovíčka (${mineWords().length})</option>
    <option value="mistakes">❌ Sešit chyb (${mistakeWords().length})</option>
    <optgroup label="Témata">${TOPICS.map(t => `<option value="${t.id}">${t.icon} ${esc(t.name)}</option>`).join('')}</optgroup>
  </select>`;
}

/* ---------- Normalizace odpovědí ---------- */
function norm(s) {
  return s.toLowerCase().replace(/[.,!?;:„“"'…()]/g, '')
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/\s+/g, ' ').trim();
}
/* „Madchen“ místo „Mädchen“: přehlásky bez teček uznám jako malý překlep */
const noUml = s => s.replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u');
const stripArt = s => s.replace(/^(der|die|das|ein|eine)\s+/, '');
const stripArtRaw = s => s.replace(/^(der|die|das)\s+/i, '');
function lev(a, b) {
  const m = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return m[a.length][b.length];
}
function checkTyped(input, w) {
  const inp = stripArt(norm(input));
  if (!inp) return 'bad';
  const vs = [...w.no.split('/'), ...(w.spoken ? w.spoken.split('/') : [])].map(v => stripArt(norm(v))).filter(Boolean);
  if (vs.includes(inp)) return 'ok';
  if (vs.some(v => noUml(v) === noUml(inp))) return 'close';
  if (vs.some(v => v.length > 3 && lev(v, inp) <= (v.length > 9 ? 2 : 1))) return 'close';
  return 'bad';
}

/* ---------- Router ---------- */
let timers = [];
const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
const every = (fn, ms) => { const t = setInterval(fn, ms); timers.push(t); return t; };
let keyHandler = null;
function clearAll() { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = []; keyHandler = null; }
document.addEventListener('keydown', e => { if (keyHandler && !e.target.matches('input, select')) keyHandler(e); });

const routes = {
  home: renderHome, topics: renderTopics, topic: renderTopic, practice: renderPractice,
  flash: renderFlash, quiz: renderQuiz, write: renderWrite, listen: renderListen, match: renderMatch,
  build: renderBuild, spoken: renderSpokenQuiz, blitz: renderBlitz,
  gap: renderGap, order: renderOrder, gender: renderGender, tf: renderTF, dict: t => renderWrite(t, 'dict'), krysar: renderTroll, verbs: renderVerbs, def: renderDef, plural: renderPlural, test: renderTest,
  slovnik: renderLexicon, dialogs: renderDialogs, dialog: renderDialog,
  plan: renderPlan, slang: renderSlang, grammar: renderGrammar, pron: renderPron, culture: renderCulture, profile: renderProfile,
  cteni: renderReading, text: renderText, moje: renderMine, chyby: renderMistakes, tall: renderNumbers, lyder: renderSounds,
  poslech: renderHandsfree, rozhovory: renderRoleplays, rozhovor: renderRoleplay, preklad: renderTranslate, gram: renderGram, zkouska: renderExam
};
const GAME_ROUTES = ['flash', 'quiz', 'write', 'listen', 'match', 'build', 'spoken', 'blitz', 'gap', 'order', 'gender', 'tf', 'dict', 'krysar', 'verbs', 'def', 'plural', 'tall', 'lyder', 'moje', 'chyby', 'poslech', 'preklad', 'gram', 'zkouska'];
function currentRoute() { const r = (location.hash.slice(1) || 'home').split('/')[0]; return routes[r] ? r : 'home'; }
function router() {
  clearAll();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const [, ...args] = (location.hash.slice(1) || 'home').split('/');
  const route = currentRoute();
  routes[route](...args.map(decodeURIComponent));
  const navR = GAME_ROUTES.includes(route) ? 'practice' : route === 'topic' ? 'topics' : route === 'dialog' ? 'dialogs' : route === 'text' ? 'cteni' : ['rozhovory', 'rozhovor'].includes(route) ? 'dialogs' : route === 'test' ? 'plan' : route;
  $$('#nav a').forEach(a => a.classList.toggle('active', a.dataset.r === navR));
  app.style.animation = 'none'; void app.offsetWidth; app.style.animation = '';
  scrollTo(0, 0);
}
addEventListener('hashchange', router);

/* =========================================================
   STRÁNKY
   ========================================================= */
const GREETINGS = [
  'Hallo! Ich bin Bruno. Bereit für ein bisschen Deutsch?',
  'Na, alles klar? Dneska se naučíme něco nového!',
  'Guten Tag! Každý den kousek – a za chvíli mluvíš!',
  'Servus! Klikni na mě a něco ti řeknu německy.',
  'Übung macht den Meister! Jdeme na to?',
  'Grüezi! Dneska zkus Bleskovku! ⚡'
];
const TROLL_SAYS = ['Hallo! Ich heiße Bruno.', 'Viel Glück!', 'Du bist super!', 'Wie gemütlich!', 'Tschüss!', 'Danke für heute!', 'Wau wau!'];

function wordOfDay() {
  const pool = ALL.filter(w => !isSentence(w));
  const d = dayStr(); let h = 0; for (const c of d) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return pool[h % pool.length];
}

function renderHome() {
  const L = levelInfo(S.xp), due = dueWords().length, wod = wordOfDay();
  const todayXp = S.today.date === dayStr() ? S.today.xp : 0;
  const goalPct = Math.min(100, Math.round(todayXp / S.goal * 100));
  const wk = currentWeek();
  const next = topicById[PLAN[wk][1].find(id => topicProgress(topicById[id]) < 60) || PLAN[wk][1][0]];
  app.innerHTML = `
  <section class="hero card">
    <div class="mascot" id="mascot" title="Klikni na mě! Jsem Bruno.">${TROLL}</div>
    <div>
      <div class="bubble">${esc(GREETINGS[Math.random() * GREETINGS.length | 0])}</div>
      <h1>Lerne Deutsch!</h1>
      <p class="muted">Němčina od úplného začátku: spisovná <b>Hochdeutsch</b>, pády bez strachu i to, jak se <b>opravdu mluví</b> v Německu, Rakousku a Švýcarsku.
      Slovíčka, výslovnost, hry a kousek německé duše.</p>
    </div>
  </section>

  <section class="stats-row">
    <div class="card stat"><div class="big">${L.icon}</div><b>${L.name}</b>
      <div class="bar"><i style="width:${L.pct}%"></i></div>
      <small>${S.xp} XP${L.next ? ` · další: ${L.nextName} (${L.next})` : ' · maximum!'}</small></div>
    <div class="card stat"><div class="big">🔥 ${currentStreak()}</div><b>dní v řadě</b><br><small>Uč se každý den a oheň neuhasne.</small></div>
    <div class="card stat"><div class="ring" style="--p:${goalPct}"><b>${todayXp}/${S.goal}</b></div><b>Denní cíl</b><br><small>${goalPct >= 100 ? 'Splněno! 🎉' : 'XP dnes'}</small></div>
    <div class="card stat"><div class="big">📖 ${known()}</div><b>naučených slov</b><br><small>z ${ALL.length} slovíček a frází</small></div>
  </section>

  <section class="grid2">
    <div class="card wod">
      <small>✨ SLOVO DNE</small>
      <div class="row" style="margin:6px 0"><button class="play" data-say="${esc(wod.no)}">🔊</button><span class="no">${esc(wod.no)}</span></div>
      <div><b>${esc(wod.cz)}</b></div>
      <div class="meta">${wod.pron ? `<span class="pron">🗣️ [${esc(wod.pron)}]</span>` : ''}${wod.spoken ? `<span class="spoken" data-say="${esc(wod.spoken)}">💬 hovorově: <b>${esc(wod.spoken)}</b></span>` : ''}</div>
      ${wod.note ? `<div class="note">💡 ${esc(wod.note)}</div>` : ''}
    </div>
    <div class="card actions">
      <a class="btn primary" href="#topic/${next.id}">▶️ Pokračovat: ${next.icon} ${esc(next.name)}</a>
      <a class="btn" href="#plan">🗓️ Plán A1–B2 – teď týden ${wk + 1}: ${esc(PLAN[wk][0])}</a>
      <a class="btn aur" href="#flash">🃏 Opakování kartiček ${due ? `(${due} čeká)` : ''}</a>
      <a class="btn" href="#blitz">⚡ Bleskovka – 60 sekund</a>
      ${window.cloud && window.cloud.configured && !window.cloud.user ? '<a class="btn aur" href="#profile">☁️ Přihlas se – postup se zálohuje</a>' : ''}
      <a class="btn" href="#dialogs">🎭 Dialogy – poslechni si celý rozhovor</a>
      <a class="btn" href="#cteni">📖 Čtení – pověsti a texty ze života</a>
      <a class="btn" href="#grammar">📐 Gramatika – pády, členy, slovosled</a>
      <a class="btn" href="#rozhovory">💬 Rozhovory – mluvíš ty</a>
      <a class="btn" href="#poslech">🎧 Poslech bez rukou – do sluchátek</a>
      <a class="btn" href="#zkouska">🎓 Závěrečné testy A1–B2</a>
      ${mistakeWords().length ? `<a class="btn" href="#chyby">❌ Sešit chyb (${mistakeWords().length} k opravě)</a>` : ''}
      <a class="btn" href="#slang">💬 Jak se mluví doopravdy (DE · AT · CH)</a>
    </div>
  </section>

  ${S.xp === 0 ? `<section class="card info" style="margin-top:14px">
    <h3>👋 Neumíš ani slovo? Perfektní start!</h3>
    <ol>
      <li>Projdi <a href="#pron">Výslovnost</a> – 5 minut a budeš vědět, jak se čte ä, ö, ü, ei, ie a ch.</li>
      <li>Otevři lekci <a href="#topic/hallo">Pozdravy</a> a klikej na 🔊.</li>
      <li>Přečti si první kapitolu <a href="#grammar/clen">gramatiky</a>: der, die, das.</li>
      <li>Zahraj si <a href="#practice">cvičení</a> – kartičky si samy pamatují, co umíš.</li>
    </ol></section>` : ''}`;
  $('#mascot').onclick = () => { const s = TROLL_SAYS[Math.random() * TROLL_SAYS.length | 0]; $('.bubble').textContent = s; speak(s); };
}

function renderTopics() {
  const card = t => {
    const p = topicProgress(t);
    return `<a class="card topic-card" href="#topic/${t.id}">
      <div class="emoji">${t.icon}</div><h3>${esc(t.name)}</h3><div class="no-name">${esc(t.no)}</div>
      <div class="bar"><i style="width:${p}%"></i></div><small>${t.words.length} položek · ${p} %</small></a>`;
  };
  app.innerHTML = `
    <div class="page-head"><div class="emoji">📚</div><div><h1>Lekce</h1><p class="muted">Klikni na téma, poslechni si slovíčka a pak je procvič.</p></div></div>
    ${TOPIC_LEVELS.map(([lv, title, desc]) => {
      const ts = TOPICS.filter(t => (t.level || 'A1') === lv);
      const words = ts.filter(t => !PHRASE_TOPICS.has(t.id)), phr = ts.filter(t => PHRASE_TOPICS.has(t.id));
      const ex = [lv];
      return `<h2 class="level-title"><span class="lvl">${lv}</span> ${title}</h2><p class="muted">${desc}</p>
        <div class="row">${ex.map(l => `<a class="btn small" href="#zkouska/${l}">🎓 Závěrečný test ${l}</a>`).join('')}</div>
        <h3 class="section-title">Slovíčka</h3><div class="grid">${words.map(card).join('')}</div>
        ${phr.length ? `<h3 class="section-title">Fráze do situací</h3><div class="grid">${phr.map(card).join('')}</div>` : ''}`;
    }).join('')}`;
}
const TOPIC_LEVELS = [
  ['A1', 'Základy', 'Každodenní slovíčka a fráze pro začátek (týdny 1–12).'],
  ['A2', 'Běžný život', 'Domácnost, obchody, pošta, banka, škola, cestování, lékař a práce (týdny 13–24).'],
  ['B1', 'Mírně pokročilí', 'Práce, úřady, bydlení, finance, média, názory (týdny 25–36).'],
  ['B2', 'Pokročilí', 'Společnost, ekonomika, věda, idiomy a odborný styl (týdny 37–48).']
];

function wordRow(w, showTopic) {
  const box = boxOf(w.id);
  const t = topicById[w.topic];
  return `<div class="card word ${box >= 3 ? 'known' : ''}">
    <button class="play" data-say="${esc(w.no)}" title="Přehrát">🔊</button>
    <div class="wtxt">
      <div class="no">${esc(w.no)} ${w.topic === 'moje' ? `<button class="fav" data-del="${w.id}" title="Smazat">✕</button>` : `<button class="fav ${isFav(w.id) ? 'on' : ''}" data-fav="${w.id}" title="Moje slovíčka">${isFav(w.id) ? '★' : '☆'}</button>`}</div><div class="cz">${esc(w.cz)}</div>
      <div class="meta">${w.pron ? `<span class="pron" title="Přibližná výslovnost">🗣️ [${esc(w.pron)}]</span>` : ''}
      ${w.spoken ? `<span class="spoken" data-say="${esc(w.spoken)}" title="Přehrát hovorovou verzi">💬 hovorově: <b>${esc(w.spoken)}</b></span>` : ''}
      ${w.pl ? `<span class="pl" data-say="${esc(w.pl)}" title="Množné číslo">📚 mn. č.: <b>${esc(w.pl)}</b></span>` : ''}
      ${showTopic ? `<a class="tag" href="${t.id === 'moje' ? '#moje' : '#topic/' + t.id}">${t.icon} ${esc(t.name)}</a>` : ''}
      <span class="spoken" style="background:rgba(255,255,255,.08);color:var(--muted)" data-say="${esc(w.no)}" data-rate="0.55">🐢 pomalu</span></div>
      ${w.note ? `<div class="note">💡 ${esc(w.note)}</div>` : ''}
    </div>${dots(box)}</div>`;
}

function renderTopic(id) {
  const t = topicById[id]; if (!t) return renderTopics();
  const ws = ALL.filter(w => w.topic === id);
  if (!S.flags['seen_' + id]) { S.flags['seen_' + id] = true; addXP(5); }
  app.innerHTML = `${back('#topics', 'Všechna témata')}
    <div class="page-head"><div class="emoji">${t.icon}</div><div><h1>${esc(t.name)}</h1><p class="muted"><i>${esc(t.no)}</i> · ${ws.length} položek · ${topicProgress(t)} % zvládnuto</p></div></div>
    <div class="row" style="margin-bottom:16px">
      <a class="btn primary" href="#flash/${id}">🃏 Kartičky</a>
      <a class="btn" href="#quiz/${id}">🎯 Kvíz</a>
      <a class="btn" href="#write/${id}">✍️ Psaní</a>
      <a class="btn" href="#listen/${id}">👂 Poslech</a>
      <a class="btn" href="#match/${id}">🧩 Spojovačka</a>
      <a class="btn" href="#dict/${id}">🎧 Diktát</a>
      <a class="btn" href="#gender/${id}">🏷️ der/die/das</a>
      <a class="btn" href="#def/${id}">🎯 Pády</a>
      ${ws.some(w => w.pl) ? `<a class="btn" href="#plural/${id}">📚 Množné č.</a>` : ''}
    </div>
    <p class="muted">💬 <span style="color:#ffe39a">Žluté štítky</span> ukazují, jak se to řekne v běžné řeči. 📚 Fialové štítky jsou množné číslo. 🗣️ Výslovnost je přibližná, psaná česky – vždycky si to i poslechni. Podstatná jména se v němčině píšou s velkým písmenem.</p>
    <div class="word-list">${ws.map(wordRow).join('')}</div>`;
}

/* ---------- Přehled cvičení ---------- */
const EXERCISES = [
  ['flash', '🃏', 'Kartičky', 'Chytré opakování – aplikace si pamatuje, co umíš.'],
  ['quiz', '🎯', 'Kvíz', '10 otázek, 4 možnosti. Zvládneš to bez chyby?'],
  ['write', '✍️', 'Psaní', 'Napiš německy. Na ä, ö, ü, ß máš tlačítka.'],
  ['listen', '👂', 'Poslech', 'Poslechni si a vyber, co to znamená.'],
  ['match', '🧩', 'Spojovačka', 'Spoj dvojice na čas. Překonej svůj rekord!'],
  ['build', '🧱', 'Skládání vět', 'Poskládej německou větu ze slov.'],
  ['spoken', '😎', 'Spisovně × hovorově', 'Poznáš, co Němec říká, když mluví po svém?'],
  ['blitz', '⚡', 'Bleskovka', '60 sekund, co nejvíc správně. Kombo násobí XP!'],
  ['gap', '🕳️', 'Doplň větu', 'Které slovo ve větě chybí?'],
  ['order', '🔀', 'Slovosled', 'Která věta je správně? Sloveso na 2. místě, ve vedlejší větě na konci.'],
  ['gender', '🏷️', 'Člen der / die / das', 'Hádej rod podstatných jmen. Pozor, často je jiný než v češtině!'],
  ['tf', '⚖️', 'Pravda, nebo lež?', '45 sekund – sedí překlad, nebo ne?'],
  ['dict', '🎧', 'Diktát', 'Poslechni si slovo a napiš ho.'],
  ['krysar', '🐀', 'Krysař', 'Šibenice podle pověsti z Hamelnu. Zachraň sýr před krysou!'],
  ['verbs', '🔁', 'Slovesné tvary', 'gehen – ging – ist gegangen. Procvič nepravidelná slovesa.'],
  ['def', '🎯', 'Člen v pádech', 'der → den → dem → des. Mit dem Auto, für den Mann…'],
  ['plural', '📚', 'Množné číslo', 'der Tisch – die Tische, das Haus – die Häuser…']
];
const EXTRA = [
  ['chyby', '❌', 'Sešit chyb', 'Slova, ve kterých chybuješ, dokud je neopravíš.'],
  ['moje', '⭐', 'Moje slovíčka', 'Přidej vlastní slova a procvičuj oblíbená.'],
  ['tall', '🔢', 'Čísla a čas', 'Ceny, hodiny a data: poslouchej a vyber.'],
  ['lyder', '👂', 'Těžké zvuky', 'schon, nebo schön? Trénuj ucho na podobná slova.'],
  ['poslech', '🎧', 'Poslech bez rukou', 'Do sluchátek cestou: slovo, pauza, překlad.'],
  ['rozhovory', '💬', 'Rozhovory', 'Mluvíš ty: vyber odpověď a rozhovor pokračuje.'],
  ['preklad', '✍️', 'Překlad vět', 'Přelož celou větu do němčiny.'],
  ['gram', '📐', 'Gramatika', 'Předložky s pády, koncovky přídavných jmen, zájmena.'],
  ['zkouska', '🎓', 'Závěrečné testy A1–B2', 'Čtení, poslech, gramatika, psaní a mluvení jako u zkoušky Goethe-Zertifikat.']
];
function renderPractice() {
  const nm = mistakeWords().length;
  app.innerHTML = `
    <div class="page-head"><div class="emoji">🎮</div><div><h1>Cvičení</h1><p class="muted">Vyber, co chceš procvičovat, a pusť se do hry.</p></div></div>
    <h3 class="section-title" style="margin-top:0">Trénink na míru</h3>
    <div class="grid">${EXTRA.map(e => `<a class="card ex-card" href="#${e[0]}"><div class="emoji">${e[1]}</div><h3>${e[2]}${e[0] === 'chyby' && nm ? ` (${nm})` : ''}</h3><small>${e[3]}</small></a>`).join('')}</div>
    <h3 class="section-title">Hry se slovíčky</h3>
    <div class="card row" style="margin-bottom:16px"><b>Procvičovat:</b> ${selectHTML()}</div>
    <div class="grid">${EXERCISES.map(e => `<a class="card ex-card" href="#${e[0]}"><div class="emoji">${e[1]}</div><h3>${e[2]}</h3><small>${e[3]}</small></a>`).join('')}</div>`;
  const sel = $('#sel'); sel.value = S.sel;
  sel.onchange = () => { S.sel = sel.value; save(); };
}

/* ---------- Výsledková obrazovka ---------- */
function showResult({ score, total, xp, again, extra = '' }) {
  const pct = total ? score / total : 1;
  const msg = pct === 1 ? 'Perfekt! Du bist spitze! 🤩' : pct >= .7 ? 'Gut gemacht! 💪' : pct >= .4 ? 'Nicht schlecht! Jde ti to.' : 'Übung macht den Meister – cvičení dělá mistra!';
  if (pct >= .8) confetti();
  app.innerHTML = `<div class="game"><div class="card result">
    <div class="mascot" style="width:110px;margin:0 auto">${TROLL}</div>
    <div class="score">${score}${total ? ' / ' + total : ''}</div>
    <h2>${msg}</h2>${extra}
    <p class="muted">Získáno <b style="color:var(--gold)">+${xp} XP</b></p>
    <div class="row" style="justify-content:center"><a class="btn primary" href="${again}" id="again">🔁 Znovu</a><a class="btn" href="#practice">🎮 Jiné cvičení</a></div>
  </div></div>`;
  $('#again').onclick = e => { e.preventDefault(); if (location.hash === again) router(); else location.hash = again; };
}

/* ---------- Kartičky ---------- */
function renderFlash(topic) {
  const pool = getPool(topic || S.sel);
  const rev = shuffle(pool.filter(isDue)).slice(0, 20);
  const fresh = pool.filter(w => !S.words[w.id]).slice(0, 10);
  let queue = [...rev, ...fresh];
  let practiceMode = false;
  if (!queue.length) { queue = sample(pool, 10); practiceMode = true; }
  const total = queue.length; let done = 0, xp = 0, flipped = false;
  const retry = new Set();
  const again = '#flash' + (topic ? '/' + topic : '');

  app.innerHTML = `<div class="game">${back()}
    <div class="game-top"><div class="progress"><div class="bar"><i id="pb" style="width:0"></i></div><small id="cnt"></small></div>
    <button class="btn small" id="dir"></button></div>
    ${practiceMode ? '<p class="muted center">Všechno máš zopakované 🎉 – tady je pár náhodných kartiček navíc.</p>' : ''}
    <div class="flip" id="flip"><div class="flip-inner"><div class="face front" id="front"></div><div class="face back" id="backf"></div></div></div>
    <div class="row" style="justify-content:center" id="btns"></div>
    <p class="center muted"><small>Mezerník = otočit · 1 = nevím · 2 = vím</small></p></div>`;

  const dirLabel = () => { $('#dir').textContent = '🔄 ' + (S.cardDir === 'no' ? 'DE → CZ' : 'CZ → DE'); };
  dirLabel();
  $('#dir').onclick = () => { S.cardDir = S.cardDir === 'no' ? 'cz' : 'no'; save(); dirLabel(); show(); };
  const flipEl = $('#flip');
  function show() {
    if (!queue.length) {
      return showResult({ score: done, total: 0, xp, again, extra: `<p>Prošla jsi ${total} kartiček. Ty, které neumíš, ti připomenu brzy znovu.</p>` });
    }
    const w = queue[0]; flipped = false; flipEl.classList.remove('flipped');
    const noSide = `<button class="play big" data-say="${esc(w.no)}">🔊</button><div class="big">${esc(w.no)}</div>${w.pron ? `<div class="pron">[${esc(w.pron)}]</div>` : ''}`;
    const czSide = `<div class="big">${esc(w.cz)}</div>`;
    const extra = `${w.spoken ? `<div class="spoken" data-say="${esc(w.spoken)}">💬 hovorově: <b>${esc(w.spoken)}</b></div>` : ''}${w.pl ? `<div class="pl">📚 ${esc(w.pl)}</div>` : ''}${w.note ? `<div class="note">💡 ${esc(w.note)}</div>` : ''}`;
    if (S.cardDir === 'no') {
      $('#front').innerHTML = noSide + '<div class="hint">Klikni pro otočení</div>';
      $('#backf').innerHTML = czSide + `<div>${esc(w.no)}</div>` + extra;
      if (S.autoSpeak) later(() => speak(w.no), 250);
    } else {
      $('#front').innerHTML = czSide + '<div class="hint">Vybav si to německy… a otoč</div>';
      $('#backf').innerHTML = noSide + extra;
    }
    $('#btns').innerHTML = `<button class="btn primary" id="flipBtn">👀 Otočit</button>`;
    $('#flipBtn').onclick = flip;
    $('#pb').style.width = (done / total * 100) + '%';
    $('#cnt').textContent = `${done} / ${total}`;
  }
  function flip() {
    if (flipped || !queue.length) return; flipped = true; flipEl.classList.add('flipped');
    const w = queue[0];
    if (S.cardDir === 'cz' && S.autoSpeak) speak(w.no);
    $('#btns').innerHTML = `<button class="btn" id="no">😬 Nevím</button><button class="btn aur" id="yes">😊 Vím!</button>`;
    $('#no').onclick = () => answer(false); $('#yes').onclick = e => answer(true, e);
  }
  function answer(ok, e) {
    const w = queue.shift();
    if (!practiceMode || ok) markWord(w.id, ok && !retry.has(w.id));
    if (ok) { done++; const g = retry.has(w.id) ? 2 : 5; xp += g; addXP(g, e); }
    else { retry.add(w.id); queue.splice(Math.min(queue.length, 3), 0, w); }
    show();
  }
  flipEl.onclick = e => { if (!e.target.closest('[data-say]')) flip(); };
  keyHandler = e => {
    if (e.code === 'Space') { e.preventDefault(); flip(); }
    else if (flipped && e.key === '1') answer(false);
    else if (flipped && e.key === '2') answer(true);
  };
  show();
}

/* ---------- Obecná hra s výběrem z možností ---------- */
function mcGame({ title, questions, again, xpPer = 10, onEnd, extra, backTo }) {
  let i = 0, score = 0, xp = 0, combo = 0, readyAt = 0;
  app.innerHTML = `<div class="game">${backTo ? back(...backTo) : back()}
    <div class="game-top"><div class="progress"><div class="bar"><i id="pb"></i></div><small id="cnt"></small></div><div class="combo" id="combo"></div></div>
    <div class="card prompt" id="prompt"></div>
    <div class="options" id="opts"></div>
    <div class="feedback" id="fb"></div></div>`;
  function show() {
    if (i >= questions.length) {
      if (onEnd) onEnd(score, questions.length);
      return showResult({ score, total: questions.length, xp, again, extra: extra ? extra(score, questions.length) : '' });
    }
    const q = questions[i];
    $('#pb').style.width = (i / questions.length * 100) + '%';
    $('#cnt').textContent = `${title} · ${i + 1} / ${questions.length}`;
    $('#prompt').innerHTML = q.prompt;
    $('#fb').textContent = ''; $('#fb').className = 'feedback';
    const opts = q.fixed ? q.options : shuffle([q.answer, ...q.wrong]);
    $('#opts').innerHTML = opts.map((o, k) => `<button class="opt" data-o="${esc(o)}">${k + 1}. ${esc(o)}</button>`).join('');
    $$('.opt').forEach(b => b.onclick = e => pick(b, e));
    if (document.activeElement) document.activeElement.blur();
    readyAt = Date.now() + 450; /* ochrana proti dvojitému ťuknutí: nechtěný klik na další otázku */
    if (q.onShow) q.onShow();
  }
  function pick(b, e) {
    if (Date.now() < readyAt || b.disabled) return;
    const q = questions[i]; const ok = b.dataset.o === q.answer || (q.alsoOk || []).includes(b.dataset.o);
    /* když vybere tvar, který je taky správně (např. „en“ u ženského rodu), zelená je jen její volba, hlavní tvar dostane „taky správně“ */
    $$('.opt').forEach(x => { x.disabled = true; if (x.dataset.o === q.answer) x.classList.add(ok && x !== b ? 'also' : 'correct'); });
    b.classList.add('picked'); if (ok) b.classList.add('correct');
    const explain = q.explain ? `<br><small>${q.explain}</small>` : '';
    if (ok) {
      combo++; score++; const g = xpPer + (combo >= 3 ? 5 : 0); xp += g; addXP(g, e);
      $('#fb').className = 'feedback ok'; $('#fb').innerHTML = ['Richtig! ✅', 'Super! 🌟', 'Toll! 🎉', 'Gut! 👍'][Math.random() * 4 | 0] + explain;
    } else {
      combo = 0; b.classList.add('wrong');
      $('#fb').className = 'feedback bad'; $('#fb').innerHTML = `Tvoje odpověď <b>${esc(b.dataset.o)}</b> není správně. Správně je: <b>${esc(q.answer)}</b>` + explain;
    }
    $('#combo').textContent = combo >= 2 ? `🔥 x${combo}` : '';
    if (q.wordId) markWord(q.wordId, ok);
    if (q.sayAfter && S.autoSpeak) speak(q.sayAfter);
    i++; later(show, ok ? 1000 : 2800);
  }
  keyHandler = e => { const btn = $$('.opt')[+e.key - 1]; if (btn && !btn.disabled) btn.click(); };
  show();
}

function wordQuestion(w) {
  if (Math.random() < .5) return {
    prompt: `<div class="label">Co znamená…</div><div class="q">${esc(w.no)}</div><button class="play" data-say="${esc(w.no)}">🔊</button>`,
    answer: w.cz, wrong: distractors(w, 'cz'), wordId: w.id
  };
  return {
    prompt: `<div class="label">Jak se německy řekne…</div><div class="q">${esc(w.cz)}</div>`,
    answer: w.no, wrong: distractors(w, 'no'), wordId: w.id, sayAfter: w.no
  };
}

function renderQuiz(topic) {
  const qs = sample(getPool(topic || S.sel), 10).map(wordQuestion);
  mcGame({ title: 'Kvíz', questions: qs, again: '#quiz' + (topic ? '/' + topic : ''),
    onEnd: (s, t) => { if (s === t && t >= 10) { S.flags.perfect = true; checkAch(); } } });
}

function renderListen(topic) {
  const qs = sample(getPool(topic || S.sel), 8).map(w => ({
    prompt: `<div class="label">Poslechni si a vyber význam</div>
      <div class="row" style="justify-content:center;margin:14px 0"><button class="play big" data-say="${esc(w.no)}">🔊</button>
      <button class="play" data-say="${esc(w.no)}" data-rate="0.55" title="Pomalu">🐢</button></div>`,
    answer: w.cz, wrong: distractors(w, 'cz'), wordId: w.id,
    onShow: () => later(() => speak(w.no), 300)
  }));
  mcGame({ title: 'Poslech', questions: qs, again: '#listen' + (topic ? '/' + topic : ''), xpPer: 12,
    onEnd: (s, t) => { if (s === t) { S.flags.listenPerfect = true; checkAch(); } } });
  if (!DE_VOICES.length) $('#fb').innerHTML = '<small>⚠️ Nemáš německý hlas, bude to znít divně. Návod je v <a href="#profile">Profilu</a>.</small>';
}

function renderSpokenQuiz() {
  const qs = sample(SLANG, 8).map(s => {
    const others = sample(SLANG.filter(x => x !== s), 3);
    if (Math.random() < .5) return {
      prompt: `<div class="label">Němec řekne hovorově:</div><div class="q" style="color:#ffe39a">${esc(s[1])}</div><button class="play" data-say="${esc(s[1])}">🔊</button><div class="muted" style="margin-top:8px">Jak se to řekne spisovně?</div>`,
      answer: s[0], wrong: others.map(x => x[0]), sayAfter: s[0]
    };
    return {
      prompt: `<div class="label">Co znamená:</div><div class="q" style="color:#ffe39a">${esc(s[1])}</div><button class="play" data-say="${esc(s[1])}">🔊</button>`,
      answer: s[2], wrong: others.map(x => x[2])
    };
  });
  mcGame({ title: 'Hovorově', questions: qs, again: '#spoken', xpPer: 12 });
}

/* ---------- Psaní ---------- */
function renderWrite(topic, mode = 'write') {
  const dict = mode === 'dict';
  let pool = getPool(topic || S.sel);
  if (dict) { const short = pool.filter(w => w.no.length <= 22); if (short.length >= 6) pool = short; }
  const items = sample(pool, 10);
  const name = dict ? 'Diktát' : 'Psaní';
  let i = 0, score = 0, xp = 0, answered = false, hinted = false;
  app.innerHTML = `<div class="game">${back()}
    <div class="game-top"><div class="progress"><div class="bar"><i id="pb"></i></div><small id="cnt"></small></div></div>
    <div class="card prompt"><div class="label">${dict ? 'Poslechni si a napiš, co slyšíš' : 'Napiš německy'}</div>
    ${dict ? `<div class="row" style="justify-content:center;margin:12px 0"><button class="play big" id="say1">🔊</button><button class="play" id="say2" title="Pomalu">🐢</button></div>` : ''}
    <div class="q" id="q"></div><small class="muted">Člen (der/die/das) psát nemusíš. Bez přehlásek to taky vezmu: ae = ä, oe = ö, ue = ü, ss = ß.</small>
    ${dict && !DE_VOICES.length ? '<br><small>⚠️ Nemáš německý hlas, diktát bude znít divně. Návod je v <a href="#profile">Profilu</a>.</small>' : ''}</div>
    <div class="spacer"></div>
    <input type="text" class="answer-input" id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="sem napiš odpověď…">
    <div class="keys">${['ä', 'ö', 'ü', 'ß'].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div>
    <div class="row" style="justify-content:center"><button class="btn" id="hint">💡 Nápověda</button><button class="btn primary" id="go">Zkontrolovat ↵</button></div>
    <div class="feedback" id="fb"></div></div>`;
  const inp = $('#inp');
  $$('.keys button').forEach(b => b.onclick = () => {
    const s = inp.selectionStart, e = inp.selectionEnd;
    inp.value = inp.value.slice(0, s) + b.dataset.k + inp.value.slice(e);
    inp.focus(); inp.setSelectionRange(s + 1, s + 1);
  });
  function show() {
    if (i >= items.length) return showResult({ score, total: items.length, xp, again: '#' + mode + (topic ? '/' + topic : '') });
    const w = items[i]; answered = false; hinted = false;
    $('#q').textContent = dict ? '' : w.cz; inp.value = '';
    if (dict) later(() => speak(w.no), 300); inp.className = 'answer-input'; inp.disabled = false; inp.focus();
    $('#fb').innerHTML = ''; $('#fb').className = 'feedback';
    $('#go').textContent = 'Zkontrolovat ↵';
    $('#pb').style.width = (i / items.length * 100) + '%'; $('#cnt').textContent = `${name} · ${i + 1} / ${items.length}`;
  }
  if (dict) {
    $('#say1').onclick = () => speak(items[i].no);
    $('#say2').onclick = () => speak(items[i].no, 0.55);
  }
  $('#hint').onclick = () => {
    if (answered) return; hinted = true;
    const ans = stripArtRaw(items[i].no.split('/')[0].trim());
    $('#fb').className = 'feedback close'; $('#fb').textContent = `Začíná na: ${ans.slice(0, Math.max(1, Math.ceil(ans.length / 3)))}…`;
  };
  function check(e) {
    if (answered) { i++; return show(); }
    const w = items[i]; const r = checkTyped(inp.value, w);
    answered = true; inp.disabled = true;
    const sp = w.spoken ? `<br><small>💬 hovorově: ${esc(w.spoken)}</small>` : '';
    if (r !== 'bad') {
      score++; const g = hinted ? 5 : r === 'ok' ? 15 : 8; xp += g; addXP(g, e);
      inp.className = 'answer-input ok';
      $('#fb').className = 'feedback ' + (r === 'ok' ? 'ok' : 'close');
      $('#fb').innerHTML = (r === 'ok' ? 'Richtig! ✅ ' : 'Skoro! Malý překlep 😉 Správně: ') + `<b>${esc(w.no)}</b>${sp}`;
    } else {
      inp.className = 'answer-input bad';
      $('#fb').className = 'feedback bad'; $('#fb').innerHTML = `Správně: <b>${esc(w.no)}</b>${sp}`;
    }
    markWord(w.id, r !== 'bad');
    if (dict) $('#q').textContent = w.cz;
    speak(w.no);
    $('#go').textContent = 'Další →'; $('#go').focus();
  }
  $('#go').onclick = check;
  inp.onkeydown = e => { if (e.key === 'Enter') check(e); };
  keyHandler = e => { if (e.key === 'Enter' && answered) { e.preventDefault(); check(e); } };
  show();
}

/* ---------- Spojovačka ---------- */
function renderMatch(topic) {
  const seen = new Set(); const words = [];
  for (const w of shuffle(getPool(topic || S.sel))) {
    if (seen.has(w.cz) || seen.has(w.no) || w.no.length > 28) continue;
    seen.add(w.cz); seen.add(w.no); words.push(w); if (words.length === 6) break;
  }
  const left = shuffle(words), right = shuffle(words);
  let sel = null, found = 0, mistakes = 0;
  const start = Date.now();
  app.innerHTML = `<div class="game">${back()}
    <div class="game-top"><h2>🧩 Spojovačka</h2><div class="timer-big" id="tm">0.0 s</div></div>
    <p class="muted">Spoj německé slovo s českým. ${S.best.match ? `Rekord: <b>${S.best.match.toFixed(1)} s</b>` : ''}</p>
    <div class="match">
      <div style="display:flex;flex-direction:column;gap:10px">${left.map(w => `<button class="tile" data-id="${w.id}" data-side="no">${esc(w.no)}</button>`).join('')}</div>
      <div style="display:flex;flex-direction:column;gap:10px">${right.map(w => `<button class="tile" data-id="${w.id}" data-side="cz">${esc(w.cz)}</button>`).join('')}</div>
    </div></div>`;
  const tick = every(() => { const el = $('#tm'); if (el) el.textContent = ((Date.now() - start) / 1000).toFixed(1) + ' s'; }, 100);
  $$('.tile').forEach(t => t.onclick = e => {
    if (t.classList.contains('matched')) return;
    if (t.dataset.side === 'no') speak(t.textContent);
    if (!sel) { sel = t; t.classList.add('sel'); return; }
    if (sel === t) { t.classList.remove('sel'); sel = null; return; }
    if (sel.dataset.side === t.dataset.side) { sel.classList.remove('sel'); sel = t; t.classList.add('sel'); return; }
    const a = sel, b = t; sel = null; a.classList.remove('sel');
    if (a.dataset.id === b.dataset.id) {
      a.classList.add('matched'); b.classList.add('matched'); found++;
      markWord(a.dataset.id, true); addXP(5, e);
      later(() => { a.classList.add('done'); b.classList.add('done'); }, 400);
      if (found === words.length) {
        clearInterval(tick);
        const time = (Date.now() - start) / 1000;
        const rec = !S.best.match || time < S.best.match;
        if (rec) S.best.match = time;
        const bonus = time < 25 ? 20 : time < 40 ? 10 : 5; addXP(bonus); save(); checkAch();
        later(() => showResult({ score: found, total: words.length, xp: found * 5 + bonus, again: '#match' + (topic ? '/' + topic : ''),
          extra: `<p>Čas: <b>${time.toFixed(1)} s</b> ${rec ? '🏆 Nový rekord!' : ''} · chyb: ${mistakes}</p>` }), 500);
      }
    } else {
      mistakes++; a.classList.add('wrong'); b.classList.add('wrong');
      later(() => { a.classList.remove('wrong'); b.classList.remove('wrong'); }, 400);
    }
  });
}

/* ---------- Skládání vět ---------- */
const tokens = s => s.replace(/[.?!]$/, '').split(' ');
const LOWER = new Set();
SENTENCES.forEach(([de]) => tokens(de).slice(1).forEach(t => { if (/^[a-zäöüß]/.test(t)) LOWER.add(t.replace(/,$/, '')); }));
ALL.forEach(w => w.no.split(/[ /]+/).forEach(t => { if (/^[a-zäöüß]+$/.test(t)) LOWER.add(t); }));
/* první slovo věty: malé jen tehdy, když ho jinde známe s malým písmenem (podstatná jména a jména zůstanou velká) */
const low = t => (LOWER.has(t.toLowerCase().replace(/,$/, '')) && t !== 'Sie' ? t.toLowerCase() : t);
const PROPER = { has: t => low(t) === t && /^[A-ZÄÖÜ]/.test(t) };
function renderBuild() {
  const items = sample(SENTENCES, 5);
  let i = 0, score = 0, xp = 0;
  app.innerHTML = `<div class="game">${back()}
    <div class="game-top"><div class="progress"><div class="bar"><i id="pb"></i></div><small id="cnt"></small></div></div>
    <div class="card prompt"><div class="label">Slož německy</div><div class="q" id="q" style="font-size:1.6rem"></div></div>
    <div class="build-line" id="line"></div>
    <div class="word-bank" id="bank"></div>
    <div class="spacer"></div>
    <div class="row" style="justify-content:center"><button class="btn" id="clr">↩️ Vymazat</button><button class="btn primary" id="go">Zkontrolovat</button></div>
    <div class="feedback" id="fb"></div>
    <p class="muted center"><small>💡 Pamatuj: sloveso je na 2. místě, ve vedlejší větě (weil, dass…) na konci!</small></p></div>`;
  let answer = [], chips = [], done = false;
  function show() {
    if (i >= items.length) {
      S.flags.sentences = (S.flags.sentences || 0) + score; save(); checkAch();
      return showResult({ score, total: items.length, xp, again: '#build' });
    }
    const [no, cz] = items[i]; done = false; answer = [];
    const tk = tokens(no).map((t, k) => (k === 0 ? low(t) : t));
    do { chips = shuffle(tk.map((t, k) => ({ t, k }))); } while (chips.length > 1 && chips.every((c, k) => c.k === k));
    $('#q').textContent = cz; $('#fb').textContent = ''; $('#line').className = 'build-line';
    $('#go').textContent = 'Zkontrolovat';
    $('#pb').style.width = (i / items.length * 100) + '%'; $('#cnt').textContent = `Věty · ${i + 1} / ${items.length}`;
    draw();
  }
  function draw() {
    $('#bank').innerHTML = chips.map((c, k) => `<button class="chip ${answer.includes(k) ? 'used' : ''}" data-k="${k}">${esc(c.t)}</button>`).join('');
    $('#line').innerHTML = answer.map((k, pos) => `<button class="chip" data-pos="${pos}">${esc(chips[k].t)}</button>`).join('') || '<span class="muted">Klikej na slova dole…</span>';
    $$('#bank .chip').forEach(b => b.onclick = () => { if (done) return; answer.push(+b.dataset.k); speak(chips[+b.dataset.k].t); draw(); });
    $$('#line .chip').forEach(b => b.onclick = () => { if (done) return; answer.splice(+b.dataset.pos, 1); draw(); });
  }
  $('#clr').onclick = () => { if (!done) { answer = []; draw(); } };
  $('#go').onclick = e => {
    if (done) { i++; return show(); }
    if (answer.length < chips.length) { $('#fb').className = 'feedback close'; $('#fb').textContent = 'Použij všechna slova 🙂'; return; }
    const [no, , alts = []] = items[i];
    const mine = answer.map(k => chips[k].t).join(' ').toLowerCase().replace(/,/g, '');
    const okList = [no, ...alts].map(s => tokens(s).join(' ').toLowerCase().replace(/,/g, ''));
    done = true;
    if (okList.includes(mine)) {
      score++; xp += 15; addXP(15, e);
      $('#line').className = 'build-line ok'; $('#fb').className = 'feedback ok'; $('#fb').innerHTML = `Perfekt! ✅ <b>${esc(no)}</b>`;
    } else {
      $('#line').className = 'build-line bad'; $('#fb').className = 'feedback bad'; $('#fb').innerHTML = `Správně: <b>${esc(no)}</b>`;
    }
    speak(no); $('#go').textContent = 'Další →';
  };
  show();
}

/* ---------- Bleskovka ---------- */
function renderBlitz() {
  const pool = getPool().filter(w => w.cz.length < 40);
  let score = 0, combo = 0, xp = 0, left = 60, running = false;
  app.innerHTML = `<div class="game">${back()}
    <div class="game-top"><div class="timer-big" id="tm">60</div><div><b id="sc">0</b> bodů</div><div class="combo" id="combo"></div></div>
    <div class="card prompt" id="prompt"><div class="q">⚡ Bleskovka</div><p class="muted">60 sekund. Co znamená německé slovo? Každá správná odpověď = bod. Kombo 5+ = dvojnásobné XP!<br>Rekord: <b>${S.best.blitz}</b></p>
    <button class="btn primary" id="start">Start!</button></div>
    <div class="options" id="opts"></div></div>`;
  function next() {
    if (!running) return;
    const w = pool[Math.random() * pool.length | 0];
    $('#prompt').innerHTML = `<div class="q">${esc(w.no)}</div>`;
    const opts = shuffle([w.cz, ...distractors(w, 'cz')]);
    $('#opts').innerHTML = opts.map((o, k) => `<button class="opt" data-o="${esc(o)}">${k + 1}. ${esc(o)}</button>`).join('');
    const shownAt = Date.now();
    $$('.opt').forEach(b => b.onclick = () => {
      if (!running || b.disabled || Date.now() - shownAt < 200) return;
      $$('.opt').forEach(x => x.disabled = true);
      if (b.dataset.o === w.cz) {
        score++; combo++; xp += combo >= 5 ? 4 : 2; markWord(w.id, true);
        b.classList.add('correct', 'picked');
      } else {
        combo = 0; b.classList.add('wrong'); markWord(w.id, false);
        const g = $('.game'); g.classList.remove('flash-red'); void g.offsetWidth; g.classList.add('flash-red');
      }
      $('#sc').textContent = score; $('#combo').textContent = combo >= 2 ? `🔥 x${combo}` : '';
      later(next, 200);
    });
  }
  $('#start').onclick = () => {
    running = true; next();
    every(() => {
      left--; $('#tm').textContent = left;
      if (left <= 0) {
        running = false; clearAll();
        const rec = score > S.best.blitz; if (rec) S.best.blitz = score;
        addXP(xp); save(); checkAch();
        showResult({ score, total: 0, xp, again: '#blitz', extra: `<p>${rec ? '🏆 Nový rekord!' : `Rekord: ${S.best.blitz}`}</p>` });
      }
    }, 1000);
  };
  keyHandler = e => { const b = $$('.opt')[+e.key - 1]; if (b && !b.disabled) b.click(); };
}

/* ---------- Doplň větu ---------- */
function renderGap() {
  const allTok = [...new Set(SENTENCES.flatMap(s => tokens(s[0]).map(t => low(t.replace(/,$/, '')))).filter(t => t.length > 1))];
  const qs = sample(SENTENCES, 8).map(([no, cz]) => {
    const tk = tokens(no);
    const cand = tk.map((t, k) => k).filter(k => tk[k].length > 1 && !tk[k].endsWith(','));
    const k = cand.length ? cand[Math.random() * cand.length | 0] : 0;
    const ans = low(tk[k]);
    const shown = tk.map((t, j) => j === k ? '<span class="gap">_____</span>' : esc(t)).join(' ') + esc(no.slice(-1));
    return {
      prompt: `<div class="label">Doplň chybějící slovo</div><div class="q" style="font-size:1.5rem">${shown}</div><div class="muted">${esc(cz)}</div>`,
      answer: ans, wrong: sample(allTok.filter(t => t !== ans), 3), sayAfter: no
    };
  });
  mcGame({ title: 'Doplň větu', questions: qs, again: '#gap', xpPer: 12 });
}

/* ---------- Slovosled (která věta je správně) ---------- */
function capSentence(tk) {
  const t = tk.map(x => low(x));
  t[0] = t[0][0].toUpperCase() + t[0].slice(1);
  return t.join(' ');
}
function renderOrder() {
  const pool = SENTENCES.filter(s => s[0].endsWith('.') && tokens(s[0]).length >= 3);
  const qs = sample(pool, 8).map(([no, cz, alts = []]) => {
    const tk = tokens(no), end = no.slice(-1), n = tk.length;
    const okSet = new Set([no, ...alts].map(s => capSentence(tokens(s)).toLowerCase()));
    const sw = (a, b) => { const t = [...tk]; [t[a], t[b]] = [t[b], t[a]]; return t; };
    const mv = (from, to) => { const t = [...tk]; const [x] = t.splice(from, 1); t.splice(to, 0, x); return t; };
    const vars = [];
    [sw(0, 1), sw(1, 2), mv(1, n - 1), mv(0, n - 1), sw(n - 2, n - 1)].forEach(t => {
      const s = capSentence(t);
      if (!okSet.has(s.toLowerCase()) && !vars.includes(s)) vars.push(s);
    });
    return {
      prompt: `<div class="label">Která věta je správně?</div><div class="q" style="font-size:1.4rem">${esc(cz)}</div><small class="muted">Pamatuj: sloveso na 2. místě, ve vedlejší větě na konci, „nicht“ obvykle až za předmětem.</small>`,
      answer: capSentence(tk) + end, wrong: sample(vars, 3).map(s => s + end), sayAfter: no
    };
  });
  mcGame({ title: 'Slovosled', questions: qs, again: '#order', xpPer: 12 });
}

/* ---------- Člen en / ei / et ---------- */
const hasArt = w => /^(der|die|das) [A-ZÄÖÜ][^ ]*$/.test(w.no) && w.plx !== 'pl';
function genderQuestion(w) {
  const art = w.no.split(' ')[0], noun = w.no.slice(art.length + 1);
  return {
    prompt: `<div class="label">Který člen patří ke slovu?</div><div class="q">___ ${esc(noun)}</div><div class="muted">${esc(w.cz)}</div>
      <small class="hint-line">💡 der = mužský · die = ženský · das = střední rod. Rod se často liší od češtiny.</small>`,
    fixed: true, options: ['der', 'die', 'das'], answer: art, wrong: [],
    explain: `<b>${esc(w.no)}</b>${art === 'die' ? ' – ženský rod (Femininum).' : art === 'das' ? ' – střední rod (Neutrum).' : ' – mužský rod (Maskulinum).'}${w.pl ? ' Mn. č.: ' + esc(w.pl) + '.' : ''} <a href="#grammar/clen">Vysvětlení</a>`,
    sayAfter: w.no, wordId: w.id
  };
}
function renderGender(topic) {
  let pool = getPool(topic || S.sel).filter(hasArt);
  if (pool.length < 6) pool = ALL.filter(hasArt);
  mcGame({ title: 'Člen', questions: sample(pool, 10).map(genderQuestion), again: '#gender' + (topic ? '/' + topic : '') });
}

/* ---------- Množné číslo ---------- */
/* přehláska v poslední samohlásce kmene: Haus → Häus, Buch → Büch */
function umlaut(n) {
  const m = n.match(/^(.*?)(au|a|o|u)([^aeiouäöü]*(?:e[lnr]?|chen|lein)?)$/i);
  if (!m) return n;
  const map = { au: 'äu', Au: 'Äu', a: 'ä', A: 'Ä', o: 'ö', O: 'Ö', u: 'ü', U: 'Ü' };
  return m[1] + (map[m[2]] || m[2]) + m[3];
}
function pluralQuestion(w) {
  const n = w.no.split(' ')[1], answer = w.pl.slice(4), u = umlaut(n);
  const stem = n.replace(/e$/, '');
  const cands = [n + 'e', u + 'e', n + 'er', u + 'er', n + 'en', stem + 'en', n + 'n', n + 's', n, u, n + 'nen'];
  const wrong = shuffle([...new Set(cands.filter(c => c !== answer && (c !== n + 'nen' || /in$/.test(n))))]).slice(0, 3);
  return {
    prompt: `<div class="label">Množné číslo: víc kusů</div><div class="q">${esc(w.no)}</div><div class="muted">${esc(w.cz)} → die … (víc kusů)</div>
      <small class="hint-line">💡 Člen v množném čísle je vždycky <b>die</b>. Koncovky: -e, -er, -(e)n, -s, nic, často s přehláskou: der Tisch → die Tische · das Haus → die Häuser · die Lampe → die Lampen</small>`,
    answer, wrong, sayAfter: w.pl, wordId: w.id,
    explain: `${esc(w.no)} → <b>${esc(w.pl)}</b> <a href="#grammar/plural">Vysvětlení</a>`
  };
}
function renderPlural(topic) {
  let pool = getPool(topic || S.sel).filter(w => w.pl);
  if (pool.length < 6) pool = ALL.filter(w => w.pl);
  mcGame({ title: 'Množné číslo', questions: sample(pool, 10).map(pluralQuestion), again: '#plural' + (topic ? '/' + topic : ''), xpPer: 12 });
}

/* ---------- Pravda, nebo lež? ---------- */
function renderTF() {
  const pool = getPool().filter(w => !isSentence(w));
  let score = 0, wrongN = 0, left = 45, running = false, cur = null, xp = 0;
  app.innerHTML = `<div class="game">${back()}
    <div class="game-top"><div class="timer-big" id="tm">45</div><div><b id="sc">0</b> správně · <span id="wr">0</span> chyb</div></div>
    <div class="card prompt" id="prompt"><div class="q">⚖️ Pravda, nebo lež?</div>
      <p class="muted">Sedí překlad? Máš 45 sekund. Klávesy: ← lež, → pravda.<br>Rekord: <b>${S.best.tf || 0}</b></p>
      <button class="btn primary" id="start">Start!</button></div>
    <div class="row" style="justify-content:center;gap:16px;margin-top:14px" id="tfb"></div>
    <div class="feedback" id="fb"></div></div>`;
  function next() {
    const w = pool[Math.random() * pool.length | 0];
    const truth = Math.random() < .5;
    cur = { w, truth };
    $('#prompt').innerHTML = `<div class="q">${esc(w.no)}</div><div style="font-size:1.5rem">= ${esc(truth ? w.cz : distractors(w, 'cz', 1)[0])} ?</div>`;
  }
  function answer(v) {
    if (!running) return;
    const ok = v === cur.truth;
    if (ok) { score++; xp += 2; $('#fb').className = 'feedback ok'; $('#fb').textContent = '✓'; }
    else {
      wrongN++; $('#fb').className = 'feedback bad'; $('#fb').innerHTML = `${esc(cur.w.no)} = <b>${esc(cur.w.cz)}</b>`;
      const g = $('.game'); g.classList.remove('flash-red'); void g.offsetWidth; g.classList.add('flash-red');
    }
    markWord(cur.w.id, ok);
    $('#sc').textContent = score; $('#wr').textContent = wrongN;
    next();
  }
  $('#start').onclick = () => {
    running = true;
    $('#tfb').innerHTML = `<button class="btn tf-btn" id="lie">❌ Lež</button><button class="btn aur tf-btn" id="truth">✅ Pravda</button>`;
    $('#lie').onclick = () => answer(false); $('#truth').onclick = () => answer(true);
    next();
    every(() => {
      left--; $('#tm').textContent = left;
      if (left <= 0) {
        running = false; clearAll();
        const rec = score > (S.best.tf || 0); if (rec) S.best.tf = score;
        addXP(xp); save(); checkAch();
        showResult({ score, total: score + wrongN, xp, again: '#tf', extra: `<p>${rec ? '🏆 Nový rekord!' : `Rekord: ${S.best.tf}`}</p>` });
      }
    }, 1000);
  };
  keyHandler = e => { if (e.key === 'ArrowLeft') answer(false); else if (e.key === 'ArrowRight') answer(true); };
}

/* ---------- Krysař (šibenice) ---------- */
function renderTroll() {
  const LETTERS = 'abcdefghijklmnopqrstuvwxyzäöüß'.split('');
  const MAX = 7;
  const pool = getPool().filter(w => !isSentence(w))
    .map(w => ({ w, word: stripArtRaw(w.no.split('/')[0].trim()).toLowerCase() }))
    .filter(x => /^[a-zäöüß -]{3,14}$/.test(x.word));
  let saved = 0;
  function newRound() {
    const { w, word } = pool[Math.random() * pool.length | 0];
    const guessed = new Set(); let miss = 0, over = false;
    app.innerHTML = `<div class="game">${back()}
      <div class="game-top"><h2>🐀 Krysař</h2><div>Zachráněno sýrů: <b>${saved}</b></div></div>
      <p class="muted">Podle pověsti <i>Der Rattenfänger von Hameln</i>: uhodni slovo dřív, než krysa doběhne k sýru! Písmena píšeš malá, i když podstatná jména se píšou velkým.<br>Nápověda: <b>${esc(w.cz)}</b></p>
      <div class="bridge"><div class="troll" id="troll" style="font-size:52px;line-height:1;transform:scaleX(-1)">🐀</div><div class="goat">🧀</div></div>
      <div class="hang-word" id="hw"></div>
      <div class="letters">${LETTERS.map(l => `<button data-l="${l}">${l}</button>`).join('')}</div>
      <div class="feedback" id="fb"></div>
      <div class="row" style="justify-content:center" id="nx"></div></div>`;
    const draw = () => {
      $('#hw').innerHTML = [...word].map(c => (c === ' ' || c === '-') ? `<span class="sp">${c === '-' ? '-' : ''}</span>` : `<span>${guessed.has(c) ? c : ''}</span>`).join('');
      $('#troll').style.left = (miss / MAX * 70) + '%';
    };
    const end = () => {
      $('#nx').innerHTML = `<button class="btn primary" id="nxb">Další slovo →</button>`;
      $('#nxb').onclick = newRound; $('#nxb').focus();
    };
    function guess(l) {
      if (over || guessed.has(l)) return;
      guessed.add(l);
      const b = $(`.letters [data-l="${l}"]`); b.disabled = true;
      if (word.includes(l)) b.classList.add('hit'); else { miss++; b.classList.add('miss'); }
      draw();
      if ([...word].every(c => c === ' ' || c === '-' || guessed.has(c))) {
        over = true; saved++; addXP(10, { target: b }); markWord(w.id, true);
        S.flags.cheese = (S.flags.cheese || 0) + 1; save(); checkAch();
        $('#fb').className = 'feedback ok'; $('#fb').innerHTML = `Sýr je zachráněn! 🎉 <b>${esc(w.no)}</b>`;
        speak(w.no); end();
      } else if (miss >= MAX) {
        over = true; markWord(w.id, false);
        [...word].forEach(c => guessed.add(c)); draw();
        $('#fb').className = 'feedback bad'; $('#fb').innerHTML = `Krysa sýr snědla! 😱 Slovo bylo: <b>${esc(w.no)}</b>`;
        speak(w.no); end();
      }
    }
    $$('.letters button').forEach(b => b.onclick = () => guess(b.dataset.l));
    keyHandler = e => { const k = e.key.toLowerCase(); if (LETTERS.includes(k)) guess(k); else if (e.key === 'Enter' && over) newRound(); };
    draw();
  }
  newRound();
}

/* ---------- Slovesné tvary ---------- */
function renderVerbs() {
  const FORMS = [[1, 'přítomný čas (er / sie / es)', 'Heute … er'], [2, 'préteritum (er / sie / es)', 'Gestern … er'], [3, 'perfektum (er / sie / es)', 'Er …']];
  const qs = sample(VERB_FORMS, 10).map(v => {
    const [k, name] = FORMS[Math.random() * 3 | 0];
    const others = shuffle(VERB_FORMS.filter(x => x !== v && x[k] !== v[k])).map(x => x[k]);
    const wrong = [...new Set(others)].slice(0, 3);
    return {
      prompt: `<div class="label">${name}</div><div class="q">${esc(v[0])}</div><div class="muted">${esc(v[4])}</div><small class="hint-line">💡 ${k === 3 ? 'Perfekt = haben/sein + příčestí: er hat gemacht, er ist gegangen' : k === 2 ? 'Préteritum se používá hlavně v psaném textu a u sein, haben a modálních sloves' : 'Tvar pro on / ona / ono'} · <a href="#grammar/${k === 3 ? 'perfekt' : k === 2 ? 'prateritum' : 'prezens'}">vysvětlení</a></small>`,
      answer: v[k], wrong, sayAfter: v.slice(0, 4).join(', '),
      explain: `${esc(v[0])} – ${esc(v[1])} – ${esc(v[2])} – ${esc(v[3])}`
    };
  });
  mcGame({ title: 'Slovesné tvary', questions: qs, again: '#verbs', xpPer: 12 });
}

/* ---------- Člen v pádech ---------- */
/* slova n-deklinace (der Junge → den Jungen) a slova, kde by věta zněla divně, cvičení vynechá */
const N_DEKL = new Set(['Junge', 'Kollege', 'Mensch', 'Herr', 'Student', 'Name', 'Nachbar', 'Kunde', 'Löwe', 'Affe', 'Bär', 'Held', 'Neffe', 'Polizist', 'Tourist', 'Journalist', 'Präsident', 'Architekt', 'Biologe', 'Experte', 'Franzose', 'Pole', 'Russe', 'Kunde', 'Patient', 'Elefant', 'Hase', 'Bauer', 'Prinz', 'Soldat', 'Fotograf', 'Planet', 'Gedanke', 'Glaube', 'Buchstabe', 'Friede', 'Wille', 'Kandidat', 'Assistent', 'Demonstrant', 'Lieferant', 'Philosoph', 'Psychologe', 'Pädagoge', 'Komponist', 'Christ', 'Zeuge', 'Bote', 'Graf', 'Tscheche', 'Kroate', 'Däne', 'Schwede', 'Grieche', 'Türke', 'Ungar']);
const ART_DEF = { der: ['der', 'den', 'dem', 'des'], die: ['die', 'die', 'der', 'der'], das: ['das', 'das', 'dem', 'des'] };
const ART_IND = { der: ['ein', 'einen', 'einem', 'eines'], die: ['eine', 'eine', 'einer', 'einer'], das: ['ein', 'ein', 'einem', 'eines'] };
const CASES = [
  ['1. pád (Nominativ)', 'kdo? co?', n => `Wo ist ___ ${n}?`, 'Kde je …?'],
  ['4. pád (Akkusativ)', 'koho? co?', n => `Ich suche ___ ${n}.`, 'Hledám …'],
  ['3. pád (Dativ)', 'komu? čemu? s kým?', n => `Was ist mit ___ ${n}?`, 'Co je s …? (mit + 3. pád)'],
  ['2. pád (Genitiv)', 'koho? čeho?', n => `wegen ___ ${n}`, 'kvůli … (wegen + 2. pád)']
];
const genNoun = (art, n) => (art === 'die' ? n : /(s|ß|x|z|sch)$/.test(n) ? null : (n.match(/[aeiouäöü]+/gi) || []).length === 1 ? n + 'es' : n + 's');
const defOk = w => /^(der|die|das) [A-ZÄÖÜ][a-zäöüß]+$/.test(w.no) && !N_DEKL.has(w.no.split(' ')[1]) && w.plx !== 'pl';
function defQuestion(w) {
  const [art, n] = w.no.split(' ');
  let c = rnd(0, 3);
  const g = genNoun(art, n);
  if (c === 3 && (!g || Math.random() < .5)) c = rnd(0, 2);
  const indef = c < 3 && Math.random() < .35;
  const set = indef ? ART_IND : ART_DEF, answer = set[art][c];
  const pool = indef ? ['ein', 'eine', 'einen', 'einem', 'einer', 'eines'] : ['der', 'die', 'das', 'den', 'dem', 'des'];
  const noun = c === 3 ? g : n, [cname, cq, frame, cz] = CASES[c];
  const phrase = frame(noun);
  const full = phrase.replace('___', answer);
  return {
    prompt: `<div class="label">Doplň člen: ${cname}</div><div class="q">${gapHTML(phrase)}</div><div class="muted">${esc(cz)} · ${esc(w.no)} = ${esc(w.cz)}</div>
      <small class="hint-line">💡 ${indef ? 'Neurčitý člen' : 'Určitý člen'} v pádech: ${indef ? 'ein → einen (jen mužský rod ve 4. pádě) → einem → eines' : 'der → den → dem → des · die → die → der → der · das → das → dem → des'}</small>`,
    fixed: true, options: shuffle([answer, ...sample(pool.filter(x => x !== answer), 3)]), answer, wrong: [], wordId: w.id, sayAfter: full,
    explain: `${esc(w.no)} (${art === 'der' ? 'mužský' : art === 'die' ? 'ženský' : 'střední'} rod), ${cname} → <b>${esc(full)}</b>${c === 3 && art !== 'die' ? ' (ve 2. pádě dostane mužský a střední rod -s / -es)' : ''} <a href="#grammar/pady">Vysvětlení</a>`
  };
}
function renderDef(topic) {
  let pool = getPool(topic || S.sel).filter(defOk);
  if (pool.length < 6) pool = ALL.filter(defOk);
  mcGame({ title: 'Člen v pádech', questions: sample(pool, 10).map(defQuestion), again: '#def' + (topic ? '/' + topic : '') });
}

/* ---------- Kontrolní test týdne ---------- */
function renderTest(nStr) {
  const wi = Math.max(0, (+nStr || 1) - 1), week = PLAN[wi];
  if (!week) return renderPlan();
  const words = ALL.filter(x => week[1].includes(x.topic));
  const nouns = words.filter(x => x.pl && defOk(x));
  const grammar = sample(nouns, 5).map((x, i) => [genderQuestion, defQuestion, pluralQuestion][i % 3](x));
  const vocab = sample(words, 15 - grammar.length).map(wordQuestion);
  const qs = shuffle([...vocab, ...grammar]);
  mcGame({
    title: `Test – týden ${wi + 1}`, questions: qs, again: '#test/' + (wi + 1), xpPer: 10,
    onEnd: (s, t) => { S.tests[wi] = Math.max(S.tests[wi] || 0, Math.round(s / t * 100)); save(); checkAch(); },
    extra: (s, t) => s / t >= .8
      ? `<p class="feedback ok">✅ Test splněn (${Math.round(s / t * 100)} %)! Týden ${wi + 1} je hotový.</p>${PLAN[wi + 1] ? `<p><a class="btn aur" href="#plan">🗓️ Na týden ${wi + 2}: ${esc(PLAN[wi + 1][0])}</a></p>` : '<p>🎓 Prošla jsi celým plánem. Gratuluju!</p>'}`
      : `<p class="feedback bad">Na splnění potřebuješ 80 % (máš ${Math.round(s / t * 100)} %). Zopakuj si kartičky z tohoto týdne a zkus to znovu.</p>`
  });
}

/* ---------- Plán na 48 týdnů (A1–B2, 12 týdnů na úroveň) ---------- */
const PLAN_LEVELS = [
  ['A1', 'Úplné základy', 'Pozdravit, představit se, nakoupit, zeptat se na cestu. Na konci zvládneš zkoušku Start Deutsch 1.'],
  ['A2', 'Běžný život', 'Domácnost, obchody, úřady, cestování, lékař a práce. Na konci se domluvíš v běžných situacích.'],
  ['B1', 'Samostatnost', 'Práce, bydlení, finance, média, názory. Úroveň, kterou chtějí zaměstnavatelé i úřady.'],
  ['B2', 'Plynulost', 'Společnost, ekonomika, věda, idiomy a odborný styl. Debatuješ, píšeš formální texty a rozumíš zprávám.']
];
const PLAN = [
  ['Hallo, Deutsch!', ['hallo', 'zahlen', 'lernen'], 'Začni stránkou <a href="#pron">Výslovnost</a> a kapitolou <a href="#grammar/clen">der, die, das</a>. Nauč se pozdravit, poděkovat a počítat do dvaceti.'],
  ['Já a moje rodina', ['pronomen', 'familie', 'verben'], 'Gramatika: <a href="#grammar/prezens">přítomný čas</a> a <a href="#grammar/sein-haben">sein a haben</a>. Řekni o sobě 3 věty.'],
  ['Jídlo a nákupy', ['essen', 'essen2', 'cafe'], 'Objednej si v duchu kávu: „Ich hätte gern einen Kaffee, bitte.“ Gramatika: <a href="#grammar/akkusativ">4. pád</a>.'],
  ['Doma', ['wohnen', 'moebel', 'farben', 'dinge'], 'Pojmenuj německy 10 věcí kolem sebe i se členem. Gramatika: <a href="#grammar/plural">množné číslo</a>.'],
  ['Čas a můj den', ['zeit', 'uhr', 'monate', 'alltag'], 'Řekni německy, kolik je hodin, kdykoli se podíváš na hodinky. Pozor: halb vier = 3:30!'],
  ['Malá slova a otázky', ['kleinwoerter', 'fragen', 'smalltalk'], 'Gramatika: <a href="#grammar/slovosled">slovosled V2</a>, <a href="#grammar/zapor">zápor nicht × kein</a> a <a href="#grammar/otazky">otázky</a>. Zkus <a href="#build">Skládání vět</a>.'],
  ['Činnosti a popis', ['verben2', 'adj', 'adj2', 'menschen'], 'Gramatika: <a href="#grammar/modalni">způsobová slovesa</a>. Popiš německy kamarádku.'],
  ['Na cestě', ['reise', 'weg', 'laender', 'stadt', 'auto'], 'Zeptej se na cestu a vyzkoušej <a href="#rozhovory">rozhovory na výběr</a>.'],
  ['Příroda a počasí', ['natur', 'natur2', 'wetter', 'tiere', 'kleidung'], 'Každé ráno řekni německy, jaké je počasí a co si oblékneš.'],
  ['Práce a peníze', ['arbeit', 'berufe', 'zahlen2', 'buero', 'verben3'], 'Procvič si <a href="#tall">čísla, ceny a hodiny</a>. Řekni, kde a jak dlouho pracuješ.'],
  ['Zdraví a telefon', ['koerper', 'gesundheit', 'arzt', 'technik', 'telefon'], 'Nacvič si telefonát: domluv si termín u lékaře na zítra v pět.'],
  ['Mluvím jako místní', ['freizeit', 'kueche', 'einkaufen', 'feiern', 'meinung', 'gefuehle', 'sozial'], 'Projdi <a href="#slang">Hovorově</a> a na konci úrovně zkus <a href="#zkouska/A1">závěrečný test A1</a>.'],
  ['Domácnost', ['a2_haushalt', 'a2_putzen', 'a2_verben4', 'a2_bad'], 'Gramatika: <a href="#grammar/pady">čtyři pády</a> – přehled. Popiš, co doma děláš každý den.'],
  ['Vaření a restaurace', ['a2_lebensmittel', 'a2_kochen', 'a2_restaurant', 'a2_getraenke'], 'Gramatika: <a href="#grammar/dativ">3. pád</a>. Napiš německy recept na své oblíbené jídlo.'],
  ['Obchody, pošta, banka', ['a2_geschaefte', 'a2_post', 'a2_bank', 'a2_schalter', 'a2_mode'], 'Gramatika: <a href="#grammar/predlozky">předložky se 3. a 4. pádem</a> – mit, bei, für, ohne…'],
  ['Škola a kurzy', ['a2_schule', 'a2_ausbildung', 'a2_unterricht', 'a2_sprachen'], 'Gramatika: <a href="#grammar/predlozky-dvoji">předložky se 3. i 4. pádem</a> – kde × kam.'],
  ['Sport a koníčky', ['a2_sport', 'a2_hobbys', 'a2_verabredung', 'a2_medien'], 'Gramatika: <a href="#grammar/odlucitelna">odlučitelná slovesa</a> a <a href="#grammar/perfekt">Perfekt</a>. Vyprávěj, co jsi dělala o víkendu.'],
  ['Cestování', ['a2_urlaub', 'a2_bahn', 'a2_hotel', 'a2_ausflug'], 'Gramatika: <a href="#grammar/prateritum">Präteritum</a> – war, hatte, konnte. Popiš svou poslední dovolenou.'],
  ['Město a příroda', ['a2_gebaeude', 'a2_landschaft', 'a2_pflanzen', 'a2_haustiere'], 'Gramatika: <a href="#grammar/stupnovani">stupňování</a>. Porovnej své město s Vídní.'],
  ['U lékaře a v lékárně', ['a2_symptome', 'a2_apotheke', 'a2_beimarzt', 'a2_aussehen'], 'Gramatika: <a href="#grammar/rozkaz">rozkazovací způsob</a>. Popiš lékaři, co tě bolí.'],
  ['Vztahy a svátky', ['a2_beziehungen', 'a2_feste', 'a2_wuensche', 'a2_kinder'], 'Gramatika: <a href="#grammar/zvratna">zvratná slovesa</a> – sich freuen, sich treffen…'],
  ['Práce a počítač', ['a2_job', 'a2_computer', 'a2_email', 'a2_berufe2'], 'Gramatika: <a href="#grammar/vedlejsi">vedlejší věty</a> – weil, dass, wenn. Napiš krátký e-mail kolegyni.'],
  ['Popisujeme svět', ['a2_adjektive', 'a2_adverbien', 'a2_mengen', 'a2_material'], 'Gramatika: <a href="#grammar/pridavna">skloňování přídavných jmen</a> – der neue Mantel, ein neuer Mantel.'],
  ['Problémy a řešení', ['a2_probleme', 'a2_wohnungssuche', 'a2_reklamieren', 'a2_amt'], 'Gramatika: <a href="#grammar/rozkaz">zdvořilé žádosti</a>. Na konci úrovně zkus <a href="#zkouska/A2">závěrečný test A2</a>.'],
  ['Práce a kariéra', ['b1_arbeit', 'b1_beruf2', 'b1_bewerben', 'b1_buero'], 'Gramatika: <a href="#grammar/genitiv">2. pád</a>. Napiš svůj německý životopis.'],
  ['Bydlení a sousedé', ['b1_wohnen', 'b1_handwerk', 'b1_nachbarn', 'b1_umzug'], 'Gramatika: <a href="#grammar/n-deklinace">n-deklinace</a> – der Kollege → den Kollegen.'],
  ['Úřady a finance', ['b1_amt', 'b1_finanzen', 'b1_vertrag', 'b1_rechte'], 'Gramatika: <a href="#grammar/budouci">budoucí čas a Plusquamperfekt</a>. Přečti si vzorový nájemní nebo pracovní dopis.'],
  ['Zdraví', ['b1_gesund', 'b1_symptome', 'b1_fitness', 'b1_koerper'], 'Gramatika: <a href="#grammar/konjunktiv2">Konjunktiv II</a> – würde, hätte, wäre. Poraď kamarádce, jak žít zdravěji.'],
  ['Média a komunikace', ['b1_medien', 'b1_digital', 'b1_telefonieren', 'b1_nachrichten'], 'Gramatika: <a href="#grammar/pasivum">trpný rod</a>. Poslechni si zprávy v jednoduché němčině (nachrichtenleicht.de).'],
  ['Příroda a klima', ['b1_umwelt', 'b1_natur', 'b1_wetter', 'b1_geografie'], 'Gramatika: <a href="#grammar/vztazne">vztažné věty</a> – der Mann, den ich kenne…'],
  ['Slovesa', ['b1_verben', 'b1_verben2', 'b1_reflexiv', 'b1_verben3'], 'Gramatika: <a href="#grammar/slovesa-predlozky">slovesa s předložkou</a> – woran, darauf…'],
  ['Názory a pocity', ['b1_redemittel', 'b1_gefuehle', 'b1_charakter', 'b1_bewerten'], 'Gramatika: <a href="#grammar/infinitiv-zu">infinitiv se zu</a> – um … zu, ohne … zu.'],
  ['Volný čas a kultura', ['b1_alltag', 'b1_kultur', 'b1_reiseprobleme', 'b1_reisen'], 'Gramatika: <a href="#grammar/spojky">spojky</a> – deshalb, trotzdem, obwohl.'],
  ['Vzdělání', ['b1_bildung', 'b1_studium', 'b1_pruefung', 'b1_lernen'], 'Gramatika: <a href="#grammar/pasivum">trpný rod v textech</a>. Popiš český školský systém německy.'],
  ['Nákupy a doprava', ['b1_konsum', 'b1_verkehr', 'b1_unfall', 'b1_gastro'], 'Napiš reklamaci a vyzkoušej <a href="#dialog/reklamation">dialog Reklamace</a>.'],
  ['Vztahy a popis', ['b1_beziehung', 'b1_adjektive', 'b1_adverbien', 'b1_planen'], 'Zopakuj si <a href="#chyby">sešit chyb</a> a zkus <a href="#zkouska/B1">závěrečný test B1</a>.'],
  ['Společnost', ['b2_gesellschaft', 'b2_migration', 'b2_werte', 'b2_demokratie'], 'Gramatika: <a href="#grammar/konjunktiv1">Konjunktiv I</a> – er sagt, er habe…'],
  ['Ekonomika', ['b2_wirtschaft', 'b2_finanzen', 'b2_arbeitsmarkt', 'b2_marketing'], 'Gramatika: <a href="#grammar/pasivum2">stavový trpný rod</a>. Přečti si ekonomickou zprávu na tagesschau.de.'],
  ['Politika a právo', ['b2_politik', 'b2_recht', 'b2_medienkritik', 'b2_sicherheit'], 'Gramatika: <a href="#grammar/participium">příčestí jako přívlastek</a> – der seit Jahren geplante Umbau.'],
  ['Věda a technika', ['b2_wissen', 'b2_digital', 'b2_medizin', 'b2_weltall'], 'Gramatika: <a href="#grammar/nominalstil">nominální styl</a> – wegen des Regens místo weil es regnet.'],
  ['Psychika a komunikace', ['b2_psyche', 'b2_kommunikation', 'b2_konflikt', 'b2_bildungspolitik'], 'Gramatika: <a href="#grammar/castice">částice</a> – doch, mal, ja, eben.'],
  ['Stavba textu', ['b2_konnektoren', 'b2_verben', 'b2_adjektive', 'b2_schreiben'], 'Napiš argumentační text se spojkami einerseits – andererseits.'],
  ['Idiomy', ['b2_redewendungen', 'b2_redewendungen2', 'b2_sprichwoerter', 'b2_idiome_koerper'], 'Každý den použij jeden idiom ve větě.'],
  ['Odborný styl', ['b2_funktionsverben', 'b2_nomen', 'b2_praepverben', 'b2_amtsdeutsch'], 'Přepiš krátký text z nominálního stylu do běžného a zpátky.'],
  ['Kariéra a formální styl', ['b2_formell', 'b2_karriere', 'b2_praesentation', 'b2_verhandeln'], 'Napiš formální stížnost nebo motivační dopis.'],
  ['Životní prostředí a město', ['b2_energie', 'b2_stadt', 'b2_landwirtschaft', 'b2_katastrophen'], 'Připrav dvouminutovou prezentaci o energetice v Česku.'],
  ['Kultura a dějiny', ['b2_kultur', 'b2_geschichte', 'b2_religion', 'b2_philosophie'], 'Přečti si <a href="#text/mauer">Pád Berlínské zdi</a> a <a href="#text/dialekte">text o nářečích</a>.'],
  ['Diskuse a argumentace', ['b2_gesundheitswesen', 'b2_umgangssprache', 'b2_argumentation', 'b2_globalisierung'], 'Gramatika: <a href="#grammar/styl">styl a varianty DE/AT/CH</a>. Na závěr <a href="#zkouska/B2">závěrečný test B2</a> – hodně štěstí!']
];
const weekProgress = w => Math.round(w[1].reduce((s, id) => s + topicProgress(topicById[id]), 0) / w[1].length);
const weekPassed = i => (S.tests[i] || 0) >= 80;
const currentWeek = () => { const i = PLAN.findIndex((w, k) => !weekPassed(k)); return i < 0 ? PLAN.length - 1 : i; };
function renderPlan() {
  const cur = currentWeek();
  app.innerHTML = `
    <div class="page-head"><div class="emoji">🗓️</div><div><h1>Plán na 48 týdnů</h1><p class="muted">Od nuly až k úrovni B2: 12 týdnů na každou úroveň, zhruba 50–100 nových slov a frází týdně. Stačí 20–40 minut denně.</p></div></div>
    <div class="card info"><p>💡 <b>Jak na to:</b> každý týden projdi jeho lekce, poslechni si slovíčka a procvičuj kartičky,
    a nakonec splň <b>test týdne</b> (aspoň 80 %) – pak se odemkne další týden. Opakování kartiček dělej <b>každý den</b> – to je tajemství, proč si slova zapamatuješ.
    A mluv nahlas, i když tě nikdo neslyší!</p></div>
    <div class="plan">${PLAN.map((w, i) => {
      const p = weekProgress(w), done = weekPassed(i), L = PLAN_LEVELS[Math.floor(i / 12)];
      const head = i % 12 ? '' : `<h2 class="level-title"><span class="lvl">${L[0]}</span> ${L[1]} <small class="muted">týdny ${i + 1}–${i + 12}</small></h2><p class="muted">${L[2]}</p>`;
      const dlg = DIALOGS.filter(d => d.week === i + 1);
      return head + `<div class="card plan-week ${i === cur ? 'current' : ''} ${done ? 'done' : ''}">
        <div class="plan-num">${done ? '✓' : i + 1}</div>
        <div class="plan-body"><h3>Týden ${i + 1}: ${w[0]} ${i === cur ? '<span class="now">teď</span>' : ''}</h3>
          <div class="row">${w[1].map(id => { const t = topicById[id]; return `<a class="btn small" href="#topic/${id}">${t.icon} ${esc(t.name)} <small>${topicProgress(t)} %</small></a>`; }).join('')}</div>
          ${dlg.length ? `<div class="row" style="margin-top:8px">${dlg.map(d => `<a class="btn small" href="#dialog/${d.id}">🎭 ${esc(d.title)}${S.dialogs[d.id] != null ? ' ✓' : ''}</a>`).join('')}</div>` : ''}
          <p class="muted" style="margin:8px 0 0">${w[2]}</p>
          <div class="bar"><i style="width:${p}%"></i></div>
          <div class="row" style="justify-content:space-between"><small>procvičeno ${p} %</small>
          <a class="btn small ${done ? '' : 'primary'}" href="#test/${i + 1}">📝 Test týdne${S.tests[i] != null ? ` (${S.tests[i]} %)` : ''}</a></div></div></div>`;
    }).join('')}</div>`;
}

/* ---------- Slovník ---------- */
const fold = s => String(s).toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const headword = w => stripArtRaw(w.no).toLowerCase();
let lexQuery = '';
function renderLexicon() {
  const idx = ALL.map(w => ({ w, k: fold([w.no, w.cz, w.spoken, w.pl || ''].join(' | ')), h: fold(headword(w)), c: fold(w.cz) }));
  app.innerHTML = `
    <div class="page-head"><div class="emoji">📖</div><div><h1>Slovník</h1><p class="muted">${ALL.length} slovíček a frází. Hledej česky i německy – háčky ani přehlásky (ä, ö, ü, ß) psát nemusíš.</p></div></div>
    <input type="search" class="answer-input search" id="lq" placeholder="🔍 např. pes, Hund, děkuji, danke…" autocomplete="off" value="${esc(lexQuery)}">
    <div class="abc">${'abcdefghijklmnopqrstuvwyz'.split('').map(l => `<button data-l="${l}">${l}</button>`).join('')}</div>
    <div id="lres"></div>`;
  const inp = $('#lq'), res = $('#lres');
  const show = (list, label) => {
    res.innerHTML = `<p class="muted">${label}</p><div class="word-list">${list.slice(0, 80).map(w => wordRow(w, true)).join('')}</div>${list.length > 80 ? `<p class="muted center">… a dalších ${list.length - 80}. Zpřesni hledání.</p>` : ''}`;
  };
  const run = () => {
    lexQuery = inp.value; const q = fold(inp.value.trim());
    if (!q) { res.innerHTML = '<p class="muted center">Napiš slovo, nebo klikni na písmeno.</p>'; return; }
    const hits = idx.filter(x => x.k.includes(q));
    hits.sort((a, b) => ((b.h === q || b.c === q) - (a.h === q || a.c === q)) || ((b.h.startsWith(q) || b.c.startsWith(q)) - (a.h.startsWith(q) || a.c.startsWith(q))) || a.h.localeCompare(b.h, 'de'));
    show(hits.map(x => x.w), hits.length ? `Nalezeno: ${hits.length}` : 'Nic jsem nenašla 😕 Zkus jiný tvar slova.');
  };
  let t; inp.oninput = () => { clearTimeout(t); t = setTimeout(run, 150); };
  $$('.abc button').forEach(b => b.onclick = () => {
    inp.value = ''; lexQuery = '';
    const list = ALL.filter(w => fold(headword(w)).startsWith(b.dataset.l) && !isSentence(w)).sort((x, y) => headword(x).localeCompare(headword(y), 'de'));
    show(list, `Na „${b.dataset.l.toUpperCase()}“: ${list.length} slov`);
  });
  run(); inp.focus();
}

/* ---------- Dialogy ---------- */
function renderDialogs() {
  app.innerHTML = `
    <div class="page-head"><div class="emoji">🎭</div><div><h1>Dialogy</h1><p class="muted">Skutečné rozhovory z každodenního života. Poslechni si je, přečti a odpověz na otázky.</p></div></div>
    <a class="card topic-card row" href="#rozhovory" style="margin-bottom:14px"><span class="emoji">💬</span><div><h3 style="margin:0">Rozhovory: teď mluvíš ty</h3><small class="muted">V kavárně, u lékaře, na nádraží… Vybíráš odpovědi a rozhovor pokračuje podle tebe.</small></div></a>
    ${[['', 'Základy (A1–A2)', DIALOGS.filter(d => !d.level)], ['b', 'Pokročilí (B1–B2)', DIALOGS.filter(d => d.level)]].map(([k, title, list]) => `
    <h3 class="section-title">${title}</h3>
    <div class="grid2" style="margin-top:0">${list.map(d => `
      <a class="card topic-card" href="#dialog/${d.id}"><div class="row"><span class="emoji">${d.icon}</span><div>
        <h3 style="margin:0">${esc(d.title)}</h3><div class="no-name">${esc(d.no)}</div></div></div>
        <p class="muted" style="margin:8px 0 0">${esc(d.setting)}</p>
        <small>${d.level ? `<span class="lvl">${d.level}</span>` : `Týden ${d.week}`} · ${d.lines.length} replik${S.dialogs[d.id] != null ? ` · ✓ ${S.dialogs[d.id]}/${d.questions.length}` : ''}</small></a>`).join('')}</div>`).join('')}`;
}
function renderDialog(id) {
  const d = DIALOGS.find(x => x.id === id);
  if (!d) return renderDialogs();
  const speakers = [...new Set(d.lines.map(l => l[0]))];
  let slow = false, token = 0;
  app.innerHTML = `${back('#dialogs', 'Všechny dialogy')}
    <div class="page-head"><div class="emoji">${d.icon}</div><div><h1>${esc(d.title)}</h1><p class="muted"><i>${esc(d.no)}</i> · ${esc(d.setting)}</p></div></div>
    <div class="row" style="margin-bottom:14px"><button class="btn primary" id="playAll">▶️ Přehrát celý dialog</button>
      <button class="btn" id="slow">🐢 Pomalu: ne</button><button class="btn" id="tr">👁️ Ukázat překlad</button></div>
    <p class="muted"><small>Tip: nejdřív poslouchej bez překladu. Kliknutím na repliku uvidíš češtinu jen u ní.</small></p>
    <div class="dialog hide-cz" id="dlg">${d.lines.map((l, i) => `
      <div class="line ${speakers.indexOf(l[0]) % 2 ? 'right' : ''}" data-i="${i}">
        <div class="who">${esc(l[0])}</div>
        <div class="bubble2"><div class="lno">${esc(l[1])} <button class="mini" data-line="${i}" title="Přehrát">🔊</button></div><div class="lcz">${esc(l[2])}</div></div>
      </div>`).join('')}</div>
    ${d.note ? `<p class="note">💡 ${esc(d.note)}</p>` : ''}
    <h3 class="section-title">Rozuměla jsi?</h3>
    <div id="qs">${d.questions.map((q, qi) => `<div class="card qblock" data-q="${qi}"><b>${qi + 1}. ${esc(q[0])}</b>
      <div class="options">${shuffle(q.slice(1)).map(o => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`).join('')}</div>
    <div id="dres"></div>`;
  const lineEl = i => $(`.line[data-i="${i}"]`);
  function sayLine(i, onend) {
    const l = d.lines[i];
    $$('.line').forEach(x => x.classList.remove('speaking')); lineEl(i).classList.add('speaking');
    if (!('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(l[1].replace(/[«»…]/g, ''));
    u.lang = 'de-DE'; const v = pickVoice(); if (v) u.voice = v;
    u.rate = slow ? 0.6 : S.rate; u.pitch = speakers.indexOf(l[0]) % 2 ? 1.35 : 0.9;
    u.onend = u.onerror = () => { lineEl(i) && lineEl(i).classList.remove('speaking'); if (onend) onend(); };
    speechSynthesis.speak(u);
  }
  $$('.mini').forEach(b => b.onclick = e => { e.stopPropagation(); token++; speechSynthesis.cancel(); sayLine(+b.dataset.line); });
  $$('.line').forEach(el => el.onclick = () => el.classList.toggle('show'));
  $('#tr').onclick = () => { const dl = $('#dlg'); dl.classList.toggle('hide-cz'); $('#tr').textContent = dl.classList.contains('hide-cz') ? '👁️ Ukázat překlad' : '🙈 Skrýt překlad'; };
  $('#slow').onclick = () => { slow = !slow; $('#slow').textContent = '🐢 Pomalu: ' + (slow ? 'ano' : 'ne'); };
  $('#playAll').onclick = () => {
    const my = ++token; speechSynthesis.cancel();
    if (!DE_VOICES.length) toast('Nemáš německý hlas – návod je v Profilu.');
    const step = i => { if (my !== token || i >= d.lines.length || !$('#dlg')) return; sayLine(i, () => later(() => step(i + 1), 350)); };
    step(0);
  };
  let answered = 0, correct = 0;
  $$('.qblock').forEach(qb => {
    const q = d.questions[+qb.dataset.q];
    $$('.opt', qb).forEach(b => b.onclick = e => {
      const ok = b.dataset.o === q[1];
      $$('.opt', qb).forEach(x => { x.disabled = true; if (x.dataset.o === q[1]) x.classList.add('correct'); });
      b.classList.add('picked'); if (!ok) b.classList.add('wrong');
      answered++; if (ok) { correct++; addXP(10, e); }
      if (answered === d.questions.length) {
        S.dialogs[d.id] = Math.max(S.dialogs[d.id] || 0, correct); save(); checkAch();
        if (correct === d.questions.length) confetti();
        $('#dres').innerHTML = `<div class="card center" style="margin-top:14px"><h3>${correct === d.questions.length ? 'Perfekt! Rozuměla jsi všemu 🤩' : `Správně ${correct} z ${d.questions.length}`}</h3>
          <div class="row" style="justify-content:center"><a class="btn" href="#dialogs">🎭 Další dialog</a><button class="btn" id="again">🔁 Znovu</button></div></div>`;
        $('#again').onclick = () => router();
      }
    });
  });
}

/* ---------- Hovorová němčina ---------- */
function renderSlang() {
  if (!S.flags.slang) { S.flags.slang = true; addXP(5); }
  app.innerHTML = `
    <div class="page-head"><div class="emoji">💬</div><div><h1>Jak se německy mluví doopravdy</h1><p class="muted">Ve škole tě naučí Hochdeutsch. Na ulici v Berlíně, Vídni nebo Curychu ale uslyšíš tohle.</p></div></div>
    <div class="card info">
      <h3>🤔 Proč se mluvená němčina liší od psané?</h3>
      <p>Spisovná němčina (<b>Hochdeutsch</b>, <i>Standarddeutsch</i>) je jednotná, ale v řeči se slova zkracují a slévají: <b>ich habe → ich hab'</b>, <b>hast du → haste</b>, <b>ein bisschen → 'n bisschen</b>.
      Kromě toho má němčina tři „státní“ varianty: německou, <b>rakouskou</b> a <b>švýcarskou</b>, a spoustu nářečí (bavorština, švábština, saština, švýcarská němčina…).
      Tady najdeš nejčastější hovorové tvary, kterým rozumí každý, a nakonec tabulku rozdílů mezi Německem, Rakouskem a Švýcarskem.</p>
      <a class="btn small aur" href="#spoken">😎 Otestuj se: Spisovně × hovorově</a>
    </div>
    <h3 class="section-title">Spisovně → hovorově</h3>
    <div class="grid2" style="margin-top:0">${SLANG.map(s => `
      <div class="card slang-card">
        <div class="formal"><span class="say">${esc(s[0])}</span></div>
        <div class="arrow">→</div>
        <div class="sp" data-say="${esc(s[1])}" style="cursor:pointer">🔊 ${esc(s[1])}</div>
        <div class="cz">${esc(s[2])}${s[3] ? `<br><small>💡 ${esc(s[3])}</small>` : ''}</div>
      </div>`).join('')}</div>
    <h3 class="section-title">Citoslovce a výplňová slova</h3>
    <div class="chips-wrap">${INTERJ.map(x => `<div class="interj" data-say="${esc(x[2])}"><b>${esc(x[0])}</b> – ${esc(x[1])}<small>„${esc(x[2])}“ 🔊</small></div>`).join('')}</div>
    <h3 class="section-title">🇩🇪 🇦🇹 🇨🇭 Německo, Rakousko, Švýcarsko</h3>
    <div class="card table-wrap"><table>
      <tr>${DIALECTS.head.map(h => `<th>${h}</th>`).join('')}</tr>
      ${DIALECTS.rows.map(r => `<tr>${r.map((c, k) => `<td>${k ? `<span class="say">${esc(c)}</span>` : `<b>${esc(c)}</b>`}</td>`).join('')}</tr>`).join('')}
    </table><small>${DIALECTS.note}</small></div>`;
}

const GOALS = [[20, 'pohodově'], [30, 'běžně'], [50, 'poctivě'], [100, 'intenzivně'], [150, 'naplno'], [200, 'maraton'], [300, 'šampionka'], [500, 'nezastavitelná']];
/* ---------- Gramatika (průvodce po kapitolách) ---------- */
const GRAM_LV = [['A1', 'Úplné základy'], ['A2', 'Základy'], ['B1', 'Mírně pokročilí'], ['B2', 'Pokročilí']];
const gramDone = () => GRAMMAR_GUIDE.filter(g => (S.gram[g.id] || 0) >= 80).length;
function renderGrammar(id, mode) {
  const k = GRAMMAR_GUIDE.findIndex(g => g.id === id);
  if (k < 0) return renderGrammarList();
  const g = GRAMMAR_GUIDE[k];
  if (mode === 'quiz') return grammarQuiz(g);
  S.gramRead[g.id] = 1; save();
  const prev = GRAMMAR_GUIDE[k - 1], next = GRAMMAR_GUIDE[k + 1], best = S.gram[g.id];
  app.innerHTML = `${back('#grammar', 'Všechny kapitoly')}
    <div class="page-head"><div class="emoji">${g.icon}</div><div><h1>${k + 1}. ${esc(g.title)}</h1><p class="muted"><span class="lvl">${g.lv}</span> ${esc(g.desc)}</p></div></div>
    <div class="card gram-body">${g.html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>')}</div>
    <div class="card"><h3 style="margin-top:0">🗣️ Příklady (${g.ex.length})</h3><p class="muted" style="margin-top:0">Klikni na větu a poslechni si ji.</p>
      <ul class="gram-ex">${g.ex.map(([no, cz]) => `<li><button class="play" data-say="${esc(no)}">🔊</button><div><b class="say">${esc(no)}</b><br><small class="muted">${esc(cz)}</small></div></li>`).join('')}</ul></div>
    ${g.mistakes.length ? `<div class="card"><h3 style="margin-top:0">⚠️ Na tohle si dej pozor</h3>
      <div class="table-wrap"><table class="gram-mis"><tr><th>❌ Špatně</th><th>✅ Správně</th><th>Proč</th></tr>
      ${g.mistakes.map(([bad, ok, why]) => `<tr><td class="bad">${esc(bad)}</td><td><span class="say">${esc(ok)}</span></td><td>${esc(why)}</td></tr>`).join('')}</table></div></div>` : ''}
    <div class="card"><h3 style="margin-top:0">✏️ Vyzkoušej si to</h3>
      <p>${g.quiz.length} otázek přímo k této kapitole.${best != null ? ` Tvůj nejlepší výsledek: <b>${best} %</b>${best >= 80 ? ' ✅' : ''}.` : ''}</p>
      <div class="row"><a class="btn primary" href="#grammar/${g.id}/quiz">✏️ Kvíz ke kapitole</a>${g.drills.map(([h, l]) => `<a class="btn" href="${h}">${l}</a>`).join('')}</div></div>
    <div class="row" style="justify-content:space-between">
      ${prev ? `<a class="btn" href="#grammar/${prev.id}">← ${k}. ${esc(prev.title)}</a>` : '<span></span>'}
      ${next ? `<a class="btn aur" href="#grammar/${next.id}">${k + 2}. ${esc(next.title)} →</a>` : ''}</div>`;
}
function renderGrammarList() {
  const n = GRAMMAR_GUIDE.length, done = gramDone();
  let num = 0;
  app.innerHTML = `
    <div class="page-head"><div class="emoji">📐</div><div><h1>Gramatika bez bolení hlavy</h1><p class="muted">${n} kapitol od úplných základů po B2. Každá má vysvětlení, tabulky, příklady k poslechu, časté chyby a vlastní kvíz.</p></div></div>
    <div class="card"><div class="row" style="justify-content:space-between;align-items:center"><div><b>Splněné kvízy: ${done} / ${n}</b><br><small class="muted">Kapitola se počítá jako splněná od 80 %.</small></div>
      <div class="progress" style="flex:1;max-width:320px"><div class="bar"><i style="width:${done / n * 100}%"></i></div></div></div></div>
    ${GRAM_LV.map(([lv, name]) => `<h2 class="level-title"><span class="lvl">${lv}</span> ${name}</h2>
      <div class="grid">${GRAMMAR_GUIDE.map((g, i) => [g, i]).filter(([g]) => g.lv === lv).map(([g, i]) => {
        const best = S.gram[g.id];
        return `<a class="card ex-card gram-card" href="#grammar/${g.id}"><div class="emoji">${g.icon}</div><h3>${i + 1}. ${esc(g.title)}</h3><small>${esc(g.desc)}</small>
          <div class="gram-st">${best != null ? (best >= 80 ? `✅ ${best} %` : `✏️ ${best} %`) : S.gramRead[g.id] ? '👀 přečteno' : ''}</div></a>`;
      }).join('')}</div>`).join('')}
    <h2 class="level-title">🧰 Příručka a cvičení</h2>
    <details class="card"><summary>📋 Tabulka nepravidelných sloves (${VERB_FORMS.length})</summary>
      <div class="table-wrap"><table><tr><th>Infinitiv</th><th>er / sie / es</th><th>Präteritum</th><th>Perfekt</th><th>Česky</th></tr>
      ${VERB_FORMS.map(v => `<tr>${v.slice(0, 4).map(f => `<td><span class="say">${esc(f)}</span></td>`).join('')}<td>${esc(v[4])}</td></tr>`).join('')}
      </table></div></details>
    <div class="row"><a class="btn primary" href="#gram">📐 Gramatická cvičení</a><a class="btn" href="#plural">🔢 Množné číslo</a><a class="btn" href="#build">🧱 Skládání vět</a><a class="btn" href="#order">🔀 Slovosled</a><a class="btn" href="#verbs">🔁 Slovesné tvary</a><a class="btn" href="#def">🎯 Člen v pádech</a><a class="btn" href="#gender">🏷️ der/die/das</a></div>`;
}
function grammarQuiz(g) {
  const qs = shuffle(g.quiz.slice()).map(([q, ans, wrong, hint, explain]) => ({
    prompt: `<div class="label">${esc(g.title)}</div><div class="q">${q.includes('___') ? gapHTML(q) : esc(q)}</div><div class="muted">${esc(hint)}</div>`,
    fixed: true, options: shuffle([ans, ...wrong]), answer: ans, wrong: [], explain: esc(explain),
    sayAfter: q.includes('___') && !/[→=]/.test(q) ? q.replace('___', ans).replace(/\s*\(.*?\)\s*$/, '') : null
  }));
  const k = GRAMMAR_GUIDE.indexOf(g), next = GRAMMAR_GUIDE[k + 1];
  mcGame({ title: 'Kvíz: ' + g.title, questions: qs, again: `#grammar/${g.id}/quiz`, xpPer: 10, backTo: [`#grammar/${g.id}`, 'Zpět ke kapitole'],
    onEnd: (s, t) => { const p = Math.round(s / t * 100); S.gram[g.id] = Math.max(S.gram[g.id] || 0, p); save(); checkAch(); },
    extra: (s, t) => `<p><a class="btn" href="#grammar/${g.id}">📖 Zpět ke kapitole</a>${next && s / t >= .8 ? ` <a class="btn aur" href="#grammar/${next.id}">Další kapitola: ${esc(next.title)} →</a>` : ''}</p>` });
}

/* ---------- Výslovnost ---------- */
function renderPron() {
  app.innerHTML = `
    <div class="page-head"><div class="emoji">👄</div><div><h1>Výslovnost</h1><p class="muted">Němčina se čte skoro tak, jak se píše – stačí znát pár pravidel. Klikni na příklady.</p></div></div>
    <div class="card info"><p>🎵 Pro Čechy je německá výslovnost příjemně snadná: přízvuk je většinou na první slabice jako v češtině. Pozor hlavně na <b>délku samohlásek</b>, <b>ü, ö</b>, <b>ei × ie</b> a dvě různá <b>ch</b>.
    Hlas v aplikaci pochází z tvého prohlížeče. ${DE_VOICES.length ? '✅ Německý hlas máš.' : '⚠️ Německý hlas zatím nemáš – návod je v <a href="#profile">Profilu</a>.'}</p></div>
    <div class="grid" style="margin-top:14px">${PRON.map(p => `
      <div class="card pron-card"><div class="sym">${esc(p[0])}</div><div>${esc(p[1])}</div>
      <div class="ex">${p[2].map(e => `<button data-say="${esc(e[0])}">🔊 ${esc(e[0])}<small>${esc(e[1])}</small></button>`).join('')}</div></div>`).join('')}</div>`;
}

/* ---------- Kultura ---------- */
function renderCulture() {
  if (!S.flags.culture) { S.flags.culture = true; addXP(5); }
  app.innerHTML = `
    <div class="page-head"><div class="emoji">🏰</div><div><h1>Německo, Rakousko a Švýcarsko</h1><p class="muted">Jazyk je i kultura. Tohle tě učebnice nenaučí.</p></div></div>
    <div class="grid2" style="margin-top:0">${CULTURE.map(c => `
      <div class="card culture-card"><div class="row"><span class="emoji">${c.icon}</span><div><h3 style="margin:0">${esc(c.title)}</h3>
      <div class="no say">${esc(c.no)}</div></div></div><p>${esc(c.text)}</p></div>`).join('')}</div>
    <h3 class="section-title">Doporučené zdroje</h3>
    <div class="grid2" style="margin-top:0">${RESOURCES.map(r => `<a class="card topic-card" href="${r[1]}" target="_blank" rel="noopener"><h3>🔗 ${esc(r[0])}</h3><small>${esc(r[2])}</small></a>`).join('')}</div>`;
}

/* =========================================================
   ČTENÍ, MOJE SLOVÍČKA, SEŠIT CHYB, ČÍSLA, ZVUKY
   ========================================================= */
function questionBlocks(questions) {
  return questions.map((q, qi) => `<div class="card qblock" data-q="${qi}"><b>${qi + 1}. ${esc(q[0])}</b>
    <div class="options">${shuffle(q.slice(1)).map(o => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`).join('');
}
function bindQuestions(questions, finish) {
  let answered = 0, correct = 0;
  $$('.qblock').forEach(qb => {
    const q = questions[+qb.dataset.q];
    $$('.opt', qb).forEach(b => b.onclick = e => {
      const ok = b.dataset.o === q[1];
      $$('.opt', qb).forEach(x => { x.disabled = true; if (x.dataset.o === q[1]) x.classList.add('correct'); });
      b.classList.add('picked'); if (!ok) b.classList.add('wrong');
      answered++; if (ok) { correct++; addXP(10, e); }
      if (answered === questions.length) finish(correct);
    });
  });
}

/* ---------- Čtení ---------- */
function renderReading() {
  const card = t => {
    const r = S.reads[t.id];
    return `<a class="card topic-card read-card" href="#text/${t.id}">
      ${t.art ? `<div class="thumb">${ART[t.art]}</div>` : ''}
      <div class="row"><span class="emoji">${t.icon}</span><div><h3 style="margin:0">${esc(t.title)}</h3><div class="no-name">${esc(t.no)}</div></div></div>
      <p class="muted" style="margin:8px 0 4px">${esc(t.intro)}</p>
      <small><span class="lvl">${t.level}</span> ${t.paras.flat().length} vět${r != null ? ` · ✓ ${r}/${t.questions.length}` : ''}</small></a>`;
  };
  app.innerHTML = `
    <div class="page-head"><div class="emoji">📖</div><div><h1>Čtení</h1><p class="muted">Krátké texty v jednoduché němčině. Klikni na větu a uvidíš překlad, nebo si nech celý text přečíst nahlas.</p></div></div>
    <h3 class="section-title">🏰 Pověsti a legendy</h3>
    <div class="grid2" style="margin-top:0">${TEXTS.filter(t => t.kind === 'legend').map(card).join('')}</div>
    <h3 class="section-title">☕ Ze života</h3>
    <div class="grid2" style="margin-top:0">${TEXTS.filter(t => t.kind === 'life').map(card).join('')}</div>
    <h3 class="section-title">📰 Pokročilejší texty (B1–B2)</h3>
    <p class="muted" style="margin-top:-6px">Články, komentáře a e-maily, jaké potkáš v německých novinách i v práci.</p>
    <div class="grid2" style="margin-top:0">${TEXTS.filter(t => t.kind === 'adv').map(card).join('')}</div>`;
}
function renderText(id) {
  const t = TEXTS.find(x => x.id === id);
  if (!t) return renderReading();
  const sents = [];
  const parasHTML = t.paras.map(p => `<p class="para">${p.map(s => {
    const i = sents.push(s) - 1;
    return `<span class="sent" data-i="${i}">${esc(s[0])}<span class="scz">${esc(s[1])}</span></span>`;
  }).join(' ')}</p>`).join('');
  let slow = false, token = 0, running = false;
  app.innerHTML = `${back('#cteni', 'Všechny texty')}
    ${t.art ? `<div class="art-wrap">${ART[t.art]}</div>` : ''}
    <div class="page-head"><div class="emoji">${t.icon}</div><div><h1>${esc(t.title)}</h1><p class="muted"><i>${esc(t.no)}</i> · úroveň <span class="lvl">${t.level}</span></p></div></div>
    <div class="row" style="margin-bottom:10px"><button class="btn primary" id="readAll">▶️ Přečíst nahlas</button>
      <button class="btn" id="slow">🐢 Pomalu: ne</button><button class="btn" id="tr">👁️ Ukázat celý překlad</button></div>
    <p class="muted"><small>Tip: nejdřív zkus číst sama. Kliknutím na větu uvidíš její překlad a uslyšíš ji.</small></p>
    <div class="card reader" id="reader">${parasHTML}</div>
    <div class="card" style="margin-top:14px"><h3 style="margin-top:0">🔑 Slovíčka z textu</h3>
      <div class="chips-wrap">${t.gloss.map(g => `<div class="interj" data-say="${esc(g[0])}"><b>${esc(g[0])}</b> – ${esc(g[1])} 🔊</div>`).join('')}</div></div>
    ${t.note ? `<p class="note">💡 ${esc(t.note)}</p>` : ''}
    <h3 class="section-title">Rozuměla jsi?</h3>
    <div id="qs">${questionBlocks(t.questions)}</div>
    <div id="dres"></div>`;
  const clean = s => s.replace(/^[A-ZÄÖÜ][a-zäöüß]+: /, '').replace(/[«»„“–]/g, ' ').replace(/😊/g, '');
  const stopAll = () => { token++; running = false; speechSynthesis.cancel(); $('#readAll').textContent = '▶️ Přečíst nahlas'; };
  function say(i, onend) {
    $$('.sent').forEach(x => x.classList.remove('speaking'));
    const el = $(`.sent[data-i="${i}"]`);
    if (!el || !('speechSynthesis' in window)) return;
    el.classList.add('speaking');
    const u = new SpeechSynthesisUtterance(clean(sents[i][0]));
    u.lang = 'de-DE'; const v = pickVoice(); if (v) u.voice = v;
    u.rate = slow ? 0.6 : S.rate;
    u.onend = u.onerror = () => { el.classList.remove('speaking'); if (onend) onend(); };
    speechSynthesis.speak(u);
  }
  $$('.sent').forEach(el => el.onclick = () => { el.classList.toggle('show'); stopAll(); say(+el.dataset.i); });
  $('#tr').onclick = () => { const r = $('#reader'); r.classList.toggle('show-cz'); $('#tr').textContent = r.classList.contains('show-cz') ? '🙈 Skrýt překlad' : '👁️ Ukázat celý překlad'; };
  $('#slow').onclick = () => { slow = !slow; $('#slow').textContent = '🐢 Pomalu: ' + (slow ? 'ano' : 'ne'); };
  $('#readAll').onclick = () => {
    if (running) return stopAll();
    if (!('speechSynthesis' in window)) return toast('Tvůj prohlížeč neumí přehrávat řeč 😢');
    stopAll(); const my = token; running = true; $('#readAll').textContent = '⏹️ Zastavit';
    const step = i => {
      if (my !== token || !$('#reader')) return;
      if (i >= sents.length) return stopAll();
      say(i, () => later(() => step(i + 1), 300));
    };
    step(0);
  };
  bindQuestions(t.questions, correct => {
    if (S.reads[t.id] == null) addXP(15);
    S.reads[t.id] = Math.max(S.reads[t.id] || 0, correct); save(); checkAch();
    const all = correct === t.questions.length;
    if (all) confetti();
    const next = TEXTS[(TEXTS.indexOf(t) + 1) % TEXTS.length];
    $('#dres').innerHTML = `<div class="card center" style="margin-top:14px"><h3>${all ? 'Perfekt! Rozuměla jsi všemu 🤩' : `Správně ${correct} z ${t.questions.length}`}</h3>
      <p class="muted">Za přečtení textu máš bonus +15 XP (jen poprvé).</p>
      <div class="row" style="justify-content:center"><a class="btn primary" href="#text/${next.id}">➡️ Další: ${esc(next.title)}</a><a class="btn" href="#cteni">📖 Všechny texty</a></div></div>`;
  });
}

/* ---------- Moje slovíčka ---------- */
function renderMine() {
  const mine = ALL.filter(w => w.topic === 'moje'), favs = ALL.filter(w => w.topic !== 'moje' && isFav(w.id));
  const n = mine.length + favs.length;
  app.innerHTML = `${back()}
    <div class="page-head"><div class="emoji">⭐</div><div><h1>Moje slovíčka</h1><p class="muted">Přidej slova, která potkáš ve filmu, v práci nebo od kamarádů. Hvězdičkou ☆ u kteréhokoli slovíčka v lekcích si ho sem uložíš taky.</p></div></div>
    <form class="card account-form" id="addForm" style="max-width:none">
      <h3 style="margin:0">➕ Přidat slovíčko</h3>
      <div class="form-grid">
        <input class="field" id="fNo" placeholder="Německy, např. der Elch" required autocomplete="off">
        <input class="field" id="fCz" placeholder="Česky, např. los" required autocomplete="off">
        <input class="field" id="fPron" placeholder="Výslovnost (nepovinné)" autocomplete="off">
        <input class="field" id="fNote" placeholder="Poznámka (nepovinné)" autocomplete="off">
      </div>
      <div class="row"><button class="btn primary" type="submit">➕ Přidat</button><button class="btn small" type="button" id="fSay">🔊 Poslechnout</button></div>
    </form>
    ${n ? `<div class="row" style="margin:14px 0"><b>Procvičit (${n}):</b><a class="btn primary" href="#flash/mine">🃏 Kartičky</a><a class="btn" href="#quiz/mine">🎯 Kvíz</a><a class="btn" href="#write/mine">✍️ Psaní</a><a class="btn" href="#listen/mine">👂 Poslech</a></div>` : ''}
    <h3 class="section-title">Moje vlastní (${mine.length})</h3>
    ${mine.length ? `<div class="word-list">${mine.map(w => wordRow(w)).join('')}</div>` : '<p class="muted">Zatím žádná. Přidej první nahoře.</p>'}
    <h3 class="section-title">Oblíbená z lekcí (${favs.length})</h3>
    ${favs.length ? `<div class="word-list">${favs.map(w => wordRow(w, true)).join('')}</div>` : '<p class="muted">U slovíček v lekcích nebo ve slovníku klikni na ☆.</p>'}`;
  $('#addForm').onsubmit = e => {
    e.preventDefault();
    const no = $('#fNo').value.trim(), cz = $('#fCz').value.trim();
    if (!no || !cz) return;
    const dup = ALL.find(w => w.no.toLowerCase() === no.toLowerCase());
    if (dup && !confirm(`„${dup.no}“ už v aplikaci je (${dup.cz}). Přidat i tak?`)) return;
    S.custom.push({ id: 'moje:' + Date.now().toString(36), no, cz, pron: $('#fPron').value.trim(), note: $('#fNote').value.trim() });
    rebuildCustom(); save(); addXP(2); toast('⭐ Přidáno do Mých slovíček'); router();
  };
  $('#fSay').onclick = () => { const v = $('#fNo').value.trim(); if (v) speak(v); };
}

/* ---------- Sešit chyb ---------- */
function renderMistakes() {
  const list = mistakeWords();
  const fixed = Object.values(S.words).filter(w => w.bad > 0 && w.box >= 3).length;
  app.innerHTML = `${back()}
    <div class="page-head"><div class="emoji">❌</div><div><h1>Sešit chyb</h1><p class="muted">Sem se samo zapíše každé slovo, ve kterém uděláš chybu. Když ho potom několikrát po sobě zvládneš, ze sešitu zmizí.</p></div></div>
    <div class="card row" style="margin-bottom:14px;justify-content:space-between">
      <div><b style="font-size:1.4rem">${list.length}</b> slov k opravě · <b style="color:var(--green)">${fixed}</b> už opraveno 🩹</div>
      ${list.length ? `<div class="row"><a class="btn primary" href="#flash/mistakes">🃏 Kartičky</a><a class="btn" href="#quiz/mistakes">🎯 Kvíz</a><a class="btn" href="#write/mistakes">✍️ Psaní</a><a class="btn" href="#listen/mistakes">👂 Poslech</a></div>` : ''}
    </div>
    ${list.length ? `<div class="word-list">${list.map(w => wordRow(w, true).replace('<div class="wtxt">', `<div class="wtxt"><span class="badbadge">❌ ${S.words[w.id].bad}×</span>`)).join('')}</div>`
      : '<div class="card center"><h3>Sešit je prázdný 🎉</h3><p class="muted">Buď zatím nemáš žádné chyby, nebo jsi všechny opravila. Super gemacht!</p></div>'}`;
}

/* ---------- Čísla, ceny, hodiny, data ---------- */
const DE_ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const DE_TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
/* jednotky před desítkami: 25 = fünfundzwanzig (jako „pětadvacet“) */
function deNum(n) {
  if (n < 20) return DE_ONES[n];
  if (n < 100) { const o = n % 10; return (o ? (o === 1 ? 'ein' : DE_ONES[o]) + 'und' : '') + DE_TENS[n / 10 | 0]; }
  if (n < 1000) { const h = n / 100 | 0, r = n % 100; return (h === 1 ? 'einhundert' : DE_ONES[h] + 'hundert') + (r ? (r === 1 ? 'eins' : deNum(r)) : ''); }
  const k = n / 1000 | 0, r = n % 1000;
  return (k === 1 ? 'eintausend' : deNum(k) + 'tausend') + (r ? (r === 1 ? 'eins' : deNum(r)) : '');
}
/* roky 1100–1999 se čtou po stovkách: 1989 = neunzehnhundertneunundachtzig */
const deYear = y => (y >= 1100 && y < 2000 ? deNum(y / 100 | 0) + 'hundert' + (y % 100 ? deNum(y % 100) : '') : deNum(y));
const hourWord = h => (h === 1 ? 'eins' : deNum(h));
function deTime(h, m) {
  const n = h % 12 + 1;
  return {
    0: deNum(h) + ' Uhr', 5: 'fünf nach ' + hourWord(h), 10: 'zehn nach ' + hourWord(h), 15: 'Viertel nach ' + hourWord(h),
    20: 'zwanzig nach ' + hourWord(h), 25: 'fünf vor halb ' + hourWord(n), 30: 'halb ' + hourWord(n), 35: 'fünf nach halb ' + hourWord(n),
    40: 'zwanzig vor ' + hourWord(n), 45: 'Viertel vor ' + hourWord(n), 50: 'zehn vor ' + hourWord(n), 55: 'fünf vor ' + hourWord(n)
  }[m].replace(/^eins Uhr$/, 'ein Uhr');
}
const DE_ORD = ['erste', 'zweite', 'dritte', 'vierte', 'fünfte', 'sechste', 'siebte', 'achte', 'neunte'];
const deOrd = d => (d < 10 ? DE_ORD[d - 1] : d < 20 ? deNum(d) + 'te' : deNum(d) + 'ste');
const DE_MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const CZ_MONTHS = ['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'];
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const swapDigits = n => +String(n).replace(/(\d)(\d)$/, '$2$1');
const eur = c => { const e = c / 100 | 0, ct = c % 100; return ct ? `${deNum(e)} Euro ${deNum(ct)}` : `${deNum(e)} Euro`; };
const eurShow = c => (c / 100).toFixed(2).replace('.', ',') + ' €';
const wrapH = h => ((h - 1 + 12) % 12) + 1;
const NUM_MODES = {
  n1: { icon: '1️⃣', name: 'Čísla 0–100', desc: 'dreizehn × dreißig, einundzwanzig, siebzig…', gen: () => rnd(0, 100),
    show: v => String(v), say: v => deNum(v), near: v => [swapDigits(v), v + 10, v - 10, v + 1, v - 1].filter(x => x >= 0 && x <= 100) },
  n2: { icon: '🔢', name: 'Velká čísla a roky', desc: 'hundert…, tausend, neunzehnhundertneunundachtzig', gen: () => [rnd(101, 999), rnd(1001, 9999), rnd(1950, 2030)][rnd(0, 2)],
    show: v => String(v), say: v => (v >= 1950 && v <= 2030 ? deYear(v) : deNum(v)), near: v => [swapDigits(v), v + 100, v - 100, v + 10, v + 1000].filter(x => x > 100 && x < 10000) },
  eur: { icon: '💶', name: 'Ceny v eurech', desc: 'Kolik to stojí? 3,49 € = drei Euro neunundvierzig.', gen: () => [rnd(1, 99) * 100, rnd(100, 2999), rnd(1, 40) * 100 + 99][rnd(0, 2)],
    show: eurShow, say: eur, near: v => [v + 100, v - 100, v + 10, v - 1, swapDigits(v)].filter(x => x > 0) },
  zeit: { icon: '🕒', name: 'Kolik je hodin?', desc: 'halb vier = 3:30! Viertel nach, fünf vor halb…', gen: () => ({ h: rnd(1, 12), m: 5 * rnd(0, 11) }),
    show: v => `${v.h}:${String(v.m).padStart(2, '0')}`, say: v => deTime(v.h, v.m),
    near: v => [{ h: wrapH(v.h + 1), m: v.m }, { h: wrapH(v.h - 1), m: v.m }, { h: v.h, m: (v.m + 30) % 60 }, { h: v.h, m: (v.m + 10) % 60 }, { h: v.h, m: (v.m + 50) % 60 }] },
  datum: { icon: '📅', name: 'Data', desc: 'der siebte Dezember, der einundzwanzigste Mai…', gen: () => ({ d: rnd(1, 31), mo: rnd(0, 11) }),
    show: v => `${v.d}. ${CZ_MONTHS[v.mo]}`, say: v => `der ${deOrd(v.d)} ${DE_MONTHS[v.mo]}`,
    near: v => [{ d: v.d, mo: (v.mo + 1) % 12 }, { d: v.d % 31 + 1, mo: v.mo }, { d: (v.d + 9) % 31 + 1, mo: v.mo }, { d: v.d, mo: (v.mo + 11) % 12 }] }
};
function renderNumbers(mode) {
  const M = NUM_MODES[mode];
  if (!M) {
    const ex = [[3, 0], [3, 15], [3, 20], [3, 30], [3, 35], [3, 45], [3, 55]];
    app.innerHTML = `${back()}
      <div class="page-head"><div class="emoji">🔢</div><div><h1>Čísla a čas</h1><p class="muted">Ceny, hodiny a data uslyšíš v Německu každý den. Poslouchej a vyber správně.</p></div></div>
      <div class="grid">${Object.entries(NUM_MODES).map(([k, m]) => `<a class="card ex-card" href="#tall/${k}"><div class="emoji">${m.icon}</div><h3>${m.name}</h3><small>${m.desc}</small></a>`).join('')}</div>
      <div class="grid2">
        <div class="card"><h3 style="margin-top:0">🕒 Jak se německy říká čas</h3>
          <div class="table-wrap"><table>${ex.map(([h, m]) => `<tr><td><b>${h}:${String(m).padStart(2, '0')}</b></td><td><span class="say">${deTime(h, m)}</span></td></tr>`).join('')}</table></div>
          <small><b>halb vier</b> = půl čtvrté = 3:30, stejně jako v češtině! Na nádraží a v rádiu uslyšíš „digitální“ čas: 15:30 = <span class="say">fünfzehn Uhr dreißig</span>. V Rakousku a jižním Německu se říká i <span class="say">Viertel vier</span> (3:15) a <span class="say">drei viertel vier</span> (3:45).</small></div>
        <div class="card"><h3 style="margin-top:0">🔢 Čísla v kostce</h3>
          <p style="margin:0">Jednotky jdou <b>před</b> desítkami a spojí se <b>und</b>, jako české „pětadvacet“: <span class="say">fünfundzwanzig</span> (25), <span class="say">zweiundvierzig</span> (42). Píše se to dohromady jako jedno slovo.</p>
          <p>Pozor na <span class="say">dreizehn</span> (13) × <span class="say">dreißig</span> (30), <span class="say">sechzehn</span> (16, bez -s!), <span class="say">siebzehn</span> (17, bez -en!).</p>
          <p style="margin:0">Roky do roku 1999 se čtou po stovkách: 1989 = <span class="say">neunzehnhundertneunundachtzig</span>. Od roku 2000 normálně: 2025 = <span class="say">zweitausendfünfundzwanzig</span>. Desetinná čárka: 3,5 = <span class="say">drei Komma fünf</span>.</p></div>
      </div>`;
    return;
  }
  const qs = Array.from({ length: 10 }, () => {
    const v = M.gen(), ans = M.show(v), seen = new Set([ans]), others = [];
    for (const x of [...shuffle(M.near(v)), ...Array.from({ length: 20 }, M.gen)]) {
      const s = M.show(x); if (!seen.has(s)) { seen.add(s); others.push(x); }
      if (others.length >= 3) break;
    }
    const said = M.say(v);
    if (Math.random() < .7) return {
      prompt: `<div class="label">Poslechni si a vyber</div>
        <div class="row" style="justify-content:center;margin:14px 0"><button class="play big" data-say="${esc(said)}">🔊</button>
        <button class="play" data-say="${esc(said)}" data-rate="0.55" title="Pomalu">🐢</button></div>`,
      answer: ans, wrong: others.map(M.show), explain: '🗣️ ' + esc(said),
      onShow: () => later(() => speak(said), 300)
    };
    return { prompt: `<div class="label">Jak se to řekne německy?</div><div class="q">${esc(ans)}</div>`, answer: said, wrong: others.map(M.say), sayAfter: said };
  });
  mcGame({ title: M.name, questions: qs, again: '#tall/' + mode, xpPer: 10,
    onEnd: (s, t) => { if (s === t) { S.flags.numPerfect = true; checkAch(); } } });
}

/* ---------- Těžké zvuky ---------- */
function renderSounds(arg) {
  if (arg === 'test') {
    const qs = Array.from({ length: 10 }, () => {
      const g = SOUND_PAIRS[rnd(0, SOUND_PAIRS.length - 1)], pair = g.pairs[rnd(0, g.pairs.length - 1)], w = pair[rnd(0, 1)];
      const label = x => `${x[0]} – ${x[1]}`;
      return {
        prompt: `<div class="label">Které slovo slyšíš? <small>(${esc(g.title)})</small></div>
          <div class="row" style="justify-content:center;margin:14px 0"><button class="play big" data-say="${esc(w[0])}">🔊</button>
          <button class="play" data-say="${esc(w[0])}" data-rate="0.55" title="Pomalu">🐢</button></div>`,
        fixed: true, options: shuffle(pair.map(label)), answer: label(w), wrong: [], explain: esc(g.tip),
        onShow: () => later(() => speak(w[0], 0.8), 300)
      };
    });
    mcGame({ title: 'Těžké zvuky', questions: qs, again: '#lyder/test', xpPer: 8,
      onEnd: (s, t) => { if (s === t) { S.flags.soundPerfect = true; checkAch(); } } });
    if (!DE_VOICES.length) $('#fb').innerHTML = '<small>⚠️ Bez německého hlasu tohle cvičení nefunguje dobře. Návod je v <a href="#profile">Profilu</a>.</small>';
    return;
  }
  app.innerHTML = `${back()}
    <div class="page-head"><div class="emoji">🎧</div><div><h1>Těžké zvuky</h1><p class="muted">Dvojice slov, která se liší jen jedním zvukem. Nejdřív si je poslechni, pak zkus test, jestli je rozeznáš.</p></div></div>
    <a class="btn primary" href="#lyder/test" style="margin-bottom:14px">▶️ Spustit test (10 otázek)</a>
    <div class="grid2" style="margin-top:0">${SOUND_PAIRS.map(g => `<div class="card"><h3 style="margin:0 0 4px">${esc(g.title)}</h3><p class="muted" style="margin:0 0 10px">${esc(g.tip)}</p>
      ${g.pairs.map(p => `<div class="pair">${p.map(w => `<button class="interj" data-say="${esc(w[0])}" data-rate="0.8"><b>${esc(w[0])}</b> – ${esc(w[1])} 🔊</button>`).join('<span class="vs">×</span>')}</div>`).join('')}</div>`).join('')}</div>
    <p class="muted"><small>Hlas z prohlížeče není dokonalý: nejlépe zní přirozené hlasy v Edge (Katja, Conrad) nebo Google Deutsch v Chromu.</small></p>`;
}

/* =========================================================
   POSLECH BEZ RUKOU, ROZHOVORY, PŘEKLAD VĚT, GRAMATIKA, ZKOUŠKA
   ========================================================= */
const czVoice = () => ('speechSynthesis' in window ? speechSynthesis.getVoices().find(v => /^cs/i.test(v.lang)) : null);
function speakP(text, lang = 'de-DE', rate) {
  return new Promise(res => {
    if (!('speechSynthesis' in window)) return res();
    const u = new SpeechSynthesisUtterance(ttsClean(text));
    u.lang = lang; u.rate = rate || S.rate;
    const v = lang === 'de-DE' ? pickVoice() : czVoice(); if (v) u.voice = v;
    let done = false; const fin = () => { if (!done) { done = true; res(); } };
    u.onend = u.onerror = fin; setTimeout(fin, 4000 + text.length * 180);
    speechSynthesis.speak(u);
  });
}
const wait = ms => new Promise(r => later(r, ms));

/* ---------- Poslech bez rukou ---------- */
function renderHandsfree() {
  const st = S.hf || (S.hf = { dir: 'no', pause: 3, rep: true, n: 20 });
  app.innerHTML = `${back()}
    <div class="page-head"><div class="emoji">🎧</div><div><h1>Poslech bez rukou</h1><p class="muted">Pusť si to do sluchátek cestou, při vaření nebo na procházce. Aplikace řekne slovo německy, nechá ti chvilku na odpověď a pak řekne překlad.</p></div></div>
    <div class="card hf-set">
      <label>Co poslouchat: ${selectHTML().replace('id="sel"', 'id="hfSel"')}</label>
      <label>Směr: <select id="hfDir"><option value="no">německy → česky</option><option value="cz">česky → německy</option></select></label>
      <label>Pauza na přemýšlení: <select id="hfPause">${[2, 3, 5, 8].map(s => `<option value="${s}">${s} s</option>`).join('')}</select></label>
      <label>Počet slov: <select id="hfN">${[10, 20, 50, 100].map(s => `<option value="${s}">${s}</option>`).join('')}</select></label>
      <label><input type="checkbox" id="hfRep"> Němčinu zopakovat pomalu</label>
    </div>
    <div class="card hf-card" id="hf">
      <div class="hf-no" id="hfNo">🎧</div><div class="hf-cz" id="hfCz">Nastav si poslech a zmáčkni Start.</div>
      <div class="bar" style="margin:14px 0 6px"><i id="hfBar" style="width:0"></i></div><small class="muted" id="hfCnt"></small>
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn primary" id="hfGo">▶️ Start</button><button class="btn" id="hfSkip" disabled>⏭️ Další</button></div>
    </div>
    <p class="muted"><small>💡 Obrazovka zůstane rozsvícená, aby poslech nepřestal. ${czVoice() ? '' : '⚠️ Nemáš český hlas, překlad nemusí znít dobře. Zvol raději směr „česky → německy“ nebo jen sleduj text.'}</small></p>`;
  $('#hfSel').value = S.sel; $('#hfDir').value = st.dir; $('#hfPause').value = st.pause; $('#hfN').value = st.n; $('#hfRep').checked = st.rep;
  const store = () => { st.dir = $('#hfDir').value; st.pause = +$('#hfPause').value; st.n = +$('#hfN').value; st.rep = $('#hfRep').checked; S.sel = $('#hfSel').value; save(); };
  $$('.hf-set select, .hf-set input').forEach(el => el.onchange = store);
  let running = false, paused = false, skip = false, lock = null, heard = 0;
  const alive = () => $('#hf') && running;
  const pauseWait = async () => { while (paused && alive()) await wait(250); };
  const nap = async ms => { const end = Date.now() + ms; while (Date.now() < end && alive() && !skip) await wait(100); };
  async function run() {
    const items = sample(getPool($('#hfSel').value), st.n);
    try { lock = await navigator.wakeLock?.request('screen'); } catch { lock = null; }
    addEventListener('hashchange', () => { try { lock && lock.release(); } catch { /* nic */ } }, { once: true });
    for (let i = 0; i < items.length && alive(); i++) {
      await pauseWait(); skip = false;
      const w = items[i];
      $('#hfBar').style.width = (i / items.length * 100) + '%'; $('#hfCnt').textContent = `${i + 1} / ${items.length}`;
      const first = st.dir === 'no' ? w.no : w.cz;
      $('#hfNo').textContent = first; $('#hfCz').textContent = '…'; $('#hfCz').classList.add('wait');
      if (st.dir === 'no') { await speakP(w.no); if (st.rep && !skip) { await nap(700); await speakP(w.no, 'de-DE', 0.6); } }
      else await speakP(w.cz, 'cs-CZ', 1);
      await nap(st.pause * 1000); if (!alive()) break;
      const second = st.dir === 'no' ? w.cz : w.no;
      $('#hfCz').textContent = second; $('#hfCz').classList.remove('wait');
      if (!skip) {
        if (st.dir === 'no') await speakP(w.cz, 'cs-CZ', 1);
        else { await speakP(w.no); if (st.rep && !skip) { await nap(700); await speakP(w.no, 'de-DE', 0.6); } }
      }
      heard++; await nap(1300);
    }
    if ($('#hf')) {
      $('#hfBar').style.width = '100%';
      if (heard) { addXP(heard); S.flags.hf = (S.flags.hf || 0) + heard; save(); checkAch(); }
      $('#hfNo').textContent = '🎉'; $('#hfCz').classList.remove('wait');
      $('#hfCz').textContent = heard ? `Hotovo! Slyšela jsi ${heard} slov (+${heard} XP).` : 'Zastaveno.';
      $('#hfGo').textContent = '▶️ Znovu'; $('#hfSkip').disabled = true;
    }
    running = false; paused = false; heard = 0;
    try { lock && lock.release(); } catch { /* nic */ }
  }
  $('#hfGo').onclick = () => {
    if (!running) { running = true; $('#hfGo').textContent = '⏸️ Pauza'; $('#hfSkip').disabled = false; run(); return; }
    paused = !paused; $('#hfGo').textContent = paused ? '▶️ Pokračovat' : '⏸️ Pauza';
    if (paused) speechSynthesis.cancel();
  };
  $('#hfSkip').onclick = () => { skip = true; speechSynthesis.cancel(); };
}

/* ---------- Rozhovory na výběr ---------- */
function renderRoleplays() {
  app.innerHTML = `${back('#dialogs', 'Dialogy')}
    <div class="page-head"><div class="emoji">💬</div><div><h1>Rozhovory</h1><p class="muted">Tentokrát mluvíš ty. Němec, Rakušanka nebo Švýcar ti něco řekne a ty vybereš odpověď. Podle toho, co zvolíš, pokračuje rozhovor dál.</p></div></div>
    <div class="grid2" style="margin-top:0">${ROLEPLAYS.map(r => `
      <a class="card topic-card" href="#rozhovor/${r.id}"><div class="row"><span class="emoji">${r.icon}</span><div>
        <h3 style="margin:0">${esc(r.title)}</h3><div class="no-name">${esc(r.no)}</div></div></div>
        <p class="muted" style="margin:8px 0 4px">${esc(r.setting)}</p>
        <small><span class="lvl">${r.level}</span>${S.roles[r.id] != null ? ` · ✓ napoprvé správně ${S.roles[r.id]} %` : ''}</small></a>`).join('')}</div>`;
}
function renderRoleplay(id) {
  const r = ROLEPLAYS.find(x => x.id === id);
  if (!r) return renderRoleplays();
  let first = 0, total = 0, missed = false;
  app.innerHTML = `${back('#rozhovory', 'Všechny rozhovory')}
    <div class="page-head"><div class="emoji">${r.icon}</div><div><h1>${esc(r.title)}</h1><p class="muted"><i>${esc(r.no)}</i> · ${esc(r.setting)}</p></div></div>
    <div class="row" style="margin-bottom:10px"><button class="btn" id="hint">👁️ Česky: ne</button><button class="btn" id="restart">🔁 Začít znovu</button></div>
    <div class="dialog hide-cz" id="chat"></div>
    <div id="choices"></div><div class="feedback" id="rfb"></div><div id="rres"></div>`;
  const chat = $('#chat');
  chat.onclick = e => { const l = e.target.closest('.line'); if (l && !e.target.closest('[data-say]')) l.classList.toggle('show'); };
  const add = (who, no, cz, right) => {
    chat.insertAdjacentHTML('beforeend', `<div class="line ${right ? 'right' : ''}"><div class="who">${esc(who)}</div>
      <div class="bubble2"><div class="lno">${esc(no)} <button class="mini" data-say="${esc(no)}" title="Přehrát">🔊</button></div><div class="lcz">${esc(cz)}</div></div></div>`);
  };
  const showCz = () => !chat.classList.contains('hide-cz');
  function step(key) {
    const n = r.nodes[key];
    add(r.who, n.npc[0], n.npc[1]); speak(n.npc[0]);
    if (n.end) return finish();
    missed = false; $('#rfb').textContent = ''; $('#rfb').className = 'feedback';
    $('#choices').innerHTML = `<div class="label center muted" style="margin:6px 0">Co odpovíš?</div><div class="options">${shuffle(n.opts).map(o =>
      `<button class="opt" data-o="${esc(o[0])}">${esc(o[0])}<small class="ocz" ${showCz() ? '' : 'hidden'}>${esc(o[1])}</small></button>`).join('')}</div>`;
    $$('#choices .opt').forEach(b => b.onclick = e => {
      const o = n.opts.find(x => x[0] === b.dataset.o);
      if (!o[2]) {
        b.classList.add('wrong'); b.disabled = true; missed = true;
        $('#rfb').className = 'feedback bad'; $('#rfb').innerHTML = '🤔 ' + esc(o[3] || 'Tohle se sem nehodí.');
        return;
      }
      total++; if (!missed) { first++; addXP(5, e); }
      $('#choices').innerHTML = ''; $('#rfb').textContent = '';
      add('Ty', o[0], o[1], true); speak(o[0]);
      chat.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      later(() => { step(o[2]); chat.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 900 + o[0].length * 55);
    });
  }
  function finish() {
    const pct = total ? Math.round(first / total * 100) : 100;
    S.roles[r.id] = Math.max(S.roles[r.id] || 0, pct); save(); checkAch();
    if (pct === 100) confetti();
    const next = ROLEPLAYS[(ROLEPLAYS.indexOf(r) + 1) % ROLEPLAYS.length];
    $('#choices').innerHTML = '';
    $('#rres').innerHTML = `<div class="card center" style="margin-top:14px"><h3>${pct === 100 ? 'Perfektní rozhovor! 🤩' : 'Rozhovor zvládnutý! 👏'}</h3>
      <p class="muted">Napoprvé správně ${first} z ${total} odpovědí. Zkus to znovu a vyber jiné odpovědi, rozhovor se může vyvinout jinak.</p>
      <div class="row" style="justify-content:center"><button class="btn" id="again2">🔁 Znovu</button><a class="btn primary" href="#rozhovor/${next.id}">➡️ ${esc(next.title)}</a></div></div>`;
    $('#again2').onclick = () => router();
  }
  $('#hint').onclick = () => {
    chat.classList.toggle('hide-cz'); $('#hint').textContent = '👁️ Česky: ' + (showCz() ? 'ano' : 'ne');
    $$('.ocz').forEach(x => { x.hidden = !showCz(); });
  };
  $('#restart').onclick = () => router();
  step('start');
}

/* ---------- Překlad vět ---------- */
function sentencePool() {
  const seen = new Set(), out = [];
  const push = (no, cz, alts, id) => { const k = norm(no); if (seen.has(k) || no.includes('…')) return; seen.add(k); out.push({ no, cz, alts, id }); };
  SENTENCES.forEach(([no, cz]) => push(no, cz, [no]));
  ALL.filter(w => isSentence(w) && w.topic !== 'moje').forEach(w => {
    const vs = w.no.split('/').map(s => s.trim()).filter(Boolean);
    if (!/[.?!]$/.test(vs[0]) || vs[0].split(' ').length < 2) return;
    push(vs[0], w.cz, [...vs, ...(w.spoken ? w.spoken.split('/').map(s => s.trim()) : [])], w.id);
  });
  return out;
}
function checkSentence(input, alts) {
  const ni = norm(input); if (!ni) return 'bad';
  const cs = alts.map(norm);
  if (cs.includes(ni)) return 'ok';
  if (cs.some(c => noUml(c) === noUml(ni))) return 'close';
  if (cs.some(c => lev(c, ni) <= Math.max(1, Math.floor(c.length / 12)))) return 'close';
  const bag = s => s.split(' ').sort().join(' ');
  if (cs.some(c => bag(c) === bag(ni))) return 'order';
  return 'bad';
}
function renderTranslate() {
  const items = sample(sentencePool(), 8);
  let i = 0, score = 0, xp = 0, answered = false, hints = 0;
  app.innerHTML = `<div class="game">${back()}
    <div class="game-top"><div class="progress"><div class="bar"><i id="pb"></i></div><small id="cnt"></small></div></div>
    <div class="card prompt"><div class="label">Přelož do němčiny</div><div class="q" id="q"></div>
      <small class="muted">Velká písmena ani tečku aplikace nekontroluje (ale v němčině se podstatná jména píšou velkým!). ae = ä, oe = ö, ue = ü, ss = ß. Věta jde často přeložit víc způsoby a aplikace zná jen některé, takže porovnej svou verzi se správnou.</small></div>
    <div class="spacer"></div>
    <input type="text" class="answer-input" id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="napiš celou větu německy…">
    <div class="keys">${['ä', 'ö', 'ü', 'ß'].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div>
    <div class="row" style="justify-content:center"><button class="btn" id="hint">💡 Další slovo</button><button class="btn primary" id="go">Zkontrolovat ↵</button></div>
    <div class="feedback" id="fb"></div></div>`;
  const inp = $('#inp');
  $$('.keys button').forEach(b => b.onclick = () => {
    const s = inp.selectionStart, e = inp.selectionEnd;
    inp.value = inp.value.slice(0, s) + b.dataset.k + inp.value.slice(e); inp.focus(); inp.setSelectionRange(s + 1, s + 1);
  });
  function show() {
    if (i >= items.length) return showResult({ score, total: items.length, xp, again: '#preklad' });
    const it = items[i]; answered = false; hints = 0;
    $('#q').textContent = it.cz; inp.value = ''; inp.className = 'answer-input'; inp.disabled = false; inp.focus();
    $('#fb').innerHTML = ''; $('#fb').className = 'feedback'; $('#go').textContent = 'Zkontrolovat ↵';
    $('#pb').style.width = (i / items.length * 100) + '%'; $('#cnt').textContent = `Překlad vět · ${i + 1} / ${items.length}`;
  }
  $('#hint').onclick = () => {
    if (answered) return;
    const words = items[i].no.split(' '); hints = Math.min(words.length, hints + 1);
    $('#fb').className = 'feedback close'; $('#fb').textContent = 'Začátek: ' + words.slice(0, hints).join(' ') + ' …';
  };
  function check(e) {
    if (answered) { i++; return show(); }
    const it = items[i], r = checkSentence(inp.value, it.alts);
    answered = true; inp.disabled = true;
    const target = new Set(norm(it.no).split(' '));
    const mine = inp.value.trim().split(/\s+/).filter(Boolean);
    const mineN = new Set(mine.map(norm));
    const yours = mine.map(w => target.has(norm(w)) ? esc(w) : `<span class="wrongw">${esc(w)}</span>`).join(' ');
    const right = it.no.split(' ').map(w => mineN.has(norm(w)) ? esc(w) : `<b class="missw">${esc(w)}</b>`).join(' ');
    if (r === 'ok' || r === 'close') {
      score++; const g = Math.max(4, (r === 'ok' ? 15 : 10) - hints * 3); xp += g; addXP(g, e);
      S.flags.transl = (S.flags.transl || 0) + 1; save(); checkAch();
      inp.className = 'answer-input ok'; $('#fb').className = 'feedback ' + (r === 'ok' ? 'ok' : 'close');
      $('#fb').innerHTML = (r === 'ok' ? 'Richtig! ✅' : 'Skoro! Malý překlep 😉') + `<br><b>${esc(it.no)}</b>`;
    } else {
      inp.className = 'answer-input bad'; $('#fb').className = 'feedback bad';
      $('#fb').innerHTML = (r === 'order' ? '🔀 Slova máš správně, jen <b>pořadí</b> ne. Pamatuj: sloveso je na 2. místě, ve vedlejší větě na konci.<br>' : '')
        + (mine.length ? `<small>Tvoje: ${yours}</small><br>` : '') + `Správně: ${right}`;
    }
    if (it.id) markWord(it.id, r === 'ok' || r === 'close');
    speak(it.no); $('#go').textContent = 'Další →'; $('#go').focus();
  }
  $('#go').onclick = check;
  inp.onkeydown = e => { if (e.key === 'Enter') check(e); };
  keyHandler = e => { if (e.key === 'Enter' && answered) { e.preventDefault(); check(e); } };
  show();
}

/* ---------- Gramatická cvičení ---------- */
const gapHTML = s => esc(s).replace('___', '<span class="gap">___</span>');
function genPrep(q) {
  return { q: gapHTML(q[0]), hint: q[3], answer: q[1], options: shuffle([q[1], ...q[2]]), explain: q[4], full: q[0].replace('___', q[1]) };
}
/* koncovky přídavných jmen: [pád][typ][rod] – typ: d = po der/die/das, i = po ein/kein/mein, 0 = bez členu (množné číslo) */
const ADJ_END = {
  nom: { d: { der: 'e', die: 'e', das: 'e', pl: 'en' }, i: { der: 'er', die: 'e', das: 'es', pl: 'en' }, 0: { pl: 'e' } },
  akk: { d: { der: 'en', die: 'e', das: 'e', pl: 'en' }, i: { der: 'en', die: 'e', das: 'es', pl: 'en' }, 0: { pl: 'e' } },
  dat: { d: { der: 'en', die: 'en', das: 'en', pl: 'en' }, i: { der: 'en', die: 'en', das: 'en', pl: 'en' }, 0: { pl: 'en' } }
};
const ADJ_FRAMES = {
  nom: { d: { der: 'der', die: 'die', das: 'das', pl: 'die' }, i: { der: 'ein', die: 'eine', das: 'ein', pl: 'meine' }, lead: 'Das ist', leadPl: 'Das sind', cz: '1. pád: To je …' },
  akk: { d: { der: 'den', die: 'die', das: 'das', pl: 'die' }, i: { der: 'einen', die: 'eine', das: 'ein', pl: 'meine' }, lead: 'Ich sehe', leadPl: 'Ich sehe', cz: '4. pád: Vidím …' },
  dat: { d: { der: 'dem', die: 'der', das: 'dem', pl: 'den' }, i: { der: 'einem', die: 'einer', das: 'einem', pl: 'meinen' }, lead: 'mit', leadPl: 'mit', cz: '3. pád: s … (mit + 3. pád)' }
};
function genAdj() {
  const nn = ADJ_NOUNS[rnd(0, ADJ_NOUNS.length - 1)], A = ADJ[nn[4][rnd(0, nn[4].length - 1)]];
  const [g, noun, pl, cz] = nn, cs = ['nom', 'akk', 'dat'][rnd(0, 2)];
  const plural = Math.random() < .25, type = plural ? ['d', 'i', 0][rnd(0, 2)] : ['d', 'i'][rnd(0, 1)];
  const key = plural ? 'pl' : g, end = ADJ_END[cs][type][key], F2 = ADJ_FRAMES[cs];
  let n = plural ? pl : noun;
  if (plural && cs === 'dat' && !/[ns]$/.test(n)) n += 'n';
  const art = type === 0 ? '' : F2[type][key] + ' ';
  const lead = plural ? F2.leadPl : F2.lead;
  const phrase = `${lead} ${art}___ ${n}${cs === 'dat' ? '' : '.'}`;
  const ans = A[1] + end;
  const why = type === 'd' ? 'Po určitém členu (der/die/das) je koncovka -e, v ostatních případech -en.'
    : type === 'i' ? (plural ? 'Po mein/kein v množném čísle je vždy -en.' : 'Po ein/kein/mein ukáže rod přídavné jméno: -er (der), -e (die), -es (das); ve 3. pádě a u der ve 4. pádě -en.')
    : 'Bez členu nese koncovku přídavné jméno samo: 1. a 4. pád množného čísla -e, 3. pád -en.';
  return { q: gapHTML(phrase), hint: `${A[2]} · ${cz}${plural ? ' (množné číslo)' : ''} · ${F2.cz}`, answer: ans, options: shuffle([ans, ...sample(['e', 'en', 'er', 'es', 'em'].map(e => A[1] + e).filter(x => x !== ans), 3)]), explain: why, full: phrase.replace('___', ans) };
}
function genPron(q) {
  return { q: gapHTML(q[0]), hint: q[3], answer: q[1], options: shuffle([q[1], ...q[2]]), alsoOk: q[5], explain: q[4], full: q[0].replace('___', q[1]) };
}
const GRAM_MODES = {
  prep: { icon: '📍', name: 'Předložky a pády', desc: 'mit + 3. pád, für + 4. pád, in den × im…', make: () => sample(PREP_Q, 10).map(genPrep) },
  adj: { icon: '🎨', name: 'Koncovky přídavných jmen', desc: 'der große Hund · ein großer Hund · mit dem großen Hund', make: () => Array.from({ length: 10 }, genAdj) },
  pron: { icon: '👤', name: 'Zájmena', desc: 'ich/mich/mir, sein × ihr, Sie × sie', make: () => sample(PRON_Q, 10).map(genPron) }
};
function renderGram(mode) {
  const M = GRAM_MODES[mode];
  if (!M) {
    app.innerHTML = `${back()}
      <div class="page-head"><div class="emoji">📐</div><div><h1>Gramatická cvičení</h1><p class="muted">Tři věci, ve kterých Češi v němčině chybují nejčastěji.</p></div></div>
      <div class="grid">${Object.entries(GRAM_MODES).map(([k, m]) => `<a class="card ex-card" href="#gram/${k}"><div class="emoji">${m.icon}</div><h3>${m.name}</h3><small>${m.desc}</small></a>`).join('')}</div>
      <div class="grid2">
        <div class="card"><h3 style="margin-top:0">📍 Předložky v kostce</h3><ul style="margin:0;padding-left:18px">
          <li><b>vždy 4. pád</b>: <span class="say">durch, für, gegen, ohne, um</span></li>
          <li><b>vždy 3. pád</b>: <span class="say">aus, bei, mit, nach, seit, von, zu</span> (+ gegenüber)</li>
          <li><b>3. nebo 4. pád</b>: <span class="say">an, auf, hinter, in, neben, über, unter, vor, zwischen</span> – kde? → 3. pád, kam? → 4. pád</li></ul>
          <p style="margin:6px 0 0"><span class="say">Ich bin im Kino.</span> (kde) × <span class="say">Ich gehe ins Kino.</span> (kam)</p></div>
        <div class="card"><h3 style="margin-top:0">🎨 Přídavná jména v kostce</h3>
          <div class="table-wrap"><table><tr><th></th><th>der</th><th>die</th><th>das</th></tr>
          <tr><td>1. pád</td><td><span class="say">der große Hund</span></td><td><span class="say">die große Katze</span></td><td><span class="say">das große Haus</span></td></tr>
          <tr><td>1. pád</td><td><span class="say">ein großer Hund</span></td><td><span class="say">eine große Katze</span></td><td><span class="say">ein großes Haus</span></td></tr>
          <tr><td>3. pád</td><td><span class="say">mit dem großen Hund</span></td><td><span class="say">mit der großen Katze</span></td><td><span class="say">mit dem großen Haus</span></td></tr></table></div>
          <small>Kdo ukáže rod? Když už ho ukázal člen (der, dem…), přídavné jméno má jen -e/-en. Když ne (ein), převezme to přídavné jméno: -er, -es. <a href="#grammar/pridavna">Celé vysvětlení</a></small></div>
      </div>`;
    return;
  }
  const qs = M.make().map(g => ({
    prompt: `<div class="label">${M.name}</div><div class="q">${g.q}</div><div class="muted">${esc(g.hint)}</div>`,
    fixed: true, options: g.options, answer: g.answer, wrong: [], alsoOk: g.alsoOk, explain: esc(g.explain), sayAfter: g.full
  }));
  mcGame({ title: M.name, questions: qs, again: '#gram/' + mode, xpPer: 10,
    onEnd: (s, t) => { if (s === t) { S.flags.gramPerfect = true; checkAch(); } } });
}

/* ---------- Závěrečné testy A1–B2 ---------- */
const EXAM_LEVELS = ['A1', 'A2', 'B1', 'B2'];
function examLv(x) { return x.lv || 'A2'; }
function examWordPool(lv) {
  if (lv === 'A1') { const ids = new Set(PLAN.slice(0, 6).flatMap(w => w[1])); return ALL.filter(w => ids.has(w.topic) && !isSentence(w)); }
  if (lv === 'A2') return ALL.filter(w => ['A2', undefined].includes(topicById[w.topic]?.level) && w.topic !== 'moje' && !isSentence(w));
  return ALL.filter(w => topicById[w.topic]?.level === lv && !PHRASE_TOPICS.has(w.topic));
}
function genGap(g) {
  return { q: gapHTML(g[0]), answer: g[1], options: shuffle(g.slice(1, 5)), explain: g[5], full: g[0].replace('___', g[1]) };
}
function genIdiom(lv) {
  const pool = ALL.filter(w => topicById[w.topic]?.level === lv && PHRASE_TOPICS.has(w.topic));
  const w = pool[rnd(0, pool.length - 1)];
  const wrong = shuffle(pool.filter(x => x.cz !== w.cz)).slice(0, 3).map(x => x.cz);
  return { q: `Co znamená: <i>${esc(w.no)}</i>`, answer: w.cz, options: shuffle([w.cz, ...wrong]), explain: w.note };
}
function renderExam(lvArg, mode) {
  const lv = lvArg === 'start' ? 'A2' : lvArg;
  const E = LEVEL_EXAMS[lv];
  if (!E) {
    const best = l => Math.max(-1, ...(S.exams || []).filter(x => examLv(x) === l).map(x => x.p));
    app.innerHTML = `${back()}
      <div class="page-head"><div class="emoji">🎓</div><div><h1>Závěrečné testy</h1><p class="muted">Na konci každé úrovně si ověř, jestli ji máš opravdu zvládnutou.</p></div></div>
      <div class="card info"><h3 style="margin-top:0">Jak vypadá oficiální zkouška</h3>
        <p style="margin:0">Testy kopírují stavbu zkoušek <b>Goethe-Zertifikat A1–B2</b> (Goethe-Institut). Podobné jsou i rakouský <b>ÖSD</b> a <b>telc</b>.
        Každá zkouška má čtyři části: <b>Lesen</b> (čtení), <b>Hören</b> (poslech), <b>Schreiben</b> (psaní) a <b>Sprechen</b> (ústní část; na A1 ve skupině, od A2 ve dvojici).
        U Goethe-Zertifikat potřebuješ ke splnění zhruba <b>60 %</b> bodů. Na A1 a A2 se nahrávky pouštějí dvakrát, na B1 a B2 se část nahrávek pustí jen jednou – tady jsou B1 a B2 přísnější a pustíš si je jen jednou.</p>
        <div class="table-wrap"><table><tr><th>Úroveň</th><th>Čtení</th><th>Poslech</th><th>Psaní</th><th>Ústní</th></tr>
          <tr><td>A1 (Start Deutsch 1)</td><td>25 min</td><td>≈ 20 min</td><td>20 min</td><td>≈ 15 min, skupina</td></tr>
          <tr><td>A2</td><td>30 min</td><td>≈ 30 min</td><td>30 min</td><td>≈ 15 min, dvojice</td></tr>
          <tr><td>B1</td><td>65 min</td><td>≈ 40 min</td><td>60 min</td><td>≈ 15 min, dvojice</td></tr>
          <tr><td>B2</td><td>65 min</td><td>≈ 40 min</td><td>75 min</td><td>≈ 15 min, dvojice</td></tr></table></div>
        <p class="muted" style="margin:8px 0 0"><small>Časy jsou orientační podle informací Goethe-Institutu; aktuální podmínky a termíny vždy ověř na goethe.de. Pro práci v Německu se často chce B1, pro studium na univerzitě B2–C1 a pro občanství B1.</small></p></div>
      <div class="grid2">${EXAM_LEVELS.map(l => { const b = best(l); return `
        <a class="card topic-card" href="#zkouska/${l}"><div class="row"><span class="lvl" style="font-size:1rem">${l}</span><h3 style="margin:0">${LEVEL_EXAMS[l].name}</h3></div>
          <p class="muted" style="margin:8px 0 4px">${LEVEL_EXAMS[l].time} minut · psaní ${LEVEL_EXAMS[l].writeLen}</p>
          <small>${b < 0 ? 'Zatím nesplněno' : b >= 80 ? `✅ Splněno (${b} %)` : `Nejlepší výsledek ${b} %`}</small></a>`; }).join('')}</div>`;
    return;
  }
  if (mode !== 'start') {
    const hist = (S.exams || []).filter(x => examLv(x) === lv).slice(-5).reverse();
    app.innerHTML = `${back('#zkouska', 'Závěrečné testy')}
      <div class="page-head"><div class="emoji">📝</div><div><h1>${E.name}</h1><p class="muted">Cvičný test podle stavby zkoušky Goethe-Zertifikat. Výsledek je jen orientační.</p></div></div>
      <div class="card info"><h3 style="margin-top:0">Jak to probíhá</h3><ol style="margin:0;padding-left:18px">
        <li><b>Čtení</b>: 2 texty, 6 otázek</li>
        <li><b>Poslech</b>: 3 nahrávky, 6 otázek. Každou si pustíš ${E.plays === 1 ? '<b>jen jednou</b>, jako část nahrávek na B1 a B2 u skutečné zkoušky' : 'nejvýš dvakrát, jako u skutečné zkoušky'}.</li>
        <li><b>Slovíčka a gramatika</b>: ${E.words + E.gaps + E.prep + E.adj + E.pron + E.idioms} otázek</li>
        <li><b>Psaní</b>: ${E.writeLen}. Zhodnotíš si ho sama podle vzoru.</li>
        <li><b>Ústní část</b>: odpověz nahlas a pak si poslechni vzor.</li></ol>
        <p style="margin:10px 0 0">Odpovědi se vyhodnotí až na konci. Počítej asi s ${E.time} minutami. 80 % a víc znamená, že máš úroveň ${lv} zvládnutou.</p>
        <a class="btn primary" href="#zkouska/${lv}/start" style="margin-top:12px">📝 Začít test</a></div>
      ${hist.length ? `<h3 class="section-title">Tvoje výsledky</h3><div class="card">${hist.map(h => `<div class="row" style="justify-content:space-between"><span>${new Date(h.d).toLocaleDateString('cs')}</span><b style="color:${h.p >= 80 ? 'var(--green)' : h.p >= 60 ? 'var(--gold)' : '#ff9aa8'}">${h.p} %</b></div>`).join('')}</div>` : ''}`;
    return;
  }
  const qs = [];
  const block = (sec, q) => qs.push({ sec, ...q }) - 1;
  const reads = sample(E.read, 2), listens = sample(E.listen, 3), write = E.write[rnd(0, E.write.length - 1)], speakT = E.speak[rnd(0, E.speak.length - 1)];
  const mcq = q => ({ q: esc(q[0]), answer: q[1], options: shuffle(q.slice(1)) });
  const qHTML = i => { const q = qs[i]; return `<div class="card qblock" data-i="${i}"><b>${i + 1}. ${q.q}</b>${q.hint ? ` <span class="muted">${esc(q.hint)}</span>` : ''}
    <div class="options">${q.options.map(o => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="qexp"></div></div>`; };
  let html = `${back('#zkouska/' + lv, E.name)}<div class="page-head"><div class="emoji">📝</div><div><h1>${E.name}</h1><p class="muted">Odpověz na všechno a dole klikni na Vyhodnotit.</p></div></div>`;
  html += `<h3 class="section-title">1 · Čtení</h3>`;
  reads.forEach(t => { html += `<div class="card exam-text"><h3 style="margin-top:0">${esc(t.title)}</h3><p style="margin:0">${esc(t.text)}</p></div>`; t.q.forEach(q => { html += qHTML(block('read', mcq(q))); }); });
  html += `<h3 class="section-title">2 · Poslech</h3><p class="muted"><small>${E.plays === 1 ? 'Na této úrovni zazní každá nahrávka jen jednou. Nejdřív si přečti otázky, pak pusť nahrávku.' : 'Každou nahrávku si můžeš pustit dvakrát. Přečti si nejdřív otázky.'}</small></p>`;
  listens.forEach((t, k) => {
    html += `<div class="card row"><b>Nahrávka ${k + 1}</b><button class="btn small" data-lsay="${k}">🔊 Přehrát (${E.plays}×)</button>${E.slow ? `<label class="muted"><input type="checkbox" class="lslow"> 🐢 pomalu</label>` : ''}
      <div class="transcript" hidden>📄 ${esc(t.text)}</div></div>`;
    t.q.forEach(q => { html += qHTML(block('listen', mcq(q))); });
  });
  html += `<h3 class="section-title">3 · Slovíčka a gramatika</h3>`;
  sample(examWordPool(lv), E.words).forEach(w => { html += qHTML(block('gram', { q: `Jak se německy řekne „${esc(w.cz)}“?`, answer: w.no, options: shuffle([w.no, ...distractors(w, 'no')]) })); });
  [...sample(E.gap, E.gaps).map(genGap), ...sample(PREP_Q, E.prep).map(genPrep), ...Array.from({ length: E.adj }, genAdj),
   ...sample(PRON_Q, E.pron).map(genPron), ...Array.from({ length: E.idioms }, () => genIdiom(lv))]
    .forEach(g => { html += qHTML(block('gram', g)); });
  html += `<h3 class="section-title">4 · Psaní</h3>
    <div class="card"><p style="margin-top:0"><b>${esc(write.task)}</b> <span class="muted">(${E.writeLen})</span></p>
      <textarea class="field write-area" id="wr" placeholder="Piš německy…" spellcheck="false"></textarea>
      <div class="row" style="justify-content:space-between"><small class="muted" id="wc">0 slov</small><div class="keys" style="margin:0">${['ä', 'ö', 'ü', 'ß'].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div></div>
      <div id="wmodel" hidden><p class="muted" style="margin-bottom:4px">Vzorová odpověď:</p><p class="say-block">${esc(write.model)} <button class="mini" data-say="${esc(write.model)}">🔊</button></p>
        <p class="muted" style="margin-bottom:4px">Zkontroluj si:</p>
        ${E.checks.map(c => `<label class="check"><input type="checkbox"> ${c}</label>`).join('')}</div></div>
    <h3 class="section-title">5 · Ústní část</h3>
    <div class="card"><p style="margin-top:0"><b>${esc(speakT[0])}</b></p>
      <p class="muted" style="margin:0">Mluv nahlas aspoň ${lv === 'A1' ? 'půl minuty' : lv === 'A2' ? 'minutu' : 'dvě minuty'}. U skutečné zkoušky mluvíš se zkoušejícími a s dalšími uchazeči a hodnotí se, jak plynule, správně a srozumitelně se domluvíš.</p>
      <div id="smodel" hidden><p class="muted" style="margin-bottom:4px">Takhle by mohla znít dobrá odpověď:</p><p class="say-block">${esc(speakT[1])} <button class="mini" data-say="${esc(speakT[1])}">🔊</button></p></div></div>
    <div class="center" style="margin:18px 0"><button class="btn primary" id="evaluate">✅ Vyhodnotit test</button></div><div id="eres"></div>`;
  app.innerHTML = html;
  const plays = listens.map(() => 0);
  $$('[data-lsay]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    const k = +b.dataset.lsay; if (plays[k] >= E.plays) return;
    plays[k]++; const slowBox = $('.lslow', b.parentNode);
    speak(listens[k].text, slowBox && slowBox.checked ? 0.65 : undefined);
    const left = E.plays - plays[k];
    b.textContent = left ? `🔊 Přehrát (${left}×)` : '🔇 Už přehráno'; b.disabled = !left;
  });
  const wr = $('#wr');
  wr.oninput = () => { const n = (wr.value.match(/\S+/g) || []).length; $('#wc').textContent = `${n} slov`; };
  $$('.keys button').forEach(b => b.onclick = () => {
    const s = wr.selectionStart, e = wr.selectionEnd;
    wr.value = wr.value.slice(0, s) + b.dataset.k + wr.value.slice(e); wr.focus(); wr.setSelectionRange(s + 1, s + 1); wr.oninput();
  });
  $$('.qblock .opt').forEach(b => b.onclick = () => { if (b.disabled) return; $$('.opt', b.parentNode).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); });
  let done = false;
  $('#evaluate').onclick = e => {
    if (done) return;
    const missing = $$('.qblock').filter(qb => !$('.opt.sel', qb)).length;
    if (missing && $('#evaluate').dataset.warned !== '1') {
      $('#evaluate').dataset.warned = '1'; $('#evaluate').textContent = `⚠️ Chybí ${missing} odpovědí – přesto vyhodnotit`;
      return;
    }
    done = true;
    const res = { read: [0, 0], listen: [0, 0], gram: [0, 0] };
    $$('.qblock').forEach(qb => {
      const q = qs[+qb.dataset.i], sel = $('.opt.sel', qb), ok = sel && (sel.dataset.o === q.answer || (q.alsoOk || []).includes(sel.dataset.o));
      res[q.sec][1]++; if (ok) res[q.sec][0]++;
      $$('.opt', qb).forEach(x => { x.disabled = true; if (x.dataset.o === q.answer) x.classList.add(ok && x !== sel ? 'also' : 'correct'); });
      if (sel) { sel.classList.remove('sel'); sel.classList.add('picked'); sel.classList.add(ok ? 'correct' : 'wrong'); }
      if (q.explain) $('.qexp', qb).innerHTML = `<small>💡 ${esc(q.explain)}</small>`;
    });
    $$('.transcript').forEach(t => { t.hidden = false; });
    $('#wmodel').hidden = false; $('#smodel').hidden = false;
    const good = res.read[0] + res.listen[0] + res.gram[0], all = res.read[1] + res.listen[1] + res.gram[1];
    const pct = Math.round(good / all * 100);
    S.exams = [...(S.exams || []), { d: dayStr(), p: pct, lv }].slice(-40); save();
    addXP(good * 3, e); checkAch();
    if (pct >= 80) confetti();
    const prev = EXAM_LEVELS[EXAM_LEVELS.indexOf(lv) - 1], next = EXAM_LEVELS[EXAM_LEVELS.indexOf(lv) + 1];
    const bar = (name, [a, b]) => `<div class="exam-bar"><span>${name}</span><div class="bar"><i style="width:${Math.round(a / b * 100)}%"></i></div><b>${a}/${b}</b></div>`;
    const verdict = pct >= 80 ? `Gratuluju! Úroveň ${lv} máš zvládnutou 🇩🇪` : pct >= 60 ? `Blízko ${lv}! Zaměř se na části, kde jsi ztratila nejvíc bodů.` : `Zatím spíš ${prev || 'začátek A1'}. Projdi si lekce ${lv} a zkus to za pár týdnů znovu.`;
    $('#eres').innerHTML = `<div class="card center"><div class="score">${pct} %</div><h3>${verdict}</h3>
      ${bar('📖 Čtení', res.read)}${bar('👂 Poslech', res.listen)}${bar('📐 Slovíčka a gramatika', res.gram)}
      <p class="muted">Psaní a ústní část si zkontroluj podle vzoru výše. +${good * 3} XP</p>
      <div class="row" style="justify-content:center">${pct >= 80 && next ? `<a class="btn primary" href="#zkouska/${next}">➡️ Další: test ${next}</a>` : ''}<a class="btn ${pct >= 80 && next ? '' : 'primary'}" href="#zkouska/${lv}/start" id="examAgain">🔁 Nový test</a><a class="btn" href="#zkouska">🎓 Všechny testy</a></div></div>`;
    $('#examAgain').onclick = ev => { ev.preventDefault(); router(); };
    $('#eres').scrollIntoView({ behavior: 'smooth' });
  };
}

/* ---------- Týdenní přehled ---------- */
function weekChart() {
  const days = [6, 5, 4, 3, 2, 1, 0].map(i => { const d = new Date(Date.now() - i * DAY); return { d, xp: S.history[dayStr(d)] || 0 }; });
  const mx = Math.max(S.goal, ...days.map(x => x.xp));
  const thisW = sumDays(0, 7), lastW = sumDays(7, 14), hit = days.filter(x => x.xp >= S.goal).length, diff = thisW - lastW;
  return `<div class="week">${days.map(x => `<div class="${x.xp >= S.goal ? 'hit' : ''}"><small>${x.xp || ''}</small><i style="height:${Math.max(2, x.xp / mx * 72)}%"></i><span>${x.d.toLocaleDateString('cs', { weekday: 'short' })}</span></div>`).join('')}</div>
    <p class="muted" style="margin:8px 0 0">Za 7 dní: <b style="color:var(--text)">${thisW} XP</b>${lastW || thisW ? ` (${diff >= 0 ? '▲' : '▼'} ${Math.abs(diff)} oproti předchozím 7 dnům)` : ''} · denní cíl splněn ${hit}× ze 7 · <span style="color:var(--gold)">■</span> = splněný cíl</p>`;
}

/* ---------- Profil ---------- */
function renderProfile() {
  const L = levelInfo(S.xp);
  const boxes = [0, 1, 2, 3, 4, 5].map(b => b === 0 ? ALL.length - Object.keys(S.words).length : Object.values(S.words).filter(w => w.box === b).length);
  const mx = Math.max(1, ...boxes);
  const labels = ['nové', 'učím se', 'úr. 2', 'úr. 3', 'úr. 4', 'umím'];
  app.innerHTML = `
    <div class="page-head"><div class="emoji">${L.icon}</div><div><h1>${L.name}</h1><p class="muted">${S.xp} XP · 🔥 ${currentStreak()} dní · spojovačka: ${S.best.match ? S.best.match.toFixed(1) + ' s' : '—'} · bleskovka: ${S.best.blitz}</p></div></div>
    <div class="card" id="account" style="margin-bottom:14px"></div>
    <div class="card" style="margin-bottom:14px"><h3 style="margin-top:0">📅 Posledních 7 dní</h3>${weekChart()}</div>
    <div class="grid2" style="margin-top:0">
      <div class="card"><h3>📊 Jak umíš slovíčka</h3>
        <div class="boxes">${boxes.map((n, b) => `<div><i style="height:${n / mx * 80}%"></i>${n}<br>${labels[b]}</div>`).join('')}</div></div>
      <div class="card"><h3>⚙️ Nastavení</h3>
        <p><label>Denní cíl: <select id="goal">${GOALS.concat(GOALS.some(([g]) => g === S.goal) ? [] : [[S.goal, 'vlastní']]).map(([g, n]) => `<option ${S.goal === g ? 'selected' : ''} value="${g}">${g} XP · ${n}</option>`).join('')}<option value="custom">Vlastní…</option></select></label>
          <br><small class="muted">📈 Za posledních 7 dní máš průměrně ${Math.round(sumDays(0, 7) / 7)} XP denně.</small></p>
        <p><label>Hlas: <select id="voice">${DE_VOICES.length ? DE_VOICES.map(v => `<option ${S.voice === v.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('') : '<option>— žádný německý hlas —</option>'}</select></label>
        <button class="btn small" data-say="Hallo! Ich heiße Bruno und ich spreche Deutsch.">▶️ Test</button></p>
        <p class="muted" id="vinfo" style="font-size:.85em;margin-top:-4px">${voiceInfo()}</p>
        <p><label>Rychlost řeči: <input type="range" id="rate" min="0.5" max="1.2" step="0.05" value="${S.rate}"> <span id="rv">${S.rate}</span></label></p>
        <p><label><input type="checkbox" id="auto" ${S.autoSpeak ? 'checked' : ''}> Automaticky přehrávat slova ve cvičeních</label></p>
        <button class="btn small" id="reset" style="border-color:var(--red)">🗑️ Smazat můj postup</button>
      </div>
    </div>
    ${DE_VOICES.length ? '' : `<div class="card info" style="margin-top:14px"><h3>🔊 Jak získat německý hlas</h3>
      ${/OPR\//.test(navigator.userAgent) ? `<p><b>Používáš Operu.</b> Opera čte hlasy, které jsou nainstalované ve Windows. Stačí jednou přidat němčinu:</p>
      <ol><li>Stiskni <b>Win + I</b> (Nastavení Windows) → <b>Čas a jazyk</b> → <b>Řeč</b>.</li>
      <li>U „Spravovat hlasy“ klikni na <b>Přidat hlasy</b>, vyhledej <b>němčina</b> / <b>Deutsch (Deutschland)</b> a nainstaluj.</li>
      <li>Úplně zavři Operu (i ikonu v liště) a znovu ji otevři.</li>
      <li>Vrať se sem – v poli <b>Hlas</b> uvidíš třeba „Microsoft Hedda – German“. Klikni na ▶️ Test.</li></ol>` : ''}
      <ul><li><b>Nejkvalitnější hlasy:</b> otevři aplikaci v <b>Microsoft Edge</b> – má přirozené německé hlasy zdarma (Katja, Conrad, Amala).</li>
      <li><b>Chrome</b> má vestavěný hlas <b>Google Deutsch</b> (funguje, když jsi online).</li>
      <li><b>Windows (Opera, Firefox):</b> Nastavení → Čas a jazyk → Řeč → Přidat hlasy → Deutsch (Deutschland). Pak prohlížeč úplně zavři a otevři.</li>
      <li><b>Android:</b> Nastavení → Převod textu na řeč → Google → nainstalovat němčinu.</li>
      <li><b>iPhone / Mac:</b> Nastavení → Zpřístupnění → Předčítání → Hlasy → Němčina.</li></ul></div>`}
    <h3 class="section-title">Odznaky (${S.ach.length} / ${ACH.length})</h3>
    <div class="grid">${ACH.map(a => `<div class="card ach ${S.ach.includes(a.id) ? 'got' : ''}"><div class="emoji">${a.icon}</div><b>${a.name}</b><br><small>${a.desc}</small></div>`).join('')}</div>`;
  renderAccount();
  $('#goal').onchange = e => {
    let v = e.target.value;
    if (v === 'custom') { v = parseInt(prompt('Kolik XP denně chceš získat?', S.goal), 10); if (!(v >= 10 && v <= 5000)) { e.target.value = S.goal; return; } }
    S.goal = +v; save(); renderProfile();
  };
  $('#voice').onchange = e => { S.voice = e.target.value; save(); };
  $('#rate').oninput = e => { S.rate = +e.target.value; $('#rv').textContent = S.rate; save(); };
  $('#auto').onchange = e => { S.autoSpeak = e.target.checked; save(); };
  $('#reset').onclick = () => {
    if (confirm('Opravdu smazat všechen postup, XP a odznaky? Nejde to vrátit.')) {
      localStorage.removeItem(KEY); S = structuredClone(DEF); updatePill(); router(); toast('Postup smazán. Začínáme znovu! 🌱');
    }
  };
}

/* ---------- Účet (Firebase) ---------- */
function renderAccount() {
  const el = $('#account'); if (!el) return;
  const c = window.cloud || {};
  const keepEmail = $('#acEmail') ? $('#acEmail').value : '';
  const status = c.status ? `<p class="feedback ${/✓|📧/.test(c.status) ? 'ok' : 'bad'}" style="text-align:left">${esc(c.status)}</p>` : '';
  if (!c.ready) { el.innerHTML = '<h3>☁️ Účet</h3><p class="muted">Načítám…</p>'; return; }
  if (!c.configured) {
    el.innerHTML = `<h3>☁️ Účet a záloha</h3><p class="muted" style="margin:0">Přihlášení zatím není zapnuté. Postup se ukládá jen v tomto prohlížeči.</p>${status}`;
    return;
  }
  if (c.user) {
    el.innerHTML = `<h3>☁️ Účet</h3><p style="margin:0 0 6px">Přihlášena jako <b>${esc(c.user.email)}</b></p>
      <p class="muted" style="margin:0 0 10px">Postup se ukládá automaticky. ${c.lastSync ? 'Naposledy uloženo v ' + c.lastSync.toLocaleTimeString('cs') + '.' : ''}</p>${status}
      <div class="row"><button class="btn small" id="acSync">🔄 Uložit teď</button><button class="btn small" id="acOut">🚪 Odhlásit se</button></div>`;
    $('#acSync').onclick = () => c.syncNow();
    $('#acOut').onclick = () => c.signOut();
    return;
  }
  el.innerHTML = `<h3>☁️ Přihlášení</h3>
    <p class="muted" style="margin:0 0 10px">Přihlas se a tvůj postup se bude ukládat na server – stejný v počítači i v mobilu.</p>
    <form id="acForm" class="account-form">
      <input type="email" id="acEmail" class="field" placeholder="E-mail" autocomplete="email" value="${esc(keepEmail)}" required>
      <input type="password" id="acPw" class="field" placeholder="Heslo (aspoň 6 znaků)" autocomplete="current-password">
      <div class="row"><button class="btn primary" type="submit">Přihlásit se</button><button class="btn" type="button" id="acUp">✨ Vytvořit účet</button><button class="btn small" type="button" id="acReset">Zapomenuté heslo</button></div>
    </form>${status}`;
  const busy = on => $$('#acForm button').forEach(b => b.disabled = on);
  const go = async fn => { busy(true); await fn($('#acEmail').value.trim(), $('#acPw').value); busy(false); };
  $('#acForm').onsubmit = e => { e.preventDefault(); go(c.signIn); };
  $('#acUp').onclick = () => go(c.signUp);
  $('#acReset').onclick = () => { if (!$('#acEmail').value.trim()) { toast('Nejdřív napiš svůj e-mail.'); return; } go(e => c.reset(e)); };
}
window.reloadState = () => {
  try { S = Object.assign(structuredClone(DEF), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* ponech */ }
  rebuildCustom(); updatePill(); router();
};
window.addEventListener('cloudchange', () => { updatePill(); if (currentRoute() === 'profile') renderAccount(); });

/* ---------- Start ---------- */
updatePill();
router();
// Hlasy se v některých prohlížečích načtou se zpožděním – překresli stránky, které je ukazují.
setTimeout(() => { loadVoices(); if (['profile', 'pron'].includes(currentRoute())) router(); }, 800);
