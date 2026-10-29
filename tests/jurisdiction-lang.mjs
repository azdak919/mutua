/** SPDX-License-Identifier: Apache-2.0 */
// Chaque fiche s'affiche dans la langue officielle par défaut de son territoire (table des feuilles).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chromium } from 'playwright';
import { base } from './helpers.mjs';

const READY = ['fr', 'en', 'es', 'de', 'it', 'nl', 'pt'];
const reg = JSON.parse(fs.readFileSync(new URL('../assets/data/registry.json', import.meta.url))).jurisdictions;
const only = process.argv.slice(2);
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
let n = 0; const fallbacks = [];
try {
  for (const j of reg) {
    if (only.length && !only.includes(j.id)) continue;
    const want = (j.languages && j.languages.default) || (j.ui_languages || ['fr'])[0];
    const ui = READY.includes(want) ? want : 'en';
    await page.goto(`${base}/jurisdiction.html?id=${encodeURIComponent(j.id)}`, { waitUntil: 'networkidle' });
    await page.waitForSelector('#jur-lang');
    const got = await page.evaluate(() => ({ lang: document.documentElement.lang, fb: document.documentElement.getAttribute('data-lang-fallback'), opts: [...document.querySelectorAll('#jur-lang option')].map(o => o.value), h1: document.querySelector('h1')?.textContent || '' }));
    assert.equal(got.lang, ui, `${j.id}: langue ${got.lang} ≠ ${ui}`);
    assert.equal(got.fb || null, ui === want ? null : want, `${j.id}: signal de repli`);
    assert.ok(got.opts.includes('en') && got.opts.includes('fr') && got.opts.includes(want), `${j.id}: options`);
    assert.ok(got.h1.trim().length > 1, `${j.id}: titre vide`);
    if (ui !== want) fallbacks.push(`${j.id}:${want}`);
    n++;
  }
  // Le choix d'une autre langue est mémorisé par territoire ; l'accueil reste en français.
  await page.goto(`${base}/jurisdiction.html?id=de`, { waitUntil: 'networkidle' });
  await page.selectOption('#jur-lang', 'fr');
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'fr');
  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'fr');
  await page.goto(`${base}/index.html`, { waitUntil: 'networkidle' });
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'fr');
  console.log(`jurisdiction-lang: PASS — ${n} fiches ; repli anglais : ${fallbacks.join(' ') || 'aucun'}`);
} finally { await browser.close(); }
