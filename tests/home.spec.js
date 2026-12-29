// Home: themes in two rows, and each theme opens its worlds on a page of their own.
const { test, expect } = require('@playwright/test');
const installFakes = require('./fakes');

async function openApp(page) {
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: 10 });
  await page.addInitScript(() => {
    localStorage.clear();
    localStorage.setItem('sm_mode', 'guest');
    localStorage.setItem('sm_setup', '1');
    localStorage.setItem('talkarcade', JSON.stringify({ name: 'Test', music: false }));
  });
  await page.goto('/');
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.click();
  await expect(page.locator('.themes')).toBeVisible();
}

for (const [name, width, height] of [['small phone', 360, 740], ['phone', 412, 839], ['laptop', 1280, 800]]) {
  test('big theme cards sit in two rows on a ' + name + ', and every one can be reached', async ({ page }) => {
    await page.setViewportSize({ width, height });
    await openApp(page);
    const r = await page.evaluate(() => {
      const box = document.querySelector('.themes'), t = [...box.querySelectorAll('.thm')];
      return { n: t.length, all: Object.keys(THEMES).length, rows: new Set(t.map(b => b.offsetTop)).size,
        small: t.filter(b => b.offsetWidth < 140).length, cut: t.filter(b => b.scrollWidth > b.clientWidth + 1).length,
        pageScrolls: document.documentElement.scrollWidth > innerWidth,
        hint: getComputedStyle(document.querySelector('.swipe')).display !== 'none', scrolls: box.scrollWidth > box.clientWidth + 1 };
    });
    expect(r).toEqual({ n: r.all, all: r.all, rows: 2, small: 0, cut: 0, pageScrolls: false, hint: r.scrolls, scrolls: width < 700 });
    const last = page.locator('.thm').last();
    await last.scrollIntoViewIfNeeded();
    await expect(last).toBeInViewport({ ratio: 0.95 });
  });
}

for (const [name, width, height] of [['small phone', 360, 740], ['phone', 412, 839], ['laptop', 1280, 800]]) {
  test('the gift shelf is three rows that scroll sideways on a ' + name, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await openApp(page);
    await page.locator('.shelf').scrollIntoViewIfNeeded();
    const r = await page.evaluate(() => {
      const box = document.querySelector('.garage'), t = [...box.querySelectorAll('.stk')];
      return { n: t.length, all: STICKERS.length, rows: new Set(t.map(b => b.offsetTop)).size,
        small: t.filter(b => b.offsetWidth < 84).length, scrolls: box.scrollWidth > box.clientWidth + 1,
        pageScrolls: document.documentElement.scrollWidth > innerWidth };
    });
    expect(r).toEqual({ n: r.all, all: r.all, rows: 3, small: 0, scrolls: true, pageScrolls: false });
    await expect(page.locator('.shelf .swipe')).toBeVisible();
    const last = page.locator('.stk').last();
    await last.scrollIntoViewIfNeeded();
    await expect(last).toBeInViewport({ ratio: 0.95 });
  });
}

test('coming back from a theme keeps the place on the gift shelf', async ({ page }) => {
  await openApp(page);
  const x = () => page.evaluate(() => Math.round(document.querySelector('.garage').scrollLeft));
  await page.evaluate(() => { document.querySelector('.garage').scrollLeft = 400; });
  const before = await x();
  expect(before).toBeGreaterThan(50);
  await page.locator('.thm[data-th="places"]').evaluate(b => b.click());
  await page.locator('#thBack').click();
  expect(Math.abs(await x() - before)).toBeLessThan(3);
});

test('play themes are in the top row, and real-life themes below start with My Town, School Day, First Aid', async ({ page }) => {
  await openApp(page);
  const rows = () => page.evaluate(() => {
    const by = {};
    document.querySelectorAll('.thm').forEach(b => (by[b.offsetTop] = by[b.offsetTop] || []).push([b.offsetLeft, b.dataset.th]));
    return Object.keys(by).sort((a, b) => a - b).map(y => by[y].sort((a, b) => a[0] - b[0]).map(c => c[1]));
  });
  const top = ['xmas', 'shelter', 'hero', 'ocean', 'train'], low = ['school', 'firstaid', 'feelings', 'chef', 'places'];
  await expect(page.locator('.thm[data-th="shelter"]')).toBeInViewport({ ratio: 0.99 }); // no swipe needed on a phone
  const town = await page.evaluate(() => !!THEMES.town);
  expect(await rows()).toEqual([top, town ? ['town', ...low] : low]);
  // My Town takes the first place as soon as it exists, and a theme with no set place still shows
  await page.evaluate(() => { THEMES.town = THEMES.town || { ...THEMES.places, name: 'My Town' }; THEMES.extra = { ...THEMES.places, name: 'Extra' }; home(); });
  expect(await rows()).toEqual([[...top, 'extra'], ['town', ...low]]);
});

test('coming back from a theme keeps the place in the theme rows', async ({ page }) => {
  await openApp(page);
  const x = () => page.evaluate(() => Math.round(document.querySelector('.themes').scrollLeft));
  await page.evaluate(() => { document.querySelector('.themes').scrollLeft = 9999; });
  const before = await x();
  expect(before).toBeGreaterThan(50);
  await page.locator('.thm[data-th="places"]').evaluate(b => b.click());
  await page.locator('#thBack').click();
  expect(Math.abs(await x() - before)).toBeLessThan(3);
});

test('a theme opens its worlds on the next page, and the ways back work', async ({ page }) => {
  await openApp(page);
  await expect(page.locator('.world')).toHaveCount(0);
  await page.locator('.thm[data-th="chef"]').click();
  await expect(page.locator('#wHead')).toHaveText('My Little Chef');
  await expect(page.locator('.themes')).toHaveCount(0);
  await expect(page.locator('.world')).toHaveCount(await page.evaluate(() => THEMES.chef.worlds.length));
  await page.locator('#thBack').click();
  await expect(page.locator('.themes')).toBeVisible();
  await expect(page.locator('.world')).toHaveCount(0);
  // leaving a world goes back to that theme's worlds; the logo goes to the themes
  await page.locator('.thm[data-th="shelter"]').click();
  await page.locator('.world[data-w="0"]').click();
  await expect(page.locator('#vPlay')).toBeVisible();
  await page.locator('#quit').click();
  await expect(page.locator('#wHead')).toHaveText('Animal Shelter');
  await page.locator('#homeBtn').click();
  await expect(page.locator('.themes')).toBeVisible();
});
