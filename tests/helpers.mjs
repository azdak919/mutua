/** SPDX-License-Identifier: Apache-2.0 */
import assert from 'node:assert/strict';

export const base = process.env.MUTUA_TEST_BASE || 'http://127.0.0.1:4180';

export async function openChecked(browser, path, viewport = { width: 1440, height: 900 }) {
  const page = typeof browser.newContext === 'function' ? await browser.newPage({ viewport }) : await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => errors.push(`${request.url()} — ${request.failure()?.errorText}`));
  await page.goto(base + path, { waitUntil: 'networkidle', timeout: 30_000 });
  assert.deepEqual(errors, [], `${path} emitted browser errors`);
  return page;
}

export async function waitForAtlas(page) {
  await page.locator('#atlas-results[aria-busy="false"]').waitFor({ timeout: 15_000 });
}

export async function waitForStudio(page) {
  await page.locator('body.pack-ready').waitFor({ timeout: 20_000 });
  await page.locator('.studio-workspace').waitFor();
}

export async function fillVisibleRequired(page) {
  const fields = page.locator('.wizard-step.is-active-step [required]:visible');
  for (let index = 0; index < await fields.count(); index += 1) {
    const field = fields.nth(index);
    const tag = await field.evaluate(node => node.tagName);
    const type = await field.getAttribute('type');
    if (tag === 'SELECT') {
      const value = await field.evaluate(node => Array.from(node.options).find(option => option.value && !option.disabled)?.value || '');
      assert.ok(value, `select #${await field.getAttribute('id')} has no usable option`);
      await field.selectOption(value);
    } else if (type === 'checkbox' || type === 'radio') {
      await field.check();
    } else {
      await field.fill(type === 'number' ? '3' : 'Projet collectif Mutua');
    }
  }
}

export async function reachStudioStep(page, targetIndex) {
  while (await page.evaluate(() => document.querySelector('#survey-form')._wizardApi.index) < targetIndex) {
    await fillVisibleRequired(page);
    const index = await page.evaluate(() => document.querySelector('#survey-form')._wizardApi.index);
    if (index === 9 && await page.locator('#gov-run-resilience').isVisible()) await page.locator('#gov-run-resilience').click();
    await page.locator('#wizard-next').click();
  }
}

export function assertNoOverflow(metrics, label) {
  assert.ok(metrics.scrollWidth <= metrics.clientWidth, `${label} overflows horizontally: ${metrics.scrollWidth} > ${metrics.clientWidth}`);
}
