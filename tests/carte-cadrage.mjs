/** SPDX-License-Identifier: Apache-2.0
 * Carte : au cadrage initial (grand écran), aucune terre n'est sous le titre ou la légende et la recherche,
 * en thème clair comme en sombre.
 */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { openChecked } from './helpers.mjs';

const browser = await chromium.launch({ headless: true });
try {
  for (const theme of ['light', 'dark']) {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 1024, height: 700 }]) {
      const page = await openChecked(browser, '/work/territoires.html', viewport);
      if (theme === 'dark') await page.evaluate(() => document.documentElement.classList.add('dark'));
      await page.locator('.tm svg path').first().waitFor();
      await page.waitForTimeout(300);
      const r = await page.evaluate(() => {
        const boxes = ['.tm-overlay', '.tm-bottom'].map((s) => document.querySelector(s).getBoundingClientRect());
        let hidden = 0;
        for (const p of document.querySelectorAll('.tm svg path')) {
          const b = p.getBoundingClientRect();
          if (!b.width) continue;
          if (boxes.some((ov) => b.top < ov.bottom - 1 && b.bottom > ov.top + 1 && b.left < ov.right - 1 && b.right > ov.left + 1)) hidden++;
        }
        return { hidden };
      });
      assert.equal(r.hidden, 0, `${theme} ${viewport.width}px : ${r.hidden} territoires sous le titre ou la légende`);
      await page.close();
    }
  }
  console.log('carte-cadrage: PASS');
} finally {
  await browser.close();
}
