(function () {
"use strict";

/* ================= helpers ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad2 = n => String(n).padStart(2, "0");
const dkey = d => d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
const parseKey = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const today = () => dkey(new Date());
const addDays = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return dkey(d); };
const weekKey = k => { const d = parseKey(k); const wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd); return dkey(d); };
const daysBetween = (a, b) => Math.round((parseKey(b) - parseKey(a)) / 86400000);
const WD = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
const WD_LONG = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const longDate = k => { const d = parseKey(k); return WD_LONG[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()]; };

const ICON = {
  today: '<svg class="ic" viewBox="0 0 24 24"><path d="M4 17l6-6-6-6"/><path d="M12 19h8"/></svg>',
  circuit: '<svg class="ic" viewBox="0 0 24 24"><circle cx="5" cy="12" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="M7.2 12H12l4.8-6M12 12l4.8 6"/></svg>',
  review: '<svg class="ic" viewBox="0 0 24 24"><rect x="3" y="6" width="14" height="12" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v10"/></svg>',
  project: '<svg class="ic" viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/><path d="M14 4l-4 16"/></svg>',
  notes: '<svg class="ic" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/></svg>',
  flame: '<svg class="ic" viewBox="0 0 24 24"><path d="M12 22c4 0 7-2.8 7-7 0-3.5-2.2-6-4-8 0 2.5-1.2 4-2.6 4C13.5 8 12 5 9.5 2.5 9.5 6 5 9 5 15c0 4.2 3 7 7 7z"/></svg>',
  shield: '<svg class="ic" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 4.5-3.3 8.3-8 9-4.7-.7-8-4.5-8-9V6z"/></svg>',
  bolt: '<svg class="ic" viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
  check: '<svg class="ic" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  cross: '<svg class="ic" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  chev: '<svg class="ic" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  left: '<svg class="ic" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  play: '<svg class="ic" viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg>',
  lock: '<svg class="ic" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'
};

const SUBJ = Object.fromEntries(CH.subjects.map(s => [s.id, s]));
const LESSON = Object.fromEntries(CH.lessons.map(l => [l.id, l]));
const PROJECT = Object.fromEntries(CH.projects.map(p => [p.id, p]));
const chip = s => `<span class="chip s-${s}">${esc(SUBJ[s].name)}</span>`;

/* all review cards (seed + lessons) */
const CARD = {};
CH.seedCards.forEach(c => { CARD[c.id] = { q: c.q, a: c.a, s: c.s, from: null }; });
CH.lessons.forEach(l => l.cards.forEach((c, i) => { CARD[l.id + ":" + i] = { q: c.q, a: c.a, s: l.s, from: l.id }; }));

/* ================= state ================= */
const LS_KEY = "codehub-v1";
const DRAFT_KEY = "codehub-drafts";
const INTERVALS = [1, 2, 4, 8, 16, 32, 64];
const REVIEW_CAP = { 10: 4, 15: 6, 20: 8 };

function freshState() {
  const t = today();
  const cards = {};
  CH.seedCards.forEach((c, i) => { cards[c.id] = { box: 1, due: addDays(t, Math.floor(i / 4)) }; });
  return { v: 1, created: t, updatedAt: 0, settings: { minutes: 15 }, lessons: {}, projects: {}, cards, days: {}, jokers: [] };
}
function normalize(s) {
  const f = freshState();
  s = s && typeof s === "object" ? s : f;
  s.settings = Object.assign({ minutes: 15 }, s.settings || {});
  for (const k of ["lessons", "projects", "cards", "days"]) if (!s[k] || typeof s[k] !== "object") s[k] = {};
  if (!Array.isArray(s.jokers)) s.jokers = [];
  for (const id in f.cards) if (!s.cards[id]) s.cards[id] = f.cards[id];
  return s;
}
let S = (() => { try { const raw = localStorage.getItem(LS_KEY); if (raw) return normalize(JSON.parse(raw)); } catch (e) {} return freshState(); })();

let drafts = {};
try { drafts = JSON.parse(localStorage.getItem(DRAFT_KEY) || "{}") || {}; } catch (e) { drafts = {}; }
function saveDraft(id, code) { drafts[id] = code; try { localStorage.setItem(DRAFT_KEY, JSON.stringify(drafts)); } catch (e) {} }

let dbRef = null, storeStatus = "local", saveTimer = null, writing = Promise.resolve();
function save() {
  S.updatedAt = Date.now();
  try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) {}
  if (dbRef) { clearTimeout(saveTimer); saveTimer = setTimeout(pushRemote, 1200); }
}
function pushRemote() {
  if (!dbRef) return;
  const snapshot = JSON.parse(JSON.stringify(S));
  writing = writing.then(() => dbRef.set(snapshot)).then(() => { storeStatus = "online"; }).catch(e => {
    storeStatus = (e && (e.code === "invalid_argument" || e.code === "revoked")) ? "readonly" : "local";
  });
}
async function connectStore() {
  try {
    if (!window.claude || typeof window.claude.use !== "function") return;
    const db = await window.claude.use("db");
    if (!db) return;
    const ref = db.doc("progress/main");
    const snap = await ref.get();
    dbRef = ref; storeStatus = "online";
    if (snap.exists) {
      const remote = normalize(JSON.parse(JSON.stringify(snap.data())));
      const localEmpty = !firstActive() && !Object.keys(S.lessons).length;
      if (localEmpty || (remote.updatedAt || 0) > (S.updatedAt || 0)) {
        S = remote;
        try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) {}
        route();
        return;
      }
    }
    if (S.updatedAt) pushRemote();
  } catch (e) { storeStatus = "local"; }
}

/* ================= progress logic ================= */
function day(k = today()) { if (!S.days[k]) S.days[k] = { xp: 0, rev: 0, lessons: [] }; return S.days[k]; }
const peekDay = k => S.days[k] || { xp: 0, rev: 0, lessons: [] };
const validated = k => { const d = peekDay(k); return d.rev > 0 || (d.lessons && d.lessons.length > 0) || !!d.project; };
const firstActive = () => Object.keys(S.days).filter(validated).sort()[0] || null;
const goalXP = () => S.settings.minutes * 3;

function applyJokers() {
  const first = firstActive();
  if (!first) return;
  let d = addDays(today(), -1), changed = false;
  for (let guard = 0; guard < 90 && d > first; guard++) {
    if (validated(d) || S.jokers.includes(d)) { d = addDays(d, -1); continue; }
    const prev = addDays(d, -1);
    const weekUsed = S.jokers.some(j => weekKey(j) === weekKey(d));
    if (!weekUsed && (validated(prev) || S.jokers.includes(prev))) { S.jokers.push(d); changed = true; d = prev; continue; }
    break;
  }
  if (changed) save();
}
function streak() {
  let d = validated(today()) ? today() : addDays(today(), -1), n = 0;
  for (let guard = 0; guard < 2000; guard++) {
    if (validated(d)) n++;
    else if (!S.jokers.includes(d)) break;
    d = addDays(d, -1);
  }
  return n;
}
const jokerFree = () => !S.jokers.some(j => weekKey(j) === weekKey(today()));

function addXP(n) { day().xp += n; save(); toast("+" + n + " XP"); renderStats(); }

