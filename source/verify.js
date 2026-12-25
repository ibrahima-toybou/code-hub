// Vérifie que chaque solution de code passe ses tests avec le vrai Python (python3).
// Usage : node source/verify.js
const fs = require("fs"), path = require("path"), vm = require("vm"), { spawnSync } = require("child_process");
global.window = global;
vm.runInThisContext(fs.readFileSync(path.join(__dirname, "content.js"), "utf8"));
vm.runInThisContext(fs.readFileSync(path.join(__dirname, "explain.js"), "utf8"));
vm.runInThisContext(fs.readFileSync(path.join(__dirname, "cyber.js"), "utf8"));
const norm = s => s.replace(/\r/g, "").split("\n").map(l => l.replace(/\s+$/, "")).join("\n").replace(/\n+$/, "");
let bad = 0, n = 0;
const items = [];
for (const l of CH.lessons) l.exs.forEach((e, k) => { if (e.t === "code") items.push([l.id + "#" + (k + 1), e]); });
for (const p of CH.projects) items.push([p.id, p]);
for (const [id, e] of items) for (const t of e.tests) {
  n++;
  // input() affiche son texte sur stdout : on le neutralise pour ne comparer que les print().
  const code = "import builtins\n_i = builtins.input\nbuiltins.input = lambda p='': _i()\n" + e.sol;
  const r = spawnSync("python3", ["-c", code], { input: t.in.join("\n") + "\n", encoding: "utf8" });
  if (r.status !== 0 || norm(r.stdout) !== norm(t.out)) { bad++; console.log("ÉCHEC", id, JSON.stringify(t.in), JSON.stringify(r.stdout), r.stderr.slice(-200)); }
}
const ids = new Set();
for (const l of CH.lessons) { if (ids.has(l.id)) { bad++; console.log("id en double", l.id); } ids.add(l.id); if (!CH.subjects.some(s => s.id === l.s)) { bad++; console.log("matière inconnue", l.id); } }
for (const p of CH.projects) for (const a of p.after) if (!ids.has(a)) { bad++; console.log("prérequis inconnu", p.id, a); }
// Explications des cartes : chaque carte en a une, et chaque exemple Python donne la sortie annoncée.
const cardIds = CH.seedCards.map(c => c.id).concat(...CH.lessons.map(l => l.cards.map((_, i) => l.id + ":" + i)));
let nex = 0;
for (const id of cardIds) {
  const e = CH.explain[id];
  if (!e || !e.exp || !Array.isArray(e.ex) || !e.ex.length || !Array.isArray(e.more) || !e.more.length) { bad++; console.log("explication manquante ou incomplète", id); continue; }
  for (const x of e.ex) if (x.out != null) {
    nex++;
    const r = spawnSync("python3", ["-c", x.c], { encoding: "utf8" });
    if (r.status !== 0 || norm(r.stdout) !== norm(x.out)) { bad++; console.log("EXEMPLE FAUX", id, JSON.stringify(r.stdout), r.stderr.slice(-200)); }
  }
}
for (const id in CH.explain) if (!cardIds.includes(id)) { bad++; console.log("explication sans carte", id); }
const fids = new Set();
for (const f of CH.cyberFlashes) {
  if (fids.has(f.id)) { bad++; console.log("flash en double", f.id); } fids.add(f.id);
  if (!f.theme || !f.q || !f.a || !f.why || !Array.isArray(f.qs) || f.qs.length < 3 || f.qs.length > 4) { bad++; console.log("flash incomplet", f.id); continue; }
  for (const x of f.qs) {
    if (!x.q || !Array.isArray(x.o) || x.o.length < 2 || new Set(x.o).size !== x.o.length || !Array.isArray(x.lesson) || !x.lesson.length || !x.ex) { bad++; console.log("question incomplète", f.id, (x.q || "").slice(0, 40)); }
  }
}
if (!CH.thm || !CH.thm.path || !CH.thm.tips.length) { bad++; console.log("programme TryHackMe incomplet"); }
console.log(`${CH.cyberFlashes.length} flashs cyber, ${CH.cyberFlashes.reduce((n, f) => n + f.qs.length, 0)} questions avec leçon`);
console.log(`${cardIds.length} cartes expliquées, ${nex} exemples Python vérifiés`);
console.log(`${n} tests, ${CH.lessons.length} leçons, ${CH.projects.length} projets : ${bad ? bad + " problème(s)" : "tout est bon"}`);
process.exit(bad ? 1 : 0);
