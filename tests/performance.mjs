/** SPDX-License-Identifier: Apache-2.0 */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { openChecked, waitForAtlas, waitForStudio } from './helpers.mjs';

const browser = await chromium.launch({ headless: true });
const budgets = { '/work/index.html': 180_000, '/work/atlas.html': 240_000, '/work/forge.html': 320_000, '/mutua-studio/web/generate.html?jur=qc': 1_800_000 };
try {
  for (const [route, maxBytes] of Object.entries(budgets)) {
    const page = await openChecked(browser, route);
    if (route.includes('atlas')) await waitForAtlas(page);
    if (route.includes('generate')) await waitForStudio(page);
    if (route.includes('forge')) await page.locator('#health').waitFor();
    const metrics = await page.evaluate(() => {
      const entries = performance.getEntriesByType('resource');
      return { bytes: entries.reduce((sum, item) => sum + (item.transferSize || item.encodedBodySize || 0), 0), external: entries.filter(item => new URL(item.name).origin !== location.origin).map(item => item.name), resources: entries.length };
    });
    assert.ok(metrics.bytes <= maxBytes, `${route} transfers ${metrics.bytes} B > ${maxBytes} B`);
    assert.deepEqual(metrics.external, [], `${route} makes unnecessary external requests`);
    console.log(`${route}: ${metrics.bytes} B / ${maxBytes} B, ${metrics.resources} resources`);
    await page.close();
  }
  console.log('Performance budgets: PASS');
} finally { await browser.close(); }
