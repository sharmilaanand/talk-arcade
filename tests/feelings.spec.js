// Feelings: the first two worlds are free and the other nine are Pro, every sentence has a 2-to-5-word version of the
// right length, the faces, questions and Sentence editor entries are all there, and calm mode keeps the scenes still.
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

test('Feelings Chart and Name the Feeling are free, and the other 9 Feelings worlds are Pro', async ({ page }) => {
  const errors = await open(page, { pro: false });
  await page.locator('.thm[data-th="feelings"]').click();
  await expect(page.locator('.worlds .world')).toHaveCount(11);
  await expect(page.locator('.worlds .world.pro')).toHaveCount(9);
  for (const i of [0, 1]) {
    await page.locator('.worlds .world[data-w="' + i + '"]').click();
    await expect(page.locator('#vPlay')).toBeVisible();
    await page.locator('#quit').click();
  }
  expect(errors).toEqual([]);
});

test('every sentence has 2, 3, 4 and 5 word versions, and every picture exists', async ({ page }) => {
  await open(page);
  const bad = await page.evaluate(() => {
    const bad = [], lens = (id, a) => { if (!a || a.length !== 4) bad.push(id + ': missing'); else a.forEach((s, i) => { if (WC(s) !== i + 2) bad.push(id + ': "' + s + '" is not ' + (i + 2) + ' words'); }); };
    for (const w of FEELWORLDS.filter(w => w.b)) for (const d of BUILDS[w.b].steps) {
      const a = BUILDLEN[w.b][d.id]; lens(w.b + '.' + d.id, a);
      (a || []).concat(d.m).forEach(s => { if (!keyHit(s, d.k)) bad.push(w.b + '.' + d.id + ': "' + s + '" has no key word'); });
    }
    const lists = [FENAME, FEPICK, FEWHY, FEME, FEPREDICT, FEHELP, FENEED].flat();
    const turns = FEELINGCHATS.flat().flatMap(c => c.turns);
    const said = lists.map(x => x.m).concat(FESTORIES.flatMap(s => s.l), turns.map(t => t.ask ? t.st : t.m));
    said.forEach(m => lens(m, LEN[m]));
    said.forEach((m, i) => { if (said.indexOf(m) !== i) bad.push('said twice: ' + m); });
    // no sentence of another theme is changed by this theme's short versions
    const mine = Object.keys(FEELTALKLEN);
    [CHEFTALKLEN, OCEANTALKLEN, TRAINTALKLEN, HEROTALKLEN, SCHOOLTALKLEN, TOWNTALKLEN].forEach(o => Object.keys(o).forEach(m => { if (mine.includes(m)) bad.push('also in another theme: ' + m); }));
    mine.forEach(m => { if (LEN[m] !== FEELTALKLEN[m]) bad.push('replaced: ' + m); });
    // a kid says exactly the question he is asked to copy
    turns.filter(t => t.ask).forEach(t => { if (!t.ask.includes(t.st)) bad.push('ask: ' + t.ask); });
    // every "someone else" question is followed by one about himself, with the same feeling
    FEWHY.forEach(x => { if (!FEME.some(c => c.f === x.f)) bad.push('no own sentence: ' + x.f); });
    FEHELP.forEach(x => { if (!FENEED.some(c => c.f === x.f)) bad.push('no own ask: ' + x.f); });
    lists.filter(x => x.p && x.a).forEach(x => { if (!x.p.includes(x.a)) bad.push('answer not shown: ' + x.q); });
    lists.flatMap(x => [x.a].concat(x.p || [])).filter(Boolean).concat(FESTORIES.flatMap(s => s.s.flatMap(p => p[0])), FEELINGCHATS.flat().flatMap(c => [c.i].concat(c.turns.flatMap(t => t.cp || []))), FEELTHINGS, FEELWORLDS.map(w => w.icon))
      .forEach(k => { if (!D[k] || !IT[k]) bad.push('picture ' + k); });
    return bad;
  });
  expect(bad).toEqual([]);
});

test('asking for a break always comes first in What Helps?', async ({ page }) => {
  await open(page, {}, { words: 4 });
  const r = await page.evaluate(() => [1, 2, 3].map(() => buildSession(FEELWORLDS.find(w => w.id === 'e9')).slice(0, 2).map(c => c.m)));
  r.forEach(x => expect(x).toEqual(['A break helps him.', 'I need a break.']));
});

test('a clue never reads "his" as "hi"', async ({ page }) => {
  await open(page);
  expect(await page.evaluate(() => [sayPics('What is his name?'), sayPics('Hi, I am calm.')])).toEqual([['❓', '📛'], ['👋', '😌']]);
});

test('a therapist can find every Feelings world in the Sentence editor', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => {
    const groups = scriptCatalog().filter(g => g.th === 'feelings');
    return { n: groups.length, empty: groups.filter(g => !g.items.length).map(g => g.w.name) };
  });
  expect(r).toEqual({ n: 11, empty: [] });
});

test('in calm mode no picture or clue in the Feelings worlds keeps moving', async ({ page }) => {
  await open(page, {}, { calm: true });
  for (const i of [0, 1, 5, 7]) {
    await page.evaluate(i => { play = () => {}; ST.theme = 'feelings'; openTh = 'feelings'; home(); }, i);
    await page.locator('.worlds .world[data-w="' + i + '"]').click();
    await expect(page.locator('#stage')).toHaveClass(/calm/);
    const moving = await page.evaluate(() => document.getElementById('stage').getAnimations({ subtree: true })
      .filter(a => a.effect.getTiming().iterations === Infinity && a.effect.target.closest('.prop,.cuex,.bg')).map(a => a.animationName + ' on ' + a.effect.target.getAttribute('class')));
    expect(moving).toEqual([]);
    await page.locator('#quit').click();
  }
});

test('only one face shows at a time, and faces he has done do not stay on the screen', async ({ page }) => {
  const errors = await open(page, {}, { theme: 'feelings' });
  for (const b of ['feelchart', 'bodyclues']) {
    await page.evaluate(b => startWorld(FEELWORLDS.findIndex(w => w.b === b)), b);
    const on = page.locator('.xtree .dg.on');
    for (const i of [0, 1, 2]) {
      const id = await page.evaluate(([b, i]) => BUILDS[b].steps[i].id, [b, i]);
      await expect.poll(() => page.evaluate(() => SES.i), { timeout: 15000 }).toBe(i);
      await expect(on).toHaveCount(0);
      await page.locator('#saidBtn').click();
      await expect(on).toHaveCount(1);
      await expect(on).toHaveAttribute('data-d', id);
      await expect(page.locator('.cstrip svg')).toHaveCount(0);
    }
    await page.locator('#quit').click();
  }
  // the other worlds of the theme have plain dots at the top too
  await page.evaluate(() => startWorld(FEELWORLDS.findIndex(w => w.id === 'e2')));
  await expect(page.locator('.cstrip.plain .now')).toHaveCount(1);
  await expect(page.locator('.cstrip svg')).toHaveCount(0);
  expect(errors).toEqual([]);
});
