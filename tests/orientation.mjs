/** SPDX-License-Identifier: Apache-2.0 */
// Questionnaire d'orientation sur chaque fiche : recommandation permise par la loi, explication, autre possibilité, lien vers le Studio pré-rempli.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chromium } from 'playwright';
import { base } from './helpers.mjs';

const reg = JSON.parse(fs.readFileSync(new URL('../assets/data/registry.json', import.meta.url))).jurisdictions;
const orient = JSON.parse(fs.readFileSync(new URL('../assets/data/orientation.json', import.meta.url)));
const only = process.argv.slice(2);
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
let n = 0;
try {
  for (const j of reg) {
    if (only.length && !only.includes(j.id)) continue;
    if (j.publication && j.publication.visible_in_studio === false) continue;
    const lo = orient.leaves[j.id];
    if (!lo || !(lo.types || []).length) { assert.ok(!(await (async () => { await page.goto(`${base}/jurisdiction.html?id=${encodeURIComponent(j.id)}`, { waitUntil: 'networkidle' }); return page.locator('#orientation summary').isVisible(); })()), `${j.id}: questionnaire affiché sans type`); continue; }
    await page.goto(`${base}/jurisdiction.html?id=${encodeURIComponent(j.id)}`, { waitUntil: 'networkidle' });
    await page.locator('#orientation summary').click();
    const qs = page.locator('#orientation fieldset');
    const count = await qs.count();
    assert.ok(count >= 6 && count <= 10, `${j.id}: ${count} questions`);
    await page.locator('.orientation__submit').click();
    assert.ok(await page.locator('.orientation__error').isVisible(), `${j.id}: réponses manquantes non signalées`);
    for (let i = 0; i < count; i += 1) await qs.nth(i).locator('input').last().check();
    await page.locator('.orientation__submit').click();
    const r = await page.evaluate(() => {
      const host = document.getElementById('orientation-host');
      const leaf = MutuaOrient.leafOf(new URLSearchParams(location.search).get('id'));
      return { rec: host.dataset.recommended, alt: host.dataset.alternative, allowed: leaf.types.map(t => t.id),
        why: document.querySelector('.orientation__why')?.textContent || '', href: document.querySelector('.orientation__card--main .orientation__go')?.href || '' };
    });
    assert.ok(r.allowed.includes(r.rec), `${j.id}: ${r.rec} non permis`);
    // Une loi qui ne permet qu'un seul type (ex. Cuba, DL 89 art. 9 : coopératives de travail) n'a pas d'autre possibilité.
    if (r.allowed.length > 1) assert.ok(r.alt && r.alt !== r.rec, `${j.id}: pas d'autre possibilité`);
    assert.ok(r.why.length > 40 && !r.why.includes('{type}'), `${j.id}: explication`);
    assert.ok(r.href.includes(`jur=${encodeURIComponent(j.id)}`) && r.href.includes(`type=${encodeURIComponent(r.rec)}`), `${j.id}: lien Studio ${r.href}`);
    n++;
  }
  console.log(`orientation: PASS — ${n} fiches`);
} finally { await browser.close(); }
