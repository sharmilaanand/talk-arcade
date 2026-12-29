// Sentence editor: a therapist changes sentences without code, and every change is logged.
const { test, expect } = require('@playwright/test');
const installFakes = require('./fakes');

async function openGuest(page, state) {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: 10 });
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
const field = (page, id) => page.locator('.sfield[data-id="' + id + '"] .sin');

test('every theme’s sentences are listed, each with its original text', async ({ page }) => {
  const errors = await openGuest(page, {});
  const r = await page.evaluate(() => {
    const cat = scriptCatalog(), fs = Object.values(SCRIPT_FIELDS);
    return {
      themes: [...new Set(cat.map(g => g.th))].sort(),
      fields: fs.length,
      empty: fs.filter(f => typeof f.def !== 'string' || !f.def.trim()).map(f => f.id),
      lens: fs.filter(f => f.kind === 'len').length,
      worlds: cat.filter(g => g.items.length).length,
    };
  });
  expect(r.themes).toEqual(['all', 'chef', 'feelings', 'firstaid', 'hero', 'ocean', 'places', 'school', 'shelter', 'town', 'train', 'xmas']);
  expect(r.fields).toBeGreaterThan(1000);
  expect(r.lens).toBeGreaterThan(700);
  expect(r.worlds).toBeGreaterThan(25);
  expect(r.empty).toEqual([]);
  expect(errors).toEqual([]);
});

test('a change is saved, used in play, logged, kept after reload and can be undone', async ({ page }) => {
  const errors = await openGuest(page, { theme: 'firstaid', words: 4 });
  await page.evaluate(() => { PTAB = 'scripts'; parent(); });
  await page.locator('#seOpen').click();
  await page.locator('#seName').fill('Ms Rao (SLP)');
  await page.locator('#seName').dispatchEvent('change');
  await page.locator('#seTh').selectOption('firstaid');
  await page.locator('#seW').selectOption('f5');
  // the review's fix: "Can I have tissue?" -> "I need a tissue."
  const tissue = field(page, 'len:Can I have a tissue, please?#2');
  await expect(tissue).toHaveValue('Can I have tissue?');
  await tissue.fill('I need a tissue.');
  // a line with the wrong number of words is flagged, not blocked
  const ask = field(page, 'len:Are you okay?#2');
  await ask.fill('Are you okay now, friend?');
  await expect(page.locator('.sfield[data-id="len:Are you okay?#2"] .swarn')).toContainText('5 words (this level is 4)');
  await ask.fill('Are you okay now?');
  await expect(page.locator('.sbar')).toContainText('1 unsaved change');
  // a new full sentence keeps its shorter versions
  await page.locator('#seW').selectOption('f4');
  await field(page, 'story:FASTORIES.0.0').fill('First, I was playing in the park.');
  await expect(page.locator('.sbar')).toContainText('2 unsaved changes');
  await page.locator('#seNote').fill('SLP review 3.1: model correct grammar');
  await page.locator('#seSave').click();
  await expect(page.locator('#seMsg')).toContainText('Saved 2 changes');

  const check = () => page.evaluate(() => ({
    tissue: fitS(FACHATS[3].turns[1].m),
    story: FASTORIES[0].l[0], story3: fitS(FASTORIES[0].l[0]),
    played: buildSession(FWORLDS[4]).map(c => c.m).join(' | '),
  }));
  let r = await check();
  expect(r.tissue).toBe('I need a tissue.');
  expect(r.story).toBe('First, I was playing in the park.');
  expect(r.story3).toBe('I was running fast.');
  // the log has who, where, from, to and why
  let log = await page.evaluate(() => JSON.parse(localStorage.getItem('sm_scriptlog')));
  expect(log).toHaveLength(2);
  expect(log.find(l => l.id.startsWith('len:'))).toMatchObject({ by: 'Ms Rao (SLP)', from: 'Can I have tissue?', to: 'I need a tissue.', note: 'SLP review 3.1: model correct grammar', act: 'edit' });
  expect(log[0].where).toContain('First Aid');

  // still there after a reload
  await page.reload();
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.click();
  await expect(page.locator('#vHome')).toBeVisible();
  r = await check();
  expect(r.tissue).toBe('I need a tissue.');

  // the change log shows it, and undo puts the original back
  await page.evaluate(() => { PTAB = 'scripts'; parent(); });
  await page.locator('#seOpen').click();
  await page.locator('.ptab[data-t="log"]').click();
  await expect(page.locator('.slrow')).toHaveCount(2);
  await expect(page.locator('.slog')).toContainText('I need a tissue.');
  await page.locator('.slrow', { hasText: 'I need a tissue.' }).locator('.slundo').click();
  await expect(page.locator('.sbar')).toContainText('1 unsaved change');
  await page.locator('#seSave').click();
  await expect(page.locator('#seMsg')).toContainText('Saved 1 change');
  r = await check();
  expect(r.tissue).toBe('Can I have tissue?');
  log = await page.evaluate(() => JSON.parse(localStorage.getItem('sm_scriptlog')));
  expect(log).toHaveLength(3);
  expect(log[0]).toMatchObject({ act: 'undo', from: 'I need a tissue.', to: 'Can I have tissue?' });
  expect(errors).toEqual([]);
});

