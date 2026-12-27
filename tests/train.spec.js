// Train Explorer: every world is Pro, every sentence has a 2-to-5-word version of the right length,
// and the quiz, announcer, driving and map worlds behave as described.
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

test('all 12 Train worlds are Pro: a free child can’t start any of them', async ({ page }) => {
  const errors = await open(page, { pro: false });
  await page.locator('.thm[data-th="train"]').click();
  await expect(page.locator('.worlds .world')).toHaveCount(12);
  await expect(page.locator('.worlds .world.pro')).toHaveCount(12);
  await page.locator('.worlds .world[data-w="0"]').click();
  await expect(page.locator('#modalBox')).toContainText('Build a Train is a Pro world');
  await expect(page.locator('#vPlay')).toBeHidden();
  expect(errors).toEqual([]);
});

test('every sentence has 2, 3, 4 and 5 word versions, and build lines keep a word he must say', async ({ page }) => {
  await open(page);
  const bad = await page.evaluate(() => {
    const bad = [], lens = (id, a) => { if (!a || a.length !== 4) bad.push(id + ': missing'); else a.forEach((s, i) => { if (WC(s) !== i + 2) bad.push(id + ': "' + s + '" is not ' + (i + 2) + ' words'); }); };
    for (const w of TWORLDS.filter(w => w.b)) for (const d of BUILDS[w.b].steps) {
      const a = BUILDLEN[w.b][d.id]; lens(w.b + '.' + d.id, a);
      (a || []).concat(d.m).forEach(s => { if (!keyHit(s, d.k)) bad.push(w.b + '.' + d.id + ': "' + s + '" has no key word'); });
    }
    const chats = TRAINCHATS.concat(TICKETCHATS, LOSTCHATS);
    const said = TRAINSTORIES.flatMap(s => s.l).concat([TRAINPREDICT, TRAINWHO, TRAINCLUE, TRAINCOMPARE, TRAINSAY].flat().map(x => x.m),
      chats.flatMap(c => c.turns.map(t => t.ask ? t.st : t.m)));
    said.forEach(m => lens(m, LEN[m]));
    // no short version is left behind for a sentence that is no longer used
    Object.keys(TRAINTALKLEN).forEach(m => { if (!said.includes(m)) bad.push('unused: ' + m); });
    // a kid says exactly the question he is asked to copy
    chats.flatMap(c => c.turns).filter(t => t.ask).forEach(t => { if (!t.ask.includes(t.st)) bad.push('ask: ' + t.ask); });
    // every picture used exists and has words
    [TRAINSTORIES.flatMap(s => s.s.flatMap(p => p[0])), TRAINPREDICT.flatMap(x => x.p), TRAINWHO.concat(TRAINCOMPARE).flatMap(x => x.p), TRAINSAY.map(x => x.a),
      chats.flatMap(c => [c.i].concat(c.turns.flatMap(t => t.cp || []))), TRAINS].flat().forEach(k => { if (!D[k] || !IT[k]) bad.push('picture ' + k); });
    return bad;
  });
  expect(bad).toEqual([]);
});

test('quiz worlds: a clue then his own clue, the answer is always shown, and the announcer ends with goodbye', async ({ page }) => {
  await open(page, {}, { words: 5 });
  const r = await page.evaluate(() => {
    const world = id => TWORLDS.find(w => w.id === id), bad = [], order = TRAINSAY.map(x => x.a);
    for (let k = 0; k < 30; k++) {
      const who = buildSession(world('t9'));
      for (let i = 0; i + 1 < who.length; i += 2) if (!who[i].pics.includes(who[i + 1].pic) || !keyHit(who[i].m, IT[who[i + 1].pic].k)) bad.push('clue does not match ' + who[i].m);
      const say = buildSession(world('t6')).map(c => order.indexOf(c.pic));
      if (say.some((d, i) => i && d <= say[i - 1]) || say[say.length - 1] !== order.length - 1) bad.push('announcer order ' + say);
    }
    TRAINCOMPARE.concat(TRAINWHO).forEach(x => { if (!x.p.includes(x.a)) bad.push('answer not shown: ' + x.q); });
    return { bad, n: [1, 5, 10].map(n => { ST.len = n; return ['t6', 't9', 't10'].map(id => buildSession(world(id)).length); }) };
  });
  expect(r.bad).toEqual([]);
  r.n.flat().forEach(n => expect(n).toBeGreaterThan(0));
});

test('Train Driver: the train moves on when he says it, and only one train is on the track', async ({ page }) => {
  const errors = await open(page, {}, { theme: 'train' });
  await page.evaluate(() => startWorld(4));
  await expect(page.locator('.xtree .ghost')).toHaveCount(1);
  await expect(page.locator('.xtree .dg.on')).toHaveCount(0);
  await page.locator('#saidBtn').click();
  await expect(page.locator('.xtree .dg[data-d="go"]')).toHaveClass(/on/);
  await expect(page.locator('.xtree .ghost')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => SES.i), { timeout: 15000 }).toBe(1);
  expect(errors).toEqual([]);
});

test('a number the microphone writes as a digit counts as the word', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => ({
    digit: matchScore('Delhi is on platform 2', 'Delhi is on platform two.'),
    other: matchScore('platform 5', 'Platform two.'),
    key: keyHit('3', ['three']),
    // everyday words that are also names of list functions stay words
    words: ['at', 'find', 'with', 'push', 'pop', 'length'].every(w => closeW(w, w) && !closeW('zebra', w)),
  }));
  expect(r).toEqual({ digit: 1, other: 0.5, key: true, words: true });
});

test('a therapist can find every Train world in the Sentence editor', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => {
    const groups = scriptCatalog().filter(g => g.th === 'train');
    return { n: groups.length, empty: groups.filter(g => !g.items.length).map(g => g.w.name), clue: groups.find(g => g.w.id === 't9').items.some(i => i.label === 'His clue: tram') };
  });
  expect(r).toEqual({ n: 12, empty: [], clue: true });
});
