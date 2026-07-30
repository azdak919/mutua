/** SPDX-License-Identifier: MPL-2.0 */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { base, openChecked, waitForAtlas, waitForStudio, fillVisibleRequired, assertNoOverflow } from './helpers.mjs';

const browser = await chromium.launch({ headless: true });
try {
  const mobile = await openChecked(browser, '/work/index.html', { width: 390, height: 844 });
  assert.match(await mobile.locator('h1').innerText(), /coopérative/i);
  assert.equal(await mobile.locator('.m-card--action').count(), 4);
  assertNoOverflow(await mobile.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth })), 'home@390');
  await mobile.locator('[data-nav-toggle]').focus(); await mobile.keyboard.press('Enter');
  assert.equal(await mobile.locator('#main-nav').getAttribute('data-open'), 'true');
  await mobile.close();

  const atlas = await openChecked(browser, '/work/atlas.html'); await waitForAtlas(atlas);
  // Compteur réel du registre (évolue avec les leaves) — pas un snapshot figé.
  assert.match(await atlas.locator('#atlas-count').innerText(), /^\d+ territoires/);
  const atlasTotal = parseInt((await atlas.locator('#atlas-count').innerText()).match(/^(\d+)/)?.[1] || '0', 10);
  assert.ok(atlasTotal >= 40, `atlas should list many territories, got ${atlasTotal}`);
  await atlas.locator('#atlas-query').fill('Quebec');
  assert.match(await atlas.locator('#atlas-count').innerText(), /^1 territoire/);
  assert.match(atlas.url(), /q=quebec/i);
  assert.match(await atlas.locator('.m-place__name').innerText(), /Québec/);
  await atlas.close();

  for (const size of [500, 5000]) {
    const started = Date.now();
    const large = await openChecked(browser, `/work/atlas.html?synthetic=${size}`); await waitForAtlas(large);
    assert.match(await large.locator('#atlas-count').innerText(), new RegExp(`^${size} territoires`));
    assert.ok(await large.locator('.m-place').count() <= 100, 'large Atlas must progressively render at most 100 rows');
    await large.locator('#atlas-query').fill(`test ${size - 1}`);
    assert.match(await large.locator('#atlas-count').innerText(), /^1 territoire/);
    assert.ok(Date.now() - started < 10_000, `${size}-entry Atlas exceeded 10 s`);
    await large.close();
  }

  const detail = await openChecked(browser, '/work/jurisdiction.html?id=qc&lang=en');
  await detail.locator('#jurisdiction-view:not(.m-loading)').waitFor();
  assert.match(await detail.locator('h1').innerText(), /Québec|Quebec/i);
  assert.match(await detail.locator('#jurisdiction-view').innerText(), /official source/i);
  await detail.close();

  const studio = await openChecked(browser, '/mutua-studio/web/generate.html?jur=qc'); await waitForStudio(studio);
  assert.equal(await studio.locator('.step-rail li').count(), 12);
  assert.equal(await studio.locator('.studio-steps').getAttribute('open'), '', 'desktop step map must stay open');
  assert.equal(await studio.locator('.studio-summary').getAttribute('open'), '', 'desktop project summary must stay open');
  const stepMapMetrics = await studio.locator('.studio-steps').evaluate(node => ({ height: node.getBoundingClientRect().height, scrollHeight: node.scrollHeight, railDisplay: getComputedStyle(node.querySelector('.step-rail')).display, open: node.open }));
  assert.ok(stepMapMetrics.height > 300, `desktop step map is visually collapsed: ${JSON.stringify(stepMapMetrics)}`);
  assert.equal(await studio.locator('#coop-type option').count(), 6, 'Québec must expose five local cooperative forms plus the prompt');
  assert.equal(await studio.locator('#region-admin').evaluate(node => node.tagName), 'SELECT');
  assert.equal(await studio.locator('#region-admin option').count(), 18, 'Québec must expose 17 administrative regions plus the prompt');
  assert.ok(!/\bOriginal\b/.test(await studio.locator('body').innerText()), 'Studio exposes the ambiguous Original label');
  assert.equal(await studio.locator('.studio-summary-list').count(), 1);
  assert.equal(await studio.locator('.pack-grade-banner').getAttribute('data-grade'), 'S2');
  for (let step = 0; step < 11; step += 1) {
    await fillVisibleRequired(studio);
    if (step === 9) await studio.locator('#gov-run-resilience').click();
    await studio.locator('#wizard-next').click();
  }
  assert.equal(await studio.evaluate(() => document.querySelector('#survey-form')._wizardApi.index), 11);
  assert.match(await studio.locator('#gov-docs-preview').innerText(), /document|dossier/i);
  const [download] = await Promise.all([studio.waitForEvent('download'), studio.locator('#gov-export-master-odt').click()]);
  assert.match(download.suggestedFilename(), /\.odt$/i);
  assert.ok((await download.createReadStream()).readable, 'ODT download stream is not readable');
  await studio.close();

  const incomplete = await openChecked(browser, '/mutua-studio/web/generate.html?jur=es');
  await incomplete.locator('body.pack-blocked').waitFor({ timeout: 20_000 });
  assert.match(await incomplete.locator('#pack-load-state').innerText(), /COUVERTURE LOCALE/i);
  assert.doesNotMatch(await incomplete.locator('#pack-load-state').innerText(), /formOptions|schemaVersion|contentHash/);
  await incomplete.close();

  const missing = await openChecked(browser, '/mutua-studio/web/generate.html?jur=not-a-leaf');
  await missing.locator('body.pack-blocked').waitFor({ timeout: 20_000 });
  assert.match(await missing.locator('#pack-load-state').innerText(), /TERRITOIRE/i);
  await missing.close();

  const network = await browser.newPage();
  await network.route('**/registry.json', route => route.abort('failed'));
  await network.goto(base + '/mutua-studio/web/generate.html?jur=qc', { waitUntil: 'domcontentloaded' });
  await network.locator('body.pack-blocked').waitFor({ timeout: 20_000 });
  assert.match(await network.locator('#pack-load-state').innerText(), /CONNEXION/i);
  await network.close();

  const forge = await openChecked(browser, '/work/forge.html', { width: 390, height: 844 });
  await forge.locator('#health').waitFor();
  assert.match(await forge.locator('#bots').innerText(), /état distant est inconnu/i);
  assert.match(await forge.locator('#workflows').innerText(), /mutua-ops/);
  assertNoOverflow(await forge.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth })), 'forge@390');
  await forge.close();

  console.log('UI E2E: PASS — home, Atlas 46/500/5000, Québec export, typed failures, Forge');
} finally {
  await browser.close();
}
