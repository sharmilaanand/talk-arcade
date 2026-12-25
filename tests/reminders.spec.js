// Daily practice reminders: the Settings panel, turning them on and off, and the invite in the installed app.
const { test, expect } = require('@playwright/test');
const installFakes = require('./fakes');

// window.FBX stand-in: a signed-in parent with one child; reminder devices are recorded in sessionStorage
function fakeFirebase() {
  const db = JSON.parse(sessionStorage.getItem('__cloud') || 'null') || { devices: {}, writes: [] };
  const keep = () => sessionStorage.setItem('__cloud', JSON.stringify(db));
  keep();
  const kid = { id: 'k1', name: 'Veer', st: JSON.stringify({ name: 'Veer', stars: 3 }) };
  window.FBX = {
    onUser: cb => setTimeout(() => cb({ uid: 'u1', email: 'parent@example.com' }), 0),
    listKids: async () => [Object.assign({}, kid)],
    getMeta: async () => ({ pinH: '', lastKid: 'k1' }),
    setMeta: async () => {}, saveKid: async () => {}, addKid: async () => {},
    signOut: async () => {}, deleteKid: async () => {}, deleteAll: async () => {},
    getScripts: async () => null, isAdmin: async () => false,
    pushReady: true,
    pushToken: async () => 'fake-token',
    getDevice: async (uid, id) => db.devices[id] || null,
    saveDevice: async (uid, id, data) => { db.devices[id] = Object.assign({}, db.devices[id], data); db.writes.push(data); keep(); },
  };
}

async function open(page, { mode, installed, perm }) {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
  await page.addInitScript(installFakes, { speed: 10 });
  await page.addInitScript(([m, inst, pm]) => {
    if (inst) Object.defineProperty(navigator, 'standalone', { get: () => true });
    // headless Chromium answers 'denied'; play the parent's answer instead
    if (pm && window.Notification) {
      let cur = 'default';
      Object.defineProperty(Notification, 'permission', { get: () => cur });
      Notification.requestPermission = async () => (cur = pm);
    }
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1');
    localStorage.clear();
    localStorage.setItem('sm_mode', m);
    localStorage.setItem('sm_setup', '1');
    if (m === 'guest') localStorage.setItem('talkarcade', JSON.stringify({ name: 'Veer', music: false }));
  }, [mode, !!installed, perm || 'granted']);
  if (mode === 'cloud') await page.addInitScript(fakeFirebase);
  await page.goto('/');
  await expect(page.locator('#vHome')).toBeVisible({ timeout: 15000 });
  const splash = page.locator('#splash');
  if (await splash.isVisible().catch(() => false)) await splash.click();
  return errors;
}
const settings = page => page.evaluate(() => { PTAB = 'set'; parent(); });
const cloud = page => page.evaluate(() => JSON.parse(sessionStorage.getItem('__cloud')));

test('without an account, the reminder panel asks the parent to sign in', async ({ page }) => {
  const errors = await open(page, { mode: 'guest' });
  await settings(page);
  await expect(page.locator('#rmBox')).toContainText('Sign in to get a daily reminder');
  expect(errors).toEqual([]);
});

test('a signed-in parent turns the reminder on, changes the time and turns it off', async ({ page }) => {
  const errors = await open(page, { mode: 'cloud' });
  await settings(page);
  const on = page.locator('#rmOn');
  await expect(on).not.toBeChecked();
  await page.locator('#rmTime').selectOption('19:30');
  await on.check();
  await expect(page.locator('#rmBox')).toContainText('around 7:30 PM');
  let db = await cloud(page);
  const id = Object.keys(db.devices)[0];
  expect(db.devices[id]).toMatchObject({ token: 'fake-token', on: true, time: '19:30', kid: 'Veer' });
  expect(db.devices[id].tz).toBeTruthy();
  expect(db.devices[id].seen).toMatch(/^\d{4}-\d\d-\d\d$/);

  await page.locator('#rmTime').selectOption('07:00');
  await expect(page.locator('#rmMsg')).toContainText('7:00 AM');
  expect((await cloud(page)).devices[id].time).toBe('07:00');

  // the setting is read back from the account when the parent corner opens again
  await settings(page);
  await expect(page.locator('#rmOn')).toBeChecked();
  await expect(page.locator('#rmTime')).toHaveValue('07:00');

  await page.locator('#rmOn').uncheck();
  await expect(page.locator('#rmOn')).not.toBeChecked();
  expect((await cloud(page)).devices[id].on).toBe(false);
  expect(errors).toEqual([]);
});

test('if the parent says no to notifications, the switch stays off and says why', async ({ page }) => {
  const errors = await open(page, { mode: 'cloud', perm: 'denied' });
  await settings(page);
  await page.locator('#rmOn').click();
  await expect(page.locator('#rmBox')).toContainText('Notifications are');
  await expect(page.locator('#rmOn')).toHaveCount(0);
  expect((await cloud(page)).writes).toEqual([]);
  expect(errors).toEqual([]);
});

test('the installed app invites the parent to set up reminders, and Not now hides it', async ({ page }) => {
  const errors = await open(page, { mode: 'cloud', installed: true });
  await expect(page.locator('#rmAsk')).toBeVisible();
  await page.locator('#rmAskNo').click();
  await expect(page.locator('#rmAsk')).toHaveCount(0);
  await page.evaluate(() => home());
  await expect(page.locator('#rmAsk')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('in the browser (not installed) there is no invite on the home screen', async ({ page }) => {
  const errors = await open(page, { mode: 'cloud' });
  await page.waitForTimeout(500);
  await expect(page.locator('#rmAsk')).toHaveCount(0);
  expect(errors).toEqual([]);
});

// iPhone app: js/native.js books the reminders on the phone, so no account or server is needed
function fakeNative() {
  const log = JSON.parse(sessionStorage.getItem('__ln') || '[]');
  const keep = e => { log.push(e); sessionStorage.setItem('__ln', JSON.stringify(log)); };
  window.NATIVE = {
    hasGoogle: false, hasBoth: false, engine: () => 'web', setEngine: () => {}, takeToken: () => null,
    remind: {
      state: async () => 'prompt',
      ask: async () => true,
      cancel: async () => keep({ cancel: true }),
      schedule: async (time, msg, openedToday) => keep({ time, title: msg.title, openedToday }),
      now: async (title) => keep({ now: title }),
    },
  };
}

test('in the iPhone app, a parent without an account books reminders on the phone', async ({ page }) => {
  await page.addInitScript(fakeNative);
  const errors = await open(page, { mode: 'guest' });
  await expect(page.locator('#rmAsk')).toBeVisible();
  await settings(page);
  await page.locator('#rmTime').selectOption('17:30');
  await page.locator('#rmOn').check();
  await expect(page.locator('#rmBox')).toContainText('around 5:30 PM');
  let log = await page.evaluate(() => JSON.parse(sessionStorage.getItem('__ln')));
  expect(log).toContainEqual({ time: '17:30', title: 'Time to talk with Veer! 🗣️', openedToday: true });
  expect(log).toContainEqual({ now: 'Reminders are on' });
  await page.locator('#rmTime').selectOption('19:00');
  await expect(page.locator('#rmMsg')).toContainText('7:00 PM');
  await page.locator('#rmOn').uncheck();
  log = await page.evaluate(() => JSON.parse(sessionStorage.getItem('__ln')));
  expect(log.slice(-2)).toEqual([{ time: '19:00', title: 'Time to talk with Veer! 🗣️', openedToday: true }, { cancel: true }]);
  expect(errors).toEqual([]);
});