test('a build step warns when the line has none of the words he must say', async ({ page }) => {
  const errors = await openGuest(page, { words: 3 });
  await page.evaluate(() => { PTAB = 'scripts'; parent(); });
  await page.locator('#seOpen').click();
  await page.locator('#seTh').selectOption('firstaid');
  await page.locator('#seW').selectOption('f1');
  const line = field(page, 'step:teddy.ice#1');
  await line.fill('Get it now.');
  await expect(page.locator('.sfield[data-id="step:teddy.ice#1"] .swarn')).toContainText('none of the words he must say');
  await line.fill('Put ice on.');
  await expect(page.locator('.sfield[data-id="step:teddy.ice#1"] .swarn')).toBeEmpty();
  await page.locator('#seSave').click();
  const m = await page.evaluate(() => buildSession(FWORLDS[0])[3].m);
  expect(m).toBe('Put ice on.');
  expect(errors).toEqual([]);
});

// signed in: the shared sentences come from the cloud; a non-admin can look but not save
function fakeCloud(admin) {
  const db = JSON.parse(sessionStorage.getItem('__cloud') || 'null') || {
    scripts: { data: JSON.stringify({ 'len:Can I have a tissue, please?#2': 'I need a tissue.' }), ver: 3, by: 'Ms Rao', updated: 1766000000000 }, log: [], saves: [],
  };
  const keep = () => sessionStorage.setItem('__cloud', JSON.stringify(db)); keep();
  const kid = { id: 'k1', name: 'Veer', st: JSON.stringify({ name: 'Veer', theme: 'firstaid', words: 4, unlockAll: true, music: false }) };
  window.FBX = {
    onUser: cb => setTimeout(() => cb({ uid: 'u1', email: 'parent@example.com' }), 0),
    listKids: async () => [Object.assign({}, kid)], getMeta: async () => ({ lastKid: 'k1' }), setMeta: async () => {},
    saveKid: async () => {}, signOut: async () => {},
    getScripts: async () => db.scripts, isAdmin: async () => admin,
    saveScripts: async (data, ver, by, logs) => {
      if (!admin || ver !== db.scripts.ver + 1) { const e = new Error('denied'); e.code = 'permission-denied'; throw e; }
      db.scripts = { data, ver, by, updated: Date.now() }; db.log.unshift(...logs.map(l => Object.assign({}, l, { ver }))); keep();
    },
    scriptLog: async () => db.log,
  };
}
async function openCloud(page, admin) {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: 10 });
  await page.addInitScript(() => {
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1'); localStorage.clear();
    localStorage.setItem('sm_mode', 'cloud'); localStorage.setItem('sm_setup', '1');
  });
  await page.addInitScript(fakeCloud, admin);
  await page.goto('/');
  await expect(page.locator('#vHome')).toBeVisible({ timeout: 15000 });
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.click();
  await expect.poll(() => page.evaluate(() => fitS(FACHATS[3].turns[1].m))).toBe('I need a tissue.');
  return errors;
}

