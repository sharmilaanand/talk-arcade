// Pro: free families get the first two worlds of every theme (plus Christmas Sentence Builder and First Aid Help Chat)
// and 1 child. Pro opens every world and up to 4 children. Admins give Pro free by email in Parent corner > Pro.
const { test, expect } = require('@playwright/test');
const installFakes = require('./fakes');

function fakeCloud(o) {
  const db = JSON.parse(sessionStorage.getItem('__cloud') || 'null') || { grants: o.grants || {}, log: [] };
  const keep = () => sessionStorage.setItem('__cloud', JSON.stringify(db)); keep();
  const kids = (o.kids || ['Veer']).map((n, i) => ({ id: 'k' + (i + 1), name: n, st: JSON.stringify({ name: n, music: false, theme: 'xmas' }) }));
  window.FBX = {
    onUser: cb => setTimeout(() => cb({ uid: 'u1', email: o.email || 'Parent@Example.com', emailVerified: true }), 0),
    listKids: async () => kids.map(k => Object.assign({}, k)), getMeta: async () => ({ lastKid: 'k1' }), setMeta: async () => {},
    saveKid: async () => {}, addKid: async (uid, d) => Object.assign({ id: 'new' }, d), signOut: async () => {},
    getScripts: async () => null, isAdmin: async () => !!o.admin, scriptLog: async () => [],
    getGrant: async e => db.grants[e] || null,
    listGrants: async () => { if (!o.admin) throw new Error('denied'); return Object.keys(db.grants).map(k => Object.assign({ key: k }, db.grants[k])); },
    setGrant: async (g, l) => { db.grants[g.email] = g; db.log.push(l); keep(); },
    delGrant: async (e, l) => { delete db.grants[e]; db.log.push(l); keep(); },
  };
}
async function open(page, mode, o = {}) {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: 10, pro: false });
  await page.addInitScript(([m, st]) => {
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1'); localStorage.clear();
    localStorage.setItem('sm_mode', m); localStorage.setItem('sm_setup', '1');
    if (m === 'guest') localStorage.setItem('talkarcade', JSON.stringify(Object.assign({ name: 'Test', music: false }, st)));
  }, [mode, o.state || {}]);
  if (mode === 'cloud') await page.addInitScript(fakeCloud, o);
  await page.goto('/');
  await expect(page.locator('#vHome')).toBeVisible({ timeout: 15000 });
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.click();
  return errors;
}
const world = (page, i) => page.locator('.worlds .world[data-w="' + i + '"]');
async function theme(page, k) { const back = page.locator('#thBack'); if (await back.isVisible()) await back.click(); await page.locator('.thm[data-th="' + k + '"]').click(); await expect(page.locator('.worlds')).toBeVisible(); }

test('free: Christmas opens Tree, Snowman and Sentence Builder; the rest are Pro worlds a child can’t start', async ({ page }) => {
  const errors = await open(page, 'guest', { state: { unlockAll: true } });
  await theme(page, 'xmas');
  for (const i of [0, 1, 2]) await expect(world(page, i)).not.toHaveClass(/locked/);
  for (const i of [3, 4, 5]) {
    await expect(world(page, i)).toHaveClass(/pro/);
    await expect(world(page, i)).toContainText('Pro world');
  }
  await world(page, 3).click();
  await expect(page.locator('#modalBox')).toContainText('Describe It is a Pro world');
  await expect(page.locator('#modalBox')).toContainText('Ask a grown-up');
  await expect(page.locator('#modalBox')).not.toContainText('₹');
  await page.locator('#paOk').click();
  await expect(page.locator('#vPlay')).toBeHidden();
  expect(errors).toEqual([]);
});

test('free: every theme has its first two worlds free, and First Aid Help Chat opens after What I Need', async ({ page }) => {
  await open(page, 'guest', { state: { sessions: { f2: 1 } } });
  for (const k of ['shelter', 'places', 'chef', 'school', 'town', 'feelings']) {
    await theme(page, k);
    await expect(world(page, 0)).not.toHaveClass(/pro/);
    await expect(world(page, 1)).not.toHaveClass(/pro/);
    await expect(world(page, 2)).toHaveClass(/pro/);
  }
  await theme(page, 'firstaid');
  await expect(world(page, 2)).toHaveClass(/pro/);
  await expect(world(page, 3)).toHaveClass(/pro/);
  await expect(world(page, 4)).not.toHaveClass(/pro/);
  await expect(world(page, 4)).toContainText('Locked: play What I Need 1 more time');
  await page.evaluate(() => { ST.sessions.f2 = 2; home(); });
  await expect(world(page, 4)).not.toHaveClass(/locked/);
});

