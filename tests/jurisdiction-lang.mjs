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
  // « Loi applicable » : pour une loi à plusieurs versions officielles (law_names), le nom suit la langue de la fiche ;
  // sinon le nom officiel unique reste tel quel (ex. Portugal en français).
  const lawOf = () => page.evaluate(() => [...document.querySelectorAll('dt')].find(d => /Gesetz|loi|law|legge|Lei|ley/i.test(d.textContent))?.nextElementSibling?.textContent.trim() || '');
  for (const j of reg.filter(e => e.law_names && (!only.length || only.includes(e.id)))) {
    await page.goto(`${base}/jurisdiction.html?id=${j.id}`, { waitUntil: 'networkidle' });
    for (const [l, name] of Object.entries(j.law_names)) {
      if (!READY.includes(l)) continue;
      await page.selectOption('#jur-lang', l);
      await page.waitForFunction((v) => document.documentElement.lang === v, l);
      assert.equal(await lawOf(), name, `${j.id}/${l}: loi applicable pas dans la langue de la fiche`);
    }
  }
  if (!only.length || only.includes('pt')) {
    const pt = reg.find(e => e.id === 'pt');
    await page.goto(`${base}/jurisdiction.html?id=pt`, { waitUntil: 'networkidle' });
    await page.selectOption('#jur-lang', 'fr');
    await page.waitForFunction(() => document.documentElement.lang === 'fr');
    assert.equal(await lawOf(), pt.law_name, 'pt/fr: nom officiel de la loi');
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