test('signed in: an admin’s save goes to the cloud with its log', async ({ page }) => {
  const errors = await openCloud(page, true);
  await page.evaluate(() => { PTAB = 'scripts'; parent(); });
  await page.locator('#seOpen').click();
  await expect(page.locator('.sehead')).toContainText('You can edit');
  await page.locator('#seTh').selectOption('firstaid');
  await page.locator('#seW').selectOption('f5');
  await field(page, 'len:Can I have a tissue, please?#2').fill('Tissue for me, please.');
  await page.locator('#seSave').click();
  await expect(page.locator('#seMsg')).toContainText('Saved 1 change');
  const db = await page.evaluate(() => JSON.parse(sessionStorage.getItem('__cloud')));
  expect(db.scripts.ver).toBe(4);
  expect(JSON.parse(db.scripts.data)['len:Can I have a tissue, please?#2']).toBe('Tissue for me, please.');
  expect(db.log[0]).toMatchObject({ uid: 'u1', from: 'I need a tissue.', to: 'Tissue for me, please.', act: 'edit', ver: 4 });
  expect(db.log[0].by).toContain('parent@example.com');
  expect(errors).toEqual([]);
});

test('signed in: someone who is not an admin can look but not edit', async ({ page }) => {
  const errors = await openCloud(page, false);
  await page.evaluate(() => { PTAB = 'scripts'; parent(); });
  await page.locator('#seOpen').click();
  await expect(page.locator('.sehead')).toContainText('can’t edit yet');
  await expect(page.locator('#seUid')).toHaveText('u1');
  await page.locator('#seTh').selectOption('firstaid');
  await page.locator('#seW').selectOption('f5');
  await expect(field(page, 'len:Can I have a tissue, please?#2')).toBeDisabled();
  expect(errors).toEqual([]);
});

test('a suggested-changes pack loads as drafts with a why for each, and saves one log entry per change', async ({ page }) => {
  const errors = await openGuest(page, { theme: 'firstaid', words: 4 });
  // every suggestion points at a real field, replaces its original text, and fits its level
  const bad = await page.evaluate(() => {
    scriptCatalog();
    return SCRIPT_SUGGEST.flatMap(p => p.changes.filter(c => {
      const f = SCRIPT_FIELDS[c.id];
      return !f || f.def !== c.from || !c.to.trim() || !c.why || (f.lvl && WC(c.to) !== f.lvl) || seWarn(f, c.to);
    }).map(c => c.id));
  });
  expect(bad).toEqual([]);
  const total = await page.evaluate(() => SCRIPT_SUGGEST[0].changes.length);

  await page.evaluate(() => { PTAB = 'scripts'; parent(); });
  await page.locator('#seOpen').click();
  await expect(page.locator('.sesugbox')).toContainText(total + ' changes ready to review');
  await page.locator('.sesug').first().click();
  await expect(page.locator('#seMsg')).toContainText('Loaded ' + total + ' suggested changes');
  await expect(page.locator('.sbar')).toContainText(total + ' unsaved changes');
  // drafts show their why, and nothing is used in play until saved
  const tissue = page.locator('.sfield[data-id="len:Can I have a tissue, please?#2"]');
  await expect(tissue.locator('.sin')).toHaveValue('I need a tissue.');
  await expect(tissue.locator('.swhy')).toContainText('Why: SLP review: Grammar');
  expect(await page.evaluate(() => fitS(FACHATS[3].turns[1].m))).toBe('Can I have tissue?');
  // one draft is put back before saving
  await page.locator('.sfield[data-id="step:teddy.ice#2"] .srst').click();
  await page.locator('#seSave').click();
  await expect(page.locator('#seMsg')).toContainText('Saved ' + (total - 1) + ' changes');

  const r = await page.evaluate(() => ({
    tissue: fitS(FACHATS[3].turns[1].m),
    ice: BUILDLEN.teddy.ice[2],
    fact: FACTS.tree[2],
    log: JSON.parse(localStorage.getItem('sm_scriptlog')),
  }));
  expect(r.tissue).toBe('I need a tissue.');
  expect(r.ice).toBe('Put ice on head.');
  expect(r.fact).toBe('lights up');
  expect(r.log).toHaveLength(total - 1);
  expect(r.log.every(l => l.note.startsWith('SLP review: ') && l.act === 'edit')).toBe(true);
  expect(r.log.find(l => l.id === 'fact:tree#2')).toMatchObject({ from: 'has a gold star', to: 'lights up' });

  // reopening shows they are saved; the one put back can still be loaded
  await page.evaluate(() => { PTAB = 'scripts'; parent(); });
  await page.locator('#seOpen').click();
  await expect(page.locator('.sesugbox')).toContainText('1 change ready to review, ' + (total - 1) + ' already saved');
  expect(errors).toEqual([]);
});