test('Pro given by email opens every world, and the Pro tab says so', async ({ page }) => {
  await open(page, 'cloud', { email: 'Friend@Example.com', grants: { 'friend@example.com': { email: 'friend@example.com', note: 'SLP', until: null, by: 'boss@example.com', at: 1 } } });
  await expect.poll(() => page.evaluate(() => isPro())).toBe(true);
  await theme(page, 'xmas');
  await expect(page.locator('.worlds .world.pro')).toHaveCount(0);
  await page.evaluate(() => { PTAB = 'pro'; parent(); });
  await expect(page.locator('#proBox')).toContainText('Pro is on');
  await expect(page.locator('#proBox')).toContainText('Given free by Speech Mantra');
  await expect(page.locator('#proBox')).not.toContainText('Pro access (admins only)');
});

test('free accounts keep 1 child; the Pro tab shows the price and where to buy', async ({ page }) => {
  await open(page, 'cloud', { kids: ['Veer'] });
  await page.evaluate(() => pickKid());
  await page.locator('#addKid').click();
  await expect(page.locator('#kidMsg')).toContainText('The free version has 1 child');
  await expect(page.locator('#kName')).toHaveCount(0);
  await page.evaluate(() => { useKid(ACCT.kids[0]); PTAB = 'pro'; parent(); });
  await expect(page.locator('#proBox')).toContainText('₹799 a year');
  await expect(page.locator('#proBox')).toContainText('Up to 4 children');
  await expect(page.locator('#proBox')).toContainText('Get Pro in the Speech Mantra app');
});

test('a family that already has 2 children keeps both, and Pro allows up to 4', async ({ page }) => {
  await open(page, 'cloud', { kids: ['Veer', 'Asha'], grants: { 'parent@example.com': { email: 'parent@example.com', note: '', until: null, by: 'b', at: 1 } } });
  await expect.poll(() => page.evaluate(() => isPro())).toBe(true);
  await page.evaluate(() => pickKid());
  await expect(page.locator('.kidpick')).toHaveCount(2);
  await page.locator('#addKid').click();
  await expect(page.locator('#kName')).toBeVisible();
});

test('an admin adds and removes Pro access by email', async ({ page }) => {
  const errors = await open(page, 'cloud', { admin: true, email: 'boss@example.com' });
  await expect.poll(() => page.evaluate(() => PRO.admin)).toBe(true);
  await page.evaluate(() => { PTAB = 'pro'; parent(); });
  await expect(page.locator('#proBox')).toContainText('Pro access (admins only)');
  await expect(page.locator('#proBox')).toContainText('No one yet');
  await page.locator('#gEmail').fill('not an email');
  await page.locator('#gAdd').click();
  await expect(page.locator('#gMsg')).toContainText('full email address');
  await page.locator('#gEmail').fill(' Dr.Priya@Clinic.IN ');
  await page.locator('#gNote').fill('Speech therapist');
  await page.locator('#gAdd').click();
  await expect(page.locator('.grant')).toHaveCount(1);
  await expect(page.locator('.grant')).toContainText('dr.priya@clinic.in');
  await expect(page.locator('.grant')).toContainText('Speech therapist');
  let db = await page.evaluate(() => JSON.parse(sessionStorage.getItem('__cloud')));
  expect(db.grants['dr.priya@clinic.in']).toMatchObject({ email: 'dr.priya@clinic.in', note: 'Speech therapist', until: null, by: 'boss@example.com' });
  expect(db.log[0]).toMatchObject({ act: 'add', email: 'dr.priya@clinic.in', uid: 'u1' });
  await page.locator('.grantDel').click();
  await expect(page.locator('#proBox')).toContainText('No one yet');
  db = await page.evaluate(() => JSON.parse(sessionStorage.getItem('__cloud')));
  expect(db.grants['dr.priya@clinic.in']).toBeUndefined();
  expect(db.log[1]).toMatchObject({ act: 'remove', email: 'dr.priya@clinic.in' });
  expect(errors).toEqual([]);
});
