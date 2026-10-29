/** SPDX-License-Identifier: Apache-2.0 */
// Site Mutua dans les 39 langues de l’interface du Studio : chaque page × chaque langue.
// Vérifie : lang/dir, liste des langues, aucun texte resté en anglais (sauf identique dans la table),
// compteur de l’Atlas traduit, pas de débordement horizontal à 390 px, aucune erreur navigateur.
// Usage : node tests/site-langs.mjs [langues…]   (MUTUA_SHOTS=dossier pour des captures)
import fs from 'node:fs';
import { chromium } from 'playwright';
import { openChecked, waitForAtlas } from './helpers.mjs';

const LANGS = ['fr', 'en', 'es', 'ca', 'de', 'it', 'nl', 'pt', 'ar', 'bg', 'cs', 'da', 'el', 'et', 'fi', 'ga', 'he', 'hi', 'hr', 'hu', 'id', 'is', 'ja', 'ko', 'lt', 'lv', 'mt', 'nb', 'nn', 'pl', 'ro', 'ru', 'sk', 'sl', 'sv', 'th', 'tr', 'vi', 'zh'];
const PAGES = ['index', 'docs', 'licensing', 'territoires'];
const RTL = new Set(['ar', 'he']);
const wanted = process.argv.slice(2).length ? process.argv.slice(2) : LANGS;
const shots = process.env.MUTUA_SHOTS || '';
if (shots) fs.mkdirSync(shots, { recursive: true });

const browser = await chromium.launch({ headless: true });
let bad = 0;
try {
  for (const l of wanted) {
    let here = 0;
    const fail = m => { bad++; here++; console.log(`✗ ${l} : ${m}`); };
    for (const p of PAGES) {
      let page;
      try { page = await openChecked(browser, `/work/${p}.html?lang=${l}`, { width: 390, height: 844 }); }
      catch (e) { fail(`${p} : ${e.message.split('\n')[0]}`); continue; }
      try {
        await page.waitForFunction(() => !document.documentElement.hasAttribute('data-lang-loading'), null, { timeout: 10_000 });
        if (p === 'territoires') await waitForAtlas(page);
        const r = await page.evaluate((lang) => {
          const tab = (window.MutuaSiteI18n || {})[lang] || null;
          const leaks = [];
          document.querySelectorAll('[data-fr][data-en]').forEach(n => {
            const en = n.getAttribute('data-en'), fr = n.getAttribute('data-fr');
            const want = lang === 'fr' ? fr : lang === 'en' ? en : (tab && tab[en]);
            if (!want) leaks.push('sans traduction : ' + en);
            else if (n.textContent !== want) leaks.push('affiché « ' + n.textContent.slice(0, 40) + ' » au lieu de « ' + want.slice(0, 40) + ' »');
          });
          const sel = document.querySelector('select[data-locale-select]');
          return {
            lang: document.documentElement.lang, dir: document.documentElement.dir || 'ltr',
            sel: sel && sel.value, opts: sel ? sel.options.length : 0, leaks,
            count: (document.getElementById('atlas-count') || {}).textContent || '',
            sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
          };
        }, l);
        if (r.lang !== l) fail(`${p} : html lang=${r.lang}`);
        if (r.dir !== (RTL.has(l) ? 'rtl' : 'ltr')) fail(`${p} : dir=${r.dir}`);
        if (r.sel !== l || r.opts !== 39) fail(`${p} : liste des langues (${r.sel}, ${r.opts} options)`);
        r.leaks.slice(0, 3).forEach(x => fail(`${p} : ${x}`));
        if (p === 'territoires' && !['fr', 'en'].includes(l) && !/\d.*·.*\d/.test(r.count)) fail(`${p} : compteur « ${r.count} »`);
        if (p === 'territoires' && !['fr', 'en'].includes(l) && /\bplaces?\b|countries/.test(r.count)) fail(`${p} : compteur en anglais « ${r.count} »`);
        if (r.sw > r.cw + 1) fail(`${p} : débordement horizontal ${r.sw} > ${r.cw}`);
        if (shots && p === 'index') await page.screenshot({ path: `${shots}/${l}-index.png` });
      } finally { await page.close(); }
    }
    if (!here) console.log(`✓ ${l} (${PAGES.length} pages)`);
  }
} finally { await browser.close(); }
console.log(`\n${wanted.length} langue(s) × ${PAGES.length} pages, ${bad} problème(s).`);
process.exit(bad ? 1 : 0);
