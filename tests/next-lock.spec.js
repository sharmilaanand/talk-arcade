// Next stays locked until he finishes the sentence; it opens after 2 Help taps or 2 tries, so he is never stuck.
const { test, expect } = require('@playwright/test');
const installFakes = require('./fakes');

async function openWorld(page, theme, re, state) {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: 10 });
  await page.addInitScript(s => {
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1');
    localStorage.clear();
    localStorage.setItem('sm_mode', 'guest');
    localStorage.setItem('sm_setup', '1');
    localStorage.setItem('talkarcade', JSON.stringify(s));
  }, Object.assign({ name: 'Test', unlockAll: true, music: false, theme }, state));
  await page.goto('/');
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.click();
  await page.locator('.thm[data-th="' + theme + '"]').click();
  const names = await page.locator('.worlds .world').allInnerTexts();
  await page.locator('.worlds .world[data-w="' + names.findIndex(n => re.test(n)) + '"]').click();
  await expect(page.locator('#vPlay')).toBeVisible();
  return errors;
}
const step = page => page.evaluate(() => SES.i);

test('Next is locked until he says it; I said it moves on', async ({ page }) => {
  const errors = await openWorld(page, 'xmas', /snowman/i);
  await expect(page.locator('#skipBtn')).toHaveClass(/locked/);
  await page.locator('#skipBtn').click();
  await expect(page.locator('#heardBox')).toContainText('Say the sentence first');
  await page.waitForTimeout(500);
  expect(await step(page)).toBe(0);
  // "I said it" counts as finishing the sentence
  await page.locator('#saidBtn').click();
  await expect.poll(() => step(page), { timeout: 15000 }).toBe(1);
  await expect(page.locator('#skipBtn')).toHaveClass(/locked/);
  expect(errors).toEqual([]);
});

test('two taps on Help open Next', async ({ page }) => {
  const errors = await openWorld(page, 'firstaid', /teddy/i);
  await page.locator('#helpBtn').click();
  await expect(page.locator('#skipBtn')).toHaveClass(/locked/);
  await page.locator('#helpBtn').click();
  await expect(page.locator('#skipBtn')).not.toHaveClass(/locked/);
  await page.locator('#skipBtn').click();
  await expect.poll(() => step(page)).toBe(1);
  expect(errors).toEqual([]);
});

test('two tries open Next, and a right answer moves on by itself', async ({ page }) => {
  const errors = await openWorld(page, 'chef', /pizza/i, { strict: 'strict', retries: 3 });
  // a typed answer is scored like a spoken one (the Type button)
  const answer = t => page.evaluate(t => route(t, true), t);
  const ready = () => expect.poll(() => page.evaluate(() => !!SES && !talking && (!SES.fb || SES.canRetry)), { timeout: 15000 }).toBe(true);
  for (let k = 1; k <= 2; k++) {
    await ready();
    await answer('banana elephant');
    await expect.poll(() => page.evaluate(() => SES.att)).toBe(k);
    if (k === 1) await expect(page.locator('#skipBtn')).toHaveClass(/locked/);
  }
  await expect(page.locator('#skipBtn')).not.toHaveClass(/locked/);
  await page.locator('#skipBtn').click();
  await expect.poll(() => step(page)).toBe(1);
  // the right sentence finishes the step and play moves on by itself
  await ready();
  await answer(await page.evaluate(() => SES.cards[SES.i].m));
  await expect.poll(() => step(page), { timeout: 20000 }).toBe(2);
  expect(errors).toEqual([]);
});