const dueCards = () => { const t = today(); return Object.keys(S.cards).filter(id => CARD[id] && S.cards[id].due <= t).sort((a, b) => S.cards[a].due.localeCompare(S.cards[b].due)); };
function revTarget() {
  const d = day();
  if (d.revTarget == null) d.revTarget = Math.min(REVIEW_CAP[S.settings.minutes] || 6, dueCards().length);
  return d.revTarget;
}
const nextLesson = (skip = 0) => CH.lessons.filter(l => !S.lessons[l.id])[skip] || null;
const todayLessonId = () => { const d = peekDay(today()); return d.lessons && d.lessons[0]; };
const unlocked = p => p.after.every(id => S.lessons[id]);
const nextProject = () => CH.projects.find(p => unlocked(p) && !S.projects[p.id]?.done) || null;

/* ================= Python runner (Skulpt) ================= */
const SK_URLS = ["https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js", "https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js"];
let skReady = null;
function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("load")); document.head.appendChild(s); }); }
function ensureSkulpt() {
  if (!skReady) skReady = loadScript(SK_URLS[0]).then(() => loadScript(SK_URLS[1])).catch(e => { skReady = null; throw e; });
  return skReady;
}
let runQueue = Promise.resolve();
function runPython(code, inputs, echo) {
  const job = runQueue.then(() => runPythonNow(code, inputs, echo));
  runQueue = job.catch(() => {});
  return job;
}
async function runPythonNow(code, inputs, echo) {
  await ensureSkulpt();
  let out = "", i = 0, missing = false;
  const Sk = window.Sk;
  Sk.configure({
    output: t => { out += t; },
    read: x => { if (!Sk.builtinFiles || !Sk.builtinFiles.files[x]) throw "Module introuvable : " + x; return Sk.builtinFiles.files[x]; },
    inputfun: prompt => {
      let v;
      if (i < inputs.length) v = inputs[i++]; else { missing = true; v = ""; }
      if (echo) out += (prompt || "") + v + "\n";
      return v;
    },
    inputfunTakesPrompt: true,
    execLimit: 2000,
    __future__: Sk.python3
  });
  let err = null;
  try { await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody("<stdin>", false, code, true)); }
  catch (e) { err = e && e.toString ? e.toString() : String(e); }
  return { out, err, missing };
}
function explainError(err) {
  const m = /^(\w+):/.exec(err || "");
  const line = (/on line (\d+)/.exec(err || "") || [])[1];
  const where = line ? " (ligne " + line + ")" : "";
  const T = {
    SyntaxError: "Erreur de syntaxe" + where + " : vérifie les deux-points, les parenthèses, les guillemets et l'indentation.",
    IndentationError: "Erreur d'indentation" + where + " : les lignes d'un même bloc doivent avoir le même décalage (4 espaces).",
    NameError: "Nom inconnu" + where + " : une variable ou une fonction n'existe pas encore, ou il y a une faute de frappe.",
    TypeError: "Erreur de type" + where + " : tu mélanges sans doute du texte et un nombre (pense à int() ou str()).",
    ValueError: "Valeur invalide" + where + " : par exemple int() sur un texte qui n'est pas un nombre.",
    ZeroDivisionError: "Division par zéro" + where + ".",
    IndexError: "Indice hors de la liste" + where + " : les indices vont de 0 à len(liste) − 1.",
    TimeLimitError: "Ton programme a tourné plus de 2 secondes : c'est sans doute une boucle infinie."
  };
  return (m && T[m[1]]) || ("Erreur" + where + ".");
}
const normOut = s => String(s).replace(/\r/g, "").split("\n").map(l => l.replace(/\s+$/, "")).join("\n").replace(/\n+$/, "");

/* ================= rendering shell ================= */
const main = $("#main");
const TABS = [
  ["aujourdhui", "Aujourd'hui", "today"],
  ["circuit", "Circuit", "circuit"],
  ["revisions", "Révisions", "review"],
  ["projets", "Projets", "project"],
  ["fiches", "Fiches", "notes"]
];
function renderNav(active) {
  const due = dueCards().length;
  const html = TABS.map(([id, label, ic]) => `<a href="#${id}" ${active === id ? 'aria-current="page"' : ""}>${ICON[ic]}<span>${label}</span>${id === "revisions" && due ? `<span class="badge">${due}</span>` : ""}</a>`).join("");
  $("#nav").innerHTML = html;
  $("#tabbar").innerHTML = html;
}
function renderStats() {
  const n = streak(), x = peekDay(today()).xp || 0;
  const st = $("#st-streak");
  st.className = "stat flame" + (n ? "" : " off");
  st.innerHTML = ICON.flame + `<span>${n}</span><span class="txt">&nbsp;j</span>`;
  const jk = $("#st-joker");
  jk.className = "stat joker" + (jokerFree() ? "" : " off");
  jk.innerHTML = ICON.shield + `<span>${jokerFree() ? 1 : 0}</span>`;
  $("#st-xp").innerHTML = ICON.bolt + `<span>${x}<span class="txt">/${goalXP()}</span></span>`;
}
let toastTimer = null;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 1600); }

