// Ocean Explorer: every world is Pro, every sentence has a 2-to-5-word version of the right length,
// and the quiz, dive and build worlds behave as described.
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

test('all 12 Ocean worlds are Pro: a free child can’t start any of them', async ({ page }) => {
  const errors = await open(page, { pro: false });
  await page.locator('.thm[data-th="ocean"]').click();
  await expect(page.locator('.worlds .world')).toHaveCount(12);
  await expect(page.locator('.worlds .world.pro')).toHaveCount(12);
  await page.locator('.worlds .world[data-w="0"]').click();
  await expect(page.locator('#modalBox')).toContainText('Build an Aquarium is a Pro world');
  await expect(page.locator('#vPlay')).toBeHidden();
  expect(errors).toEqual([]);
});

test('with Pro the first world is open and the next one opens after 2 plays', async ({ page }) => {
  await open(page, {}, { unlockAll: false });
  await page.locator('.thm[data-th="ocean"]').click();
  const w = i => page.locator('.worlds .world[data-w="' + i + '"]');
  await expect(page.locator('.worlds .world.pro')).toHaveCount(0);
  await expect(w(0)).not.toHaveClass(/locked/);
  await expect(w(1)).toContainText('Locked: play Build an Aquarium 2 times');
});

test('every sentence has 2, 3, 4 and 5 word versions, and build lines keep a word he must say', async ({ page }) => {
  await open(page);
  const bad = await page.evaluate(() => {
    const bad = [], lens = (id, a) => { if (!a || a.length !== 4) bad.push(id + ': missing'); else a.forEach((s, i) => { if (WC(s) !== i + 2) bad.push(id + ': "' + s + '" is not ' + (i + 2) + ' words'); }); };
    for (const w of OWORLDS.filter(w => w.b)) for (const d of BUILDS[w.b].steps) {
      const a = BUILDLEN[w.b][d.id]; lens(w.b + '.' + d.id, a);
      (a || []).concat(d.m).forEach(s => { if (!keyHit(s, d.k)) bad.push(w.b + '.' + d.id + ': "' + s + '" has no key word'); });
    }
    const said = SEASTORIES.flatMap(s => s.l).concat([SEAPREDICT, SEAWHO, SEACLUE, SEACOMPARE, SEADIVE].flat().map(x => x.m),
      SEACHATS.concat(VETCHATS).flatMap(c => c.turns.map(t => t.ask ? t.st : t.m)));
    said.forEach(m => lens(m, LEN[m]));
    // every picture used exists and has words
    [SEASTORIES.flatMap(s => s.s.flatMap(p => p[0])), SEAPREDICT.flatMap(x => x.p), SEAWHO.concat(SEACOMPARE).flatMap(x => x.p),
      SEACHATS.concat(VETCHATS).flatMap(c => [c.i].concat(c.turns.flatMap(t => t.cp || []))), SEA].flat().forEach(k => { if (!D[k] || !IT[k]) bad.push('picture ' + k); });
    return bad;
  });
  expect(bad).toEqual([]);
});

test('quiz worlds: a clue then his own clue, true comparisons, and a dive that only goes deeper then home', async ({ page }) => {
  await open(page, {}, { words: 5 });
  const r = await page.evaluate(() => {
    const world = id => OWORLDS.find(w => w.id === id), bad = [];
    for (let k = 0; k < 30; k++) {
      const who = buildSession(world('o8'));
      for (let i = 0; i + 1 < who.length; i += 2) if (!who[i].pics.includes(who[i + 1].pic) || !has(who[i].m, IT[who[i + 1].pic].k)) bad.push('clue does not match ' + who[i].m);
      const dive = buildSession(world('o10')).map(c => +c.scn.slice(4));
      const down = dive.slice(0, -1);
      if (down.some((d, i) => i && d < down[i - 1])) bad.push('dive order ' + dive);
    }
    SEACOMPARE.concat(SEAWHO).forEach(x => { if (!x.p.includes(x.a)) bad.push('answer not shown: ' + x.q); });
    return { bad, n: [1, 5, 10].map(n => { ST.len = n; return ['o8', 'o9', 'o10'].map(id => buildSession(world(id)).length); }) };
  });
  expect(r.bad).toEqual([]);
  r.n.flat().forEach(n => expect(n).toBeGreaterThan(0));
});

test('Beach Clean-up moves the rubbish from the sand to a bin', async ({ page }) => {
  const errors = await open(page, {}, { theme: 'ocean' });
  await page.evaluate(() => startWorld(5));
  await expect(page.locator('.xtree .ghost')).toHaveCount(1);
  await expect(page.locator('.xtree .dg.on')).toHaveCount(0);
  await page.locator('#saidBtn').click();
  await expect(page.locator('.xtree .dg[data-d="bottle"]')).toHaveClass(/on/);
  await expect.poll(() => page.evaluate(() => SES.i), { timeout: 15000 }).toBe(1);
  await expect(page.locator('.xtree .dg.on')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('a therapist can find the quiz questions in the Sentence editor', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => {
    const groups = scriptCatalog().filter(g => g.th === 'ocean');
    applyScripts({ 'qs:SEACOMPARE.0.q': 'Is the whale bigger?', 'qs:SEACOMPARE.0.r': 'Yes, much bigger!' });
    const out = { empty: groups.filter(g => !g.items.length).map(g => g.w.name), q: SEACOMPARE[0].q, r: SEACOMPARE[0].r('') };
    applyScripts({});
    return Object.assign(out, { back: SEACOMPARE[0].q });
  });
  expect(r).toEqual({ empty: [], q: 'Is the whale bigger?', r: 'Yes, much bigger!', back: 'Which one is bigger, the whale or the shrimp?' });
});

test('the pictures to choose from stay on screen while the kids talk', async ({ page }) => {
  await open(page, {}, { theme: 'ocean' });
  await page.evaluate(() => startWorld(7));
  await expect(page.locator('#prop .two > div')).toHaveCount(3);
  await page.waitForTimeout(900); // the pop-in is over
  const widths = await page.evaluate(async () => {
    const w = [], box = document.querySelector('#prop .two > div'), st = document.getElementById('stage');
    for (let i = 0; i < 20; i++) { st.classList.toggle('speak', i % 2 === 0); await new Promise(r => requestAnimationFrame(r)); w.push(box.getBoundingClientRect().width); }
    return w;
  });
  expect(Math.min(...widths)).toBeGreaterThan(40);
});
