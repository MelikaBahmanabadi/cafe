import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const root = process.cwd();
const out = join(root, "pages");
const read = (p) => readFileSync(join(root, p), "utf8");
const write = (p, value) => {
  const target = join(out, p);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, value);
};

const html = read("src/site/body.html");
let js = read("public/js/main.js");
// The source stylesheet references font files that are not part of the exported asset bundle.
// Load the same families from Google Fonts and remove broken local @font-face declarations.
const css = read("public/css/style.css").replace(/@font-face\s*\{[^}]*\}/g, "");

// Export the same generated media with repository-relative URLs.
const mediaPath = /\/__l5e\/assets-v1\/([^/]+)\/([^/"'`]+)/g;
let pageHtml = html.replace(mediaPath, "./assets/generated/$1/$2");
js = js.replace(mediaPath, "./assets/generated/$1/$2");

// GitHub Pages has no server runtime: never submit personal information or claim success.
const newsletterStart = js.indexOf("      btn.disabled = true;", js.indexOf("/* ---------- Newsletter"));
const newsletterEnd = js.indexOf("      finally { btn.disabled = false; }", newsletterStart);
if (newsletterStart < 0 || newsletterEnd < 0) throw new Error("Newsletter export marker missing");
js = js.slice(0, newsletterStart) + "      toast('Newsletter registration is unavailable on GitHub Pages. No information was saved.');" + js.slice(newsletterEnd + "      finally { btn.disabled = false; }".length);
const reservationStart = js.indexOf("    err.textContent = ''; btn.disabled = true;");
const reservationEnd = js.indexOf("    finally { btn.disabled = false; btn.textContent = 'Confirm reservation'; }", reservationStart);
if (reservationStart < 0 || reservationEnd < 0) throw new Error("Reservation export marker missing");
js = js.slice(0, reservationStart) + "    err.textContent = 'Online reservations are unavailable on GitHub Pages. No reservation was saved.';" + js.slice(reservationEnd + "    finally { btn.disabled = false; btn.textContent = 'Confirm reservation'; }".length);
if (js.includes("fetch('/api/public/")) throw new Error("Server-only form remains in static output");

const document = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#1A0E08">
  <meta name="description" content="Ember & Oak is a specialty coffee house. Cinematically crafted espresso, slow mornings and a warm place to stay a while.">
  <title>Ember & Oak — Specialty Coffee House</title>
  <link rel="icon" type="image/svg+xml" href="./assets/icons/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..700&family=Instrument+Serif:ital@0;1&family=Manrope:wght@300;400;500;600;700&family=Vazirmatn:wght@300;400;500;600;700&family=Noto+Sans+Arabic:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="./css/style.css">
  <link rel="stylesheet" href="./css/languages.css">
</head>
<body>
${pageHtml}
<script src="./js/i18n.js" defer></script>
<script src="./js/main.js" defer></script>
</body>
</html>`;

write("index.html", document);
write("404.html", document);
mkdirSync(join(out, "css"), { recursive: true });
mkdirSync(join(out, "js"), { recursive: true });
write("css/style.css", css);
write("css/languages.css", read("public/css/languages.css"));
write("js/i18n.js", read("public/js/i18n.js"));
cpSync(join(root, "public/assets"), join(out, "assets"), { recursive: true });
write("js/main.js", js);
write(".nojekyll", "");
console.log("Prepared static GitHub Pages site in ./pages");
