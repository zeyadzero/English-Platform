/* validate.mjs — يتحقق من محتوى الدروس (سكيما + جودة أساسية) */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const sandbox = { window: {}, console };
sandbox.window.LESSONS = [];
vm.createContext(sandbox);

const contentDir = path.join(root, 'content');
const files = ['curriculum.js', 'placement.js',
  ...fs.readdirSync(path.join(contentDir, 'lessons')).filter(f => f.endsWith('.js')).sort()
];

for (const f of files) {
  const p = f.startsWith('placement') || f === 'curriculum.js' ? path.join(contentDir, f) : path.join(contentDir, 'lessons', f);
  if (!fs.existsSync(p)) { console.log('MISSING', f); continue; }
  vm.runInContext(fs.readFileSync(p, 'utf8'), sandbox, { filename: f });
}

const L = sandbox.window.LESSONS;
const CUR = sandbox.window.CURRICULUM;
const PLACE = sandbox.window.PLACEMENT;
let errors = 0, warns = 0;
const err = (m) => { console.log('ERROR ' + m); errors++; };
const warn = (m) => { console.log('warn  ' + m); warns++; };

const ids = new Set();
let counts = { A1: 0, A2: 0, B1: 0 };
const required = ['id', 'level', 'unit', 'title', 'titleAr', 'goalAr', 'explain', 'vocab', 'listen', 'read', 'speak', 'write', 'dictate', 'recall'];

for (const l of L) {
  for (const k of required) if (!l[k]) err(`${l.id}: missing ${k}`);
  if (ids.has(l.id)) err(`duplicate id ${l.id}`);
  ids.add(l.id);
  counts[l.level] = (counts[l.level] || 0) + 1;
  if (!CUR.units[l.unit]) err(`${l.id}: unknown unit ${l.unit}`);
  if (l.explain && l.explain.length < 3) warn(`${l.id}: explain < 3 paragraphs`);
  if (l.vocab && l.vocab.length < 6) warn(`${l.id}: vocab < 6`);
  if (l.listen && l.listen.length < 3) warn(`${l.id}: listen < 3`);
  (l.listen || []).forEach((it, i) => {
    if (!it.t) err(`${l.id}: listen[${i}] no text`);
    if (!it.o || !Array.isArray(it.o) || it.o.length < 3) err(`${l.id}: listen[${i}] needs 3 options`);
    if (typeof it.a !== 'number' || it.a < 0 || it.a >= (it.o || []).length) err(`${l.id}: listen[${i}] bad answer index`);
    if (it.q && it.o && new Set(it.o).size !== it.o.length) err(`${l.id}: listen[${i}] duplicate options`);
  });
  if (!l.read || !l.read.text || l.read.text.length < 200) err(`${l.id}: reading passage too short`);
  if (l.read) {
    if (!l.read.qs || l.read.qs.length < 3) err(`${l.id}: reading needs 3+ questions`);
    (l.read.qs || []).forEach((q, i) => {
      if (!q.o || q.o.length < 3) err(`${l.id}: read q${i} needs 3 options`);
      if (typeof q.a !== 'number' || q.a < 0 || q.a >= (q.o || []).length) err(`${l.id}: read q${i} bad answer index`);
      if (new Set(q.o || []).size !== (q.o || []).length) err(`${l.id}: read q${i} duplicate options`);
      if (!q.why) warn(`${l.id}: read q${i} no explanation`);
    });
  }
  (l.speak || []).forEach((s, i) => { if (s.length < 8) err(`${l.id}: speak[${i}] too short`); });
  (l.write || []).forEach((w, i) => {
    if (!w.task || !w.sample) err(`${l.id}: write[${i}] missing task/sample`);
    if (!w.must || !w.must.length) warn(`${l.id}: write[${i}] no required words`);
  });
  (l.recall || []).forEach((r, i) => { if (!r.ar || !r.en) err(`${l.id}: recall[${i}] incomplete`); });
  (l.vocab || []).forEach((v, i) => {
    if (!v.w || !v.ar) err(`${l.id}: vocab[${i}] incomplete`);
    if (!v.ex) warn(`${l.id}: vocab[${i}] (${v.w}) no example`);
  });
  // مفاتيح الصوت
  const audioTexts = collectAudio(l);
  audioTexts.forEach(t => { if (!t || t.length < 2) err(`${l.id}: empty audio text`); });
}

function collectAudio(l) {
  const out = [];
  (l.listen || []).forEach(i => out.push(i.t));
  (l.dictate || []).forEach(t => out.push(t));
  (l.speak || []).forEach(t => out.push(t));
  (l.recall || []).forEach(r => out.push(r.en));
  (l.vocab || []).forEach(v => { out.push(v.w); if (v.ex) out.push(v.ex); });
  if (l.read && l.read.text) out.push(l.read.text);
  return out;
}

if (PLACE) {
  if (!PLACE.items || PLACE.items.length < 15) err('placement: needs 15+ items');
  (PLACE.items || []).forEach((q, i) => {
    if (!q.q) err(`placement[${i}] no question`);
    if (!q.o || q.o.length < 3) err(`placement[${i}] needs 3 options`);
    if (typeof q.a !== 'number' || q.a < 0 || q.a >= (q.o || []).length) err(`placement[${i}] bad answer`);
    if (!q.level) err(`placement[${i}] no level`);
  });
} else err('placement.js missing PLACEMENT');

console.log('\nLessons: ' + L.length + ' ' + JSON.stringify(counts));
console.log('Total audio strings: ' + L.reduce((n, l) => n + collectAudio(l).length, 0));
console.log('Placement items: ' + (PLACE ? PLACE.items.length : 0));
console.log(`\n${errors} errors, ${warns} warnings`);
process.exit(errors ? 1 : 0);