function route() {
  applyJokers();
  const h = (location.hash || "").replace(/^#/, "");
  let active = "aujourdhui";
  if (h.startsWith("lecon-") && LESSON[h.slice(6)]) { active = "circuit"; viewLesson(h.slice(6)); }
  else if (h.startsWith("projet-") && PROJECT[h.slice(7)]) { active = "projets"; viewProject(h.slice(7)); }
  else if (h === "circuit") { active = "circuit"; viewCircuit(); }
  else if (h === "revisions") { active = "revisions"; viewReview(); }
  else if (h === "projets") { active = "projets"; viewProjects(); }
  else if (h === "fiches") { active = "fiches"; viewNotes(); }
  else if (h === "pratique") { active = "aujourdhui"; viewPractice(); }
  else if (h === "reglages") { active = ""; viewSettings(); }
  else viewToday();
  renderNav(active);
  renderStats();
}
function go(hash) { if (location.hash === "#" + hash) route(); else location.hash = hash; window.scrollTo(0, 0); }

/* ================= today ================= */
function ring(val, goal) {
  const r = 42, c = 2 * Math.PI * r, p = Math.min(1, goal ? val / goal : 0);
  return `<div class="ring" role="img" aria-label="${val} XP sur ${goal}"><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="${r}"/><circle class="fg" cx="50" cy="50" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c * (1 - p)).toFixed(1)}"/></svg><div class="lbl"><b>${val}</b><span>/ ${goal} xp</span></div></div>`;
}
function viewToday() {
  const t = today(), d = peekDay(t), target = revTarget();
  const revDone = d.rev >= target;
  const lid = todayLessonId();
  const lesson = lid ? LESSON[lid] : nextLesson();
  const lessonDone = !!lid;
  const missionDone = revDone && lessonDone;
  const isSunday = parseKey(t).getDay() === 0;
  const proj = nextProject();
  const n = streak();
  const fresh = !firstActive();

  let stepsHtml = "";
  stepsHtml += `<li class="step ${revDone ? "done" : ""}"><span class="box">${revDone ? ICON.check : "1"}</span>
    <div class="what"><b>Révisions</b><span class="muted">${target === 0 ? "Rien à réviser aujourd'hui" : revDone ? `Fait : ${d.rev} carte${d.rev > 1 ? "s" : ""}` : `${target - d.rev} carte${target - d.rev > 1 ? "s" : ""} · ≈ ${Math.max(1, Math.round(target / 2))} min`}</span></div>
    <span class="go">${target && !revDone ? `<a class="btn small" href="#revisions">Réviser</a>` : ""}</span></li>`;
  if (lesson) {
    const nEx = lesson.exs.length;
    stepsHtml += `<li class="step ${lessonDone ? "done" : ""}"><span class="box">${lessonDone ? ICON.check : "2"}</span>
      <div class="what"><span>${chip(lesson.s)}</span><b>${esc(lesson.title)}</b><span class="muted">${lesson.min} min · cours + ${nEx} exercices</span></div>
      <span class="go"><a class="btn small ${lessonDone ? "ghost" : ""}" href="#lecon-${lesson.id}">${lessonDone ? "Revoir" : "Commencer"}</a></span></li>`;
  } else {
    stepsHtml += `<li class="step done"><span class="box">${ICON.check}</span><div class="what"><b>Toutes les leçons sont faites</b><span class="muted">Claude ajoute les suivantes chaque semaine. En attendant : révisions et pratique.</span></div><span class="go"></span></li>`;
  }
  if (isSunday && proj) {
    const pd = S.projects[proj.id]?.done;
    stepsHtml += `<li class="step opt ${pd ? "done" : ""}"><span class="box">${pd ? ICON.check : "+"}</span>
      <div class="what"><b>Projet du dimanche : ${esc(proj.title)}</b><span class="muted">Facultatif · ${proj.min} min</span></div>
      <span class="go"><a class="btn small ghost" href="#projet-${proj.id}">Ouvrir</a></span></li>`;
  }

  const nl = nextLesson(lessonDone ? 0 : 1);
  const practicePool = practiceItems().length;
  const more = `<section class="stack" aria-labelledby="more-h">
    <h2 id="more-h">En forme ? Fais-en plus</h2>
    <div class="more">
      ${nl ? `<button type="button" data-go="lecon-${nl.id}"><b>Leçon suivante</b><span>${esc(nl.title)} · ${nl.min} min</span></button>` : ""}
      <button type="button" data-go="pratique" ${practicePool ? "" : "disabled"}><b>Plus de pratique</b><span>${practicePool ? "Un exercice de code au hasard parmi tes leçons" : "Disponible après ta première leçon"}</span></button>
      <button type="button" data-go="revisions"><b>Réviser plus</b><span>Des cartes en avance sur le programme</span></button>
      ${proj && !isSunday ? `<button type="button" data-go="projet-${proj.id}"><b>Projet</b><span>${esc(proj.title)} · ${proj.min} min</span></button>` : ""}
    </div></section>`;

  const wk = weekKey(t);
  let weekHtml = "";
  for (let i = 0; i < 7; i++) {
    const k = addDays(wk, i), dd = peekDay(k);
    const full = dd.lessons && dd.lessons.length > 0 && dd.rev >= (dd.revTarget || 0);
    let cls = "fut", inner = "";
    if (k <= t) {
      if (full) { cls = "full"; inner = ICON.check; }
      else if (validated(k)) { cls = "part"; inner = ICON.check; }
      else if (S.jokers.includes(k)) { cls = "joker"; inner = ICON.shield; }
      else if (k < t) cls = "miss";
      else cls = "";
    }
    weekHtml += `<div class="d ${cls} ${k === t ? "today" : ""}"><span class="dot">${inner}</span><span class="wd">${WD[parseKey(k).getDay()]}</span></div>`;
  }
  const usedJ = S.jokers.find(j => weekKey(j) === wk);

  const ms = CH.milestones.find(m => m.date >= t);
  main.innerHTML = `
    <section class="hero">
      <div><p class="label">${esc(longDate(t))}</p><h1>Mission du jour</h1>
      <p class="lead">≈ ${S.settings.minutes} min · ${missionDone ? "terminée" : "2 étapes"}</p></div>
      ${ring(d.xp || 0, goalXP())}
    </section>
    ${fresh ? `<div class="card stack"><h2>Bienvenue sur ton Code Hub</h2>
      <p>Chaque jour, une mission courte : quelques cartes de révision, puis une leçon avec des exercices, dont du vrai code Python qui s'exécute ici même. Les matières tournent toutes seules.</p>
      <p class="muted small">Ta série augmente chaque jour où tu travailles. Un joker par semaine la protège si tu rates un jour, et les révisions seules suffisent à la garder les soirs de fatigue.</p></div>` : ""}
    <ol class="steps">${stepsHtml}</ol>
    ${missionDone ? `<div class="done-banner">${ICON.check}<div><b>Mission accomplie.</b> Ta série est à ${n} jour${n > 1 ? "s" : ""}. Tu peux t'arrêter là, ou continuer ci-dessous.</div></div>` : `<p class="note"><b>Soir de fatigue ?</b> Les révisions seules suffisent à garder ta série.</p>`}
    ${more}
    <div class="grid-2">
      <section class="card">
        <div class="row" style="justify-content:space-between"><h2>Cette semaine</h2><span class="big" style="color:var(--flame)">${n}<span class="small muted"> j</span></span></div>
        <div class="week">${weekHtml}</div>
        <p class="small muted" style="margin-top:12px">${usedJ ? `Joker utilisé ${esc(longDate(usedJ))}. Le prochain arrive lundi.` : "Joker disponible : si tu rates un jour cette semaine, il protège ta série automatiquement."}</p>
      </section>
      <section class="card stack">
        <h2>Cap L2 / L3</h2>
        ${ms ? `<p><span class="big">${daysBetween(t, ms.date)}</span> <span class="muted">jours avant :</span></p><p>${esc(ms.label)}</p>` : `<p>Tous les jalons sont passés.</p>`}
        <a class="small" href="#circuit">Voir la feuille de route</a>
      </section>
    </div>`;
  $$("[data-go]", main).forEach(b => b.addEventListener("click", () => go(b.dataset.go)));
}

/* ================= review ================= */
let RV = null;
function viewReview() {
  const target = revTarget(), d = day();
  if (!RV) {
    const due = dueCards();
    let queue, extra = false;
    if (d.rev < target) queue = due.slice(0, target - d.rev);
    else if (due.length) queue = due.slice(0, 10);
    else { queue = Object.keys(S.cards).filter(id => CARD[id]).sort((a, b) => S.cards[a].due.localeCompare(S.cards[b].due)).slice(0, 6); extra = true; }
    RV = { queue, i: 0, shown: false, done: 0, extra };
  }
  if (!RV.queue.length) {
    main.innerHTML = `<a class="back" href="#aujourdhui">${ICON.left} Aujourd'hui</a><div class="empty"><h1>Aucune carte</h1><p>Termine une leçon pour ajouter des cartes à réviser.</p></div>`;
    RV = null; return;
  }
  if (RV.i >= RV.queue.length) {
    const n = RV.done;
    main.innerHTML = `<a class="back" href="#aujourdhui">${ICON.left} Aujourd'hui</a>
      <div class="card result"><p class="label">Révisions terminées</p><span class="score">${n}</span><p>carte${n > 1 ? "s" : ""} revue${n > 1 ? "s" : ""}. Elles reviendront de plus en plus espacées si tu les connais.</p>
      <div class="row" style="justify-content:center"><a class="btn" href="#aujourdhui">Retour à la mission</a><button type="button" class="btn ghost" id="rv-more">Réviser encore</button></div></div>`;
    $("#rv-more").addEventListener("click", () => { RV = null; viewReviewForce(); });
    RV = null; return;
  }
  const id = RV.queue[RV.i], c = CARD[id], E = (CH.explain || {})[id];
  const graded = RV.graded != null;
  /* explication courte, visible dès que la réponse est affichée */
  const explainHtml = E ? `<div class="explain"><p class="label">Explication</p><p>${esc(E.exp)}</p></div>` : "";
  /* petit cours, déplié avec « Voir plus » */
  const courseHtml = E ? `<div class="minicourse" id="rv-course" ${RV.more ? "" : "hidden"}>
      <p class="label">Le petit cours</p>
      ${E.more.map(p => `<p>${p}</p>`).join("")}
      ${c.from ? `<a class="small" href="#lecon-${c.from}">Revoir la leçon complète : ${esc(LESSON[c.from].title)}</a>` : ""}
    </div>
    <div><button type="button" class="btn ghost small" id="rv-more-btn" aria-expanded="${RV.more ? "true" : "false"}" aria-controls="rv-course">${RV.more ? "Voir moins" : "Voir plus"}</button></div>` : "";
  /* exemples, après Raté ou Difficile */
  const examplesHtml = E && graded ? `<div class="exlist"><p class="label">Exemples</p>
      ${E.ex.map(x => `<div class="exitem"><pre>${esc(x.c)}</pre>${x.out != null ? `<p class="small muted">Ce que Python affiche :</p><div class="console">${esc(x.out)}</div>` : ""}${x.n ? `<p class="small">${esc(x.n)}</p>` : ""}</div>`).join("")}
    </div>` : "";
  let bottom;
  if (!RV.shown) bottom = `<p class="small muted">Réponds dans ta tête, puis vérifie.</p><div><button type="button" class="btn" id="rv-show">Afficher la réponse</button></div>`;
  else if (!graded) bottom = `<div class="backside">${esc(c.a)}</div>${explainHtml}${courseHtml}
        <p class="small muted">Tu avais la bonne réponse ?</p>
        <div class="grades">
          <button type="button" class="grade g0" data-g="0">Raté<span>revient demain</span></button>
          <button type="button" class="grade g1" data-g="1">Difficile<span>revient bientôt</span></button>
          <button type="button" class="grade g2" data-g="2">Facile<span>plus tard</span></button>
        </div>`;
  else bottom = `<div class="backside">${esc(c.a)}</div>
        <div class="regrade ${RV.graded === 0 ? "g0" : "g1"}">${RV.graded === 0 ? "Raté : cette carte revient demain." : "Difficile : cette carte revient bientôt."} On reprend ensemble.</div>
        ${explainHtml}${examplesHtml}${courseHtml}
        <div class="row"><button type="button" class="btn" id="rv-next">${RV.i + 1 < RV.queue.length ? "Carte suivante" : "Terminer"}</button></div>`;
  main.innerHTML = `<a class="back" href="#aujourdhui">${ICON.left} Aujourd'hui</a>
    <div class="row" style="justify-content:space-between"><h1>Révisions</h1><span class="label">${RV.i + 1} / ${RV.queue.length}${RV.extra ? " · en avance" : ""}</span></div>
    <div class="flash s-${c.s}">
      <div>${chip(c.s)}</div>
      <p class="front">${esc(c.q)}</p>
      ${bottom}
    </div>`;
  if (!RV.shown) { const b = $("#rv-show"); b.addEventListener("click", () => { RV.shown = true; viewReview(); }); b.focus(); }
  const mb = $("#rv-more-btn");
  if (mb) mb.addEventListener("click", () => {
    RV.more = !RV.more;
    $("#rv-course").hidden = !RV.more;
    mb.textContent = RV.more ? "Voir moins" : "Voir plus";
    mb.setAttribute("aria-expanded", RV.more ? "true" : "false");
  });
  $$(".grade", main).forEach(b => b.addEventListener("click", () => gradeCard(id, +b.dataset.g)));
  const nx = $("#rv-next");
  if (nx) { nx.addEventListener("click", nextCard); nx.focus({ preventScroll: true }); }
}
function nextCard() {
  RV.i++; RV.shown = false; RV.graded = null; RV.more = false;
  viewReview(); window.scrollTo(0, 0);
}
function viewReviewForce() {
  const due = dueCards();
  const queue = (due.length ? due : Object.keys(S.cards).filter(id => CARD[id]).sort((a, b) => S.cards[a].due.localeCompare(S.cards[b].due))).slice(0, 6);
  RV = { queue, i: 0, shown: false, done: 0, extra: !due.length };
  viewReview();
}
function gradeCard(id, g) {
  const c = S.cards[id] || { box: 0, due: today() };
  if (g === 0) { c.box = 0; c.due = addDays(today(), 1); }
  else if (g === 1) { c.due = addDays(today(), Math.max(1, Math.floor(INTERVALS[Math.min(c.box, 6)] / 2))); }
  else { c.box = Math.min(c.box + 1, 6); c.due = addDays(today(), INTERVALS[c.box]); }
  S.cards[id] = c;
  day().rev += 1;
  RV.done++;
  addXP(2);
  /* Facile : carte suivante. Raté ou Difficile : on affiche l'explication et des exemples avant de continuer. */
  if (g === 2 || !(CH.explain && CH.explain[id])) nextCard();
  else { RV.graded = g; viewReview(); }
}

