/** SPDX-License-Identifier: Apache-2.0 */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { base, waitForAtlas, waitForStudio, reachStudioStep, assertNoOverflow } from './helpers.mjs';

const output = path.resolve('docs/ux/screenshots/after');
fs.mkdirSync(output, { recursive: true });
const viewports = [[1920, 1080], [1440, 900], [1024, 768], [768, 1024], [390, 844]];
const metrics = [];
const browser = await chromium.launch({ headless: true });

async function capture(page, name, width, height, locator) {
  if (locator) await page.locator(locator).scrollIntoViewIfNeeded();
  await page.waitForTimeout(120);
  const measured = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth, height: document.documentElement.scrollHeight, title: document.title }));
  assertNoOverflow(measured, `${name}@${width}`);
  await page.screenshot({ path: path.join(output, `${name}-${width}x${height}.png`), fullPage: false });
  metrics.push({ name, viewport: `${width}x${height}`, ...measured });
}

try {
  for (const [width, height] of viewports) {
    const context = await browser.newContext({ viewport: { width, height }, locale: 'fr-CA' });

    let page = await context.newPage(); await page.goto(base + '/work/index.html', { waitUntil: 'networkidle' }); await capture(page, 'home', width, height); await page.close();
    page = await context.newPage(); await page.goto(base + '/work/atlas.html', { waitUntil: 'networkidle' }); await waitForAtlas(page); await capture(page, 'atlas', width, height); await page.close();
    page = await context.newPage(); await page.goto(base + '/work/jurisdiction.html?id=qc', { waitUntil: 'networkidle' }); await page.locator('#jurisdiction-view:not(.m-loading)').waitFor(); await capture(page, 'jurisdiction', width, height); await page.close();

    page = await context.newPage(); await page.goto(base + '/mutua-studio/web/generate.html?jur=qc', { waitUntil: 'networkidle' }); await waitForStudio(page); await capture(page, 'studio', width, height);
    await reachStudioStep(page, 10); await capture(page, 'review', width, height);
    await reachStudioStep(page, 11); await page.locator('#gov-docs-preview').filter({ hasText: 'Document' }).waitFor(); await capture(page, 'final', width, height); await page.close();

    page = await context.newPage(); await page.goto(base + '/work/forge.html', { waitUntil: 'networkidle' }); await page.locator('#health').waitFor();
    await capture(page, 'dashboard-overview', width, height, '#overview');
    await capture(page, 'dashboard-standard', width, height, '#standard');
    await capture(page, 'dashboard-jurisdictions', width, height, '#jurisdictions');
    await capture(page, 'forge', width, height, '#bots'); await page.close();

    page = await context.newPage(); await page.goto(base + '/mutua-studio/web/generate.html?jur=es', { waitUntil: 'networkidle' }); await page.locator('body.pack-blocked').waitFor(); await capture(page, 'error', width, height); await page.close();
    page = await context.newPage(); await page.goto(base + '/work/atlas.html?q=territoire-absent', { waitUntil: 'networkidle' }); await waitForAtlas(page); await capture(page, 'empty', width, height); await page.close();

    page = await context.newPage();
    await page.route('**/assets/data/registry.json', async route => { await new Promise(resolve => setTimeout(resolve, 1500)); await route.continue(); });
    await page.goto(base + '/work/atlas.html', { waitUntil: 'domcontentloaded' });
    await page.locator('#atlas-results[aria-busy="true"]').waitFor(); await capture(page, 'loading', width, height); await page.close();
    await context.close();
  }
  fs.writeFileSync(path.join(output, 'metrics.json'), JSON.stringify(metrics, null, 2) + '\n');
  console.log(`Visual regression: PASS — ${metrics.length} captures in ${output}`);
} finally { await browser.close(); }
