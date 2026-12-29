// Picture clues: every build step has a clue, every other card makes one from its sentence, and they open at the right time.
const { test, expect } = require('@playwright/test');
const installFakes = require('./fakes');

async function open(page, speed) {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: speed || 10 });
  await page.addInitScript(() => {
    localStorage.clear(); localStorage.setItem('sm_mode', 'guest'); localStorage.setItem('sm_setup', '1');
    localStorage.setItem('talkarcade', JSON.stringify({ name: 'Test', unlockAll: true, music: false, words: 4, reps: 1, v2: 1, v3: 1 }));
  });
  await page.goto('/');
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.click();
  await expect(page.locator('#vHome')).toBeVisible();
  return errors;
}
const start = async (page, theme, i) => {
  await page.locator('.thm[data-th="' + theme + '"]').click();
  await page.locator('.worlds .world[data-w="' + i + '"]').click();
};

test('every build step has a clue, and every clue uses pictures that exist', async ({ page }) => {
  await open(page);
  const bad = await page.evaluate(() => {
    const bad = [];
    for (const b in BUILDS) for (const d of BUILDS[b].steps) {
      if (WHY[b] ? !WHY[b][d.id] : b !== 'packbag') bad.push('no clue: ' + b + '.' + d.id);
      if (!/<svg/.test(BUILDS[b].cue.why(d.id)) || !/<svg/.test(BUILDS[b].cue.pic(d.id))) bad.push('no picture: ' + b + '.' + d.id);
    }
    for (const b in WHY) for (const id in WHY[b]) {
      if (!BUILDS[b] || !BUILDS[b].steps.some(d => d.id === id)) bad.push('unused: ' + b + '.' + id);
      WHY[b][id].split(' ').forEach(t => { if (/^[a-z]/i.test(t) && !D[t]) bad.push('picture ' + t); });
    }
    SAY.forEach((t, w) => { if (/^[a-z]/i.test(t) && !D[t]) bad.push('picture ' + t + ' for ' + w); });
    return bad;
  });
  expect(bad).toEqual([]);
});

test('sentences turn into the right pictures', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => ['I want an ice cream.', 'I don’t like itchy sand.', 'Which one is bigger, the crab or the seal?', 'Can I have a duck?'].map(sayPics));
  expect(r).toEqual([['🤲', 'icecream'], ['👎', '😖', '🏖️'], ['❓', '=BIG', 'crab', 'seal'], ['🤲', 'duck']]);
});

test('a picture card starts as a "?" shape, and the next card comes up while he is praised', async ({ page }) => {
  const errors = await open(page, 3);
  await start(page, 'shelter', 1);
  await expect(page.locator('#stage')).toHaveClass(/mys/);
  await expect(page.locator('#cueWhy .q')).toBeVisible();
  await expect(page.locator('#stage')).toHaveClass(/cueOpen/);
  await expect(page.locator('#stage')).not.toHaveClass(/mys/);
  await expect(page.locator('#cueWhy .cpics')).toBeVisible();
  await expect(page.locator('#cap')).toContainText('Can you say');
  await page.locator('#saidBtn').click();
  await expect(page.locator('#cueWhy .tk')).toBeVisible();
  await expect(page.locator('#nextDeco .q')).toBeVisible();
  expect(await page.evaluate(() => SES.i)).toBe(0);
  await expect.poll(() => page.evaluate(() => SES.i)).toBe(1);
  expect(errors).toEqual([]);
});

test('when he has to think of his own answer, the clue waits first; Help opens it at once', async ({ page }) => {
  await open(page, 1);
  await start(page, 'shelter', 4);
  await page.evaluate(() => { SES.i = 1; card(); });
  await expect.poll(() => page.evaluate(() => !document.querySelector('#cap span') && !!document.getElementById('cap').textContent), { timeout: 20000 }).toBe(true);
  await expect(page.locator('#stage')).not.toHaveClass(/cueOpen/);
  await page.locator('#helpBtn').click();
  await expect(page.locator('#stage')).toHaveClass(/cueOpen/);
});

test('a "Who am I?" card shows the riddle in pictures and marks the right answer only after he answers', async ({ page }) => {
  await open(page, 3);
  await start(page, 'ocean', 7);
  await expect(page.locator('#stage')).toHaveClass(/cueOpen/);
  await expect(page.locator('.two .right')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => !document.querySelector('#cap span') && !!document.getElementById('cap').textContent)).toBe(true);
  const i = await page.evaluate(() => { const c = SES.cards[0]; route(c.m, true); return rightPic(c); });
  expect(i).toBeGreaterThanOrEqual(0);
  await expect(page.locator('.two > div').nth(i)).toHaveClass(/right/);
});
