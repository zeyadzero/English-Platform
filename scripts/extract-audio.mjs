/* extract-audio.mjs — يجمع كل النصوص اللي محتاجة صوت في ملف JSON */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const sandbox = { window: {}, console };
sandbox.window.LESSONS = [];
vm.createContext(sandbox);
for (const f of fs.readdirSync(path.join(root, 'content/lessons')).sort()) {
  vm.runInContext(fs.readFileSync(path.join(root, 'content/lessons', f), 'utf8'), sandbox, { filename: f });
}
const L = sandbox.window.LESSONS;

const norm = (t) => String(t || '').replace(/\s+/g, ' ').trim().toLowerCase();
const seen = new Map();
const add = (text, kind, id) => {
  const k = norm(text);
  if (!k) return;
  if (!seen.has(k)) seen.set(k, { text: String(text).replace(/\s+/g, ' ').trim(), kind, ids: [id] });
  else seen.get(k).ids.push(id);
};

for (const l of L) {
  (l.listen || []).forEach((i, n) => add(i.t, 'listen', `${l.id}#listen${n}`));
  (l.dictate || []).forEach((t, n) => add(t, 'dictate', `${l.id}#dictate${n}`));
  (l.speak || []).forEach((t, n) => add(t, 'speak', `${l.id}#speak${n}`));
  (l.recall || []).forEach((r, n) => add(r.en, 'recall', `${l.id}#recall${n}`));
  (l.vocab || []).forEach((v, n) => { add(v.w, 'vocab', `${l.id}#vocab${n}`); if (v.ex) add(v.ex, 'vocab-ex', `${l.id}#vocabex${n}`); });
  if (l.read && l.read.text) add(l.read.text, 'reading', `${l.id}#read`);
}

const out = [...seen.values()];
fs.writeFileSync(path.join(root, 'scripts', 'audio-list.json'), JSON.stringify(out, null, 0));
const chars = out.reduce((n, o) => n + o.text.length, 0);
console.log(`items: ${out.length}  chars: ${chars}`);
const byKind = {};
out.forEach(o => byKind[o.kind] = (byKind[o.kind] || 0) + 1);
console.log(byKind);
