// Smoke tests: every world in every theme opens, plays to the end and saves its progress.
const { test, expect } = require('@playwright/test');
const installFakes = require('./fakes');

const THEMES = ['xmas', 'shelter', 'places', 'firstaid', 'chef', 'ocean', 'train', 'hero', 'school', 'town', 'feelings'];

async function openApp(page, state, speed) {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  // no network beyond the local server: Firebase and fonts are not needed in guest mode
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
  // the Veer splash waits for a tap
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.click();
  await expect(page.locator('#vHome')).toBeVisible();
  return errors;
}

const saved = page => page.evaluate(() => JSON.parse(localStorage.getItem('talkarcade') || '{}'));

async function worldsOf(page, theme) {
  await page.locator('.thm[data-th="' + theme + '"]').click();
  await expect(page.locator('.worlds')).toBeVisible();
  return page.locator('.worlds .world').count();
}

for (const theme of THEMES) {
  test('every ' + theme + ' world plays to the end', async ({ page }) => {
    test.setTimeout(300000);
    const errors = await openApp(page, { theme });
    const n = await worldsOf(page, theme);
    expect(n).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) {
      if (i) { await page.locator('#homeBtn').click(); await page.locator('.thm[data-th="' + theme + '"]').click().catch(() => {}); }
      const btn = page.locator('.worlds .world[data-w="' + i + '"]');
      if (!(await btn.isVisible())) await page.locator('.thm[data-th="' + theme + '"]').click();
      const before = await saved(page);
      await btn.click();
      await expect(page.locator('#vPlay')).toBeVisible();
      // keep saying "I said it" until the world's session count goes up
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
      expect(done, theme + ' world ' + i + ' reached the gift').toBe(true);
    }
    expect(errors).toEqual([]);
  });
}

test('a spoken answer is heard and scored', async ({ page }) => {
  const errors = await openApp(page, { theme: 'xmas' }, 1);
  await worldsOf(page, 'xmas');
  await page.locator('.worlds .world[data-w="0"]').click();
  await expect(page.locator('#saidBtn')).toBeVisible();
  const before = (await saved(page)).days || {};
  // wait until a kid asks "Can you say: ...?", then answer with that line
  await expect(page.locator('#cap')).toContainText('Can you say', { timeout: 20000 });
  const cap = (await page.locator('#cap').innerText()).replace(/^.*Can you say:?\s*/s, '').replace(/[?.!]+$/, '');
  await page.waitForTimeout(3300); // past the app's echo guard, which ignores the kids' own words for 3 s
  await page.evaluate(t => window.__say(t), cap);
  await expect.poll(async () => {
    const d = (await saved(page)).days || {};
    return Object.values(d).reduce((a, x) => a + (x.heard || 0), 0);
  }, { timeout: 15000 }).toBeGreaterThan(Object.values(before).reduce((a, x) => a + (x.heard || 0), 0));
  expect(errors).toEqual([]);
});

test('parent corner opens behind the PIN', async ({ page }) => {
  const errors = await openApp(page, {});
  await page.locator('#parentBtn').click();
  await expect(page.locator('#modal')).toBeVisible();
  expect(errors).toEqual([]);
});

test('all app files load with the same version stamp', async ({ request }) => {
  const html = await (await request.get('/')).text();
  const stamps = [...html.matchAll(/\?v=([\w.]+)"/g)].map(m => m[1]);
  expect(stamps.length).toBeGreaterThan(20);
  expect(new Set(stamps).size, 'run npm run bump').toBe(1);
  for (const src of [...html.matchAll(/(?:src|href)="((?:js|css)\/[^"?]+)/g)].map(m => m[1])) {
    expect((await request.get('/' + src)).ok(), src).toBe(true);
  }
});

test('the speech test app scores answers with the same code as the app', async () => {
  const fs = require('fs'), path = require('path');
  const root = path.join(__dirname, '..');
  const score = fs.readFileSync(path.join(root, 'speech-test/www/score.js'), 'utf8');
  const play = fs.readFileSync(path.join(root, 'js/core/play.js'), 'utf8');
  const a = play.indexOf('const STOPW='), b = play.indexOf('/* 1-word level');
  expect(score.includes(play.slice(a, b)), 'run: cd speech-test && npm run score').toBe(true);
});
