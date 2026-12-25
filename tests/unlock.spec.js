// A locked world opens after the world before it is played twice, and its card says what is left to do.
const { test, expect } = require('@playwright/test');
const installFakes = require('./fakes');

async function openTheme(page, theme, state) {
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: 10 });
  await page.addInitScript(s => {
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1');
    localStorage.clear();
    localStorage.setItem('sm_mode', 'guest');
    localStorage.setItem('sm_setup', '1');
    localStorage.setItem('talkarcade', JSON.stringify(s));
  }, Object.assign({ name: 'Test', music: false, theme }, state));
  await page.goto('/');
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.click();
  await page.locator('.thm[data-th="' + theme + '"]').click();
  await expect(page.locator('.worlds')).toBeVisible();
}

test('playing Pet Talk a second time opens Describe a Pet', async ({ page }) => {
  await openTheme(page, 'shelter', { sessions: { s2: 1 } });
  const w = i => page.locator('.worlds .world[data-w="' + i + '"]');
  await expect(w(0)).toContainText('not played yet');
  await expect(w(1)).toContainText('played 1 time');
  await expect(w(2)).toHaveClass(/locked/);
  await expect(w(2)).toContainText('Locked: play Pet Talk 1 more time');
  await expect(w(3)).toContainText('Locked: play Describe a Pet 2 times');
  await w(1).click();
  await expect(page.locator('#vPlay')).toBeVisible();
  await expect.poll(async () => {
    for (const sel of ['#saidBtn', '#choices button']) {
      const b = page.locator(sel).first();
      if (await b.isVisible().catch(() => false)) await b.click({ timeout: 1000 }).catch(() => {});
    }
    return page.evaluate(() => ST.sessions.s2);
  }, { timeout: 60000, intervals: [150] }).toBe(2);
  await page.locator('#homeBtn').click();
  if (!(await w(2).isVisible())) await page.locator('.thm[data-th="shelter"]').click();
  await expect(w(2)).not.toHaveClass(/locked/);
  await expect(w(2)).toContainText('not played yet');
  await w(2).click();
  await expect(page.locator('#vPlay')).toBeVisible();
});

test('every world in every theme can be opened by playing in order', async ({ page }) => {
  await openTheme(page, 'shelter', {});
  const stuck = await page.evaluate(() => {
    const bad = [];
    for (const k of Object.keys(THEMES)) {
      ST.theme = k; ST.sessions = {};
      WL().forEach((w, i) => {
        if (!unlocked(i)) bad.push(k + ': ' + w.name + ' (' + worldNote(i) + ')');
        ST.sessions[w.id] = UNLOCK_AT;
      });
    }
    return bad;
  });
  expect(stuck).toEqual([]);
});
