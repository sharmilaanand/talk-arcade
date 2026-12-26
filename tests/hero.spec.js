// Hero Academy: every world is Pro, every sentence has a 2-to-5-word version of the right length,
// and the quiz, feelings and rescue worlds behave as described.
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

test('all 12 Hero worlds are Pro: a free child can’t start any of them', async ({ page }) => {
  const errors = await open(page, { pro: false });
  await page.locator('.thm[data-th="hero"]').click();
  await expect(page.locator('.worlds .world')).toHaveCount(12);
  await expect(page.locator('.worlds .world.pro')).toHaveCount(12);
  await page.locator('.worlds .world[data-w="0"]').click();
  await expect(page.locator('#modalBox')).toContainText('Make Your Hero is a Pro world');
  await expect(page.locator('#vPlay')).toBeHidden();
  expect(errors).toEqual([]);
});

test('every sentence has 2, 3, 4 and 5 word versions, and build lines keep a word he must say', async ({ page }) => {
  await open(page);
  const bad = await page.evaluate(() => {
    const bad = [], lens = (id, a) => { if (!a || a.length !== 4) bad.push(id + ': missing'); else a.forEach((s, i) => { if (WC(s) !== i + 2) bad.push(id + ': "' + s + '" is not ' + (i + 2) + ' words'); }); };
    for (const w of HWORLDS.filter(w => w.b)) for (const d of BUILDS[w.b].steps) {
      const a = BUILDLEN[w.b][d.id]; lens(w.b + '.' + d.id, a);
      (a || []).concat(d.m).forEach(s => { if (!keyHit(s, d.k)) bad.push(w.b + '.' + d.id + ': "' + s + '" has no key word'); });
    }
    const chats = HEROCHATS.concat(HOTLINECHATS, TEAMCHATS, PRESSCHATS);
    const said = HEROSTORIES.flatMap(s => s.l).concat([HEROPREDICT, HEROWHO, HEROCLUE, HEROFEEL, HEROCOPE, HEROCOMPARE].flat().map(x => x.m),
      chats.flatMap(c => c.turns.map(t => t.ask ? t.st : t.m)));
    said.forEach(m => lens(m, LEN[m]));
    // no short version is left behind for a sentence that is no longer used
    Object.keys(HEROTALKLEN).forEach(m => { if (!said.includes(m)) bad.push('unused: ' + m); });
    // no sentence of another theme is changed by this theme's short versions
    [CHEFTALKLEN, OCEANTALKLEN, TRAINTALKLEN].forEach(o => Object.keys(o).forEach(m => { if (HEROTALKLEN[m]) bad.push('also in another theme: ' + m); }));
    // a kid says exactly the question he is asked to copy
    chats.flatMap(c => c.turns).filter(t => t.ask).forEach(t => { if (!t.ask.includes(t.st)) bad.push('ask: ' + t.ask); });
    // every picture used exists and has words
    [HEROSTORIES.flatMap(s => s.s.flatMap(p => p[0])), HEROPREDICT.concat(HEROWHO, HEROFEEL, HEROCOMPARE).flatMap(x => x.p),
      chats.flatMap(c => [c.i].concat(c.turns.flatMap(t => t.cp || []))), HEROES].flat().forEach(k => { if (!D[k] || !IT[k]) bad.push('picture ' + k); });
    return bad;
  });
  expect(bad).toEqual([]);
});

test('quiz and feelings worlds: each second turn matches the first, and the answer is always shown', async ({ page }) => {
  await open(page, {}, { words: 5 });
  const r = await page.evaluate(() => {
    const world = id => HWORLDS.find(w => w.id === id), bad = [];
    for (let k = 0; k < 30; k++) for (const id of ['h8', 'h9']) {
      const s = buildSession(world(id));
      for (let i = 0; i + 1 < s.length; i += 2) if (!s[i].pics.includes(s[i + 1].pic) || !keyHit(s[i].m, IT[s[i + 1].pic].k)) bad.push(id + ' turn does not match ' + s[i].m);
    }
    HEROCOMPARE.concat(HEROWHO, HEROFEEL).forEach(x => { if (!x.p.includes(x.a)) bad.push('answer not shown: ' + x.q); });
    // the feeling and what helps talk about the same hero, he or she
    HEROFEEL.forEach(x => { const c = HEROCOPE.find(c => c.a === x.a); if (!c || x.m.split(' ')[0] !== c.m.split(' ')[0]) bad.push('he or she: ' + x.m); });
    return { bad, n: [1, 5, 10].map(n => { ST.len = n; return ['h8', 'h9', 'h10'].map(id => buildSession(world(id)).length); }) };
  });
  expect(r.bad).toEqual([]);
  r.n.flat().forEach(n => expect(n).toBeGreaterThan(0));
});

test('Rescue Mission: always one cat, and it leaves the tree when he says so', async ({ page }) => {
  const errors = await open(page, {}, { theme: 'hero' });
  await page.evaluate(() => startWorld(4));
  expect(await page.evaluate(() => {
    // count the cats (drawn with OPIC) on every picture, before (without the step's own layer) and after (without the waiting one)
    const out = [];
    BUILDS.rescue.steps.forEach((d, i) => {
      const box = document.createElement('div');
      box.innerHTML = BUILDS.rescue.svg(i, d.id); box.querySelector('.dg').remove();
      const one = b => [...b.querySelectorAll('g')].filter(g => /scale\(0\.23 0\.23\)/.test(g.getAttribute('transform') || '')).length;
      const before = one(box); box.innerHTML = BUILDS.rescue.svg(i, d.id); const g = box.querySelector('.ghost'); if (g) g.remove();
      if (before !== 1 || one(box) !== 1) out.push(d.id + ' ' + before + ' ' + one(box));
    });
    return out;
  })).toEqual([]);
  await expect(page.locator('.xtree .dg.on')).toHaveCount(0);
  await page.locator('#saidBtn').click();
  await expect(page.locator('.xtree .dg[data-d="worry"]')).toHaveClass(/on/);
  await expect.poll(() => page.evaluate(() => SES.i), { timeout: 15000 }).toBe(1);
  await expect(page.locator('.xtree .ghost')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('a therapist can find every Hero world in the Sentence editor', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => {
    const groups = scriptCatalog().filter(g => g.th === 'hero'), has = (id, l) => groups.find(g => g.w.id === id).items.some(i => i.label === l);
    return { n: groups.length, empty: groups.filter(g => !g.items.length).map(g => g.w.name), clue: has('h9', 'His clue: tiny hero'), helps: has('h8', 'What helps: sad hero') };
  });
  expect(r).toEqual({ n: 12, empty: [], clue: true, helps: true });
});
