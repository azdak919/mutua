/** SPDX-License-Identifier: Apache-2.0 */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { openChecked, waitForAtlas, waitForStudio, assertNoOverflow } from './helpers.mjs';

const browser = await chromium.launch({ headless: true });
try {
  const english = await openChecked(browser, '/work/index.html?lang=en');
  assert.equal(await english.locator('html').getAttribute('lang'), 'en');
  assert.match(await english.locator('h1').innerText(), /co-?operative/i);
  assert.match(await english.locator('main').innerText(), /What do you want to do/i);
  await english.close();

  const atlas = await openChecked(browser, '/work/atlas.html?lang=en&q=quebec'); await waitForAtlas(atlas);
  assert.match(await atlas.locator('#atlas-count').innerText(), /1 place/);
  assert.match(await atlas.locator('.m-place').innerText(), /Studio ready|View limitations/);
  await atlas.close();

  const rtl = await openChecked(browser, '/work/index.html?lang=ar', { width: 320, height: 640 });
  assert.equal(await rtl.locator('html').getAttribute('lang'), 'ar');
  assert.equal(await rtl.locator('html').getAttribute('dir'), 'rtl');
  assertNoOverflow(await rtl.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth })), 'home RTL@320');
  await rtl.close();

  const expanded = await openChecked(browser, '/work/index.html', { width: 320, height: 640 });
  await expanded.evaluate(() => document.querySelectorAll('.m-button:not(.m-icon-button), .m-card h3').forEach(node => { node.textContent = `${node.textContent} — libellé artificiellement allongé pour vérifier la mise en page`; }));
  assertNoOverflow(await expanded.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth })), 'home expanded@320');
  await expanded.close();

  const studio = await openChecked(browser, '/mutua-studio/web/generate.html?jur=qc'); await waitForStudio(studio);
  assert.match(await studio.locator('#translate-label').innerText(), /Français · Québec/);
  assert.match(await studio.locator('#jur-identity').innerText(), /Loi sur les coopératives/);
  assert.match(await studio.locator('label[for="langue"]').innerText(), /Langue des documents/);
  assert.doesNotMatch(await studio.locator('.wizard-step.is-active-step').innerText(), /\bOriginal\b|\bschema\b|\bruntime\b/i);
  await studio.close();

  console.log('i18n: PASS — French, English, RTL script, expanded text, legal/document language separation');
} finally { await browser.close(); }
