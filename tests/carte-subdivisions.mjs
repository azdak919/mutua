/** SPDX-License-Identifier: Apache-2.0
 * Carte : territoires infranationaux (Natural Earth admin-1) pour PK, ES, GB.
 * Une province prête est en vert plein ; le pays affiche « n territoires sur N ».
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
  assert.match(await panel.locator('.tm-sub').innerText(), /\d+ territoires? sur \d+ disponibles?/);
  await page.close();
  console.log('carte-subdivisions: PASS');
} finally {
  await browser.close();
}
