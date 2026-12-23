// Construit Code Hub.
//   node source/build.js                  → le site (index.html, sw.js, manifest) à la racine du dépôt
//   node source/build.js --artifact FILE  → la version artefact Claude (sauvegarde sur le compte)
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const src = __dirname, root = path.join(src, "..");
const read = f => fs.readFileSync(path.join(src, f), "utf8");
const content = read("content.js") + "\n" + read("explain.js") + "\n" + read("cyber.js"), app = read("app.js"), shell = read("shell.html");
for (const [n, s] of [["content.js", content], ["app.js", app]]) if (/<\/script/i.test(s)) throw new Error(n + " contient </script");
const body = shell.replace("/*CONTENT*/", () => content).replace("/*APP*/", () => app);
const SKULPT = ["https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt.min.js", "https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/skulpt-stdlib.js"];

const ai = process.argv.indexOf("--artifact");
if (ai > -1) {
  fs.writeFileSync(path.resolve(process.argv[ai + 1]), body);
  console.log("Artefact écrit :", process.argv[ai + 1]);
  process.exit(0);
}

const desc = "Mon programme d'informatique et de cybersécurité vers une école d'ingé : une mission de 15 minutes par jour, révisions espacées, leçons, code Python exécuté dans la page et projets.";
const siteBody = body.replace(/<meta name="claude:viewport-fit-sides"[^>]*>\n?/, () => "").replace(/<title>[^<]*<\/title>\n?/, () => "");
const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Code Hub</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#0a1322" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta property="og:title" content="Code Hub">
<meta property="og:description" content="${desc}">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Code Hub">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>
</head>
<body>
${siteBody}
<script>
if ("serviceWorker" in navigator) window.addEventListener("load", () => {
  let had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js").then(reg => {
    document.addEventListener("visibilitychange", () => { if (!document.hidden) reg.update().catch(() => {}); });
  }).catch(() => {});
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!had) { had = true; return; }
    if (document.querySelector(".update-bar")) return;
    const b = document.createElement("div");
    b.className = "update-bar"; b.setAttribute("role", "status");
    b.innerHTML = 'Nouvelle version de Code Hub. <button type="button">Recharger</button>';
    b.querySelector("button").addEventListener("click", () => location.reload());
    document.body.appendChild(b);
  });
});
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(root, "index.html"), html);

const manifest = {
  name: "Code Hub", short_name: "Code Hub", description: desc, lang: "fr",
  start_url: "./", scope: "./", display: "standalone", background_color: "#0a1322", theme_color: "#0a1322",
  icons: [
    { src: "icon-192.png", sizes: "192x192", type: "image/png" },
    { src: "icon-512.png", sizes: "512x512", type: "image/png" },
    { src: "icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
  ]
};
fs.writeFileSync(path.join(root, "manifest.webmanifest"), JSON.stringify(manifest, null, 2) + "\n");

const hash = crypto.createHash("sha1").update(html).digest("hex").slice(0, 10);
const assets = ["./", "index.html", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
const sw = `// Code Hub : fonctionnement hors connexion. Généré par source/build.js
const CACHE = "codehub-${hash}";
const ASSETS = ${JSON.stringify(assets)};
const PYTHON = ${JSON.stringify(SKULPT)};
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(ASSETS);
    await Promise.all(PYTHON.map(u => c.add(new Request(u, { mode: "cors" })).catch(() => {})));
  }).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (PYTHON.includes(req.url)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; })));
    return;
  }
  const cacheable = url.origin === location.origin || /(^|\\.)fonts\\.(googleapis|gstatic)\\.com$/.test(url.hostname);
  if (!cacheable) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(hit => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error())))
  );
});
`;
fs.writeFileSync(path.join(root, "sw.js"), sw);
console.log("Site construit :", path.join(root, "index.html"), Math.round(html.length / 1024) + " Ko");
