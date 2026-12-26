/** SPDX-License-Identifier: Apache-2.0
 * Carte : territoires infranationaux (Natural Earth admin-1) pour PK, ES, GB,
 * et aussi AU, CA, US, IN. Une province prête est en vert plein ; la fiche d'une
 * région affiche « n territoires sur N » et la fiche pays « N régions sur M prêtes ».
 */
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { chromium } from 'playwright';
import { openChecked } from './helpers.mjs';

const mapUrl = new URL('../assets/data/world-map.json', import.meta.url);
const map = JSON.parse(readFileSync(mapUrl, 'utf8'));
const subs = (c) => new Set(map.f.filter((x) => x.c === c && x.s).map((x) => x.s));
assert.ok(subs('PK').size >= 4, `PK subdivisions: ${[...subs('PK')]}`);
assert.ok(subs('ES').size >= 17, `ES subdivisions: ${subs('ES').size}`);
for (const c of ['AU', 'CA', 'US', 'IN']) assert.ok(subs(c).size >= 8, `${c} subdivisions: ${subs(c).size}`);
assert.ok(subs('GB').size >= 3, `GB subdivisions: ${[...subs('GB')]}`);
assert.ok(statSync(mapUrl).size < 400_000, 'world-map.json doit rester léger (< 400 Ko)');

const browser = await chromium.launch({ headless: true });
try {
  const page = await openChecked(browser, '/work/territoires.html', { width: 1440, height: 900 });
  await page.locator('#tm-search').waitFor();
  await page.fill('#tm-search', 'Pakistan');
  await page.press('#tm-search', 'Enter');
  const panel = page.locator('.tm-panel').first();
  await panel.locator('.tm-sub').waitFor({ timeout: 15_000 });
  const text = await panel.innerText();
  assert.match(text, /Khyber Pakhtunkhwa/);
  assert.match(text, /Disponible/);
  assert.equal(await page.locator('#tm-panel-title').innerText(), 'Pakistan');
  assert.match(await panel.locator('.tm-sub').innerText(), /2 régions sur 7 prêtes/);
  // Fiche pays : « N régions sur M prêtes », pour chaque pays découpé en régions.
  const expected = { 'Espagne': /17 régions sur 19 prêtes/, 'Canada': /13 régions sur 13 prêtes/,
    'Australie': /8 régions sur 8 prêtes/, 'États-Unis': /\d+ régions sur 51 prêtes/,
    'Inde': /\d+ régions sur 36 prêtes/, 'Pakistan': /2 régions sur 7 prêtes/,
    'Royaume-Uni': /3 régions sur 3 prêtes/ };
  for (const [country, re] of Object.entries(expected)) {
    await page.fill('#tm-search', country);
    await page.press('#tm-search', 'Enter');
    await panel.locator('.tm-sub').waitFor({ timeout: 15_000 });
    assert.equal(await page.locator('#tm-panel-title').innerText(), country, `${country} : la recherche doit ouvrir la fiche pays`);
    assert.match(await panel.locator('.tm-sub').innerText(), re, `${country} : résumé des régions`);
  }
  // Fiche d'une région : résumé inchangé.
  await page.fill('#tm-search', 'Québec');
  await page.press('#tm-search', 'Enter');
  await page.waitForFunction(() => document.getElementById('tm-panel-title')?.textContent === 'Québec');
  assert.match(await panel.locator('.tm-sub').innerText(), /13 territoires sur 13 disponibles/);
  await page.close();
  console.log('carte-subdivisions: PASS');
} finally {
  await browser.close();
}
