/** SPDX-License-Identifier: Apache-2.0
 * Smoke CI pour le monorepo mutua seul (sans mutua-studio / jurisdictions clonés à côté).
 * La suite complète (test:ui / a11y / …) reste pour un checkout multi-repos local.
 */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { openChecked, waitForAtlas, assertNoOverflow } from './helpers.mjs';

const browser = await chromium.launch({ headless: true });
try {
  const home = await openChecked(browser, '/work/index.html', { width: 390, height: 844 });
  assert.match(await home.locator('h1').innerText(), /coopérative|co-?operative/i);
  assertNoOverflow(
    await home.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    })),
    'home@390',
  );
  await home.close();

  const atlas = await openChecked(browser, '/work/territoires.html');
  await waitForAtlas(atlas);
  assert.match(await atlas.locator('#atlas-count').innerText(), /^\d+ territoires/);
  const total = parseInt((await atlas.locator('#atlas-count').innerText()).match(/^(\d+)/)?.[1] || '0', 10);
  assert.ok(total >= 40, `expected many territories, got ${total}`);
  await atlas.locator('#atlas-query').fill('Quebec');
  assert.match(await atlas.locator('#atlas-count').innerText(), /^1 territoire/);
  await atlas.close();

  // Registry id is ca-qc (not legacy "qc")
  const detail = await openChecked(browser, '/work/jurisdiction.html?id=ca-qc');
  await detail.locator('#jurisdiction-view:not(.m-loading)').waitFor({ timeout: 15_000 });
  assert.match(await detail.locator('h1').innerText(), /Québec|Quebec/i);
  await detail.close();

  console.log('ci-smoke: PASS — hub home, atlas filter, jurisdiction ca-qc');
} finally {
  await browser.close();
}
