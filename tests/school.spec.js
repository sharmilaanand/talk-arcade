// School Day: the first two worlds are free and the other ten are Pro, every sentence has a 2-to-5-word version
// of the right length, and the quiz and Mum worlds behave as described.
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

test('Pack My Bag and Design a Classroom are free, and the other 10 School Day worlds are Pro', async ({ page }) => {
  const errors = await open(page, { pro: false });
  await page.locator('.thm[data-th="school"]').click();
  await expect(page.locator('.worlds .world')).toHaveCount(12);
  await expect(page.locator('.worlds .world.pro')).toHaveCount(10);
  await page.locator('.worlds .world[data-w="2"]').click();
  await expect(page.locator('#modalBox')).toContainText('Lunch Tray is a Pro world');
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
    for (const w of SCHOOLWORLDS.filter(w => w.b)) for (const d of BUILDS[w.b].steps) {
      const a = BUILDLEN[w.b][d.id]; lens(w.b + '.' + d.id, a);
      (a || []).concat(d.m).forEach(s => { if (!keyHit(s, d.k)) bad.push(w.b + '.' + d.id + ': "' + s + '" has no key word'); });
    }
    const chats = [ASKCHATS, NEEDCHATS, NEWCHATS, GROUPCHATS, PLAYCHATS, SHOWCHATS].flat();
    const said = SCHDAYS.flatMap(s => s.l).concat([SCHMUM, SCHFEEL, SCHCOPE, SCHFIND, SCHTELL].flat().map(x => x.m),
      chats.flatMap(c => c.turns.map(t => t.ask ? t.st : t.m)));
    said.forEach(m => lens(m, LEN[m]));
    // no short version is left behind for a sentence that is no longer used
    Object.keys(SCHOOLTALKLEN).forEach(m => { if (!said.includes(m)) bad.push('unused: ' + m); });
    // no sentence of another theme is changed by this theme's short versions
    [CHEFTALKLEN, OCEANTALKLEN, TRAINTALKLEN, HEROTALKLEN].forEach(o => Object.keys(o).forEach(m => { if (SCHOOLTALKLEN[m]) bad.push('also in another theme: ' + m); }));
    // a kid says exactly the question he is asked to copy
    chats.flatMap(c => c.turns).filter(t => t.ask).forEach(t => { if (!t.ask.includes(t.st)) bad.push('ask: ' + t.ask); });
    // every picture used exists and has words
    [SCHDAYS.flatMap(s => s.s.flatMap(p => p[0])), SCHMUM.concat(SCHFEEL, SCHFIND).flatMap(x => x.p),
      chats.flatMap(c => [c.i].concat(c.turns.flatMap(t => t.cp || []))), SCHOOLTHINGS].flat().forEach(k => { if (!D[k] || !IT[k]) bad.push('picture ' + k); });
    return bad;
  });
  expect(bad).toEqual([]);
});

test('feelings and lost things: each second turn is about the same picture as the first', async ({ page }) => {
  await open(page, {}, { words: 5 });
  const bad = await page.evaluate(() => {
    const bad = [];
    for (let k = 0; k < 30; k++) for (const id of ['d9', 'd10']) {
      const s = buildSession(SCHOOLWORLDS.find(w => w.id === id));
      if (!s.length) bad.push(id + ' is empty');
      for (let i = 0; i + 1 < s.length; i += 2) if (!s[i].pics.includes(s[i + 1].pic) || !keyHit(s[i].m, IT[s[i + 1].pic].k)) bad.push(id + ' turn does not match ' + s[i].m);
    }
    SCHFEEL.concat(SCHFIND).forEach(x => { if (!x.p.includes(x.a)) bad.push('answer not shown: ' + x.q); });
    // the feeling and what helps talk about the same child, he or she
    SCHFEEL.forEach(x => { const c = SCHCOPE.find(c => c.a === x.a); if (!c || x.m.split(' ')[0] !== c.m.split(' ')[0]) bad.push('he or she: ' + x.m); });
    return bad;
  });
  expect(bad).toEqual([]);
});

test('Tell Mum About My Day: Mum asks for the day in order, then asks one question of her own', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => {
    const s = buildSession(SCHOOLWORLDS.find(w => w.id === 'd11')), other = buildSession(HWORLDS.find(w => w.id === 'h12'));
    const last = s[s.length - 1], mum = SCHMUM.find(x => x.q === last.q);
    return { first: s[0].q, mum: !!mum && last.st === mum.st && last.keys.length === 0, other: other[0].q, otherLast: other[other.length - 1].st };
  });
  expect(r).toEqual({ first: 'Mum asks: What did you do at school? Tell me the first thing!', mum: true, other: 'Picture 1. What happens first?', otherLast: 'I think ___.' });
});

test('a therapist can find every School Day world in the Sentence editor', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => {
    const groups = scriptCatalog().filter(g => g.th === 'school'), has = (id, l) => groups.find(g => g.w.id === id).items.some(i => i.label === l);
    return { n: groups.length, empty: groups.filter(g => !g.items.length).map(g => g.w.name), tells: has('d10', 'He describes: red cap'), helps: has('d9', 'What helps: sad boy'), mum: has('d11', 'Mum’s question 1') };
  });
  expect(r).toEqual({ n: 12, empty: [], tells: true, helps: true, mum: true });
});

test('Pack My Bag: the answer waits as a "?" shape, opens when a kid says it, goes in the bag, then the next clue comes up', async ({ page }) => {
  const errors = await open(page, { speed: 3 });
  await page.locator('.thm[data-th="school"]').click();
  await page.locator('.worlds .world[data-w="0"]').click();
  await expect(page.locator('#cueWhy svg')).toBeVisible();
  await expect(page.locator('#nextDeco .q')).toBeVisible();
  await expect(page.locator('.cstrip span')).toHaveCount(8);
  await expect(page.locator('#stage')).toHaveClass(/cueOpen/);
  await expect(page.locator('#nextDeco .q')).toBeHidden();
  await expect(page.locator('#cap')).toContainText('Can you say');
  const why = await page.locator('#cueWhy svg').innerHTML();
  await page.locator('#saidBtn').click();
  await expect(page.locator('.xtree .dg[data-d="bag"]')).toHaveClass(/on/);
  // the next clue is there while he is still being praised for this one
  await expect(page.locator('#cueWhy')).toHaveClass(/new/);
  expect(await page.evaluate(() => SES.i)).toBe(0);
  expect(await page.locator('#cueWhy svg').innerHTML()).not.toBe(why);
  await expect(page.locator('#nextDeco .q')).toBeVisible();
  await expect(page.locator('.cstrip .done')).toHaveCount(1);
  await expect.poll(() => page.evaluate(() => SES.i)).toBe(1);
  await expect(page.locator('.cstrip .now')).toHaveCount(1);
  // every step has its clue and picture
  expect(await page.evaluate(() => PBSTEPS.filter(d => !PBWHY[d.id] || !PBCUE.pic(d.id)).length)).toBe(0);
  expect(errors).toEqual([]);
});
