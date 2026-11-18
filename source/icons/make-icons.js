// Génère les icônes PNG à partir de icon.svg (nécessite Playwright).
// Usage : node source/icons/make-icons.js
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..", "..");
const svg = fs.readFileSync(path.join(__dirname, "icon.svg"), "utf8");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const shot = async (size, file, pad) => {
    await p.setViewportSize({ width: size, height: size });
    const inner = pad ? `<div style="width:${size}px;height:${size}px;background:#0a1322;display:grid;place-items:center"><div style="width:${size * 0.8}px;height:${size * 0.8}px">${svg.replace('rx="112"', 'rx="0"')}</div></div>` : svg;
    await p.setContent(`<html><body style="margin:0">${inner.replace("<svg ", `<svg width="${pad ? size * 0.8 : size}" height="${pad ? size * 0.8 : size}" `)}</body></html>`);
    await p.screenshot({ path: path.join(root, file), omitBackground: !pad });
  };
  await shot(192, "icon-192.png");
  await shot(512, "icon-512.png");
  await shot(180, "apple-touch-icon.png", true);
  await shot(512, "icon-maskable-512.png", true);
  fs.copyFileSync(path.join(__dirname, "icon.svg"), path.join(root, "icon.svg"));
  await b.close();
})();
