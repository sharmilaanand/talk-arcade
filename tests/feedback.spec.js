// Feedback: a parent sends what's missing, an idea, a complaint or a bug; admins read it in the Parent corner.
const { test, expect } = require('@playwright/test');
const installFakes = require('./fakes');

function fakeCloud(admin) {
  const db = JSON.parse(sessionStorage.getItem('__cloud') || 'null') || {
    fb: [{ key: 'old1', type: 'bug', text: 'The mic stopped in Build Snowman', uid: 'u2', email: 'dad@example.com', ctx: 'App 1', at: 1766000000000, status: 'new' }],
  };
  const keep = () => sessionStorage.setItem('__cloud', JSON.stringify(db)); keep();
  const kid = { id: 'k1', name: 'Veer', st: JSON.stringify({ name: 'Veer', theme: 'firstaid', words: 4, unlockAll: true, music: false }) };
  window.FBX = {
    onUser: cb => setTimeout(() => cb({ uid: 'u1', email: 'parent@example.com' }), 0),
    listKids: async () => [Object.assign({}, kid)], getMeta: async () => ({ lastKid: 'k1' }), setMeta: async () => {},
    saveKid: async () => {}, signOut: async () => {},
    getScripts: async () => null, isAdmin: async () => admin, scriptLog: async () => [],
    sendFeedback: async d => { const key = 'f' + (db.fb.length + 1); db.fb.unshift(Object.assign({ key }, d)); keep(); return key; },
    feedbackList: async () => { if (!admin) { const e = new Error('denied'); e.code = 'permission-denied'; throw e; } return db.fb; },
    setFeedbackStatus: async (k, s) => { if (!admin) throw new Error('denied'); db.fb.find(x => x.key === k).status = s; keep(); },
  };
}
async function open(page, mode, admin) {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: 10 });
  await page.addInitScript(m => {
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1'); localStorage.clear();
    localStorage.setItem('sm_mode', m); localStorage.setItem('sm_setup', '1');
    if (m === 'guest') localStorage.setItem('talkarcade', JSON.stringify({ name: 'Test', music: false }));
  }, mode);
  if (mode === 'cloud') await page.addInitScript(fakeCloud, admin);
  await page.goto('/');
  await expect(page.locator('#vHome')).toBeVisible({ timeout: 15000 });
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.click();
  await page.evaluate(() => { PTAB = 'fb'; parent(); });
  return errors;
}

test('a signed-in parent sends feedback with its type, text and app details', async ({ page }) => {
  const errors = await open(page, 'cloud', false);
  await expect(page.locator('#fbSend')).toBeDisabled();
  await page.locator('.fbtype', { hasText: 'Something my child loves is missing' }).click();
  await expect(page.locator('label[for=fbText]')).toContainText('What does your child love');
  await page.locator('#fbText').fill('He loves phone models. A phone shop world please!');
  await expect(page.locator('#fbN')).toHaveText('49');
  await page.locator('#fbSend').click();
  await expect(page.locator('.fbthanks')).toContainText('Thank you');
  const db = await page.evaluate(() => JSON.parse(sessionStorage.getItem('__cloud')));
  expect(db.fb[0]).toMatchObject({ type: 'missing', text: 'He loves phone models. A phone shop world please!', uid: 'u1', email: 'parent@example.com', status: 'new' });
  expect(db.fb[0].ctx).toContain('Theme: First Aid');
  expect(db.fb[0].ctx).not.toContain('Veer');
  // not an admin: no inbox
  await expect(page.locator('text=Feedback from families')).toHaveCount(0);
  await page.locator('#fbMore').click();
  await page.locator('.fbtype', { hasText: 'Bug' }).click();
  await page.locator('#fbContact').uncheck();
  await page.locator('#fbText').fill('The gift did not open');
  await page.locator('#fbSend').click();
  await expect(page.locator('.fbthanks')).toBeVisible();
  const db2 = await page.evaluate(() => JSON.parse(sessionStorage.getItem('__cloud')));
  expect(db2.fb[0].type).toBe('bug');
  expect(db2.fb[0].email).toBeUndefined();
  expect(errors).toEqual([]);
});

test('after the daily limit, the parent is told to try tomorrow and keeps the message', async ({ page }) => {
  await open(page, 'cloud', false);
  await page.evaluate(() => { FBX.sendFeedback = async () => { throw Object.assign(new Error('x'), { code: 'feedback-limit' }); }; });
  await page.locator('.fbtype', { hasText: 'Bug' }).click();
  await page.locator('#fbText').fill('One more thing');
  await page.locator('#fbSend').click();
  await expect(page.locator('#fbMsg')).toContainText('try again tomorrow');
  await expect(page.locator('#fbText')).toHaveValue('One more thing');
});

test('an admin sees feedback from families and can mark it done', async ({ page }) => {
  const errors = await open(page, 'cloud', true);
  await expect(page.locator('.fbitem')).toHaveCount(1);
  await expect(page.locator('.fbitem')).toContainText('The mic stopped in Build Snowman');
  await page.locator('.fbdone').click();
  await expect(page.locator('.fbitem')).toHaveCount(0);
  await page.locator('#fbShow').selectOption('done');
  await expect(page.locator('.fbitem')).toContainText('dad@example.com');
  const db = await page.evaluate(() => JSON.parse(sessionStorage.getItem('__cloud')));
  expect(db.fb[0].status).toBe('done');
  expect(errors).toEqual([]);
});

test('a guest is asked to sign in before sending', async ({ page }) => {
  const errors = await open(page, 'guest');
  await expect(page.locator('#fbSend')).toHaveCount(0);
  await expect(page.locator('#fbSignIn')).toBeVisible();
  expect(errors).toEqual([]);
});
