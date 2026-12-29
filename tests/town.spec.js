// My Town: the first two worlds are free and the other eleven are Pro, every sentence has a 2-to-5-word version
// of the right length, and the pictures, questions and Sentence editor entries are all there.
const { test, expect } = require('@playwright/test');
const installFakes = require('./fakes');

async function open(page, opts, state) {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, Object.assign({ speed: 10 }, opts));
  await page.addInitScript(s => {
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1'); localStorage.clear();
    localStorage.setItem('sm_mode', 'guest'); localStorage.setItem('sm_setup', '1');
    localStorage.setItem('talkarcade', JSON.stringify(s));
  }, Object.assign({ name: 'Test', unlockAll: true, music: false }, state));
  await page.goto('/');
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.click();
  await expect(page.locator('#vHome')).toBeVisible();
  return errors;
}

test('Grocery Store and Shoe Shop are free, and the other 11 My Town worlds are Pro', async ({ page }) => {
  const errors = await open(page, { pro: false });
  await page.locator('.thm[data-th="town"]').click();
  await expect(page.locator('.worlds .world')).toHaveCount(13);
  await expect(page.locator('.worlds .world.pro')).toHaveCount(11);
  await page.locator('.worlds .world[data-w="5"]').click();
  await expect(page.locator('#modalBox')).toContainText('Billing Counter is a Pro world');
  await page.locator('#paOk').click();
  for (const i of [0, 1]) {
    await page.locator('.worlds .world[data-w="' + i + '"]').click();
    await expect(page.locator('#vPlay')).toBeVisible();
    await page.locator('#quit').click();
  }
  expect(errors).toEqual([]);
});

test('every sentence has 2, 3, 4 and 5 word versions, and build lines keep a word he must say', async ({ page }) => {
  await open(page);
  const bad = await page.evaluate(() => {
    const bad = [], lens = (id, a) => { if (!a || a.length !== 4) bad.push(id + ': missing'); else a.forEach((s, i) => { if (WC(s) !== i + 2) bad.push(id + ': "' + s + '" is not ' + (i + 2) + ' words'); }); };
    for (const w of TOWNWORLDS.filter(w => w.b)) for (const d of BUILDS[w.b].steps) {
      const a = BUILDLEN[w.b][d.id]; lens(w.b + '.' + d.id, a);
      (a || []).concat(d.m).forEach(s => { if (!keyHit(s, d.k)) bad.push(w.b + '.' + d.id + ': "' + s + '" has no key word'); });
    }
    const turns = TOWNCHATS.flat().flatMap(c => c.turns), said = turns.map(t => t.ask ? t.st : t.m);
    said.forEach(m => lens(m, LEN[m]));
    said.forEach((m, i) => { if (said.indexOf(m) !== i) bad.push('said twice: ' + m); });
    // no sentence of another theme is changed by this theme's short versions
    const mine = Object.keys(TOWNTALKLEN);
    [CHEFTALKLEN, OCEANTALKLEN, TRAINTALKLEN, HEROTALKLEN, SCHOOLTALKLEN].forEach(o => Object.keys(o).forEach(m => { if (mine.includes(m)) bad.push('also in another theme: ' + m); }));
    mine.forEach(m => { if (LEN[m] !== TOWNTALKLEN[m]) bad.push('replaced: ' + m); });
    // a kid says exactly the question he is asked to copy
    turns.filter(t => t.ask).forEach(t => { if (!t.ask.includes(t.st)) bad.push('ask: ' + t.ask); });
    // every picture used exists and has words
    TOWNCHATS.flat().flatMap(c => [c.i].concat(c.turns.flatMap(t => t.cp || []))).concat(TOWNTHINGS, TOWNWORLDS.map(w => w.icon)).forEach(k => { if (!D[k] || !IT[k]) bad.push('picture ' + k); });
    return bad;
  });
  expect(bad).toEqual([]);
});

test('a therapist can find every My Town world in the Sentence editor', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => {
    const groups = scriptCatalog().filter(g => g.th === 'town');
    return { n: groups.length, empty: groups.filter(g => !g.items.length).map(g => g.w.name) };
  });
  expect(r).toEqual({ n: 13, empty: [] });
});
