// 1-word level: a child who speaks in single words gets full credit for one clear word,
// then a kid adds one word back ("Star! Red star!"). The 2-to-5 word levels keep their rules.
const { test, expect } = require('@playwright/test');
const installFakes = require('./fakes');

const THEMES = ['xmas', 'shelter', 'places', 'firstaid', 'chef', 'ocean', 'train', 'hero', 'school', 'town', 'feelings'];

async function openApp(page, state, speed) {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: speed || 10 });
  await page.addInitScript(s => {
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1');
    localStorage.clear();
    localStorage.setItem('sm_mode', 'guest');
    localStorage.setItem('sm_setup', '1');
    localStorage.setItem('talkarcade', JSON.stringify(s));
  }, Object.assign({ name: 'Test', unlockAll: true, music: false }, state));
  await page.goto('/');
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.click();
  await expect(page.locator('#vHome')).toBeVisible();
  return errors;
}

const saved = page => page.evaluate(() => JSON.parse(localStorage.getItem('talkarcade') || '{}'));

// open the first world, wait for "Can you say: ...?" and return the line the kids modelled
async function firstPrompt(page) {
  await page.locator('.thm[data-th="xmas"]').click();
  await page.locator('.worlds .world[data-w="0"]').click();
  await expect(page.locator('#cap')).toContainText('Can you say', { timeout: 20000 });
  const line = (await page.locator('#cap').innerText()).replace(/^.*Can you say:?\s*/s, '').replace(/[?.!]+$/, '');
  await page.waitForTimeout(3300); // past the app's echo guard
  return line;
}

test('1 word keeps its setting and every line the kids model is 2 words', async ({ page }) => {
  const errors = await openApp(page, { theme: 'xmas', words: 1 });
  const r = await page.evaluate(() => ({
    words: ST.words, want: wantN(), one: oneWord(),
    byLen: byLen(['a b', 'a b c', 'a b c d', 'a b c d e']),
    fit: fitS('I feel good today.'),
    build: buildLine('tree', { id: 'star', m: ['x'] }),
    fallback: buildLine('none', { id: 'x', m: ['Add the lights.', 'Long one.', 'Longer one.'] }),
    goal: goalN('Red star.'),
  }));
  expect(r).toEqual({ words: 1, want: 1, one: true, byLen: 'a b', fit: 'Feel good.', build: 'Red star.', fallback: 'Add the lights.', goal: 1 });
  // the parent setting offers 1 word, and it is selected
  const html = await page.evaluate(() => wordsSel('t', 1));
  expect(html).toContain('<option value="1" selected>1 word (single words)</option>');
  expect(errors).toEqual([]);
});

test('at 1 word, one word is a full answer and a kid adds a word back', async ({ page }) => {
  const errors = await openApp(page, { theme: 'xmas', words: 1, strict: 'strict' }, 1);
  const line = await firstPrompt(page);
  const words = line.split(/\s+/);
  expect(words.length, line).toBeGreaterThanOrEqual(2);
  const one = words[words.length - 1].replace(/[^A-Za-z]/g, '');
  await page.evaluate(() => { window.__spoken = []; });
  await page.evaluate(t => window.__say(t), one);
  await expect(page.locator('#heardBox .ok')).toBeVisible({ timeout: 15000 });
  const log = (await saved(page)).log[0];
  expect(log).toMatchObject({ a: one, n: 1, ok: 1 });
  // "Star! Red star!"
  await expect.poll(() => page.evaluate(() => window.__spoken.join(' | ')), { timeout: 15000 })
    .toContain(one.charAt(0).toUpperCase() + one.slice(1).toLowerCase() + '! ' + line);
  expect(errors).toEqual([]);
});

test('at 4 words, a single word is still asked again', async ({ page }) => {
  const errors = await openApp(page, { theme: 'xmas', words: 4 }, 1);
  const line = await firstPrompt(page);
  const words = line.split(/\s+/);
  expect(words.length, line).toBeGreaterThanOrEqual(4);
  await page.evaluate(t => window.__say(t), words[words.length - 1].replace(/[^A-Za-z]/g, ''));
  await expect(page.locator('#heardBox .no')).toBeVisible({ timeout: 15000 });
  expect((await saved(page)).log[0]).toMatchObject({ n: 1, ok: 0 });
  expect(errors).toEqual([]);
});

for (const theme of THEMES) {
  test('every ' + theme + ' world plays to the end at 1 word', async ({ page }) => {
    test.setTimeout(300000);
    const errors = await openApp(page, { theme, words: 1 });
    await page.locator('.thm[data-th="' + theme + '"]').click();
    await expect(page.locator('.worlds')).toBeVisible();
    const n = await page.locator('.worlds .world').count();
    expect(n).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) {
      if (i) { await page.locator('#homeBtn').click(); await page.locator('.thm[data-th="' + theme + '"]').click().catch(() => {}); }
      const btn = page.locator('.worlds .world[data-w="' + i + '"]');
      if (!(await btn.isVisible())) await page.locator('.thm[data-th="' + theme + '"]').click();
      const before = await saved(page);
      await btn.click();
      await expect(page.locator('#vPlay')).toBeVisible();
      let done = false;
      for (let k = 0; k < 80 && !done; k++) {
        const said = page.locator('#saidBtn');
        if (await said.isVisible().catch(() => false)) await said.click({ timeout: 2000 }).catch(() => {});
        const ch = page.locator('#choices button').first();
        if (await ch.isVisible().catch(() => false)) await ch.click({ timeout: 2000 }).catch(() => {});
        await page.waitForTimeout(150);
        const now = await saved(page);
        const sum = o => Object.values(o.sessions || {}).reduce((a, b) => a + b, 0);
        done = sum(now) > sum(before);
      }
      expect(done, theme + ' world ' + i + ' reached the gift at 1 word').toBe(true);
    }
    expect(errors).toEqual([]);
  });
}