/* ================= exercises ================= */
const normAns = s => String(s).trim().toLowerCase().replace(/[−–]/g, "-").replace(/\s+/g, " ").replace(/\s*\/\s*/g, "/").replace(/[;.]+$/, "").trim();
function checkSet(input, want) {
  const nums = (String(input).match(/-?\d+/g) || []).map(Number);
  const a = Array.from(new Set(nums)).sort((x, y) => x - y), b = Array.from(new Set(want)).sort((x, y) => x - y);
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

/* code exercise component: mount into container, calls onPass({helped}) */
function mountCode(box, ex, key, onPass, onSkip) {
  const tests = ex.tests.filter(t => !t.bonus), bonus = ex.tests.filter(t => t.bonus);
  const st = { fails: 0, hint: false, sol: false, passed: false };
  const code0 = drafts[key] != null ? drafts[key] : (ex.starter || "");
  box.innerHTML = `
    ${ex.title ? `<h3>${esc(ex.title)}</h3>` : ""}
    <div class="q" style="font-weight:500">${ex.q || ""}</div>
    ${ex.rules ? "" : `<div class="twrap"><table class="ttable"><thead><tr><th>Entrées</th><th>Résultat attendu</th></tr></thead><tbody>${tests.map(t => `<tr><td>${esc(t.in.join("\n") || "(aucune)")}</td><td>${esc(t.out)}</td></tr>`).join("")}</tbody></table></div>`}
    <label class="label" for="ed-${key}">Ton code</label>
    <textarea class="editor" id="ed-${key}" spellcheck="false" autocapitalize="off" autocomplete="off">${esc(code0)}</textarea>
    <details class="fold"><summary>Tester avec mes propres entrées ${ICON.chev}</summary><div class="fold-body">
      <label class="small muted" for="in-${key}">Une entrée par ligne, dans l'ordre des input()</label>
      <textarea class="inputs" id="in-${key}" spellcheck="false">${esc((tests[0] && tests[0].in.join("\n")) || "")}</textarea>
      <div><button type="button" class="btn ghost small" data-act="run">${ICON.play} Exécuter</button></div>
      <div class="console" data-out="run" aria-live="polite"><span class="sys">La sortie de ton programme s'affichera ici.</span></div>
    </div></details>
    <div class="row">
      <button type="button" class="btn" data-act="check">Vérifier avec les tests</button>
      <button type="button" class="btn ghost small" data-act="hint" hidden>Indice</button>
      <button type="button" class="btn ghost small" data-act="sol" hidden>Voir une solution</button>
      <button type="button" class="btn ghost small" data-act="skip" hidden>Passer</button>
    </div>
    <p class="small muted">Les textes affichés par input() ne comptent pas dans le résultat vérifié.</p>
    <div data-out="check" class="tests"></div>
    <div data-out="help" class="stack"></div>`;
  const ed = $(".editor", box), inp = $(".inputs", box);
  editorKeys(ed);
  ed.addEventListener("input", () => saveDraft(key, ed.value));
  const btn = a => $(`[data-act="${a}"]`, box);
  const refresh = () => {
    btn("hint").hidden = !(st.fails >= 1 && !st.hint && ex.hint);
    btn("sol").hidden = !(st.fails >= 2 && !st.sol && ex.sol);
    btn("skip").hidden = !(st.fails >= 2 && !st.passed && onSkip);
  };
  const help = $('[data-out="help"]', box);
  btn("hint").addEventListener("click", () => { st.hint = true; help.insertAdjacentHTML("beforeend", `<div class="tip"><b>Indice</b>${esc(ex.hint)}</div>`); refresh(); });
  btn("sol").addEventListener("click", () => { st.sol = true; help.insertAdjacentHTML("beforeend", `<div class="stack"><p class="label">Une solution possible</p><pre>${esc(ex.sol)}</pre><p class="small muted">Compare avec ton code, puis réécris-le à ta façon : l'exercice sera compté comme aidé.</p></div>`); refresh(); });
  btn("skip").addEventListener("click", () => onSkip && onSkip());
  btn("run").addEventListener("click", async () => {
    const o = $('[data-out="run"]', box);
    o.innerHTML = `<span class="sys">${window.Sk ? "Exécution…" : "Chargement de Python (la première fois seulement)…"}</span>`;
    try {
      const r = await runPython(ed.value, inp.value.split("\n").filter((l, i, a) => !(i === a.length - 1 && l === "")), true);
      o.innerHTML = esc(r.out || "") + (r.err ? `<span class="err">${esc(explainError(r.err))}\n${esc(r.err)}</span>` : "") + (r.missing ? `<span class="sys">\nTon programme a demandé plus d'entrées que tu n'en as donné.</span>` : "") + (!r.out && !r.err ? `<span class="sys">(aucune sortie)</span>` : "");
    } catch (e) { o.innerHTML = `<span class="err">Python n'a pas pu se charger. Vérifie ta connexion, puis réessaie.</span>`; }
  });
  btn("check").addEventListener("click", async () => {
    const out = $('[data-out="check"]', box);
    out.innerHTML = `<p class="small muted">${window.Sk ? "Vérification…" : "Chargement de Python (la première fois seulement)…"}</p>`;
    let html = "", allOk = true, bonusOk = true;
    try {
      const all = tests.concat(bonus);
      for (let k = 0; k < all.length; k++) {
        const t = all[k];
        const r = await runPython(ed.value, t.in, false);
        const got = normOut(r.out), ok = !r.err && got === normOut(t.out);
        if (!ok) { if (t.bonus) bonusOk = false; else allOk = false; }
        html += `<div class="test ${ok ? "ok" : "ko"}"><div class="th">${ok ? ICON.check : ICON.cross} ${t.bonus ? "Test bonus" : "Test " + (k + 1)} · entrées : ${esc(t.in.join(", ") || "aucune")}</div>
          ${ok ? "" : `<div class="cmp"><div><p class="label">Attendu</p><pre>${esc(t.out)}</pre></div><div><p class="label">Obtenu</p><pre>${esc(r.out ? normOut(r.out) : "(rien)")}</pre></div></div>${r.err ? `<p class="small" style="color:var(--bad)">${esc(explainError(r.err))}</p>` : ""}`}</div>`;
      }
    } catch (e) { out.innerHTML = `<p class="small" style="color:var(--bad)">Python n'a pas pu se charger. Vérifie ta connexion, puis réessaie.</p>`; return; }
    out.innerHTML = html;
    if (allOk) {
      out.insertAdjacentHTML("afterbegin", `<div class="fb ok"><b>Tous les tests passent.</b>${bonus.length ? (bonusOk ? "<span>Bonus réussi aussi.</span>" : "<span>Le test bonus ne passe pas encore : c'est facultatif.</span>") : ""}</div>`);
      if (!st.passed) { st.passed = true; onPass({ helped: st.sol, bonus: bonus.length ? bonusOk : null }); }
    } else { st.fails++; out.insertAdjacentHTML("afterbegin", `<div class="fb ko"><b>Pas encore.</b><span>Compare le résultat attendu et le tien, test par test.</span></div>`); }
    refresh();
  });
}
function editorKeys(ed) {
  ed.addEventListener("keydown", e => {
    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault();
      const s = ed.selectionStart, en = ed.selectionEnd;
      ed.setRangeText("    ", s, en, "end");
      ed.dispatchEvent(new Event("input"));
    } else if (e.key === "Enter") {
      const s = ed.selectionStart, v = ed.value;
      const lineStart = v.lastIndexOf("\n", s - 1) + 1;
      const line = v.slice(lineStart, s);
      let ind = (/^\s*/.exec(line) || [""])[0];
      if (/:\s*$/.test(line)) ind += "    ";
      e.preventDefault();
      ed.setRangeText("\n" + ind, s, ed.selectionEnd, "end");
      ed.dispatchEvent(new Event("input"));
    }
  });
}

