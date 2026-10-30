/** SPDX-License-Identifier: Apache-2.0 */
// Atlas : seuls les territoires offerts dans le Studio (publication.json : visible_in_atlas et visible_in_studio)
// est listé avec un statut clair (Prêt / En test) et un lien de fiche qui fonctionne.
// hub-index.json doit couvrir exactement le registre.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chromium } from 'playwright';
import { base, waitForAtlas } from './helpers.mjs';

const read = (p) => JSON.parse(fs.readFileSync(new URL(p, import.meta.url)));
const reg = read('../assets/data/registry.json').jurisdictions;
const hub = read('../assets/data/hub-index.json');
const visible = reg.filter((j) => !(j.publication && (j.publication.visible_in_atlas === false || j.publication.visible_in_studio === false))).map((j) => j.id).sort();

// hub-index.json : complet et cohérent avec le registre
const hubIds = hub.jurisdictions.map((c) => c.id).sort();
assert.deepEqual(hubIds, reg.filter((j) => j.grade !== 'SX').map((j) => j.id).sort(), 'hub-index.json ≠ registre');
assert.equal(hub.live.length + hub.in_test.length, hub.jurisdictions.length, 'live + in_test ≠ total');
for (const c of hub.jurisdictions) assert.ok(c.name && c.generatorUrl.endsWith(`jur=${c.id}`), `${c.id}: carte incomplète`);

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
try {
  await page.goto(`${base}/territoires.html`, { waitUntil: 'networkidle' });
  await waitForAtlas(page);
  while (await page.locator('#atlas-more:not([hidden])').count()) await page.click('#atlas-more');
  const rows = await page.$$eval('#atlas-results li[data-jur]', (lis) => lis.map((li) => ({
    id: li.dataset.jur,
    href: li.querySelector('a[href^="jurisdiction.html"]')?.getAttribute('href') || '',
    status: li.querySelector('[data-status]')?.dataset.status || '',
  })));
  const ids = rows.map((r) => r.id).sort();
  assert.deepEqual(ids, visible, 'Atlas : territoires manquants ou en trop');
  for (const r of rows) {
    assert.equal(r.href, `jurisdiction.html?id=${encodeURIComponent(r.id)}`, `${r.id}: lien`);
    assert.ok(['ready', 'test'].includes(r.status), `${r.id}: statut absent`);
  }
  const count = await page.textContent('#atlas-count');
  assert.ok(count.startsWith(String(visible.length)), `compteur ${count}`);
  // Chaque lien de fiche s'ouvre sans erreur et affiche un titre.
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (const r of rows) {
    await page.goto(`${base}/${r.href}`, { waitUntil: 'networkidle' });
    const h1 = (await page.textContent('h1').catch(() => '')) || '';
    assert.ok(h1.trim().length > 1, `${r.id}: fiche sans titre`);
  }
  assert.deepEqual(errors, [], 'erreurs JS sur les fiches');
  const nTest = rows.filter((r) => r.status === 'test').length;
  console.log(`atlas-all: PASS — ${rows.length} territoires (${rows.length - nTest} prêts, ${nTest} en test), hub-index ${hubIds.length}`);
} finally { await browser.close(); }
