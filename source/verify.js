// Vérifie que chaque solution de code passe ses tests avec le vrai Python (python3).
// Usage : node source/verify.js
const fs = require("fs"), path = require("path"), vm = require("vm"), { spawnSync } = require("child_process");
global.window = global;
vm.runInThisContext(fs.readFileSync(path.join(__dirname, "content.js"), "utf8"));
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
console.log(`${n} tests, ${CH.lessons.length} leçons, ${CH.projects.length} projets : ${bad ? bad + " problème(s)" : "tout est bon"}`);
process.exit(bad ? 1 : 0);
