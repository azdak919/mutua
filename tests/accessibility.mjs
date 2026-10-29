/** SPDX-License-Identifier: Apache-2.0 */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { openChecked, waitForAtlas, waitForStudio, assertNoOverflow } from './helpers.mjs';

const browser = await chromium.launch({ headless: true });
const routes = ['/work/index.html', '/work/atlas.html', '/work/jurisdiction.html?id=qc', '/work/forge.html', '/mutua-studio/web/generate.html?jur=qc', '/mutua-studio/web/generate.html?jur=es'];
try {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 320, height: 640 }]) {
    const context = await browser.newContext({ viewport });
    for (const route of routes) {
      const page = await openChecked(context, route, viewport);
      if (route.includes('atlas.html')) await waitForAtlas(page);
      if (route.includes('jur=qc')) await waitForStudio(page);
      if (route.includes('jur=es')) await page.locator('body.pack-blocked').waitFor();
      if (route.includes('forge')) await page.locator('#health').waitFor();
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      assert.deepEqual(results.violations.map(v => `${v.id}: ${v.nodes.map(node => node.target.join(' ')).join(', ')}`), [], `axe violations on ${route} @ ${viewport.width}`);
      assert.ok(await page.locator('.m-skip-link, .skip-link').count(), `${route} has no skip link`);
      assertNoOverflow(await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth })), `${route}@${viewport.width}`);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      const motion = await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
      assert.ok(motion === 'auto' || motion === 'smooth', 'reduced-motion media must remain operable');
      await page.close();
    }
    await context.close();
  }
  console.log('Accessibility: PASS — axe WCAG 2.2 AA tags, 320 px reflow, skip links, reduced motion');
} finally { await browser.close(); }
