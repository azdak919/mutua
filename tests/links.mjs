// Vérifie les liens internes des pages HTML et interdit les liens vers des dépôts privés (404 pour le public).
import fs from 'node:fs';
const PRIVATE = /https:\/\/github\.com\/azdak919\/(mutua|mutua-studio|mutua-jurisdictions|mutua-ops)(["/#?]|$)/;
let bad = 0;
for (const f of fs.readdirSync('.').filter((n) => n.endsWith('.html'))) {
  const s = fs.readFileSync(f, 'utf8');
  for (const [, url] of s.matchAll(/(?:href|src)="([^"]*)"/g)) {
    if (PRIVATE.test(url)) { console.error(`${f}: lien vers un dépôt privé : ${url}`); bad++; continue; }
    if (/^(https?:|mailto:|#|data:|javascript:)/.test(url) || !url) continue;
    const p = decodeURIComponent(url.split(/[?#]/)[0]);
    if (p && !fs.existsSync(p)) { console.error(`${f}: lien interne brisé : ${url}`); bad++; }
  }
}
for (const f of ['assets/js/atlas.js', 'assets/js/jurisdiction.js']) {
  if (PRIVATE.test(fs.readFileSync(f, 'utf8'))) { console.error(`${f}: lien vers un dépôt privé`); bad++; }
}
if (bad) process.exit(1);
console.log('Liens : OK');