/* ================= lesson ================= */
let LS = null;
function viewLesson(id) {
  const l = LESSON[id];
  if (!LS || LS.id !== id) LS = { id, phase: "cours", i: 0, res: [] };
  const done = S.lessons[id];
  const head = `<a class="back" href="#circuit">${ICON.left} Circuit</a>
    <header class="lesson-head s-${l.s}"><div class="row">${chip(l.s)}<span class="label">${l.min} min${done ? " · déjà faite" : ""}</span></div>
    <h1>${esc(l.title)}</h1><p class="goal">${esc(l.goal)}</p></header>`;

  if (LS.phase === "cours") {
    main.innerHTML = head + `
      <section class="sec s-${l.s}"><div class="prose">${l.body.map(p => `<p>${p}</p>`).join("")}</div></section>
      ${l.code ? `<section class="sec"><p class="label">Exemple, à exécuter</p><pre>${esc(l.code)}</pre>
        <div><button type="button" class="btn ghost small" id="ex-run">${ICON.play} Exécuter l'exemple</button></div><div class="console" id="ex-out" hidden></div></section>` : ""}
      ${l.pre ? `<section class="sec"><p class="label">Exemple</p><pre>${esc(l.pre)}</pre></section>` : ""}
      <section class="sec"><p class="label">Pièges</p><ul class="traps">${l.traps.map(t => `<li><span>${t}</span></li>`).join("")}</ul></section>
      <p class="tip"><b>Astuce</b>${l.tip}</p>
      ${l.solo ? `<section class="solo"><p class="label">Mission pratique · facultatif · sur ta machine</p><h3>${esc(l.solo.title)}</h3><ol>${l.solo.steps.map(s => `<li>${s}</li>`).join("")}</ol></section>` : ""}
      <div class="row"><button type="button" class="btn" id="to-ex">Passer aux exercices (${l.exs.length})</button></div>`;
    $("#to-ex").addEventListener("click", () => { LS.phase = "ex"; LS.i = 0; LS.res = []; viewLesson(id); window.scrollTo(0, 0); });
    const r = $("#ex-run");
    if (r) r.addEventListener("click", async () => {
      const o = $("#ex-out"); o.hidden = false; o.innerHTML = `<span class="sys">${window.Sk ? "Exécution…" : "Chargement de Python (la première fois seulement)…"}</span>`;
      try { const res = await runPython(l.code, [], true); o.innerHTML = esc(res.out) + (res.err ? `<span class="err">${esc(res.err)}</span>` : ""); }
      catch (e) { o.innerHTML = `<span class="err">Python n'a pas pu se charger. Vérifie ta connexion.</span>`; }
    });
    return;
  }

  if (LS.phase === "fin") {
    const ok = LS.res.filter(x => x === "ok").length, tot = l.exs.length;
    main.innerHTML = head + `<div class="card result">
      <p class="label">Leçon terminée</p><span class="score">${ok}/${tot}</span>
      <p>${ok === tot ? "Sans faute." : ok >= tot - 1 ? "Très bien." : "C'est fait. Les cartes de cette leçon t'aideront à fixer ce qui a coincé."}</p>
      <p class="small muted">${LS.newCards ? `${LS.newCards} nouvelles cartes rejoignent tes révisions à partir de demain.` : "Tu avais déjà fait cette leçon : pas de nouvelles cartes."}</p>
      <div class="row" style="justify-content:center"><a class="btn" href="#aujourdhui">Retour à la mission</a>${nextLesson() ? `<a class="btn ghost" href="#lecon-${nextLesson().id}">Leçon suivante</a>` : ""}</div></div>`;
    return;
  }

  /* exercises */
  const ex = l.exs[LS.i];
  const prog = l.exs.map((_, k) => `<i class="${LS.res[k] === "ok" ? "ok" : LS.res[k] ? "ko" : k === LS.i ? "cur" : ""}"></i>`).join("");
  main.innerHTML = head + `<div class="exbox s-${l.s}"><div class="prog" aria-label="Exercice ${LS.i + 1} sur ${l.exs.length}">${prog}</div><div id="exslot" class="stack"></div><div id="exnext"></div></div>`;
  const slot = $("#exslot"), nextBox = $("#exnext");
  const showNext = () => {
    nextBox.innerHTML = `<button type="button" class="btn" id="nx">${LS.i + 1 < l.exs.length ? "Suivant" : "Terminer la leçon"}</button>`;
    const b = $("#nx"); b.focus({ preventScroll: true });
    b.addEventListener("click", () => { LS.i++; if (LS.i >= l.exs.length) finishLesson(l); else viewLesson(id); });
  };
  const fb = (ok, why, extra) => `<div class="fb ${ok ? "ok" : "ko"}"><b>${ok ? "Correct." : "Pas tout à fait."}</b>${extra ? `<span>${extra}</span>` : ""}<span>${why}</span></div>`;

  if (ex.t === "mcq") {
    slot.innerHTML = `<div class="q">${ex.q}</div><div class="opts">${ex.o.map((o, k) => `<button type="button" class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div><div id="fbk"></div>`;
    $$(".opt", slot).forEach(b => b.addEventListener("click", () => {
      const k = +b.dataset.k, ok = k === ex.a;
      $$(".opt", slot).forEach(x => { x.disabled = true; if (+x.dataset.k === ex.a) x.classList.add("ok"); });
      if (!ok) b.classList.add("ko");
      LS.res[LS.i] = ok ? "ok" : "ko";
      $("#fbk").innerHTML = fb(ok, ex.why);
      showNext();
    }));
  } else if (ex.t === "type" || ex.t === "set") {
    slot.innerHTML = `<div class="q">${ex.q}</div>
      <form id="tf" class="row" style="flex-wrap:nowrap"><label class="sr" for="ta">Ta réponse</label><input class="field" id="ta" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${ex.t === "set" ? "ex. {1, 2, 3}" : "Ta réponse"}"><button class="btn" type="submit">Valider</button></form>
      <div id="fbk"></div>`;
    const inp = $("#ta"); inp.focus({ preventScroll: true });
    $("#tf").addEventListener("submit", e => {
      e.preventDefault();
      if (inp.disabled || !inp.value.trim()) return;
      const ok = ex.t === "set" ? checkSet(inp.value, ex.a) : ex.a.some(a => normAns(a) === normAns(inp.value));
      inp.disabled = true; inp.classList.add(ok ? "ok" : "ko");
      $("button", $("#tf")).disabled = true;
      LS.res[LS.i] = ok ? "ok" : "ko";
      const right = ex.t === "set" ? "{" + ex.a.join(", ") + "}" : ex.a[0];
      $("#fbk").innerHTML = fb(ok, ex.why, ok ? "" : `Réponse attendue : <code>${esc(right)}</code>`);
      showNext();
    });
  } else if (ex.t === "code") {
    mountCode(slot, ex, l.id + ":" + LS.i, r => { LS.res[LS.i] = r.helped ? "ko" : "ok"; showNext(); },
      () => { LS.res[LS.i] = "ko"; LS.i++; if (LS.i >= l.exs.length) finishLesson(l); else viewLesson(id); });
  }
}
function finishLesson(l) {
  const ok = LS.res.filter(x => x === "ok").length;
  const first = !S.lessons[l.id];
  let newCards = 0;
  if (first) {
    S.lessons[l.id] = { done: today(), score: ok, total: l.exs.length };
    l.cards.forEach((c, i) => { const cid = l.id + ":" + i; if (!S.cards[cid]) { S.cards[cid] = { box: 0, due: addDays(today(), 1) }; newCards++; } });
  } else S.lessons[l.id].best = Math.max(S.lessons[l.id].best || S.lessons[l.id].score, ok);
  const d = day();
  if (!d.lessons.includes(l.id)) d.lessons.push(l.id);
  LS.phase = "fin"; LS.newCards = newCards;
  addXP(first ? 20 + ok * 5 : 10);
  viewLesson(l.id); window.scrollTo(0, 0);
}

/* ================= practice ================= */
function practiceItems() {
  const items = [];
  CH.lessons.forEach(l => { if (S.lessons[l.id]) l.exs.forEach((e, k) => { if (e.t === "code") items.push([l, k]); }); });
  return items;
}
let PR = null;
function viewPractice() {
  const items = practiceItems();
  if (!items.length) { main.innerHTML = `<a class="back" href="#aujourdhui">${ICON.left} Aujourd'hui</a><div class="empty"><h1>Pas encore d'exercices</h1><p>Fais ta première leçon pour débloquer la pratique.</p></div>`; return; }
  if (!PR || !items.some(([l, k]) => l.id === PR[0].id && k === PR[1])) PR = items[Math.floor(Math.random() * items.length)];
  const [l, k] = PR;
  main.innerHTML = `<a class="back" href="#aujourdhui">${ICON.left} Aujourd'hui</a>
    <div class="row" style="justify-content:space-between"><h1>Pratique</h1>${chip(l.s)}</div>
    <p class="muted">Tiré de la leçon « ${esc(l.title)} ». Ton code précédent est conservé.</p>
    <div class="exbox" id="prbox"></div>
    <div class="row"><button type="button" class="btn ghost" id="pr-next">Un autre exercice</button></div>`;
  mountCode($("#prbox"), l.exs[k], l.id + ":" + k, () => { const d = day(); const tag = "pr:" + l.id + ":" + k; d.prac = d.prac || []; if (!d.prac.includes(tag)) { d.prac.push(tag); addXP(10); } }, null);
  $("#pr-next").addEventListener("click", () => {
    if (items.length > 1) { let n; do { n = items[Math.floor(Math.random() * items.length)]; } while (n[0].id === l.id && n[1] === k); PR = n; }
    viewPractice(); window.scrollTo(0, 0);
  });
}

/* ================= projects ================= */
function viewProjects() {
  main.innerHTML = `<div><p class="label">Le dimanche · ≈ 30 min</p><h1>Projets</h1></div>
    <p class="muted">Un petit programme complet qui réunit ce que tu as appris. Le dimanche, le prochain apparaît dans ta mission, mais tu peux en ouvrir un quand tu veux.</p>
    <div class="stack">${CH.projects.map(p => {
      const ok = unlocked(p), done = S.projects[p.id]?.done;
      const req = p.after.map(id => LESSON[id].title).join(", ");
      return `<${ok ? `a href="#projet-${p.id}"` : "div"} class="lrow" style="border:1px solid var(--line);border-radius:10px;background:var(--surface)">
        <span class="st ${done ? "ok" : ""}" style="--sc:var(--signal)">${done ? ICON.check : ok ? "" : ICON.lock}</span>
        <span class="t"><b>${esc(p.title)}</b><span>${done ? "Réussi" : ok ? esc(p.intro) : "Après : " + esc(req)}</span></span>
        <span class="meta">${p.min} min</span></${ok ? "a" : "div"}>`;
    }).join("")}</div>`;
}
function viewProject(id) {
  const p = PROJECT[id];
  if (!unlocked(p)) { go("projets"); return; }
  const done = S.projects[id]?.done;
  main.innerHTML = `<a class="back" href="#projets">${ICON.left} Projets</a>
    <header class="lesson-head"><p class="label">Projet · ${p.min} min${done ? " · réussi" : ""}</p><h1>${esc(p.title)}</h1><p class="goal">${esc(p.intro)}</p></header>
    <section class="sec"><p class="label">Consignes</p><ul class="rules">${p.rules.map(r => `<li><span>${r}</span></li>`).join("")}</ul></section>
    <section class="sec"><p class="label">Tests</p><div class="twrap"><table class="ttable"><thead><tr><th>Entrées</th><th>Résultat attendu</th></tr></thead><tbody>
      ${p.tests.map(t => `<tr><td>${esc(t.in.join("\n"))}</td><td>${esc(t.out)}${t.bonus ? "  (bonus)" : ""}</td></tr>`).join("")}</tbody></table></div>
      ${p.bonusText ? `<p class="small muted">${p.bonusText}</p>` : ""}</section>
    <div class="exbox" id="pjbox"></div>`;
  mountCode($("#pjbox"), Object.assign({}, p, { q: "", title: "", rules: true }), "proj:" + id, r => {
    const first = !S.projects[id]?.done;
    S.projects[id] = { done: S.projects[id]?.done || today(), helped: r.helped, bonus: r.bonus };
    day().project = true;
    if (first) addXP(r.helped ? 25 : 50); else save();
  }, null);
}

/* ================= circuit ================= */
function viewCircuit() {
  const per = CH.subjects.map(s => { const ls = CH.lessons.filter(l => l.s === s.id); return { s, ls, done: ls.filter(l => S.lessons[l.id]).length }; });
  const stations = per.map(({ s, ls, done }) => {
    const r = 18, c = 2 * Math.PI * r, p = ls.length ? done / ls.length : 0;
    return `<a class="station s-${s.id} ${p === 1 ? "full" : ""}" href="#sub-${s.id}" style="--sc:var(--s-${s.id})" aria-label="${esc(s.long)} : ${done} leçons sur ${ls.length}">
      <svg viewBox="0 0 46 46"><circle class="pad" cx="23" cy="23" r="${r}"/>${p > 0 ? `<circle class="arc" cx="23" cy="23" r="${r}" stroke-dasharray="${(c * p).toFixed(1)} ${c.toFixed(1)}"/>` : ""}</svg>
      <span class="nm">${esc(s.name)}</span><span class="ct">${done}/${ls.length}</span></a>`;
  }).join("");
  const nxt = nextLesson();
  const t = today();
  main.innerHTML = `<div><p class="label">Circuit vers la L2 / L3</p><h1>Ta progression</h1></div>
    <div class="card"><div class="circuit">${stations}</div></div>
    ${nxt ? `<p class="note">Prochaine leçon conseillée : <a href="#lecon-${nxt.id}">${esc(nxt.title)}</a>. Tu peux aussi ouvrir n'importe quelle leçon ci-dessous.</p>` : ""}
    ${per.map(({ s, ls }) => ls.length ? `<section class="subject s-${s.id}" id="sub-${s.id}"><h2>${esc(s.long)}</h2><div>
      ${ls.map(l => { const d = S.lessons[l.id]; return `<a class="lrow" href="#lecon-${l.id}"><span class="st ${d ? "ok" : ""}">${d ? ICON.check : ""}</span><span class="t"><b>${esc(l.title)}</b><span>${esc(l.goal)}</span></span><span class="meta">${d ? d.score + "/" + d.total : l.min + " min"}</span></a>`; }).join("")}
      </div></section>` : "").join("")}
    <section class="card stack"><h2>Feuille de route L2 / L3</h2>
      <p class="small muted">✓ acquis · ~ en cours · ○ à venir. Les éléments à venir arriveront au fil des semaines.</p>
      ${CH.roadmap.map(g => `<div class="stack s-${g.s}" style="gap:8px"><h3 style="color:var(--sc)">${esc(SUBJ[g.s].long)}</h3><ul class="road">
        ${g.items.map(it => { const ls = it.lessons || []; const nd = ls.filter(id => S.lessons[id]).length; const st = it.done || (ls.length && nd === ls.length) ? "ok" : nd ? "wip" : "todo";
          return `<li class="${st === "todo" ? "todo-row" : ""}"><span class="mk ${st}">${st === "ok" ? "✓" : st === "wip" ? "~" : "○"}</span><span>${esc(it.t)}${ls.length && st !== "ok" ? ` <span class="muted small">(${nd}/${ls.length})</span>` : ""}</span></li>`; }).join("")}
      </ul></div>`).join("")}
    </section>
    <section class="card stack"><h2>Jalons</h2><div class="mile">${CH.milestones.map(m => `<span class="dd">${m.date >= t ? "J-" + daysBetween(t, m.date) : "passé"}</span><span>${esc(m.label)} <span class="muted small">· ${esc(longDate(m.date))} ${m.date.slice(0, 4)}</span></span>`).join("")}</div></section>`;
  $$(".station", main).forEach(a => a.addEventListener("click", e => { e.preventDefault(); const el = document.getElementById(a.getAttribute("href").slice(1)); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }));
}

/* ================= notes ================= */
function viewNotes() {
  main.innerHTML = `<div><p class="label">À relire dans le train</p><h1>Fiches</h1></div>
    <p class="muted">Ce que tu sais déjà, puis les notions de chaque leçon terminée. Ton ancien <a href="https://claude.ai/artifact/4eiVK7hreCs7vTnWekTH2y" target="_blank" rel="noopener">carnet d'informatique</a> reste disponible, avec tout le détail sur le binaire, le CA2 et les flottants.</p>
    ${CH.subjects.map(s => {
      const seed = CH.seedCards.filter(c => c.s === s.id);
      const ls = CH.lessons.filter(l => l.s === s.id && S.lessons[l.id]);
      if (!seed.length && !ls.length) return "";
      return `<details class="fold s-${s.id}"><summary><span>${chip(s.id)} ${esc(s.long)}</span>${ICON.chev}</summary><div class="fold-body">
        ${seed.length ? `<div class="stack" style="gap:8px"><p class="label">Déjà acquis</p><div class="qa">${seed.map(c => `<div><b>${esc(c.q)}</b><span>${esc(c.a)}</span></div>`).join("")}</div></div>` : ""}
        ${ls.map(l => `<div class="stack" style="gap:8px"><h3>${esc(l.title)}</h3><div class="qa">${l.cards.map(c => `<div><b>${esc(c.q)}</b><span>${esc(c.a)}</span></div>`).join("")}</div>${l.code ? `<pre>${esc(l.code)}</pre>` : l.pre ? `<pre>${esc(l.pre)}</pre>` : ""}</div>`).join("")}
      </div></details>`;
    }).join("")}`;
}

/* ================= settings ================= */
let confirmReset = false, importAsk = null;
const encodeState = () => btoa(unescape(encodeURIComponent(JSON.stringify(S))));
function decodeState(code) { try { const o = JSON.parse(decodeURIComponent(escape(atob(String(code).replace(/\s+/g, ""))))); return o && o.v === 1 && o.cards ? o : null; } catch (e) { return null; } }
function viewSettings() {
  const st = { online: "Ta progression est enregistrée en ligne : tu la retrouves sur tous tes appareils, et Claude peut la lire pour adapter tes leçons.", local: "Ta progression est enregistrée dans ce navigateur, sur cet appareil. Pour changer d'appareil ou faire le point avec Claude, utilise ton code de progression ci-dessous.", readonly: "Ta progression ne peut pas être enregistrée en ligne depuis ce compte : elle reste sur cet appareil." }[storeStatus];
  const nDone = Object.keys(S.lessons).length;
  main.innerHTML = `<a class="back" href="#aujourdhui">${ICON.left} Aujourd'hui</a><h1>Réglages</h1>
    <section class="card stack"><h2>Durée de la mission</h2>
      <p class="muted small">Change le nombre de cartes de révision par jour et ton objectif d'XP.</p>
      <div class="seg" role="group" aria-label="Minutes par jour">${[10, 15, 20].map(m => `<button type="button" data-m="${m}" aria-pressed="${S.settings.minutes === m}">${m} min</button>`).join("")}</div></section>
    <section class="card stack"><h2>Série et joker</h2>
      <p class="small">Un jour compte dans ta série dès que tu fais tes révisions, une leçon ou un projet. Chaque semaine, un joker protège automatiquement ta série si tu rates un seul jour.</p>
      <p class="small muted">Série actuelle : ${streak()} jour${streak() > 1 ? "s" : ""} · ${nDone} leçon${nDone > 1 ? "s" : ""} terminée${nDone > 1 ? "s" : ""} · joker ${jokerFree() ? "disponible" : "utilisé cette semaine"}.</p></section>
    <section class="card stack"><h2>Sauvegarde</h2><p class="small">${st}</p></section>
    <section class="card stack"><h2>Code de progression</h2>
      <p class="small">Pour passer d'un appareil à l'autre, ou pour que Claude fasse le point avec toi : copie ton code, puis colle-le sur l'autre appareil ou dans ta conversation avec Claude.</p>
      <div class="row"><button type="button" class="btn ghost" id="ex-copy">Copier mon code</button></div>
      <textarea class="inputs" id="ex-code" readonly hidden aria-label="Ton code de progression"></textarea>
      <label class="small muted" for="im-code">Importer un code (remplace la progression de cet appareil)</label>
      <textarea class="inputs" id="im-code" spellcheck="false" placeholder="Colle ici un code de progression"></textarea>
      ${importAsk ? `<div class="confirm"><p class="small"><b>Remplacer la progression de cet appareil ?</b> ${esc(importAsk.summary)}</p><div class="row"><button type="button" class="btn" id="im-yes">Oui, importer</button><button type="button" class="btn ghost" id="im-no">Annuler</button></div></div>` : `<div class="row"><button type="button" class="btn ghost" id="im-go">Importer</button></div>`}
      <p class="small" id="im-msg" role="status"></p></section>
    <section class="card stack"><h2>Tout recommencer</h2>
      ${confirmReset ? `<div class="confirm"><p class="small"><b>Effacer toute ta progression ?</b> Série, leçons, cartes et projets seront remis à zéro.</p><div class="row"><button type="button" class="btn" id="rs-yes" style="background:var(--bad);color:#fff">Oui, tout effacer</button><button type="button" class="btn ghost" id="rs-no">Annuler</button></div></div>` : `<div><button type="button" class="btn ghost" id="rs">Réinitialiser la progression</button></div>`}</section>`;
  $$("[data-m]", main).forEach(b => b.addEventListener("click", () => { S.settings.minutes = +b.dataset.m; const d = day(); delete d.revTarget; save(); viewSettings(); renderStats(); toast("Mission : " + b.dataset.m + " min"); }));
  const rs = $("#rs"); if (rs) rs.addEventListener("click", () => { confirmReset = true; viewSettings(); });
  const no = $("#rs-no"); if (no) no.addEventListener("click", () => { confirmReset = false; viewSettings(); });
  $("#ex-copy").addEventListener("click", () => {
    const code = encodeState(), ta = $("#ex-code");
    ta.value = code; ta.hidden = false;
    const fallback = () => { ta.focus(); ta.select(); toast("Code sélectionné : copie-le"); };
    try { navigator.clipboard.writeText(code).then(() => toast("Code copié"), fallback); } catch (e) { fallback(); }
  });
  const imGo = $("#im-go");
  if (imGo) imGo.addEventListener("click", () => {
    const o = decodeState($("#im-code").value);
    if (!o) { $("#im-msg").textContent = "Ce code n'est pas valide. Vérifie que tu l'as copié en entier."; return; }
    const n = Object.keys(o.lessons || {}).length;
    importAsk = { data: o, summary: n + " leçon" + (n > 1 ? "s" : "") + " terminée" + (n > 1 ? "s" : "") + " dans ce code." };
    viewSettings();
  });
  const imNo = $("#im-no"); if (imNo) imNo.addEventListener("click", () => { importAsk = null; viewSettings(); });
  const imYes = $("#im-yes"); if (imYes) imYes.addEventListener("click", () => { S = normalize(importAsk.data); importAsk = null; save(); RV = null; LS = null; toast("Progression importée"); go("aujourdhui"); });
  const yes = $("#rs-yes"); if (yes) yes.addEventListener("click", () => { confirmReset = false; S = freshState(); drafts = {}; try { localStorage.removeItem(DRAFT_KEY); } catch (e) {} save(); RV = null; LS = null; toast("Progression effacée"); go("aujourdhui"); });
}

/* ================= boot ================= */
window.addEventListener("hashchange", () => { if (!location.hash.startsWith("#revisions")) RV = null; route(); window.scrollTo(0, 0); });
route();
connectStore();
setTimeout(() => { ensureSkulpt().catch(() => {}); }, 4000);
let lastDay = today();
document.addEventListener("visibilitychange", () => { if (!document.hidden && today() !== lastDay) { lastDay = today(); RV = null; route(); } });
})();
